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
export function computeNextSm2(cur: FlashcardProgress | undefined, rating: Sm2Rating): Sm2Result {
  const ef = typeof cur?.easeFactor === 'number' && Number.isFinite(cur.easeFactor) ? cur.easeFactor : 2.5;
  const prevInterval =
    typeof cur?.intervalDays === 'number' && Number.isFinite(cur.intervalDays) ? Math.max(0, cur.intervalDays) : 0;

  if (rating === 'again') {
    return {
      level: 0,
      intervalDays: 0,
      easeFactor: Math.round(Math.max(1.3, ef - 0.2) * 100) / 100,
    };
  }

  if (rating === 'hard') {
    const nextInterval = prevInterval <= 0 ? 1 : Math.max(1, Math.round(prevInterval * 1.2));
    return {
      level: Math.max(1, cur?.level ?? 1),
      intervalDays: nextInterval,
      easeFactor: Math.round(Math.max(1.3, ef - 0.15) * 100) / 100,
    };
  }

  if (rating === 'good') {
    const nextInterval =
      prevInterval <= 0 ? 1 : prevInterval === 1 ? 4 : Math.max(2, Math.round(prevInterval * ef));
    return {
      level: Math.min(4, (cur?.level ?? 0) + 1),
      intervalDays: nextInterval,
      easeFactor: Math.round(ef * 100) / 100,
    };
  }

  // 'easy'
  const nextInterval = prevInterval <= 0 ? 4 : Math.max(4, Math.round(prevInterval * ef * 1.3));
  return {
    level: 4,
    intervalDays: nextInterval,
    easeFactor: Math.round(Math.min(3.0, ef + 0.15) * 100) / 100,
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
  return {
    cardId,
    level,
    lastReviewedAt: now,
    nextReviewAt: intervalDays === 0 ? now : now + intervalDays * DAY_MS,
    reviewsCount: (cur?.reviewsCount ?? 0) + 1,
    easeFactor,
    intervalDays,
  };
}

export function formatIntervalLabel(intervalDays: number): string {
  if (intervalDays <= 0) return 'Agora';
  if (intervalDays === 1) return '1d';
  if (intervalDays < 30) return `${intervalDays}d`;
  const months = Math.round((intervalDays / 30) * 10) / 10;
  return months === 1 ? '1 mês' : `${String(months).replace('.', ',')}m`;
}
