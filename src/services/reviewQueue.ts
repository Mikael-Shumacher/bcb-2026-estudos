/**
 * Fila unificada "Revisar hoje": questões erradas + flashcards vencidos
 * numa sessão só, um item por vez.
 *
 * Regras das questões (escada fixa, não SM-2):
 * - Errou (treino, simulado ou revisão) → entra/volta ao estágio 0,
 *   vencendo em 1 dia. Nunca vence no mesmo dia do erro: revisar na
 *   hora é decorar a resposta que acabou de ver, não retenção.
 * - Acertou na revisão com o item vencido → sobe um degrau:
 *   1 → 3 → 7 → 15 dias. Acertar no degrau de 15 dias domina a
 *   questão e ela sai da fila (masteredAt fica como tombstone).
 * - Errou na revisão → reseta para 1 dia (lapses + 1), igual ao
 *   'again' do SM-2 dos flashcards.
 * - Acertou antes de vencer (ex.: reencontrou no treino) → não avança
 *   nem sai da fila: avanço só com espaçamento cumprido. Isso também
 *   é o anti-farm de estágio — revisar a mesma questão várias vezes
 *   no mesmo dia não sobe degrau nem rende XP novo (o XP é derivado
 *   por registro único no xpEngine; attempts maior não paga mais).
 *
 * Por que escada fixa e não SM-2 para questões: questão tem resultado
 * binário (acertou/errou), sem o auto-relato de dificuldade que alimenta
 * o easeFactor; e o horizonte é curto e conhecido (provas em semanas/
 * poucos meses), então 1-3-7-15 garante 4 recuperações espaçadas e uma
 * saída clara ("dominada") antes da prova. Flashcards continuam no
 * SM-2 (spacedRepetition.ts), que já personaliza pelo rating.
 *
 * Estado/migração: o progresso mora em state.questionReview (opcional).
 * Estado antigo sem o campo é derivado das respostas: toda questão com
 * última resposta errada entra no estágio 0 vencendo answeredAt + 1 dia
 * (normalizeQuestionReview materializa isso na normalização do
 * storage). Nada é apagado: o caderno de erros continua sendo o filtro
 * !isCorrect das respostas; a fila só agenda quando rever cada erro.
 * Um erro novo posterior ao registro (ex.: dominou, meses depois errou
 * no treino num aparelho em versão antiga) reabre a entrada — ver
 * effectiveQuestionReview.
 *
 * Flashcards na fila: só os já iniciados e vencidos
 * (flashcardProgress com nextReviewAt até hoje). Cartão nunca visto
 * NÃO entra — são 116 cartões iniciais e a fila nasceria inundada;
 * cartão novo continua sendo descoberto na aba Flashcards. Cartão
 * personalizado excluído sai do catálogo e, portanto, da fila (o
 * tombstone de customFlashcards já resolve a presença no sync).
 *
 * Vencimento é por DIA local: item que vence hoje está disponível o
 * dia todo; atrasado é o que venceu em dia anterior.
 */
import type {
  AnswerRecord,
  Flashcard,
  Question,
  QuestionReviewProgress,
  SubjectId,
  UserStudyState,
} from '../types';
import { INITIAL_FLASHCARDS } from '../data/reviewContent';
import { isQuestionQuarantined } from '../data/questionQuarantine';
import { buildFlashcardProgress, type Sm2Rating } from './spacedRepetition';
import { DAY_MS } from './shared';

/** Degraus da escada das questões, em dias. */
export const QUESTION_REVIEW_INTERVALS_DAYS = [1, 3, 7, 15] as const;

/** Teto de itens por sessão focada (o restante continua na fila). */
export const REVIEW_SESSION_LIMIT = 30;

export type ReviewItemKind = 'question' | 'flashcard';

export interface ReviewQueueItem {
  kind: ReviewItemKind;
  /** questionId ou cardId, conforme o kind. */
  id: string;
  subjectId?: SubjectId;
  /** Só questão: tópico resolvido p/ o concurso (ou o original). */
  topicId?: string;
  errorReason?: AnswerRecord['errorReason'];
  /** Questão: degrau 0..3 da escada. Flashcard: nível SM-2 0..4. */
  stage: number;
  /** Intervalo vigente em dias (flashcard pode ser 0 = reaprender já). */
  intervalDays?: number;
  dueAt: number;
  /** 0 = vence hoje; > 0 = dias de atraso. */
  overdueDays: number;
  dueToday: boolean;
  lapses: number;
  reviewsCount: number;
  lastReviewedAt?: number;
}

export interface DueReviews {
  /** Itens vencidos (respeita options.limit), mais atrasados primeiro. */
  items: ReviewQueueItem[];
  /** Total vencido, sem o corte do limit. */
  total: number;
  questionCount: number;
  flashcardCount: number;
  /** Vencidos em dia anterior a hoje. */
  overdueCount: number;
  /** Vencidos hoje. */
  dueTodayCount: number;
  /** Itens ativos que ainda vão vencer (questões + flashcards). */
  upcomingCount: number;
  /** Próximo vencimento futuro, ou null se não há nada agendado. */
  nextDueAt: number | null;
  /** Questões já dominadas e fora da fila. */
  masteredQuestionCount: number;
  /** Questões quarentenadas com registro ativo, fora da fila (o
   * histórico fica; a questão quebrada não volta p/ revisão). */
  quarantinedCount: number;
}

export interface ReviewQueueOptions {
  /** Restringe às matérias do concurso ativo. Sem filtro: todas. */
  subjectIds?: readonly SubjectId[] | ReadonlySet<SubjectId>;
  /** Corta items (contagens continuam refletindo o total). */
  limit?: number;
}

export type ReviewResultInput =
  | {
      kind: 'question';
      /** Questão como apresentada (alternativas já embaralhadas, se for o caso). */
      question: Question;
      selectedIndex: number;
      timeSpentSec?: number;
      /** Tópico resolvido p/ o concurso ativo, se o chamador souber. */
      resolvedTopicId?: string;
    }
  | { kind: 'flashcard'; cardId: string; rating: Sm2Rating };

// ---------------------------------------------------------------------------
// Dias locais
// ---------------------------------------------------------------------------

function localDayStart(timestamp: number): number {
  const d = new Date(timestamp);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

/** Dias locais inteiros de `from` até `to` (positivo se `to` é depois). */
export function localDayDiff(to: number, from: number): number {
  return Math.round((localDayStart(to) - localDayStart(from)) / DAY_MS);
}

/**
 * Soma dias de CALENDÁRIO local (mesma hora), não múltiplos de 24h:
 * com DAY_MS fixo, errar às 23h30 na véspera do horário de verão
 * vencia 2 dias depois (pulava o dia do vencimento) e errar às 00h30
 * no dia do fim do horário de verão vencia no MESMO dia à noite —
 * violando o "nunca vence no mesmo dia do erro". O vencimento é por
 * dia local, então a soma também tem de ser.
 */
function addLocalDays(timestamp: number, days: number): number {
  const d = new Date(timestamp);
  d.setDate(d.getDate() + days);
  return d.getTime();
}

function todayISO(now: number): string {
  const d = new Date(now);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

// ---------------------------------------------------------------------------
// Registro da questão: sanitização, derivação/migração e merge
// ---------------------------------------------------------------------------

function finiteOr(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function sanitizeRecord(questionId: string, raw: unknown): QuestionReviewProgress | null {
  if (!raw || typeof raw !== 'object') return null;
  const rec = raw as Partial<QuestionReviewProgress>;
  const updatedAt = finiteOr(rec.updatedAt, 0);
  // Vencimento absurdo (corrompido/relógio maluco) some da fila por anos:
  // o maior degrau é 15 dias a partir da transição (updatedAt), então
  // limita a updatedAt + 16 dias (folga p/ fuso/horário de verão).
  const maxNextReviewAt =
    updatedAt + (QUESTION_REVIEW_INTERVALS_DAYS[QUESTION_REVIEW_INTERVALS_DAYS.length - 1] + 1) * DAY_MS;
  const nextReviewAt = Math.min(finiteOr(rec.nextReviewAt, 0), maxNextReviewAt);
  if (nextReviewAt <= 0 || updatedAt <= 0) return null;
  const masteredAt = finiteOr(rec.masteredAt, 0);
  // Já saneado (caso comum): reusar sem spread — a fila/normalização
  // saneia dezenas de milhares de registros a cada abertura.
  if (
    rec.questionId === questionId &&
    typeof rec.stage === 'number' &&
    Number.isInteger(rec.stage) &&
    rec.stage >= 0 &&
    rec.stage < QUESTION_REVIEW_INTERVALS_DAYS.length &&
    rec.nextReviewAt === nextReviewAt &&
    typeof rec.lastReviewedAt === 'number' &&
    Number.isFinite(rec.lastReviewedAt) &&
    rec.lastReviewedAt >= 0 &&
    typeof rec.reviewsCount === 'number' &&
    Number.isInteger(rec.reviewsCount) &&
    rec.reviewsCount >= 0 &&
    typeof rec.lapses === 'number' &&
    Number.isInteger(rec.lapses) &&
    rec.lapses >= 0 &&
    (rec.masteredAt === undefined || masteredAt > 0)
  ) {
    return rec as QuestionReviewProgress;
  }
  // Campos desconhecidos (versão mais nova do app) atravessam a
  // sanitização: aparelho em versão antiga não apaga o que não conhece
  // ao sincronizar de volta. Os conhecidos são sobrescritos saneados.
  const out: QuestionReviewProgress = {
    ...(raw as Record<string, unknown>),
    questionId,
    stage: Math.min(
      QUESTION_REVIEW_INTERVALS_DAYS.length - 1,
      Math.max(0, Math.floor(finiteOr(rec.stage, 0)))
    ),
    nextReviewAt,
    lastReviewedAt: Math.max(0, finiteOr(rec.lastReviewedAt, 0)),
    reviewsCount: Math.max(0, Math.floor(finiteOr(rec.reviewsCount, 0))),
    lapses: Math.max(0, Math.floor(finiteOr(rec.lapses, 0))),
    updatedAt,
  } as QuestionReviewProgress;
  if (masteredAt > 0) out.masteredAt = masteredAt;
  else delete out.masteredAt;
  return out;
}

/**
 * Registro efetivo de uma questão, reconciliando o salvo com a última
 * resposta. Um erro posterior ao registro (answeredAt > updatedAt)
 * reabre/reseta a entrada no estágio 0 vencendo answeredAt + 1 dia —
 * cobre o estado antigo sem questionReview (todas as erradas entram
 * assim) e o erro novo numa questão já dominada/avançada feito num
 * caminho que não chamou applyAnswerToReviewQueue.
 */
export function effectiveQuestionReview(
  answer: AnswerRecord | undefined,
  record: QuestionReviewProgress | undefined
): QuestionReviewProgress | undefined {
  if (answer && !answer.isCorrect && answer.answeredAt > (record?.updatedAt ?? 0)) {
    const reopened: QuestionReviewProgress = {
      // Preserva campos desconhecidos do registro anterior; o
      // masteredAt sai (erro novo reabre a questão dominada).
      ...(record ?? {}),
      questionId: answer.questionId,
      stage: 0,
      nextReviewAt: addLocalDays(answer.answeredAt, 1),
      lastReviewedAt: record?.lastReviewedAt ?? answer.answeredAt,
      reviewsCount: record?.reviewsCount ?? 0,
      lapses:
        (record?.lapses ?? 0) + (record && (record.masteredAt || record.stage > 0) ? 1 : 0),
      updatedAt: answer.answeredAt,
    };
    delete reopened.masteredAt;
    return reopened;
  }
  return record;
}

/**
 * Normaliza o mapa salvo e materializa as entradas derivadas das
 * respostas erradas (migração do estado antigo, sem perder nada).
 * Registros de questões sem resposta atual são preservados (podem ser
 * de questão personalizada excluída; a fila decide o que mostrar).
 */
export function normalizeQuestionReview(
  answers: Record<string, AnswerRecord> | undefined,
  saved: Record<string, QuestionReviewProgress> | undefined
): Record<string, QuestionReviewProgress> {
  const out: Record<string, QuestionReviewProgress> = {};
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
    for (const questionId of Object.keys(saved)) {
      const rec = sanitizeRecord(questionId, saved[questionId]);
      if (rec) out[questionId] = rec;
    }
  }
  for (const questionId of Object.keys(answers ?? {})) {
    const answer = (answers ?? {})[questionId];
    if (!answer || typeof answer !== 'object') continue;
    const current = out[questionId];
    // Sem reabertura possível (acerto, ou erro não posterior ao
    // registro) o efetivo é o próprio registro: sem chamar a
    // reconciliação p/ cada uma das dezenas de milhares de respostas.
    if (!current && answer.isCorrect) continue;
    if (
      current &&
      current.questionId === questionId &&
      (answer.isCorrect || answer.answeredAt <= current.updatedAt)
    ) {
      continue;
    }
    const effective = effectiveQuestionReview(answer, current);
    if (!effective) continue;
    // Registro já efetivo e com a chave certa: reusar sem spread.
    if (effective === current && effective.questionId === questionId) continue;
    // A chave do mapa manda: answer.questionId divergente (import/sync
    // corrompido) gravava registro com questionId de outra questão.
    out[questionId] = { ...effective, questionId };
  }
  return out;
}

/**
 * Merge de sync por questão: vence o registro mais recente
 * (updatedAt) — que é o mais avançado, exceto quando o mais recente é
 * um reset por erro novo, e aí ele deve vencer mesmo. Empate de
 * relógio prefere o mais avançado (dominada > estágio maior).
 * reviewsCount/lapses entram pelo max, como attempts nas respostas:
 * sincronizar de novo nunca regride contador.
 *
 * Ausente ≠ vazio: lado sem o campo (aparelho em versão antiga que
 * sincronizou por cima e descartou a fila) ou sem a questão nunca
 * apaga a entrada do outro lado — a união por questão preserva
 * estágio, dominada (tombstone) e contadores, e o aparelho novo
 * regrava a fila no próximo sync. O limite honesto: se a única cópia
 * da fila estava no remoto e o aparelho velho a sobrescreveu antes de
 * qualquer aparelho novo sincronizar de volta, o avanço se perde e a
 * fila é rederivada das respostas (estágio 0) — isso não é
 * controlável daqui, só não perder de novo no merge seguinte.
 */
export function mergeQuestionReview(
  a: Record<string, QuestionReviewProgress> | undefined,
  b: Record<string, QuestionReviewProgress> | undefined
): Record<string, QuestionReviewProgress> {
  const out: Record<string, QuestionReviewProgress> = {};
  const processId = (id: string) => {
    const left = a?.[id] ? sanitizeRecord(id, a[id]) : null;
    const right = b?.[id] ? sanitizeRecord(id, b[id]) : null;
    if (!left || !right) {
      const only = left ?? right;
      if (only) out[id] = only;
      return;
    }
    // Lados idênticos (sync do mesmo estado): reusar sem spread.
    if (
      left.stage === right.stage &&
      left.nextReviewAt === right.nextReviewAt &&
      left.lastReviewedAt === right.lastReviewedAt &&
      left.reviewsCount === right.reviewsCount &&
      left.lapses === right.lapses &&
      left.updatedAt === right.updatedAt &&
      left.masteredAt === right.masteredAt &&
      Object.keys(left).length === Object.keys(right).length &&
      Object.keys(left).every(
        (key) =>
          Object.prototype.hasOwnProperty.call(right, key) &&
          Object.is(
            (left as unknown as Record<string, unknown>)[key],
            (right as unknown as Record<string, unknown>)[key]
          )
      )
    ) {
      out[id] = left;
      return;
    }
    const rank = (rec: QuestionReviewProgress) =>
      (rec.masteredAt ? QUESTION_REVIEW_INTERVALS_DAYS.length : rec.stage) * 1_000_000 +
      rec.reviewsCount;
    // Empate total (updatedAt e rank iguais) com vencimentos diferentes
    // era dependente da ordem do merge: vence o vencimento mais cedo
    // (mais urgente), igual nos dois sentidos — merge converge.
    const winner =
      left.updatedAt !== right.updatedAt
        ? left.updatedAt > right.updatedAt
          ? left
          : right
        : rank(left) !== rank(right)
          ? rank(left) > rank(right)
            ? left
            : right
          : left.nextReviewAt <= right.nextReviewAt
            ? left
            : right;
    const loser = winner === left ? right : left;
    // Reset mais novo sobre registro avançado/dominado é uma reabertura
    // (lapse). Se o vencedor já traz o lapse contado (transição feita
    // num aparelho que tinha o registro), lapses dele é maior que o do
    // perdedor e o max basta. Se o vencedor foi derivado da resposta
    // errada num aparelho sem a fila (lapses 0), o lapse ainda não foi
    // contado: max + 1.
    const reopened =
      !winner.masteredAt &&
      winner.stage === 0 &&
      (loser.masteredAt !== undefined || loser.stage > 0) &&
      winner.updatedAt > loser.updatedAt &&
      winner.lapses <= loser.lapses;
    out[id] = {
      // Campos desconhecidos do perdedor sobrevivem sob o vencedor
      // (versão mais nova pode ter gravado algo que este lado não tem).
      ...loser,
      ...winner,
      reviewsCount: Math.max(left.reviewsCount, right.reviewsCount),
      lapses: Math.max(left.lapses, right.lapses) + (reopened ? 1 : 0),
      lastReviewedAt: Math.max(left.lastReviewedAt, right.lastReviewedAt),
    };
    // masteredAt é tombstone do vencedor: se o vencedor é um reset por
    // erro novo (sem masteredAt), o do perdedor não pode ressuscitar
    // pelo spread acima.
    if (!winner.masteredAt) delete out[id].masteredAt;
  };
  for (const id of Object.keys(a ?? {})) processId(id);
  for (const id of Object.keys(b ?? {})) {
    if (!a || !Object.prototype.hasOwnProperty.call(a, id)) processId(id);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Transições da escada
// ---------------------------------------------------------------------------

/**
 * Próximo registro após um resultado. `countAsReview` distingue a
 * revisão na fila (conta em reviewsCount) da resposta comum no
 * treino/simulado (só agenda/reseta). Retorna o próprio `cur` quando
 * nada muda (acerto antecipado, acerto sem entrada na fila).
 */
function transitionQuestionReview(
  cur: QuestionReviewProgress | undefined,
  questionId: string,
  isCorrect: boolean,
  now: number,
  countAsReview: boolean
): QuestionReviewProgress | undefined {
  if (!isCorrect) {
    // Erro repetido no mesmo dia já no estágio 0 não empurra o
    // vencimento nem infla lapses: continua vencendo amanhã.
    if (
      !countAsReview &&
      cur &&
      !cur.masteredAt &&
      cur.stage === 0 &&
      localDayDiff(now, cur.updatedAt) === 0
    ) {
      return cur;
    }
    const reset: QuestionReviewProgress = {
      ...(cur ?? {}),
      questionId,
      stage: 0,
      nextReviewAt: addLocalDays(now, QUESTION_REVIEW_INTERVALS_DAYS[0]),
      lastReviewedAt: countAsReview ? now : (cur?.lastReviewedAt ?? now),
      reviewsCount: (cur?.reviewsCount ?? 0) + (countAsReview ? 1 : 0),
      lapses: (cur?.lapses ?? 0) + (cur && (cur.masteredAt || cur.stage > 0) ? 1 : 0),
      updatedAt: now,
    };
    delete reset.masteredAt;
    return reset;
  }

  // Acerto: só avança quem está na fila e já venceu (dia do
  // vencimento ou depois). Antes disso é treino, não revisão espaçada.
  if (!cur || cur.masteredAt) return cur;
  if (localDayDiff(cur.nextReviewAt, now) > 0) return cur;
  const reviewsCount = cur.reviewsCount + (countAsReview ? 1 : 0);
  if (cur.stage >= QUESTION_REVIEW_INTERVALS_DAYS.length - 1) {
    return {
      ...cur,
      reviewsCount,
      lastReviewedAt: now,
      masteredAt: now,
      updatedAt: now,
    };
  }
  const stage = cur.stage + 1;
  return {
    ...cur,
    stage,
    nextReviewAt: addLocalDays(now, QUESTION_REVIEW_INTERVALS_DAYS[stage]),
    reviewsCount,
    lastReviewedAt: now,
    updatedAt: now,
  };
}

export interface QuestionReviewOutcome {
  /** Saiu da fila (acertou no degrau de 15 dias). */
  mastered: boolean;
  /** Subiu de degrau (ou dominou) com este resultado. */
  advanced: boolean;
  stage: number;
  /** Intervalo até a próxima revisão; null se dominada/sem entrada. */
  intervalDays: number | null;
  nextDueAt: number | null;
}

/** O que acontece com a questão se o resultado for este (p/ o banner). */
export function previewQuestionReviewOutcome(
  state: UserStudyState,
  questionId: string,
  isCorrect: boolean,
  now: number = Date.now()
): QuestionReviewOutcome {
  const cur = effectiveQuestionReview(state.answers?.[questionId], state.questionReview?.[questionId]);
  const next = transitionQuestionReview(cur, questionId, isCorrect, now, true);
  if (!next) {
    return { mastered: false, advanced: false, stage: 0, intervalDays: null, nextDueAt: null };
  }
  const mastered = Boolean(next.masteredAt);
  return {
    mastered,
    advanced: Boolean(cur) && (mastered || next.stage > (cur?.stage ?? 0)),
    stage: next.stage,
    intervalDays: mastered ? null : QUESTION_REVIEW_INTERVALS_DAYS[next.stage],
    nextDueAt: mastered ? null : next.nextReviewAt,
  };
}

// ---------------------------------------------------------------------------
// Fila
// ---------------------------------------------------------------------------

function flashcardCatalog(state: UserStudyState): Flashcard[] {
  const seen = new Set<string>();
  const catalog: Flashcard[] = [];
  // Sem spread das duas listas (10 mil cartões personalizados copiados
  // a cada abertura da fila/Dashboard).
  for (const list of [state.customFlashcards ?? [], INITIAL_FLASHCARDS]) {
    for (const card of list) {
      if (!card || typeof card.id !== 'string' || seen.has(card.id)) continue;
      seen.add(card.id);
      catalog.push(card);
    }
  }
  return catalog;
}

/**
 * Fila "Revisar hoje": questões vencidas + flashcards vencidos,
 * mais atrasados primeiro (empate: questão antes de flashcard, depois
 * id — ordem estável entre aparelhos). Contagens e próximo vencimento
 * vêm junto para Dashboard/recomendação sem recalcular.
 */
export function getDueReviews(
  state: UserStudyState,
  now: number = Date.now(),
  options: ReviewQueueOptions = {}
): DueReviews {
  const subjectFilter = options.subjectIds ? new Set(options.subjectIds) : null;
  const inScope = (subjectId: SubjectId | undefined) =>
    !subjectFilter || (subjectId !== undefined && subjectFilter.has(subjectId));

  const due: ReviewQueueItem[] = [];
  let upcomingCount = 0;
  let nextDueAt: number | null = null;
  let masteredQuestionCount = 0;
  let quarantinedCount = 0;
  let questionCount = 0;
  let overdueCount = 0;
  const noteUpcoming = (dueAt: number) => {
    upcomingCount += 1;
    if (nextDueAt === null || dueAt < nextDueAt) nextDueAt = dueAt;
  };
  // Início de hoje uma vez só: localDayDiff(now, dueAt) criava 2 Dates
  // por item (o de `now` repetido 27 mil vezes numa fila grande).
  const todayStart = localDayStart(now);
  // Teto de 365 dias no atraso exibido/ordenado: relógio anos
  // adiantado (ou registro importado antigo) mostrava "Atrasada há
  // 2.921d". A ordem entre os empatados no teto continua pelo dueAt
  // (desempate do sort abaixo), então nada muda na prioridade real.
  const overdueDaysOf = (dueAt: number) =>
    Math.min(365, Math.round((todayStart - localDayStart(dueAt)) / DAY_MS));

  const answers = state.answers ?? {};
  const savedReview = state.questionReview ?? {};
  // União das chaves sem montar Set/generator de dezenas de milhares
  // de ids: processa as respostas e depois os registros órfãos.
  const processQuestion = (questionId: string) => {
    const answer = answers[questionId];
    // Registro salvo pode vir corrompido sem passar pela normalização
    // (stage 99, nextReviewAt NaN): sem sanear, entrava na fila com
    // stage/intervalo inválidos e contava como "vence hoje".
    const saved = savedReview[questionId];
    const record = effectiveQuestionReview(
      answer,
      saved ? (sanitizeRecord(questionId, saved) ?? undefined) : undefined
    );
    if (!record) return;
    if (!inScope(answer?.subjectId)) return;
    // Quarentena: fora da fila e das contagens de vencimento, sem tocar
    // em answers/questionReview — ao sair da quarentena, volta ao
    // degrau e vencimento que já tinha.
    if (isQuestionQuarantined(questionId)) {
      quarantinedCount += 1;
      return;
    }
    if (record.masteredAt) {
      masteredQuestionCount += 1;
      return;
    }
    const overdueDays = overdueDaysOf(record.nextReviewAt);
    if (overdueDays < 0) {
      noteUpcoming(record.nextReviewAt);
      return;
    }
    questionCount += 1;
    if (overdueDays > 0) overdueCount += 1;
    due.push({
      kind: 'question',
      id: questionId,
      subjectId: answer?.subjectId,
      topicId: answer?.resolvedTopicId ?? answer?.topicId,
      errorReason: answer && !answer.isCorrect ? answer.errorReason : undefined,
      stage: record.stage,
      intervalDays: QUESTION_REVIEW_INTERVALS_DAYS[record.stage],
      dueAt: record.nextReviewAt,
      overdueDays,
      dueToday: overdueDays === 0,
      lapses: record.lapses,
      reviewsCount: record.reviewsCount,
      lastReviewedAt: record.lastReviewedAt || undefined,
    });
  };
  for (const questionId of Object.keys(answers)) processQuestion(questionId);
  for (const questionId of Object.keys(savedReview)) {
    if (!Object.prototype.hasOwnProperty.call(answers, questionId)) {
      processQuestion(questionId);
    }
  }

  const progress = state.flashcardProgress ?? {};
  for (const card of flashcardCatalog(state)) {
    const cardProgress = progress[card.id];
    // Nunca revisado não entra na fila (ver cabeçalho); excluído não
    // está no catálogo. Só vencido de verdade.
    if (!cardProgress || !inScope(card.subjectId)) continue;
    if (!Number.isFinite(cardProgress.nextReviewAt) || cardProgress.nextReviewAt <= 0) continue;
    const overdueDays = overdueDaysOf(cardProgress.nextReviewAt);
    if (overdueDays < 0) {
      noteUpcoming(cardProgress.nextReviewAt);
      continue;
    }
    if (overdueDays > 0) overdueCount += 1;
    due.push({
      kind: 'flashcard',
      id: card.id,
      subjectId: card.subjectId,
      stage: Math.min(4, Math.max(0, Math.floor(finiteOr(cardProgress.level, 0)))),
      intervalDays: cardProgress.intervalDays,
      dueAt: cardProgress.nextReviewAt,
      overdueDays,
      dueToday: overdueDays === 0,
      lapses: 0,
      reviewsCount: Math.max(0, Math.floor(finiteOr(cardProgress.reviewsCount, 0))),
      lastReviewedAt: cardProgress.lastReviewedAt || undefined,
    });
  }

  due.sort(
    (a, b) =>
      b.overdueDays - a.overdueDays ||
      a.dueAt - b.dueAt ||
      (a.kind === b.kind ? 0 : a.kind === 'question' ? -1 : 1) ||
      // Comparação simples de ids (slugs): localeCompare em dezenas de
      // milhares de empates era custo visível e a ordem entre aparelhos
      // continua determinística.
      (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
  );
  return {
    items:
      options.limit !== undefined ? due.slice(0, Math.max(0, options.limit)) : due,
    total: due.length,
    questionCount,
    flashcardCount: due.length - questionCount,
    overdueCount,
    dueTodayCount: due.length - overdueCount,
    upcomingCount,
    nextDueAt,
    masteredQuestionCount,
    quarantinedCount,
  };
}

// ---------------------------------------------------------------------------
// Aplicar resultados
// ---------------------------------------------------------------------------

/**
 * Agenda/reseta/avança a questão a partir de uma resposta comum
 * (treino ou simulado). NÃO mexe em answers/dailyActivity — quem
 * responde já registra isso; aqui é só a fila. Devolve o próprio
 * estado quando nada muda (acerto fora da fila ou antecipado).
 *
 * Integração esperada no App: dentro do updater de handleAnswer e do
 * handleFinishSimulado, compor com o estado já atualizado, ex.:
 *   applyAnswerToReviewQueue(nextState, { questionId: q.id, isCorrect })
 * Sem essa integração a fila continua correta pelo caminho derivado
 * (erro entra, acerto fora da fila some), só perde o avanço de degrau
 * quando o acerto acontece fora da sessão de revisão.
 */
export function applyAnswerToReviewQueue(
  state: UserStudyState,
  input: { questionId: string; isCorrect: boolean },
  now: number = Date.now()
): UserStudyState {
  const cur = effectiveQuestionReview(
    state.answers?.[input.questionId],
    state.questionReview?.[input.questionId]
  );
  const next = transitionQuestionReview(cur, input.questionId, input.isCorrect, now, false);
  if (!next) return state;
  // next === cur só é no-op se o registro já está gravado: quando `cur`
  // foi DERIVADO da resposta errada (estado sem questionReview), o
  // retorno do próprio estado perdia a materialização da entrada.
  if (next === cur && state.questionReview?.[input.questionId] === next) return state;
  return {
    ...state,
    questionReview: { ...(state.questionReview ?? {}), [input.questionId]: next },
  };
}

/**
 * Aplica o resultado de um item da sessão de revisão e devolve o
 * estado completo atualizado: fila (questionReview/flashcardProgress),
 * AnswerRecord da questão (attempts + 1, errorReason limpo no acerto)
 * e dailyActivity do dia. É o único caminho da sessão — não chamar
 * também handleAnswer/handleRateFlashcard para o mesmo item, senão
 * attempts e contadores do dia contam duas vezes.
 *
 * XP sem farm: o XP é derivado por registro único (xpEngine). Acertar
 * a revisão troca o registro de "errada" (2 XP) para "acertada depois"
 * (fração + bônus, sempre menos que acertar de primeira); repetir a
 * mesma questão no mesmo dia só aumenta attempts, que não paga mais
 * (da 3ª tentativa em diante o valor é o mesmo) e não avança degrau
 * (acerto antecipado não avança). Flashcard paga pelo nível SM-2, e
 * 'again' derruba o nível.
 */
export function applyReviewResult(
  state: UserStudyState,
  input: ReviewResultInput,
  now: number = Date.now()
): UserStudyState {
  const date = todayISO(now);
  const prevAct = state.dailyActivity?.[date] ?? {
    date,
    questionsAnswered: 0,
    questionsCorrect: 0,
    studyMinutes: 0,
    flashcardsReviewed: 0,
  };

  if (input.kind === 'flashcard') {
    const nextProgress = buildFlashcardProgress(
      state.flashcardProgress?.[input.cardId],
      input.cardId,
      input.rating,
      now
    );
    return {
      ...state,
      updatedAt: now,
      flashcardProgress: { ...(state.flashcardProgress ?? {}), [input.cardId]: nextProgress },
      dailyActivity: {
        ...(state.dailyActivity ?? {}),
        [date]: { ...prevAct, flashcardsReviewed: (prevAct.flashcardsReviewed ?? 0) + 1 },
      },
    };
  }

  const { question, selectedIndex } = input;
  const isCorrect = selectedIndex === question.correctIndex;
  const prevAnswer = state.answers?.[question.id];
  const cur = effectiveQuestionReview(prevAnswer, state.questionReview?.[question.id]);

  // Repetição no mesmo dia de questão já acertada hoje e fora do
  // vencimento (ex.: reabrir a sessão): no-op total. Sem isso, o
  // attempts extra derrubaria o XP derivado da questão (a fórmula do
  // xpEngine paga menos da 2ª/3ª tentativa) e contaria atividade em
  // dobro — revisar de novo no mesmo dia não rende nem custa.
  if (
    isCorrect &&
    prevAnswer?.isCorrect &&
    localDayDiff(now, prevAnswer.answeredAt) === 0 &&
    (!cur || cur.masteredAt || localDayDiff(cur.nextReviewAt, now) > 0)
  ) {
    return state;
  }

  // Idem errando de novo no mesmo dia (reabrir a sessão): a primeira
  // revisão já resetou p/ amanhã; repetir inflava attempts,
  // reviewsCount e a atividade do dia sem mudar a fila. Erro novo
  // depois de acerto de hoje NÃO cai aqui (prevAnswer correta): ele
  // reabre a questão e conta como lapse na transição.
  if (
    !isCorrect &&
    prevAnswer &&
    !prevAnswer.isCorrect &&
    localDayDiff(now, prevAnswer.answeredAt) === 0 &&
    cur &&
    !cur.masteredAt &&
    cur.stage === 0 &&
    localDayDiff(cur.nextReviewAt, now) > 0
  ) {
    return state;
  }

  const nextRecord = transitionQuestionReview(cur, question.id, isCorrect, now, true);

  return {
    ...state,
    updatedAt: now,
    answers: {
      ...(state.answers ?? {}),
      [question.id]: {
        ...prevAnswer,
        questionId: question.id,
        subjectId: question.subjectId,
        topicId: question.topicId,
        resolvedTopicId: input.resolvedTopicId ?? prevAnswer?.resolvedTopicId,
        difficulty: question.difficulty,
        selectedIndex,
        isCorrect,
        answeredAt: now,
        timeSpentSec: input.timeSpentSec ?? prevAnswer?.timeSpentSec ?? 0,
        attempts: (prevAnswer?.attempts ?? 0) + 1,
        everCorrect: prevAnswer?.everCorrect || prevAnswer?.isCorrect || isCorrect || undefined,
        errorReason: isCorrect ? undefined : prevAnswer?.errorReason,
      },
    },
    ...(nextRecord
      ? { questionReview: { ...(state.questionReview ?? {}), [question.id]: nextRecord } }
      : {}),
    dailyActivity: {
      ...(state.dailyActivity ?? {}),
      [date]: {
        ...prevAct,
        questionsAnswered: prevAct.questionsAnswered + 1,
        questionsCorrect: prevAct.questionsCorrect + (isCorrect ? 1 : 0),
      },
    },
  };
}
