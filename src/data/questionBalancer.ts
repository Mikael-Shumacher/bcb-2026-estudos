import { Question } from '../types';

function stripCitationGiveaway(opt: string): string {
  // Remove trailing or inline legal citation parentheses like "(art. 37, CF)" or "(Lei 8.112/90)"
  return opt
    .replace(/\s*\((?:arts?\.?|Lei|CF|CP|CPC|CTB|Decreto|Súmula|LC|Resolução)[^)]{2,45}\)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+\./g, '.')
    .trim();
}

/**
 * Normaliza citações nas alternativas curadas e geradas sem alterar o sentido.
 * Questões de provas reais (prova_real), importadas e próprias permanecem literais.
 */
export function balanceQuestionOptions(q: Question): Question {
  if (q.source === 'prova_real' || q.source === 'importada' || q.source === 'propria') {
    return q;
  }
  if (!q.options || q.options.length < 3) return q;

  const opts = [...q.options];
  const cIdx = q.correctIndex;
  if (cIdx < 0 || cIdx >= opts.length) return q;

  // 1. Remove citation giveaways if distractors don't carry citations
  const distractorCitations = opts.filter((o, i) => i !== cIdx && /\((?:arts?\.?|Lei|CF|CP|CPC|CTB|Súmula)/i.test(o)).length;
  if (distractorCitations < 2) {
    opts[cIdx] = stripCitationGiveaway(opts[cIdx]);
  }

  return { ...q, options: opts };
}
