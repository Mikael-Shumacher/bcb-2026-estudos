import {
  QUESTION_BANK_GROUP_CHUNK_PREFIX,
  questionBankGroupsForContest,
} from '../data/questionBankGroups';

/**
 * Download offline por concurso ("Baixar para offline" no painel).
 *
 * O build emite dist/offline-manifest.json (plugin no vite.config.ts) com
 * cada asset, seu tamanho e o grafo de imports. Aqui calculamos o
 * fechamento necessário para estudar sem rede no concurso ativo:
 * shell (index, ícones, CSS, JS inicial) + todas as telas de estudo
 * (Questões/Simulados, Revisão/Flashcards, Biblioteca/Vídeos/Redação,
 * Edital, Progressão/Kanban e a busca rápida Ctrl+K) e suas dependências
 * estáticas + chunks dos grupos de questões do concurso
 * (questionBankGroups) + imagens públicas de questões. Os arquivos vão para
 * um Cache Storage próprio, que o service worker preserva entre versões e
 * consulta antes da rede (cacheFirst usa caches.match global).
 *
 * A biblioteca (studyLibrary, ~2,7 MB) entrou no pacote: sem ela, a aba
 * Estudar inteira quebrava offline ao tentar baixar o chunk lazy, e a
 * busca rápida ficava sem livros/vídeos/leis. O tamanho total é mostrado
 * no botão antes de baixar.
 *
 * Fora do pacote, de propósito: importador de PDF (pdf.js + worker,
 * ~1,7 MB), o laboratório visual decorativo (VisualLab, dynamic import da
 * biblioteca) e acervos de questões dos outros concursos — quem quiser,
 * baixa trocando o concurso ativo.
 */
export const OFFLINE_CACHE_NAME = 'bcb-2026-offline-v1';
const OFFLINE_META_KEY = 'bcb-offline-download-v1';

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
}

export type OfflineStatusState =
  | 'unsupported'
  | 'not-downloaded'
  | 'downloaded'
  | 'update-available';

export interface OfflineStatus {
  state: OfflineStatusState;
  /** Tamanho do pacote do concurso (bytes, pelo manifesto atual). */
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
  files: { file: string; size: number }[];
  totalBytes: number;
}

/**
 * Telas de estudo lazy (App) que precisam funcionar sem rede. O fechamento
 * segue os imports estáticos de cada uma, então os acervos que elas usam
 * (studyLibrary, vade-mecum, drive, focado…) entram junto automaticamente.
 * ReviewView cobre Revisão inteira: checklist, flashcards (SM-2), agenda e
 * decorebas — os dados de flashcards já viajam no chunk inicial.
 * CommandPalette, após sair do import estático da biblioteca, é um chunk
 * leve; o acervo que ela busca via dynamic import já está no pacote pelas
 * telas de estudo.
 */
const OFFLINE_STUDY_SCREENS = [
  'QuestionsView',
  'SimuladosView',
  'ReviewView',
  'StudyLibraryView',
  'VideosView',
  'EssayView',
  'EditalView',
  'ProgressaoView',
  'KanbanBoardSection',
  'CommandPalette',
  'ContestDialog',
  'SettingsDialog',
  'SyncDialog',
  // Serviços que o App carrega via dynamic import (fora do chunk inicial):
  // sem entrar aqui, o fechamento (só imports estáticos) os deixaria fora do
  // pacote offline e o primeiro sync/reparo sem rede falharia ao buscar o
  // chunk. São pequenos e preservam o comportamento anterior ao lazy.
  'githubSync',
  'publicExamApi',
] as const;

const OFFLINE_STUDY_SCREEN_PATTERN = new RegExp(
  `assets\\/(${OFFLINE_STUDY_SCREENS.join('|')})-[^/]+\\.js$`
);

/** Telas já avisadas como ausentes do manifesto (evita repetir o aviso). */
const warnedMissingScreens = new Set<string>();

function planForContest(manifest: OfflineManifest, contestId: string): OfflinePlan {
  const byFile = new Map(manifest.assets.map((asset) => [asset.file, asset]));
  const selected = new Set<string>();

  const addWithStaticImports = (file: string) => {
    if (selected.has(file)) return;
    const asset = byFile.get(file);
    if (!asset) return;
    selected.add(file);
    for (const dependency of asset.imports) addWithStaticImports(dependency);
  };

  const foundScreens = new Set<string>();
  for (const asset of manifest.assets) {
    if (asset.isEntry) addWithStaticImports(asset.file);
    if (asset.file.endsWith('.css')) addWithStaticImports(asset.file);
    const screen = OFFLINE_STUDY_SCREEN_PATTERN.exec(asset.file);
    if (screen) {
      foundScreens.add(screen[1]);
      addWithStaticImports(asset.file);
    }
  }
  // Se uma tela for renomeada/fundida num chunk compartilhado, o regex
  // acima passa a ignorá-la em silêncio e ela quebra offline. Avisar no
  // console para o problema aparecer no primeiro teste, não no uso real.
  for (const screen of OFFLINE_STUDY_SCREENS) {
    if (!foundScreens.has(screen) && !warnedMissingScreens.has(screen)) {
      warnedMissingScreens.add(screen);
      console.warn(
        `[offline] Tela ${screen} não encontrada no manifesto do build; ` +
          'ela não entrará no pacote offline. Confira OFFLINE_STUDY_SCREENS em offlineCache.ts.'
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

async function missingFiles(base: string, files: string[]): Promise<string[]> {
  const cache = await caches.open(OFFLINE_CACHE_NAME);
  const missing: string[] = [];
  for (const file of files) {
    if (!(await cache.match(new URL(file, base)))) missing.push(file);
  }
  return missing;
}

export async function getOfflineStatus(contestId: string): Promise<OfflineStatus> {
  if (!isSupported()) return { state: 'unsupported' };
  const meta = readMeta()[contestId];
  const base = await baseUrl();
  let plan: OfflinePlan | null = null;
  try {
    plan = planForContest(await fetchManifest(base), contestId);
  } catch {
    // Offline ou manifesto inacessível: vale o registro local, se completo.
    if (meta && (await missingFiles(base, meta.files)).length === 0) {
      return { state: 'downloaded', downloadedBytes: meta.bytes, downloadedAt: meta.downloadedAt };
    }
    return { state: 'not-downloaded' };
  }
  if (!meta) return { state: 'not-downloaded', totalBytes: plan.totalBytes };
  const missing = await missingFiles(base, plan.files.map((entry) => entry.file));
  if (missing.length > 0) {
    return meta.buildId === plan.buildId
      ? { state: 'not-downloaded', totalBytes: plan.totalBytes }
      : {
          state: 'update-available',
          totalBytes: plan.totalBytes,
          downloadedBytes: meta.bytes,
          downloadedAt: meta.downloadedAt,
        };
  }
  return {
    state: 'downloaded',
    totalBytes: plan.totalBytes,
    downloadedBytes: meta.bytes,
    downloadedAt: meta.downloadedAt,
  };
}

export async function downloadContestForOffline(
  contestId: string,
  onProgress?: (progress: OfflineProgress) => void
): Promise<OfflineStatus> {
  if (!isSupported()) return { state: 'unsupported' };
  const base = await baseUrl();
  const plan = planForContest(await fetchManifest(base), contestId);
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
  };
  writeMeta(allMeta);

  // Limpeza da versão anterior deste concurso (sem tocar arquivos que
  // outro concurso baixado ainda usa).
  if (previous && previous.buildId !== plan.buildId) {
    const stillUsed = new Set(Object.values(allMeta).flatMap((meta) => meta.files));
    for (const file of previous.files) {
      if (!stillUsed.has(file)) await cache.delete(new URL(file, base));
    }
  }

  return {
    state: 'downloaded',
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
