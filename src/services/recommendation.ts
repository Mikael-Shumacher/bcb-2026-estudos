import type {
  ContestConfig,
  MainSection,
  SubjectId,
  SubjectInfo,
  SyllabusTopic,
  TopicProgress,
} from '../types';
import {
  aggregateAnswersByTopic,
  answerTopicIdInContest,
  computeTopicMastery,
  isTopicSeen,
  type AnswerTopicRef,
  type TopicMastery,
} from './topicMastery';
import { DAY_MS, isImplausibleExamDistance } from './shared';
import { formatDateBR } from './calendarService';
import { trailDayFor } from '../data/studyTrail';
import { ibgePlanDayFor } from '../data/ibgeStudyPlan';

/**
 * Motor de recomendação "próximo melhor passo" — regras transparentes,
 * sem caixa-preta: cada candidato nasce de UMA regra nomeada, recebe um
 * score por fórmula documentada abaixo e carrega o `porque` com o número
 * concreto que disparou a regra. A principal é o maior score; as
 * alternativas são os próximos candidatos distintos (tópico/destino).
 *
 * Prioridade (score-base; ajustes somam no máximo ~+120):
 *   1000 prova hoje                  — nada de conteúdo novo
 *    620 prova já passou             — "aguardando novo edital": aviso
 *                                      honesto, sem travar o estudo (as
 *                                      demais regras seguem valendo com
 *                                      horizonte aberto, sem countdown)
 *    950 véspera (1–2 dias)          — revisão leve, teto de 50 min
 *    900 diagnóstico (usuário novo)  — <15 questões no edital ativo
 *    780 revisões vencidas           — ≥3 vencidas ou alguma em atraso
 *    730 trilha de hoje (simulado/revisão do plano do dia)
 *    700 trilha de hoje (tópico)     — + urgência conforme a prova chega
 *    630 tópico fraco                — + pontos potenciais × confiança
 *    575 simulado                    — + urgência/tempo disponível
 *    540 tópico novo pesado          — + pontos por tópico; cai na reta final
 *    660 revisões vencidas (1–2, sem atraso: não atropelam trilha/fraco)
 *    455 fechar a meta diária de questões
 *    300 manutenção (fallback: sempre existe uma recomendação)
 *
 * Peso na prova: usa a distribuição oficial já modelada no ContestConfig
 * (IBGE: Conhecimentos Técnicos 30/60; BCB: 30 gerais peso 1 + 50
 * específicas peso 1,2; IPREV: 20 gerais peso 1 + 30 específicas peso 2).
 * Quando o edital não detalha questões por disciplina (IPREV:
 * examQuestions = 0), a fatia é ESTIMADA distribuindo o bloco entre os
 * tópicos do módulo (cada tópico do bloco vale o mesmo, sem fingir peso
 * por disciplina) — e o `porque` fala do bloco, nunca inventa um número
 * por disciplina (ver subjectExamShare).
 *
 * Garantias:
 * - Só recomenda tópicos do edital do concurso ativo (a agregação de
 *   respostas é escopada aos topicIds do config, via topicMastery).
 * - Nunca recomenda tópico dominado (mastery nível 4) como estudo/treino.
 * - Nos 2 últimos dias, nenhum tópico novo entra como candidato.
 * - Função pura: recebe estado/dados por parâmetro, não lê storage nem
 *   relógio além do `today` injetável. Imports leves de propósito
 *   (topicMastery + trilhas por data, ~3–6 KB cada): nada de
 *   studyLibrary/questionEngine/banco de questões no caminho do Dashboard.
 */

/** Modos de tempo do plano: sessão curta, bloco padrão ou bloco longo. */
export type TimeBudgetMin = 25 | 60 | 180;

export const TIME_BUDGETS: readonly TimeBudgetMin[] = [25, 60, 180];

/**
 * Revisões vencidas vindas de fora (fila de revisão). `overdue` = quantas
 * já estavam vencidas antes de hoje (em atraso). Opcional: sem o
 * parâmetro, o motor deriva uma contagem equivalente do topicProgress
 * (tópico iniciado com nextReviewAt vencido, mesmo fallback do
 * analyticsEngine) para o card funcionar antes da integração da fila.
 */
export interface DueReviewsInput {
  count: number;
  overdue?: number;
}

/** Trilha do dia injetável (testes/coordenador); `null` desliga a trilha. */
export interface RecommendationTrailInput {
  label: string;
  topicIds: string[];
  phase?: 'antes' | 'estudo' | 'reta-final' | 'prova' | 'depois' | 'simulado' | 'revisao';
}

export interface RecommendationInput {
  /** Config do concurso ATIVO (subjects = edital verticalizado dele). */
  contest: ContestConfig;
  topicProgress: Record<string, TopicProgress | undefined>;
  /** Respostas registradas (qualquer concurso; só as do edital contam). */
  answers: Record<string, AnswerTopicRef> | AnswerTopicRef[];
  /** Relógio injetável para testes; padrão: agora. */
  today?: Date;
  /** Data da prova do perfil ativo, se diferir da do config (YYYY-MM-DD). */
  examDate?: string;
  /** Dias até a prova já calculados por quem chama (sobrescreve a data). */
  daysToExam?: number;
  /** Tempo disponível na sessão; padrão 60. */
  timeBudgetMin?: TimeBudgetMin;
  /** Fila de revisão externa (ver DueReviewsInput); opcional. */
  dueReviews?: DueReviewsInput;
  /**
   * Trilha de hoje. `undefined` = derivar das trilhas por data do repo
   * (ibgeStudyPlan p/ IBGE, studyTrail p/ BCB/IPREV); `null` = sem trilha.
   */
  trail?: RecommendationTrailInput | null;
  /** Meta diária (opcional): habilita a regra "fechar a meta". */
  todayQuestions?: number;
  dailyGoalQuestions?: number;
  /** Simulados já feitos (opcional): calibra a regra de simulado. */
  simuladosCount?: number;
  lastSimuladoAt?: number | null;
}

export type RecommendationRule =
  | 'prova-hoje'
  | 'vespera'
  | 'diagnostico'
  | 'revisoes-vencidas'
  | 'trilha-hoje'
  | 'topico-fraco'
  | 'simulado'
  | 'topico-novo-pesado'
  | 'meta-diaria'
  | 'manutencao';

export interface RecommendationDestino {
  section: MainSection;
  subjectId?: SubjectId;
  /** Tópico alvo; o Dashboard repassa ao onNavigate (treino abre nele). */
  topicId?: string;
  /**
   * Deep-link de tópico: abre o Edital (Revisar → Checklist) já no tópico
   * (acordeão da disciplina aberto, scroll + foco + destaque), em vez da
   * aba genérica. Usado pelo "estudar tópico" (teoria pendente).
   */
  editalTopic?: boolean;
  /**
   * Deep-link de simulado: abre Questões → Simulados já no modo certo
   * para este nº de questões (20 rápido / metade meio / total completo),
   * com o card destacado e focado — sem iniciar sozinho.
   */
  simuladoQuestions?: number;
  /** Aba interna de Revisar quando section === 'revisar'. */
  reviewTab?: 'checklist' | 'flashcards';
}

/** Opções de navegação profunda repassadas ao onNavigate do App. */
export interface NavigateOptions {
  editalTopic?: boolean;
  simuladoQuestions?: number;
  /** Aba interna de Revisar (checklist do edital × flashcards/fila). */
  reviewTab?: 'checklist' | 'flashcards';
}

export interface Recommendation {
  id: string;
  titulo: string;
  /** Uma frase com o número concreto que disparou a regra. */
  porque: string;
  ctaLabel: string;
  destino: RecommendationDestino;
  minutosEstimados: number;
  /** Questões sugeridas na sessão, quando a regra é de treino. */
  questoesSugeridas?: number;
  /** Score da fórmula documentada no topo do arquivo (transparência). */
  score: number;
  regra: RecommendationRule;
  subjectId?: SubjectId;
  topicId?: string;
}

export interface RecommendationResult {
  principal: Recommendation;
  /** Até 2 alternativas distintas da principal (tópico/destino). */
  alternativas: Recommendation[];
  contestId: string;
  /** Assinado: negativo = prova já passou. */
  daysToExam: number;
  timeBudgetMin: TimeBudgetMin;
  /** Questões registradas dentro do edital ativo (base do diagnóstico). */
  answeredInContest: number;
  dueReviews: { count: number; overdue: number; source: 'externa' | 'derivada' };
}

/** Fatia oficial (ou estimada) de uma disciplina na prova. */
export interface SubjectExamShare {
  /** Questões da disciplina na prova (estimativa se `estimated`). */
  questions: number;
  /** Pontos da disciplina (questions × weight). */
  points: number;
  /** Questões do bloco (gerais/específicos) quando o edital só dá o bloco. */
  blockQuestions: number | null;
  /** true quando o edital não detalha por disciplina (ex.: IPREV). */
  estimated: boolean;
}

export function subjectExamShare(contest: ContestConfig, subject: SubjectInfo): SubjectExamShare {
  if (subject.examQuestions > 0) {
    return {
      questions: subject.examQuestions,
      points: subject.maxPoints > 0 ? subject.maxPoints : subject.examQuestions * subject.weight,
      blockQuestions: null,
      estimated: false,
    };
  }
  const blockQuestions =
    subject.module === 'gerais' ? contest.generalQuestions : contest.specificQuestions;
  if (blockQuestions && blockQuestions > 0) {
    // Sem detalhe por disciplina, o bloco é distribuído por tópico do
    // módulo: a granularidade da verticalização não vira "peso" inventado.
    const moduleTopics = Math.max(
      1,
      contest.subjects
        .filter((s) => s.module === subject.module)
        .reduce((acc, s) => acc + s.topics.length, 0)
    );
    const questions = (blockQuestions * subject.topics.length) / moduleTopics;
    return { questions, points: questions * subject.weight, blockQuestions, estimated: true };
  }
  const questions = contest.totalQuestions / Math.max(1, contest.subjects.length);
  return { questions, points: questions * subject.weight, blockQuestions: null, estimated: true };
}

// ---------------------------------------------------------------------------
// Helpers internos
// ---------------------------------------------------------------------------

interface TopicCandidate {
  subject: SubjectInfo;
  topic: SyllabusTopic;
  mastery: TopicMastery;
  answered: number;
  correct: number;
  accuracy: number | null;
  share: SubjectExamShare;
  /** Pontos médios por tópico da disciplina (points / nº de tópicos). */
  pointsPerTopic: number;
  order: number;
}

interface ScoredCandidate extends Recommendation {
  dedupeKey: string;
  ruleOrder: number;
}

const RULE_ORDER: Record<RecommendationRule, number> = {
  'prova-hoje': 0,
  vespera: 1,
  diagnostico: 2,
  'revisoes-vencidas': 3,
  'trilha-hoje': 4,
  'topico-fraco': 5,
  simulado: 6,
  'topico-novo-pesado': 7,
  'meta-diaria': 8,
  manutencao: 9,
};

/** Número pt-BR enxuto: 0,7 / 1,2 / 30 (sem zeros à direita). */
function fmt(value: number, digits = 1): string {
  return value
    .toFixed(digits)
    .replace(/\.0+$/, '')
    .replace('.', ',');
}

function plural(n: number, one: string, many: string): string {
  return n === 1 ? one : many;
}

function calendarDaysBetween(from: Date, isoDate: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const target = Date.UTC(year, month - 1, day);
  const check = new Date(target);
  // Data inexistente (31/02, 29/02 em ano não bissexto) não pode "rolar"
  // para o mês seguinte via Date.UTC e virar um countdown inventado.
  if (check.getUTCFullYear() !== year || check.getUTCMonth() !== month - 1 || check.getUTCDate() !== day) {
    return null;
  }
  const start = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
  return Math.round((target - start) / DAY_MS);
}

/** Frase da fatia da disciplina, honesta quando o edital só dá o bloco. */
function sharePhrase(contest: ContestConfig, subject: SubjectInfo, share: SubjectExamShare): string {
  if (!share.estimated) {
    const weight = subject.weight !== 1 ? ` com peso ${fmt(subject.weight)}` : '';
    return `${subject.shortName} vale ${fmt(share.questions, 0)} das ${contest.totalQuestions} questões${weight}`;
  }
  if (share.blockQuestions) {
    const block = subject.module === 'especificos' ? 'específico' : 'geral';
    return `o bloco ${block} vale ${share.blockQuestions} questões com peso ${fmt(subject.weight)} (o edital não detalha por disciplina)`;
  }
  return `${subject.shortName} está entre as ${contest.subjects.length} disciplinas das ${contest.totalQuestions} questões`;
}

/** Urgência comum: a mesma régua para trilha/fraco/simulado. */
function urgencyBonus(daysToExam: number): number {
  if (daysToExam < 0) return 0;
  if (daysToExam <= 7) return 50;
  if (daysToExam <= 14) return 35;
  if (daysToExam <= 30) return 20;
  return 0;
}

/** Questões de treino que cabem no orçamento (~1,6 min/q com correção). */
function questionsForBudget(budget: TimeBudgetMin): number {
  return budget === 25 ? 15 : budget === 60 ? 30 : 60;
}

/**
 * Questões do simulado que o deep-link realmente abre: os modos reais da
 * tela são rápido (20), meio (metade do total oficial) e completo (total).
 * Recomendar um número fora disso (ex.: 40 no IBGE, cujo meio é 30)
 * fazia o card prometer 40 e abrir o meio-simulado de 30. Escolhe o maior
 * modo que cabe no orçamento (~1,5 min/q): ENEM (180q) em 1h cai no
 * rápido e em 3h no meio (90q), nunca num completo de 180 em 3h.
 */
function simuladoQuestionsForBudget(contest: ContestConfig, budget: TimeBudgetMin): number {
  const total = Math.max(0, Math.round(contest.totalQuestions));
  const half = Math.round(total / 2);
  if (budget === 25) return total > 0 ? Math.min(20, total) : 20;
  if (budget === 60) return half > 0 && half <= 40 ? half : total > 0 ? Math.min(20, total) : 20;
  return total > 0 && total <= 120 ? total : half > 0 ? half : 20;
}

function deriveTrail(
  contest: ContestConfig,
  today: Date
): RecommendationTrailInput | null {
  if (contest.id === 'ibge-apm-2026') {
    const day = ibgePlanDayFor(today);
    if (!day) return null;
    const phase: RecommendationTrailInput['phase'] = /PROVA/.test(day.label)
      ? 'prova'
      : day.topicIds.length > 0
        ? 'estudo'
        : /[Ss]imulado/.test(day.label)
          ? 'simulado'
          : 'revisao';
    return { label: day.label, topicIds: day.topicIds, phase };
  }
  const trail = trailDayFor(contest, today);
  if (!trail) return null;
  return { label: trail.label, topicIds: trail.topicIds, phase: trail.phase };
}

/**
 * Fallback enquanto a fila de revisão não é ligada pelo coordenador:
 * mesma regra do analyticsEngine (tópico visto e vencimento até hoje,
 * por dia local como a fila unificada; sem nextReviewAt, vence 1 dia
 * após a última atualização).
 */
function deriveDueReviews(
  input: RecommendationInput,
  contestTopicIds: ReadonlySet<string>,
  today: Date
): { count: number; overdue: number } {
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const startOfTomorrow = new Date(startOfToday);
  startOfTomorrow.setDate(startOfTomorrow.getDate() + 1);
  let count = 0;
  let overdue = 0;
  for (const topicId of contestTopicIds) {
    const progress = input.topicProgress[topicId];
    if (!progress || !isTopicSeen(progress)) continue;
    const dueAt = progress.nextReviewAt ?? progress.updatedAt + DAY_MS;
    if (Number.isFinite(dueAt) && dueAt > 0 && dueAt < startOfTomorrow.getTime()) {
      count += 1;
      if (dueAt < startOfToday.getTime()) overdue += 1;
    }
  }
  return { count, overdue };
}

// ---------------------------------------------------------------------------
// Motor
// ---------------------------------------------------------------------------

export function recommendNextStep(input: RecommendationInput): RecommendationResult {
  const { contest } = input;
  const today = input.today ?? new Date();
  const budget: TimeBudgetMin = TIME_BUDGETS.includes(input.timeBudgetMin ?? 60)
    ? (input.timeBudgetMin ?? 60)
    : 60;
  const examDate = input.examDate ?? contest.examDate;
  const calendarDays = calendarDaysBetween(today, examDate);
  const examDateValid = calendarDays !== null;
  // Override não-finito (NaN/Infinity vindo de estado corrompido) é
  // ignorado; sem data válida o resultado usa o sentinela 999 e nenhuma
  // frase mostra countdown (ver semCountdown abaixo).
  const daysToExam =
    input.daysToExam !== undefined && Number.isFinite(input.daysToExam)
      ? Math.trunc(input.daysToExam)
      : calendarDays ?? 999;
  // As trilhas por data são amarradas à data oficial do plano: se o
  // perfil editou a data da prova, o rótulo da trilha ("faltam 60 dias")
  // passaria a mentir — nesse caso não deriva trilha (o restante do
  // motor segue com a data editada).
  const trail =
    input.trail === undefined
      ? examDate === contest.examDate
        ? deriveTrail(contest, today)
        : null
      : input.trail;

  // --- Estado por tópico do edital ativo -----------------------------------
  const contestTopicIds = new Set<string>();
  for (const subject of contest.subjects) {
    for (const topic of subject.topics) contestTopicIds.add(topic.id);
  }
  const answersByTopic = aggregateAnswersByTopic(input.answers, contestTopicIds);

  const topics: TopicCandidate[] = [];
  let order = 0;
  for (const subject of contest.subjects) {
    const share = subjectExamShare(contest, subject);
    for (const topic of subject.topics) {
      const agg = answersByTopic.get(topic.id);
      const mastery = computeTopicMastery(input.topicProgress[topic.id], agg);
      topics.push({
        subject,
        topic,
        mastery,
        answered: agg?.total ?? 0,
        correct: agg?.correct ?? 0,
        accuracy: agg && agg.total > 0 ? agg.correct / agg.total : null,
        share,
        pointsPerTopic: share.points / Math.max(1, subject.topics.length),
        order: order++,
      });
    }
  }
  const byTopicId = new Map(topics.map((t) => [t.topic.id, t]));
  // Mesmo escopo do totalAnswered do analyticsEngine: disciplina do
  // concurso OU tópico do edital. Só tópico fazia 100 respostas
  // genéricas antigas (pt-* sem resolvedTopicId) virarem "só 0 questões
  // registradas neste edital" no diagnóstico, contra as 100q do Painel.
  const contestSubjectIds = new Set(contest.subjects.map((s) => s.id));
  let answeredInContest = 0;
  const answerList = Array.isArray(input.answers)
    ? input.answers
    : Object.keys(input.answers ?? {}).map(
        (key) => (input.answers as Record<string, AnswerTopicRef>)[key]
      );
  for (const ans of answerList) {
    if (!ans) continue;
    if (
      (ans.subjectId !== undefined && contestSubjectIds.has(ans.subjectId as SubjectId)) ||
      answerTopicIdInContest(ans, contestTopicIds) !== null
    ) {
      answeredInContest += 1;
    }
  }
  const topicsSeen = topics.filter((t) => t.mastery.level > 0).length;
  const totalTopics = topics.length;

  const safeCount = (value: number | undefined) =>
    value !== undefined && Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
  const dueReviews = input.dueReviews
    ? (() => {
        const count = safeCount(input.dueReviews.count);
        // overdue é subconjunto de count; NaN aqui envenenava o score.
        return { count, overdue: Math.min(count, safeCount(input.dueReviews.overdue)), source: 'externa' as const };
      })()
    : { ...deriveDueReviews(input, contestTopicIds, today), source: 'derivada' as const };

  const candidates: ScoredCandidate[] = [];
  const push = (rec: Recommendation, dedupeKey: string) => {
    candidates.push({ ...rec, dedupeKey, ruleOrder: RULE_ORDER[rec.regra] });
  };
  // Prova vencida (ex.: ENEM 08/11/2026, ITA 18/10/2026): estado honesto
  // "aguardando novo edital". Nenhuma regra trata como véspera/hoje e o
  // estudo NÃO trava: os gates de prazo usam `horizonte` (aberto quando
  // não há data futura) e nenhuma frase mostra countdown negativo.
  // Relógio do aparelho adiantado/atrasado anos: a distância até a
  // prova fica absurda ("faltam 2.587 dias" / prova "passou há 8
  // anos"). Não é countdown nem aguardando-edital: é a data do
  // aparelho provavelmente errada — horizonte aberto e frase honesta,
  // sem travar o estudo nem inventar urgência.
  const relogioSuspeito = examDateValid && isImplausibleExamDistance(daysToExam);
  const aguardandoEdital = examDateValid && daysToExam < 0 && !relogioSuspeito;
  // Sem countdown honesto: prova vencida ou data inválida/ausente (sem
  // override numérico). Horizonte aberto, nenhuma frase inventa prazo.
  const semCountdown =
    aguardandoEdital ||
    relogioSuspeito ||
    (!examDateValid && !(input.daysToExam !== undefined && Number.isFinite(input.daysToExam)));
  const horizonte = semCountdown ? Number.POSITIVE_INFINITY : daysToExam;
  const examDateLabel = examDateValid ? formatDateBR(examDate) : 'data a confirmar';
  const examPhrase = relogioSuspeito
    ? `a data registrada da prova é ${examDateLabel}, mas o relógio deste aparelho parece estar errado (a distância até ela não é plausível) — confira a data e a hora do aparelho`
    : aguardandoEdital
      ? 'aguardando novo edital (a última prova já foi aplicada, sem nova data registrada)'
      : semCountdown
        ? 'sem data de prova válida registrada neste perfil'
        : daysToExam === 0
          ? 'a prova é hoje'
          : daysToExam === 1
            ? 'a prova é amanhã'
            : `faltam ${daysToExam} dias para a prova (${examDateLabel})`;

  // --- 1. Prova hoje / já passou -------------------------------------------
  if (daysToExam <= 0 && !relogioSuspeito) {
    push(
      daysToExam === 0
        ? {
            id: 'prova-hoje',
            titulo: 'Dia de prova: revisão leve e logística',
            porque: `A prova é hoje (${examDateLabel}): nada de tópico novo — resumos, documento e local valem mais que qualquer conteúdo.`,
            ctaLabel: 'Revisar resumos',
            destino: { section: 'revisar' },
            minutosEstimados: Math.min(budget, 25),
            score: 1000,
            regra: 'prova-hoje',
          }
        : {
            id: 'aguardando-edital',
            titulo: 'Aguardando novo edital: manter o ritmo sem countdown',
            porque: `A última prova registrada foi em ${examDateLabel} e ainda não há nova data neste perfil — nada de contagem regressiva inventada. O estudo continua valendo: revise o desempenho e siga o plano até o próximo edital sair.`,
            ctaLabel: 'Ver revisão',
            destino: { section: 'revisar', reviewTab: 'flashcards' },
            minutosEstimados: Math.min(budget, 25),
            // Abaixo das regras de estudo: é aviso, não trava o próximo passo.
            score: 620,
            regra: 'prova-hoje',
          },
      'prova'
    );
  }

  // --- 2. Véspera (1–2 dias): leve, sem tópico novo -------------------------
  if (daysToExam >= 1 && daysToExam <= 2) {
    push(
      {
        id: 'vespera',
        titulo: 'Véspera: caderno de erros e resumos, sem conteúdo novo',
        porque: `${daysToExam === 1 ? 'A prova é amanhã' : `Faltam só ${daysToExam} dias`} (${examDateLabel}): consolidar o que já viu rende mais que abrir tópico novo.`,
        ctaLabel: 'Revisar agora',
        destino: { section: 'revisar' },
        minutosEstimados: Math.min(budget, 50),
        score: 950,
        regra: 'vespera',
      },
      'vespera'
    );
  }

  // --- 3. Diagnóstico (dados insuficientes) ---------------------------------
  const heaviestSubject = [...contest.subjects].sort(
    (a, b) => subjectExamShare(contest, b).points - subjectExamShare(contest, a).points
  )[0];
  if (answeredInContest < 15 && horizonte > 2 && heaviestSubject) {
    const share = subjectExamShare(contest, heaviestSubject);
    const questions = questionsForBudget(budget);
    push(
      {
        id: 'diagnostico',
        titulo: `Diagnóstico rápido de ${heaviestSubject.shortName}`,
        porque: `Você tem só ${answeredInContest} ${plural(answeredInContest, 'questão registrada', 'questões registradas')} neste edital e ${sharePhrase(contest, heaviestSubject, share)} — ${questions} questões mostram onde estão seus pontos antes de montar o plano.`,
        ctaLabel: 'Começar diagnóstico',
        destino: { section: 'questoes', subjectId: heaviestSubject.id },
        minutosEstimados: budget,
        questoesSugeridas: questions,
        // Quem já viu muitos tópicos sem treinar precisa um pouco menos de
        // diagnóstico puro que quem está começando do zero.
        score: topicsSeen <= 2 ? 900 : 840,
        regra: 'diagnostico',
        subjectId: heaviestSubject.id,
      },
      `questoes:${heaviestSubject.id}`
    );
  }

  // --- 4. Revisões vencidas --------------------------------------------------
  if (dueReviews.count > 0 && horizonte > 0) {
    const { count, overdue } = dueReviews;
    const strong = count >= 3 || overdue > 0;
    // ~3 min por revisão; na véspera a sessão é cortada de propósito.
    const cap = horizonte <= 2 ? 50 : budget;
    const minutes = Math.min(cap, Math.max(10, count * 3));
    const fitsAll = count * 3 <= cap;
    push(
      {
        id: 'revisoes-vencidas',
        titulo: fitsAll
          ? `Zerar as ${count} ${plural(count, 'revisão vencida', 'revisões vencidas')}`
          : `Revisões vencidas: primeira leva de ~${Math.max(1, Math.floor(minutes / 3))}`,
        porque: `${count} ${plural(count, 'revisão está vencida', 'revisões estão vencidas')}${overdue > 0 ? `, ${overdue} em atraso` : ''} — revisar no prazo é o que fixa o conteúdo ${semCountdown ? 'enquanto o novo edital não sai' : `até ${examDateLabel}`}.`,
        ctaLabel: 'Revisar agora',
        destino: { section: 'revisar', reviewTab: 'flashcards' },
        minutosEstimados: minutes,
        score: strong ? 780 + Math.min(count, 40) + Math.min(overdue, 20) * 2 : 660 + count * 5,
        regra: 'revisoes-vencidas',
      },
      'revisoes'
    );
  }

  // --- 5. Trilha de hoje ------------------------------------------------------
  if (trail && !aguardandoEdital && horizonte > 2 && trail.phase !== 'antes' && trail.phase !== 'depois') {
    // Tópico repetido na trilha não conta como "+1 tópico da trilha";
    // id inexistente ou de outro concurso cai fora pelo byTopicId.
    const pending = [...new Set(trail.topicIds)]
      .map((id) => byTopicId.get(id))
      .filter((t): t is TopicCandidate => t !== undefined && t.mastery.level < 4);
    if (pending.length > 0) {
      const focus = pending[0];
      const theoryPending = !input.topicProgress[focus.topic.id]?.theoryDone;
      // No bloco longo a trilha inteira do dia cabe; nos curtos, 1–2 tópicos.
      const topicsInSession =
        budget === 180 ? pending.length : budget === 60 ? Math.min(2, pending.length) : 1;
      const extra =
        topicsInSession > 1
          ? ` + ${topicsInSession - 1} ${plural(topicsInSession - 1, 'tópico', 'tópicos')} da trilha`
          : '';
      push(
        {
          id: `trilha-${focus.topic.id}`,
          titulo: theoryPending
            ? `Trilha de hoje: ${focus.topic.code} — ${focus.topic.title}${extra}`
            : `Trilha de hoje: treinar ${focus.topic.code} — ${focus.topic.title}${extra}`,
          porque: trail.label.includes('faltam')
            ? `É o plano de hoje (“${trail.label}”) e ${sharePhrase(contest, focus.subject, focus.share)}.`
            : `É o plano de hoje (“${trail.label}”), ${examPhrase} e ${sharePhrase(contest, focus.subject, focus.share)}.`,
          ctaLabel: theoryPending ? 'Estudar tópico' : 'Treinar tópico',
          destino: theoryPending
            ? {
                section: 'revisar',
                subjectId: focus.subject.id,
                topicId: focus.topic.id,
                editalTopic: true,
              }
            : {
                section: 'questoes',
                subjectId: focus.subject.id,
                topicId: focus.topic.id,
              },
          minutosEstimados: budget,
          questoesSugeridas: theoryPending ? undefined : questionsForBudget(budget),
          score:
            700 +
            urgencyBonus(horizonte) +
            Math.round((focus.share.points / Math.max(1, contest.maxScore)) * 40),
          regra: 'trilha-hoje',
          subjectId: focus.subject.id,
          topicId: focus.topic.id,
        },
        `topic:${focus.topic.id}`
      );
    } else if (trail.phase === 'simulado' || trail.phase === 'reta-final') {
      const questions = simuladoQuestionsForBudget(contest, budget);
      push(
        {
          id: 'trilha-simulado',
          titulo:
            budget === 25
              ? 'Trilha de hoje: simulado focado de 20 questões'
              : `Trilha de hoje: simulado de ${questions} questões`,
          porque: `O plano de hoje é “${trail.label}” e ${examPhrase} — simulado calibra tempo e mostra o placar real.`,
          ctaLabel: 'Abrir simulado',
          destino: { section: 'questoes', simuladoQuestions: questions },
          minutosEstimados: budget,
          questoesSugeridas: questions,
          score: 730 + urgencyBonus(horizonte),
          regra: 'trilha-hoje',
        },
        'questoes:'
      );
    } else if (trail.phase === 'revisao') {
      push(
        {
          id: 'trilha-revisao',
          titulo: 'Trilha de hoje: revisão por questões',
          porque: `O plano de hoje é “${trail.label}” e ${examPhrase} — sem tópico novo, é dia de consolidar.`,
          ctaLabel: 'Revisar agora',
          destino: { section: 'revisar' },
          minutosEstimados: budget,
          score: 730 + urgencyBonus(horizonte),
          regra: 'trilha-hoje',
        },
        'revisoes'
      );
    }
  }

  // --- 6. Tópicos fracos ponderados pelo peso na prova ----------------------
  // Ganho potencial = pontos médios do tópico × distância até 85% de acerto.
  // Exige ≥3 respostas (confiança mínima) e nunca indica tópico dominado.
  const weakTopics = topics
    .filter(
      (t) =>
        t.answered >= 3 &&
        t.accuracy !== null &&
        t.accuracy < 0.7 &&
        t.mastery.level < 4 &&
        horizonte > 0
    )
    .map((t) => ({ t, gain: t.pointsPerTopic * (0.85 - (t.accuracy ?? 0)) }))
    .sort((a, b) => b.gain - a.gain || b.t.answered - a.t.answered || a.t.order - b.t.order)
    .slice(0, 3);
  for (const { t, gain } of weakTopics) {
    const accPct = Math.round((t.accuracy ?? 0) * 100);
    push(
      {
        id: `fraco-${t.topic.id}`,
        titulo: `Reforçar ${t.topic.code} — ${t.topic.title}`,
        porque: `Você acertou ${t.correct}/${t.answered} (${accPct}%) neste tópico e ${sharePhrase(contest, t.subject, t.share)} — subir para 85% aqui vale ~${fmt(gain)} ${gain >= 0.95 && gain < 1.05 ? 'ponto' : 'pontos'} na prova.`,
        ctaLabel: 'Treinar tópico',
        destino: { section: 'questoes', subjectId: t.subject.id, topicId: t.topic.id },
        // Um tópico só não ocupa 3h: bloco longo rende mais dividido.
        // Na véspera, treino leve com teto (nada de maratona).
        minutosEstimados:
          horizonte <= 2 ? Math.min(budget, 50) : budget === 25 ? 25 : budget === 60 ? 50 : 90,
        questoesSugeridas: horizonte <= 2 ? Math.min(20, questionsForBudget(budget)) : questionsForBudget(budget),
        score:
          630 +
          Math.min(90, Math.round(gain * 110)) +
          Math.min(20, t.answered) +
          (horizonte <= 14 ? 30 : horizonte <= 30 ? 15 : 0),
        regra: 'topico-fraco',
        subjectId: t.subject.id,
        topicId: t.topic.id,
      },
      `topic:${t.topic.id}`
    );
  }

  // --- 7. Simulado (fora da trilha) ------------------------------------------
  const lastSimuladoDays =
    input.lastSimuladoAt != null && Number.isFinite(input.lastSimuladoAt)
      ? Math.max(0, Math.floor((today.getTime() - input.lastSimuladoAt) / DAY_MS))
      : null;
  const simuladoStale =
    lastSimuladoDays === null ? answeredInContest >= 60 : lastSimuladoDays >= 7;
  if (
    budget >= 60 &&
    horizonte >= 3 &&
    (semCountdown || daysToExam <= 45) &&
    answeredInContest >= 30 &&
    simuladoStale &&
    (lastSimuladoDays === null || lastSimuladoDays >= 3)
  ) {
    const questions = simuladoQuestionsForBudget(contest, budget);
    const lastPhrase =
      lastSimuladoDays === null
        ? 'você ainda não fez nenhum simulado registrado'
        : `seu último simulado foi há ${lastSimuladoDays} ${plural(lastSimuladoDays, 'dia', 'dias')}`;
    push(
      {
        id: 'simulado',
        titulo: `Simulado de ${questions} questões em ritmo de prova`,
        porque: `${examPhrase[0].toUpperCase()}${examPhrase.slice(1)} e ${lastPhrase} — ${questions} questões calibram tempo e placar antes do dia.`,
        ctaLabel: 'Abrir simulado',
        destino: { section: 'questoes', simuladoQuestions: questions },
        minutosEstimados: budget,
        questoesSugeridas: questions,
        score:
          575 +
          (horizonte <= 7 ? 90 : horizonte <= 14 ? 60 : horizonte <= 21 ? 35 : 0) +
          (budget === 180 ? 35 : 10) +
          (lastSimuladoDays === null || lastSimuladoDays >= 14 ? 25 : 0),
        regra: 'simulado',
      },
      'questoes:'
    );
  }

  // --- 8. Tópico novo de maior peso ------------------------------------------
  if (horizonte > 2) {
    const unseen = topics
      .filter((t) => t.mastery.level === 0 && t.answered === 0)
      .sort((a, b) => b.pointsPerTopic - a.pointsPerTopic || a.order - b.order)
      .slice(0, 2);
    for (const t of unseen) {
      push(
        {
          id: `novo-${t.topic.id}`,
          titulo: `Abrir ${t.topic.code} — ${t.topic.title}`,
          porque: `Você ainda não viu este tópico (${topicsSeen}/${totalTopics} do edital vistos), ${sharePhrase(contest, t.subject, t.share)} e ${examPhrase}.`,
          ctaLabel: 'Estudar tópico',
          destino: { section: 'revisar', subjectId: t.subject.id, topicId: t.topic.id, editalTopic: true },
          minutosEstimados: budget === 25 ? 25 : budget === 60 ? 60 : 90,
          score:
            540 +
            Math.min(60, Math.round(t.pointsPerTopic * 35)) +
            (horizonte > 30 ? 10 : 0) -
            (horizonte <= 7 ? 160 : horizonte <= 14 ? 40 : 0),
          regra: 'topico-novo-pesado',
          subjectId: t.subject.id,
          topicId: t.topic.id,
        },
        `topic:${t.topic.id}`
      );
    }
  }

  // --- 9. Fechar a meta diária -------------------------------------------------
  const todayQuestions =
    input.todayQuestions !== undefined && Number.isFinite(input.todayQuestions)
      ? Math.max(0, Math.floor(input.todayQuestions))
      : undefined;
  const dailyGoalQuestions =
    input.dailyGoalQuestions !== undefined && Number.isFinite(input.dailyGoalQuestions)
      ? Math.floor(input.dailyGoalQuestions)
      : undefined;
  if (
    todayQuestions !== undefined &&
    dailyGoalQuestions !== undefined &&
    dailyGoalQuestions > 0 &&
    todayQuestions < dailyGoalQuestions &&
    horizonte > 2 &&
    heaviestSubject
  ) {
    const missing = dailyGoalQuestions - todayQuestions;
    // A sessão escolhida limita o sugerido: meta de 300 num bloco de
    // 25 min não vira "~25 min • 300 questões".
    const suggested = Math.min(missing, questionsForBudget(budget));
    push(
      {
        id: 'meta-diaria',
        titulo: `Fechar a meta de hoje: faltam ${missing} ${plural(missing, 'questão', 'questões')}`,
        porque: `Você fez ${todayQuestions}/${dailyGoalQuestions} questões hoje; fechar a meta mantém a constância ${semCountdown ? 'enquanto aguarda o novo edital' : `até ${examDateLabel}`}${suggested < missing ? ` — nesta sessão, ${suggested} já adiantam bem` : ''}.`,
        ctaLabel: 'Treinar agora',
        destino: { section: 'questoes', subjectId: heaviestSubject.id },
        minutosEstimados: Math.min(budget, Math.max(10, Math.round(suggested * 1.6))),
        questoesSugeridas: suggested,
        score: 455,
        regra: 'meta-diaria',
        subjectId: heaviestSubject.id,
      },
      `questoes:${heaviestSubject.id}`
    );
  }

  // --- 10. Manutenção (fallback garantido) ------------------------------------
  if (heaviestSubject && horizonte > 2) {
    const share = subjectExamShare(contest, heaviestSubject);
    push(
      {
        id: 'manutencao',
        titulo: `Manutenção: questões mistas de ${heaviestSubject.shortName}`,
        porque: `${topicsSeen}/${totalTopics} tópicos do edital já vistos e ${sharePhrase(contest, heaviestSubject, share)} — questões mistas seguram o ritmo ${semCountdown ? 'enquanto aguarda o novo edital' : 'até a prova'}.`,
        ctaLabel: 'Treinar agora',
        destino: { section: 'questoes', subjectId: heaviestSubject.id },
        minutosEstimados: budget,
        questoesSugeridas: questionsForBudget(budget),
        score: 300,
        regra: 'manutencao',
        subjectId: heaviestSubject.id,
      },
      `questoes:${heaviestSubject.id}`
    );
  }

  // --- Seleção: maior score, alternativas distintas ---------------------------
  const sorted = [...candidates].sort(
    (a, b) => b.score - a.score || a.ruleOrder - b.ruleOrder || a.id.localeCompare(b.id)
  );
  const seenKeys = new Set<string>();
  const picked: ScoredCandidate[] = [];
  for (const candidate of sorted) {
    if (seenKeys.has(candidate.dedupeKey)) continue;
    seenKeys.add(candidate.dedupeKey);
    picked.push(candidate);
    if (picked.length === 3) break;
  }
  if (picked.length === 0) {
    // Defesa: concurso sem disciplinas cadastradas. Nunca deve acontecer
    // com os configs do repo (manutenção/prova sempre disparam).
    picked.push({
      id: 'manutencao-generica',
      titulo: 'Revisar o edital e montar o plano',
      porque: `Este concurso ainda não tem disciplinas cadastradas e ${examPhrase}.`,
      ctaLabel: 'Ver revisão',
      destino: { section: 'revisar' },
      minutosEstimados: Math.min(budget, 25),
      score: 300,
      regra: 'manutencao',
      dedupeKey: 'revisar:',
      ruleOrder: RULE_ORDER.manutencao,
    });
  }
  const [principal, ...alternativas] = picked;
  const strip = ({ dedupeKey: _dedupeKey, ruleOrder: _ruleOrder, ...rec }: ScoredCandidate) => rec;

  return {
    principal: strip(principal),
    alternativas: alternativas.map(strip),
    contestId: contest.id,
    daysToExam,
    timeBudgetMin: budget,
    answeredInContest,
    dueReviews,
  };
}
