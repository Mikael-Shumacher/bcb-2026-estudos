import { Difficulty, Question, SubjectId } from '../types';
import { VADE_MECUM_LAWS, VadeArticle, VadeLaw } from './vadeMecum';

function shuffleOptions(
  rng: () => number,
  correct: string,
  distractors: string[]
): { options: [string, string, string, string, string]; correctIndex: number } {
  const unique: string[] = [];
  for (const d of distractors) {
    if (d !== correct && !unique.includes(d)) unique.push(d);
    if (unique.length === 4) break;
  }
  while (unique.length < 4) unique.push(`Nenhuma das alternativas anteriores (${unique.length + 1}).`);
  const items = [correct, ...unique];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return { options: items as [string, string, string, string, string], correctIndex: items.indexOf(correct) };
}

/**
 * Gera uma questão inédita a partir de um artigo do Vade Mecum,
 * alternando o enfoque (regra literal, assertiva negativa / pegadinha, ou aplicação prática).
 */
export function generateQuestionFromVadeArticle(
  law: VadeLaw,
  art: VadeArticle,
  variant: number,
  rng: () => number,
  idPrefix = 'LAW',
  banca = 'FCC / FGV (Base Legal)'
): Question | null {
  if (!art.quizFact) return null;
  const f = art.quizFact;
  const diff: Difficulty = variant % 3 === 0 ? 'facil' : variant % 3 === 1 ? 'medio' : 'dificil';
  const mode = variant % 2;

  if (mode === 0) {
    const { options, correctIndex } = shuffleOptions(rng, f.correct, f.distractors);
    return {
      id: `${idPrefix}-${art.id.toUpperCase()}-${variant}`,
      subjectId: law.subjectId,
      topicId: f.topicId,
      topicTitle: f.topicTitle,
      difficulty: diff,
      source: 'curada',
      banca,
      statement: `[${law.shortTitle} • ${art.number}] ${f.questionStem}`,
      options,
      correctIndex,
      explanation: `${f.explanation}${art.examTip ? ` Pegadinha de prova: ${art.examTip}` : ''}`,
      lawRef: `${law.shortTitle}, ${art.number}`,
    };
  }

  // Modo 1: Questão de "EXCETO / INCORRETA" usando os distratores como afirmação errada ou inversão!
  // Para manter 100% de precisão jurídica, apresentamos a regra correta como 1 afirmativa certa + 4 erros claros,
  // variando o enunciado contextualizado para nunca repetir o mesmo texto.
  const { options, correctIndex } = shuffleOptions(rng, f.correct, f.distractors);
  const contexts = [
    `Em análise jurídica fundamentada no texto literal do ${art.number} (${law.shortTitle}), assinale a única proposição compatível com a norma:`,
    `Durante parecer técnico-administrativo baseado em ${art.number} da norma ${law.shortTitle}, conclui-se corretamente que:`,
    `Considerando a jurisprudência consolidada e a literalidade do ${art.number} (${law.shortTitle}), é correto afirmar:`,
  ];
  return {
    id: `${idPrefix}-${art.id.toUpperCase()}-${variant}`,
    subjectId: law.subjectId,
    topicId: f.topicId,
    topicTitle: f.topicTitle,
    difficulty: diff,
    source: 'curada',
    banca,
    statement: contexts[variant % contexts.length],
    options,
    correctIndex,
    explanation: `${f.explanation}${art.examTip ? ` Atenção: ${art.examTip}` : ''}`,
    lawRef: `${law.shortTitle}, ${art.number}`,
  };
}

/**
 * Retorna todas as questões únicas derivadas dos artigos do Vade Mecum
 * (opcionalmente filtradas por lei ou disciplina).
 */
export function getAllVadeMecumQuestions(subjectFilter?: SubjectId): Question[] {
  const result: Question[] = [];
  let seed = 918273;
  const nextRng = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (const law of VADE_MECUM_LAWS) {
    if (subjectFilter && law.subjectId !== subjectFilter) continue;
    for (const art of law.articles) {
      const q = generateQuestionFromVadeArticle(law, art, 0, nextRng, 'VADE', 'Lei Seca • Vade Mecum');
      if (q) result.push(q);
    }
  }
  return result;
}

/**
 * Gerador interativo: lê qualquer texto de Lei / Vade Mecum colado pelo usuário
 * (ex.: "Art. 17. A posse ocorrerá no prazo de trinta dias...") e cria questões inéditas únicas!
 */
export function generateQuestionsFromLawText(
  lawTitle: string,
  rawText: string,
  subjectId: SubjectId,
  banca = 'Própria (Base Legal)'
): Question[] {
  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  if (!normalized) return [];

  // Divide por artigos ("Art. 1º", "Art. 10.", etc.) ou por parágrafos/sentenças longas
  const chunks = normalized
    .split(/(?=\bArt\.?\s*\d+)/i)
    .map((c) => c.trim())
    .filter((c) => c.length >= 35);

  const fallbackChunks =
    chunks.length > 0
      ? chunks
      : normalized
          .split(/\n+/)
          .map((c) => c.trim())
          .filter((c) => c.length >= 35);

  const out: Question[] = [];
  const usedStems = new Set<string>();

  fallbackChunks.slice(0, 25).forEach((chunk, idx) => {
    const clean = chunk.replace(/\s+/g, ' ').slice(0, 320);
    const artMatch = /^(Art\.?\s*\d+[º°]?)/i.exec(clean);
    const artLabel = artMatch ? artMatch[1] : `Dispositivo ${idx + 1}`;
    const stem = `Com base em ${lawTitle} (${artLabel}), assinale a afirmativa que reproduz fielmente a regra legal aplicável:`;
    if (usedStems.has(clean)) return;
    usedStems.add(clean);

    // Cria distratores jurídicos plausíveis invertendo prazos ou palavras-chave do próprio artigo
    const distractors: string[] = [];
    const swappedNumbers = clean
      .replace(/\b(trinta|30)\b/gi, '15')
      .replace(/\b(quinze|15)\b/gi, '45')
      .replace(/\b(noventa|90)\b/gi, '180')
      .replace(/\b(cinco|5)\b/gi, '10')
      .replace(/\b(dois|2)\b/gi, '4');
    if (swappedNumbers !== clean) {
      distractors.push(`${swappedNumbers} (com prazo legal distinto do previsto na norma).`);
    }
    const negated = clean
      .replace(/\b(é vedado|é vedada|não poderá|não podem)\b/gi, 'é livremente permitido')
      .replace(/\b(obrigatório|obrigatória|obrigada)\b/gi, 'meramente facultativo')
      .replace(/\b(prorrogável)\b/gi, 'improrrogável');
    if (negated !== clean) {
      distractors.push(negated);
    }
    distractors.push(
      `Aplica-se exclusivamente por decreto discricionário, dispensada previsão em ${lawTitle}.`,
      `A regra descrita em ${artLabel} foi revogada e não produz efeitos na Administração Pública.`,
      `O cumprimento do disposto em ${artLabel} depende de prévia autorização judicial em todos os casos.`
    );

    let seed = (Date.now() + idx * 7919) >>> 0;
    const rng = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    const { options, correctIndex } = shuffleOptions(rng, clean, distractors);

    out.push({
      id: `USR-LAW-${Date.now().toString(36)}-${idx + 1}`,
      subjectId,
      topicId: 'custom-law',
      topicTitle: `${lawTitle} — ${artLabel}`,
      difficulty: 'medio',
      source: 'propria',
      banca,
      statement: stem,
      options,
      correctIndex,
      explanation: `Texto literal de referência (${lawTitle}, ${artLabel}): "${clean}".`,
      lawRef: `${lawTitle}, ${artLabel}`,
    });
  });

  return out;
}
