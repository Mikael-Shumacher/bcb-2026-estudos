// Persistência do Pomodoro global (local ao aparelho, fora do estado
// sincronizado: um timer rodando no celular não deve sequestrar o desktop).
//
// O que sobrevive a fechar/abrir: fase (foco/pausa), preset, matéria, som,
// ciclos de foco concluídos e — se estava rodando — o fim absoluto
// (endAt). Ao voltar:
// - endAt no futuro: retoma rodando com o restante real;
// - endAt no passado: a fase terminou enquanto o app estava fechado. NÃO
//   encadeia fases fantasmas: avança uma fase, pausado, e devolve um
//   crédito pendente dos minutos de foco (se era foco) para o App
//   registrar uma única vez (id de sessão determinístico POM-<endAt>,
//   data do dia em que terminou — sem minuto fantasma nem duplicado);
// - pausado: volta pausado com o restante salvo.
import type { SubjectId } from '../types';

export const POMODORO_STORAGE_KEY = 'bcb2026_pomodoro_v1';

export type PomodoroMode = 'focus' | 'break';

export interface PomodoroPendingCredit {
  /** Id determinístico da sessão: registrar duas vezes não duplica. */
  sessionId: string;
  minutes: number;
  subjectId: SubjectId | 'redacao' | 'geral';
  /** Dia (YYYY-MM-DD local) em que o foco terminou, não o do retorno. */
  dateISO: string;
  /** Epoch ms do fim do foco. */
  endedAt: number;
}

export interface PersistedPomodoro {
  version: 1;
  subjectId: SubjectId | 'redacao' | 'geral';
  presetMin: number;
  breakMin: number;
  mode: PomodoroMode;
  running: boolean;
  /** Fim absoluto da fase atual quando rodando; null quando pausado. */
  endAt: number | null;
  /** Restante quando pausado (rodando, o restante deriva de endAt). */
  secondsLeft: number;
  soundEnabled: boolean;
  cyclesCompleted: number;
  pendingCredit: PomodoroPendingCredit | null;
  savedAt: number;
}

export const DEFAULT_POMODORO: PersistedPomodoro = {
  version: 1,
  subjectId: 'geral',
  presetMin: 25,
  breakMin: 5,
  mode: 'focus',
  running: false,
  endAt: null,
  secondsLeft: 25 * 60,
  soundEnabled: true,
  cyclesCompleted: 0,
  pendingCredit: null,
  savedAt: 0,
};

function finiteOr(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function dateISOOf(epochMs: number): string {
  const d = new Date(epochMs);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** '2027-99-99' casa o formato mas não é data: crédito cairia num dia fantasma. */
function isRealDateISO(value: unknown): boolean {
  if (typeof value !== 'string') return false;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return false;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return dateISOOf(d.getTime()) === value;
}

export function phaseTotalSec(p: Pick<PersistedPomodoro, 'mode' | 'presetMin' | 'breakMin'>): number {
  return (p.mode === 'focus' ? p.presetMin : p.breakMin) * 60;
}

/** Normaliza um valor salvo (antigo/corrompido vira padrão seguro). */
export function normalizePersistedPomodoro(input: unknown): PersistedPomodoro {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { ...DEFAULT_POMODORO };
  }
  const raw = input as Partial<PersistedPomodoro>;
  const presetMin = clamp(Math.round(finiteOr(raw.presetMin, 25)), 1, 180);
  const breakMin = clamp(Math.round(finiteOr(raw.breakMin, 5)), 1, 60);
  const mode: PomodoroMode = raw.mode === 'break' ? 'break' : 'focus';
  const totalSec = (mode === 'focus' ? presetMin : breakMin) * 60;
  const running = raw.running === true && typeof raw.endAt === 'number' && Number.isFinite(raw.endAt);
  const pending = raw.pendingCredit;
  const pendingMinutes =
    pending && typeof pending.minutes === 'number' && Number.isFinite(pending.minutes)
      ? clamp(Math.round(pending.minutes), 0, 180)
      : 0;
  const pendingCredit: PomodoroPendingCredit | null =
    pending &&
    typeof pending === 'object' &&
    typeof pending.sessionId === 'string' &&
    pending.sessionId.trim() &&
    pendingMinutes > 0 &&
    typeof pending.endedAt === 'number' &&
    Number.isFinite(pending.endedAt) &&
    pending.endedAt > 0
      ? {
          sessionId: pending.sessionId,
          minutes: pendingMinutes,
          subjectId: (typeof pending.subjectId === 'string' && pending.subjectId
            ? pending.subjectId
            : 'geral') as PomodoroPendingCredit['subjectId'],
          dateISO: isRealDateISO(pending.dateISO)
            ? (pending.dateISO as string)
            : dateISOOf(pending.endedAt),
          endedAt: pending.endedAt,
        }
      : null;
  return {
    version: 1,
    subjectId: (typeof raw.subjectId === 'string' && raw.subjectId
      ? raw.subjectId
      : 'geral') as PersistedPomodoro['subjectId'],
    presetMin,
    breakMin,
    mode,
    running,
    endAt: running ? (raw.endAt as number) : null,
    secondsLeft: clamp(Math.round(finiteOr(raw.secondsLeft, totalSec)), 0, totalSec),
    soundEnabled: raw.soundEnabled !== false,
    cyclesCompleted: Math.max(0, Math.floor(finiteOr(raw.cyclesCompleted, 0))),
    pendingCredit,
    savedAt: Math.max(0, finiteOr(raw.savedAt, 0)),
  };
}

/**
 * Resolve o estado ao (re)abrir o app. Puro: recebe `now` injetável.
 * Fase vencida enquanto fechado avança UMA fase e pausa (sem encadear
 * ciclos fantasmas); foco vencido gera pendingCredit para registrar os
 * minutos uma única vez.
 */
export function resolvePomodoroOnLoad(
  saved: PersistedPomodoro,
  now: number = Date.now()
): PersistedPomodoro {
  const p = normalizePersistedPomodoro(saved);
  if (!p.running || p.endAt === null) {
    return { ...p, running: false, endAt: null };
  }
  const totalSec = phaseTotalSec(p);
  if (p.endAt > now) {
    // Retoma rodando; relógio andou para trás / endAt absurdo: teto na fase.
    const endAt = Math.min(p.endAt, now + totalSec * 1000);
    return {
      ...p,
      running: true,
      endAt,
      secondsLeft: clamp(Math.ceil((endAt - now) / 1000), 0, totalSec),
    };
  }
  // Terminou enquanto o app estava fechado.
  const endedAt = p.endAt;
  const nextMode: PomodoroMode = p.mode === 'focus' ? 'break' : 'focus';
  const pendingCredit: PomodoroPendingCredit | null =
    p.mode === 'focus'
      ? {
          sessionId: `POM-${endedAt}`,
          minutes: p.presetMin,
          subjectId: p.subjectId,
          dateISO: dateISOOf(endedAt),
          endedAt,
        }
      : p.pendingCredit;
  const next: PersistedPomodoro = {
    ...p,
    mode: nextMode,
    running: false,
    endAt: null,
    secondsLeft: (nextMode === 'focus' ? p.presetMin : p.breakMin) * 60,
    cyclesCompleted: p.cyclesCompleted + (p.mode === 'focus' ? 1 : 0),
    pendingCredit,
  };
  return next;
}

interface PomodoroStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

function defaultStorage(): PomodoroStorage | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage : null;
  } catch {
    return null;
  }
}

export function loadPersistedPomodoro(
  storage: PomodoroStorage | null = defaultStorage()
): PersistedPomodoro {
  try {
    const raw = storage?.getItem(POMODORO_STORAGE_KEY);
    if (raw) return normalizePersistedPomodoro(JSON.parse(raw));
  } catch {
    // ignore: volta ao padrão
  }
  return { ...DEFAULT_POMODORO };
}

export function savePersistedPomodoro(
  state: PersistedPomodoro,
  storage: PomodoroStorage | null = defaultStorage()
): void {
  try {
    storage?.setItem(
      POMODORO_STORAGE_KEY,
      JSON.stringify({ ...state, version: 1, savedAt: Date.now() })
    );
  } catch {
    // ignore: sem persistência o timer segue funcionando na sessão
  }
}
