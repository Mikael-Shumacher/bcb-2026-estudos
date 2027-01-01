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
      parsed.lastSeenAt = Date.now();
      localStorage.setItem(DEVICE_KEY, JSON.stringify(parsed));
      return parsed;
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

async function idbGet<T>(key: string): Promise<T | null> {
  try {
    const db = await openDB();
    const value = await new Promise<T | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
      req.onerror = () => reject(req.error);
    });
    if (value !== null) return value;
  } catch {
    // Fallback to localStorage below.
  }
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      store.put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // fallback below
  }
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota error when IndexedDB already succeeded
  }
}

export async function loadStudyState(): Promise<UserStudyState> {
  const saved = await idbGet<Partial<UserStudyState>>(STATE_KEY);
  const base = createInitialStudyState();
  const dev = getOrCreateDeviceInfo();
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
  if (!saved) {
    return Object.keys(legacyQNotes).length > 0 ? { ...base, questionNotes: legacyQNotes } : base;
  }
  const savedContests = Array.isArray(saved.contests) && saved.contests.length > 0
    ? saved.contests
    : [...ALL_BUILTIN_CONTESTS];
  let contests = [...savedContests];
  for (const bc of ALL_BUILTIN_CONTESTS) {
    if (!contests.some((c) => c.id === bc.id)) {
      contests = [...contests, bc];
    }
  }
  contests = syncBuiltinContestMetadata(contests);
  return {
    ...base,
    ...saved,
    activeContestId:
      saved.activeContestId && contests.some((c) => c.id === saved.activeContestId)
        ? saved.activeContestId
        : BUILTIN_IPREV_MA_CONTEST.id,
    contests,
    answers: saved.answers ?? {},
    favorites: Array.isArray(saved.favorites) ? saved.favorites : [],
    topicProgress: saved.topicProgress ?? {},
    readArticles: Array.isArray(saved.readArticles) ? saved.readArticles : [],
    articleNotes: saved.articleNotes ?? {},
    questionNotes: { ...legacyQNotes, ...(saved.questionNotes ?? {}) },
    readBooks: Array.isArray(saved.readBooks) ? saved.readBooks : [],
    bookReadChapters: saved.bookReadChapters ?? {},
    favoriteBooks: Array.isArray(saved.favoriteBooks) ? saved.favoriteBooks : [],
    customBooks: Array.isArray(saved.customBooks) ? saved.customBooks : [],
    vadeHighlights: saved.vadeHighlights ?? {},
    readVadeArticles: Array.isArray(saved.readVadeArticles) ? saved.readVadeArticles : [],
    favoriteVadeArticles: Array.isArray(saved.favoriteVadeArticles) ? saved.favoriteVadeArticles : [],
    watchedVideos: normalizeVideoIds(Array.isArray(saved.watchedVideos) ? saved.watchedVideos : []),
    favoriteVideos: normalizeVideoIds(Array.isArray(saved.favoriteVideos) ? saved.favoriteVideos : []),
    videoNotes: normalizeVideoNotes(saved.videoNotes),
    customVideos: Array.isArray(saved.customVideos) ? saved.customVideos : [],
    customQuestions: Array.isArray(saved.customQuestions) ? saved.customQuestions : [],
    customFlashcards: Array.isArray(saved.customFlashcards) ? saved.customFlashcards : [],
    flashcardProgress: saved.flashcardProgress ?? {},
    simulados: Array.isArray(saved.simulados) ? saved.simulados : [],
    essays: Array.isArray(saved.essays) ? saved.essays : [],
    studySessions: Array.isArray(saved.studySessions) ? saved.studySessions : [],
    dailyActivity: saved.dailyActivity ?? {},
    eventLog: Array.isArray(saved.eventLog) ? saved.eventLog.slice(0, 300) : [],
    devices: { ...(saved.devices ?? {}), [dev.deviceId]: dev },
    settings: { ...base.settings!, ...(saved.settings ?? {}) },
    kanbanTasks: Array.isArray(saved.kanbanTasks) ? saved.kanbanTasks : [],
    completedDriveIds: Array.isArray(saved.completedDriveIds) ? saved.completedDriveIds : [],
    completedEnemUnitItems: Array.isArray(saved.completedEnemUnitItems) ? saved.completedEnemUnitItems : [],
  };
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

export function mergeStudyStates(local: UserStudyState, remote: UserStudyState): UserStudyState {
  const answers = { ...remote.answers };
  for (const [qid, rec] of Object.entries(local.answers)) {
    const existing = answers[qid];
    if (!existing || rec.answeredAt >= existing.answeredAt) {
      answers[qid] = {
        ...rec,
        attempts: Math.max(rec.attempts ?? 1, existing?.attempts ?? 0),
      };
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

  const mergeById = <T extends { id: string }>(a: T[], b: T[]): T[] => {
    const map = new Map<string, T>();
    for (const item of a) map.set(item.id, item);
    for (const item of b) map.set(item.id, item);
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
