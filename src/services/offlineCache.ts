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
 * Troca de pacote: baixar o novo tipo reaproveita os assets com hash já
 * em cache (Essencial ⊂ Completo, então Completo→Essencial só refaz os
 * arquivos de nome fixo e libera o excedente; Essencial→Completo baixa
 * só a diferença) e remove os arquivos do registro anterior que nenhum
 * concurso baixado usa mais.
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

/**
 * Fetch com timeout: sem ele, uma requisição pendurada (rede que cai e
 * volta no meio do download) deixava a barra de progresso travada para
 * sempre. Arquivos do pacote ganham prazo maior (chunk de biblioteca em
 * rede lenta); o manifesto, curto.
 */
async function fetchWithTimeout(
  url: URL | string,
  init: RequestInit = {},
  timeoutMs = 30_000
): Promise<Response> {
  try {
    const signal =
      typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
        ? AbortSignal.timeout(timeoutMs)
        : undefined;
    return await fetch(url, { ...init, ...(signal ? { signal } : {}) });
  } catch (error) {
    const name = error instanceof Error ? error.name : '';
    if (name === 'TimeoutError' || name === 'AbortError') {
      throw new Error(
        'Tempo esgotado ao baixar o pacote offline. Verifique a conexão e tente de novo — o que já foi baixado é reaproveitado.'
      );
    }
    throw error;
  }
}

async function fetchManifest(base: string): Promise<OfflineManifest> {
  const response = await fetchWithTimeout(new URL('offline-manifest.json', base), {
    cache: 'no-cache',
  });
  if (!response.ok) throw new Error(`Manifesto offline indisponível (HTTP ${response.status})`);
  const manifest = (await response.json()) as OfflineManifest;
  if (!manifest || !Array.isArray(manifest.assets) || !Array.isArray(manifest.publicFiles)) {
    throw new Error('Manifesto offline inválido. Atualize a página e tente de novo.');
  }
  return manifest;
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

/**
 * Chunks extras de um grupo que NÃO carregam o prefixo do grupo: os
 * submódulos do lote Ces3 (ibgeCes3Matematica/Portugues/Tecnicos) ficam
 * fora do manualChunks, então o Rollup emite `ibgeCes3Questions-*.js`
 * separado do `data-questions-ibge-*.js`. Sem ele no plano, o
 * Promise.all do grupo IBGE rejeita offline (depois que uma troca de
 * versão do SW apaga o cache runtime) e o banco inteiro some.
 */
const EXTRA_GROUP_CHUNK_PREFIXES: Record<string, readonly string[]> = {
  ibge: ['ibgeCes3Questions'],
};

/** Chunks dinâmicos fora do plano de propósito (não avisar como órfãos). */
const KNOWN_EXCLUDED_DYNAMIC = [
  'VisualLab',
  'QuestionCharacterizationReview',
  'pdfExamImporter',
] as const;
const warnedOrphanChunks = new Set<string>();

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
    for (const dependency of asset.imports ?? []) addWithStaticImports(dependency);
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
    const prefixes = [
      QUESTION_BANK_GROUP_CHUNK_PREFIX[group],
      ...(EXTRA_GROUP_CHUNK_PREFIXES[group] ?? []),
    ];
    let foundGroup = false;
    for (const asset of manifest.assets) {
      if (prefixes.some((prefix) => asset.file.startsWith(`assets/${prefix}-`))) {
        foundGroup = true;
        addWithStaticImports(asset.file);
      }
    }
    if (!foundGroup && !warnedMissingScreens.has(`grupo:${group}`)) {
      warnedMissingScreens.add(`grupo:${group}`);
      console.warn(
        `[offline] Grupo de questões ${group} não encontrado no manifesto do build; ` +
          'ele não entrará no pacote offline. Confira os prefixos em questionBankGroups.ts.'
      );
    }
  }
  // Chunk dinâmico alcançável das telas/grupos selecionados mas fora do
  // plano (e fora das exclusões conhecidas): é o sintoma de um lote novo
  // emitido com nome próprio, como foi o ibgeCes3Questions. Avisar para
  // entrar em EXTRA_GROUP_CHUNK_PREFIXES antes de quebrar offline.
  const knownPrefixes = [
    ...OFFLINE_ALL_SCREENS,
    ...Object.values(QUESTION_BANK_GROUP_CHUNK_PREFIX),
    ...Object.values(EXTRA_GROUP_CHUNK_PREFIXES).flat(),
    ...KNOWN_EXCLUDED_DYNAMIC,
  ];
  for (const file of selected) {
    for (const dynamic of byFile.get(file)?.dynamicImports ?? []) {
      if (selected.has(dynamic) || warnedOrphanChunks.has(dynamic)) continue;
      if (knownPrefixes.some((prefix) => dynamic.startsWith(`assets/${prefix}-`))) continue;
      if (/^assets\/pdf-/.test(dynamic)) continue;
      warnedOrphanChunks.add(dynamic);
      console.warn(
        `[offline] Chunk dinâmico ${dynamic} é alcançável do pacote ${kind} mas não entrou no plano; ` +
          'se ele for necessário offline, inclua-o em offlineCache.ts.'
      );
    }
  }

  // Ordem de download: assets com hash primeiro e index.html/manifesto
  // por último. Se a quota estourar no meio de uma atualização, o HTML
  // velho (que aponta para os assets velhos ainda em cache) continua
  // íntegro em vez de apontar para assets novos que não couberam.
  const publicTail = manifest.publicFiles.filter(
    (entry) => entry.file === 'index.html' || entry.file === 'offline-manifest.json'
  );
  const files = [
    ...[...selected].map((file) => ({ file, size: byFile.get(file)?.size ?? 0 })),
    ...manifest.publicFiles.filter(
      (entry) => entry.file !== 'index.html' && entry.file !== 'offline-manifest.json'
    ),
    ...publicTail,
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
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object') return {};
    // Registro corrompido (files ausente/string, bytes NaN) não pode
    // derrubar status/download: entradas inválidas são descartadas e o
    // concurso volta a "não baixado" (os arquivos em cache são
    // reaproveitados no próximo download).
    const meta: Record<string, OfflineDownloadMeta> = {};
    for (const [contestId, value] of Object.entries(parsed)) {
      const entry = value as Partial<OfflineDownloadMeta> | null;
      if (
        entry &&
        typeof entry.buildId === 'string' &&
        Array.isArray(entry.files) &&
        entry.files.every((file) => typeof file === 'string')
      ) {
        meta[contestId] = {
          buildId: entry.buildId,
          bytes: Number.isFinite(entry.bytes) ? (entry.bytes as number) : 0,
          downloadedAt: Number.isFinite(entry.downloadedAt) ? (entry.downloadedAt as number) : 0,
          files: entry.files,
          kind: entry.kind === 'essencial' ? 'essencial' : entry.kind === 'completo' ? 'completo' : undefined,
        };
      }
    }
    return meta;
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

/**
 * Fila de downloads desta aba: clique duplo no mesmo tick, troca de
 * concurso com download em voo ou dois pacotes pedidos juntos
 * intercalavam fetch/cache/limpeza — a limpeza de um podia apagar
 * arquivo que o outro acabara de baixar (ainda sem registro) e o
 * registro final ficava apontando para arquivo ausente. Serializado,
 * cada download enxerga o registro/cache do anterior já fechado.
 */
let downloadQueue: Promise<unknown> = Promise.resolve();

export function downloadContestForOffline(
  contestId: string,
  kindOrProgress?: OfflinePackageKind | ((progress: OfflineProgress) => void),
  maybeProgress?: (progress: OfflineProgress) => void
): Promise<OfflineStatus> {
  const run = downloadQueue
    .catch(() => undefined)
    .then(() => downloadContestForOfflineOnce(contestId, kindOrProgress, maybeProgress));
  downloadQueue = run.catch(() => undefined);
  return run;
}

async function downloadContestForOfflineOnce(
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
    // Assets com hash são imutáveis: em cache, reaproveita. Arquivos de
    // nome fixo (index.html, manifesto, ícones, imagens de questões)
    // são sempre refeitos — reaproveitar o index.html velho numa
    // atualização deixava o pacote apontando para assets antigos que a
    // limpeza abaixo apaga, quebrando o offline justo após atualizar.
    const isHashedAsset = entry.file.startsWith('assets/');
    if (!isHashedAsset || !(await cache.match(url))) {
      const response = await fetchWithTimeout(url, { cache: 'reload' }, 120_000);
      if (!response.ok) {
        throw new Error(`Falha ao baixar ${entry.file} (HTTP ${response.status})`);
      }
      try {
        await cache.put(url, response);
      } catch (putError) {
        const name = putError instanceof Error ? putError.name : '';
        if (name === 'QuotaExceededError' || /quota/i.test(String(putError))) {
          // O que já coube fica em cache e é reaproveitado na próxima
          // tentativa; o registro anterior continua valendo.
          throw new Error(
            'Sem espaço de armazenamento neste aparelho para concluir o pacote. ' +
              'Libere espaço ou baixe o pacote Essencial (menor) e tente de novo — ' +
              'o que já foi baixado é reaproveitado.'
          );
        }
        throw putError;
      }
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
      const response = await fetchWithTimeout(fontStylesheet.href, { mode: 'no-cors' });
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
      if (!stillUsed.has(file)) {
        // Falha ao apagar um excedente não invalida o download concluído.
        await cache.delete(new URL(file, base)).catch(() => false);
      }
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
