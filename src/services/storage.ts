import { AppSettings, CloudBackendConfig, SyncedDeviceInfo, UserStudyState } from '../types';
import { canonicalVideoId, normalizeVideoIds } from '../data/videoCuration';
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
  const dailyActivity: UserStudyState['dailyActivity'] = {};
  for (const [date, act] of Object.entries(asRecord<UserStudyState['dailyActivity'][string]>(saved.dailyActivity))) {
    dailyActivity[date] = {
      date,
      questionsAnswered: Math.max(0, finiteOr(act?.questionsAnswered, 0)),
      questionsCorrect: Math.max(0, finiteOr(act?.questionsCorrect, 0)),
      studyMinutes: Math.max(0, finiteOr(act?.studyMinutes, 0)),
      flashcardsReviewed: Math.max(0, finiteOr(act?.flashcardsReviewed, 0)),
    };
  }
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
    answers: asRecord(saved.answers),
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
  const answers = { ...remote.answers };
  for (const [qid, rec] of Object.entries(local.answers)) {
    const existing = answers[qid];
    if (!existing || rec.answeredAt >= existing.answeredAt) {
      answers[qid] = {
        ...rec,
        attempts: Math.max(rec.attempts ?? 1, existing?.attempts ?? 0),
      };
    } else if ((rec.attempts ?? 0) > (existing.attempts ?? 0)) {
      // Remoto mais novo, mas o local tentou mais vezes: não perder a contagem.
      answers[qid] = { ...existing, attempts: rec.attempts };
    }
  }

  const favorites = Array.from(new Set([...remote.favorites, ...local.favorites]));
  const readArticles = Array.from(new Set([...remote.readArticles, ...local.readArticles]));
  const readBooks = Array.from(new Set([...(remote.readBooks ?? []), ...(local.readBooks ?? [])]));
  const favoriteBooks = Array.from(new Set([...(remote.favoriteBooks ?? []), ...(local.favoriteBooks ?? [])]));
  const watchedVideos = normalizeVideoIds([...(remote.watchedVideos ?? []), ...(local.watchedVideos ?? [])]);
  const favoriteVideos = normalizeVideoIds([...(remote.favoriteVideos ?? []), ...(local.favoriteVideos ?? [])]);

  const bookReadChapters: Record<string, number[]> = { ...(remote.bookReadChapters ?? {}) };
  for (const [bookId, chs] of Object.entries(local.bookReadChapters ?? {})) {
    bookReadChapters[bookId] = Array.from(new Set([...(bookReadChapters[bookId] ?? []), ...chs])).sort((a, b) => a - b);
  }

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

  const videoNotes = normalizeVideoNotes({ ...(remote.videoNotes ?? {}), ...(local.videoNotes ?? {}) });
  const articleNotes = { ...(remote.articleNotes ?? {}), ...(local.articleNotes ?? {}) };
  const localNewer = local.updatedAt >= remote.updatedAt;
  const questionNotes = localNewer
    ? { ...(remote.questionNotes ?? {}), ...(local.questionNotes ?? {}) }
    : { ...(local.questionNotes ?? {}), ...(remote.questionNotes ?? {}) };
  const vadeHighlights = localNewer
    ? { ...(remote.vadeHighlights ?? {}), ...(local.vadeHighlights ?? {}) }
    : { ...(local.vadeHighlights ?? {}), ...(remote.vadeHighlights ?? {}) };
  const readVadeArticles = Array.from(
    new Set([...(remote.readVadeArticles ?? []), ...(local.readVadeArticles ?? [])])
  );
  const favoriteVadeArticles = Array.from(
    new Set([...(remote.favoriteVadeArticles ?? []), ...(local.favoriteVadeArticles ?? [])])
  );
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

  const mergedContests = mergeById(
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

  const simulados = mergeById(remote.simulados, local.simulados).sort((a, b) => b.createdAt - a.createdAt);
  const essays = mergeById(remote.essays, local.essays).sort((a, b) => b.updatedAt - a.updatedAt);
  const customBooks = mergeById(remote.customBooks ?? [], local.customBooks ?? []);
  const customVideos = mergeById(remote.customVideos, local.customVideos);
  const customQuestions = mergeById(remote.customQuestions, local.customQuestions);
  const customFlashcards = mergeById(remote.customFlashcards ?? [], local.customFlashcards ?? []);
  const studySessions = mergeById(remote.studySessions, local.studySessions).sort((a, b) => b.createdAt - a.createdAt);
  const eventLog = mergeById(remote.eventLog ?? [], local.eventLog ?? [])
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 300);

  const kanbanMap = new Map<string, NonNullable<UserStudyState['kanbanTasks']>[number]>();
  for (const t of [...(remote.kanbanTasks ?? []), ...(local.kanbanTasks ?? [])]) {
    const ex = kanbanMap.get(t.id);
    if (!ex || t.updatedAt >= ex.updatedAt) kanbanMap.set(t.id, t);
  }
  const kanbanTasks = Array.from(kanbanMap.values()).sort((a, b) => b.updatedAt - a.updatedAt);
  const completedDriveIds = Array.from(
    new Set([...(remote.completedDriveIds ?? []), ...(local.completedDriveIds ?? [])])
  );
  const completedEnemUnitItems = Array.from(
    new Set([...(remote.completedEnemUnitItems ?? []), ...(local.completedEnemUnitItems ?? [])])
  );

  const devices: UserStudyState['devices'] = { ...(remote.devices ?? {}) };
  for (const [devId, info] of Object.entries(local.devices ?? {})) {
    const ex = devices[devId];
    if (!ex || info.lastSeenAt >= ex.lastSeenAt) {
      devices[devId] = info;
    }
  }

  const dailyActivity: UserStudyState['dailyActivity'] = { ...remote.dailyActivity };
  for (const [date, act] of Object.entries(local.dailyActivity)) {
    const ex = dailyActivity[date];
    if (!ex) {
      dailyActivity[date] = act;
    } else {
      dailyActivity[date] = {
        date,
        questionsAnswered: Math.max(ex.questionsAnswered, act.questionsAnswered),
        questionsCorrect: Math.max(ex.questionsCorrect, act.questionsCorrect),
        studyMinutes: Math.max(ex.studyMinutes, act.studyMinutes),
        flashcardsReviewed: Math.max(ex.flashcardsReviewed ?? 0, act.flashcardsReviewed ?? 0),
      };
    }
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
  };
}
