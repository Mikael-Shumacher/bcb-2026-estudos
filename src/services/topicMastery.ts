import type { TopicProgress } from '../types';

/**
 * Níveis de domínio por tópico do edital verticalizado (estilo Khan
 * mastery), derivados SOMENTE do progresso já salvo — nenhum estado novo:
 * etapas do checklist (leitura/vídeo/revisão/questões), contagem de
 * revisões e acertos registrados com o topicId exato do tópico.
 *
 * Limite honesto: respostas a questões genéricas mapeadas para o tópico
 * (ex.: Português genérico -> LP do IBGE) guardam o topicId original da
 * questão, então não entram aqui sem carregar o banco de questões na
 * tela do edital. O nível nunca regride por isso: as etapas do checklist
 * sozinhas já levam até "Proficiente", e "Dominado" também é alcançável
 * só com revisões repetidas (reviewCount >= 2).
 */

export type MasteryLevel = 0 | 1 | 2 | 3 | 4;

export interface TopicMastery {
  level: MasteryLevel;
  label: string;
  /** 0–100 para a barra: etapas valem 70, acertos valem até 30. */
  scorePct: number;
  stepsDone: number;
  stepsTotal: 4;
  answered: number;
  correct: number;
  /** 0–1, ou null sem respostas registradas neste tópico. */
  accuracy: number | null;
}

export const MASTERY_LEVELS: { level: MasteryLevel; label: string; hint: string }[] = [
  { level: 0, label: 'Não iniciado', hint: 'Nenhuma etapa marcada ainda' },
  { level: 1, label: 'Tentado', hint: 'Começou: alguma etapa ou questão feita' },
  { level: 2, label: 'Familiar', hint: 'Duas ou mais etapas, ou acertos consistentes' },
  { level: 3, label: 'Proficiente', hint: 'Leitura + questões, com revisão ou boa taxa de acerto' },
  { level: 4, label: 'Dominado', hint: 'Leitura + questões + revisão, com acerto alto ou revisões repetidas' },
];

export function computeTopicMastery(
  progress: Partial<TopicProgress> | undefined,
  answers: { total: number; correct: number } | undefined
): TopicMastery {
  const theory = Boolean(progress?.theoryDone);
  const video = Boolean(progress?.videoDone);
  const review = Boolean(progress?.reviewDone);
  const practice = Boolean(progress?.practiceDone);
  const reviewCount = progress?.reviewCount ?? 0;
  const stepsDone = [theory, video, review, practice].filter(Boolean).length;

  const answered = Math.max(0, answers?.total ?? 0);
  const correct = Math.min(answered, Math.max(0, answers?.correct ?? 0));
  const accuracy = answered > 0 ? correct / answered : null;

  const scorePct = Math.round(
    (stepsDone / 4) * 70 + (accuracy !== null ? (Math.min(answered, 10) / 10) * accuracy * 30 : 0)
  );

  let level: MasteryLevel = 0;
  if (stepsDone >= 1 || answered > 0 || reviewCount > 0) level = 1;
  if (stepsDone >= 2 || (answered >= 3 && (accuracy ?? 0) >= 0.5)) level = 2;
  if (theory && practice && (review || (answered >= 5 && (accuracy ?? 0) >= 0.7))) level = 3;
  if (
    theory &&
    practice &&
    review &&
    ((answered >= 5 && (accuracy ?? 0) >= 0.8) || reviewCount >= 2)
  ) {
    level = 4;
  }

  return {
    level,
    label: MASTERY_LEVELS[level].label,
    scorePct: Math.min(100, scorePct),
    stepsDone,
    stepsTotal: 4,
    answered,
    correct,
    accuracy,
  };
}
