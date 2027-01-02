import type { Difficulty, Question, SubjectId } from '../types';

/**
 * Builder do quarto lote autoral IBGE Recenseador (ibge-ces4-*).
 * Diferente dos lotes hard/ces/ces2/ces3 (todos 'dificil'), este lote
 * tem dificuldade mista de prova real — a auditoria de 2027-01-01
 * mostrou MAT/CT com 10–13 difíceis em 14–17 questões por tópico e
 * quase nenhuma fácil/média, enquanto LP tinha o inverso. Cada seed
 * declara a própria dificuldade.
 *
 * Rotulagem honesta: são questões AUTORAIS no padrão da banca
 * (contextualização → comando → 5 alternativas paralelas), não
 * questões de prova real; por isso source = 'curada' (nunca
 * 'prova_real') e a banca exibida diz "Autoral • padrão Cesgranrio".
 * examInfo.contestId isola o lote no IBGE.
 */

export type IbgeCes4Seed = {
  topicId: string;
  topicTitle: string;
  difficulty: Difficulty;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

export function buildIbgeCes4Questions(
  seeds: IbgeCes4Seed[],
  options: { idPrefix: string; subjectId: SubjectId; correctOffset?: number }
): Question[] {
  const counters = new Map<string, number>();
  return seeds.map((seed, index) => {
    const next = (counters.get(seed.topicId) ?? 0) + 1;
    counters.set(seed.topicId, next);
    const topicNumber = seed.topicId.slice(-2);
    const correctPosition = (index + (options.correctOffset ?? 0)) % 5;
    const opts = [...seed.distractors];
    opts.splice(correctPosition, 0, seed.correct);
    return {
      id: `${options.idPrefix}${topicNumber}-${String(next).padStart(2, '0')}`,
      subjectId: options.subjectId,
      topicId: seed.topicId,
      topicTitle: seed.topicTitle,
      difficulty: seed.difficulty,
      source: 'curada',
      banca: 'Autoral • padrão Cesgranrio — IBGE Recenseador (não é prova real)',
      statement: seed.statement,
      options: opts,
      correctIndex: correctPosition,
      explanation: seed.explanation,
      examInfo: {
        banca: 'Cesgranrio (padrão autoral)',
        orgao: 'IBGE',
        ano: 2027,
        cargo: 'Recenseador',
        contestId: 'ibge-apm-2026',
      },
    };
  });
}
