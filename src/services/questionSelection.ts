/**
 * Motor anti-repetição da aba Questões.
 *
 * Problema que ele resolve (medido em simulação de sessões seguidas):
 * a ordenação antiga era só relevância p/ o concurso + embaralhamento
 * com semente nova a cada montagem da aba. Questão já respondida (até
 * já acertada) voltava a aparecer no meio das não vistas — no BCB,
 * 88 repetições em 200 apresentações (10 sessões × 20); num tópico
 * pequeno do IBGE (pool de 14), 56 repetições em 70 apresentações.
 * O filtro "Pendentes" só excluía as acertadas: errada reaparecia na
 * hora, fora da fila espaçada 1/3/7/15.
 *
 * Regras do motor (transparentes, sem esconder nada do usuário):
 * 1. Não respondida sempre antes de respondida, em qualquer modo de
 *    treino. Acertada só volta quando não há mais não-vista no filtro
 *    (ou no modo explícito "Já acertadas").
 * 2. Errada só volta pela fila espaçada: vencida (1/3/7/15) vem antes
 *    da que ainda aguarda o prazo, e as duas depois das não-vistas.
 *    Revisão explícita é o Caderno de Erros / "Revisar hoje".
 * 3. Variante do mesmo modelo tem cooldown: modelo respondido hoje ou
 *    já apresentado na sessão empurra as variantes não-vistas para
 *    depois das demais não-vistas, e a ordem espaça modelos iguais
 *    (nunca vizinhos quando há alternativa).
 * 4. Embaralhamento por hash estável (semente da sessão + id): tirar
 *    uma questão da lista (responder) não reordena as restantes, então
 *    a posição na sessão não pula nem repete. Semente nova (botão
 *    Embaralhar / nova sessão) muda a ordem, mas os tiers acima
 *    continuam valendo — embaralhar nunca ressuscita respondida.
 * 5. Adaptativo sutil e declarado na UI: entre não-vistas, tópico com
 *    aproveitamento baixo aparece um pouco antes e a dificuldade se
 *    ajusta aos últimos acertos (sobe com sequência boa, desce com
 *    sequência ruim). É só ordem dentro do tier — nunca filtro.
 *
 * A identidade p/ anti-repetição é o CONTEÚDO (enunciado +
 * alternativas), não só o id: a mesma questão sob outro id/tópico
 * (cópia importada, genérica × mapeada) conta como já respondida.
 * O histórico é o mesmo mapa `answers` alimentado por treino,
 * simulado e revisão — responder em qualquer um conta nos demais.
 */
import type { Difficulty, Question } from '../types';

export type QuestionHistoryClass = 'unseen' | 'wrongDue' | 'wrongPending' | 'correct';

export interface AnswerLike {
  isCorrect: boolean;
  answeredAt?: number;
  attempts?: number;
  everCorrect?: boolean;
  topicId?: string;
  resolvedTopicId?: string;
}

export interface ReviewLike {
  nextReviewAt: number;
  masteredAt?: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Fim do dia local de `now` (vencimento da fila é por dia local). */
function endOfLocalDay(now: number): number {
  const d = new Date(now);
  d.setHours(23, 59, 59, 999);
  return d.getTime();
}

/**
 * Classe de histórico de UMA resposta. Errada sem registro de revisão
 * (histórico antigo) vence 1 dia depois do erro, igual à derivação da
 * fila espaçada. Dominada (masteredAt) com última resposta certa é
 * 'correct'; erro posterior ao domínio reabre como errada.
 */
export function classifyAnswer(
  answer: AnswerLike | undefined,
  review: ReviewLike | undefined,
  now: number
): QuestionHistoryClass {
  if (!answer) return 'unseen';
  if (answer.isCorrect) return 'correct';
  const dueAt = review?.nextReviewAt ?? (answer.answeredAt ?? 0) + DAY_MS;
  return dueAt <= endOfLocalDay(now) ? 'wrongDue' : 'wrongPending';
}

/** Próximo vencimento conhecido (p/ ordenar erradas e rotular na UI). */
export function reviewDueAt(
  answer: AnswerLike | undefined,
  review: ReviewLike | undefined
): number | null {
  if (!answer || answer.isCorrect) return null;
  return review?.nextReviewAt ?? (answer.answeredAt ?? 0) + DAY_MS;
}

export interface TopicStat {
  answered: number;
  correct: number;
}

export interface HistoryIndex {
  /** contentKey -> resposta mais recente daquele conteúdo. */
  byContent: Map<string, { answer: AnswerLike; review?: ReviewLike }>;
  topicStats: Map<string, TopicStat>;
  /** Aproveitamento das últimas 20 respostas (null se < 10). */
  recentAccuracy: number | null;
  recentCount: number;
  /** Ids respondidos mais recentemente (até 500), p/ cooldown de modelo. */
  recentIds: { id: string; answeredAt: number }[];
  totalAnswered: number;
}

/**
 * Índice do histórico em uma passada O(respostas). `resolveContentKey`
 * traduz id -> chave de conteúdo usando o índice do banco (O(1) por
 * id); id fora do banco (questão removida) entra só nas estatísticas
 * de tópico/recentes, sem chave de conteúdo. Com 50 mil respostas a
 * passada é de poucos ms — o custo antigo era varrer o banco inteiro
 * a cada resposta, não o histórico.
 */
export function buildHistoryIndex(
  answers: Record<string, AnswerLike>,
  reviewProgress: Record<string, ReviewLike> | undefined,
  resolveContentKey: (questionId: string) => string | null
): HistoryIndex {
  const byContent = new Map<string, { answer: AnswerLike; review?: ReviewLike }>();
  const topicStats = new Map<string, TopicStat>();
  const recent: { id: string; answeredAt: number; isCorrect: boolean }[] = [];
  let totalAnswered = 0;
  for (const id of Object.keys(answers)) {
    const answer = answers[id];
    if (!answer || typeof answer.isCorrect !== 'boolean') continue;
    totalAnswered++;
    const contentKey = resolveContentKey(id);
    if (contentKey) {
      const prev = byContent.get(contentKey);
      if (!prev || (answer.answeredAt ?? 0) >= (prev.answer.answeredAt ?? 0)) {
        byContent.set(contentKey, { answer, review: reviewProgress?.[id] });
      }
    }
    const topicKey = answer.resolvedTopicId ?? answer.topicId;
    if (topicKey) {
      const stat = topicStats.get(topicKey) ?? { answered: 0, correct: 0 };
      stat.answered++;
      if (answer.isCorrect) stat.correct++;
      topicStats.set(topicKey, stat);
    }
    recent.push({ id, answeredAt: answer.answeredAt ?? 0, isCorrect: answer.isCorrect });
  }
  recent.sort((a, b) => b.answeredAt - a.answeredAt);
  const last20 = recent.slice(0, 20);
  return {
    byContent,
    topicStats,
    recentAccuracy:
      last20.length >= 10
        ? last20.filter((r) => r.isCorrect).length / last20.length
        : null,
    recentCount: last20.length,
    recentIds: recent.slice(0, 500).map(({ id, answeredAt }) => ({ id, answeredAt })),
    totalAnswered,
  };
}

export interface SelectionEntry {
  question: Question;
  contentKey: string;
  modelKey: string;
  /** 0 direcionada ao concurso, 1 mesma banca, 2 demais compatíveis. */
  relevance: number;
  /** Tópico resolvido p/ o concurso (estatística adaptativa). */
  topicKey: string;
}

export interface ClassifiedEntry extends SelectionEntry {
  historyClass: QuestionHistoryClass;
  answer?: AnswerLike;
  dueAt: number | null;
}

/** Classifica cada entrada pelo id OU pelo conteúdo gêmeo respondido. */
export function classifyEntries(
  entries: SelectionEntry[],
  answers: Record<string, AnswerLike>,
  reviewProgress: Record<string, ReviewLike> | undefined,
  history: HistoryIndex,
  now: number
): ClassifiedEntry[] {
  return entries.map((entry) => {
    const own = answers[entry.question.id];
    const twin = history.byContent.get(entry.contentKey);
    // Vale a resposta mais recente entre o próprio id e o gêmeo de conteúdo.
    const useTwin =
      twin && (!own || (twin.answer.answeredAt ?? 0) > (own.answeredAt ?? 0));
    const answer = useTwin ? twin.answer : own;
    const review = useTwin ? twin.review : reviewProgress?.[entry.question.id];
    return {
      ...entry,
      historyClass: classifyAnswer(answer, review, now),
      answer,
      dueAt: reviewDueAt(answer, review),
    };
  });
}

export interface SelectionStats {
  pool: number;
  unseen: number;
  wrongDue: number;
  wrongPending: number;
  wrong: number;
  correct: number;
}

export function selectionStats(classified: ClassifiedEntry[]): SelectionStats {
  const stats: SelectionStats = {
    pool: classified.length,
    unseen: 0,
    wrongDue: 0,
    wrongPending: 0,
    wrong: 0,
    correct: 0,
  };
  for (const entry of classified) {
    if (entry.historyClass === 'unseen') stats.unseen++;
    else if (entry.historyClass === 'wrongDue') stats.wrongDue++;
    else if (entry.historyClass === 'wrongPending') stats.wrongPending++;
    else stats.correct++;
  }
  stats.wrong = stats.wrongDue + stats.wrongPending;
  return stats;
}

/** Hash estável semente+id (FNV-1a): ordem não muda ao remover itens. */
export function seededRank(seed: number, id: string): number {
  let h = (2166136261 ^ (seed >>> 0)) >>> 0;
  for (let i = 0; i < id.length; i++) {
    h ^= id.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  // Mistura final p/ ids parecidos (Q001, Q002) não saírem vizinhos.
  h ^= h >>> 15;
  h = Math.imul(h, 2246822507);
  h ^= h >>> 13;
  return h >>> 0;
}

/**
 * Bônus adaptativo quantizado (passos de 0,25): tópico fraco sobe,
 * dificuldade acompanha os últimos acertos. Quantizar mantém o
 * embaralhamento decidindo dentro de cada faixa — é empurrão, não
 * fila rígida — e limita reordenação quando o histórico muda.
 */
export function adaptiveScore(
  entry: SelectionEntry,
  history: HistoryIndex
): number {
  let score = 0;
  const stat = history.topicStats.get(entry.topicKey);
  if (stat && stat.answered >= 3) {
    const acc = stat.correct / stat.answered;
    if (acc < 0.6) score += Math.min(1, (0.6 - acc) * 2);
    else if (acc > 0.85 && stat.answered >= 5) score -= 0.3;
  }
  const recent = history.recentAccuracy;
  if (recent !== null) {
    const difficulty: Difficulty = entry.question.difficulty;
    if (recent >= 0.8) score += difficulty === 'dificil' ? 0.5 : difficulty === 'medio' ? 0.2 : 0;
    else if (recent >= 0.55) score += difficulty === 'medio' ? 0.3 : difficulty === 'dificil' ? 0.1 : 0;
    else score += difficulty === 'facil' ? 0.4 : difficulty === 'medio' ? 0.15 : 0;
  }
  return Math.round(score * 4) / 4;
}

export interface OrderOptions {
  seed: number;
  /** Ids já apresentados na sessão (snapshot do embaralhar/filtro). */
  sessionSeenIds?: ReadonlySet<string>;
  /** Modelos em cooldown (respondidos hoje / apresentados na sessão). */
  cooldownModelKeys?: ReadonlySet<string>;
  history: HistoryIndex;
}

/** Tier de treino: menor aparece antes. Respondida nunca fura não-vista. */
function trainingTier(entry: ClassifiedEntry, opts: OrderOptions): number {
  if (entry.historyClass === 'unseen') {
    if (opts.sessionSeenIds?.has(entry.question.id)) return 2;
    if (opts.cooldownModelKeys?.has(entry.modelKey)) return 1;
    return 0;
  }
  if (entry.historyClass === 'wrongDue') return 3;
  if (entry.historyClass === 'wrongPending') return 4;
  return 5;
}

/**
 * Espaça modelos iguais: nenhum modelo repete dentro das últimas
 * `window` posições enquanto houver candidato fora do conflito numa
 * janela de busca. Sem alternativa (pool de um modelo só), mantém a
 * ordem — espaçar não pode travar nem esconder questão.
 */
export function spaceModels<T extends { modelKey: string }>(
  ordered: T[],
  window = 8,
  lookahead = 64
): T[] {
  if (ordered.length <= 2) return ordered;
  // Janela adaptativa: com pool pequeno ou modelo dominante, janela
  // grande hoarda as variantes p/ o fim (e elas saem vizinhas lá).
  const counts = new Map<string, number>();
  for (const item of ordered) counts.set(item.modelKey, (counts.get(item.modelKey) ?? 0) + 1);
  const maxCount = Math.max(...counts.values());
  if (maxCount <= 1) return ordered;
  const effectiveWindow = Math.max(
    1,
    Math.min(window, Math.floor(ordered.length / maxCount) - 1)
  );
  const remaining = [...ordered];
  const out: T[] = [];
  const recentModels: string[] = [];
  while (remaining.length > 0) {
    let pick = -1;
    const limit = Math.min(remaining.length, lookahead);
    for (let i = 0; i < limit; i++) {
      if (!recentModels.includes(remaining[i].modelKey)) {
        pick = i;
        break;
      }
    }
    if (pick < 0) {
      // Sem alternativa: o modelo que apareceu há mais tempo.
      let bestDistance = -1;
      for (let i = 0; i < limit; i++) {
        const distance = recentModels.length - recentModels.lastIndexOf(remaining[i].modelKey);
        if (distance > bestDistance) {
          bestDistance = distance;
          pick = i;
        }
      }
    }
    const [chosen] = remaining.splice(pick, 1);
    out.push(chosen);
    recentModels.push(chosen.modelKey);
    if (recentModels.length > effectiveWindow) recentModels.shift();
  }
  return out;
}

/**
 * Ordem de treino (modos "Só não respondidas" e "Todas"): tier
 * anti-repetição → relevância p/ o concurso → bônus adaptativo →
 * hash da semente. Modelos espaçados dentro do bloco de não-vistas.
 */
export function orderForTraining(
  classified: ClassifiedEntry[],
  opts: OrderOptions
): ClassifiedEntry[] {
  const decorated = classified.map((entry) => ({
    entry,
    tier: trainingTier(entry, opts),
    score: entry.historyClass === 'unseen' ? adaptiveScore(entry, opts.history) : 0,
    rank: seededRank(opts.seed, entry.question.id),
  }));
  decorated.sort(
    (a, b) =>
      a.tier - b.tier ||
      a.entry.relevance - b.entry.relevance ||
      b.score - a.score ||
      a.rank - b.rank
  );
  const ordered = decorated.map((d) => d.entry);
  // Espaçamento só no bloco de não-vistas (tiers 0–2, prefixo da lista):
  // errada/acertada no fim já é revisão explícita, ordem própria.
  const unseenCount = decorated.filter((d) => d.tier <= 2).length;
  if (unseenCount > 2) {
    const head = spaceModels(ordered.slice(0, unseenCount));
    return [...head, ...ordered.slice(unseenCount)];
  }
  return ordered;
}

/** Caderno de erros: vencida primeiro (mais atrasada antes), depois aguardando. */
export function orderForWrongReview(
  classified: ClassifiedEntry[],
  seed: number
): ClassifiedEntry[] {
  return [...classified].sort((a, b) => {
    const dueA = a.historyClass === 'wrongDue' ? 0 : 1;
    const dueB = b.historyClass === 'wrongDue' ? 0 : 1;
    return (
      dueA - dueB ||
      (a.dueAt ?? 0) - (b.dueAt ?? 0) ||
      a.relevance - b.relevance ||
      seededRank(seed, a.question.id) - seededRank(seed, b.question.id)
    );
  });
}

/** Refazer acertadas: a mais antiga primeiro (é a que mais esfriou). */
export function orderForCorrectRedo(
  classified: ClassifiedEntry[],
  seed: number
): ClassifiedEntry[] {
  return [...classified].sort(
    (a, b) =>
      (a.answer?.answeredAt ?? 0) - (b.answer?.answeredAt ?? 0) ||
      seededRank(seed, a.question.id) - seededRank(seed, b.question.id)
  );
}

/**
 * Rótulo honesto de fonte p/ o cartão da questão. A regra é o campo
 * `source`, nunca o `examInfo`: no banco atual, 653 questões autorais
 * do IBGE têm examInfo (é a etiqueta de concurso, não prova) e 1.104
 * de prova real não têm — rotular por examInfo mentiria nos dois
 * sentidos. Autoral em padrão de banca se declara autoral.
 */
export function questionSourceLabel(question: Question): string {
  const banca = question.banca?.trim();
  switch (question.source) {
    case 'prova_real': {
      const exam = question.examInfo;
      const detail = exam ? ` · ${exam.orgao} ${exam.ano}` : '';
      return `Prova real${banca ? ` · ${banca}` : ''}${detail}`;
    }
    case 'gerada':
      return `Gerada (motor)${banca ? ` · ${banca}` : ''}`;
    case 'propria':
      return 'Minha questão';
    case 'importada':
      return `Importada${banca ? ` · ${banca}` : ''}`;
    case 'curada':
    default:
      return banca && /autoral|estilo|treino|padr[aã]o/i.test(banca)
        ? `Autoral · ${banca}`
        : `Curada${banca ? ` · ${banca}` : ''}`;
  }
}
