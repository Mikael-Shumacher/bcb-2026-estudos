import { Question } from '../types';

const BALANCING_CLAUSES = [
  ', conforme previsão expressa no regulamento aplicável.',
  ', independentemente de autorização específica da chefia.',
  ', observando-se os requisitos formais do procedimento padrão.',
  ', mediante registro prévio em sistema de controle interno.',
  ', desde que respeitados os limites definidos na norma vigente.',
  ', segundo critério objetivo adotado pela banca examinadora.',
];

function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function stripCitationGiveaway(opt: string): string {
  // Remove trailing or inline legal citation parentheses like "(art. 37, CF)" or "(Lei 8.112/90)"
  return opt
    .replace(/\s*\((?:arts?\.?|Lei|CF|CP|CPC|CTB|Decreto|Súmula|LC|Resolução)[^)]{2,45}\)/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+\./g, '.')
    .trim();
}

function trimSecondaryClause(opt: string, targetMax: number): string {
  if (opt.length <= targetMax) return opt;
  const separators = ['; ', ' — ', ', pois ', ', já que ', ', visto que '];
  for (const sep of separators) {
    const idx = opt.indexOf(sep);
    if (idx >= 24) {
      let head = opt.slice(0, idx).trim();
      if (!/[.!?]$/.test(head)) head += '.';
      if (head.length <= targetMax + 6) return head;
    }
  }
  return opt;
}

/**
 * Equilibra o tamanho e o padrão de citação das alternativas em questões
 * curadas e geradas para impedir que o candidato acerte pelo tamanho da resposta.
 * Questões de provas reais (prova_real) e importadas permanecem literais.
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

  // 2. Check lengths after citation cleanup
  const distLens = opts.filter((_, i) => i !== cIdx).map((o) => o.length);
  const maxDist = Math.max(...distLens);
  const avgDist = distLens.reduce((a, b) => a + b, 0) / distLens.length;

  // Only intervene if correct option is noticeably longer than distractors
  if (opts[cIdx].length > maxDist + 4) {
    opts[cIdx] = trimSecondaryClause(opts[cIdx], Math.round(maxDist + 2));
  }

  // 3. If correct option is still noticeably longer than average/max distractor,
  //    balance at least 2 distractors with realistic formal clauses so correct isn't the outlier
  const newMaxDist = Math.max(...opts.filter((_, i) => i !== cIdx).map((o) => o.length));
  if (opts[cIdx].length > newMaxDist + 4 || opts[cIdx].length > avgDist + 16) {
    const seed = hashStr(q.id);
    const targetLen = opts[cIdx].length + 4;
    let enriched = 0;
    for (let offset = 0; offset < opts.length && enriched < 2; offset++) {
      const i = (seed + offset) % opts.length;
      if (i === cIdx) continue;
      const cur = opts[i];
      // Don't append clauses to very short numeric/single-word answers (e.g. "15 dias", "R$ 1.200,00")
      if (cur.length < 22 || /^[R$0-9.,%\s-]+$/.test(cur)) continue;
      if (cur.length < targetLen - 6) {
        const clause = BALANCING_CLAUSES[(seed + i) % BALANCING_CLAUSES.length];
        const base = cur.replace(/[.!?]+$/, '');
        opts[i] = base + clause;
        enriched++;
      }
    }
  }

  return { ...q, options: opts };
}
