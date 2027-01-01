import {
  QUESTION_BANK_GROUP_CHUNK_PREFIX,
  questionBankGroupsForContest,
} from '../data/questionBankGroups';

/**
 * Download offline por concurso ("Baixar para offline" no painel), em dois
 * pacotes à escolha do usuário:
 *
 * - **Essencial** (~4,2 MB): o núcleo de estudo do concurso ativo — painel
 *   (chunk inicial), Questões, Simulados, Revisão/Flashcards, Progressão,
 *   Kanban, Edital e os diálogos do painel (concurso/configurações/sync,
 *   que custam ~30 KB e sem os quais botões do painel quebrariam offline),
 *   mais os grupos de questões do concurso e as imagens públicas.
 * - **Completo** (~7,1 MB): o Essencial + biblioteca de estudos/apostilas
 *   (studyLibrary, ~2,7 MB — é quase toda a diferença), Vídeos, Redação e
 *   a busca rápida Ctrl+K (que busca na biblioteca).
 *
 * O build emite dist/offline-manifest.json (plugin no vite.config.ts) com
 * cada asset, seu tamanho e o grafo de imports; os tamanhos exibidos na UI
 * vêm daí, medidos por concurso, nunca estimados. Aqui calculamos o
 * fechamento de imports estáticos das telas de cada pacote. Os arquivos vão
 * para um Cache Storage próprio, que o service worker preserva entre
 * versões e consulta antes da rede (cacheFirst usa caches.match global).
 *
 * Compatibilidade: downloads antigos (sem campo `kind` no registro) são o
 * pacote Completo e continuam válidos/detectados; o padrão para quem nunca
 * escolheu é Completo. A escolha fica em localStorage e é lembrada.
 *
 * Troca de pacote: baixar o novo tipo reaproveita o que já está em cache
 * (Essencial ⊂ Completo, então Completo→Essencial não baixa nada e só
 * libera o excedente; Essencial→Completo baixa só a diferença) e remove os
 * arquivos do registro anterior que nenhum concurso baixado usa mais.
 *
 * Fora dos dois pacotes, de propósito: importador de PDF (pdf.js + worker,
 * ~1,7 MB), o laboratório visual decorativo (VisualLab, dynamic import da
 * biblioteca), a revisão de caracterização de questões e acervos de
 * questões dos outros concursos — quem quiser, baixa trocando o concurso
 * ativo. No Essencial, gerar questões a partir de texto de lei colado
 * (chunk data-vade-mecum) também fica de fora para concursos sem Direito
 * (IBGE); para BCB/IPREV esse chunk já entra pelo grupo de questões.
 */
export const OFFLINE_CACHE_NAME = 'bcb-2026-offline-v1';
const OFFLINE_META_KEY = 'bcb-offline-download-v1';
const OFFLINE_KIND_PREFERENCE_KEY = 'bcb-offline-package-kind-v1';

export type OfflinePackageKind = 'essencial' | 'completo';

interface OfflineManifestAsset {
  file: string;
  size: number;
  imports: string[];
  dynamicImports: string[];
  isEntry: boolean;
}

interface OfflineManifest {
  buildId: string;
  assets: OfflineManifestAsset[];
  publicFiles: { file: string; size: number }[];
}

interface OfflineDownloadMeta {
  buildId: string;
  bytes: number;
  downloadedAt: number;
  files: string[];
  /** Ausente em downloads anteriores à escolha de pacote = 'completo'. */
  kind?: OfflinePackageKind;
}

export type OfflineStatusState =
  | 'unsupported'
  | 'not-downloaded'
  | 'downloaded'
  | 'update-available';

export interface OfflineStatus {
  state: OfflineStatusState;
  /** Pacote selecionado (preferência lembrada; padrão 'completo'). */
  kind: OfflinePackageKind;
  /** Pacote efetivamente baixado neste concurso, se houver registro. */
  downloadedKind?: OfflinePackageKind;
  /** Tamanhos reais dos dois pacotes deste concurso (manifesto atual). */
  sizes?: Record<OfflinePackageKind, number>;
  /** Tamanho do pacote selecionado (bytes, pelo manifesto atual). */
  totalBytes?: number;
  /** Tamanho registrado no último download deste concurso. */
  downloadedBytes?: number;
  downloadedAt?: number;
}

export interface OfflineProgress {
  doneBytes: number;
  totalBytes: number;
  doneFiles: number;
  totalFiles: number;
}

function isSupported(): boolean {
  return typeof window !== 'undefined' && 'caches' in window && 'serviceWorker' in navigator;
}

/** Escolha lembrada do usuário; null = nunca escolheu (vale o padrão). */
export function getOfflinePackagePreference(): OfflinePackageKind | null {
  try {
    const raw = localStorage.getItem(OFFLINE_KIND_PREFERENCE_KEY);
    return raw === 'essencial' || raw === 'completo' ? raw : null;
  } catch {
    return null;
  }
}

export function setOfflinePackagePreference(kind: OfflinePackageKind): void {
  try {
    localStorage.setItem(OFFLINE_KIND_PREFERENCE_KEY, kind);
  } catch {
    // Sem localStorage a escolha vale só nesta sessão (estado do botão).
  }
}

async function baseUrl(): Promise<string> {
  try {
    const registration = await navigator.serviceWorker.getRegistration();
    if (registration?.scope) return registration.scope;
  } catch {
    // Sem registro ainda: usa o diretório da página atual.
  }
  return new URL('./', window.location.href).href;
}

async function fetchManifest(base: string): Promise<OfflineManifest> {
  const response = await fetch(new URL('offline-manifest.json', base), { cache: 'no-cache' });
  if (!response.ok) throw new Error(`Manifesto offline indisponível (HTTP ${response.status})`);
  return (await response.json()) as OfflineManifest;
}

interface OfflinePlan {
  buildId: string;
  kind: OfflinePackageKind;
  files: { file: string; size: number }[];
  totalBytes: number;
}

/**
 * Telas lazy (App/Dashboard) de cada pacote. O fechamento segue os imports
 * estáticos de cada uma, então os acervos que elas usam entram junto
 * automaticamente (no Completo: studyLibrary, vade-mecum, drive…).
 * ReviewView cobre Revisão inteira: checklist, flashcards (SM-2), agenda e
 * decorebas — os dados de flashcards já viajam no chunk inicial.
 * ProgressaoView/KanbanBoardSection são lazy a partir do Dashboard, então
 * fazem parte do "painel funciona offline" do Essencial.
 * CommandPalette só entra no Completo: ela busca livros/vídeos/leis via
 * dynamic import da biblioteca, que o Essencial não baixa.
 * githubSync/publicExamApi são dynamic imports do App/QuestionsView:
 * pequenos, e sem eles o primeiro sync sem rede falharia ao buscar o chunk.
 */
const OFFLINE_ESSENCIAL_SCREENS = [
  'QuestionsView',
  'SimuladosView',
  'ReviewView',
  'ProgressaoView',
  'KanbanBoardSection',
  'EditalView',
  'ContestDialog',
  'SettingsDialog',
  'SyncDialog',
  'githubSync',
  'publicExamApi',
] as const;

const OFFLINE_COMPLETO_EXTRA_SCREENS = [
  'StudyLibraryView',
  'VideosView',
  'EssayView',
  'CommandPalette',
] as const;

const OFFLINE_ALL_SCREENS = [...OFFLINE_ESSENCIAL_SCREENS, ...OFFLINE_COMPLETO_EXTRA_SCREENS];

function screensForKind(kind: OfflinePackageKind): readonly string[] {
  return kind === 'completo' ? OFFLINE_ALL_SCREENS : OFFLINE_ESSENCIAL_SCREENS;
}

/** Telas já avisadas como ausentes do manifesto (evita repetir o aviso). */
const warnedMissingScreens = new Set<string>();

function planForContest(
  manifest: OfflineManifest,
  contestId: string,
  kind: OfflinePackageKind
): OfflinePlan {
  const byFile = new Map(manifest.assets.map((asset) => [asset.file, asset]));
  const selected = new Set<string>();

  const addWithStaticImports = (file: string) => {
    if (selected.has(file)) return;
    const asset = byFile.get(file);
    if (!asset) return;
    selected.add(file);
    for (const dependency of asset.imports) addWithStaticImports(dependency);
  };

  const screens = screensForKind(kind);
  const screenPattern = new RegExp(`assets\\/(${screens.join('|')})-[^/]+\\.js$`);
  const foundScreens = new Set<string>();
  for (const asset of manifest.assets) {
    if (asset.isEntry) addWithStaticImports(asset.file);
    if (asset.file.endsWith('.css')) addWithStaticImports(asset.file);
    const screen = screenPattern.exec(asset.file);
    if (screen) {
      foundScreens.add(screen[1]);
      addWithStaticImports(asset.file);
    }
  }
  // Se uma tela for renomeada/fundida num chunk compartilhado, o regex
  // acima passa a ignorá-la em silêncio e ela quebra offline. Avisar no
  // console para o problema aparecer no primeiro teste, não no uso real.
  for (const screen of screens) {
    if (!foundScreens.has(screen) && !warnedMissingScreens.has(screen)) {
      warnedMissingScreens.add(screen);
      console.warn(
        `[offline] Tela ${screen} não encontrada no manifesto do build; ` +
          'ela não entrará no pacote offline. Confira as listas de telas em offlineCache.ts.'
      );
    }
  }
  for (const group of questionBankGroupsForContest(contestId)) {
    const prefix = `assets/${QUESTION_BANK_GROUP_CHUNK_PREFIX[group]}-`;
    for (const asset of manifest.assets) {
      if (asset.file.startsWith(prefix)) addWithStaticImports(asset.file);
    }
  }

  const files = [
    ...manifest.publicFiles,
    ...[...selected].map((file) => ({ file, size: byFile.get(file)?.size ?? 0 })),
    { file: 'offline-manifest.json', size: 0 },
  ].filter((entry, index, all) => all.findIndex((other) => other.file === entry.file) === index);

  return {
    buildId: manifest.buildId,
    kind,
    files,
    totalBytes: files.reduce((sum, entry) => sum + entry.size, 0),
  };
}

function readMeta(): Record<string, OfflineDownloadMeta> {
  try {
    const raw = localStorage.getItem(OFFLINE_META_KEY);
    return raw ? (JSON.parse(raw) as Record<string, OfflineDownloadMeta>) : {};
  } catch {
    return {};
  }
}

function writeMeta(meta: Record<string, OfflineDownloadMeta>): void {
  try {
    localStorage.setItem(OFFLINE_META_KEY, JSON.stringify(meta));
  } catch {
    // Sem localStorage o download continua válido; só o estado se perde.
  }
}

function metaKind(meta: OfflineDownloadMeta | undefined): OfflinePackageKind | undefined {
  if (!meta) return undefined;
  return meta.kind === 'essencial' ? 'essencial' : 'completo';
}

/**
 * Pacote selecionado para exibição/download: escolha explícita > preferência
 * lembrada > pacote já baixado neste concurso > padrão 'completo' (quem já
 * tinha o pacote antigo continua vendo Completo baixado, sem quebrar).
 */
function resolveKind(
  contestId: string,
  explicit?: OfflinePackageKind
): OfflinePackageKind {
  return (
    explicit ??
    getOfflinePackagePreference() ??
    metaKind(readMeta()[contestId]) ??
    'completo'
  );
}

async function missingFiles(base: string, files: string[]): Promise<string[]> {
  const cache = await caches.open(OFFLINE_CACHE_NAME);
  const missing: string[] = [];
  for (const file of files) {
    if (!(await cache.match(new URL(file, base)))) missing.push(file);
  }
  return missing;
}

export async function getOfflineStatus(
  contestId: string,
  explicitKind?: OfflinePackageKind
): Promise<OfflineStatus> {
  const kind = resolveKind(contestId, explicitKind);
  if (!isSupported()) return { state: 'unsupported', kind };
  const meta = readMeta()[contestId];
  const downloadedKind = metaKind(meta);
  const base = await baseUrl();
  let plans: Record<OfflinePackageKind, OfflinePlan>;
  try {
    const manifest = await fetchManifest(base);
    plans = {
      essencial: planForContest(manifest, contestId, 'essencial'),
      completo: planForContest(manifest, contestId, 'completo'),
    };
  } catch {
    // Offline ou manifesto inacessível: vale o registro local, se completo.
    // Sem manifesto não há tamanhos novos nem detecção de atualização.
    if (meta && (await missingFiles(base, meta.files)).length === 0) {
      return {
        state: 'downloaded',
        kind,
        downloadedKind,
        downloadedBytes: meta.bytes,
        downloadedAt: meta.downloadedAt,
      };
    }
    return { state: 'not-downloaded', kind, downloadedKind };
  }
  const plan = plans[kind];
  const sizes = { essencial: plans.essencial.totalBytes, completo: plans.completo.totalBytes };
  const baseStatus: OfflineStatus = {
    state: 'not-downloaded',
    kind,
    downloadedKind,
    sizes,
    totalBytes: plan.totalBytes,
    downloadedBytes: meta?.bytes,
    downloadedAt: meta?.downloadedAt,
  };
  if (!meta) return baseStatus;
  if (downloadedKind !== kind) {
    // Outro pacote está baixado: o selecionado ainda não é o registro
    // vigente. Baixar troca o pacote (reaproveitando o cache) e limpa o
    // excedente — a UI explica a troca a partir de downloadedKind.
    return baseStatus;
  }
  const missing = await missingFiles(base, plan.files.map((entry) => entry.file));
  if (missing.length > 0) {
    return {
      ...baseStatus,
      state: meta.buildId === plan.buildId ? 'not-downloaded' : 'update-available',
    };
  }
  return { ...baseStatus, state: 'downloaded' };
}

export async function downloadContestForOffline(
  contestId: string,
  kindOrProgress?: OfflinePackageKind | ((progress: OfflineProgress) => void),
  maybeProgress?: (progress: OfflineProgress) => void
): Promise<OfflineStatus> {
  const kind = resolveKind(
    contestId,
    typeof kindOrProgress === 'string' ? kindOrProgress : undefined
  );
  const onProgress = typeof kindOrProgress === 'function' ? kindOrProgress : maybeProgress;
  if (!isSupported()) return { state: 'unsupported', kind };
  const base = await baseUrl();
  const manifest = await fetchManifest(base);
  const plan = planForContest(manifest, contestId, kind);
  const sizes = {
    essencial: planForContest(manifest, contestId, 'essencial').totalBytes,
    completo: planForContest(manifest, contestId, 'completo').totalBytes,
  };
  const cache = await caches.open(OFFLINE_CACHE_NAME);

  let doneBytes = 0;
  let doneFiles = 0;
  const report = () =>
    onProgress?.({
      doneBytes,
      totalBytes: plan.totalBytes,
      doneFiles,
      totalFiles: plan.files.length,
    });
  report();

  for (const entry of plan.files) {
    const url = new URL(entry.file, base);
    if (!(await cache.match(url))) {
      const response = await fetch(url, { cache: 'reload' });
      if (!response.ok) {
        throw new Error(`Falha ao baixar ${entry.file} (HTTP ${response.status})`);
      }
      await cache.put(url, response);
    }
    doneBytes += entry.size;
    doneFiles += 1;
    report();
  }

  // Fontes do Google (CSS + arquivos): melhor esforço, resposta opaca.
  try {
    const fontStylesheet = document.querySelector<HTMLLinkElement>(
      'link[href*="fonts.googleapis.com"]'
    );
    if (fontStylesheet?.href && !(await cache.match(fontStylesheet.href))) {
      const response = await fetch(fontStylesheet.href, { mode: 'no-cors' });
      await cache.put(fontStylesheet.href, response);
    }
  } catch {
    // Sem fontes em cache o app usa a fonte do sistema offline.
  }

  const allMeta = readMeta();
  const previous = allMeta[contestId];
  allMeta[contestId] = {
    buildId: plan.buildId,
    bytes: plan.totalBytes,
    downloadedAt: Date.now(),
    files: plan.files.map((entry) => entry.file),
    kind,
  };
  writeMeta(allMeta);
  setOfflinePackagePreference(kind);

  // Limpeza do registro anterior deste concurso — versão antiga do build
  // ou o outro pacote (Completo→Essencial libera biblioteca/vídeos/etc.;
  // Essencial→Completo não apaga nada, pois o Essencial é subconjunto) —
  // sem tocar arquivos que outro concurso baixado ainda usa.
  if (previous) {
    const stillUsed = new Set(Object.values(allMeta).flatMap((meta) => meta.files));
    for (const file of previous.files) {
      if (!stillUsed.has(file)) await cache.delete(new URL(file, base));
    }
  }

  return {
    state: 'downloaded',
    kind,
    downloadedKind: kind,
    sizes,
    totalBytes: plan.totalBytes,
    downloadedBytes: plan.totalBytes,
    downloadedAt: allMeta[contestId].downloadedAt,
  };
}

export function formatOfflineSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  const mb = bytes / (1024 * 1024);
  return mb >= 0.1 ? `${mb.toFixed(1).replace('.', ',')} MB` : `${Math.round(bytes / 1024)} KB`;
}
