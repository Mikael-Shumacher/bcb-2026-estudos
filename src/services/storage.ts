import {
  AppSettings,
  CloudBackendConfig,
  ContestConfig,
  DailyActivityCounters,
  SimuladoRecord,
  SyncedDeviceInfo,
  UserStudyState,
} from '../types';
import { canonicalVideoId, normalizeVideoIds } from '../data/videoCuration';
import { BUILTIN_CONTEST_CONFIGS, getContestConfig } from '../data/contestEngine';
import { mergeQuestionReview, normalizeQuestionReview } from './reviewQueue';
import { readStoredCutoff } from './cutoff';
import { ERROR_REASONS, finiteOr } from './shared';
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
    if (id === canonical || !(canonical in normalized)) {
      // assignOwn é definido mais abaixo (function declaration, hoisted).
      assignOwn(normalized, canonical, note);
    }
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
      const parsed = JSON.parse(raw) as Partial<SyncedDeviceInfo>;
      // 'legacy' é o balde compartilhado do dailyActivity e '__proto__'
      // some em atribuições de objeto: nenhum dos dois pode ser deviceId.
      if (
        parsed &&
        typeof parsed.deviceId === 'string' &&
        parsed.deviceId &&
        parsed.deviceId.length <= 128 &&
        parsed.deviceId !== 'legacy' &&
        parsed.deviceId !== '__proto__'
      ) {
        const info: SyncedDeviceInfo = {
          deviceId: parsed.deviceId,
          label: typeof parsed.label === 'string' && parsed.label ? parsed.label : 'Web',
          platform: typeof parsed.platform === 'string' && parsed.platform ? parsed.platform : 'Web',
          lastSeenAt: Date.now(),
        };
        localStorage.setItem(DEVICE_KEY, JSON.stringify(info));
        return info;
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
    req.onerror = () => reject(req.error ?? new Error('Erro ao abrir IndexedDB'));
    // Outra aba segurando uma versão antiga: sem isto a promise nunca
    // resolve e o app fica preso no carregamento em vez de cair para o
    // localStorage (idbGet/idbSet tratam a rejeição).
    req.onblocked = () => reject(new Error('IndexedDB bloqueado por outra aba'));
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
    try {
      fromIdb = await new Promise<T | null>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.get(key);
        req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
        req.onerror = () => reject(req.error);
        tx.onabort = () => reject(tx.error ?? new Error('Transação abortada'));
      });
    } finally {
      db.close?.();
    }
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

/**
 * Aviso de salvamento para a UI: `failed=true` só quando IndexedDB E
 * localStorage falham juntos (quota/modo privado) — antes isso ia só
 * para o console e o aluno achava que o progresso estava salvo.
 * `failed=false` avisa que uma gravação posterior voltou a funcionar,
 * para o banner sumir sozinho. Retorna a função de cancelar a escuta.
 */
export type PersistStatusListener = (status: { failed: boolean; key: string }) => void;
const persistStatusListeners = new Set<PersistStatusListener>();

export function subscribePersistStatus(listener: PersistStatusListener): () => void {
  persistStatusListeners.add(listener);
  return () => {
    persistStatusListeners.delete(listener);
  };
}

function notifyPersistStatus(failed: boolean, key: string): void {
  for (const listener of persistStatusListeners) {
    try {
      listener({ failed, key });
    } catch {
      // Ouvinte quebrado não pode impedir o salvamento nem os demais.
    }
  }
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  let idbOk = false;
  try {
    const db = await openDB();
    try {
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const store = tx.objectStore(STORE_NAME);
        store.put(value, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error ?? new Error('Transação abortada'));
      });
      idbOk = true;
    } finally {
      db.close?.();
    }
  } catch {
    // fallback below
  }
  let lsOk = false;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    lsOk = true;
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
  if (!idbOk && !lsOk) {
    // As duas cópias falharam (quota/privado): não fingir que salvou —
    // console para diagnóstico e aviso visível na UI (banner no App).
    console.error('[storage] não foi possível persistir', key, 'nem no IndexedDB nem no localStorage');
    notifyPersistStatus(true, key);
  } else {
    notifyPersistStatus(false, key);
  }
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

/**
 * Atribuição que não perde a chave '__proto__' (id/nota/deviceId com esse
 * valor viraria o protótipo do objeto e sumiria do JSON salvo/sincronizado).
 */
function assignOwn<T>(out: Record<string, T>, key: string, value: T): void {
  // Loops de dezenas de milhares de registros fazem a atribuição
  // inline com o mesmo desvio p/ '__proto__' (chamada por registro
  // custava ~8% da normalização em estado grande).
  if (key === '__proto__') {
    Object.defineProperty(out, key, { value, writable: true, enumerable: true, configurable: true });
  } else {
    out[key] = value;
  }
}

/**
 * Chaves de um mapa vindo de fora ([] se não for registro). Iterar por
 * chaves + lookup é bem mais barato que Object.entries/generator em
 * mapas de dezenas de milhares de registros (normalização na abertura).
 * O chamador confere isPlainRecord no valor: array também é objeto e
 * sem excluir, topicProgress: { t: [] } atravessava como "registro".
 */
function recordKeys(value: unknown): string[] {
  return isPlainRecord(value) ? Object.keys(value) : [];
}

function recordValue<T>(value: unknown, key: string): T | undefined {
  const raw = (value as Record<string, unknown>)[key];
  return isPlainRecord(raw) ? (raw as T) : undefined;
}

/**
 * Carimbo de evento passado (answeredAt, updatedAt, tombstone...).
 * Relógio adiantado num aparelho gravava carimbos no futuro que venciam
 * qualquer edição posterior dos outros aparelhos — um tombstone de
 * daqui a 1 ano bloqueava re-favoritar por 1 ano. Acima da tolerância
 * de relógio, o carimbo é limitado a agora: continua vencendo o passado,
 * mas a próxima edição real volta a vencer. Vencimentos futuros
 * legítimos (nextReviewAt) NÃO passam por aqui.
 */
const CLOCK_SKEW_TOLERANCE_MS = 5 * 60 * 1000;
function pastStamp(value: unknown, fallback = 0, nowMs: number = Date.now()): number {
  const stamp = finiteOr(value, fallback);
  if (stamp <= 0) return 0;
  return stamp > nowMs + CLOCK_SKEW_TOLERANCE_MS ? nowMs : stamp;
}

/** pastStamp(value) === value: registro já saneado pode ser reusado. */
function isSanePastStamp(value: unknown, nowMs: number = Date.now()): boolean {
  return (
    typeof value === 'number' &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= nowMs + CLOCK_SKEW_TOLERANCE_MS
  );
}

function nonNegativeInt(value: unknown, fallback = 0): number {
  return Math.max(0, Math.floor(finiteOr(value, fallback)));
}

const ERROR_REASON_IDS: ReadonlySet<string> = new Set(ERROR_REASONS.map((r) => r.id));
const DIFFICULTIES: ReadonlySet<string> = new Set(['facil', 'medio', 'dificil']);

/**
 * Answers vindas de fora: campos conhecidos saneados (isCorrect: "false"
 * é string truthy e contava como acerto; attempts: "muitas" virava NaN
 * no merge e envenenava o contador), campos desconhecidos preservados.
 * Um resolvedTopicId com tipo errado é descartado para não vazar para o
 * domínio — ausente, a resposta conta pelo topicId, como no histórico
 * antigo.
 */
function normalizeAnswers(value: unknown, nowMs: number = Date.now()): UserStudyState['answers'] {
  const answers: UserStudyState['answers'] = {};
  for (const qid of recordKeys(value)) {
    const raw = recordValue<Record<string, unknown>>(value, qid);
    if (!raw) continue;
    // Registro já saneado (estado gravado pela versão atual, o caso
    // comum na abertura) é reusado sem spread: normalizar 50 mil
    // respostas copiando cada uma era custo dominante da abertura.
    // Registros são tratados como imutáveis no app (updaters criam
    // objeto novo ao mudar), então compartilhar a referência é seguro.
    if (
      raw.questionId === qid &&
      typeof raw.subjectId === 'string' &&
      raw.subjectId.length > 0 &&
      typeof raw.topicId === 'string' &&
      typeof raw.selectedIndex === 'number' &&
      Number.isInteger(raw.selectedIndex) &&
      raw.selectedIndex >= 0 &&
      typeof raw.isCorrect === 'boolean' &&
      isSanePastStamp(raw.answeredAt, nowMs) &&
      typeof raw.timeSpentSec === 'number' &&
      Number.isFinite(raw.timeSpentSec) &&
      raw.timeSpentSec >= 0 &&
      (raw.attempts === undefined ||
        (typeof raw.attempts === 'number' &&
          Number.isInteger(raw.attempts) &&
          raw.attempts >= 1)) &&
      (raw.everCorrect === undefined || raw.everCorrect === true) &&
      (raw.errorReason === undefined ||
        (typeof raw.errorReason === 'string' && ERROR_REASON_IDS.has(raw.errorReason))) &&
      (raw.difficulty === undefined ||
        (typeof raw.difficulty === 'string' && DIFFICULTIES.has(raw.difficulty))) &&
      (raw.resolvedTopicId === undefined ||
        (typeof raw.resolvedTopicId === 'string' && raw.resolvedTopicId.length > 0))
    ) {
      if (qid === '__proto__') assignOwn(answers, qid, raw as unknown as UserStudyState['answers'][string]);
      else answers[qid] = raw as unknown as UserStudyState['answers'][string];
      continue;
    }
    const rec = { ...raw } as unknown as UserStudyState['answers'][string] &
      Record<string, unknown>;
    rec.questionId = qid;
    if (typeof rec.subjectId !== 'string' || !rec.subjectId) rec.subjectId = 'portugues';
    if (typeof rec.topicId !== 'string') rec.topicId = '';
    rec.selectedIndex = nonNegativeInt(rec.selectedIndex);
    rec.isCorrect = rec.isCorrect === true;
    rec.answeredAt = pastStamp(rec.answeredAt, 0, nowMs);
    rec.timeSpentSec = Math.max(0, finiteOr(rec.timeSpentSec, 0));
    if (rec.attempts !== undefined) {
      if (typeof rec.attempts === 'number' && Number.isFinite(rec.attempts) && rec.attempts >= 1) {
        rec.attempts = Math.floor(rec.attempts);
      } else {
        delete rec.attempts;
      }
    }
    if (rec.everCorrect !== true) delete rec.everCorrect;
    if (typeof rec.errorReason !== 'string' || !ERROR_REASON_IDS.has(rec.errorReason)) {
      delete rec.errorReason;
    }
    if (typeof rec.difficulty !== 'string' || !DIFFICULTIES.has(rec.difficulty)) {
      delete rec.difficulty;
    }
    if (
      rec.resolvedTopicId !== undefined &&
      (typeof rec.resolvedTopicId !== 'string' || rec.resolvedTopicId.length === 0)
    ) {
      delete rec.resolvedTopicId;
    }
    if (qid === '__proto__') assignOwn(answers, qid, rec);
    else answers[qid] = rec;
  }
  return answers;
}

function normalizeTopicProgress(value: unknown, nowMs: number = Date.now()): UserStudyState['topicProgress'] {
  const out: UserStudyState['topicProgress'] = {};
  for (const tid of recordKeys(value)) {
    const raw = recordValue<Record<string, unknown>>(value, tid);
    if (!raw) continue;
    if (
      typeof raw.theoryDone === 'boolean' &&
      typeof raw.reviewDone === 'boolean' &&
      typeof raw.practiceDone === 'boolean' &&
      (raw.videoDone === undefined || typeof raw.videoDone === 'boolean') &&
      typeof raw.notes === 'string' &&
      (raw.reviewCount === undefined ||
        (typeof raw.reviewCount === 'number' &&
          Number.isInteger(raw.reviewCount) &&
          raw.reviewCount >= 0)) &&
      (raw.lastReviewedAt === undefined ||
        (isSanePastStamp(raw.lastReviewedAt, nowMs) && (raw.lastReviewedAt as number) > 0)) &&
      (raw.nextReviewAt === undefined ||
        (typeof raw.nextReviewAt === 'number' &&
          Number.isFinite(raw.nextReviewAt) &&
          raw.nextReviewAt > 0)) &&
      isSanePastStamp(raw.updatedAt, nowMs)
    ) {
      if (tid === '__proto__') assignOwn(out, tid, raw as unknown as UserStudyState['topicProgress'][string]);
      else out[tid] = raw as unknown as UserStudyState['topicProgress'][string];
      continue;
    }
    const rec = { ...raw } as unknown as UserStudyState['topicProgress'][string] &
      Record<string, unknown>;
    rec.theoryDone = rec.theoryDone === true;
    rec.reviewDone = rec.reviewDone === true;
    rec.practiceDone = rec.practiceDone === true;
    if (rec.videoDone !== undefined) rec.videoDone = rec.videoDone === true;
    if (typeof rec.notes !== 'string') rec.notes = '';
    if (rec.reviewCount !== undefined) rec.reviewCount = nonNegativeInt(rec.reviewCount);
    if (rec.lastReviewedAt !== undefined) {
      const stamp = pastStamp(rec.lastReviewedAt, 0, nowMs);
      if (stamp > 0) rec.lastReviewedAt = stamp;
      else delete rec.lastReviewedAt;
    }
    if (rec.nextReviewAt !== undefined) {
      const due = finiteOr(rec.nextReviewAt, 0);
      if (due > 0) rec.nextReviewAt = due;
      else delete rec.nextReviewAt;
    }
    rec.updatedAt = pastStamp(rec.updatedAt, 0, nowMs);
    assignOwn(out, tid, rec);
  }
  return out;
}

function normalizeFlashcardProgress(value: unknown, nowMs: number = Date.now()): UserStudyState['flashcardProgress'] {
  const out: UserStudyState['flashcardProgress'] = {};
  for (const cid of recordKeys(value)) {
    const raw = recordValue<Record<string, unknown>>(value, cid);
    if (!raw) continue;
    if (
      raw.cardId === cid &&
      typeof raw.level === 'number' &&
      Number.isInteger(raw.level) &&
      raw.level >= 0 &&
      raw.level <= 4 &&
      typeof raw.nextReviewAt === 'number' &&
      Number.isFinite(raw.nextReviewAt) &&
      raw.nextReviewAt >= 0 &&
      isSanePastStamp(raw.lastReviewedAt, nowMs) &&
      typeof raw.reviewsCount === 'number' &&
      Number.isInteger(raw.reviewsCount) &&
      raw.reviewsCount >= 0 &&
      (raw.easeFactor === undefined ||
        (typeof raw.easeFactor === 'number' &&
          Number.isFinite(raw.easeFactor) &&
          raw.easeFactor > 0)) &&
      (raw.intervalDays === undefined ||
        (typeof raw.intervalDays === 'number' &&
          Number.isFinite(raw.intervalDays) &&
          raw.intervalDays >= 0))
    ) {
      if (cid === '__proto__') assignOwn(out, cid, raw as unknown as UserStudyState['flashcardProgress'][string]);
      else out[cid] = raw as unknown as UserStudyState['flashcardProgress'][string];
      continue;
    }
    const rec = { ...raw } as unknown as UserStudyState['flashcardProgress'][string] &
      Record<string, unknown>;
    rec.cardId = cid;
    rec.level = Math.min(4, nonNegativeInt(rec.level));
    rec.nextReviewAt = Math.max(0, finiteOr(rec.nextReviewAt, 0));
    rec.lastReviewedAt = pastStamp(rec.lastReviewedAt, 0, nowMs);
    rec.reviewsCount = nonNegativeInt(rec.reviewsCount);
    if (rec.easeFactor !== undefined && !(typeof rec.easeFactor === 'number' && Number.isFinite(rec.easeFactor) && rec.easeFactor > 0)) {
      delete rec.easeFactor;
    }
    if (rec.intervalDays !== undefined && !(typeof rec.intervalDays === 'number' && Number.isFinite(rec.intervalDays) && rec.intervalDays >= 0)) {
      delete rec.intervalDays;
    }
    assignOwn(out, cid, rec);
  }
  return out;
}

function normalizeBookReadChapters(value: unknown): UserStudyState['bookReadChapters'] {
  const out: UserStudyState['bookReadChapters'] = {};
  if (!isPlainRecord(value)) return out;
  for (const [bookId, chapters] of Object.entries(value)) {
    if (!Array.isArray(chapters)) continue;
    const clean = [
      ...new Set(
        chapters.filter(
          (idx): idx is number => typeof idx === 'number' && Number.isInteger(idx) && idx >= 0
        )
      ),
    ].sort((a, b) => a - b);
    assignOwn(out, bookId, clean);
  }
  return out;
}

function asStringRecord(value: unknown): Record<string, string> {
  if (!isPlainRecord(value)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(value)) {
    if (typeof v === 'string') assignOwn(out, k, v);
  }
  return out;
}

function asArray<T>(value: unknown): T[] {
  return Array.isArray(value) ? (value as T[]) : [];
}

/** Ids: só strings não vazias, sem duplicar (duplicado inflava XP/contadores). */
function asIdArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.filter((v): v is string => typeof v === 'string' && v.length > 0))];
}

function itemStamp(item: Record<string, unknown>): number {
  return Math.max(pastStamp(item.updatedAt), pastStamp(item.createdAt), pastStamp(item.timestamp));
}

/**
 * Array de objetos por id vindo de fora: descarta null/tipo errado/sem id
 * (a UI faz item.id direto e quebrava com null no backup) e deduplica por
 * id mantendo o registro de carimbo mais novo (simulado duplicado pagava
 * XP duas vezes). Carimbos conhecidos são limitados ao presente; campos
 * desconhecidos atravessam.
 */
function asObjectArray<T extends { id: string }>(value: unknown): T[] {
  if (!Array.isArray(value)) return [];
  const nowMs = Date.now();
  const byId = new Map<string, T>();
  const order: string[] = [];
  for (const raw of value) {
    if (!isPlainRecord(raw) || typeof raw.id !== 'string' || !raw.id) continue;
    // Item com carimbos já saneados é reusado sem spread (10 mil
    // customQuestions/Flashcards na abertura); só clona p/ clampar.
    const stampsSane = (['updatedAt', 'createdAt', 'timestamp'] as const).every(
      (field) => raw[field] === undefined || isSanePastStamp(raw[field], nowMs)
    );
    const item = (stampsSane ? raw : { ...raw }) as Record<string, unknown>;
    if (!stampsSane) {
      for (const field of ['updatedAt', 'createdAt', 'timestamp'] as const) {
        if (item[field] !== undefined) item[field] = pastStamp(item[field], 0, nowMs);
      }
    }
    const existing = byId.get(raw.id);
    if (!existing) {
      byId.set(raw.id, item as T);
      order.push(raw.id);
    } else if (itemStamp(item) > itemStamp(existing as Record<string, unknown>)) {
      byId.set(raw.id, item as T);
    }
  }
  return order.map((id) => byId.get(id)!);
}

const FONT_SIZES: ReadonlySet<string> = new Set(['sm', 'md', 'lg', 'xl']);

/**
 * Só as chaves de settings com valor válido — é o que permite ao merge
 * distinguir "ausente/inválido" de "padrão" e não resetar a preferência
 * do outro aparelho com um estado parcial/antigo. Chaves desconhecidas
 * (versão mais nova) atravessam.
 */
function validSettingsPatch(value: unknown): Record<string, unknown> {
  if (!isPlainRecord(value)) return {};
  const out: Record<string, unknown> = {};
  for (const [key, v] of Object.entries(value)) {
    switch (key) {
      case 'fontSize':
        if (typeof v === 'string' && FONT_SIZES.has(v)) out[key] = v;
        break;
      case 'onlyRealAndLawQuestions':
      case 'autoShowExplanation':
        if (typeof v === 'boolean') out[key] = v;
        break;
      case 'speechRate':
        if (typeof v === 'number' && Number.isFinite(v)) {
          out[key] = Math.min(4, Math.max(0.25, v));
        }
        break;
      case 'simuladoMinutesPerQuestion':
        if (typeof v === 'number' && Number.isFinite(v)) {
          out[key] = Math.min(10, Math.max(1, v));
        }
        break;
      default:
        if (v !== undefined) assignOwn(out, key, v);
    }
  }
  return out;
}

function normalizeSettings(value: unknown): AppSettings {
  return { ...DEFAULT_SETTINGS, ...validSettingsPatch(value) } as AppSettings;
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
  // Empate de carimbo: desempate determinístico pela chave, para os dois
  // aparelhos podarem o mesmo conjunto.
  entries.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  return Object.fromEntries(entries.slice(0, cap));
}

function normalizeSyncPresenceAt(value: unknown): Record<string, number> {
  if (!isPlainRecord(value)) return {};
  const out: Record<string, number> = {};
  for (const [key, rawStamp] of Object.entries(value)) {
    // Tombstone de relógio adiantado é limitado a agora (ver pastStamp):
    // sem isso ele bloqueava re-marcar o item até a data futura chegar
    // e ainda ocupava o teto da poda para sempre.
    const stamp = pastStamp(rawStamp);
    if (stamp <= 0) continue;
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
  // Campos desconhecidos (versão mais nova) atravessam; os contadores
  // conhecidos são sobrescritos saneados logo abaixo.
  const out = { ...rec, ...zeroDailyCounters() } as DailyActivityCounters;
  for (const field of DAILY_COUNTER_FIELDS) {
    // Teto generoso: contador corrompido perto de 1e308 somava Infinity
    // no merge e o JSON gravava null, zerando o dia no próximo load.
    out[field] = Math.min(10_000_000, Math.max(0, finiteOr(rec[field], 0)));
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

/** Chave de dia válida de calendário (data futura válida fica: relógio
 *  adiantado já gravou atividade nela e descartar perderia o dia). */
function isValidDayKey(date: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return false;
  const [, y, m, d] = match;
  const parsed = new Date(Number(y), Number(m) - 1, Number(d));
  return (
    parsed.getFullYear() === Number(y) &&
    parsed.getMonth() === Number(m) - 1 &&
    parsed.getDate() === Number(d)
  );
}

function normalizeDailyActivity(saved: unknown): UserStudyState['dailyActivity'] {
  const dailyActivity: UserStudyState['dailyActivity'] = {};
  for (const date of recordKeys(saved)) {
    const act = recordValue<UserStudyState['dailyActivity'][string]>(saved, date);
    if (!act || !isValidDayKey(date)) continue;
    const stored = normalizeDailyCounters(act);
    const byDevice: Record<string, DailyActivityCounters> = {};
    if (isPlainRecord(act?.byDevice)) {
      for (const [deviceId, counters] of Object.entries(act.byDevice)) {
        if (typeof deviceId === 'string' && deviceId) {
          assignOwn(byDevice, deviceId, normalizeDailyCounters(counters));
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
      // Campos desconhecidos do dia (versão mais nova) são preservados.
      ...(act as unknown as Record<string, unknown>),
      date,
      questionsAnswered: total.questionsAnswered,
      questionsCorrect: total.questionsCorrect,
      studyMinutes: total.studyMinutes,
      flashcardsReviewed: total.flashcardsReviewed,
      ...(Object.keys(byDevice).length > 0 ? { byDevice } : {}),
    } as UserStudyState['dailyActivity'][string];
    if (Object.keys(byDevice).length === 0) {
      delete (dailyActivity[date] as unknown as Record<string, unknown>).byDevice;
    }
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
  // Cópia preguiçosa: mutação sem mudança de presença não copia o mapa
  // de tombstones (até 2.500 chaves) à toa. Coleção com a MESMA
  // referência nos dois estados = intocada pelo updater (o App atualiza
  // imutavelmente): pular o diff dela é o que mantém responder uma
  // questão barato com anos de histórico — antes cada mutação montava
  // Sets/Maps de favoritos, notas, customQuestions/Flashcards e
  // varria as 50 mil respostas mesmo sem tocar em nada disso.
  let presence: Record<string, number> | null = null;
  let presenceDirty = false;
  const stamp = (collection: string, id: string) => {
    if (!presence) presence = { ...(next.syncPresenceAt ?? prev.syncPresenceAt ?? {}) };
    presence[presenceKey(collection, id)] = now;
    presenceDirty = true;
  };
  const diffIdSets = (collection: string, before: Set<string>, after: Set<string>) => {
    for (const id of after) if (!before.has(id)) stamp(collection, id);
    for (const id of before) if (!after.has(id)) stamp(collection, id);
  };

  for (const collection of ID_ARRAY_COLLECTIONS) {
    if (prev[collection] === next[collection]) continue;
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
  if (prev.bookReadChapters !== next.bookReadChapters) {
    diffIdSets('bookReadChapters', chapterIds(prev), chapterIds(next));
  }

  for (const collection of NOTE_RECORD_COLLECTIONS) {
    if (prev[collection] === next[collection]) continue;
    const before = (prev[collection] ?? {}) as Record<string, string>;
    const after = (next[collection] ?? {}) as Record<string, string>;
    for (const id of Object.keys(after)) {
      if (before[id] !== after[id]) stamp(collection, id);
    }
    for (const id of Object.keys(before)) {
      if (!(id in after)) stamp(collection, id);
    }
  }

  for (const collection of OBJECT_ARRAY_COLLECTIONS) {
    if (prev[collection] === next[collection]) continue;
    const beforeItems = new Map<string, unknown>();
    for (const item of prev[collection] ?? []) {
      if (item && typeof item.id === 'string') beforeItems.set(item.id, item);
    }
    const afterItems = new Map<string, unknown>();
    for (const item of next[collection] ?? []) {
      if (item && typeof item.id === 'string') afterItems.set(item.id, item);
    }
    diffIdSets(collection, new Set(beforeItems.keys()), new Set(afterItems.keys()));
    // Edição de item existente também carimba: customBooks/Videos/
    // Questions/Flashcards não têm updatedAt próprio, e sem carimbo o
    // merge empatava e o aparelho velho (local) revertia a edição feita
    // no outro (ex.: caracterização de questão importada). Referência
    // igual = item intocado pelos updaters do App, sem custo de comparar.
    for (const [id, item] of afterItems) {
      const before = beforeItems.get(id);
      if (before !== undefined && before !== item && JSON.stringify(before) !== JSON.stringify(item)) {
        stamp(collection, id);
      }
    }
  }

  // answers: só carimba mudança sem answeredAt novo (ex.: tirar o
  // errorReason); responder já atualiza answeredAt e o merge usa ele.
  if (prev.answers !== next.answers) {
    for (const qid of Object.keys(next.answers ?? {})) {
      const rec = next.answers[qid];
      const before = prev.answers?.[qid];
      if (before && before !== rec && before.answeredAt === rec.answeredAt) {
        stamp('answers', qid);
      }
    }
  }

  // dailyActivity: o delta positivo de cada dia é atividade DESTE aparelho.
  let dailyActivity = next.dailyActivity;
  let dailyDirty = false;
  for (const [date, act] of Object.entries(
    prev.dailyActivity === next.dailyActivity ? {} : (next.dailyActivity ?? {})
  )) {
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
      assignOwn(byDevice, dev, { ...normalizeDailyCounters(counters) });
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
    assignOwn(byDevice, deviceId, mine);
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
    syncPresenceAt:
      presenceDirty && presence ? pruneSyncPresenceAt(presence) : next.syncPresenceAt,
  };
}

// ---------------------------------------------------------------------------
// Simulados: selo de corte recalculado na leitura + campos desconhecidos
//
// O passedCutoff antigo do IBGE/IPREV era sempre true (mínimos 0/0 no
// config da época) e ficou gravado errado no histórico. A normalização
// relê cada registro com a regra do concurso (readStoredCutoff) e
// corrige o selo quando o corte é determinável dos dados gravados,
// preservando o valor original em passedCutoffAsRecorded — histórico
// nunca é apagado nem reescrito destrutivamente, e todos os
// consumidores do campo (Dashboard, lista de simulados, analytics,
// conquista de XP) passam a ler o selo certo sem tocar em componente.
// Indeterminável (sem contestId, sem detalhe por disciplina, treino de
// um bloco só): o gravado fica como está e a exibição deve usar
// effectivePassedCutoffForRecord (null = sem leitura de corte).
// Como mergeStudyStates normaliza os dois lados, um aparelho em versão
// antiga que regrave o selo errado é corrigido de novo no merge do
// aparelho novo, que regrava o valor certo no remoto.
// ---------------------------------------------------------------------------

const IBGE_SUBJECT_IDS: ReadonlySet<string> = new Set(['portugues', 'rlm', 'ibge_tecnicos']);

/**
 * Registro antigo sem contestId, mas inequivocamente do IBGE:
 * `ibge_tecnicos` só existe na grade do IBGE, as disciplinas são só as
 * três dele e os blocos batem com o bySubject (Gerais = Português +
 * Matemática, Específicos = Técnicos). Qualquer outra assinatura sem
 * contestId continua sem concurso conhecido — não se inventa a regra.
 */
function looksLikeLegacyIbgeSimulado(record: SimuladoRecord): boolean {
  const bySubject = (isPlainRecord(record.bySubject) ? record.bySubject : {}) as Record<
    string,
    { correct: number; total: number } | undefined
  >;
  const subjectIds = Object.keys(bySubject).filter(
    (id) => isPlainRecord(bySubject[id]) && finiteOr(bySubject[id].total, 0) > 0
  );
  const detailSubjectIds = Array.isArray(record.questionDetails)
    ? [...new Set(record.questionDetails.map((d) => d?.subjectId).filter(Boolean))]
    : [];
  const present = subjectIds.length > 0 ? subjectIds : detailSubjectIds;
  if (!present.includes('ibge_tecnicos')) return false;
  if (!present.every((id) => IBGE_SUBJECT_IDS.has(id))) return false;
  if (subjectIds.length > 0) {
    const totalOf = (id: string) => finiteOr(bySubject[id]?.total, 0);
    if (finiteOr(record.especificosTotal, -1) !== totalOf('ibge_tecnicos')) return false;
    if (finiteOr(record.geraisTotal, -1) !== totalOf('portugues') + totalOf('rlm')) {
      return false;
    }
  }
  return true;
}

function contestConfigForSimulado(
  record: SimuladoRecord,
  contests: UserStudyState['contests']
): { contest: ContestConfig; inferredContestId?: string } | null {
  if (record.contestId) {
    const builtin = BUILTIN_CONTEST_CONFIGS[record.contestId];
    if (builtin) return { contest: builtin };
    const profile = contests.find((c) => c.id === record.contestId);
    return profile ? { contest: getContestConfig(profile) } : null;
  }
  if (looksLikeLegacyIbgeSimulado(record)) {
    return {
      contest: BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'],
      inferredContestId: 'ibge-apm-2026',
    };
  }
  return null;
}

/**
 * Selo efetivo de um registro para exibição: resolve o concurso do
 * registro (contestId ou assinatura legada do IBGE) e devolve
 * boolean | null (null = sem leitura de corte honesta). É a leitura
 * que Dashboard/Simulados/analytics devem usar no lugar de
 * `record.passedCutoff` direto, para o indeterminável não aparecer
 * como aprovado/reprovado.
 */
export function effectivePassedCutoffForRecord(
  record: SimuladoRecord,
  contests: UserStudyState['contests'] = []
): boolean | null {
  const resolved = contestConfigForSimulado(record, contests);
  if (!resolved) return null;
  const withContestId = resolved.inferredContestId
    ? { ...record, contestId: resolved.inferredContestId }
    : record;
  return readStoredCutoff(withContestId, resolved.contest).passed;
}

function normalizeSimulados(
  value: unknown,
  contests: UserStudyState['contests']
): SimuladoRecord[] {
  return asObjectArray<SimuladoRecord>(value)
    .map((record) => {
      const resolved = contestConfigForSimulado(record, contests);
      if (!resolved) return record;
      const withContestId = resolved.inferredContestId
        ? { ...record, contestId: resolved.inferredContestId }
        : record;
      const reading = readStoredCutoff(withContestId, resolved.contest);
      if (reading.passed === null || reading.passed === record.passedCutoff) {
        return withContestId;
      }
      return {
        ...withContestId,
        passedCutoff: reading.passed,
        // Migração não destrutiva: o selo como foi gravado fica aqui.
        ...(typeof record.passedCutoff === 'boolean' &&
        record.passedCutoffAsRecorded === undefined
          ? { passedCutoffAsRecorded: record.passedCutoff }
          : {}),
      };
    });
}

/** Chaves conhecidas do estado; o resto é campo de versão mais nova. */
const KNOWN_STATE_KEYS: ReadonlySet<string> = new Set([
  'version',
  'updatedAt',
  'activeContestId',
  'contests',
  'answers',
  'favorites',
  'topicProgress',
  'readArticles',
  'articleNotes',
  'questionNotes',
  'readBooks',
  'bookReadChapters',
  'favoriteBooks',
  'customBooks',
  'vadeHighlights',
  'readVadeArticles',
  'favoriteVadeArticles',
  'watchedVideos',
  'favoriteVideos',
  'videoNotes',
  'customVideos',
  'customQuestions',
  'customFlashcards',
  'flashcardProgress',
  'questionReview',
  'simulados',
  'essays',
  'studySessions',
  'dailyActivity',
  'eventLog',
  'devices',
  'dailyGoalQuestions',
  'dailyGoalMinutes',
  'settings',
  'kanbanTasks',
  'completedDriveIds',
  'completedEnemUnitItems',
  'syncPresenceAt',
]);

/**
 * Campos de topo desconhecidos (gravados por versão mais nova do app).
 * Ausente ≠ apagado: sem tombstone para campo desconhecido, o merge
 * preserva a união dos dois lados (conflito: estado mais novo vence)
 * em vez de descartar — era assim que o campo novo da fila de revisão
 * sumia quando um aparelho velho sincronizava por cima. O preço,
 * assumido: campo futuro apagado de propósito num aparelho pode
 * ressuscitar do outro até existir tombstone para ele.
 */
function unknownStateFields(state: UserStudyState): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(state as unknown as Record<string, unknown>)) {
    if (!KNOWN_STATE_KEYS.has(key) && value !== undefined) assignOwn(out, key, value);
  }
  return out;
}

/**
 * Normaliza um estado vindo de fora (IndexedDB antigo, backup importado,
 * Gist/repo/API): campos com tipo errado viram o padrão em vez de quebrar
 * a UI (ex.: answers como array, contests sem customTopics, metas NaN).
 * Campos de topo desconhecidos atravessam a normalização (spread de
 * `saved` abaixo) para a escrita seguinte não apagá-los do remoto.
 */
export function normalizeStudyState(savedInput: Partial<UserStudyState> | null | undefined): UserStudyState {
  const saved = (isPlainRecord(savedInput) ? savedInput : {}) as Partial<UserStudyState>;
  const base = createInitialStudyState();
  const dev = getOrCreateDeviceInfo();
  const savedContests = asObjectArray<UserStudyState['contests'][number]>(saved.contests).map((c) => {
    const contest = { ...c } as UserStudyState['contests'][number] & Record<string, unknown>;
    for (const field of ['name', 'orgao', 'cargo', 'banca', 'examDate', 'color'] as const) {
      if (typeof contest[field] !== 'string') contest[field] = '';
    }
    if (contest.notes !== undefined && typeof contest.notes !== 'string') delete contest.notes;
    if (contest.isBuiltin !== undefined) contest.isBuiltin = contest.isBuiltin === true;
    contest.createdAt = pastStamp(contest.createdAt);
    const seenTopics = new Set<string>();
    contest.customTopics = asArray<Record<string, unknown>>(c.customTopics)
      .filter((t) => isPlainRecord(t) && typeof t.id === 'string' && t.id && !seenTopics.has(t.id) && seenTopics.add(t.id))
      .map((t) => ({
        ...t,
        id: t.id as string,
        subject: typeof t.subject === 'string' ? t.subject : '',
        title: typeof t.title === 'string' ? t.title : '',
        done: t.done === true,
      }));
    return contest;
  });
  let contests = savedContests.length > 0 ? [...savedContests] : [...ALL_BUILTIN_CONTESTS];
  for (const bc of ALL_BUILTIN_CONTESTS) {
    if (!contests.some((c) => c.id === bc.id)) {
      contests = [...contests, bc];
    }
  }
  contests = syncBuiltinContestMetadata(contests);
  const nowMs = Date.now();
  const dailyActivity = normalizeDailyActivity(saved.dailyActivity);
  const answers = normalizeAnswers(saved.answers, nowMs);
  const devices: UserStudyState['devices'] = {};
  for (const deviceId of recordKeys(saved.devices)) {
    const raw = recordValue<Record<string, unknown>>(saved.devices, deviceId);
    if (!raw) continue;
    assignOwn(devices, deviceId, {
      ...raw,
      deviceId,
      label: typeof raw.label === 'string' && raw.label ? raw.label : 'Web',
      platform: typeof raw.platform === 'string' && raw.platform ? raw.platform : 'Web',
      lastSeenAt: pastStamp(raw.lastSeenAt),
    } as SyncedDeviceInfo);
  }
  assignOwn(devices, dev.deviceId, dev);
  // Carimbos passados da fila também são limitados ao presente (o
  // sanitize do reviewQueue não faz isso): masteredAt/updatedAt de
  // relógio adiantado venceria qualquer erro/reabertura posterior.
  // nextReviewAt é vencimento futuro legítimo e fica como está.
  const questionReview = normalizeQuestionReview(answers, saved.questionReview);
  for (const qid of Object.keys(questionReview)) {
    const rec = questionReview[qid];
    const updatedAt = pastStamp(rec.updatedAt);
    const lastReviewedAt = pastStamp(rec.lastReviewedAt);
    const masteredAt = rec.masteredAt !== undefined ? pastStamp(rec.masteredAt) : undefined;
    // Só clona quando o clamp muda algo: registro já saneado pode ser
    // a própria referência vinda de fora (reuso na normalização) e não
    // deve ser mutado.
    if (
      updatedAt !== rec.updatedAt ||
      lastReviewedAt !== rec.lastReviewedAt ||
      masteredAt !== rec.masteredAt
    ) {
      questionReview[qid] = {
        ...rec,
        updatedAt,
        lastReviewedAt,
        ...(masteredAt !== undefined ? { masteredAt } : {}),
      };
      if (masteredAt === undefined) delete questionReview[qid].masteredAt;
    }
  }
  const vadeHighlights: NonNullable<UserStudyState['vadeHighlights']> = {};
  for (const [id, color] of Object.entries(asStringRecord(saved.vadeHighlights))) {
    if (color === 'yellow' || color === 'green' || color === 'blue') {
      assignOwn(vadeHighlights, id, color);
    }
  }
  return {
    ...base,
    ...saved,
    version: Math.min(1000, Math.max(6, Math.floor(finiteOr(saved.version, 6)))),
    // Sem carimbo válido o estado é "antigo", não "agora": inventar
    // Date.now() fazia um backup parcial/antigo vencer settings, metas
    // e concurso ativo do estado local no merge.
    updatedAt: pastStamp(saved.updatedAt),
    activeContestId:
      saved.activeContestId && contests.some((c) => c.id === saved.activeContestId)
        ? saved.activeContestId
        : BUILTIN_IPREV_MA_CONTEST.id,
    contests,
    answers,
    favorites: asIdArray(saved.favorites),
    topicProgress: normalizeTopicProgress(saved.topicProgress, nowMs),
    readArticles: asIdArray(saved.readArticles),
    articleNotes: asStringRecord(saved.articleNotes),
    questionNotes: asStringRecord(saved.questionNotes),
    readBooks: asIdArray(saved.readBooks),
    bookReadChapters: normalizeBookReadChapters(saved.bookReadChapters),
    favoriteBooks: asIdArray(saved.favoriteBooks),
    customBooks: asObjectArray(saved.customBooks),
    vadeHighlights,
    readVadeArticles: asIdArray(saved.readVadeArticles),
    favoriteVadeArticles: asIdArray(saved.favoriteVadeArticles),
    watchedVideos: normalizeVideoIds(asIdArray(saved.watchedVideos)),
    favoriteVideos: normalizeVideoIds(asIdArray(saved.favoriteVideos)),
    videoNotes: normalizeVideoNotes(asStringRecord(saved.videoNotes)),
    customVideos: asObjectArray(saved.customVideos),
    customQuestions: asObjectArray(saved.customQuestions),
    customFlashcards: asObjectArray(saved.customFlashcards),
    flashcardProgress: normalizeFlashcardProgress(saved.flashcardProgress, nowMs),
    // Fila "Revisar hoje": sanitiza o salvo e materializa a entrada das
    // questões erradas de estado antigo (vencimento answeredAt + 1 dia).
    questionReview,
    // Selo de corte antigo recalculado na leitura (ver normalizeSimulados).
    simulados: normalizeSimulados(saved.simulados, contests),
    essays: asObjectArray(saved.essays),
    studySessions: asObjectArray(saved.studySessions),
    dailyActivity,
    eventLog: asObjectArray<UserStudyState['eventLog'][number]>(saved.eventLog).slice(0, 300),
    devices,
    dailyGoalQuestions: Math.min(
      100_000,
      Math.max(1, Math.floor(finiteOr(saved.dailyGoalQuestions, base.dailyGoalQuestions)))
    ),
    dailyGoalMinutes: Math.min(
      100_000,
      Math.max(1, Math.floor(finiteOr(saved.dailyGoalMinutes, base.dailyGoalMinutes)))
    ),
    settings: normalizeSettings(saved.settings),
    kanbanTasks: asObjectArray(saved.kanbanTasks),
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
      legacyQNotes = asStringRecord(JSON.parse(rawNotes));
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
  // Token com tipo errado (backup/edição manual) quebrava o sync depois
  // em token.trim(); config inválida é tratada como "não conectado".
  if (!isPlainRecord(cfg) || typeof cfg.token !== 'string' || !cfg.token.trim()) return null;
  const mode =
    cfg.mode === 'github_repo' || cfg.mode === 'custom_api' || cfg.mode === 'github_gist'
      ? cfg.mode
      : 'github_gist';
  const username = typeof cfg.username === 'string' && cfg.username ? cfg.username : 'usuario';
  return {
    mode,
    token: cfg.token,
    username,
    avatarUrl: typeof cfg.avatarUrl === 'string' ? cfg.avatarUrl : '',
    name: typeof cfg.name === 'string' && cfg.name ? cfg.name : username,
    gistId: typeof cfg.gistId === 'string' && cfg.gistId ? cfg.gistId : null,
    repoFullName: typeof cfg.repoFullName === 'string' && cfg.repoFullName ? cfg.repoFullName : undefined,
    apiBaseUrl: typeof cfg.apiBaseUrl === 'string' && cfg.apiBaseUrl ? cfg.apiBaseUrl : undefined,
    lastSyncedAt:
      typeof cfg.lastSyncedAt === 'number' && Number.isFinite(cfg.lastSyncedAt)
        ? cfg.lastSyncedAt
        : null,
    pendingChanges: nonNegativeInt(cfg.pendingChanges),
  };
}

export async function saveCloudAuth(config: CloudBackendConfig | null): Promise<void> {
  if (!config) {
    try {
      const db = await openDB();
      try {
        await new Promise<void>((resolve) => {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).delete(AUTH_KEY);
          tx.oncomplete = () => resolve();
          tx.onerror = () => resolve();
          tx.onabort = () => resolve();
        });
      } finally {
        db.close?.();
      }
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
  const presenceIdsByCollection = new Map<string, Set<string>>();
  for (const map of [localPresence, remotePresence]) {
    for (const key of Object.keys(map)) {
      const parts = splitPresenceKey(key);
      if (!parts) continue;
      let ids = presenceIdsByCollection.get(parts[0]);
      if (!ids) presenceIdsByCollection.set(parts[0], (ids = new Set()));
      ids.add(parts[1]);
    }
  }
  const presenceIdsOf = (collection: string): Set<string> =>
    presenceIdsByCollection.get(collection) ?? new Set();
  // Empate exato de carimbo com conteúdos diferentes: desempate
  // determinístico pelo conteúdo, igual nos dois sentidos do merge.
  // Sem isso cada aparelho mantinha o seu valor (local vencia) e o sync
  // oscilava sem convergir quando os relógios empatavam.
  // Conteúdo idêntico (o caso comum do sync: mesmo estado dos dois
  // lados) sai por igualdade profunda com early-exit — serializar os
  // dois registros com JSON.stringify p/ cada uma das 50 mil respostas
  // empatadas era o custo dominante do merge em estado grande. Só
  // empate com conteúdo DIFERENTE paga a serialização do desempate.
  const deepEqual = (a: unknown, b: unknown): boolean => {
    if (Object.is(a, b)) return true;
    if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const aRec = a as Record<string, unknown>;
    const bRec = b as Record<string, unknown>;
    let count = 0;
    for (const key of Object.keys(aRec)) {
      count += 1;
      if (!Object.prototype.hasOwnProperty.call(bRec, key)) return false;
      const aValue = aRec[key];
      const bValue = bRec[key];
      // Primitivo igual não paga chamada recursiva (registro plano de
      // resposta tem ~10 campos × 50 mil registros).
      if (!Object.is(aValue, bValue) && !deepEqual(aValue, bValue)) return false;
    }
    // Mesmo nº de chaves próprias sem alocar Object.keys(b).
    let bCount = 0;
    for (const key in bRec) {
      if (Object.prototype.hasOwnProperty.call(bRec, key)) bCount += 1;
    }
    return count === bCount;
  };
  const localWinsTie = (localValue: unknown, remoteValue: unknown): boolean =>
    deepEqual(localValue, remoteValue) ||
    JSON.stringify(localValue) >= JSON.stringify(remoteValue);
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
    // Sem nenhum tombstone da coleção, o resultado é sempre a união
    // (score sem presença nunca exclui item presente de um lado só, e
    // item dos dois lados está presente de qualquer forma) — pula o
    // laço com presenceKey por id nas coleções grandes sem carimbo.
    if (presenceIdsOf(collection).size === 0) {
      return new Set([...localIds, ...remoteIds]);
    }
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
    const seen = new Set<string>();
    for (const id of [...(remote[collection] ?? []), ...(local[collection] ?? [])]) {
      // Set em vez de includes: estado gigante (backup corrompido com
      // dezenas de milhares de ids) tornava o merge quadrático.
      if (present.has(id) && !seen.has(id)) {
        seen.add(id);
        ordered.push(id);
      }
    }
    return ordered;
  };

  const answers = { ...remote.answers };
  for (const qid of Object.keys(local.answers)) {
    const rec = local.answers[qid];
    const existing = answers[qid];
    // Lados idênticos e já com attempts/everCorrect finais: o merge
    // devolveria o próprio registro — reusar evita 50 mil spreads no
    // sync do mesmo estado (o caso comum).
    if (
      existing &&
      (rec.attempts ?? 0) >= 1 &&
      (existing.everCorrect === true || !existing.isCorrect) &&
      deepEqual(rec, existing)
    ) {
      continue;
    }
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
    if (
      !existing ||
      localStamp > remoteStamp ||
      (localStamp === remoteStamp && localWinsTie(rec, existing))
    ) {
      const resolvedTopicId = preservedResolvedTopicId(rec, existing);
      assignOwn(answers, qid, {
        // Campos desconhecidos do perdedor sobrevivem sob o vencedor.
        ...(existing ?? {}),
        ...rec,
        ...(resolvedTopicId ? { resolvedTopicId } : {}),
        attempts: Math.max(1, rec.attempts ?? 0, existing?.attempts ?? 0),
        // everCorrect é monotônico: acerto em qualquer aparelho vale p/ sempre.
        everCorrect: rec.everCorrect || rec.isCorrect || existing?.everCorrect || existing?.isCorrect || undefined,
      });
      if (!resolvedTopicId) delete answers[qid].resolvedTopicId;
    } else {
      // Remoto mais novo, mas o local pode ter tentado mais vezes ou ter o
      // resolvedTopicId que o remoto não tem: não perder nenhum dos dois.
      const resolvedTopicId = preservedResolvedTopicId(existing, rec);
      assignOwn(answers, qid, {
        ...rec,
        ...existing,
        ...(resolvedTopicId ? { resolvedTopicId } : {}),
        attempts: Math.max(1, rec.attempts ?? 0, existing.attempts ?? 0),
        everCorrect: rec.everCorrect || rec.isCorrect || existing.everCorrect || existing.isCorrect || undefined,
      });
      if (!resolvedTopicId) delete answers[qid].resolvedTopicId;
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
    assignOwn(bookReadChapters, bookId, []);
  }
  for (const chapterId of presentChapters) {
    const sep = chapterId.lastIndexOf('#');
    const bookId = chapterId.slice(0, sep);
    const idx = Number(chapterId.slice(sep + 1));
    if (!bookId || !Number.isFinite(idx)) continue;
    if (!Object.prototype.hasOwnProperty.call(bookReadChapters, bookId)) {
      assignOwn(bookReadChapters, bookId, []);
    }
    bookReadChapters[bookId].push(idx);
  }
  for (const chapters of Object.values(bookReadChapters)) chapters.sort((a, b) => a - b);

  // LWW pelo carimbo, mas contador nunca regride (max) e campo
  // desconhecido do perdedor sobrevive sob o vencedor — aparelho em
  // versão antiga sincronizando não apaga o que não conhece.
  const topicProgress = { ...remote.topicProgress };
  for (const tid of Object.keys(local.topicProgress)) {
    const tp = local.topicProgress[tid];
    const existing = topicProgress[tid];
    if (!existing) {
      assignOwn(topicProgress, tid, tp);
      continue;
    }
    const winner =
      tp.updatedAt > existing.updatedAt ||
      (tp.updatedAt === existing.updatedAt && localWinsTie(tp, existing))
        ? tp
        : existing;
    const loser = winner === tp ? existing : tp;
    assignOwn(topicProgress, tid, {
      ...loser,
      ...winner,
      reviewCount: Math.max(tp.reviewCount ?? 0, existing.reviewCount ?? 0),
      lastReviewedAt: Math.max(tp.lastReviewedAt ?? 0, existing.lastReviewedAt ?? 0) || undefined,
    });
  }

  const flashcardProgress = { ...(remote.flashcardProgress ?? {}) };
  for (const cid of Object.keys(local.flashcardProgress ?? {})) {
    const fp = local.flashcardProgress[cid];
    const existing = flashcardProgress[cid];
    if (!existing) {
      assignOwn(flashcardProgress, cid, fp);
      continue;
    }
    if (deepEqual(fp, existing)) continue;
    const winner =
      fp.lastReviewedAt > existing.lastReviewedAt ||
      (fp.lastReviewedAt === existing.lastReviewedAt && localWinsTie(fp, existing))
        ? fp
        : existing;
    const loser = winner === fp ? existing : fp;
    assignOwn(flashcardProgress, cid, {
      ...loser,
      ...winner,
      reviewsCount: Math.max(fp.reviewsCount ?? 0, existing.reviewsCount ?? 0),
    });
  }

  // Fila "Revisar hoje": por questão vence o registro mais recente
  // (updatedAt; empate prefere o mais avançado/dominado) e os
  // contadores entram pelo max — nunca regride. Lado sem o campo
  // (aparelho em versão antiga que descartou a fila ao sincronizar)
  // não apaga a fila do outro: ausente ≠ vazio, a união por questão
  // preserva estágio/dominada e a escrita seguinte regrava a fila no
  // remoto. A reconciliação com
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
  // vale o valor do carimbo mais novo. Empate de carimbo (nota legada sem
  // presença): vale o estado mais novo — antes o local vencia sempre em
  // article/videoNotes e a edição do outro aparelho revertia ao sincronizar
  // de volta. Empate total: desempate determinístico pelo valor.
  const mergeNoteRecord = <T extends string>(
    collection: (typeof NOTE_RECORD_COLLECTIONS)[number]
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
            : local.updatedAt !== remote.updatedAt
              ? local.updatedAt > remote.updatedAt
              : localRec[id] >= remoteRec[id];
        assignOwn(out, id, pickLocal ? localRec[id] : remoteRec[id]);
      } else if (inLocal) {
        assignOwn(out, id, localRec[id]);
      } else if (inRemote) {
        assignOwn(out, id, remoteRec[id]);
      }
    }
    return out;
  };
  const videoNotes = normalizeVideoNotes(mergeNoteRecord('videoNotes'));
  const articleNotes = mergeNoteRecord('articleNotes');
  const questionNotes = mergeNoteRecord('questionNotes');
  const vadeHighlights = mergeNoteRecord<'yellow' | 'green' | 'blue'>('vadeHighlights');
  const readVadeArticles = mergeIdArray('readVadeArticles');
  const favoriteVadeArticles = mergeIdArray('favoriteVadeArticles');
  // Escalares (settings/metas/concurso ativo): ausência ou valor inválido
  // num estado parcial/antigo NÃO é "padrão" — a normalização preenche o
  // padrão, mas o merge olha o estado bruto para saber o que cada lado
  // realmente tinha. Sem isso, sincronizar com um backup parcial (ou
  // aparelho em versão sem settings) resetava as preferências locais.
  const localRaw = (isPlainRecord(localInput) ? localInput : {}) as Record<string, unknown>;
  const remoteRaw = (isPlainRecord(remoteInput) ? remoteInput : {}) as Record<string, unknown>;
  const pickScalar = <T,>(
    localValue: T,
    remoteValue: T,
    localValid: boolean,
    remoteValid: boolean
  ): T => {
    if (localValid && remoteValid) {
      if (local.updatedAt !== remote.updatedAt) {
        return local.updatedAt > remote.updatedAt ? localValue : remoteValue;
      }
      return localWinsTie(localValue, remoteValue) ? localValue : remoteValue;
    }
    if (localValid) return localValue;
    if (remoteValid) return remoteValue;
    return localNewer ? localValue : remoteValue;
  };
  const localSettingsPatch = validSettingsPatch(localRaw.settings);
  const remoteSettingsPatch = validSettingsPatch(remoteRaw.settings);
  const settingsPatch: Record<string, unknown> = {};
  for (const key of new Set([
    ...Object.keys(localSettingsPatch),
    ...Object.keys(remoteSettingsPatch),
  ])) {
    assignOwn(
      settingsPatch,
      key,
      pickScalar(
        localSettingsPatch[key],
        remoteSettingsPatch[key],
        key in localSettingsPatch,
        key in remoteSettingsPatch
      )
    );
  }
  const settings = normalizeSettings(settingsPatch);
  const validGoal = (raw: Record<string, unknown>, key: string): boolean =>
    typeof raw[key] === 'number' && Number.isFinite(raw[key] as number);
  const dailyGoalQuestions = pickScalar(
    local.dailyGoalQuestions,
    remote.dailyGoalQuestions,
    validGoal(localRaw, 'dailyGoalQuestions'),
    validGoal(remoteRaw, 'dailyGoalQuestions')
  );
  const dailyGoalMinutes = pickScalar(
    local.dailyGoalMinutes,
    remote.dailyGoalMinutes,
    validGoal(localRaw, 'dailyGoalMinutes'),
    validGoal(remoteRaw, 'dailyGoalMinutes')
  );

  const stampOf = (item: { updatedAt?: number; createdAt?: number; timestamp?: number }): number =>
    Math.max(finiteOr(item.updatedAt, 0), finiteOr(item.createdAt, 0), finiteOr(item.timestamp, 0));
  // Vencedor entre duas versões do mesmo id: carimbo maior; empate,
  // desempate determinístico pelo conteúdo (converge nos dois sentidos,
  // em vez de o local sempre reverter a edição do outro aparelho).
  const pickItem = <T extends { id: string }>(
    candidate: T,
    candidateScore: number,
    existing: T | undefined,
    existingScore: number
  ): T =>
    !existing ||
    candidateScore > existingScore ||
    (candidateScore === existingScore && localWinsTie(candidate, existing))
      ? candidate
      : existing;
  const mergeById = <
    T extends { id: string; updatedAt?: number; createdAt?: number; timestamp?: number },
  >(
    a: T[],
    b: T[]
  ): T[] => {
    const map = new Map<string, T>();
    for (const item of [...(a ?? []), ...(b ?? [])]) {
      if (!item || typeof item.id !== 'string') continue;
      const existing = map.get(item.id);
      map.set(item.id, pickItem(item, stampOf(item), existing, existing ? stampOf(existing) : 0));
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
    // Pontuação de cada lado: carimbo interno do item OU carimbo de
    // presença/edição da coleção (recordSyncMeta carimba edição de item
    // sem updatedAt próprio — customQuestions/Books/Videos/Flashcards).
    const sideScore = (item: T, presence: Record<string, number>): number =>
      Math.max(stampOf(item), presence[presenceKey(collection, item.id)] ?? 0);
    // Score calculado uma vez por item (presenceKey + stampOf eram
    // refeitos na deduplicação e de novo na escolha final).
    const byId = (items: T[], presence: Record<string, number>) => {
      const map = new Map<string, { item: T; score: number }>();
      for (const item of items ?? []) {
        if (!item || typeof item.id !== 'string') continue;
        const existing = map.get(item.id);
        const score = sideScore(item, presence);
        if (!existing || pickItem(item, score, existing.item, existing.score) === item) {
          map.set(item.id, { item, score });
        }
      }
      return map;
    };
    const localById = byId(localItems, localPresence);
    const remoteById = byId(remoteItems, remotePresence);
    const present = resolvePresence(
      collection,
      new Set(localById.keys()),
      new Set(remoteById.keys()),
      (id, side) => {
        const entry = side === 'local' ? localById.get(id) : remoteById.get(id);
        return entry ? stampOf(entry.item) : 0;
      }
    );
    const merged: T[] = [];
    const pushMerged = (id: string) => {
      if (!present.has(id)) return;
      const localEntry = localById.get(id);
      const remoteEntry = remoteById.get(id);
      if (localEntry && remoteEntry) {
        merged.push(
          pickItem(localEntry.item, localEntry.score, remoteEntry.item, remoteEntry.score)
        );
      } else if (localEntry ?? remoteEntry) {
        merged.push((localEntry ?? remoteEntry)!.item);
      }
    };
    for (const id of remoteById.keys()) pushMerged(id);
    for (const id of localById.keys()) {
      if (!remoteById.has(id)) pushMerged(id);
    }
    return merged;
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

  const simulados = mergeByIdWithTombstones('simulados', remote.simulados, local.simulados).sort((a, b) => b.createdAt - a.createdAt || (a.id < b.id ? -1 : 1));
  const essays = mergeByIdWithTombstones('essays', remote.essays, local.essays).sort((a, b) => b.updatedAt - a.updatedAt || (a.id < b.id ? -1 : 1));
  const customBooks = mergeByIdWithTombstones('customBooks', remote.customBooks ?? [], local.customBooks ?? []);
  const customVideos = mergeByIdWithTombstones('customVideos', remote.customVideos, local.customVideos);
  const customQuestions = mergeByIdWithTombstones('customQuestions', remote.customQuestions, local.customQuestions);
  const customFlashcards = mergeByIdWithTombstones('customFlashcards', remote.customFlashcards ?? [], local.customFlashcards ?? []);
  const studySessions = mergeById(remote.studySessions, local.studySessions).sort((a, b) => b.createdAt - a.createdAt || (a.id < b.id ? -1 : 1));
  const eventLog = mergeById(remote.eventLog ?? [], local.eventLog ?? [])
    .sort((a, b) => b.timestamp - a.timestamp || (a.id < b.id ? -1 : 1))
    .slice(0, 300);

  const kanbanTasks = mergeByIdWithTombstones(
    'kanbanTasks',
    remote.kanbanTasks ?? [],
    local.kanbanTasks ?? []
  ).sort((a, b) => b.updatedAt - a.updatedAt || (a.id < b.id ? -1 : 1));
  const completedDriveIds = mergeIdArray('completedDriveIds');
  const completedEnemUnitItems = mergeIdArray('completedEnemUnitItems');

  const devices: UserStudyState['devices'] = { ...(remote.devices ?? {}) };
  for (const [devId, info] of Object.entries(local.devices ?? {})) {
    const ex = devices[devId];
    if (
      !ex ||
      info.lastSeenAt > ex.lastSeenAt ||
      (info.lastSeenAt === ex.lastSeenAt && localWinsTie(info, ex))
    ) {
      assignOwn(devices, devId, info);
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
          assignOwn(byDevice, deviceId, normalized);
        } else {
          // Contadores conhecidos por max; desconhecidos do outro lado
          // sobrevivem (local entra por último neste laço).
          const mergedCounters = { ...existing, ...normalized } as DailyActivityCounters;
          for (const field of DAILY_COUNTER_FIELDS) {
            mergedCounters[field] = Math.max(existing[field], normalized[field]);
          }
          assignOwn(byDevice, deviceId, mergedCounters);
        }
      }
    }
    const total = sumDailyCounters(byDevice);
    // Chaves ordenadas: merge(a,b) e merge(b,a) serializam igual.
    const sortedByDevice: Record<string, DailyActivityCounters> = {};
    for (const deviceId of Object.keys(byDevice).sort()) {
      assignOwn(sortedByDevice, deviceId, byDevice[deviceId]);
    }
    // Campos desconhecidos do dia: união, estado mais novo vence conflito
    // (empate de estado: desempate determinístico pelo conteúdo do dia).
    const localDay = local.dailyActivity[date];
    const remoteDay = remote.dailyActivity[date];
    const localDayWins =
      local.updatedAt !== remote.updatedAt
        ? local.updatedAt > remote.updatedAt
        : localWinsTie(localDay ?? null, remoteDay ?? null);
    const olderDay = localDayWins ? remoteDay : localDay;
    const newerDay = localDayWins ? localDay : remoteDay;
    dailyActivity[date] = {
      ...((olderDay ?? {}) as unknown as Record<string, unknown>),
      ...((newerDay ?? {}) as unknown as Record<string, unknown>),
      date,
      questionsAnswered: total.questionsAnswered,
      questionsCorrect: total.questionsCorrect,
      studyMinutes: total.studyMinutes,
      flashcardsReviewed: total.flashcardsReviewed,
      ...(Object.keys(sortedByDevice).length > 0 ? { byDevice: sortedByDevice } : {}),
    } as UserStudyState['dailyActivity'][string];
    if (Object.keys(sortedByDevice).length === 0) {
      delete (dailyActivity[date] as unknown as Record<string, unknown>).byDevice;
    }
  }

  const activeContestId = pickScalar(
    local.activeContestId,
    remote.activeContestId,
    typeof localRaw.activeContestId === 'string' && localRaw.activeContestId.length > 0,
    typeof remoteRaw.activeContestId === 'string' && remoteRaw.activeContestId.length > 0
  );

  // Campos de topo desconhecidos (versão mais nova): união dos dois
  // lados, conflito pelo estado mais novo. Sem isso, o merge descartava
  // qualquer campo futuro que viesse do remoto — inclusive, na época,
  // a fila de revisão quando um aparelho velho sincronizava por cima.
  const localUnknown = unknownStateFields(local);
  const remoteUnknown = unknownStateFields(remote);
  const unknownFields: Record<string, unknown> = {};
  for (const key of new Set([...Object.keys(localUnknown), ...Object.keys(remoteUnknown)])) {
    assignOwn(
      unknownFields,
      key,
      pickScalar(localUnknown[key], remoteUnknown[key], key in localUnknown, key in remoteUnknown)
    );
  }

  return {
    ...unknownFields,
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
    dailyGoalQuestions,
    dailyGoalMinutes,
    settings,
    kanbanTasks,
    completedDriveIds,
    completedEnemUnitItems,
    syncPresenceAt: pruneSyncPresenceAt(mergedPresence),
  };
}
