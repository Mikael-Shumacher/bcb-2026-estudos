/**
 * Predicados puros de qualidade do banco de questões (rodada qualidade).
 *
 * Usados por scripts/verificar-questoes.ts (travas + relatório de saúde)
 * e por scripts/testes.ts (cada classe de bug com questão sintética).
 * Fica em scripts/ de propósito: nada daqui entra no bundle do site.
 *
 * Calibração (medida no banco de 2027-01-02, união dos bancos visíveis
 * + cadernos inéditos, 4.958 ids): classes com 0 violações viram ERRO no
 * verificar; classes com violação pré-existente em dado de outra frente
 * viram AVISO quantificado (contagem + ids de amostra) até a correção —
 * nunca afrouxar o limiar em silêncio para o aviso sumir. Ao zerar uma
 * categoria de aviso, promover para erro no verificar.
 */
import type { Question } from '../src/types';

export const LETTERS = 'ABCDE';

/** Dobra acento/caixa/pontuação p/ comparar conteúdo (não p/ alternativas:
 * em questão de crase/ortografia o acento É a distinção testada). */
export function foldQuality(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

/**
 * Chave conservadora de alternativa: caixa, espaços, pontuação final e
 * formatação numérica (1.000 = 1000; 0,50 = 0.5; R$ 10 = 10) não criam
 * alternativa nova. Acento, crase e aspas internas são PRESERVADOS —
 * dobrá-los reprovaria 94 questões legítimas de ortografia/crase/
 * pontuação medidas no banco atual.
 */
export function equivalentOptionKey(option: string): string {
  return option
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.:;]+$/, '')
    .replace(/r\$\s*/g, '')
    .replace(/\b(\d{1,3}(?:\.\d{3})+)(,\d+)?\b/g, (_m, int: string, dec?: string) =>
      int.replace(/\./g, '') + (dec ?? '')
    )
    .replace(/(\d+),(\d+)\b/g, '$1.$2')
    .replace(/(\d+)\.0+\b/g, '$1');
}

export function hasEquivalentOptions(question: Question): boolean {
  const keys = question.options.map(equivalentOptionKey);
  return new Set(keys).size !== keys.length;
}

const GABARITO_ASSERTION =
  /\b(?:gabarito(?:\s+oficial)?|resposta\s+correta|alternativa\s+correta)\s+(?:é|foi|seria|:)\s*(?:a\s+)?(?:letra\s+|alternativa\s+)?\(?([A-E])\)?\b/gi;
const EXPLANATION_STARTS_WITH_LETTER = /^\s*\(?([A-E])[).]\s/;

/**
 * Explicação afirmando gabarito de outra letra: asserção explícita
 * ("o gabarito oficial foi a letra E" com correctIndex=C) ou o padrão
 * dos livros em PDF de abrir a explicação com a letra ("D. A
 * alternativa errada é...") divergindo do correctIndex. Discutir as
 * demais alternativas ("na letra A, ocorre...") é legítimo e não entra.
 * Retorna a letra afirmada, ou null se consistente/sem afirmação.
 */
export function explanationLetterDivergence(question: Question): string | null {
  const correct = LETTERS[question.correctIndex];
  if (!correct) return null;
  for (const match of question.explanation.matchAll(GABARITO_ASSERTION)) {
    // Letra de gabarito vem maiúscula; minúscula é artigo ("a alternativa
    // correta é a única que...") — falso positivo clássico.
    if (match[1] !== match[1].toUpperCase()) continue;
    if (match[1].toUpperCase() !== correct) return match[1].toUpperCase();
  }
  const start = EXPLANATION_STARTS_WITH_LETTER.exec(question.explanation);
  if (start && start[1].toUpperCase() !== correct) return start[1].toUpperCase();
  return null;
}

/**
 * Enunciado que provavelmente perdeu o texto-base na extração: refere
 * "texto/trecho/fragmento acima|anterior" logo no início sem citação
 * nem imagem antes, ou começa com pontuação de continuação (fatia da
 * questão anterior vazada). Referência depois do texto citado é normal.
 */
export function missingBaseTextSuspect(question: Question): boolean {
  // Prefixo de citação da extração ("– Técnico Judiciário – 2011) ...")
  // é resíduo de formatação, não texto-base ausente: sai antes da checagem.
  const statement = question.statement
    .trim()
    .replace(/^–\s*[^)]{0,70}\)\s*/, '');
  if (/^[—,;:]/.test(statement)) return true;
  if (question.images && question.images.length > 0) return false;
  if (statement.length >= 400) return false;
  const head = statement.slice(0, 90);
  return (
    /\b(texto|trecho|fragmento|quadro|tabela|gráfico|figura|imagem|charge)\s+(acima|anterior|ao lado)\b/i.test(
      head
    ) && !/[“"]/.test(head)
  );
}

/** Resíduo de citação da prova no início do enunciado (extração de PDF). */
export function hasCitationPrefixResidue(question: Question): boolean {
  return /^–\s*[^)]{0,70}\)\s/.test(question.statement.trim());
}

/** Explicação-template dos livros em PDF: só repete o gabarito da fonte. */
export function isTemplateExplanation(question: Question): boolean {
  return /^gabarito oficial da fonte\b/i.test(question.explanation.trim());
}

const VALID_SOURCES = new Set(['curada', 'gerada', 'importada', 'propria', 'prova_real']);
const VALID_DIFFICULTIES = new Set(['facil', 'medio', 'dificil']);
/** Aliases históricos aceitos em examInfo.contestId (questionEngine). */
export const HISTORICAL_CONTEST_ALIASES = new Set([
  'ibge-historico-2021',
  'historico-ma-estadual',
  'historico-ma-tribunais',
]);

/** Fonte/dificuldade/banca/examInfo fora do vocabulário conhecido. */
export function vocabularyIssues(
  question: Question,
  validContestIds: ReadonlySet<string>
): string[] {
  const issues: string[] = [];
  if (!VALID_SOURCES.has(question.source)) issues.push(`source fora do vocabulário: ${question.source}`);
  if (!VALID_DIFFICULTIES.has(question.difficulty)) {
    issues.push(`difficulty fora do vocabulário: ${question.difficulty}`);
  }
  if (!question.banca?.trim() || question.banca.trim().length < 2) {
    issues.push('banca vazia/curta demais');
  } else if (/^(banca|desconhecid|n\/a|teste|xxx|placeholder)/i.test(question.banca.trim())) {
    issues.push(`banca placeholder: ${question.banca}`);
  }
  const exam = question.examInfo;
  if (exam) {
    if (!Number.isInteger(exam.ano) || exam.ano < 1990 || exam.ano > 2027) {
      issues.push(`examInfo.ano fora do intervalo: ${exam.ano}`);
    }
    if (!exam.orgao?.trim()) issues.push('examInfo.orgao vazio');
    if (!exam.cargo?.trim()) issues.push('examInfo.cargo vazio');
    if (
      exam.contestId &&
      !validContestIds.has(exam.contestId) &&
      !HISTORICAL_CONTEST_ALIASES.has(exam.contestId)
    ) {
      issues.push(`examInfo.contestId desconhecido: ${exam.contestId}`);
    }
  }
  return issues;
}

/** Lote = prefixo do id sem o bloco numérico final (BCB-TR2-gp-4-2 → BCB-TR2-gp). */
export function loteKey(questionId: string): string {
  return questionId.replace(/[-_]\d+.*$/, '').replace(/[-_][A-Z]?\d.*$/, '');
}

export const LOTE_BIAS_MIN_N = 40;
export const LOTE_BIAS_MAX_SHARE = 0.5;
export const LOTE_BIAS_MIN_SHARE = 0.05;

export interface LoteBias {
  lote: string;
  n: number;
  shares: number[];
}

/**
 * Viés extremo de gabarito por lote (só 5 alternativas; Certo/Errado é
 * 50/50 por desenho): lote com >= 40 questões e alguma letra acima de
 * 50% ou abaixo de 5% — padrão de seed autoral com a correta sempre na
 * mesma posição, que só o embaralhamento da interface disfarça.
 */
export function loteBiases(questions: Question[]): LoteBias[] {
  const lotes = new Map<string, number[]>();
  for (const q of questions) {
    if (q.options.length !== 5 || q.correctIndex < 0 || q.correctIndex > 4) continue;
    const counts = lotes.get(loteKey(q.id)) ?? [0, 0, 0, 0, 0];
    counts[q.correctIndex] += 1;
    lotes.set(loteKey(q.id), counts);
  }
  const biased: LoteBias[] = [];
  for (const [lote, counts] of lotes) {
    const n = counts.reduce((sum, c) => sum + c, 0);
    if (n < LOTE_BIAS_MIN_N) continue;
    const shares = counts.map((c) => c / n);
    if (Math.max(...shares) > LOTE_BIAS_MAX_SHARE || Math.min(...shares) < LOTE_BIAS_MIN_SHARE) {
      biased.push({ lote, n, shares });
    }
  }
  return biased.sort((a, b) => b.n - a.n);
}

export const SIMILARITY_WARN_THRESHOLD = 0.95;

/**
 * Pares quase idênticos (Jaccard de tokens do enunciado, números
 * mascarados) dentro da mesma disciplina+tópico, só questões estáticas
 * (variante paramétrica gerada é treino legítimo, com teto próprio).
 * Comparação por balde de tópico: custo desprezível no banco atual.
 */
export function similarPairs(
  questions: Question[],
  threshold = SIMILARITY_WARN_THRESHOLD
): { count: number; samples: string[] } {
  const buckets = new Map<string, Question[]>();
  for (const q of questions) {
    if (q.source === 'gerada') continue;
    const key = `${q.subjectId}|${q.topicId}`;
    const bucket = buckets.get(key) ?? [];
    bucket.push(q);
    buckets.set(key, bucket);
  }
  let count = 0;
  const samples: string[] = [];
  for (const bucket of buckets.values()) {
    const tokenSets = bucket.map(
      (q) => new Set(foldQuality(q.statement).replace(/\d+/g, '#').split(' ').filter(Boolean))
    );
    for (let i = 0; i < bucket.length; i++) {
      for (let j = i + 1; j < bucket.length; j++) {
        const a = tokenSets[i];
        const b = tokenSets[j];
        if (Math.min(a.size, b.size) / Math.max(a.size, b.size) < threshold) continue;
        let inter = 0;
        for (const token of a) if (b.has(token)) inter += 1;
        const jaccard = inter / (a.size + b.size - inter || 1);
        if (jaccard >= threshold) {
          count += 1;
          if (samples.length < 12) {
            samples.push(`${bucket[i].id} ~ ${bucket[j].id} (${jaccard.toFixed(2)})`);
          }
        }
      }
    }
  }
  return { count, samples };
}
