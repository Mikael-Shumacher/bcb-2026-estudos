import type { AnswerRecord, TopicProgress } from '../types';

/**
 * Níveis de domínio por tópico do edital verticalizado (estilo Khan
 * mastery), derivados SOMENTE do progresso já salvo — nenhum estado novo:
 * etapas do checklist (leitura/vídeo/revisão/questões), contagem de
 * revisões e acertos registrados no tópico.
 *
 * Questões genéricas mapeadas (ex.: Português pt-* -> LP do IBGE ou
 * iprev-pt-* no IPREV) contam pelo resolvedTopicId gravado no
 * AnswerRecord no momento da resposta (concurso ativo então); o topicId
 * original continua no registro e também conta no concurso cujo edital
 * usa o id genérico (ex.: BCB). Histórico antigo sem resolvedTopicId
 * conta só pelo topicId, exatamente como antes — inclusive registros da
 * versão que gravava o tópico resolvido direto no topicId.
 *
 * Sem derivação retroativa na leitura: o registro antigo não diz qual
 * concurso estava ativo, e resolver exigiria carregar o banco de
 * questões (enunciado/explicação) na tela do edital. Registros novos já
 * nascem com o campo; os antigos entram no domínio ao serem refeitos.
 */

/** Forma mínima de resposta aceita pelos helpers (tolera estado externo). */
export type AnswerTopicRef = Pick<AnswerRecord, 'topicId' | 'resolvedTopicId' | 'isCorrect'> & {
  /** Disciplina da resposta, quando conhecida (escopo do concurso). */
  subjectId?: string;
};

/**
 * Tópico "visto" do edital — fonte única (Dashboard/analytics, Edital e
 * recomendação contavam diferente: o Edital ignorava tópico só com
 * Revisão marcada, o analytics contava). Qualquer etapa marcada conta.
 */
export function isTopicSeen(progress: Partial<TopicProgress> | undefined | null): boolean {
  return Boolean(
    progress &&
      (progress.theoryDone || progress.videoDone || progress.reviewDone || progress.practiceDone)
  );
}

function validTopicId(value: unknown): string | null {
  return typeof value === 'string' && value.length > 0 ? value : null;
}

/**
 * Tópico efetivo da resposta: resolvedTopicId quando presente e válido,
 * senão o topicId original. É o substituto direto de `ans.topicId` para
 * quem compara com um tópico do concurso ativo.
 */
export function effectiveAnswerTopicId(ans: AnswerTopicRef): string {
  return validTopicId(ans?.resolvedTopicId) ?? validTopicId(ans?.topicId) ?? '';
}

/**
 * Sob qual tópico do concurso a resposta conta, ou null se nenhum dos
 * dois ids pertence ao edital: prefere o resolvido; se ele for de outro
 * concurso, cai para o original (ex.: respondida no IBGE, contando no
 * BCB pelo pt-*). Nunca conta nos dois ao mesmo tempo.
 */
export function answerTopicIdInContest(
  ans: AnswerTopicRef,
  contestTopicIds: ReadonlySet<string>
): string | null {
  const resolved = validTopicId(ans?.resolvedTopicId);
  if (resolved && contestTopicIds.has(resolved)) return resolved;
  const original = validTopicId(ans?.topicId);
  if (original && contestTopicIds.has(original)) return original;
  return null;
}

/**
 * Acertos por tópico do concurso para o nível de domínio. Cada resposta
 * entra no máximo uma vez (ver answerTopicIdInContest): sem duplicar
 * quando original e resolvido coexistem no mesmo edital, e sem perder o
 * crédito ao trocar de concurso.
 */
/**
 * Memo por referência do mapa de respostas: Dashboard (plano da semana +
 * recomendação) e Edital agregam o MESMO state.answers no mesmo render;
 * com anos de histórico (50 mil respostas) cada agregação varria tudo de
 * novo. O estado do app é imutável (updaters criam objeto novo a cada
 * resposta), então referência igual = conteúdo igual. A chave inclui o
 * conjunto de tópicos; devolve cópia rasa p/ o chamador não mutar o cache.
 */
const aggregateCache = new WeakMap<object, Map<string, Map<string, { total: number; correct: number }>>>();

export function aggregateAnswersByTopic(
  answers: Record<string, AnswerTopicRef> | AnswerTopicRef[],
  contestTopicIds: ReadonlySet<string>
): Map<string, { total: number; correct: number }> {
  const cacheable = answers !== null && typeof answers === 'object';
  const cacheKey = cacheable ? [...contestTopicIds].sort().join('\u0000') : null;
  if (cacheable && cacheKey !== null) {
    const hit = aggregateCache.get(answers as object)?.get(cacheKey);
    if (hit) return new Map([...hit].map(([id, agg]) => [id, { ...agg }]));
  }
  const map = new Map<string, { total: number; correct: number }>();
  const list = Array.isArray(answers)
    ? answers
    : Object.keys(answers ?? {}).map((key) => (answers as Record<string, AnswerTopicRef>)[key]);
  for (const ans of list) {
    if (!ans) continue;
    const topicId = answerTopicIdInContest(ans, contestTopicIds);
    if (!topicId) continue;
    const entry = map.get(topicId) ?? { total: 0, correct: 0 };
    entry.total += 1;
    if (ans.isCorrect) entry.correct += 1;
    map.set(topicId, entry);
  }
  if (cacheable && cacheKey !== null) {
    let byTopics = aggregateCache.get(answers as object);
    if (!byTopics) aggregateCache.set(answers as object, (byTopics = new Map()));
    byTopics.set(cacheKey, map);
    return new Map([...map].map(([id, agg]) => [id, { ...agg }]));
  }
  return map;
}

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
  const reviewCount =
    typeof progress?.reviewCount === 'number' && Number.isFinite(progress.reviewCount)
      ? Math.max(0, Math.floor(progress.reviewCount))
      : 0;
  const stepsDone = [theory, video, review, practice].filter(Boolean).length;

  // NaN de estado externo vazava p/ answered/correct/accuracy/score.
  const saneCount = (value: number | undefined) =>
    typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  const answered = saneCount(answers?.total);
  const correct = Math.min(answered, saneCount(answers?.correct));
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
