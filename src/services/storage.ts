import {
  AppSettings,
  CloudBackendConfig,
  DailyActivityCounters,
  SyncedDeviceInfo,
  UserStudyState,
} from '../types';
import { canonicalVideoId, normalizeVideoIds } from '../data/videoCuration';
import { mergeQuestionReview, normalizeQuestionReview } from './reviewQueue';
import {
  BUILTIN_BCB_CONTEST,
  BUILTIN_ENEM_CONTEST,
  BUILTIN_IBGE_CONTEST,
  BUILTIN_IPREV_MA_CONTEST,
  BUILTIN_ITA_CONTEST,
  BUILTIN_OAB_CONTEST,
} from '../data/contestTemplates';

export const DEFAULT_SETTINGS: AppSettings = {
  fontSize: 'md',
  onlyRealAndLawQuestions: false,
  autoShowExplanation: true,
  speechRate: 1.0,
  simuladoMinutesPerQuestion: 3,
};

const ALL_BUILTIN_CONTESTS = [
  BUILTIN_IPREV_MA_CONTEST,
  BUILTIN_IBGE_CONTEST,
  BUILTIN_BCB_CONTEST,
  BUILTIN_ENEM_CONTEST,
  BUILTIN_ITA_CONTEST,
  BUILTIN_OAB_CONTEST,
];

function syncBuiltinContestMetadata(contests: UserStudyState['contests']): UserStudyState['contests'] {
  const builtins = new Map(ALL_BUILTIN_CONTESTS.map((contest) => [contest.id, contest]));
  const update = (contest: UserStudyState['contests'][number]) => {
    const official = builtins.get(contest.id);
    if (!official) return contest;
    return {
      ...contest,
      name: official.name,
      orgao: official.orgao,
      cargo: official.cargo,
      banca: official.banca,
      examDate: official.examDate,
      color: official.color,
      notes: official.notes,
      isBuiltin: true,
    };
  };
  const existingById = new Map(contests.map((contest) => [contest.id, contest]));
  const orderedBuiltins = ALL_BUILTIN_CONTESTS
    .filter((contest) => existingById.has(contest.id))
    .map((contest) => update(existingById.get(contest.id)!));
  const customContests = contests.filter((contest) => !builtins.has(contest.id));
  return [...orderedBuiltins, ...customContests];
}

const DB_NAME = 'bcb2026_study_db';
const DB_VERSION = 2;
const STORE_NAME = 'kv';
const STATE_KEY = 'user_study_state_v1';
const AUTH_KEY = 'github_sync_auth_v1';
const DEVICE_KEY = 'bcb2026_device_info_v1';
const THEME_KEY = 'bcb2026_theme_pref';

function normalizeVideoNotes(notes: Record<string, string> | undefined): Record<string, string> {
  const normalized: Record<string, string> = {};
  for (const [id, note] of Object.entries(notes ?? {})) {
    const canonical = canonicalVideoId(id);
    if (id === canonical || !(canonical in normalized)) normalized[canonical] = note;
  }
  return normalized;
}

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOrCreateDeviceInfo(): SyncedDeviceInfo {
  try {
    const raw = localStorage.getItem(DEVICE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SyncedDeviceInfo;
      if (parsed && typeof parsed.deviceId === 'string' && parsed.deviceId) {
        parsed.lastSeenAt = Date.now();
        localStorage.setItem(DEVICE_KEY, JSON.stringify(parsed));
        return parsed;
      }
    }
  } catch {
    // ignore
  }
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  let platform = 'Web';
  if (/Android/i.test(ua)) platform = 'Android';
  else if (/iPhone|iPad|iPod/i.test(ua)) platform = 'iOS / iPadOS';
  else if (/Windows/i.test(ua)) platform = 'Windows';
  else if (/Mac OS/i.test(ua)) platform = 'macOS';
  else if (/Linux/i.test(ua)) platform = 'Linux';

  const isMobile = /Mobile|Android|iPhone/i.test(ua);
  const label = `${platform} (${isMobile ? 'Celular' : 'Desktop/Tablet'})`;
  const info: SyncedDeviceInfo = {
    deviceId: `dev-${Math.random().toString(36).slice(2, 10)}`,
    label,
    platform,
    lastSeenAt: Date.now(),
  };
  try {
    localStorage.setItem(DEVICE_KEY, JSON.stringify(info));
  } catch {
    // ignore
  }
  return info;
}

export function createInitialStudyState(): UserStudyState {
  const dev = getOrCreateDeviceInfo();
  return {
    version: 6,
    updatedAt: Date.now(),
    activeContestId: BUILTIN_IPREV_MA_CONTEST.id,
    contests: [...ALL_BUILTIN_CONTESTS],
    answers: {},
    favorites: [],
    topicProgress: {},
    readArticles: [],
    articleNotes: {},
    questionNotes: {},
    readBooks: [],
    bookReadChapters: {},
    favoriteBooks: [],
    customBooks: [],
    watchedVideos: [],
    favoriteVideos: [],
    videoNotes: {},
    customVideos: [],
    customQuestions: [],
    customFlashcards: [],
    flashcardProgress: {},
    questionReview: {},
    simulados: [],
    essays: [],
    studySessions: [],
    dailyActivity: {},
    eventLog: [],
    vadeHighlights: {},
    readVadeArticles: [],
    favoriteVadeArticles: [],
    devices: { [dev.deviceId]: dev },
    dailyGoalQuestions: 25,
    dailyGoalMinutes: 90,
    settings: { ...DEFAULT_SETTINGS },
    kanbanTasks: [],
    completedDriveIds: [],
    completedEnemUnitItems: [],
    syncPresenceAt: {},
  };
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB indisponível'));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function freshnessOf(value: unknown): number {
  if (!value || typeof value !== 'object') return 0;
  const v = value as Record<string, unknown>;
  const stamp = v.updatedAt ?? v.lastSyncedAt;
  return typeof stamp === 'number' && Number.isFinite(stamp) ? stamp : 0;
}

async function idbGet<T>(key: string): Promise<T | null> {
  let fromIdb: T | null = null;
  try {
    const db = await openDB();
    fromIdb = await new Promise<T | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    // Fallback to localStorage below.
  }
  let fromLs: T | null = null;
  try {
    const raw = localStorage.getItem(key);
    fromLs = raw ? (JSON.parse(raw) as T) : null;
  } catch {
    fromLs = null;
  }
  if (fromIdb === null) return fromLs;
  if (fromLs === null) return fromIdb;
  // Se uma gravação no IndexedDB falhou (quota/privado) mas a do
  // localStorage deu certo, a cópia do localStorage é a mais nova:
  // devolver a do IndexedDB ressuscitaria progresso antigo.
  return freshnessOf(fromLs) > freshnessOf(fromIdb) ? fromLs : fromIdb;
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  let idbOk = false;
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error ?? new Error('Transação abortada'));
    });
    idbOk = true;
  } catch {
    // fallback below
  }
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Sem espaço no localStorage: remove a cópia antiga para ela não
    // ressuscitar como "mais nova" se o IndexedDB for limpo depois.
    if (idbOk) {
      try {
        localStorage.removeItem(key);
      } catch {
        // ignore
      }
    }
  }
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function asRecord<T>(value: unknown): Record<string, T> {
  if (!isPlainRecord(value)) return {};
  const out: Record<string, T> = {};
  for (const [k, v] of Object.entries(value)) {
    if (v !== null && typeof v === 'object') out[k] = v as T;
  }
  return out;
}

/**
 * Answers vindas de fora: preserva o registro como está, só descarta um
 * resolvedTopicId com tipo errado (backup corrompido/versão futura) para
 * ele não vazar para o domínio — ausente, a resposta conta pelo topicId,
 * como no histórico antigo.
 */
function normalizeAnswers(value: unknown): UserStudyState['answers'] {
  const answers = asRecord<UserStudyState['answers'][string]>(value);
  for (const [qid, rec] of Object.entries(answers)) {
    if (
      rec.resolvedTopicId !== undefined &&
      (typeof rec.resolvedTopicId !== 'string' || rec.resolvedTopicId.length === 0)
    ) {
      const { resolvedTopicId: _invalid, ...rest } = rec;
      answers[qid] = rest;
    }
  }
  return answers;
}

function asStringRecord(value: unknown): Record<string, string> {
  if (!isPlainRecord(value)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(value)) {
    if (typeof v === 'string') out[k] = v;
  }
  return out;
}

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

function asIdArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : [];
}

function finiteOr(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

// ---------------------------------------------------------------------------
// Sync: tombstones de presença + dailyActivity por aparelho
//
// Coleções que o merge unia (desmarcar num aparelho ressuscitava ao
// sincronizar com outro que ainda tinha o item):
// - arrays de ids (favoritos, lidos, assistidos, concluídos...);
// - capítulos lidos por livro (id = `${bookId}#${indice}`);
// - registros de notas/destaques (excluir a nota ressuscitava);
// - arrays de objetos por id (excluir redação/tarefa/concurso ressuscitava).
// topicProgress/flashcardProgress/answers/questionReview já têm carimbo
// próprio (updatedAt/lastReviewedAt/answeredAt) e merge LWW —
// questionReview nunca é excluído (dominada é tombstone), então não
// precisa de presença; answers ganha carimbo
// de presença só quando muda sem answeredAt novo (alternar errorReason).
// studySessions/eventLog são logs append-only com teto: fora, de propósito
// (podar o log não é exclusão do usuário).
//
// syncPresenceAt[`${colecao}:${id}`] = quando a presença mudou pela última
// vez (marcar ou desmarcar). No merge vence o carimbo mais novo; sem
// carimbo dos dois lados (estado antigo) vale a união de antes; empate
// prefere presente (nunca perder progresso por empate de relógio).
// ---------------------------------------------------------------------------

export const SYNC_PRESENCE_CAP = 2500;
const LEGACY_DEVICE_KEY = 'legacy';

const ID_ARRAY_COLLECTIONS = [
  'favorites',
  'readArticles',
  'readBooks',
  'favoriteBooks',
  'watchedVideos',
  'favoriteVideos',
  'readVadeArticles',
  'favoriteVadeArticles',
  'completedDriveIds',
  'completedEnemUnitItems',
] as const;

const NOTE_RECORD_COLLECTIONS = [
  'articleNotes',
  'questionNotes',
  'videoNotes',
  'vadeHighlights',
] as const;

const OBJECT_ARRAY_COLLECTIONS = [
  'contests',
  'customBooks',
  'customVideos',
  'customQuestions',
  'customFlashcards',
  'simulados',
  'essays',
  'kanbanTasks',
] as const;

const VIDEO_ID_COLLECTIONS: ReadonlySet<string> = new Set([
  'watchedVideos',
  'favoriteVideos',
  'videoNotes',
]);

function presenceKey(collection: string, id: string): string {
  return `${collection}:${id}`;
}

function splitPresenceKey(key: string): [string, string] | null {
  const idx = key.indexOf(':');
  if (idx <= 0 || idx === key.length - 1) return null;
  return [key.slice(0, idx), key.slice(idx + 1)];
}

/** Mantém só os carimbos mais recentes: tombstone velho demais sai do mapa. */
export function pruneSyncPresenceAt(
  map: Record<string, number>,
  cap: number = SYNC_PRESENCE_CAP
): Record<string, number> {
  const entries = Object.entries(map);
  if (entries.length <= cap) return map;
  entries.sort((a, b) => b[1] - a[1]);
  return Object.fromEntries(entries.slice(0, cap));
}

function normalizeSyncPresenceAt(value: unknown): Record<string, number> {
  if (!isPlainRecord(value)) return {};
  const out: Record<string, number> = {};
  for (const [key, stamp] of Object.entries(value)) {
    if (typeof stamp !== 'number' || !Number.isFinite(stamp) || stamp <= 0) continue;
    const parts = splitPresenceKey(key);
    if (!parts) continue;
    const [collection, rawId] = parts;
    // Vídeos têm ids canônicos: carimbo gravado com alias antigo precisa
    // casar com o id canônico que está no array.
    const id = VIDEO_ID_COLLECTIONS.has(collection) ? canonicalVideoId(rawId) : rawId;
    const canonicalKey = presenceKey(collection, id);
    if ((out[canonicalKey] ?? 0) < stamp) out[canonicalKey] = stamp;
  }
  return pruneSyncPresenceAt(out);
}

const DAILY_COUNTER_FIELDS = [
  'questionsAnswered',
  'questionsCorrect',
  'studyMinutes',
  'flashcardsReviewed',
] as const;

function zeroDailyCounters(): DailyActivityCounters {
  return { questionsAnswered: 0, questionsCorrect: 0, studyMinutes: 0, flashcardsReviewed: 0 };
}

function normalizeDailyCounters(value: unknown): DailyActivityCounters {
  const rec = isPlainRecord(value) ? value : {};
  const out = zeroDailyCounters();
  for (const field of DAILY_COUNTER_FIELDS) {
    out[field] = Math.max(0, finiteOr(rec[field], 0));
  }
  return out;
}

function sumDailyCounters(byDevice: Record<string, DailyActivityCounters>): DailyActivityCounters {
  const total = zeroDailyCounters();
  for (const counters of Object.values(byDevice)) {
    for (const field of DAILY_COUNTER_FIELDS) total[field] += counters[field];
  }
  return total;
}

function normalizeDailyActivity(saved: unknown): UserStudyState['dailyActivity'] {
  const dailyActivity: UserStudyState['dailyActivity'] = {};
  for (const [date, act] of Object.entries(asRecord<UserStudyState['dailyActivity'][string]>(saved))) {
    const stored = normalizeDailyCounters(act);
    const byDevice: Record<string, DailyActivityCounters> = {};
    if (isPlainRecord(act?.byDevice)) {
      for (const [deviceId, counters] of Object.entries(act.byDevice)) {
        if (typeof deviceId === 'string' && deviceId) {
          byDevice[deviceId] = normalizeDailyCounters(counters);
        }
      }
    }
    // Total salvo acima da soma por aparelho = atividade de versão antiga
    // (sem byDevice) ou de aparelho em versão antiga. Vai para o balde
    // compartilhado 'legacy': no merge ele entra por max (não duplica a
    // mesma origem sincronizada duas vezes) e nunca regride o total.
    const summed = sumDailyCounters(byDevice);
    const excess = zeroDailyCounters();
    let hasExcess = false;
    for (const field of DAILY_COUNTER_FIELDS) {
      excess[field] = Math.max(0, stored[field] - summed[field]);
      if (excess[field] > 0) hasExcess = true;
    }
    if (hasExcess) {
      const legacy = byDevice[LEGACY_DEVICE_KEY] ?? zeroDailyCounters();
      for (const field of DAILY_COUNTER_FIELDS) legacy[field] += excess[field];
      byDevice[LEGACY_DEVICE_KEY] = legacy;
    }
    const total = sumDailyCounters(byDevice);
    dailyActivity[date] = {
      date,
      questionsAnswered: total.questionsAnswered,
      questionsCorrect: total.questionsCorrect,
      studyMinutes: total.studyMinutes,
      flashcardsReviewed: total.flashcardsReviewed,
      ...(Object.keys(byDevice).length > 0 ? { byDevice } : {}),
    };
  }
  return dailyActivity;
}

function idSetOf(values: readonly string[] | undefined): Set<string> {
  return new Set(Array.isArray(values) ? values.filter((v) => typeof v === 'string') : []);
}

/**
 * Registra no estado resultante de uma mutação local: (1) carimbos de
 * presença do que foi marcado/desmarcado/criado/excluído em relação ao
 * estado anterior e (2) a atribuição do incremento de dailyActivity ao
 * aparelho atual. Chamado centralmente pelo mutateState do App — NÃO usar
 * em import/reset/merge (o estado já traz os metadados certos; atribuir o
 * delta do merge ao aparelho local duplicaria a atividade do outro).
 */
export function recordSyncMeta(
  prev: UserStudyState,
  next: UserStudyState,
  deviceId: string,
  now: number = Date.now()
): UserStudyState {
  const presence: Record<string, number> = { ...(next.syncPresenceAt ?? prev.syncPresenceAt ?? {}) };
  let presenceDirty = false;
  const stamp = (collection: string, id: string) => {
    presence[presenceKey(collection, id)] = now;
    presenceDirty = true;
  };
  const diffIdSets = (collection: string, before: Set<string>, after: Set<string>) => {
    for (const id of after) if (!before.has(id)) stamp(collection, id);
    for (const id of before) if (!after.has(id)) stamp(collection, id);
  };

  for (const collection of ID_ARRAY_COLLECTIONS) {
    diffIdSets(collection, idSetOf(prev[collection]), idSetOf(next[collection]));
  }
  const chapterIds = (state: UserStudyState): Set<string> => {
    const ids = new Set<string>();
    for (const [bookId, chapters] of Object.entries(state.bookReadChapters ?? {})) {
      if (Array.isArray(chapters)) {
        for (const idx of chapters) if (typeof idx === 'number') ids.add(`${bookId}#${idx}`);
      }
    }
    return ids;
  };
  diffIdSets('bookReadChapters', chapterIds(prev), chapterIds(next));

  for (const collection of NOTE_RECORD_COLLECTIONS) {
    const before = (prev[collection] ?? {}) as Record<string, string>;
    const after = (next[collection] ?? {}) as Record<string, string>;
    for (const id of new Set([...Object.keys(before), ...Object.keys(after)])) {
      if (before[id] !== after[id]) stamp(collection, id);
    }
  }

  for (const collection of OBJECT_ARRAY_COLLECTIONS) {
    const before = idSetOf((prev[collection] ?? []).map((item) => item?.id));
    const after = idSetOf((next[collection] ?? []).map((item) => item?.id));
    diffIdSets(collection, before, after);
  }

  // answers: só carimba mudança sem answeredAt novo (ex.: tirar o
  // errorReason); responder já atualiza answeredAt e o merge usa ele.
  for (const [qid, rec] of Object.entries(next.answers ?? {})) {
    const before = prev.answers?.[qid];
    if (before && before !== rec && before.answeredAt === rec.answeredAt) {
      stamp('answers', qid);
    }
  }

  // dailyActivity: o delta positivo de cada dia é atividade DESTE aparelho.
  let dailyActivity = next.dailyActivity;
  let dailyDirty = false;
  for (const [date, act] of Object.entries(next.dailyActivity ?? {})) {
    const prevAct = prev.dailyActivity?.[date];
    const delta = zeroDailyCounters();
    let hasDelta = false;
    for (const field of DAILY_COUNTER_FIELDS) {
      delta[field] = Math.max(0, (act[field] ?? 0) - (prevAct?.[field] ?? 0));
      if (delta[field] > 0) hasDelta = true;
    }
    if (!hasDelta) continue;
    const byDevice: Record<string, DailyActivityCounters> = {};
    for (const [dev, counters] of Object.entries(act.byDevice ?? prevAct?.byDevice ?? {})) {
      byDevice[dev] = { ...normalizeDailyCounters(counters) };
    }
    if (Object.keys(byDevice).length === 0 && prevAct) {
      // Dia legado ainda sem byDevice: o que já existia não é deste
      // aparelho necessariamente; preserva no balde compartilhado.
      const legacy = normalizeDailyCounters(prevAct);
      if (DAILY_COUNTER_FIELDS.some((field) => legacy[field] > 0)) {
        byDevice[LEGACY_DEVICE_KEY] = legacy;
      }
    }
    const mine = byDevice[deviceId] ?? zeroDailyCounters();
    for (const field of DAILY_COUNTER_FIELDS) mine[field] += delta[field];
    byDevice[deviceId] = mine;
    const total = sumDailyCounters(byDevice);
    if (!dailyDirty) {
      dailyActivity = { ...next.dailyActivity };
      dailyDirty = true;
    }
    dailyActivity[date] = { ...act, ...total, byDevice };
  }

  if (!presenceDirty && !dailyDirty) return next;
  return {
    ...next,
    dailyActivity,
    syncPresenceAt: presenceDirty ? pruneSyncPresenceAt(presence) : next.syncPresenceAt,
  };
}

/**
 * Normaliza um estado vindo de fora (IndexedDB antigo, backup importado,
 * Gist/repo/API): campos com tipo errado viram o padrão em vez de quebrar
 * a UI (ex.: answers como array, contests sem customTopics, metas NaN).
 */
export function normalizeStudyState(savedInput: Partial<UserStudyState> | null | undefined): UserStudyState {
  const saved = (isPlainRecord(savedInput) ? savedInput : {}) as Partial<UserStudyState>;
  const base = createInitialStudyState();
  const dev = getOrCreateDeviceInfo();
  const savedContests = asArray<UserStudyState['contests'][number]>(saved.contests).filter(
    (c) => isPlainRecord(c) && typeof c.id === 'string' && c.id.length > 0
  ).map((c) => ({ ...c, customTopics: asArray<UserStudyState['contests'][number]['customTopics'][number]>(c.customTopics) }));
  let contests = savedContests.length > 0 ? [...savedContests] : [...ALL_BUILTIN_CONTESTS];
  for (const bc of ALL_BUILTIN_CONTESTS) {
    if (!contests.some((c) => c.id === bc.id)) {
      contests = [...contests, bc];
    }
  }
  contests = syncBuiltinContestMetadata(contests);
  const dailyActivity = normalizeDailyActivity(saved.dailyActivity);
  const answers = normalizeAnswers(saved.answers);
  return {
    ...base,
    ...saved,
    version: Math.max(6, finiteOr(saved.version, 6)),
    updatedAt: finiteOr(saved.updatedAt, base.updatedAt),
    activeContestId:
      saved.activeContestId && contests.some((c) => c.id === saved.activeContestId)
        ? saved.activeContestId
        : BUILTIN_IPREV_MA_CONTEST.id,
    contests,
    answers,
    favorites: asIdArray(saved.favorites),
    topicProgress: asRecord(saved.topicProgress),
    readArticles: asIdArray(saved.readArticles),
    articleNotes: asStringRecord(saved.articleNotes),
    questionNotes: asStringRecord(saved.questionNotes),
    readBooks: asIdArray(saved.readBooks),
    bookReadChapters: asRecord(saved.bookReadChapters),
    favoriteBooks: asIdArray(saved.favoriteBooks),
    customBooks: asArray(saved.customBooks),
    vadeHighlights: asRecord(saved.vadeHighlights),
    readVadeArticles: asIdArray(saved.readVadeArticles),
    favoriteVadeArticles: asIdArray(saved.favoriteVadeArticles),
    watchedVideos: normalizeVideoIds(asIdArray(saved.watchedVideos)),
    favoriteVideos: normalizeVideoIds(asIdArray(saved.favoriteVideos)),
    videoNotes: normalizeVideoNotes(asStringRecord(saved.videoNotes)),
    customVideos: asArray(saved.customVideos),
    customQuestions: asArray(saved.customQuestions),
    customFlashcards: asArray(saved.customFlashcards),
    flashcardProgress: asRecord(saved.flashcardProgress),
    // Fila "Revisar hoje": sanitiza o salvo e materializa a entrada das
    // questões erradas de estado antigo (vencimento answeredAt + 1 dia).
    questionReview: normalizeQuestionReview(answers, saved.questionReview),
    simulados: asArray(saved.simulados),
    essays: asArray(saved.essays),
    studySessions: asArray(saved.studySessions),
    dailyActivity,
    eventLog: asArray<UserStudyState['eventLog'][number]>(saved.eventLog).slice(0, 300),
    devices: { ...asRecord<SyncedDeviceInfo>(saved.devices), [dev.deviceId]: dev },
    dailyGoalQuestions: Math.max(1, finiteOr(saved.dailyGoalQuestions, base.dailyGoalQuestions)),
    dailyGoalMinutes: Math.max(1, finiteOr(saved.dailyGoalMinutes, base.dailyGoalMinutes)),
    settings: { ...base.settings!, ...(isPlainRecord(saved.settings) ? saved.settings : {}) },
    kanbanTasks: asArray(saved.kanbanTasks),
    completedDriveIds: asIdArray(saved.completedDriveIds),
    completedEnemUnitItems: asIdArray(saved.completedEnemUnitItems),
    syncPresenceAt: normalizeSyncPresenceAt(saved.syncPresenceAt),
  };
}

export async function loadStudyState(): Promise<UserStudyState> {
  const saved = await idbGet<Partial<UserStudyState>>(STATE_KEY);
  let legacyQNotes: Record<string, string> = {};
  try {
    const rawNotes = localStorage.getItem('concursos_qnotes_v1');
    if (rawNotes) {
      const parsed = JSON.parse(rawNotes);
      if (parsed && typeof parsed === 'object') legacyQNotes = parsed as Record<string, string>;
    }
  } catch {
    // ignore
  }
  const normalized = normalizeStudyState(saved);
  if (Object.keys(legacyQNotes).length > 0) {
    normalized.questionNotes = { ...legacyQNotes, ...(normalized.questionNotes ?? {}) };
  }
  return normalized;
}

export async function saveStudyState(state: UserStudyState): Promise<void> {
  await idbSet(STATE_KEY, state);
}

export async function loadCloudAuth(): Promise<CloudBackendConfig | null> {
  const cfg = await idbGet<Partial<CloudBackendConfig>>(AUTH_KEY);
  if (!cfg || !cfg.token) return null;
  return {
    mode: cfg.mode ?? 'github_gist',
    token: cfg.token,
    username: cfg.username ?? 'usuario',
    avatarUrl: cfg.avatarUrl ?? '',
    name: cfg.name ?? cfg.username ?? 'Usuário',
    gistId: cfg.gistId ?? null,
    repoFullName: cfg.repoFullName,
    apiBaseUrl: cfg.apiBaseUrl,
    lastSyncedAt: cfg.lastSyncedAt ?? null,
    pendingChanges: cfg.pendingChanges ?? 0,
  };
}

export async function saveCloudAuth(config: CloudBackendConfig | null): Promise<void> {
  if (!config) {
    try {
      const db = await openDB();
      await new Promise<void>((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(AUTH_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch {
      // ignore
    }
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch {
      // ignore
    }
    return;
  }
  await idbSet(AUTH_KEY, config);
}

export function loadThemePref(): 'system' | 'light' | 'dark' {
  try {
    const v = localStorage.getItem(THEME_KEY);
    if (v === 'light' || v === 'dark' || v === 'system') return v;
  } catch {
    // ignore
  }
  return 'system';
}

export function saveThemePref(theme: 'system' | 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export function mergeStudyStates(localInput: UserStudyState, remoteInput: UserStudyState): UserStudyState {
  const local = normalizeStudyState(localInput);
  const remote = normalizeStudyState(remoteInput);
  const localPresence = local.syncPresenceAt ?? {};
  const remotePresence = remote.syncPresenceAt ?? {};
  const mergedPresence: Record<string, number> = { ...remotePresence };
  for (const [key, stamp] of Object.entries(localPresence)) {
    if ((mergedPresence[key] ?? 0) < stamp) mergedPresence[key] = stamp;
  }
  const presenceIdsOf = (collection: string): Set<string> => {
    const ids = new Set<string>();
    for (const map of [localPresence, remotePresence]) {
      for (const key of Object.keys(map)) {
        const parts = splitPresenceKey(key);
        if (parts && parts[0] === collection) ids.add(parts[1]);
      }
    }
    return ids;
  };
  /**
   * Decide a presença de cada id pelo carimbo mais novo (tombstone).
   * Sem carimbo dos dois lados: união (estado antigo). Empate: presente.
   * aliveStamp permite ao item presente "falar" pelo seu carimbo interno
   * (ex.: redação editada depois da exclusão no outro aparelho volta).
   */
  const resolvePresence = (
    collection: string,
    localIds: Set<string>,
    remoteIds: Set<string>,
    aliveStamp?: (id: string, side: 'local' | 'remote') => number
  ): Set<string> => {
    const present = new Set<string>();
    const allIds = new Set([...localIds, ...remoteIds, ...presenceIdsOf(collection)]);
    for (const id of allIds) {
      const key = presenceKey(collection, id);
      const localScore = Math.max(
        localPresence[key] ?? 0,
        localIds.has(id) ? (aliveStamp?.(id, 'local') ?? 0) : 0
      );
      const remoteScore = Math.max(
        remotePresence[key] ?? 0,
        remoteIds.has(id) ? (aliveStamp?.(id, 'remote') ?? 0) : 0
      );
      const isPresent =
        localScore > remoteScore
          ? localIds.has(id)
          : remoteScore > localScore
            ? remoteIds.has(id)
            : localIds.has(id) || remoteIds.has(id);
      if (isPresent) present.add(id);
    }
    return present;
  };
  const mergeIdArray = (collection: (typeof ID_ARRAY_COLLECTIONS)[number]): string[] => {
    const present = resolvePresence(
      collection,
      idSetOf(local[collection]),
      idSetOf(remote[collection])
    );
    const ordered: string[] = [];
    for (const id of [...(remote[collection] ?? []), ...(local[collection] ?? [])]) {
      if (present.has(id) && !ordered.includes(id)) ordered.push(id);
    }
    return ordered;
  };

  const answers = { ...remote.answers };
  for (const [qid, rec] of Object.entries(local.answers)) {
    const existing = answers[qid];
    // Carimbo de presença cobre mudança sem answeredAt novo (errorReason);
    // attempts continua sempre o maior dos dois lados (XP não regride).
    const key = presenceKey('answers', qid);
    const localStamp = Math.max(rec.answeredAt, localPresence[key] ?? 0);
    const remoteStamp = existing
      ? Math.max(existing.answeredAt, remotePresence[key] ?? 0)
      : 0;
    // resolvedTopicId: se o vencedor do LWW não tem o campo (aparelho em
    // versão antiga) mas o perdedor tem, com o mesmo topicId original,
    // preserva o mapeamento — senão o sync apagaria o crédito de domínio
    // já conquistado no concurso mapeado. TopicId diferente = resposta de
    // outro contexto; aí vale só o vencedor, sem transplantar mapeamento.
    const preservedResolvedTopicId = (
      winner: UserStudyState['answers'][string],
      loser: UserStudyState['answers'][string] | undefined
    ): string | undefined =>
      winner.resolvedTopicId ||
      (loser?.resolvedTopicId && loser.topicId === winner.topicId
        ? loser.resolvedTopicId
        : undefined);
    if (!existing || localStamp >= remoteStamp) {
      const resolvedTopicId = preservedResolvedTopicId(rec, existing);
      answers[qid] = {
        ...rec,
        ...(resolvedTopicId ? { resolvedTopicId } : {}),
        attempts: Math.max(rec.attempts ?? 1, existing?.attempts ?? 0),
      };
    } else {
      // Remoto mais novo, mas o local pode ter tentado mais vezes ou ter o
      // resolvedTopicId que o remoto não tem: não perder nenhum dos dois.
      const resolvedTopicId = preservedResolvedTopicId(existing, rec);
      if (
        (rec.attempts ?? 0) > (existing.attempts ?? 0) ||
        resolvedTopicId !== existing.resolvedTopicId
      ) {
        answers[qid] = {
          ...existing,
          ...(resolvedTopicId ? { resolvedTopicId } : {}),
          attempts:
            (rec.attempts ?? 0) > (existing.attempts ?? 0) ? rec.attempts : existing.attempts,
        };
      }
    }
  }

  const favorites = mergeIdArray('favorites');
  const readArticles = mergeIdArray('readArticles');
  const readBooks = mergeIdArray('readBooks');
  const favoriteBooks = mergeIdArray('favoriteBooks');
  const watchedVideos = normalizeVideoIds(mergeIdArray('watchedVideos'));
  const favoriteVideos = normalizeVideoIds(mergeIdArray('favoriteVideos'));

  const chapterIdsOf = (state: UserStudyState): Set<string> => {
    const ids = new Set<string>();
    for (const [bookId, chapters] of Object.entries(state.bookReadChapters ?? {})) {
      if (Array.isArray(chapters)) {
        for (const idx of chapters) if (typeof idx === 'number') ids.add(`${bookId}#${idx}`);
      }
    }
    return ids;
  };
  const presentChapters = resolvePresence(
    'bookReadChapters',
    chapterIdsOf(local),
    chapterIdsOf(remote)
  );
  const bookReadChapters: Record<string, number[]> = {};
  for (const bookId of new Set([
    ...Object.keys(remote.bookReadChapters ?? {}),
    ...Object.keys(local.bookReadChapters ?? {}),
  ])) {
    bookReadChapters[bookId] = [];
  }
  for (const chapterId of presentChapters) {
    const sep = chapterId.lastIndexOf('#');
    const bookId = chapterId.slice(0, sep);
    const idx = Number(chapterId.slice(sep + 1));
    if (!bookId || !Number.isFinite(idx)) continue;
    (bookReadChapters[bookId] ??= []).push(idx);
  }
  for (const chapters of Object.values(bookReadChapters)) chapters.sort((a, b) => a - b);

  const topicProgress = { ...remote.topicProgress };
  for (const [tid, tp] of Object.entries(local.topicProgress)) {
    const existing = topicProgress[tid];
    if (!existing || tp.updatedAt >= existing.updatedAt) {
      topicProgress[tid] = tp;
    }
  }

  const flashcardProgress = { ...(remote.flashcardProgress ?? {}) };
  for (const [cid, fp] of Object.entries(local.flashcardProgress ?? {})) {
    const existing = flashcardProgress[cid];
    if (!existing || fp.lastReviewedAt >= existing.lastReviewedAt) {
      flashcardProgress[cid] = fp;
    }
  }

  // Fila "Revisar hoje": por questão vence o registro mais recente
  // (updatedAt; empate prefere o mais avançado/dominado) e os
  // contadores entram pelo max — nunca regride. A reconciliação com
  // as respostas já mescladas reabre a entrada se um erro mais novo
  // que o registro veio do outro aparelho (ex.: dominou aqui, errou
  // lá depois). Registro dominado é o tombstone: sem erro novo, a
  // questão não volta para a fila.
  const questionReview = normalizeQuestionReview(
    answers,
    mergeQuestionReview(local.questionReview, remote.questionReview)
  );

  const localNewer = local.updatedAt >= remote.updatedAt;
  // Notas/destaques: presença pelo tombstone; com os dois lados presentes,
  // vale o valor do carimbo mais novo (empate: comportamento anterior —
  // local, ou o estado mais novo para questionNotes/vadeHighlights).
  const mergeNoteRecord = <T extends string>(
    collection: (typeof NOTE_RECORD_COLLECTIONS)[number],
    tieWinner: 'local' | 'newerState'
  ): Record<string, T> => {
    const localRec = (local[collection] ?? {}) as Record<string, T>;
    const remoteRec = (remote[collection] ?? {}) as Record<string, T>;
    const present = resolvePresence(
      collection,
      new Set(Object.keys(localRec)),
      new Set(Object.keys(remoteRec))
    );
    const out: Record<string, T> = {};
    for (const id of present) {
      const inLocal = id in localRec;
      const inRemote = id in remoteRec;
      if (inLocal && inRemote) {
        const key = presenceKey(collection, id);
        const localStamp = localPresence[key] ?? 0;
        const remoteStamp = remotePresence[key] ?? 0;
        const pickLocal =
          localStamp !== remoteStamp
            ? localStamp > remoteStamp
            : tieWinner === 'local' || localNewer;
        out[id] = pickLocal ? localRec[id] : remoteRec[id];
      } else if (inLocal) {
        out[id] = localRec[id];
      } else if (inRemote) {
        out[id] = remoteRec[id];
      }
    }
    return out;
  };
  const videoNotes = normalizeVideoNotes(mergeNoteRecord('videoNotes', 'local'));
  const articleNotes = mergeNoteRecord('articleNotes', 'local');
  const questionNotes = mergeNoteRecord('questionNotes', 'newerState');
  const vadeHighlights = mergeNoteRecord<'yellow' | 'green' | 'blue'>(
    'vadeHighlights',
    'newerState'
  );
  const readVadeArticles = mergeIdArray('readVadeArticles');
  const favoriteVadeArticles = mergeIdArray('favoriteVadeArticles');
  const defaultSettings = createInitialStudyState().settings!;
  const settings = localNewer
    ? { ...defaultSettings, ...(remote.settings ?? {}), ...(local.settings ?? {}) }
    : { ...defaultSettings, ...(local.settings ?? {}), ...(remote.settings ?? {}) };

  const stampOf = (item: { updatedAt?: number; createdAt?: number }): number =>
    Math.max(finiteOr(item.updatedAt, 0), finiteOr(item.createdAt, 0));
  const mergeById = <T extends { id: string; updatedAt?: number; createdAt?: number }>(a: T[], b: T[]): T[] => {
    const map = new Map<string, T>();
    for (const item of a) {
      if (item && typeof item.id === 'string') map.set(item.id, item);
    }
    for (const item of b) {
      if (!item || typeof item.id !== 'string') continue;
      const existing = map.get(item.id);
      // O item mais novo vence (empate: local, que é o segundo argumento);
      // antes o local sempre sobrescrevia edições feitas em outro aparelho.
      if (!existing || stampOf(item) >= stampOf(existing)) map.set(item.id, item);
    }
    return Array.from(map.values());
  };

  // mergeById + tombstones: excluir redação/tarefa/concurso/custom num
  // aparelho não ressuscita do outro; edição mais nova que a exclusão
  // (carimbo interno do item) mantém o item.
  const mergeByIdWithTombstones = <
    T extends { id: string; updatedAt?: number; createdAt?: number },
  >(
    collection: (typeof OBJECT_ARRAY_COLLECTIONS)[number],
    remoteItems: T[],
    localItems: T[]
  ): T[] => {
    const byId = (items: T[]) => {
      const map = new Map<string, T>();
      for (const item of items ?? []) {
        if (item && typeof item.id === 'string') map.set(item.id, item);
      }
      return map;
    };
    const localById = byId(localItems);
    const remoteById = byId(remoteItems);
    const present = resolvePresence(
      collection,
      new Set(localById.keys()),
      new Set(remoteById.keys()),
      (id, side) => {
        const item = side === 'local' ? localById.get(id) : remoteById.get(id);
        return item ? stampOf(item) : 0;
      }
    );
    return mergeById(
      [...remoteById.values()].filter((item) => present.has(item.id)),
      [...localById.values()].filter((item) => present.has(item.id))
    );
  };

  const mergedContests = mergeByIdWithTombstones(
    'contests',
    remote.contests?.length ? remote.contests : [...ALL_BUILTIN_CONTESTS],
    local.contests?.length ? local.contests : [...ALL_BUILTIN_CONTESTS]
  );
  let contests = [...mergedContests];
  for (const bc of ALL_BUILTIN_CONTESTS) {
    if (!contests.some((c) => c.id === bc.id)) {
      contests = [...contests, bc];
    }
  }
  contests = syncBuiltinContestMetadata(contests);

  const simulados = mergeByIdWithTombstones('simulados', remote.simulados, local.simulados).sort((a, b) => b.createdAt - a.createdAt);
  const essays = mergeByIdWithTombstones('essays', remote.essays, local.essays).sort((a, b) => b.updatedAt - a.updatedAt);
  const customBooks = mergeByIdWithTombstones('customBooks', remote.customBooks ?? [], local.customBooks ?? []);
  const customVideos = mergeByIdWithTombstones('customVideos', remote.customVideos, local.customVideos);
  const customQuestions = mergeByIdWithTombstones('customQuestions', remote.customQuestions, local.customQuestions);
  const customFlashcards = mergeByIdWithTombstones('customFlashcards', remote.customFlashcards ?? [], local.customFlashcards ?? []);
  const studySessions = mergeById(remote.studySessions, local.studySessions).sort((a, b) => b.createdAt - a.createdAt);
  const eventLog = mergeById(remote.eventLog ?? [], local.eventLog ?? [])
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 300);

  const kanbanTasks = mergeByIdWithTombstones(
    'kanbanTasks',
    remote.kanbanTasks ?? [],
    local.kanbanTasks ?? []
  ).sort((a, b) => b.updatedAt - a.updatedAt);
  const completedDriveIds = mergeIdArray('completedDriveIds');
  const completedEnemUnitItems = mergeIdArray('completedEnemUnitItems');

  const devices: UserStudyState['devices'] = { ...(remote.devices ?? {}) };
  for (const [devId, info] of Object.entries(local.devices ?? {})) {
    const ex = devices[devId];
    if (!ex || info.lastSeenAt >= ex.lastSeenAt) {
      devices[devId] = info;
    }
  }

  // dailyActivity por aparelho: cada aparelho entra pelo max dos seus
  // contadores (sincronizar de novo não duplica) e os aparelhos somam
  // entre si (dois aparelhos no mesmo dia não subcontam). O balde
  // 'legacy' (totais de versão antiga) também entra por max.
  const dailyActivity: UserStudyState['dailyActivity'] = {};
  for (const date of new Set([
    ...Object.keys(remote.dailyActivity),
    ...Object.keys(local.dailyActivity),
  ])) {
    const byDevice: Record<string, DailyActivityCounters> = {};
    for (const act of [remote.dailyActivity[date], local.dailyActivity[date]]) {
      for (const [deviceId, counters] of Object.entries(act?.byDevice ?? {})) {
        const normalized = normalizeDailyCounters(counters);
        const existing = byDevice[deviceId];
        if (!existing) {
          byDevice[deviceId] = normalized;
        } else {
          for (const field of DAILY_COUNTER_FIELDS) {
            existing[field] = Math.max(existing[field], normalized[field]);
          }
        }
      }
    }
    const total = sumDailyCounters(byDevice);
    dailyActivity[date] = {
      date,
      questionsAnswered: total.questionsAnswered,
      questionsCorrect: total.questionsCorrect,
      studyMinutes: total.studyMinutes,
      flashcardsReviewed: total.flashcardsReviewed,
      ...(Object.keys(byDevice).length > 0 ? { byDevice } : {}),
    };
  }

  const activeContestId = localNewer
    ? local.activeContestId || BUILTIN_IPREV_MA_CONTEST.id
    : remote.activeContestId || BUILTIN_IPREV_MA_CONTEST.id;

  return {
    version: Math.max(local.version, remote.version, 6),
    updatedAt: Math.max(local.updatedAt, remote.updatedAt, Date.now()),
    activeContestId: contests.some((c) => c.id === activeContestId)
      ? activeContestId
      : BUILTIN_IPREV_MA_CONTEST.id,
    contests,
    answers,
    favorites,
    topicProgress,
    readArticles,
    articleNotes,
    questionNotes,
    readBooks,
    bookReadChapters,
    favoriteBooks,
    customBooks,
    vadeHighlights,
    readVadeArticles,
    favoriteVadeArticles,
    watchedVideos,
    favoriteVideos,
    videoNotes,
    customVideos,
    customQuestions,
    customFlashcards,
    flashcardProgress,
    questionReview,
    simulados,
    essays,
    studySessions,
    dailyActivity,
    eventLog,
    devices,
    dailyGoalQuestions: localNewer ? local.dailyGoalQuestions : remote.dailyGoalQuestions,
    dailyGoalMinutes: localNewer ? local.dailyGoalMinutes : remote.dailyGoalMinutes,
    settings,
    kanbanTasks,
    completedDriveIds,
    completedEnemUnitItems,
    syncPresenceAt: pruneSyncPresenceAt(mergedPresence),
  };
}
