import { FlashcardProgress } from '../types';
import { DAY_MS } from './shared';

export type Sm2Rating = 'again' | 'hard' | 'good' | 'easy';

export interface Sm2Result {
  level: number;
  intervalDays: number;
  easeFactor: number;
}

/**
 * Pure SM-2 spaced repetition calculation compatible with existing FlashcardProgress records.
 */
const MIN_EASE = 1.3;
const MAX_EASE = 3.0;
/** Teto do intervalo: registro corrompido (ease/intervalo absurdos via
 * sync/import) não pode gerar vencimento em ano 10000+ nem overflow. */
const MAX_INTERVAL_DAYS = 3650;

function clampEase(value: number): number {
  return Math.round(Math.min(MAX_EASE, Math.max(MIN_EASE, value)) * 100) / 100;
}

function saneLevel(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? Math.min(4, Math.max(0, Math.floor(value)))
    : 0;
}

export function computeNextSm2(cur: FlashcardProgress | undefined, rating: Sm2Rating): Sm2Result {
  const ef = clampEase(
    typeof cur?.easeFactor === 'number' && Number.isFinite(cur.easeFactor) ? cur.easeFactor : 2.5
  );
  const prevInterval =
    typeof cur?.intervalDays === 'number' && Number.isFinite(cur.intervalDays)
      ? Math.min(MAX_INTERVAL_DAYS, Math.max(0, Math.round(cur.intervalDays)))
      : 0;
  const prevLevel = saneLevel(cur?.level);

  if (rating === 'again') {
    return {
      level: 0,
      intervalDays: 0,
      easeFactor: clampEase(ef - 0.2),
    };
  }

  if (rating === 'hard') {
    const nextInterval = prevInterval <= 0 ? 1 : Math.min(MAX_INTERVAL_DAYS, Math.max(1, Math.round(prevInterval * 1.2)));
    return {
      level: Math.max(1, prevLevel),
      intervalDays: nextInterval,
      easeFactor: clampEase(ef - 0.15),
    };
  }

  if (rating === 'good') {
    const nextInterval =
      prevInterval <= 0 ? 1 : prevInterval === 1 ? 4 : Math.min(MAX_INTERVAL_DAYS, Math.max(2, Math.round(prevInterval * ef)));
    return {
      level: Math.min(4, prevLevel + 1),
      intervalDays: nextInterval,
      easeFactor: ef,
    };
  }

  // 'easy'
  const nextInterval = prevInterval <= 0 ? 4 : Math.min(MAX_INTERVAL_DAYS, Math.max(4, Math.round(prevInterval * ef * 1.3)));
  return {
    level: 4,
    intervalDays: nextInterval,
    easeFactor: clampEase(ef + 0.15),
  };
}

/**
 * Aplica uma avaliação SM-2 e devolve o FlashcardProgress completo.
 * 'again' vence de novo agora (intervalo 0: reaprender na mesma sessão);
 * os demais ratings vencem em now + intervalDays. Usado pela fila
 * unificada (reviewQueue.ts); o handleRateFlashcard do App pode adotar
 * este helper para não duplicar a montagem do registro.
 */
export function buildFlashcardProgress(
  cur: FlashcardProgress | undefined,
  cardId: string,
  rating: Sm2Rating,
  now: number = Date.now()
): FlashcardProgress {
  const { level, intervalDays, easeFactor } = computeNextSm2(cur, rating);
  const safeNow = Number.isFinite(now) ? now : Date.now();
  const prevReviews =
    typeof cur?.reviewsCount === 'number' && Number.isFinite(cur.reviewsCount)
      ? Math.max(0, Math.floor(cur.reviewsCount))
      : 0;
  return {
    cardId,
    level,
    lastReviewedAt: safeNow,
    nextReviewAt: intervalDays === 0 ? safeNow : safeNow + intervalDays * DAY_MS,
    reviewsCount: prevReviews + 1,
    easeFactor,
    intervalDays,
  };
}

export function formatIntervalLabel(intervalDays: number): string {
  if (!Number.isFinite(intervalDays) || intervalDays <= 0) return 'Agora';
  intervalDays = Math.round(intervalDays);
  if (intervalDays === 1) return '1d';
  if (intervalDays < 30) return `${intervalDays}d`;
  const months = Math.round((intervalDays / 30) * 10) / 10;
  return months === 1 ? '1 mês' : `${String(months).replace('.', ',')}m`;
}
