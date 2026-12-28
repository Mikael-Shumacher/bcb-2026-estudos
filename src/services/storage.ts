import { GitHubAuthConfig, UserStudyState } from '../types';

const DB_NAME = 'bcb2026_study_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv';
const STATE_KEY = 'user_study_state_v1';
const AUTH_KEY = 'github_sync_auth_v1';
const THEME_KEY = 'bcb2026_theme_pref';

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createInitialStudyState(): UserStudyState {
  return {
    version: 2,
    updatedAt: Date.now(),
    answers: {},
    favorites: [],
    topicProgress: {},
    readArticles: [],
    articleNotes: {},
    readBooks: [],
    watchedVideos: [],
    videoNotes: {},
    customVideos: [],
    customQuestions: [],
    customFlashcards: [],
    flashcardProgress: {},
    simulados: [],
    essays: [],
    studySessions: [],
    dailyActivity: {},
    dailyGoalQuestions: 30,
    dailyGoalMinutes: 120,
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
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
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
  if (!saved) return base;
  return {
    ...base,
    ...saved,
    answers: saved.answers ?? {},
    favorites: Array.isArray(saved.favorites) ? saved.favorites : [],
    topicProgress: saved.topicProgress ?? {},
    readArticles: Array.isArray(saved.readArticles) ? saved.readArticles : [],
    articleNotes: saved.articleNotes ?? {},
    readBooks: Array.isArray(saved.readBooks) ? saved.readBooks : [],
    watchedVideos: Array.isArray(saved.watchedVideos) ? saved.watchedVideos : [],
    videoNotes: saved.videoNotes ?? {},
    customVideos: Array.isArray(saved.customVideos) ? saved.customVideos : [],
    customQuestions: Array.isArray(saved.customQuestions) ? saved.customQuestions : [],
    customFlashcards: Array.isArray(saved.customFlashcards) ? saved.customFlashcards : [],
    flashcardProgress: saved.flashcardProgress ?? {},
    simulados: Array.isArray(saved.simulados) ? saved.simulados : [],
    essays: Array.isArray(saved.essays) ? saved.essays : [],
    studySessions: Array.isArray(saved.studySessions) ? saved.studySessions : [],
    dailyActivity: saved.dailyActivity ?? {},
  };
}

export async function saveStudyState(state: UserStudyState): Promise<void> {
  await idbSet(STATE_KEY, state);
}

export async function loadGitHubAuth(): Promise<GitHubAuthConfig | null> {
  return idbGet<GitHubAuthConfig>(AUTH_KEY);
}

export async function saveGitHubAuth(config: GitHubAuthConfig | null): Promise<void> {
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
      answers[qid] = rec;
    }
  }

  const favorites = Array.from(new Set([...remote.favorites, ...local.favorites]));
  const readArticles = Array.from(new Set([...remote.readArticles, ...local.readArticles]));
  const readBooks = Array.from(new Set([...(remote.readBooks ?? []), ...(local.readBooks ?? [])]));
  const watchedVideos = Array.from(new Set([...remote.watchedVideos, ...local.watchedVideos]));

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

  const videoNotes = { ...remote.videoNotes, ...local.videoNotes };
  const articleNotes = { ...(remote.articleNotes ?? {}), ...(local.articleNotes ?? {}) };

  const mergeById = <T extends { id: string }>(a: T[], b: T[]): T[] => {
    const map = new Map<string, T>();
    for (const item of a) map.set(item.id, item);
    for (const item of b) map.set(item.id, item);
    return Array.from(map.values());
  };

  const simulados = mergeById(remote.simulados, local.simulados).sort((a, b) => b.createdAt - a.createdAt);
  const essays = mergeById(remote.essays, local.essays).sort((a, b) => b.updatedAt - a.updatedAt);
  const customVideos = mergeById(remote.customVideos, local.customVideos);
  const customQuestions = mergeById(remote.customQuestions, local.customQuestions);
  const customFlashcards = mergeById(remote.customFlashcards ?? [], local.customFlashcards ?? []);
  const studySessions = mergeById(remote.studySessions, local.studySessions).sort((a, b) => b.createdAt - a.createdAt);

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
      };
    }
  }

  return {
    version: Math.max(local.version, remote.version, 2),
    updatedAt: Math.max(local.updatedAt, remote.updatedAt, Date.now()),
    answers,
    favorites,
    topicProgress,
    readArticles,
    articleNotes,
    readBooks,
    watchedVideos,
    videoNotes,
    customVideos,
    customQuestions,
    customFlashcards,
    flashcardProgress,
    simulados,
    essays,
    studySessions,
    dailyActivity,
    dailyGoalQuestions: local.updatedAt >= remote.updatedAt ? local.dailyGoalQuestions : remote.dailyGoalQuestions,
    dailyGoalMinutes: local.updatedAt >= remote.updatedAt ? local.dailyGoalMinutes : remote.dailyGoalMinutes,
  };
}
