import { Difficulty, Question, SubjectId, SubjectInfo } from '../types';
import { balanceQuestionOptions } from './questionBalancer';
import { ALL_SUBJECTS } from './syllabus';
import { resolveQuestionTopicIdForContest } from './ibgePortuguesTopicMap';
import {
  ALL_QUESTION_BANK_GROUPS,
  questionBankGroupsForContest,
  type QuestionBankGroupId,
} from './questionBankGroups';
import type { PastExamPaper } from './realExams';
import {
  isQuestionQuarantined,
  quarantinedQuestionCount,
  quarantinedQuestionIds,
  quarantineVersion,
} from './questionQuarantine';

export { isQuestionQuarantined };
import {
  buildHistoryIndex,
  classifyEntries,
  orderForCorrectRedo,
  orderForTraining,
  orderForWrongReview,
  questionSourceLabel,
  selectionStats,
  type AnswerLike,
  type ClassifiedEntry,
  type HistoryIndex,
  type ReviewLike,
  type SelectionEntry,
  type SelectionStats,
} from '../services/questionSelection';

export { questionSourceLabel };
export type { SelectionStats };

export { mapIbgePortuguesQuestion, resolveIbgePortuguesTopicId, resolveQuestionTopicIdForContest } from './ibgePortuguesTopicMap';
export { mapIprevQuestion, resolveIprevTopicId } from './iprevTopicMap';
export type { QuestionBankGroupId } from './questionBankGroups';
export type { PastExamPaper } from './realExams';

/**
 * Carregamento assíncrono do banco por concurso.
 *
 * Antes, este módulo importava estaticamente todas as folhas de questões:
 * abrir Questões ou Simulados baixava os acervos de TODOS os concursos
 * (~3,7 MB de chunks de dados, incluindo 1,9 MB dos livros em PDF), mesmo
 * que o filtro de compatibilidade descartasse a maior parte para o
 * concurso ativo.
 *
 * Agora as folhas vivem em grupos (questionBankGroups.ts) carregados via
 * dynamic import: loadQuestionBankForContest(contestId) baixa só os grupos
 * que o concurso usa, registra as questões aqui e a API síncrona existente
 * (queryQuestionPage, buildSimuladoQuestions, contadores...) opera sobre o
 * registro — sem mudar assinatura nem comportamento depois de carregado.
 * Grupos já carregados ficam em memória; trocar de concurso baixa só o que
 * falta. As telas aguardam com useQuestionBank (components/QuestionBankGate).
 *
 * Em Node (scripts/verificar-questoes.ts, que usa a API síncrona direto),
 * todos os grupos são registrados sincronamente via require no fim desta
 * seção — o navegador nunca executa esse caminho (require não existe lá e
 * o Rollup não resolve essas chamadas, então nenhuma folha entra no bundle
 * inicial nem nos chunks das telas).
 */

function permuteQuestionOptions(q: Question, seed: number): Question {
  const indices = q.options.map((_, i) => i);
  let s = (seed >>> 0) || 1;
  for (let i = indices.length - 1; i > 0; i--) {
    s = (Math.imul(s ^ (s >>> 15), 2246822507) + 1) >>> 0;
    const j = s % (i + 1);
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return {
    ...q,
    options: indices.map((i) => q.options[i]),
    ...(q.optionImages ? { optionImages: indices.map((i) => q.optionImages?.[i] ?? null) } : {}),
    correctIndex: indices.indexOf(q.correctIndex),
  };
}

function shuffleCuratedDeterministic(q: Question, idx: number): Question {
  return permuteQuestionOptions(q, (idx + 1) * 2654435761);
}

export interface ExclusiveExam {
  id: string;
  title: string;
  questions: Question[];
}

/** Partes do banco curado, na ordem histórica de montagem (a ordem decide
 * desempates de deduplicação e a ordenação dentro de cada camada de
 * relevância, então é preservada independentemente da ordem de download). */
const CURATED_PART_ORDER = [
  'pdfPortugues',
  'pdfRlm',
  'bcbTargeted',
  'bcbTreino2',
  'contestTargeted',
  'additionalTargeted',
  'secundarios',
  'focused',
  'ibgeVerticalized',
  'ibgeChallenge',
  'ibgeBulk',
  'ibgeHard',
  'ibgeCes',
  'ibgeCes2',
  'ibgeCes3',
  'ibgeCes4',
  'iprevVerticalized',
  'iprevTargeted',
  'iprevTreino2',
  'curated',
  'portugues',
  'expanded1',
  'expanded2',
] as const;
type CuratedPartId = (typeof CURATED_PART_ORDER)[number];

const curatedParts = new Map<CuratedPartId, Question[]>();
let realExamQuestions: Question[] = [];
let pastExamPapers: PastExamPaper[] = [];
let vadeLawQuestions: Question[] = [];
let ibgeExclusiveSimulados: ExclusiveExam[] = [];
let bcbExclusiveSimulados: ExclusiveExam[] = [];
let iprevExclusiveSimulados: ExclusiveExam[] = [];
let extraSubjectGenerator: ((subjectId: SubjectId, index: number, rng: () => number) => Question) | null =
  null;
/** Camada de qualidade BCB (quarentena/correções/explicações do legado
 * compartilhado), carregada junto do grupo 'bcb' p/ não pesar nos demais
 * concursos. Null = questão fora da seleção BCB. */
let bcbQualityOverlay: ((q: Question) => Question | null) | null = null;
function applyContestQuality(q: Question, contestId?: string): Question | null {
  if (contestId !== 'bcb-2026' || !bcbQualityOverlay) return q;
  return bcbQualityOverlay(q);
}

let assembledCurated: Question[] | null = null;
let realOrLawRefSet: Set<Question> | null = null;

/**
 * Caches da consulta de questões (motor anti-repetição):
 * - Pool do filtro-base (disciplina/tópico/concurso/busca/...), SEM
 *   status/dificuldade/fonte/banca e SEM o histórico: responder uma
 *   questão não invalida o pool, só reclassifica/reordena as entradas
 *   (antes, cada resposta revarria o banco inteiro — centenas de ms
 *   por questão no BCB). Até 6 pools (alternar filtros não reconstrói).
 * - Banco visível (getBankQuestions) por identidade das entradas.
 * - Índice id -> questão p/ resolver o histórico (gêmeo de conteúdo,
 *   cooldown de modelo) em O(1) por resposta, mesmo com 50 mil.
 * - Índice de histórico por identidade do mapa de respostas.
 * Banco (re)carregado invalida tudo via invalidateAssembledBank.
 */
interface PoolCacheEntry {
  key: string;
  customQuestions: unknown;
  contestSubjects: unknown;
  /** Versão do registro de quarentena quando o pool foi montado. */
  quarantineVersion: number;
  entries: SelectionEntry[];
  /** Quarentenadas que passariam no filtro-base (contador honesto). */
  quarantined: Question[];
}
const poolCache: PoolCacheEntry[] = [];
/** Identidade estável p/ "sem questões próprias" ( [] novo a cada chamada furava o cache). */
const EMPTY_CUSTOM_QUESTIONS: Question[] = [];
let bankQuestionsCache: {
  customQuestions: unknown;
  contestSubjects: unknown;
  contestId?: string;
  quarantineVersion: number;
  questions: Question[];
} | null = null;
let questionIdIndex: Map<string, Question> | null = null;
const historyIndexCache = new WeakMap<
  object,
  { review: unknown; ctxKey: string; index: HistoryIndex }
>();

function invalidateAssembledBank(): void {
  assembledCurated = null;
  realOrLawRefSet = null;
  poolCache.length = 0;
  bankQuestionsCache = null;
  questionIdIndex = null;
}

function registerCuratedPart(id: CuratedPartId, questions: Question[]): void {
  curatedParts.set(id, questions.map(balanceQuestionOptions));
  invalidateAssembledBank();
}

/** Banco curado montado a partir das partes já carregadas (cacheado). */
function allCuratedQuestions(): Question[] {
  if (!assembledCurated) {
    assembledCurated = CURATED_PART_ORDER.flatMap((id) => curatedParts.get(id) ?? []);
  }
  return assembledCurated;
}

function pdfBookQuestions(): Question[] {
  return [...(curatedParts.get('pdfPortugues') ?? []), ...(curatedParts.get('pdfRlm') ?? [])];
}

/** Identidade de referência (mesma semântica dos antigos .includes()). */
function isRealOrLawQuestion(q: Question): boolean {
  if (!realOrLawRefSet) {
    realOrLawRefSet = new Set([...realExamQuestions, ...vadeLawQuestions, ...pdfBookQuestions()]);
  }
  return realOrLawRefSet.has(q);
}

interface QuestionBankGroupLoader {
  load: () => Promise<void>;
  /** Só Node (verificar): registro síncrono via require. */
  loadSyncNode: () => void;
}

const GROUP_LOADERS: Record<QuestionBankGroupId, QuestionBankGroupLoader> = {
  comum: {
    load: async () => {
      const [portugues, expanded1, expanded2, contestTargeted, additionalTargeted] = await Promise.all([
        import('./portuguesQuestions'),
        import('./expandedCuratedByArea'),
        import('./expandedCuratedPart2'),
        import('./contestTargetedQuestions'),
        import('./additionalTargetedQuestions'),
      ]);
      registerCuratedPart('portugues', portugues.PORTUGUES_QUESTIONS);
      registerCuratedPart(
        'expanded1',
        expanded1.EXPANDED_CURATED_QUESTIONS.map((q, i) => shuffleCuratedDeterministic(q, i))
      );
      registerCuratedPart(
        'expanded2',
        expanded2.EXPANDED_CURATED_PART2.map((q, i) => shuffleCuratedDeterministic(q, i + 101))
      );
      registerCuratedPart('contestTargeted', contestTargeted.CONTEST_TARGETED_QUESTIONS);
      registerCuratedPart('additionalTargeted', additionalTargeted.ADDITIONAL_TARGETED_QUESTIONS);
    },
    loadSyncNode: () => {
      registerCuratedPart('portugues', require('./portuguesQuestions').PORTUGUES_QUESTIONS);
      registerCuratedPart(
        'expanded1',
        require('./expandedCuratedByArea').EXPANDED_CURATED_QUESTIONS.map(
          (q: Question, i: number) => shuffleCuratedDeterministic(q, i)
        )
      );
      registerCuratedPart(
        'expanded2',
        require('./expandedCuratedPart2').EXPANDED_CURATED_PART2.map((q: Question, i: number) =>
          shuffleCuratedDeterministic(q, i + 101)
        )
      );
      registerCuratedPart('contestTargeted', require('./contestTargetedQuestions').CONTEST_TARGETED_QUESTIONS);
      registerCuratedPart(
        'additionalTargeted',
        require('./additionalTargetedQuestions').ADDITIONAL_TARGETED_QUESTIONS
      );
    },
  },
  focado: {
    load: async () => {
      const focused = await import('./focusedStudyAdditions');
      registerCuratedPart('focused', focused.FOCUSED_PRACTICE_QUESTIONS);
    },
    loadSyncNode: () => {
      registerCuratedPart('focused', require('./focusedStudyAdditions').FOCUSED_PRACTICE_QUESTIONS);
    },
  },
  bcb: {
    load: async () => {
      const [bcbTargeted, bcbTreino2, curated, exclusive, qualidade] = await Promise.all([
        import('./bcbTargetedQuestions'),
        import('./bcbQuestoesTreino2'),
        import('./curatedQuestions'),
        import('./bcbSimExclusiveSimulados'),
        import('./bcbQualidadeBanco'),
      ]);
      bcbQualityOverlay = qualidade.aplicarQualidadeBcb;
      registerCuratedPart('bcbTargeted', bcbTargeted.BCB_TARGETED_QUESTIONS);
      registerCuratedPart('bcbTreino2', bcbTreino2.BCB_QUESTOES_TREINO2);
      registerCuratedPart('curated', curated.CURATED_QUESTIONS);
      bcbExclusiveSimulados = exclusive.BCB_EXCLUSIVE_SIMULADOS;
    },
    loadSyncNode: () => {
      registerCuratedPart('bcbTargeted', require('./bcbTargetedQuestions').BCB_TARGETED_QUESTIONS);
      registerCuratedPart('bcbTreino2', require('./bcbQuestoesTreino2').BCB_QUESTOES_TREINO2);
      registerCuratedPart('curated', require('./curatedQuestions').CURATED_QUESTIONS);
      bcbExclusiveSimulados = require('./bcbSimExclusiveSimulados').BCB_EXCLUSIVE_SIMULADOS;
      bcbQualityOverlay = require('./bcbQualidadeBanco').aplicarQualidadeBcb;
    },
  },
  ibge: {
    load: async () => {
      const [verticalized, challenge, bulk, hard, ces, ces2, ces3, ces4, exclusive] = await Promise.all([
        import('./ibgeVerticalizedQuestions'),
        import('./ibgeChallengeQuestions'),
        import('./ibgeBulkQuestions'),
        import('./ibgeHardQuestions'),
        import('./ibgeCesQuestions'),
        import('./ibgeCes2Questions'),
        import('./ibgeCes3Questions'),
        import('./ibgeCes4Questions'),
        import('./ibgeExclusiveSimulados'),
      ]);
      registerCuratedPart('ibgeVerticalized', verticalized.IBGE_VERTICALIZED_QUESTIONS);
      registerCuratedPart('ibgeChallenge', challenge.IBGE_CHALLENGE_QUESTIONS);
      registerCuratedPart('ibgeBulk', bulk.IBGE_BULK_QUESTIONS);
      registerCuratedPart('ibgeHard', hard.IBGE_HARD_QUESTIONS);
      registerCuratedPart('ibgeCes', ces.IBGE_CES_QUESTIONS);
      registerCuratedPart('ibgeCes2', ces2.IBGE_CES2_QUESTIONS);
      registerCuratedPart('ibgeCes3', ces3.IBGE_CES3_QUESTIONS);
      registerCuratedPart('ibgeCes4', ces4.IBGE_CES4_QUESTIONS);
      ibgeExclusiveSimulados = exclusive.IBGE_EXCLUSIVE_SIMULADOS;
    },
    loadSyncNode: () => {
      registerCuratedPart('ibgeVerticalized', require('./ibgeVerticalizedQuestions').IBGE_VERTICALIZED_QUESTIONS);
      registerCuratedPart('ibgeChallenge', require('./ibgeChallengeQuestions').IBGE_CHALLENGE_QUESTIONS);
      registerCuratedPart('ibgeBulk', require('./ibgeBulkQuestions').IBGE_BULK_QUESTIONS);
      registerCuratedPart('ibgeHard', require('./ibgeHardQuestions').IBGE_HARD_QUESTIONS);
      registerCuratedPart('ibgeCes', require('./ibgeCesQuestions').IBGE_CES_QUESTIONS);
      registerCuratedPart('ibgeCes2', require('./ibgeCes2Questions').IBGE_CES2_QUESTIONS);
      registerCuratedPart('ibgeCes3', require('./ibgeCes3Questions').IBGE_CES3_QUESTIONS);
      registerCuratedPart('ibgeCes4', require('./ibgeCes4Questions').IBGE_CES4_QUESTIONS);
      ibgeExclusiveSimulados = require('./ibgeExclusiveSimulados').IBGE_EXCLUSIVE_SIMULADOS;
    },
  },
  iprev: {
    load: async () => {
      const [verticalized, targeted, treino2, exclusive] = await Promise.all([
        import('./iprevVerticalizedQuestions'),
        import('./iprevTargetedQuestions'),
        import('./iprevQuestoesTreino2'),
        import('./iprevSimCadernos'),
      ]);
      registerCuratedPart('iprevVerticalized', verticalized.IPREV_VERTICALIZED_QUESTIONS);
      registerCuratedPart('iprevTargeted', targeted.IPREV_TARGETED_QUESTIONS);
      registerCuratedPart('iprevTreino2', treino2.IPREV_QUESTOES_TREINO2);
      iprevExclusiveSimulados = exclusive.IPREV_EXCLUSIVE_SIMULADOS;
    },
    loadSyncNode: () => {
      registerCuratedPart('iprevVerticalized', require('./iprevVerticalizedQuestions').IPREV_VERTICALIZED_QUESTIONS);
      registerCuratedPart('iprevTargeted', require('./iprevTargetedQuestions').IPREV_TARGETED_QUESTIONS);
      registerCuratedPart('iprevTreino2', require('./iprevQuestoesTreino2').IPREV_QUESTOES_TREINO2);
      iprevExclusiveSimulados = require('./iprevSimCadernos').IPREV_EXCLUSIVE_SIMULADOS;
    },
  },
  'provas-reais': {
    load: async () => {
      const realExams = await import('./realExams');
      realExamQuestions = realExams.REAL_EXAM_QUESTIONS;
      pastExamPapers = realExams.PAST_EXAM_PAPERS;
      invalidateAssembledBank();
    },
    loadSyncNode: () => {
      const realExams = require('./realExams');
      realExamQuestions = realExams.REAL_EXAM_QUESTIONS;
      pastExamPapers = realExams.PAST_EXAM_PAPERS;
      invalidateAssembledBank();
    },
  },
  'pdf-portugues': {
    load: async () => {
      const pdf = await import('./pdfBookPortugues.json');
      registerCuratedPart('pdfPortugues', pdf.default as Question[]);
    },
    loadSyncNode: () => {
      registerCuratedPart('pdfPortugues', require('./pdfBookPortugues.json') as Question[]);
    },
  },
  'pdf-rlm': {
    load: async () => {
      const pdf = await import('./pdfBookRlm.json');
      registerCuratedPart('pdfRlm', pdf.default as Question[]);
    },
    loadSyncNode: () => {
      registerCuratedPart('pdfRlm', require('./pdfBookRlm.json') as Question[]);
    },
  },
  'vade-mecum': {
    load: async () => {
      const law = await import('./lawQuestionGenerator');
      vadeLawQuestions = law.getAllVadeMecumQuestions().map(balanceQuestionOptions);
      invalidateAssembledBank();
    },
    loadSyncNode: () => {
      vadeLawQuestions = require('./lawQuestionGenerator')
        .getAllVadeMecumQuestions()
        .map(balanceQuestionOptions);
      invalidateAssembledBank();
    },
  },
  'geradores-extras': {
    load: async () => {
      const extra = await import('./extraQuestions');
      extraSubjectGenerator = extra.generateExtraSubjectQuestion;
      invalidateAssembledBank();
    },
    loadSyncNode: () => {
      extraSubjectGenerator = require('./extraQuestions').generateExtraSubjectQuestion;
      invalidateAssembledBank();
    },
  },
  secundarios: {
    load: async () => {
      const [humanasGeo, naturezaIngles, oab] = await Promise.all([
        import('./enemAutoraisHumanasGeo'),
        import('./enemItaAutoraisNaturezaIngles'),
        import('./oabAutorais'),
      ]);
      registerCuratedPart('secundarios', [
        ...humanasGeo.ENEM_AUTORAIS_HUMANAS_GEO,
        ...naturezaIngles.ENEM_ITA_AUTORAIS_NATUREZA_INGLES,
        ...oab.OAB_AUTORAIS,
      ]);
    },
    loadSyncNode: () => {
      registerCuratedPart('secundarios', [
        ...require('./enemAutoraisHumanasGeo').ENEM_AUTORAIS_HUMANAS_GEO,
        ...require('./enemItaAutoraisNaturezaIngles').ENEM_ITA_AUTORAIS_NATUREZA_INGLES,
        ...require('./oabAutorais').OAB_AUTORAIS,
      ]);
    },
  },
};

const loadedGroups = new Set<QuestionBankGroupId>();
const loadingGroups = new Map<QuestionBankGroupId, Promise<void>>();

function loadQuestionBankGroup(group: QuestionBankGroupId): Promise<void> {
  if (loadedGroups.has(group)) return Promise.resolve();
  let pending = loadingGroups.get(group);
  if (!pending) {
    pending = GROUP_LOADERS[group]
      .load()
      .then(() => {
        loadedGroups.add(group);
      })
      .finally(() => {
        loadingGroups.delete(group);
      });
    loadingGroups.set(group, pending);
  }
  return pending;
}

/** Baixa (uma vez, com cache em memória) os grupos que o concurso usa. */
export function loadQuestionBankForContest(contestId?: string): Promise<void> {
  return Promise.all(questionBankGroupsForContest(contestId).map(loadQuestionBankGroup)).then(() => undefined);
}

export function isQuestionBankReadyForContest(contestId?: string): boolean {
  return questionBankGroupsForContest(contestId).every((group) => loadedGroups.has(group));
}

let realExamFilteredCache: { source: Question[]; version: number; questions: Question[] } | null =
  null;

/** Questões de provas reais já carregadas (grupo 'provas-reais'), sem as
 * quarentenadas: o caderno de provas reais é uma seleção como outra. */
export function getRealExamQuestions(): Question[] {
  if (quarantinedQuestionCount() === 0) return realExamQuestions;
  const version = quarantineVersion();
  if (
    !realExamFilteredCache ||
    realExamFilteredCache.source !== realExamQuestions ||
    realExamFilteredCache.version !== version
  ) {
    realExamFilteredCache = {
      source: realExamQuestions,
      version,
      questions: realExamQuestions.filter((q) => !isQuarantinedQuestion(q)),
    };
  }
  return realExamFilteredCache.questions;
}

/** Cadernos de provas anteriores já carregados (grupo 'provas-reais'). */
export function getPastExamPapers(): PastExamPaper[] {
  return pastExamPapers;
}

const exclusiveFilteredCache = new WeakMap<
  ExclusiveExam[],
  { version: number; exams: ExclusiveExam[] }
>();

/** Cadernos inéditos do concurso (IBGE/BCB/IPREV), ou [] se não houver pool.
 * Questão quarentenada sai do caderno (o título gravado no histórico usa a
 * contagem real, então o simulado fica honestamente menor até a correção
 * do dado; o verificar reprova a distribuição e força a reposição). */
export function getExclusiveSimuladosForContest(contestId?: string): ExclusiveExam[] {
  const exams =
    contestId === 'ibge-apm-2026'
      ? ibgeExclusiveSimulados
      : contestId === 'bcb-2026'
        ? bcbExclusiveSimulados
        : contestId === 'iprev-ma-2026'
          ? iprevExclusiveSimulados
          : [];
  if (exams.length === 0 || quarantinedQuestionCount() === 0) return exams;
  const version = quarantineVersion();
  const cached = exclusiveFilteredCache.get(exams);
  if (cached && cached.version === version) return cached.exams;
  const filtered = exams.map((exam) => ({
    ...exam,
    questions: exam.questions.filter((q) => !isQuarantinedQuestion(q)),
  }));
  exclusiveFilteredCache.set(exams, { version, exams: filtered });
  return filtered;
}

function generateExtraSubjectQuestion(subjectId: SubjectId, index: number, rng: () => number): Question {
  if (!extraSubjectGenerator) {
    throw new Error(
      `Gerador da disciplina ${subjectId} ainda não carregado: aguarde loadQuestionBankForContest() antes de usar o banco.`
    );
  }
  return extraSubjectGenerator(subjectId, index, rng);
}

declare const require: (id: string) => any;

// Node (verificar/auditoria): a API síncrona precisa do banco completo sem
// await. No navegador `require` não existe e este bloco nunca executa.
if (typeof window === 'undefined' && typeof require === 'function') {
  for (const group of ALL_QUESTION_BANK_GROUPS) {
    GROUP_LOADERS[group].loadSyncNode();
    loadedGroups.add(group);
  }
}

function inferLegacyContestOwner(q: Question): string | undefined {
  const metadata = `${q.banca} ${q.examInfo?.orgao ?? ''} ${q.examInfo?.cargo ?? ''}`.toLowerCase();
  const markers: Array<[string, RegExp]> = [
    ['enem-2026', /\b(enem|inep)\b/i],
    ['ibge-apm-2026', /\bibge\b/i],
    ['bcb-2026', /\b(bcb|banco central)\b/i],
    ['ita-2027', /\bita\b|dcta/i],
    ['oab-exame-ordem', /\boab\b|cfoab/i],
    ['iprev-ma-2026', /iprev|sead-ma/i],
    ['detran-ma-assistente', /detran-ma/i],
    ['tj-ma-tecnico', /tj-ma/i],
    ['mp-ma-tecnico', /mp-ma/i],
    ['tce-ma-tecnico', /tce-ma/i],
    ['inss-tecnico', /\binss\b/i],
    ['bb-escriturario', /banco do brasil/i],
  ];
  const matches = markers.filter(([, marker]) => marker.test(metadata)).map(([id]) => id);
  return matches.length === 1 ? matches[0] : undefined;
}

function isBcbExclusiveLegacy(q: Question): boolean {
  if (q.examInfo?.contestId) return false;
  if (!q.banca.includes('BCB 2026')) return false;
  return /\b(DEINF|DEMAP|DEORF|DESIG|DEPES|DECON|DEPLA|OAM|OGU|LC nº? 179)\b/i.test(
    `${q.statement} ${q.topicTitle}`
  );
}

const HISTORICAL_CONTEST_ALIASES: Record<string, string> = {
  'ibge-historico-2021': 'ibge-apm-2026',
  'historico-ma-estadual': 'iprev-ma-2026',
  'historico-ma-tribunais': 'iprev-ma-2026',
};

const CONTESTS_WITH_BCB_GENERATED_ISOLATION = new Set(['iprev-ma-2026', 'ibge-apm-2026']);

// O tópico dir-6 (Estatuto dos Servidores do Maranhão, Lei nº 6.107/1994) só
// consta dos editais maranhenses. As questões VADE-MA-* não têm contestId nem
// marcador de banca detectável, e vazavam para o BCB (4 questões fora do
// Edital 02/2026) e demais concursos nacionais.
const CONTESTS_WITH_MA_STATUTE = new Set([
  'iprev-ma-2026',
  'tj-ma-tecnico',
  'mp-ma-tecnico',
  'tce-ma-tecnico',
  'detran-ma-assistente',
]);

function isContestOwnerMatch(owner: string, contestId: string): boolean {
  return owner === contestId || HISTORICAL_CONTEST_ALIASES[owner] === contestId;
}

/**
 * Garante que questões explicitamente vinculadas a um concurso incompatível
 * (ex.: ITA, OAB, ENEM, IBGE, BCB) não vazem para outro concurso.
 */
export function isQuestionCompatibleWithContest(q: Question, contestId?: string): boolean {
  if (!contestId) return true;
  if ((q.source === 'propria' || q.source === 'importada') && !q.examInfo?.contestId) return true;
  if (q.topicId === 'dir-6' && !CONTESTS_WITH_MA_STATUTE.has(contestId)) return false;
  // IBGE Recenseador: Matemática e Conhecimentos Técnicos só aceitam questões
  // dos tópicos do edital verticalizado (ibge-rec-*). O banco genérico de
  // "rlm" é lógica proposicional/combinatória/matemática financeira do BCB —
  // fora do edital do Recenseador (naturais, frações, porcentagem, escala...)
  // — e o de ibge_tecnicos genérico (ibge-1..3) é do cargo APM histórico.
  // Português genérico é mantido: o recorte (compreensão, gramática) se
  // sobrepõe ao edital e serve como treino complementar.
  if (
    contestId === 'ibge-apm-2026' &&
    (q.subjectId === 'rlm' || q.subjectId === 'ibge_tecnicos') &&
    !q.topicId.startsWith('ibge-rec-')
  ) {
    return false;
  }
  // Questões paramétricas gerais podem ser adaptadas; itens rotulados como BCB
  // não devem vazar para outros concursos.
  if (q.source === 'gerada' && !q.examInfo?.contestId) {
    if (contestId && CONTESTS_WITH_BCB_GENERATED_ISOLATION.has(contestId) && q.banca.includes('BCB 2026')) return false;
    return true;
  }

  const owner = q.examInfo?.contestId ?? inferLegacyContestOwner(q);
  if (owner) return isContestOwnerMatch(owner, contestId);

  if (contestId !== 'bcb-2026' && isBcbExclusiveLegacy(q)) {
    return false;
  }
  return true;
}

/**
 * Identifica se a questão foi diretamente elaborada/extraída para o concurso ativo.
 */
export function isQuestionDirectlyTargeted(q: Question, contestId?: string): boolean {
  if (!contestId) return false;
  if (q.source === 'propria' || q.source === 'importada') {
    return !q.examInfo?.contestId || isContestOwnerMatch(q.examInfo.contestId, contestId);
  }
  if (q.examInfo?.contestId) return isContestOwnerMatch(q.examInfo.contestId, contestId);
  // Questões paramétricas são material geral de treino, não prova nem item
  // oficialmente direcionado, mesmo depois da contextualização da banca.
  if (q.source === 'gerada') return false;
  const bancaLow = q.banca.toLowerCase();
  if (contestId === 'bcb-2026' && bancaLow.includes('bcb 2026')) return true;
  if (contestId === 'enem-2026' && (bancaLow.includes('enem') || bancaLow.includes('inep'))) return true;
  if (contestId === 'ita-2027' && bancaLow.includes('ita')) return true;
  if (contestId === 'oab-exame-ordem' && bancaLow.includes('oab')) return true;
  if (contestId === 'ibge-apm-2026' && bancaLow.includes('ibge')) return true;
  if (contestId === 'iprev-ma-2026' && (bancaLow.includes('iprev') || bancaLow.includes('sead-ma'))) return true;
  if (contestId === 'detran-ma-assistente' && bancaLow.includes('detran-ma')) return true;
  if (contestId === 'tj-ma-tecnico' && bancaLow.includes('tj-ma')) return true;
  if (contestId === 'mp-ma-tecnico' && bancaLow.includes('mp-ma')) return true;
  if (contestId === 'tce-ma-tecnico' && bancaLow.includes('tce-ma')) return true;
  if (contestId === 'inss-tecnico' && bancaLow.includes('inss')) return true;
  if (contestId === 'bb-escriturario' && bancaLow.includes('banco do brasil')) return true;
  return false;
}

function matchesContestBanca(q: Question, contestBanca?: string): boolean {
  if (!contestBanca) return false;
  const tokens = contestBanca
    .toLowerCase()
    // Sem dividir por espaços, "FGV Conhecimento" virava um token único que
    // nunca casava com banca "FGV" das questões — a camada "mesma banca"
    // ficava praticamente vazia.
    .split(/[\s/(,•]+/)
    .map((s) => s.trim())
    .filter(
      (s) =>
        s.length >= 3 &&
        !['fundação', 'carlos', 'chagas', 'conhecimento', 'exame', 'unificado', 'mec', 'instituto'].includes(s)
    );
  const qBanca = q.banca.toLowerCase();
  return tokens.some((tok) => qBanca.includes(tok));
}

function contextualizeGeneratedQuestion(
  q: Question,
  contestId?: string,
  contestName?: string,
  contestBanca?: string
): Question {
  if (q.source !== 'gerada' || !contestId || contestId === 'bcb-2026') return q;
  if (contestId && CONTESTS_WITH_BCB_GENERATED_ISOLATION.has(contestId) && q.banca.includes('BCB 2026')) return q;
  const shortName = (contestName ?? contestId).split('—')[0].split('(')[0].trim();
  const shortBanca = (contestBanca ?? 'Banca').split('/')[0].split('(')[0].trim();

  const updatedBanca = q.banca.includes('BCB 2026')
    ? `Motor ${shortBanca} • ${shortName}`
    : q.banca;

  const updatedStatement = q.statement
    .replace(/\bDEINF\s*\([^)]*\)/g, 'unidade de TI do órgão')
    .replace(/\bDEMAP\s*\([^)]*\)/g, 'unidade de infraestrutura do órgão')
    .replace(/\bDEORF\s*\([^)]*\)/g, 'unidade administrativa do órgão')
    .replace(/\bDESIG\s*\([^)]*\)/g, 'unidade de segurança institucional')
    .replace(/\bDEPES\s*\([^)]*\)/g, 'unidade de gestão de pessoas')
    .replace(/\bDECON\s*\([^)]*\)/g, 'unidade de contabilidade do órgão')
    .replace(/\bDEPLA\s*\([^)]*\)/g, 'unidade de planejamento do órgão')
    .replace(/\bdo Banco Central\b/gi, `de ${shortName}`)
    .replace(/\bda BCB\b/g, `de ${shortName}`)
    .replace(/\bno BCB\b/g, `em ${shortName}`)
    .replace(/\bBCB\b/g, shortName);

  if (updatedBanca === q.banca && updatedStatement === q.statement) return q;
  return { ...q, banca: updatedBanca, statement: updatedStatement };
}

/**
 * Motor Determinístico Offline de Questões — Multi-Concurso (Maranhão + IBGE + BCB + ENEM + ITA + OAB)
 * 1.200 índices por disciplina; só as questões sem repetição são exibidas e contadas
 * + questões editoriais curadas + questões de Provas Reais (FGV, FCC, Cebraspe, Cesgranrio, IBFC, ENEM, ITA, OAB) + próprias.
 */
export const GENERATED_PER_SUBJECT = 1200;

const SUBJECT_PREFIX: Record<SubjectId, string> = {
  portugues: 'PT',
  rlm: 'RLM',
  tecnologia: 'TEC',
  cidadania: 'CID',
  direito: 'DIR',
  gestao_publica: 'GP',
  gestao_pessoas: 'GPE',
  logistica_patrimonial: 'LOG',
  orcamentaria_financeira: 'GOF',
  seguranca_institucional: 'SEG',
  previdenciario: 'PREV',
  historia_geo_ma: 'MA',
  conhecimentos_bancarios: 'CB',
  penal_processual: 'PCP',
  controle_externo: 'CE',
  legislacao_transito: 'TR',
  ibge_tecnicos: 'IBGE',
  geografia_geral: 'GEO',
  fisica: 'FIS',
  quimica: 'QUI',
  biologia: 'BIO',
  humanas_filosofia: 'HUM',
  ingles: 'ING',
  matematica_ita: 'ITAM',
  oab_etica: 'OABE',
  oab_privado: 'OABP',
  oab_trabalho_trib: 'OABT',
};

const PREFIX_TO_SUBJECT: Record<string, SubjectId> = Object.fromEntries(
  Object.entries(SUBJECT_PREFIX).map(([k, v]) => [v, k as SubjectId])
) as Record<string, SubjectId>;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(rng: () => number, arr: readonly T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

function intRange(rng: () => number, min: number, max: number): number {
  return min + Math.floor(rng() * (max - min + 1));
}

/**
 * Monta 4 distratores distintos do gabarito e entre si. Questões paramétricas
 * DEVEM passar `fallbacks`: sem eles, uma colisão numérica entre distratores
 * (ex.: média+1 == mediana+2) fazia o shuffleWithCorrect completar as
 * alternativas com o filler "Nenhuma das afirmações anteriores (n)" — lixo
 * que aparecia em 184 variantes únicas das disciplinas do BCB.
 */
function uniqueDistractors(correct: string, candidates: string[], fallbacks: string[] = []): string[] {
  const out: string[] = [];
  for (const candidate of [...candidates, ...fallbacks]) {
    if (candidate !== correct && !out.includes(candidate)) out.push(candidate);
    if (out.length === 4) break;
  }
  return out;
}

function shuffleWithCorrect(
  rng: () => number,
  correct: string,
  distractors: string[]
): { options: [string, string, string, string, string]; correctIndex: number } {
  const uniqueDistractors: string[] = [];
  for (const d of distractors) {
    if (d !== correct && !uniqueDistractors.includes(d)) {
      uniqueDistractors.push(d);
    }
    if (uniqueDistractors.length === 4) break;
  }
  // Rede de segurança apenas: os geradores do BCB passam fallbacks via
  // uniqueDistractors e não devem mais cair aqui.
  while (uniqueDistractors.length < 4) {
    uniqueDistractors.push(`Nenhuma das afirmações anteriores (${uniqueDistractors.length + 1}).`);
  }
  const items = [correct, ...uniqueDistractors];
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  const correctIndex = items.indexOf(correct);
  return {
    options: items as [string, string, string, string, string],
    correctIndex,
  };
}

function fmtBRL(n: number): string {
  return `R$ ${n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function fmtPct(n: number): string {
  return `${n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
}

const NAMES = [
  'Ana', 'Bruno', 'Carla', 'Daniel', 'Eduarda', 'Felipe', 'Gabriela', 'Henrique',
  'Isabela', 'João', 'Larissa', 'Marcos', 'Natália', 'Otávio', 'Patrícia', 'Rafael',
  'Sabrina', 'Thiago', 'Vanessa', 'Wagner',
];

const BCB_UNITS = [
  'Sede em Brasília/DF',
  'Gerência Administrativa em São Paulo/SP',
  'Unidade Regional no Rio de Janeiro/RJ',
  'Representação em Belo Horizonte/MG',
  'Unidade de Suporte em Porto Alegre/RS',
  'Regional de Recife/PE',
  'Unidade de Curitiba/PR',
  'Regional de Salvador/BA',
  'Unidade de Fortaleza/CE',
  'Regional de Belém/PA',
];

// ---------- 1. RLM & MATEMÁTICA FINANCEIRA ----------
function genRLM(index: number, rng: () => number): Question {
  const id = `GEN-RLM-${String(index + 1).padStart(4, '0')}`;
  const kind = index % 10;
  const unit = pick(rng, BCB_UNITS);
  const name = pick(rng, NAMES);

  if (kind === 0) {
    // Juros Simples
    const C = intRange(rng, 2, 40) * 500;
    const rate = intRange(rng, 1, 6);
    const months = intRange(rng, 3, 18);
    const J = C * (rate / 100) * months;
    const M = C + J;
    const askMontante = index % 20 < 10;
    const correct = askMontante ? fmtBRL(M) : fmtBRL(J);
    const correctValue = askMontante ? M : J;
    const distractors = uniqueDistractors(
      correct,
      askMontante
        ? [fmtBRL(M + C * (rate / 100)), fmtBRL(M - C * (rate / 100)), fmtBRL(C * Math.pow(1 + rate / 100, months)), fmtBRL(J)]
        : [fmtBRL(J + C * (rate / 100)), fmtBRL(J - C * (rate / 100)), fmtBRL(M), fmtBRL(J * 1.1)],
      [fmtBRL(correctValue * 1.2), fmtBRL(correctValue * 0.8), fmtBRL(C)]
    );
    const { options, correctIndex } = shuffleWithCorrect(rng, correct, distractors);
    return {
      id,
      subjectId: 'rlm',
      topicId: 'rlm-4',
      topicTitle: 'Juros, taxas, descontos e séries de pagamentos',
      difficulty: 'facil',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Um capital de ${fmtBRL(C)} foi aplicado em regime de juros simples à taxa de ${rate}% ao mês durante ${months} meses. Qual é o valor ${askMontante ? 'do montante acumulado' : 'dos juros produzidos'} ao final desse prazo?`,
      options,
      correctIndex,
      explanation: `Em juros simples: J = C × i × t = ${fmtBRL(C)} × ${rate}% × ${months} = ${fmtBRL(J)}. Montante M = C + J = ${fmtBRL(M)}.`,
    };
  }

  if (kind === 1) {
    // Juros Compostos (2 ou 3 períodos)
    const C = intRange(rng, 1, 25) * 1000;
    const rate = pick(rng, [2, 4, 5, 10]);
    const t = pick(rng, [2, 3]);
    const M = Math.round(C * Math.pow(1 + rate / 100, t) * 100) / 100;
    const simpleM = C * (1 + (rate / 100) * t);
    const correct = fmtBRL(M);
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      uniqueDistractors(
        correct,
        [
          fmtBRL(simpleM),
          fmtBRL(Math.round(M * 1.02 * 100) / 100),
          fmtBRL(Math.round(M * 0.98 * 100) / 100),
          fmtBRL(Math.round((M - C) * 100) / 100),
        ],
        [fmtBRL(Math.round(M * 1.05 * 100) / 100), fmtBRL(C)]
      )
    );
    return {
      id,
      subjectId: 'rlm',
      topicId: 'rlm-4',
      topicTitle: 'Juros, taxas, descontos e séries de pagamentos',
      difficulty: 'medio',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `${name} aplicou ${fmtBRL(C)} a juros compostos de ${rate}% ao período por ${t} períodos consecutivos. O montante resgatado ao término da aplicação foi:`,
      options,
      correctIndex,
      explanation: `No regime composto: M = C × (1 + i)^t = ${fmtBRL(C)} × (1 + ${rate / 100})^${t} = ${fmtBRL(M)}. (Observe que em juros simples seria ${fmtBRL(simpleM)}.)`,
    };
  }

  if (kind === 2) {
    // Sistema SAC — prestação k
    const n = pick(rng, [10, 12, 20, 24]);
    const A = intRange(rng, 2, 15) * 500;
    const PV = A * n;
    const i = pick(rng, [1, 1.5, 2, 2.5, 3]);
    const k = intRange(rng, 2, Math.min(8, n));
    const sdAntes = PV - (k - 1) * A;
    const jurosK = Math.round(sdAntes * (i / 100) * 100) / 100;
    const prestK = Math.round((A + jurosK) * 100) / 100;
    const correct = fmtBRL(prestK);
    // A + PV*i (1ª prestação) colidia com prestK + A*i quando k = 2; a
    // amortização isolada (A) é distrator sempre distinto dos demais.
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      uniqueDistractors(
        correct,
        [fmtBRL(prestK + A * (i / 100)), fmtBRL(prestK - A * (i / 100)), fmtBRL(A), fmtBRL(jurosK)],
        [fmtBRL(prestK + 2 * A * (i / 100)), fmtBRL(A + PV * (i / 100))]
      )
    );
    return {
      id,
      subjectId: 'rlm',
      topicId: 'rlm-5',
      topicTitle: 'Sistemas de amortização, VPL/TIR e inflação',
      difficulty: 'dificil',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Um empréstimo de ${fmtBRL(PV)} foi contratado pelo Sistema de Amortização Constante (SAC) em ${n} parcelas mensais, com taxa de juros de ${i}% ao mês e sem carência. Qual o valor da ${k}ª prestação?`,
      options,
      correctIndex,
      explanation: `No SAC: Amortização constante A = ${fmtBRL(PV)} / ${n} = ${fmtBRL(A)}. Saldo devedor antes da ${k}ª parcela = ${fmtBRL(PV)} − ${k - 1} × ${fmtBRL(A)} = ${fmtBRL(sdAntes)}. Juros = ${i}% × ${fmtBRL(sdAntes)} = ${fmtBRL(jurosK)}. Prestação = A + J = ${fmtBRL(prestK)}.`,
    };
  }

  if (kind === 3) {
    // Desconto Comercial Simples (por fora)
    const N = intRange(rng, 4, 40) * 500;
    const d = pick(rng, [1.5, 2, 2.5, 3, 4]);
    const t = intRange(rng, 2, 6);
    const D = Math.round(N * (d / 100) * t * 100) / 100;
    const A = Math.round((N - D) * 100) / 100;
    const correct = fmtBRL(A);
    const rationalA = Math.round((N / (1 + (d / 100) * t)) * 100) / 100;
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      uniqueDistractors(
        correct,
        [fmtBRL(D), fmtBRL(rationalA), fmtBRL(A + N * (d / 100)), fmtBRL(A - N * (d / 100))],
        [fmtBRL(A * 1.05), fmtBRL(N)]
      )
    );
    return {
      id,
      subjectId: 'rlm',
      topicId: 'rlm-4',
      topicTitle: 'Juros, taxas, descontos e séries de pagamentos',
      difficulty: 'medio',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Um título de valor nominal ${fmtBRL(N)} foi descontado ${t} meses antes do vencimento sob o regime de desconto comercial simples (por fora) à taxa de ${d}% ao mês. O valor atual líquido recebido na operação foi:`,
      options,
      correctIndex,
      explanation: `No desconto comercial simples (por fora): D = N × d × t = ${fmtBRL(N)} × ${d}% × ${t} = ${fmtBRL(D)}. Valor atual A = N − D = ${fmtBRL(A)}.`,
    };
  }

  if (kind === 4) {
    // Equação de Fisher (Taxa Real)
    const inflacao = pick(rng, [4, 5, 6, 8, 10]);
    const real = pick(rng, [5, 6, 8, 10, 12, 15]);
    const aparente = Math.round(((1 + real / 100) * (1 + inflacao / 100) - 1) * 10000) / 100;
    const correct = fmtPct(real);
    // aparente − inflação = real + real×inflação/100 (até real+1,5 nos
    // parâmetros usados); real±2 e a própria aparente nunca colidem com ele.
    const { options, correctIndex } = shuffleWithCorrect(rng, correct, [
      fmtPct(Math.round((aparente - inflacao) * 100) / 100),
      fmtPct(real + 2),
      fmtPct(real - 2),
      fmtPct(aparente),
    ]);
    return {
      id,
      subjectId: 'rlm',
      topicId: 'rlm-5',
      topicTitle: 'Sistemas de amortização, VPL/TIR e inflação',
      difficulty: 'dificil',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Em determinado exercício financeiro, um investimento rendeu taxa aparente de ${fmtPct(aparente)}, enquanto a inflação acumulada no período foi de ${fmtPct(inflacao)}. A taxa real de rentabilidade obtida foi de:`,
      options,
      correctIndex,
      explanation: `Pela relação de Fisher: (1 + i_aparente) = (1 + i_real) × (1 + inflação). Logo, 1 + i_real = ${(1 + aparente / 100).toFixed(4)} / ${(1 + inflacao / 100).toFixed(2)} = ${(1 + real / 100).toFixed(2)} ⇒ i_real = ${fmtPct(real)}.`,
    };
  }

  if (kind === 5) {
    // Lógica Proposicional — Equivalências e Negações
    const pairs: [string, string, string, string][] = [
      ['o empenho foi emitido', 'o empenho não foi emitido', 'o contrato está vigente', 'o contrato não está vigente'],
      ['a auditoria detectou falha', 'a auditoria não detectou falha', 'o processo será revisado', 'o processo não será revisado'],
      ['o servidor concluiu o curso', 'o servidor não concluiu o curso', 'a equipe atingiu a meta', 'a equipe não atingiu a meta'],
      ['o backup foi validado', 'o backup não foi validado', 'o sistema permanece disponível', 'o sistema não permanece disponível'],
      ['o edital foi publicado', 'o edital não foi publicado', 'as inscrições estão abertas', 'as inscrições não estão abertas'],
      ['a licitação foi homologada', 'a licitação não foi homologada', 'o fornecedor será convocado', 'o fornecedor não será convocado'],
    ];
    const [p, np, q, nq] = pick(rng, pairs);
    const mode = index % 3;
    if (mode === 0) {
      const correct = `Se ${nq}, então ${np}.`;
      const { options, correctIndex } = shuffleWithCorrect(rng, correct, [
        `Se ${np}, então ${nq}.`,
        `Se ${q}, então ${p}.`,
        `${p} e ${nq}.`,
        `${np} e ${q}.`,
      ]);
      return {
        id,
        subjectId: 'rlm',
        topicId: 'rlm-1',
        topicTitle: 'Lógica proposicional, equivalências e negações',
        difficulty: 'medio',
        source: 'gerada',
        banca: 'Motor FGV • BCB 2026',
        statement: `Uma proposição logicamente equivalente à condicional "Se ${p}, então ${q}" é:`,
        options,
        correctIndex,
        explanation: `A equivalência contrapositiva da condicional (P → Q) consiste em inverter e negar ambas as proposições: (~Q → ~P), isto é, "Se ${nq}, então ${np}".`,
      };
    }
    if (mode === 1) {
      const correct = `${p[0].toUpperCase() + p.slice(1)} e ${nq}.`;
      const { options, correctIndex } = shuffleWithCorrect(rng, correct, [
        `Se ${np}, então ${nq}.`,
        `${np[0].toUpperCase() + np.slice(1)} ou ${q}.`,
        `${np[0].toUpperCase() + np.slice(1)} e ${nq}.`,
        `Se ${p}, então ${nq}.`,
      ]);
      return {
        id,
        subjectId: 'rlm',
        topicId: 'rlm-1',
        topicTitle: 'Lógica proposicional, equivalências e negações',
        difficulty: 'facil',
        source: 'gerada',
        banca: 'Motor FGV • BCB 2026',
        statement: `A negação lógica da proposição "Se ${p}, então ${q}" é corretamente expressa por:`,
        options,
        correctIndex,
        explanation: `A negação de uma condicional ~(P → Q) equivale a (P ∧ ~Q): mantém-se o antecedente ("${p}") E nega-se o consequente ("${nq}").`,
      };
    }
    const correct = `${np[0].toUpperCase() + np.slice(1)} ou ${nq}.`;
    const { options, correctIndex } = shuffleWithCorrect(rng, correct, [
      `${np[0].toUpperCase() + np.slice(1)} e ${nq}.`,
      `${p[0].toUpperCase() + p.slice(1)} ou ${nq}.`,
      `Se ${p}, então ${nq}.`,
      `${np[0].toUpperCase() + np.slice(1)} ou ${q}.`,
    ]);
    return {
      id,
      subjectId: 'rlm',
      topicId: 'rlm-1',
      topicTitle: 'Lógica proposicional, equivalências e negações',
      difficulty: 'facil',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Aplicando as Leis de De Morgan, a negação da proposição composta "${p[0].toUpperCase() + p.slice(1)} e ${q}" é:`,
      options,
      correctIndex,
      explanation: `Pela 1ª Lei de De Morgan, ~(P ∧ Q) ≡ (~P ∨ ~Q): nega-se cada proposição simples e troca-se o conectivo "e" por "ou".`,
    };
  }

  if (kind === 6) {
    // Análise Combinatória (Combinação de comissão)
    const n = intRange(rng, 6, 12);
    const k = pick(rng, [2, 3, 4]);
    const fact = (x: number): number => (x <= 1 ? 1 : x * fact(x - 1));
    const comb = Math.round(fact(n) / (fact(k) * fact(n - k)));
    const arr = Math.round(fact(n) / fact(n - k));
    const correct = `${comb} maneiras`;
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      uniqueDistractors(
        correct,
        [`${arr} maneiras`, `${comb + n} maneiras`, `${Math.max(1, comb - k)} maneiras`, `${n * k} maneiras`],
        [`${comb + 2 * k} maneiras`, `${comb * 2} maneiras`, `${n + k} maneiras`]
      )
    );
    return {
      id,
      subjectId: 'rlm',
      topicId: 'rlm-3',
      topicTitle: 'Combinatória, probabilidade, conjuntos e estatística',
      difficulty: 'medio',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Na ${unit}, há ${n} técnicos habilitados e deseja-se formar uma comissão de inventário com ${k} membros, sem distinção de cargos entre eles. De quantas maneiras distintas essa comissão pode ser formada?`,
      options,
      correctIndex,
      explanation: `Como a ordem de escolha não altera a comissão, trata-se de Combinação Simples: C(${n},${k}) = ${n}! / (${k}! × ${n - k}!) = ${comb} maneiras.`,
    };
  }

  if (kind === 7) {
    // Conjuntos / Diagrama de Venn
    const onlyA = intRange(rng, 10, 40);
    const onlyB = intRange(rng, 10, 40);
    const both = intRange(rng, 6, 25);
    const none = intRange(rng, 4, 18);
    const total = onlyA + onlyB + both + none;
    const A = onlyA + both;
    const B = onlyB + both;
    const correct = `${both} servidores`;
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      uniqueDistractors(
        correct,
        [
          `${both + none} servidores`,
          `${Math.max(1, both - 4)} servidores`,
          `${onlyA} servidores`,
          `${onlyB} servidores`,
        ],
        [`${both + 5} servidores`, `${both + 10} servidores`, `${total} servidores`]
      )
    );
    return {
      id,
      subjectId: 'rlm',
      topicId: 'rlm-3',
      topicTitle: 'Combinatória, probabilidade, conjuntos e estatística',
      difficulty: 'facil',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Em um levantamento com ${total} servidores da ${unit}, constatou-se que ${A} dominam planilhas avançadas, ${B} dominam SQL e ${none} não dominam nenhuma dessas duas ferramentas. Quantos servidores dominam ambas as ferramentas?`,
      options,
      correctIndex,
      explanation: `União = ${total} − ${none} = ${total - none}. Logo, Interseção = ${A} + ${B} − ${total - none} = ${both} servidores.`,
    };
  }

  if (kind === 8) {
    // Estatística: Média e Mediana
    const base = intRange(rng, 10, 35);
    const nums = [base, base + 2, base + 5, base + 8, base + 15];
    const sum = nums.reduce((a, b) => a + b, 0);
    const mean = sum / 5;
    const median = nums[2];
    const askMean = Math.floor(index / 10) % 2 === 0;
    const correct = askMean ? `${mean.toLocaleString('pt-BR')}` : `${median.toLocaleString('pt-BR')}`;
    // mean = base+6 e median = base+5: os distratores antigos (mean+1 e
    // median+2) eram sempre iguais. A outra medida de tendência central e
    // valores da própria série são distratores plausíveis e distintos.
    const { options, correctIndex } = shuffleWithCorrect(rng, correct, [
      `${(askMean ? median : mean).toLocaleString('pt-BR')}`,
      `${nums[3].toLocaleString('pt-BR')}`,
      `${nums[1].toLocaleString('pt-BR')}`,
      `${nums[4].toLocaleString('pt-BR')}`,
    ]);
    return {
      id,
      subjectId: 'rlm',
      topicId: 'rlm-3',
      topicTitle: 'Combinatória, probabilidade, conjuntos e estatística',
      difficulty: 'facil',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Durante cinco dias úteis, uma equipe de protocolo registrou os seguintes volumes diários de processos: ${nums[3]}, ${nums[0]}, ${nums[4]}, ${nums[1]} e ${nums[2]}. Qual é a ${askMean ? 'média aritmética' : 'mediana'} dessa distribuição?`,
      options,
      correctIndex,
      explanation: `Ordenando os dados: [${nums.join(', ')}]. Soma = ${sum}, logo Média = ${sum}/5 = ${mean}. O elemento central (3º de 5) é a Mediana = ${median}.`,
    };
  }

  // kind === 9: Sequência Lógica / Ciclos (Dias da semana)
  const days = ['segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado', 'domingo'];
  const startIdx = intRange(rng, 0, 6);
  const offset = intRange(rng, 25, 250);
  const endIdx = (startIdx + offset) % 7;
  const correct = days[endIdx][0].toUpperCase() + days[endIdx].slice(1);
  // Distratores rotacionados a partir do dia correto (antes eram sempre os
  // 4 primeiros dias da semana, padrão explorável e sem sábado/domingo).
  const { options, correctIndex } = shuffleWithCorrect(
    rng,
    correct,
    [1, 2, 3, 5].map((step) => {
      const d = days[(endIdx + step) % 7];
      return d[0].toUpperCase() + d.slice(1);
    })
  );
  return {
    id,
    subjectId: 'rlm',
    topicId: 'rlm-2',
    topicTitle: 'Argumentação lógica e raciocínio quantitativo',
    difficulty: 'facil',
    source: 'gerada',
    banca: 'Motor FGV • BCB 2026',
    statement: `Se um procedimento administrativo foi protocolado em uma ${days[startIdx]} e tem prazo corrido de exatamente ${offset} dias, em qual dia da semana encerrar-se-á o prazo?`,
    options,
    correctIndex,
    explanation: `Os dias da semana formam ciclo de 7. Dividindo ${offset} por 7, obtemos resto ${offset % 7}. Avançando ${offset % 7} dia(s) a partir de ${days[startIdx]}, chegamos em ${correct}.`,
  };
}

// ---------- 2. LÍNGUA PORTUGUESA ----------
// Frases autorais por conector: a versão anterior combinava qualquer conector
// com qualquer par de orações e gerava períodos sem sentido ou agramaticais
// (ex.: "A fim de que os servidores passassem por capacitação, o índice
// cairia"; "Consoante os controles foram aprimorados, ...", pois consoante é
// preposição; "Malgrado os controles fossem aprimorados, ...").
const PT_CONNECTORS: { conn: string; type: string; syn: string; wrong: string[]; sentences: [string, string] }[] = [
  {
    conn: 'embora', type: 'concessão', syn: 'conquanto', wrong: ['portanto', 'visto que', 'caso', 'conforme'],
    sentences: [
      'Embora o orçamento tenha sido contingenciado, os serviços essenciais permaneceram ativos',
      'Embora a demanda por atendimento tenha crescido, o prazo médio de resposta foi reduzido',
    ],
  },
  {
    conn: 'porquanto', type: 'causa/explicação', syn: 'visto que', wrong: ['todavia', 'embora', 'a fim de que', 'ainda que'],
    sentences: [
      'Os serviços essenciais permaneceram ativos, porquanto a unidade priorizou as despesas indispensáveis',
      'O prazo médio de resposta foi reduzido, porquanto as escalas de atendimento foram reorganizadas',
    ],
  },
  {
    conn: 'todavia', type: 'adversidade/oposição', syn: 'entretanto', wrong: ['portanto', 'porque', 'consoante', 'para que'],
    sentences: [
      'O orçamento foi contingenciado; todavia, os serviços essenciais permaneceram ativos',
      'A demanda cresceu no trimestre; todavia, o prazo médio de resposta foi reduzido',
    ],
  },
  {
    conn: 'portanto', type: 'conclusão', syn: 'logo', wrong: ['contudo', 'embora', 'enquanto', 'salvo se'],
    sentences: [
      'Os controles foram aprimorados e os prazos passaram a ser monitorados; portanto, o índice de inconformidades caiu',
      'Houve contingenciamento e priorização das despesas essenciais; portanto, os serviços indispensáveis foram preservados',
    ],
  },
  {
    conn: 'a fim de que', type: 'finalidade', syn: 'para que', wrong: ['posto que', 'visto que', 'entretanto', 'destarte'],
    sentences: [
      'A unidade reorganizou as escalas a fim de que o atendimento ao público não fosse interrompido',
      'Os dados foram anonimizados a fim de que o relatório pudesse ser publicado em conformidade com a LGPD',
    ],
  },
  {
    conn: 'consoante', type: 'conformidade', syn: 'conforme', wrong: ['malgrado', 'porquanto', 'contudo', 'logo'],
    sentences: [
      'Consoante o plano de continuidade, os serviços essenciais permaneceram ativos durante o contingenciamento',
      'Consoante as orientações da chefia, os prazos de resposta passaram a ser monitorados diariamente',
    ],
  },
  {
    conn: 'malgrado', type: 'concessão', syn: 'não obstante', wrong: ['por conseguinte', 'porquanto', 'caso', 'segundo'],
    sentences: [
      'Malgrado o contingenciamento orçamentário, os serviços essenciais permaneceram ativos',
      'Malgrado o crescimento da demanda, o prazo médio de resposta foi reduzido',
    ],
  },
  {
    conn: 'destarte', type: 'conclusão', syn: 'por conseguinte', wrong: ['conquanto', 'todavia', 'à medida que', 'já que'],
    sentences: [
      'Os controles foram aprimorados e os prazos monitorados; destarte, reduziu-se o índice de inconformidades',
      'A unidade priorizou as despesas essenciais; destarte, os serviços indispensáveis foram preservados',
    ],
  },
  {
    conn: 'à medida que', type: 'proporção', syn: 'à proporção que', wrong: ['ainda que', 'portanto', 'todavia', 'visto que'],
    sentences: [
      'À medida que os controles internos foram aprimorados, o índice de inconformidades caiu',
      'À medida que a demanda por atendimento crescia, a unidade ampliava as escalas de serviço',
    ],
  },
  {
    conn: 'caso', type: 'condição', syn: 'desde que', wrong: ['embora', 'porquanto', 'entretanto', 'logo'],
    sentences: [
      'Caso o contingenciamento persista, a unidade reduzirá as despesas administrativas não essenciais',
      'Caso a demanda continue a crescer, novas escalas de atendimento serão organizadas',
    ],
  },
];

const PT_REGENCIA: { fraseCorreta: string; regra: string; erradas: string[] }[] = [
  {
    fraseCorreta: 'O técnico assistiu à apresentação do relatório orçamentário com atenção.',
    regra: '"Assistir" no sentido de presenciar/ver é verbo transitivo indireto e exige preposição "a".',
    erradas: [
      'O técnico assistiu a apresentação do relatório orçamentário com atenção.',
      'O técnico obedeceu as normas de segurança institucional.',
      'O servidor preferiu o trabalho presencial do que o híbrido.',
      'A chefia procedeu o arquivamento imediato do processo.',
    ],
  },
  {
    fraseCorreta: 'O projeto visa à modernização dos controles internos da autarquia.',
    regra: '"Visar" no sentido de objetivar/almejar é transitivo indireto e exige preposição "a" (com crase antes de substantivo feminino definido).',
    erradas: [
      'O projeto visa a modernização dos controles internos da autarquia.',
      'Os candidatos aspiram o cargo público federal com dedicação.',
      'O departamento implicou em atrasos na liquidação da despesa.',
      'O diretor simpatizou a proposta da equipe técnica.',
    ],
  },
  {
    fraseCorreta: 'O edital implicou mudanças relevantes no conteúdo de Letramento em Tecnologia.',
    regra: '"Implicar" no sentido de acarretar/produzir consequência é verbo transitivo direto (dispensa a preposição "em").',
    erradas: [
      'O edital implicou em mudanças relevantes no conteúdo programático.',
      'O servidor chegou no prédio da sede antes das oito horas.',
      'O servidor obedeceu o regulamento interno de segurança da informação.',
      'A comissão namorou com a ideia de ampliar o prazo.',
    ],
  },
  {
    fraseCorreta: 'A equipe preferiu a análise preventiva à correção emergencial.',
    regra: '"Preferir" rege objeto direto e objeto indireto introduzido por "a" (jamais "do que", nem intensificadores como "mais").',
    erradas: [
      'A equipe preferiu mais a análise preventiva do que a emergencial.',
      'Os auditores foram no arquivo permanente consultar o documento.',
      'O servidor esqueceu do protocolo exigido pela portaria.',
      'Os técnicos aspiraram os cargos de chefia sem processo seletivo interno.',
    ],
  },
  {
    fraseCorreta: 'O servidor esqueceu-se de anexar o termo de referência ao processo.',
    regra: 'Os verbos "esquecer" e "lembrar", quando pronominais (esquecer-se / lembrar-se), exigem a preposição "de".',
    erradas: [
      'O servidor esqueceu de anexar o termo de referência ao processo.',
      'O servidor esqueceu-se o termo de referência na mesa.',
      'A equipe procedeu o levantamento patrimonial anual.',
      'A equipe assistiu o treinamento de segurança sem registrar a presença.',
    ],
  },
];

const PT_CRASE: { correta: string; explicacao: string; incorretas: string[] }[] = [
  {
    correta: 'O atendimento presencial funciona das 9h às 17h na unidade regional.',
    explicacao: 'Antes de horas exatas determinadas, ocorre crase obrigatória ("às 17h").',
    incorretas: [
      'O relatório será entregue à partir da próxima segunda-feira.',
      'Encaminhou-se a solicitação à Vossa Excelência.',
      'Os técnicos ficaram frente à frente durante a auditoria.',
      'O manual destina-se à qualquer servidor interessado.',
    ],
  },
  {
    correta: 'A norma aplica-se àquela unidade administrativa e às demais coordenações.',
    explicacao: 'O verbo "aplicar-se" exige preposição "a", que se funde com o "a" inicial de "aquela" ("àquela") e com o artigo "as" ("às").',
    incorretas: [
      'O servidor dirigiu-se à Brasília para a posse.',
      'A comissão começou à analisar os recursos ontem.',
      'O contrato foi firmado à prazo de doze meses.',
      'Entregaram os crachás à todos os empossados.',
    ],
  },
  {
    correta: 'A equipe elaborou um parecer à luz da Lei de Responsabilidade Fiscal.',
    explicacao: 'Locuções prepositivas femininas ("à luz de", "à medida que", "à frente de") levam acento indicativo de crase.',
    incorretas: [
      'O documento foi redigido à lápis pelo estagiário.',
      'A proposta foi submetida à uma revisão minuciosa.',
      'O parecer refere-se à pessoas jurídicas de direito privado.',
      'A diretoria viajou à serviço para Curitiba.',
    ],
  },
];

const PT_PARONIMOS: [string, string, string, string][] = [
  ['retificar', 'corrigir ou emendar um erro', 'ratificar', 'confirmar ou validar'],
  ['iminente', 'que está prestes a acontecer', 'eminente', 'ilustre, elevado ou notável'],
  ['deferir', 'atender ou conceder um requerimento', 'diferir', 'adiar ou apresentar diferença'],
  ['mandado', 'ordem judicial escrita', 'mandato', 'procuração ou período de exercício político/administrativo'],
  ['cessão', 'ato de ceder ou transferir', 'sessão', 'reunião ou período de funcionamento'],
  ['discriminar', 'distinguir, diferenciar ou especificar', 'descriminar', 'retirar o caráter criminoso de uma conduta'],
  ['infligir', 'aplicar pena ou castigo', 'infringir', 'violar ou transgredir uma norma'],
  ['prescrever', 'ordenar, preceituar ou perder validade pelo tempo', 'proscrever', 'banir, proibir ou abolir'],
];

function genPortugues(index: number, rng: () => number): Question {
  const id = `GEN-PT-${String(index + 1).padStart(4, '0')}`;
  const kind = index % 5;
  const unit = pick(rng, BCB_UNITS);

  if (kind === 0) {
    const item = pick(rng, PT_CONNECTORS);
    const period = pick(rng, item.sentences);
    const askType = index % 2 === 0;
    const correct = askType
      ? `Expressa relação semântica de ${item.type} e pode ser substituído por "${item.syn}".`
      : item.syn[0].toUpperCase() + item.syn.slice(1);
    const allTypes = [
      'concessão', 'conclusão', 'causa/explicação', 'adversidade/oposição',
      'finalidade', 'condição', 'proporção', 'conformidade',
    ].filter((type) => type !== item.type);
    const wrongTypes = [0, 1, 2, 3].map((step) => allTypes[(index + step * 2) % allTypes.length]);
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      askType
        ? item.wrong.map(
            (wrong, i) =>
              `Expressa relação semântica de ${wrongTypes[i]} e pode ser substituído por "${wrong}".`
          )
        : item.wrong.map((w) => w[0].toUpperCase() + w.slice(1))
    );
    return {
      id,
      subjectId: 'portugues',
      topicId: 'pt-5',
      topicTitle: 'Reescrita de frases, significação e formalidade',
      difficulty: 'medio',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: askType
        ? `No trecho "${period}" (relatório da ${unit}), o conector destacado:`
        : `No período "${period}", o conector "${item.conn}" pode ser substituído, sem prejuízo do sentido original, por:`,
      options,
      correctIndex,
      explanation: `O conector "${item.conn}" estabelece relação de ${item.type}, tendo como equivalente semântico direto "${item.syn}".`,
    };
  }

  if (kind === 1) {
    const item = pick(rng, PT_REGENCIA);
    const { options, correctIndex } = shuffleWithCorrect(rng, item.fraseCorreta, item.erradas);
    return {
      id,
      subjectId: 'portugues',
      topicId: 'pt-4',
      topicTitle: 'Concordância, regência, crase e colocação pronominal',
      difficulty: 'dificil',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Assinale a alternativa cuja regência verbal/nominal está plenamente de acordo com a norma culta padrão exigida pela banca FGV:`,
      options,
      correctIndex,
      explanation: item.regra,
    };
  }

  if (kind === 2) {
    const item = pick(rng, PT_CRASE);
    const { options, correctIndex } = shuffleWithCorrect(rng, item.correta, item.incorretas);
    return {
      id,
      subjectId: 'portugues',
      topicId: 'pt-4',
      topicTitle: 'Concordância, regência, crase e colocação pronominal',
      difficulty: 'medio',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Assinale a frase em que o emprego (ou ausência) do sinal indicativo de crase observa rigorosamente a norma culta:`,
      options,
      correctIndex,
      explanation: item.explicacao,
    };
  }

  if (kind === 3) {
    const [w1, d1, w2, d2] = pick(rng, PT_PARONIMOS);
    const correct = `"${w1}" significa ${d1}, enquanto "${w2}" significa ${d2}.`;
    const { options, correctIndex } = shuffleWithCorrect(rng, correct, [
      `"${w1}" significa ${d2}, enquanto "${w2}" significa ${d1}.`,
      `"${w1}" e "${w2}" são sinônimos perfeitos na norma culta oficial.`,
      `"${w1}" deve ser empregado apenas em textos jurídicos, e "${w2}", apenas na linguagem coloquial.`,
      `Ambas as formas significam ${d1}, variando apenas na regência.`,
    ]);
    return {
      id,
      subjectId: 'portugues',
      topicId: 'pt-2',
      topicTitle: 'Ortografia oficial e coesão textual',
      difficulty: 'facil',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Na redação de documentos oficiais na ${unit}, a precisão vocabular distingue parônimos frequentes. Sobre os vocábulos "${w1}" e "${w2}", é correto afirmar que:`,
      options,
      correctIndex,
      explanation: `Na seleção vocabular (também cobrada na Prova Discursiva FGV), "${w1}" = ${d1}; já "${w2}" = ${d2}.`,
    };
  }

  // Colocação pronominal
  const cases = [
    {
      correta: 'Não se observaram inconsistências na auditoria dos contratos.',
      exp: 'A palavra negativa "Não" é fator de atração obrigatório de próclise ("Não se observaram").',
      erradas: [
        'Não observaram-se inconsistências na auditoria dos contratos.',
        'Me encaminhe o relatório de gestão até as 18h.',
        'Todos os servidores que inscreveram-se receberam confirmação.',
        'Jamais aplicou-se tal penalidade sem ampla defesa.',
      ],
    },
    {
      correta: 'Dir-se-ia que a medida fortaleceu a governança institucional.',
      exp: 'Com verbo no futuro do pretérito em início de frase (sem fator de próclise), emprega-se a mesóclise ("Dir-se-ia").',
      erradas: [
        'Se diria que a medida fortaleceu a governança institucional.',
        'Nunca comunicou-se o fato à Comissão de Ética.',
        'Tudo resolveu-se após a reunião de alinhamento.',
        'Embora tratasse-se de caso urgente, seguiu-se o rito.',
      ],
    },
    {
      correta: 'Quando se concluírem as etapas, homologar-se-á o resultado final.',
      exp: 'A conjunção subordinativa "Quando" atrai próclise ("Quando se concluírem"); após vírgula, no futuro do presente sem atrativo, admite-se mesóclise ("homologar-se-á").',
      erradas: [
        'Quando concluírem-se as etapas, se homologará o resultado.',
        'Ninguém apresentou-se fora do horário estabelecido.',
        'Sempre exigiu-se transparência nos gastos públicos.',
        'Se informou ao candidato o local das provas.',
      ],
    },
  ];
  const c = pick(rng, cases);
  const { options, correctIndex } = shuffleWithCorrect(rng, c.correta, c.erradas);
  return {
    id,
    subjectId: 'portugues',
    topicId: 'pt-4',
    topicTitle: 'Concordância, regência, crase e colocação pronominal',
    difficulty: 'dificil',
    source: 'gerada',
    banca: 'Motor FGV • BCB 2026',
    statement: `Assinale a alternativa em que a colocação dos pronomes oblíquos átonos está em conformidade com a norma padrão:`,
    options,
    correctIndex,
    explanation: c.exp,
  };
}

// ---------- 3. LETRAMENTO EM TECNOLOGIA ----------
function genTecnologia(index: number, rng: () => number): Question {
  const id = `GEN-TEC-${String(index + 1).padStart(4, '0')}`;
  const kind = index % 5;

  if (kind === 0) {
    // SQL com tabela numérica real!
    const rows = [
      { id: 1, setor: 'TI', valor: intRange(rng, 2, 9) * 100, ativo: 1 },
      { id: 2, setor: 'RH', valor: intRange(rng, 2, 9) * 100, ativo: 1 },
      { id: 3, setor: 'TI', valor: intRange(rng, 2, 9) * 100, ativo: 0 },
      { id: 4, setor: 'TI', valor: intRange(rng, 2, 9) * 100, ativo: 1 },
      { id: 5, setor: 'RH', valor: intRange(rng, 2, 9) * 100, ativo: 1 },
    ];
    const targetSetor = pick(rng, ['TI', 'RH']);
    const onlyActive = index % 2 === 0;
    const filtered = rows.filter((r) => r.setor === targetSetor && (!onlyActive || r.ativo === 1));
    const sumVal = filtered.reduce((acc, r) => acc + r.valor, 0);
    const totalSetor = rows.filter((r) => r.setor === targetSetor).reduce((a, b) => a + b.valor, 0);
    const totalAll = rows.reduce((a, b) => a + b.valor, 0);
    const tableStr = rows.map((r) => `(${r.id}, '${r.setor}', ${r.valor}, ${r.ativo})`).join('; ');
    const query = onlyActive
      ? `SELECT SUM(valor) FROM despesas WHERE setor = '${targetSetor}' AND ativo = 1;`
      : `SELECT SUM(valor) FROM despesas WHERE setor = '${targetSetor}';`;
    const correct = `${sumVal}`;
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      uniqueDistractors(
        correct,
        [
          `${totalAll}`,
          `${onlyActive ? totalSetor : sumVal + 200}`,
          `${filtered.length}`,
          `${sumVal + 100}`,
        ],
        [`${sumVal + 300}`, `${totalAll + 100}`, `${sumVal + 500}`]
      )
    );
    return {
      id,
      subjectId: 'tecnologia',
      topicId: 'tec-2',
      topicTitle: 'SQL básico, normalização e NoSQL',
      difficulty: 'medio',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Considere a tabela SQL despesas(id, setor, valor, ativo) contendo os registros: ${tableStr}. Qual valor será retornado pela consulta: ${query}`,
      options,
      correctIndex,
      explanation: `Filtrando os registros que satisfazem a cláusula WHERE (${filtered.map((r) => `id=${r.id} ⇒ valor=${r.valor}`).join(', ')}), a soma SUM(valor) resulta em ${sumVal}.`,
    };
  }

  const tecBank: {
    topicId: string;
    topicTitle: string;
    diff: Difficulty;
    q: string;
    a: string;
    w: string[];
    e: string;
  }[] = [
    {
      topicId: 'tec-1',
      topicTitle: 'Banco de dados, modelagem e chaves',
      diff: 'facil',
      q: 'Na modelagem relacional de banco de dados, uma propriedade fundamental da Chave Primária (Primary Key) é:',
      a: 'Identificar univocamente cada tupla da tabela, não admitindo valores nulos nem duplicados.',
      w: [
        'Permitir valores duplicados desde que a tabela esteja em 3FN.',
        'Aceitar valores nulos para registros temporários.',
        'Existir apenas em bancos NoSQL orientados a documentos.',
        'Substituir a necessidade de controle de acesso no SGBD.',
      ],
      e: 'Pela restrição de integridade de entidade, a chave primária identifica unicamente cada registro (unicidade) e jamais pode conter valor NULL (não nulidade).',
    },
    {
      topicId: 'tec-2',
      topicTitle: 'SQL básico, normalização e NoSQL',
      diff: 'medio',
      q: 'Sobre a normalização de bancos de dados relacionais, uma tabela encontra-se na Primeira Forma Normal (1FN) quando:',
      a: 'Todos os seus atributos contêm apenas valores atômicos (indivisíveis), sem grupos repetitivos ou colunas multivaloradas.',
      w: [
        'Elimina todas as chaves estrangeiras para maximizar a redundância.',
        'Converte todas as tabelas em documentos JSON aninhados.',
        'Armazena múltiplos telefones separados por vírgula em um único campo.',
        'Dispensa chave primária em prol de índices secundários.',
      ],
      e: 'A 1FN exige atomicidade dos atributos e ausência de grupos repetitivos. A 2FN elimina dependências parciais da chave composta; a 3FN elimina dependências transitivas entre atributos não chave.',
    },
    {
      topicId: 'tec-3',
      topicTitle: 'Segurança da Informação, autenticação e ameaças',
      diff: 'facil',
      q: 'Um ataque de negação de serviço distribuído (DDoS) que torna o portal de atendimento do órgão inacessível aos cidadãos viola diretamente qual pilar da Tríade CID?',
      a: 'Disponibilidade.',
      w: ['Confidencialidade.', 'Integridade.', 'Autenticidade.', 'Não repúdio.'],
      e: 'A Disponibilidade garante que sistemas e informações estejam acessíveis e utilizáveis quando demandados por usuários autorizados. Ataques DDoS comprometem diretamente esse pilar.',
    },
    {
      topicId: 'tec-3',
      topicTitle: 'Segurança da Informação, autenticação e ameaças',
      diff: 'medio',
      q: 'Na assinatura digital baseada em criptografia assimétrica, para que o destinatário verifique a autenticidade e a integridade de um documento oficial, o remetente assina o resumo criptográfico (hash) com sua:',
      a: 'Chave privada, sendo a verificação realizada por qualquer interessado com a chave pública do remetente.',
      w: [
        'Chave pública, sendo a verificação realizada com a chave privada do destinatário.',
        'Senha em texto claro armazenada no cabeçalho do arquivo.',
        'Chave simétrica compartilhada publicamente na internet.',
        'Chave privada do destinatário enviada por e-mail.',
      ],
      e: 'Assinatura digital: assina-se o hash com a CHAVE PRIVADA do remetente (garantindo autenticidade, integridade e não repúdio) e verifica-se com a CHAVE PÚBLICA correspondente.',
    },
    {
      topicId: 'tec-3',
      topicTitle: 'Segurança da Informação, autenticação e ameaças',
      diff: 'medio',
      q: 'Um malware que criptografa os arquivos de uma estação de trabalho e exibe mensagem exigindo pagamento em criptomoedas para devolução da chave de decifragem é classificado como:',
      a: 'Ransomware.',
      w: ['Spyware.', 'Adware.', 'Worm.', 'Trojan (cavalo de Troia).'],
      e: 'Ransomware sequestra dados/sistemas mediante criptografia (ou bloqueio) e exige resgate ("ransom"). Backups isolados/imutáveis e atualizações são medidas essenciais de mitigação.',
    },
    {
      topicId: 'tec-4',
      topicTitle: 'Proteção de dados, LGPD e gestão de incidentes',
      diff: 'medio',
      q: 'Segundo a LGPD (Lei nº 13.709/2018), a pessoa natural ou jurídica, de direito público ou privado, a quem competem as decisões referentes ao tratamento de dados pessoais é o:',
      a: 'Controlador.',
      w: ['Operador.', 'Titular.', 'Encarregado (DPO).', 'Autoridade Nacional de Proteção de Dados (ANPD).'],
      e: 'Art. 5º, VI da LGPD: Controlador toma as decisões sobre o tratamento; Operador realiza o tratamento em nome do controlador; Encarregado (DPO) atua como canal de comunicação entre controlador, titulares e ANPD.',
    },
    {
      topicId: 'tec-5',
      topicTitle: 'Inteligência Artificial, Machine Learning e IA Generativa',
      diff: 'medio',
      q: 'Em Machine Learning, um algoritmo treinado com dados NÃO rotulados com o objetivo de agrupar registros semelhantes em segmentos (clusterização) emprega aprendizado:',
      a: 'Não supervisionado.',
      w: ['Supervisionado (classificação).', 'Supervisionado (regressão).', 'Por reforço.', 'Semissupervisionado.'],
      e: 'No aprendizado não supervisionado não existem rótulos de saída prévios; o modelo descobre padrões e agrupamentos (clusters) diretamente na estrutura dos dados.',
    },
    {
      topicId: 'tec-5',
      topicTitle: 'Inteligência Artificial, Machine Learning e IA Generativa',
      diff: 'dificil',
      q: 'No desenvolvimento de modelos de Machine Learning, quando um modelo memoriza ruídos do conjunto de treinamento atingindo altíssima acurácia no treino, mas desempenho ruim em dados inéditos de teste, ocorre:',
      a: 'Overfitting (sobreajuste).',
      w: ['Underfitting (subajuste).', 'Vazamento de dados de teste para o treino (data leakage).', 'Regularização do modelo.', 'Validação cruzada.'],
      e: 'Overfitting ocorre quando o modelo se ajusta excessivamente aos dados de treinamento (incluindo ruídos), perdendo capacidade de generalização em dados novos (conjunto de teste).',
    },
    {
      topicId: 'tec-5',
      topicTitle: 'Inteligência Artificial, Machine Learning e IA Generativa',
      diff: 'medio',
      q: 'Quanto ao uso ético e responsável de IA Generativa no setor público, assinale a prática indispensável recomendada para mitigar riscos de vieses algorítmicos e alucinações:',
      a: 'Manter supervisão humana qualificada, validação factual das saídas e proteção contra inserção de dados pessoais sigilosos em prompts públicos.',
      w: [
        'Delegar decisões administrativas sancionadoras integralmente ao LLM sem revisão.',
        'Inserir processos sigilosos e CPFs completos em ferramentas abertas para melhorar a resposta.',
        'Assumir que respostas bem redigidas por LLMs são sempre juridicamente válidas.',
        'Substituir a base legal da LGPD pelos termos privados do fornecedor de IA.',
      ],
      e: 'O edital (item 3.8–3.10) destaca limitações da IA (alucinações, vieses, qualidade de dados) e a necessidade imperativa de avaliação crítica, privacidade e supervisão humana.',
    },
    {
      topicId: 'tec-2',
      topicTitle: 'SQL básico, normalização e NoSQL',
      diff: 'facil',
      q: 'Diferentemente dos bancos relacionais tradicionais (SQL), os bancos de dados NoSQL caracterizam-se geralmente por:',
      a: 'Esquema flexível (schema-less ou dinâmico), modelos variados (documento, chave-valor, colunar, grafo) e alta escalabilidade horizontal.',
      w: [
        'Proibir o armazenamento de dados semiestruturados como JSON.',
        'Utilizar exclusivamente tabelas bidimensionais rígidas em 3FN.',
        'Exigir junções (JOINs) complexas obrigatórias em todas as consultas.',
        'Operar apenas em planilhas locais sem suporte a distribuição.',
      ],
      e: 'Bancos NoSQL oferecem flexibilidade de esquema e escalabilidade horizontal para dados semiestruturados/não estruturados (documentos, chave-valor, família de colunas e grafos).',
    },
  ];

  const picked = tecBank[(index + Math.floor(rng() * tecBank.length)) % tecBank.length];
  const { options, correctIndex } = shuffleWithCorrect(rng, picked.a, picked.w);
  const ctxPrefix = pick(rng, [
    'No contexto das atividades de suporte técnico no Banco Central: ',
    'Considerando o conteúdo de Letramento em Tecnologia do Edital BCB 02/2026: ',
    'Em avaliação técnica sobre sistemas institucionais: ',
    '',
  ]);
  return {
    id,
    subjectId: 'tecnologia',
    topicId: picked.topicId,
    topicTitle: picked.topicTitle,
    difficulty: picked.diff,
    source: 'gerada',
    banca: 'Motor FGV • BCB 2026',
    statement: `${ctxPrefix}${picked.q}`,
    options,
    correctIndex,
    explanation: picked.e,
  };
}

// ---------- 4. CIDADANIA ----------
function genCidadania(index: number, rng: () => number): Question {
  const id = `GEN-CID-${String(index + 1).padStart(4, '0')}`;
  const name = pick(rng, NAMES);
  const unit = pick(rng, BCB_UNITS);

  const bank: { topicId: string; topicTitle: string; diff: Difficulty; q: string; a: string; w: string[]; e: string; law?: string }[] = [
    {
      topicId: 'cid-2',
      topicTitle: 'Código de Ética Profissional (Decreto nº 1.171/1994)',
      diff: 'facil',
      q: `${name}, técnico lotado na ${unit}, recebeu parecer condenatório da Comissão de Ética por violação ao Decreto nº 1.171/1994. A única sanção que essa Comissão tem competência para aplicar é:`,
      a: 'Censura, fundamentada em parecer assinado por todos os integrantes da Comissão, com ciência do faltoso.',
      w: [
        'Suspensão de até 90 dias sem remuneração.',
        'Advertência verbal sigilosa sem registro em assentamento.',
        'Demissão a bem do serviço público.',
        'Multa de 50% sobre o vencimento básico.',
      ],
      e: 'Pelo Decreto nº 1.171/1994 (Seção III, XXII), a Comissão de Ética aplica EXCLUSIVAMENTE a pena de censura.',
      law: 'Decreto nº 1.171/1994, XXII',
    },
    {
      topicId: 'cid-2',
      topicTitle: 'Código de Ética Profissional (Decreto nº 1.171/1994)',
      diff: 'medio',
      q: `Segundo o Decreto nº 1.171/1994, são exceções à regra da publicidade os casos de:`,
      a: 'Segurança nacional, investigações policiais ou interesse superior do Estado e da Administração Pública, declarados previamente em processo sigiloso.',
      w: [
        'Conveniência pessoal da chefia imediata para evitar críticas externas.',
        'Atos relativos a licitações públicas de valor inferior a cem mil reais.',
        'Nomeações de servidores efetivos aprovados em concurso público.',
        'Qualquer procedimento interno que envolva atendimento ao público.',
      ],
      e: 'Regra Deontológica VII do Decreto nº 1.171/1994: a publicidade é regra geral, salvo segurança nacional, investigações policiais ou interesse superior do Estado e da Administração, declarados em processo previamente sigiloso.',
      law: 'Decreto nº 1.171/1994, VII',
    },
    {
      topicId: 'cid-2',
      topicTitle: 'Código de Ética Profissional (Decreto nº 1.171/1994)',
      diff: 'facil',
      q: `Conforme o Código de Ética (Decreto nº 1.171/1994), é expressamente VEDADO ao servidor público:`,
      a: 'Retirar da repartição pública, sem estar legalmente autorizado, qualquer documento, livro ou bem pertencente ao patrimônio público.',
      w: [
        'Comunicar imediatamente a seus superiores todo ato ou fato contrário ao interesse público.',
        'Facilitar a fiscalização de todos os atos ou serviços por quem de direito.',
        'Zelar, no exercício do direito de greve, pelas exigências específicas da defesa da vida e da segurança coletiva.',
        'Apresentar-se ao trabalho com vestimentas adequadas ao exercício da função.',
      ],
      e: 'Seção II, inciso XV, alínea "l" do Decreto nº 1.171/1994 veda retirar da repartição, sem autorização legal, qualquer documento, livro ou bem público. As demais opções são deveres fundamentais.',
      law: 'Decreto nº 1.171/1994, XV, "l"',
    },
    {
      topicId: 'cid-3',
      topicTitle: 'Regime Disciplinar na Lei nº 8.112/1990',
      diff: 'medio',
      q: `Na ${unit}, ${name} sofreu processo administrativo disciplinar. Sobre as responsabilidades civil, penal e administrativa previstas na Lei nº 8.112/1990, é correto afirmar que:`,
      a: 'São independentes entre si e podem cumular-se, mas a responsabilidade administrativa será afastada no caso de absolvição criminal que negue a existência do fato ou sua autoria.',
      w: [
        'A absolvição penal por falta de provas sempre impede qualquer punição administrativa.',
        'Não é possível cumular sanção administrativa com reparação civil de danos.',
        'A responsabilidade civil independe de dolo ou culpa do servidor perante a Administração.',
        'A aplicação de penalidade administrativa extingue automaticamente a ação penal.',
      ],
      e: 'Arts. 125 e 126 da Lei nº 8.112/1990: as instâncias são independentes e cumuláveis; somente a absolvição criminal por inexistência do fato ou negativa de autoria afasta a esfera administrativa.',
      law: 'Lei nº 8.112/1990, arts. 125–126',
    },
    {
      topicId: 'cid-3',
      topicTitle: 'Regime Disciplinar na Lei nº 8.112/1990',
      diff: 'dificil',
      q: `De acordo com a Lei nº 8.112/1990, qual das condutas abaixo sujeita o servidor à penalidade de DEMISSÃO (e não apenas advertência ou suspensão)?`,
      a: 'Valer-se do cargo para lograr proveito pessoal ou de outrem, em detrimento da dignidade da função pública.',
      w: [
        'Ausentar-se do serviço durante o expediente, sem prévia autorização do chefe imediato.',
        'Recusar fé a documentos públicos.',
        'Opor resistência injustificada ao andamento de documento e processo.',
        'Promover manifestação de apreço ou desapreço no recinto da repartição.',
      ],
      e: 'Art. 132, XIII c/c art. 117, IX da Lei nº 8.112/1990: valer-se do cargo para proveito pessoal gera DEMISSÃO. As demais opções (art. 117, I–V) são punidas, em regra, com advertência.',
      law: 'Lei nº 8.112/1990, art. 132, XIII',
    },
    {
      topicId: 'cid-4',
      topicTitle: 'Lei de Improbidade Administrativa (Lei nº 8.429/1992)',
      diff: 'dificil',
      q: `Segundo a Lei nº 8.429/1992 (atualizada pela Lei nº 14.230/2021), o prazo prescricional para a propositura da ação de aplicação das sanções de improbidade administrativa é de:`,
      a: '8 anos, contados a partir da ocorrência do fato ou, no caso de infrações permanentes, do dia em que cessou a permanência.',
      w: [
        '5 anos contados exclusivamente do término do vínculo estatutário.',
        '10 anos, sendo imprescritíveis todas as sanções políticas e multas.',
        '3 anos contados da instauração do inquérito civil.',
        '2 anos para violação de princípios e 5 anos para enriquecimento ilícito.',
      ],
      e: 'Art. 23 da Lei nº 8.429/1992 (redação da Lei nº 14.230/2021): prescrição geral unificada de 8 anos contados da ocorrência do fato (ou cessação da permanência).',
      law: 'Lei nº 8.429/1992, art. 23',
    },
    {
      topicId: 'cid-4',
      topicTitle: 'Lei de Improbidade Administrativa (Lei nº 8.429/1992)',
      diff: 'medio',
      q: `Nos termos da Lei nº 8.429/1992 atualizada, os atos de improbidade administrativa que importam enriquecimento ilícito (art. 9º) podem acarretar suspensão dos direitos políticos por até:`,
      a: '14 anos.',
      w: ['12 anos.', '8 anos.', '5 anos.', '20 anos.'],
      e: 'Art. 12, I da Lei nº 8.429/1992: enriquecimento ilícito (art. 9º) ⇒ suspensão dos direitos políticos até 14 anos; prejuízo ao erário (art. 10) ⇒ até 12 anos; violação de princípios (art. 11) ⇒ não prevê suspensão de direitos políticos.',
      law: 'Lei nº 8.429/1992, art. 12, I',
    },
    {
      topicId: 'cid-1',
      topicTitle: 'Ética, moral, princípios, valores e democracia',
      diff: 'facil',
      q: `Na distinção conceitual clássica entre Ética e Moral no serviço público, afirma-se corretamente que:`,
      a: 'A moral refere-se ao conjunto de costumes, normas e valores praticados em determinada sociedade, enquanto a ética consiste na reflexão crítica e racional sobre esses princípios e condutas.',
      w: [
        'Ética e moral restringem-se exclusivamente ao cumprimento literal de leis penais.',
        'A moral é universal e imutável, enquanto a ética varia conforme interesses privados.',
        'No serviço público, o cumprimento estrito da legalidade dispensa qualquer análise ética.',
        'A ética pública aplica-se apenas a ocupantes de cargos eletivos, excluindo técnicos administrativos.',
      ],
      e: 'A moral abarca as normas e costumes socialmente estabelecidos; a ética é a disciplina filosófica e reflexão crítica sobre o agir correto. No setor público, o servidor deve agir de forma legal E honesta/ética.',
    },
  ];

  const picked = bank[(index + Math.floor(rng() * bank.length)) % bank.length];
  const { options, correctIndex } = shuffleWithCorrect(rng, picked.a, picked.w);
  return {
    id,
    subjectId: 'cidadania',
    topicId: picked.topicId,
    topicTitle: picked.topicTitle,
    difficulty: picked.diff,
    source: 'gerada',
    banca: 'Motor FGV • BCB 2026',
    statement: picked.q,
    options,
    correctIndex,
    explanation: picked.e,
    lawRef: picked.law,
  };
}

// ---------- 5. DIREITO CONSTITUCIONAL E ADMINISTRATIVO ----------
function genDireito(index: number, rng: () => number): Question {
  const id = `GEN-DIR-${String(index + 1).padStart(4, '0')}`;
  const name = pick(rng, NAMES);
  const unit = pick(rng, BCB_UNITS);

  const bank: { topicId: string; topicTitle: string; diff: Difficulty; q: string; a: string; w: string[]; e: string; law?: string }[] = [
    {
      topicId: 'dir-1',
      topicTitle: 'CF/88: Princípios e Direitos e Garantias Fundamentais',
      diff: 'facil',
      q: 'Nos termos do art. 1º da Constituição Federal de 1988, constituem FUNDAMENTOS da República Federativa do Brasil:',
      a: 'A soberania, a cidadania, a dignidade da pessoa humana, os valores sociais do trabalho e da livre iniciativa e o pluralismo político.',
      w: [
        'Erradicar a pobreza, garantir o desenvolvimento nacional e reduzir desigualdades regionais.',
        'Independência nacional, autodeterminação dos povos e não intervenção.',
        'Legalidade, impessoalidade, moralidade, publicidade e eficiência.',
        'Repúdio ao terrorismo, defesa da paz e concessão de asilo político.',
      ],
      e: 'Art. 1º da CF/88 (mnemônico SoCiDiVaPlu) lista os fundamentos. Erradicar a pobreza etc. são objetivos (art. 3º); independência/não intervenção são princípios das relações internacionais (art. 4º).',
      law: 'CF/88, art. 1º',
    },
    {
      topicId: 'dir-2',
      topicTitle: 'CF/88: Administração Pública e Poderes da União',
      diff: 'medio',
      q: `Segundo o art. 37, XVI da Constituição Federal, havendo compatibilidade de horários, é PERMITIDA a acumulação remunerada de:`,
      a: 'Dois cargos de professor; um cargo de professor com outro técnico ou científico; ou dois cargos/empregos privativos de profissionais de saúde com profissões regulamentadas.',
      w: [
        'Dois cargos administrativos de nível médio em autarquias federais distintas.',
        'Qualquer cargo efetivo com dois cargos em comissão simultaneamente.',
        'Um cargo de técnico administrativo com outro cargo de analista sem natureza docente.',
        'Três cargos de professor desde que a soma respeite o teto constitucional.',
      ],
      e: 'Art. 37, XVI da CF/88: regra geral é vedação de acumulação remunerada, salvo (havendo compatibilidade de horários): 2 de professor; 1 de professor + 1 técnico/científico; ou 2 privativos de profissionais de saúde.',
      law: 'CF/88, art. 37, XVI',
    },
    {
      topicId: 'dir-3',
      topicTitle: 'Atos Administrativos',
      diff: 'medio',
      q: 'Nos requisitos (elementos) do ato administrativo, a competência e a finalidade são classificadas pela doutrina tradicional como elementos:',
      a: 'Sempre vinculados, ainda que o ato seja discricionário.',
      w: [
        'Sempre discricionários para permitir agilidade administrativa.',
        'Facultativos nos atos praticados por autarquias especiais.',
        'Exclusivos dos atos normativos e punitivos.',
        'Idênticos ao motivo e ao objeto quanto à liberdade de escolha.',
      ],
      e: 'Nos 5 requisitos (COFIFOMO), Competência, Finalidade e (em regra) Forma são vinculados; a discricionariedade reside no Motivo e no Objeto (mérito administrativo).',
    },
    {
      topicId: 'dir-3',
      topicTitle: 'Atos Administrativos',
      diff: 'dificil',
      q: 'O atributo do ato administrativo que autoriza a Administração Pública a executar materialmente suas próprias decisões diretamente, sem necessidade de prévia ordem judicial — presente apenas quando previsto em lei ou em medidas urgentes — denomina-se:',
      a: 'Autoexecutoriedade.',
      w: ['Presunção de veracidade.', 'Tipicidade.', 'Imperatividade absoluta.', 'Convalidação tácita.'],
      e: 'A autoexecutoriedade permite a execução direta pela própria Administração (ex.: interdição sanitária urgente), mas NÃO está presente em todos os atos (ex.: cobrança de multa exige via judicial).',
    },
    {
      topicId: 'dir-4',
      topicTitle: 'Lei nº 8.112/1990: Provimento, Vacância, Direitos e Vantagens',
      diff: 'medio',
      q: `${name}, servidor estável lotado na ${unit}, teve sua demissão invalidada por decisão judicial definitiva. Seu retorno ao cargo anteriormente ocupado, com ressarcimento de todas as vantagens, configura:`,
      a: 'Reintegração.',
      w: ['Reversão.', 'Recondução.', 'Readaptação.', 'Aproveitamento.'],
      e: 'Art. 28 da Lei nº 8.112/1990: Reintegração é a reinvestidura do servidor estável no cargo anteriormente ocupado (ou resultante de sua transformação), quando invalidada a sua demissão por decisão administrativa ou judicial, com ressarcimento de todas as vantagens.',
      law: 'Lei nº 8.112/1990, art. 28',
    },
    {
      topicId: 'dir-4',
      topicTitle: 'Lei nº 8.112/1990: Provimento, Vacância, Direitos e Vantagens',
      diff: 'medio',
      q: 'De acordo com o art. 33 da Lei nº 8.112/1990, as formas de vacância que são, simultaneamente, formas de provimento em outro cargo são:',
      a: 'Promoção e readaptação.',
      w: [
        'Exoneração e demissão.',
        'Nomeação e reversão.',
        'Reintegração e recondução.',
        'Remoção e redistribuição.',
      ],
      e: 'Art. 33 da Lei 8.112/1990: Vacância = exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento. Promoção e readaptação geram vacância do cargo anterior e provimento do novo cargo; remoção e redistribuição não são vacância nem provimento.',
      law: 'Lei nº 8.112/1990, art. 33',
    },
    {
      topicId: 'dir-4',
      topicTitle: 'Lei nº 8.112/1990: Provimento, Vacância, Direitos e Vantagens',
      diff: 'dificil',
      q: `Nos termos da Lei nº 8.112/1990, ${name}, servidor estável, foi inabilitado no estágio probatório relativo a outro cargo público federal. O seu retorno ao cargo anteriormente ocupado ocorre por meio de:`,
      a: 'Recondução.',
      w: ['Reintegração.', 'Reversão.', 'Redistribuição.', 'Disponibilidade.'],
      e: 'Art. 29 da Lei nº 8.112/1990: Recondução é o retorno do servidor estável ao cargo anteriormente ocupado e decorre de (I) inabilitação em estágio probatório relativo a outro cargo ou (II) reintegração do anterior ocupante.',
      law: 'Lei nº 8.112/1990, art. 29',
    },
    {
      topicId: 'dir-4',
      topicTitle: 'Lei nº 8.112/1990: Provimento, Vacância, Direitos e Vantagens',
      diff: 'facil',
      q: 'Na Lei nº 8.112/1990, constituem INDENIZAÇÕES (que não se incorporam ao vencimento ou provento para qualquer efeito):',
      a: 'Ajuda de custo, diárias, transporte e auxílio-moradia.',
      w: [
        'Adicional noturno, adicional de férias e gratificação natalina.',
        'Vencimento básico, auxílio-natalidade e salário-família.',
        'Retribuição por função comissionada e adicional de periculosidade.',
        'Férias proporcionais, décimo terceiro e pensão por morte.',
      ],
      e: 'Art. 51 da Lei nº 8.112/1990: constituem indenizações ao servidor ajuda de custo, diárias, transporte e auxílio-moradia (não se incorporam ao vencimento ou provento — art. 49, § 1º).',
      law: 'Lei nº 8.112/1990, art. 51',
    },
    {
      // Art. 97 está no Título III (Direitos e Vantagens, arts. 40–115),
      // ou seja, dir-4 do edital — não no regime disciplinar (dir-5).
      topicId: 'dir-4',
      topicTitle: 'Lei nº 8.112/1990: Provimento, Vacância, Direitos e Vantagens',
      diff: 'medio',
      q: `Nos termos do art. 97 da Lei nº 8.112/1990, sem qualquer prejuízo, poderá o servidor ${name} ausentar-se do serviço por:`,
      a: '1 dia para doação de sangue; até 2 dias para alistamento/recadastramento eleitoral; e 8 dias consecutivos em razão de casamento ou falecimento de cônjuge/pais/filhos.',
      w: [
        '3 dias para doação de sangue e 5 dias para casamento.',
        '2 dias para doação de sangue e 15 dias para casamento.',
        '1 dia para casamento e 5 dias para falecimento de familiares.',
        '5 dias para alistamento eleitoral e 10 dias para casamento.',
      ],
      e: 'Art. 97 da Lei nº 8.112/1990: 1 dia (doação de sangue); até 2 dias (alistamento/recadastramento eleitoral); 8 dias consecutivos (casamento ou falecimento de cônjuge, companheiro, pais, madrasta/padrasto, filhos, enteados, menor sob guarda/tutela e irmãos).',
      law: 'Lei nº 8.112/1990, art. 97',
    },
    {
      topicId: 'dir-2',
      topicTitle: 'CF/88: Administração Pública e Poderes da União',
      diff: 'facil',
      q: 'De acordo com o art. 37, III da Constituição Federal (também refletido no Edital BCB 02/2026), o prazo de validade do concurso público será de:',
      a: 'Até 2 anos, prorrogável uma única vez, por igual período.',
      w: [
        'Exatamente 2 anos, prorrogável indefinidamente a critério do órgão.',
        'Até 4 anos, sem possibilidade de prorrogação.',
        'Mínimo de 1 ano e máximo de 5 anos.',
        'Até 2 anos, prorrogável duas vezes por períodos sucessivos.',
      ],
      e: 'Art. 37, III, CF/88: o prazo de validade do concurso público é de até 2 anos, prorrogável uma única vez, por igual período. O edital fixa o prazo concreto dentro desse limite constitucional.',
      law: 'CF/88, art. 37, III',
    },
  ];

  const picked = bank[(index + Math.floor(rng() * bank.length)) % bank.length];
  const { options, correctIndex } = shuffleWithCorrect(rng, picked.a, picked.w);
  return {
    id,
    subjectId: 'direito',
    topicId: picked.topicId,
    topicTitle: picked.topicTitle,
    difficulty: picked.diff,
    source: 'gerada',
    banca: 'Motor FGV • BCB 2026',
    statement: picked.q,
    options,
    correctIndex,
    explanation: picked.e,
    lawRef: picked.law,
  };
}

// ---------- 6. GESTÃO PÚBLICA ----------
function genGestaoPublica(index: number, rng: () => number): Question {
  const id = `GEN-GP-${String(index + 1).padStart(4, '0')}`;
  const unit = pick(rng, BCB_UNITS);

  const bank: { topicId: string; topicTitle: string; diff: Difficulty; q: string; a: string; w: string[]; e: string }[] = [
    {
      topicId: 'gp-1',
      topicTitle: 'Estado, Governo e Sociedade',
      diff: 'facil',
      q: 'Quanto à organização político-administrativa da República Federativa do Brasil, a forma de Estado, a forma de Governo e o sistema de Governo adotados são, respectivamente:',
      a: 'Federação, República e Presidencialismo.',
      w: [
        'Estado Unitário, República e Parlamentarismo.',
        'Federação, Presidencialismo e Democracia Direta.',
        'República, Federação e Semipresidencialismo.',
        'Confederação, República e Presidencialismo.',
      ],
      e: 'Forma de Estado = Federação (divisão territorial de poder autônomo); Forma de Governo = República (eletividade, temporariedade e responsabilidade); Sistema de Governo = Presidencialismo.',
    },
    {
      topicId: 'gp-2',
      topicTitle: 'Administração Estratégica, Estrutura e Departamentalização',
      diff: 'medio',
      q: `Ao formular o planejamento estratégico da ${unit} com o Balanced Scorecard (BSC), as quatro perspectivas clássicas que equilibram indicadores financeiros e não financeiros são:`,
      a: 'Financeira/Orçamentária, Clientes/Cidadãos, Processos Internos e Aprendizado e Crescimento.',
      w: [
        'Forças, Fraquezas, Oportunidades e Ameaças.',
        'Planejar, Executar, Verificar e Agir.',
        'Liderança, Estratégia, Controle e Auditoria.',
        'Eficiência, Eficácia, Efetividade e Economicidade.',
      ],
      e: 'No BSC (Kaplan & Norton), os objetivos se desdobram em 4 perspectivas interdependentes: Financeira (no setor público adaptada a orçamento/valor público), Clientes/Sociedade, Processos Internos e Aprendizado e Crescimento.',
    },
    {
      topicId: 'gp-2',
      topicTitle: 'Administração Estratégica, Estrutura e Departamentalização',
      diff: 'medio',
      q: 'Quando a União cria por lei específica uma autarquia dotada de personalidade jurídica própria de direito público para executar serviço especializado, ocorre:',
      a: 'Descentralização administrativa por outorga (ou por serviços).',
      w: [
        'Desconcentração interna com relação de subordinação hierárquica.',
        'Centralização administrativa direta.',
        'Descentralização meramente territorial sem pessoa jurídica própria.',
        'Delegação precária por contrato de terceirização.',
      ],
      e: 'A criação de autarquias (como o Banco Central) mediante lei transfere titularidade e execução do serviço para outra pessoa jurídica: trata-se de descentralização por outorga (funcional/por serviços).',
    },
    {
      topicId: 'gp-3',
      topicTitle: 'Agentes Públicos e Atendimento ao Cidadão',
      diff: 'facil',
      q: 'Conforme a Lei nº 13.460/2017 (Código de Defesa dos Usuários de Serviços Públicos), a Carta de Serviços ao Usuário tem por finalidade principal:',
      a: 'Informar ao cidadão os serviços prestados pelo órgão, as formas de acesso, os compromissos e os padrões de qualidade de atendimento ao público.',
      w: [
        'Estabelecer o plano de carreira e a tabela remuneratória dos servidores.',
        'Substituir a Lei Orçamentária Anual nos órgãos federais.',
        'Restringir o acesso do cidadão às ouvidorias públicas.',
        'Definir exclusivamente sanções disciplinares para terceirizados.',
      ],
      e: 'A Carta de Serviços ao Usuário (Lei nº 13.460/2017, art. 7º) dá transparência aos serviços prestados, requisitos, prazos máximos e compromissos de qualidade no atendimento ao cidadão.',
    },
    {
      topicId: 'gp-4',
      topicTitle: 'Comunicação, Gestão de Conflitos e Governança Pública',
      diff: 'medio',
      q: `Na comunicação organizacional da ${unit}, quando uma orientação institucional é distorcida porque o emissor utilizou jargões excessivamente técnicos incompatíveis com o público-alvo, ocorreu uma barreira de comunicação do tipo:`,
      a: 'Semântica.',
      w: ['Física/ambiental.', 'Fisiológica.', 'Tecnológica de rede.', 'Hierárquica ascendente.'],
      e: 'Barreiras semânticas decorrem de diferenças na interpretação de palavras, símbolos ou jargões entre emissor e receptor.',
    },
    {
      topicId: 'gp-4',
      topicTitle: 'Comunicação, Gestão de Conflitos e Governança Pública',
      diff: 'dificil',
      q: 'No debate contemporâneo de Governança Pública, a distinção essencial entre Governança e Gestão consiste em que:',
      a: 'Governança diz respeito a avaliar, direcionar e monitorar o órgão sob a perspectiva estratégica e de accountability, enquanto Gestão refere-se à execução operacional dos planos e processos.',
      w: [
        'Governança é exclusiva do setor privado e Gestão aplica-se apenas a autarquias.',
        'Gestão define a estratégia de longo prazo e Governança executa rotinas de protocolo.',
        'Governança e Gestão são sinônimos perfeitos sem distinção funcional.',
        'Governança elimina a necessidade de controles internos na gestão.',
      ],
      e: 'Referencial do TCU: Governança = avaliar, direcionar e monitorar (nível superior/estratégico); Gestão = planejar, executar e controlar os recursos no dia a dia para cumprir as diretrizes da governança.',
    },
    {
      topicId: 'gp-2',
      topicTitle: 'Administração Estratégica, Estrutura e Departamentalização',
      diff: 'facil',
      q: 'Na ferramenta de gestão da qualidade PDCA (Ciclo de Deming), as quatro etapas correspondem, respectivamente, a:',
      a: 'Planejar (Plan), Executar (Do), Verificar/Checar (Check) e Agir corretivamente/Padronizar (Act).',
      w: [
        'Priorizar, Delegar, Controlar e Auditar.',
        'Prever, Dirigir, Coordenar e Avaliar.',
        'Pesquisar, Desenhar, Comprar e Armazenar.',
        'Propor, Discutir, Confirmar e Arquivar.',
      ],
      e: 'O ciclo PDCA (Plan, Do, Check, Act) sustenta a melhoria contínua de processos na gestão pública e privada.',
    },
  ];

  const picked = bank[(index + Math.floor(rng() * bank.length)) % bank.length];
  const { options, correctIndex } = shuffleWithCorrect(rng, picked.a, picked.w);
  return {
    id,
    subjectId: 'gestao_publica',
    topicId: picked.topicId,
    topicTitle: picked.topicTitle,
    difficulty: picked.diff,
    source: 'gerada',
    banca: 'Motor FGV • BCB 2026',
    statement: picked.q,
    options,
    correctIndex,
    explanation: picked.e,
  };
}

// ---------- 7. GESTÃO DE PESSOAS ----------
function genGestaoPessoas(index: number, rng: () => number): Question {
  const id = `GEN-GPE-${String(index + 1).padStart(4, '0')}`;
  const name = pick(rng, NAMES);

  const bank: { topicId: string; topicTitle: string; diff: Difficulty; q: string; a: string; w: string[]; e: string }[] = [
    {
      topicId: 'gpe-1',
      topicTitle: 'Modelos de Administração Pública e Papel do RH',
      diff: 'facil',
      q: 'No modelo burocrático idealizado por Max Weber, a seleção de pessoal e a progressão na carreira devem basear-se estritamente em:',
      a: 'Mérito, competência técnica e impessoalidade, por meio de regras formais previamente estabelecidas.',
      w: [
        'Laços familiares, lealdade pessoal ao governante e discricionariedade absoluta.',
        'Resultados comerciais de curto prazo sem normas escritas.',
        'Indicação informal pelos pares sem registro documental.',
        'Rotatividade integral dos quadros a cada troca de governo.',
      ],
      e: 'A burocracia weberiana combateu o patrimonialismo por meio de impessoalidade, profissionalização, formalismo, hierarquia funcional e meritocracia.',
    },
    {
      topicId: 'gpe-2',
      topicTitle: 'Recrutamento, Seleção, Benefícios e Qualidade de Vida',
      diff: 'facil',
      q: 'Sobre a diferença conceitual entre Recrutamento e Seleção de Pessoas, assinale a afirmação correta:',
      a: 'O recrutamento busca atrair um conjunto qualificado de candidatos para as vagas, enquanto a seleção escolhe, entre os recrutados, aqueles com maior aderência ao perfil do posto.',
      w: [
        'A seleção ocorre antes do recrutamento para restringir a divulgação da vaga.',
        'O recrutamento interno renova a cultura organizacional trazendo pessoas externas.',
        'A seleção é um processo exclusivamente positivo de atração sem critérios eliminatórios.',
        'Ambos os termos designam unicamente a etapa de treinamento pós-admissão.',
      ],
      e: 'Recrutamento é processo de comunicação e atração (ampliar o funil); Seleção é processo de comparação e decisão/triagem (escolher os candidatos mais adequados ao cargo).',
    },
    {
      topicId: 'gpe-3',
      topicTitle: 'Gestão de Desempenho e Foco em Resultados',
      diff: 'medio',
      q: `Ao avaliar sua equipe, ${name} evitou atribuir notas muito altas ou muito baixas, concentrando quase todos os servidores exatamente na faixa mediana da escala. Esse erro clássico de avaliação denomina-se:`,
      a: 'Tendência central.',
      w: ['Efeito halo.', 'Erro de severidade.', 'Efeito de recenticidade.', 'Erro de contraste.'],
      e: 'A Tendência Central ocorre quando o avaliador evita extremos (tanto elogios máximos quanto críticas fortes) e concentra todos na média, prejudicando a diferenciação justa de desempenho.',
    },
    {
      topicId: 'gpe-3',
      topicTitle: 'Gestão de Desempenho e Foco em Resultados',
      diff: 'medio',
      q: 'A metodologia de avaliação de desempenho em que o servidor recebe feedback estruturado de múltiplas fontes — chefia imediata, pares, subordinados, autoavaliação e eventualmente usuários — é chamada de:',
      a: 'Avaliação 360 graus.',
      w: ['Escala gráfica unidimensional.', 'Lista de verificação binária.', 'Método dos incidentes críticos unilaterais.', 'Avaliação estritamente hierárquica.'],
      e: 'A Avaliação 360 graus proporciona visão abrangente e menos enviesada ao consolidar percepções de todos os atores que interagem com o avaliado.',
    },
    {
      topicId: 'gpe-4',
      topicTitle: 'TD&E e Sistemas de Informações de RH',
      diff: 'medio',
      q: 'No ciclo de Treinamento, Desenvolvimento e Educação (TD&E), a primeira etapa — destinada a identificar as lacunas (gaps) entre as competências atuais da equipe e as competências exigidas pela estratégia institucional — é:',
      a: 'Levantamento (Diagnóstico) de Necessidades de Treinamento (LNT).',
      w: ['Avaliação de reação pós-curso.', 'Execução instrucional em sala.', 'Pagamento de diárias e passagens.', 'Avaliação de impacto organizacional.'],
      e: 'O ciclo de TD&E inicia-se pelo LNT (análise organizacional, de tarefas e de pessoas), seguido de planejamento/desenho instrucional, execução e avaliação dos resultados.',
    },
    {
      topicId: 'gpe-2',
      topicTitle: 'Recrutamento, Seleção, Benefícios e Qualidade de Vida',
      diff: 'facil',
      q: 'Um programa contemporâneo de Qualidade de Vida no Trabalho (QVT) no serviço público envolve:',
      a: 'Ergonomia, saúde física e mental, clima organizacional saudável, equilíbrio trabalho-vida e prevenção de riscos psicossociais.',
      w: [
        'Apenas o pagamento de horas extras acima do limite legal.',
        'Substituição do salário-base por premiações informais.',
        'Eliminação de metas de desempenho em todas as áreas.',
        'Fiscalização punitiva sem canais de escuta dos servidores.',
      ],
      e: 'QVT compreende dimensões físicas (ergonomia, higiene, segurança), psicológicas e sociais voltadas ao bem-estar sustentável e ao alto desempenho saudável.',
    },
    {
      topicId: 'gpe-4',
      topicTitle: 'TD&E e Sistemas de Informações de RH',
      diff: 'medio',
      q: 'Um Sistema de Informações de Recursos Humanos (SIRH) integrado em um órgão federal tem como principal valor estratégico:',
      a: 'Centralizar dados confiáveis de lotação, competências, capacitação e desempenho para subsidiar decisões gerenciais baseadas em evidências.',
      w: [
        'Substituir a legislação estatutária por algoritmos privados.',
        'Publicar livremente dados médicos sigilosos de servidores na internet.',
        'Restringir-se exclusivamente à impressão manual de contracheques.',
        'Dispensar a proteção de dados prevista na LGPD.',
      ],
      e: 'O SIRH transforma registros funcionais em inteligência de gestão de pessoas (People Analytics), respeitando rigorosamente a segurança da informação e a LGPD.',
    },
  ];

  const picked = bank[(index + Math.floor(rng() * bank.length)) % bank.length];
  const { options, correctIndex } = shuffleWithCorrect(rng, picked.a, picked.w);
  return {
    id,
    subjectId: 'gestao_pessoas',
    topicId: picked.topicId,
    topicTitle: picked.topicTitle,
    difficulty: picked.diff,
    source: 'gerada',
    banca: 'Motor FGV • BCB 2026',
    statement: picked.q,
    options,
    correctIndex,
    explanation: picked.e,
  };
}

// ---------- 8. GESTÃO LOGÍSTICA E PATRIMONIAL ----------
function genLogistica(index: number, rng: () => number): Question {
  const id = `GEN-LOG-${String(index + 1).padStart(4, '0')}`;
  const kind = index % 6;
  const unit = pick(rng, BCB_UNITS);

  if (kind === 0) {
    // Ponto de Pedido (cálculo real)
    const c = intRange(rng, 10, 80);
    const tr = intRange(rng, 3, 15);
    const es = intRange(rng, 20, 200);
    const pp = c * tr + es;
    const correct = `${pp} unidades`;
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      uniqueDistractors(
        correct,
        [`${c * tr} unidades`, `${pp + es} unidades`, `${Math.max(1, c * tr - es)} unidades`, `${pp + c} unidades`],
        [`${pp + 150} unidades`, `${pp + 250} unidades`]
      )
    );
    return {
      id,
      subjectId: 'logistica_patrimonial',
      topicId: 'log-1',
      topicTitle: 'Materiais, Nível de Serviço, Suprimento e Compras Públicas',
      difficulty: 'medio',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `No almoxarifado da ${unit}, determinado material de expediente apresenta consumo médio de ${c} unidades/dia, tempo de reposição de ${tr} dias e estoque de segurança de ${es} unidades. Qual é o Ponto de Pedido (PP) desse material?`,
      options,
      correctIndex,
      explanation: `PP = (C × TR) + ES = (${c} × ${tr}) + ${es} = ${c * tr} + ${es} = ${pp} unidades.`,
    };
  }

  if (kind === 1) {
    // Depreciação Linear (cálculo real)
    const vida = pick(rng, [5, 8, 10]);
    const depAnual = intRange(rng, 2, 15) * 1000;
    const residual = intRange(rng, 1, 8) * 1000;
    const valorBruto = depAnual * vida + residual;
    const anosUso = intRange(rng, 2, vida - 1);
    const vcl = valorBruto - depAnual * anosUso;
    const correct = fmtBRL(vcl);
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      uniqueDistractors(
        correct,
        [
          fmtBRL(depAnual * anosUso),
          fmtBRL(vcl - residual),
          fmtBRL(vcl + depAnual),
          fmtBRL(valorBruto - (valorBruto / vida) * anosUso),
        ],
        [fmtBRL(vcl + residual), fmtBRL(vcl + 2 * depAnual)]
      )
    );
    return {
      id,
      subjectId: 'logistica_patrimonial',
      topicId: 'log-3',
      topicTitle: 'Administração Patrimonial e Manutenção Predial',
      difficulty: 'dificil',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Um bem permanente incorporado ao patrimônio da ${unit} foi adquirido por ${fmtBRL(valorBruto)}, com valor residual estimado de ${fmtBRL(residual)} e vida útil de ${vida} anos. Pelo método linear, o valor contábil líquido após ${anosUso} anos de utilização será:`,
      options,
      correctIndex,
      explanation: `Valor depreciável = ${fmtBRL(valorBruto)} − ${fmtBRL(residual)} = ${fmtBRL(valorBruto - residual)}. Depreciação anual = ${fmtBRL(depAnual)}. Após ${anosUso} anos, depreciação acumulada = ${fmtBRL(depAnual * anosUso)}. Valor contábil líquido = ${fmtBRL(valorBruto)} − ${fmtBRL(depAnual * anosUso)} = ${fmtBRL(vcl)}.`,
    };
  }

  if (kind === 2) {
    // Avaliação de Estoques PEPS vs Custo Médio (cálculo real)
    const q1 = intRange(rng, 2, 6) * 10;
    const p1 = intRange(rng, 10, 30);
    const q2 = q1;
    const p2 = p1 + intRange(rng, 4, 16);
    const saida = q1 + Math.floor(q2 / 2);
    const cmvPeps = q1 * p1 + (saida - q1) * p2;
    const estFinalPeps = (q1 + q2 - saida) * p2;
    const precoMedio = (p1 + p2) / 2;
    const estFinalMedio = (q1 + q2 - saida) * precoMedio;
    const askPeps = Math.floor(index / 6) % 2 === 0;
    const correct = fmtBRL(askPeps ? estFinalPeps : estFinalMedio);
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      uniqueDistractors(
        correct,
        [
          fmtBRL(askPeps ? estFinalMedio : estFinalPeps),
          fmtBRL(cmvPeps),
          fmtBRL((q1 + q2 - saida) * p1),
          fmtBRL(q1 * p1 + q2 * p2),
        ],
        [fmtBRL((askPeps ? estFinalPeps : estFinalMedio) + q1 * p1), fmtBRL(saida * p2)]
      )
    );
    return {
      id,
      subjectId: 'logistica_patrimonial',
      topicId: 'log-2',
      topicTitle: 'Armazenagem, Classificação ABC e Avaliação de Estoques',
      difficulty: 'dificil',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Um estoque inicialmente zerado recebeu em 02/03 um lote de ${q1} unidades a ${fmtBRL(p1)} cada e, em 10/03, outro lote de ${q2} unidades a ${fmtBRL(p2)} cada. Em 15/03, foram requisitadas ${saida} unidades. Utilizando o critério ${askPeps ? 'PEPS (FIFO)' : 'do Custo Médio Ponderado'}, qual é o valor do estoque final remanescente?`,
      options,
      correctIndex,
      explanation: `Restam ${q1 + q2 - saida} unidades em estoque. Pelo PEPS, saem primeiro as ${q1} un. de ${fmtBRL(p1)} e ${saida - q1} un. de ${fmtBRL(p2)}, restando ${q1 + q2 - saida} un. a ${fmtBRL(p2)} = ${fmtBRL(estFinalPeps)}. Pelo Custo Médio Ponderado, custo unitário = (${q1 * p1} + ${q2 * p2}) / ${q1 + q2} = ${fmtBRL(precoMedio)}, logo estoque final = ${fmtBRL(estFinalMedio)}.`,
    };
  }

  const bank: { topicId: string; topicTitle: string; diff: Difficulty; q: string; a: string; w: string[]; e: string }[] = [
    {
      topicId: 'log-3',
      topicTitle: 'Administração Patrimonial e Manutenção Predial',
      diff: 'medio',
      q: 'Na classificação de bens móveis inservíveis da Administração Pública Federal (Decreto nº 9.373/2018), o bem que está em perfeitas condições de uso, mas não é aproveitado pela unidade detentora, classifica-se como:',
      a: 'Ocioso.',
      w: ['Recuperável.', 'Antieconômico.', 'Irrecuperável.', 'Depreciado.'],
      e: 'Ocioso: perfeitas condições de uso, mas sem aproveitamento. Recuperável: custo de recuperação ≤ 50% do valor de mercado. Antieconômico: manutenção onerosa ou rendimento precário. Irrecuperável: não serve mais para o fim ou recuperação > 50%.',
    },
    {
      topicId: 'log-4',
      topicTitle: 'Função Documentação e Gestão Arquivística',
      diff: 'facil',
      q: 'De acordo com a Lei de Acesso à Informação (Lei nº 12.527/2011), os prazos máximos de restrição de acesso a documentos classificados como ultrassecreto, secreto e reservado são, respectivamente:',
      a: '25 anos, 15 anos e 5 anos.',
      w: ['50 anos, 25 anos e 10 anos.', '30 anos, 15 anos e 5 anos.', '20 anos, 10 anos e 5 anos.', '15 anos, 10 anos e 2 anos.'],
      e: 'Art. 24, § 1º da LAI: Ultrassecreto = 25 anos; Secreto = 15 anos; Reservado = 5 anos.',
    },
    {
      topicId: 'log-4',
      topicTitle: 'Função Documentação e Gestão Arquivística',
      diff: 'facil',
      q: 'Na teoria das três idades arquivísticas, os documentos que perderam a vigência administrativa imediata mas possuem valor histórico, probatório ou informativo definitivo integram o arquivo:',
      a: 'Permanente (3ª idade), sendo inalienáveis e imprescritíveis e jamais podendo ser eliminados.',
      w: [
        'Corrente (1ª idade), aguardando descarte automático em 5 anos.',
        'Intermediário (2ª idade), mantido na mesa do setor produtor.',
        'De protocolo transitório.',
        'Temporário de eliminação sumária.',
      ],
      e: 'Documentos de valor secundário (histórico/probatório/cultural) são recolhidos ao Arquivo Permanente (3ª idade) e preservados definitivamente.',
    },
  ];
  const picked = bank[index % bank.length];
  const { options, correctIndex } = shuffleWithCorrect(rng, picked.a, picked.w);
  return {
    id,
    subjectId: 'logistica_patrimonial',
    topicId: picked.topicId,
    topicTitle: picked.topicTitle,
    difficulty: picked.diff,
    source: 'gerada',
    banca: 'Motor FGV • BCB 2026',
    statement: picked.q,
    options,
    correctIndex,
    explanation: picked.e,
  };
}

// ---------- 9. GESTÃO ORÇAMENTÁRIA E FINANCEIRA ----------
function genOrcamentaria(index: number, rng: () => number): Question {
  const id = `GEN-GOF-${String(index + 1).padStart(4, '0')}`;
  const kind = index % 6;

  if (kind === 0) {
    // Cálculo real de Limites LRF sobre RCL da União!
    const rclBilhoes = intRange(rng, 800, 1800);
    const spheres: { nome: string; pct: number }[] = [
      { nome: 'União (total)', pct: 50.0 },
      { nome: 'Poder Executivo Federal', pct: 40.9 },
      { nome: 'Poder Judiciário Federal', pct: 6.0 },
      { nome: 'Poder Legislativo Federal (incluindo o TCU)', pct: 2.5 },
      { nome: 'Ministério Público da União (MPU)', pct: 0.6 },
    ];
    const sphere = pick(rng, spheres);
    const val = Math.round(rclBilhoes * (sphere.pct / 100) * 100) / 100;
    const correct = `R$ ${val.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} bilhões (${sphere.pct}%)`;
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      spheres
        .filter((s) => s.nome !== sphere.nome)
        .map((s) => {
          const v = Math.round(rclBilhoes * (s.pct / 100) * 100) / 100;
          return `R$ ${v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} bilhões (${s.pct}%)`;
        })
    );
    return {
      id,
      subjectId: 'orcamentaria_financeira',
      topicId: 'gof-4',
      topicTitle: 'Contabilidade Pública, Controle, Transparência e LRF',
      difficulty: 'medio',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Suponha que a Receita Corrente Líquida (RCL) da União em determinado período de apuração seja de R$ ${rclBilhoes.toLocaleString('pt-BR')},00 bilhões. Nos termos da Lei de Responsabilidade Fiscal (LC nº 101/2000), qual é o limite máximo de despesa total com pessoal aplicável a(o) ${sphere.nome}?`,
      options,
      correctIndex,
      explanation: `Pelo art. 20, I da LRF, o limite de pessoal para ${sphere.nome} corresponde a ${sphere.pct}% da RCL: ${sphere.pct}% × R$ ${rclBilhoes} bi = R$ ${val.toLocaleString('pt-BR', { minimumFractionDigits: 2 })} bilhões.`,
      lawRef: 'LC nº 101/2000, art. 20, I',
    };
  }

  const bank: { topicId: string; topicTitle: string; diff: Difficulty; q: string; a: string; w: string[]; e: string; law?: string }[] = [
    {
      topicId: 'gof-1',
      topicTitle: 'Fundamentos, BCB (OGU/OAM) e Ciclo Orçamentário (PPA/LDO/LOA)',
      diff: 'facil',
      q: 'O princípio orçamentário segundo o qual a Lei Orçamentária Anual não conterá dispositivo estranho à previsão da receita e à fixação da despesa (ressalvadas a autorização para créditos suplementares e operações de crédito) é o princípio da:',
      a: 'Exclusividade.',
      w: ['Universalidade.', 'Anualidade.', 'Não afetação das receitas.', 'Orçamento bruto.'],
      e: 'Art. 165, § 8º da CF/88 consagra o princípio da Exclusividade, evitando as antigas "caudas orçamentárias" (matérias estranhas inseridas na LOA).',
      law: 'CF/88, art. 165, § 8º',
    },
    {
      topicId: 'gof-2',
      topicTitle: 'Execução Orçamentária e Financeira',
      diff: 'medio',
      q: 'Para um contrato anual de prestação continuada de vigilância e limpeza com valor global conhecido e pagamento em 12 parcelas mensais, qual modalidade de empenho deve ser utilizada?',
      a: 'Empenho Global.',
      w: ['Empenho Ordinário.', 'Empenho por Estimativa.', 'Suprimento de Fundos.', 'Resto a Pagar Processado.'],
      e: 'Empenho Global é utilizado para despesas contratuais ou outras de valor determinado sujeitas a parcelamento (ex.: aluguéis, obras, serviços continuados mensais). Ordinário = valor exato e pagamento único; Estimativa = valor não previamente determinável (ex.: energia/água).',
      law: 'Lei nº 4.320/1964, art. 60',
    },
    {
      topicId: 'gof-2',
      topicTitle: 'Execução Orçamentária e Financeira',
      diff: 'medio',
      q: 'As despesas legalmente empenhadas no exercício financeiro que foram efetivamente LIQUIDADAS até 31 de dezembro, porém não pagas até o encerramento do exercício, são inscritas como:',
      a: 'Restos a Pagar Processados.',
      w: [
        'Restos a Pagar Não Processados.',
        'Despesas de Exercícios Anteriores (DEA).',
        'Créditos Especiais Reabertos.',
        'Receitas Extraorçamentárias.',
      ],
      e: 'Restos a Pagar Processados = despesas empenhadas + liquidadas e não pagas até 31/12. Restos a Pagar Não Processados = empenhadas mas ainda não liquidadas até 31/12.',
    },
    {
      topicId: 'gof-3',
      topicTitle: 'Gestão de Contratos e Lei nº 14.133/2021',
      diff: 'medio',
      q: 'Na fase preparatória das contratações públicas sob a Lei nº 14.133/2021, o documento constitutivo da primeira etapa do planejamento que caracteriza o interesse público envolvido e a melhor solução disponível (avaliando viabilidade técnica e econômica) é o:',
      a: 'Estudo Técnico Preliminar (ETP).',
      w: [
        'Termo de Recebimento Definitivo.',
        'Ordem Bancária de Pagamento.',
        'Relatório Resumido da Execução Orçamentária (RREO).',
        'Ato de Homologação Final.',
      ],
      e: 'Art. 6º, XX da Lei nº 14.133/2021: o Estudo Técnico Preliminar (ETP) evidencia o problema a ser resolvido e sua melhor solução, servindo de base ao Termo de Referência (TR) ou anteprojeto.',
      law: 'Lei nº 14.133/2021, art. 6º, XX',
    },
    {
      topicId: 'gof-4',
      topicTitle: 'Contabilidade Pública, Controle, Transparência e LRF',
      diff: 'dificil',
      q: 'Na Contabilidade Aplicada ao Setor Público (CASP/MCASP), o reconhecimento das Variações Patrimoniais Aumentativas (VPA) e Diminutivas (VPD) sob o enfoque patrimonial obedece rigorosamente ao regime de:',
      a: 'Competência (no momento da ocorrência do fato gerador, independentemente do recebimento ou pagamento em caixa).',
      w: [
        'Caixa estrito tanto para receitas quanto para despesas patrimoniais.',
        'Empenho orçamentário para todas as contas do ativo imobilizado.',
        'Compensação exclusivamente extrapatrimonial.',
        'Arrecadação financeira sem contabilização de depreciação.',
      ],
      e: 'Sob o enfoque PATRIMONIAL (MCASP/NBC TSP), aplica-se o regime de competência integral (VPA e VPD). O regime misto (caixa para receita, competência/empenho para despesa — art. 35 Lei 4.320/64) refere-se ao enfoque ORÇAMENTÁRIO.',
    },
    {
      topicId: 'gof-5',
      topicTitle: 'Análise de Custos, Indicadores, Compliance e Accountability',
      diff: 'facil',
      q: 'Nos indicadores de avaliação do gasto público (4 Es), a relação entre os resultados efetivamente entregues (produtos/serviços) e os insumos/recursos consumidos para produzi-los refere-se à:',
      a: 'Eficiência.',
      w: ['Eficácia.', 'Efetividade.', 'Economicidade isolada.', 'Legalidade estrita.'],
      e: 'Eficiência = fazer bem/melhor relação insumo-produto; Eficácia = atingir as metas previstas; Efetividade = gerar impacto/transformação real na sociedade; Economicidade = minimizar custos dos insumos mantendo qualidade.',
    },
    {
      topicId: 'gof-1',
      topicTitle: 'Fundamentos, BCB (OGU/OAM) e Ciclo Orçamentário (PPA/LDO/LOA)',
      diff: 'medio',
      q: 'Conforme o art. 35, § 2º do ADCT da Constituição Federal, os projetos de lei do PPA, da LDO e da LOA da União devem ser encaminhados pelo Poder Executivo ao Congresso Nacional, respectivamente, até:',
      a: '31 de agosto (PPA), 15 de abril (LDO) e 31 de agosto (LOA).',
      w: [
        '15 de abril (PPA), 31 de agosto (LDO) e 22 de dezembro (LOA).',
        '31 de março (PPA), 17 de julho (LDO) e 31 de outubro (LOA).',
        '31 de dezembro (PPA), 30 de junho (LDO) e 31 de agosto (LOA).',
        '15 de abril (PPA), 15 de maio (LDO) e 15 de junho (LOA).',
      ],
      e: 'Prazos federais (ADCT art. 35, § 2º): PPA → envio até 31/08 (1º ano mandato); LDO → envio até 15/04 e devolução até 17/07; LOA → envio até 31/08 e devolução até 22/12.',
      law: 'ADCT/CF88, art. 35, § 2º',
    },
  ];

  const picked = bank[(index + Math.floor(rng() * bank.length)) % bank.length];
  const { options, correctIndex } = shuffleWithCorrect(rng, picked.a, picked.w);
  return {
    id,
    subjectId: 'orcamentaria_financeira',
    topicId: picked.topicId,
    topicTitle: picked.topicTitle,
    difficulty: picked.diff,
    source: 'gerada',
    banca: 'Motor FGV • BCB 2026',
    statement: picked.q,
    options,
    correctIndex,
    explanation: picked.e,
    lawRef: picked.law,
  };
}

// ---------- 10. SEGURANÇA INSTITUCIONAL ----------
function genSeguranca(index: number, rng: () => number): Question {
  const id = `GEN-SEG-${String(index + 1).padStart(4, '0')}`;
  const kind = index % 5;
  const unit = pick(rng, BCB_UNITS);

  if (kind === 0) {
    // Matriz de Risco numérica (Probabilidade × Impacto)
    const pA = intRange(rng, 1, 5);
    const iA = intRange(rng, 1, 5);
    const pB = intRange(rng, 1, 5);
    const iB = intRange(rng, 1, 5);
    const scoreA = pA * iA;
    const scoreB = pB * iB;
    const nivel = scoreA >= 15 ? 'Crítico / Extremo' : scoreA >= 9 ? 'Alto' : scoreA >= 5 ? 'Médio / Moderado' : 'Baixo';
    const correct = `Nível de risco igual a ${scoreA} (${nivel}), ${scoreA > scoreB ? 'prioritário em relação' : scoreA < scoreB ? 'inferior em prioridade' : 'equivalente em pontuação'} ao Cenário B (${scoreB}).`;
    // Distratores com valor numérico igual ao gabarito (ex.: soma 2+2 = produto
    // 2×2) criariam segunda alternativa defensável; são filtrados pelo valor.
    const numericCandidates: [number, string][] = [
      [pA + iA, `Nível de risco igual a ${pA + iA}, obtido pela soma simples de probabilidade e impacto.`],
      [Math.abs(scoreA - scoreB), `Nível de risco igual a ${Math.abs(scoreA - scoreB)}, obtido pela diferença entre os cenários A e B.`],
      [scoreB, `Nível de risco igual a ${scoreB}, pois apenas o Cenário B deve orientar a priorização.`],
      [scoreA * 2, `Nível de risco igual a ${scoreA * 2}, obtido pela duplicação do Cenário A em razão da existência do Cenário B.`],
    ];
    const { options, correctIndex } = shuffleWithCorrect(
      rng,
      correct,
      uniqueDistractors(
        correct,
        numericCandidates.filter(([value]) => value !== scoreA).map(([, text]) => text),
        [
          `Nível de risco igual a ${scoreA + 3}, obtido pelo acréscimo de três pontos à matriz 5×5.`,
          `Nível de risco igual a ${scoreA + 6}, sem necessidade de avaliar probabilidade e impacto separadamente.`,
        ]
      )
    );
    return {
      id,
      subjectId: 'seguranca_institucional',
      topicId: 'seg-1',
      topicTitle: 'Gerenciamento de Riscos Operacionais Aplicados à Segurança',
      difficulty: 'medio',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `Na matriz 5×5 de riscos operacionais de segurança da ${unit} (Risco = Probabilidade × Impacto), o Cenário A recebeu Probabilidade ${pA} e Impacto ${iA}, enquanto o Cenário B recebeu Probabilidade ${pB} e Impacto ${iB}. Classificando 1–4 Baixo, 5–8 Médio, 9–14 Alto e 15–25 Crítico, conclui-se que o Cenário A possui:`,
      options,
      correctIndex,
      explanation: `Multiplicando Probabilidade × Impacto: Cenário A = ${pA} × ${iA} = ${scoreA} (${nivel}); Cenário B = ${pB} × ${iB} = ${scoreB}.`,
    };
  }

  if (kind === 1) {
    // BIA: RTO e RPO numéricos!
    const rtoH = pick(rng, [1, 2, 4, 6, 8]);
    const rpoMin = pick(rng, [15, 30, 60, 120]);
    const correct = `O serviço deve ser restabelecido em até ${rtoH} hora(s) e os backups devem ocorrer, no máximo, a cada ${rpoMin} minutos.`;
    const { options, correctIndex } = shuffleWithCorrect(rng, correct, [
      `Os backups podem ser semanais, desde que o sistema volte em ${rpoMin} minutos.`,
      `O serviço pode ficar indisponível por até ${rpoMin} horas sem impacto institucional.`,
      `RTO mede a perda aceitável de dados (${rtoH}h) e RPO mede o tempo de restauração (${rpoMin} min).`,
      `Ambos os parâmetros dispensam testes periódicos do Plano de Continuidade de Negócios.`,
    ]);
    return {
      id,
      subjectId: 'seguranca_institucional',
      topicId: 'seg-2',
      topicTitle: 'Continuidade de Negócios e Gerenciamento de Crises',
      difficulty: 'medio',
      source: 'gerada',
      banca: 'Motor FGV • BCB 2026',
      statement: `A Análise de Impacto nos Negócios (BIA) de um sistema crítico da ${unit} estabeleceu RTO de ${rtoH} hora(s) e RPO de ${rpoMin} minutos. Isso significa tecnicamente que:`,
      options,
      correctIndex,
      explanation: `RTO (Recovery Time Objective) = tempo máximo tolerável de parada (${rtoH}h). RPO (Recovery Point Objective) = janela máxima aceitável de perda de dados (${rpoMin} min), determinando a periodicidade máxima dos backups/replicações.`,
    };
  }

  const bank: { topicId: string; topicTitle: string; diff: Difficulty; q: string; a: string; w: string[]; e: string }[] = [
    {
      topicId: 'seg-3',
      topicTitle: 'Prevenção de Fraudes e Delitos Internos',
      diff: 'facil',
      q: 'Um controle preventivo clássico contra fraudes internas na execução de pagamentos e contratos públicos consiste na Segregação de Funções, que determina:',
      a: 'Dividir as etapas críticas (solicitação, aprovação, liquidação, pagamento e conferência) entre agentes distintos para que ninguém controle todo o ciclo isoladamente.',
      w: [
        'Concentrar todas as aprovações financeiras em um único servidor experiente para ganhar velocidade.',
        'Compartilhar a mesma senha administrativa entre todos os técnicos do setor.',
        'Eliminar registros de auditoria para simplificar o sistema.',
        'Permitir que o requisitante também realize o pagamento sem conferência independente.',
      ],
      e: 'A segregação de funções reduz diretamente o vértice "Oportunidade" do Triângulo da Fraude, dificultando desvios sem conluio.',
    },
    {
      topicId: 'seg-4',
      topicTitle: 'Inteligência Competitiva e Segurança da Informação/Comunicações',
      diff: 'medio',
      q: 'Um golpista telefona para um técnico fingindo ser da central de suporte e tenta convencê-lo a informar o código do token de autenticação multifator. Essa modalidade específica de engenharia social por voz denomina-se:',
      a: 'Vishing.',
      w: ['Smishing.', 'SQL Injection.', 'DDoS.', 'Ransomware polimórfico.'],
      e: 'Vishing (Voice Phishing) usa ligações telefônicas/voz; Smishing usa SMS; Phishing tradicional usa e-mail; Spear Phishing é altamente direcionado a um alvo específico.',
    },
    {
      topicId: 'seg-4',
      topicTitle: 'Inteligência Competitiva e Segurança da Informação/Comunicações',
      diff: 'facil',
      q: 'No comportamento seguro do usuário em ambientes corporativos de alta sensibilidade (como o Banco Central), a "política de mesa limpa e tela limpa" recomenda:',
      a: 'Não deixar documentos sigilosos expostos sobre a estação de trabalho e bloquear imediatamente a tela do computador ao se ausentar, mesmo por breves instantes.',
      w: [
        'Anotar senhas complexas em etiquetas adesivas sob o teclado.',
        'Manter a sessão corporativa aberta durante o almoço para evitar atrasos.',
        'Copiar arquivos restritos para pen drives pessoais como backup alternativo.',
        'Conectar equipamentos institucionais em redes Wi-Fi públicas sem VPN.',
      ],
      e: 'A política de mesa limpa e tela limpa reduz riscos de exposição física/visual ("shoulder surfing") e acesso não autorizado a informações institucionais.',
    },
    {
      topicId: 'seg-4',
      topicTitle: 'Inteligência Competitiva e Segurança da Informação/Comunicações',
      diff: 'dificil',
      q: 'Na arquitetura moderna de segurança corporativa, o modelo Zero Trust ("Confiança Zero") fundamenta-se no princípio:',
      a: '"Nunca confie, sempre verifique" — autenticando e autorizando continuamente cada usuário, dispositivo e requisição com privilégio mínimo, mesmo dentro da rede interna.',
      w: [
        'Confiar automaticamente em todo dispositivo conectado à rede local física do prédio.',
        'Conceder perfil de administrador a todos os servidores para evitar chamados de TI.',
        'Substituir autenticação multifator por validação apenas de endereço IP.',
        'Desativar firewalls internos após a validação inicial de perímetro.',
      ],
      e: 'Zero Trust assume que ameaças existem tanto fora quanto dentro do perímetro: exige verificação contínua, microsegmentação e princípio do menor privilégio.',
    },
  ];
  const picked = bank[index % bank.length];
  const { options, correctIndex } = shuffleWithCorrect(rng, picked.a, picked.w);
  return {
    id,
    subjectId: 'seguranca_institucional',
    topicId: picked.topicId,
    topicTitle: picked.topicTitle,
    difficulty: picked.diff,
    source: 'gerada',
    banca: 'Motor FGV • BCB 2026',
    statement: picked.q,
    options,
    correctIndex,
    explanation: picked.e,
  };
}

// Disciplinas geradas pelo motor extra (grupo 'geradores-extras', baixado
// sob demanda); as demais são geradas pelo núcleo deste módulo.
const EXTRA_GENERATOR_SUBJECTS = new Set<SubjectId>([
  'previdenciario',
  'historia_geo_ma',
  'conhecimentos_bancarios',
  'penal_processual',
  'controle_externo',
  'legislacao_transito',
  'ibge_tecnicos',
  'geografia_geral',
  'fisica',
  'quimica',
  'biologia',
  'humanas_filosofia',
  'ingles',
  'matematica_ita',
  'oab_etica',
  'oab_privado',
  'oab_trabalho_trib',
]);

const GENERATORS: Record<SubjectId, (idx: number, rng: () => number) => Question> = {
  portugues: genPortugues,
  rlm: genRLM,
  tecnologia: genTecnologia,
  cidadania: genCidadania,
  direito: genDireito,
  gestao_publica: genGestaoPublica,
  gestao_pessoas: genGestaoPessoas,
  logistica_patrimonial: genLogistica,
  orcamentaria_financeira: genOrcamentaria,
  seguranca_institucional: genSeguranca,
  previdenciario: (idx, rng) => generateExtraSubjectQuestion('previdenciario', idx, rng),
  historia_geo_ma: (idx, rng) => generateExtraSubjectQuestion('historia_geo_ma', idx, rng),
  conhecimentos_bancarios: (idx, rng) => generateExtraSubjectQuestion('conhecimentos_bancarios', idx, rng),
  penal_processual: (idx, rng) => generateExtraSubjectQuestion('penal_processual', idx, rng),
  controle_externo: (idx, rng) => generateExtraSubjectQuestion('controle_externo', idx, rng),
  legislacao_transito: (idx, rng) => generateExtraSubjectQuestion('legislacao_transito', idx, rng),
  ibge_tecnicos: (idx, rng) => generateExtraSubjectQuestion('ibge_tecnicos', idx, rng),
  geografia_geral: (idx, rng) => generateExtraSubjectQuestion('geografia_geral', idx, rng),
  fisica: (idx, rng) => generateExtraSubjectQuestion('fisica', idx, rng),
  quimica: (idx, rng) => generateExtraSubjectQuestion('quimica', idx, rng),
  biologia: (idx, rng) => generateExtraSubjectQuestion('biologia', idx, rng),
  humanas_filosofia: (idx, rng) => generateExtraSubjectQuestion('humanas_filosofia', idx, rng),
  ingles: (idx, rng) => generateExtraSubjectQuestion('ingles', idx, rng),
  matematica_ita: (idx, rng) => generateExtraSubjectQuestion('matematica_ita', idx, rng),
  oab_etica: (idx, rng) => generateExtraSubjectQuestion('oab_etica', idx, rng),
  oab_privado: (idx, rng) => generateExtraSubjectQuestion('oab_privado', idx, rng),
  oab_trabalho_trib: (idx, rng) => generateExtraSubjectQuestion('oab_trabalho_trib', idx, rng),
};

const SUBJECT_SEED_OFFSET: Record<SubjectId, number> = {
  portugues: 100003,
  rlm: 200009,
  tecnologia: 300017,
  cidadania: 400031,
  direito: 500041,
  gestao_publica: 600053,
  gestao_pessoas: 700067,
  logistica_patrimonial: 800077,
  orcamentaria_financeira: 900089,
  seguranca_institucional: 1000099,
  previdenciario: 1100107,
  historia_geo_ma: 1200119,
  conhecimentos_bancarios: 1300131,
  penal_processual: 1400143,
  controle_externo: 1500157,
  legislacao_transito: 1600169,
  ibge_tecnicos: 1700179,
  geografia_geral: 1800191,
  fisica: 1900211,
  quimica: 2000227,
  biologia: 2100239,
  humanas_filosofia: 2200253,
  ingles: 2300269,
  matematica_ita: 2400281,
  oab_etica: 2500297,
  oab_privado: 2600309,
  oab_trabalho_trib: 2700323,
};

const generatedCache = new Map<string, Question>();

export function generateQuestionAt(subjectId: SubjectId, localIndex: number): Question {
  const safeIdx = ((localIndex % GENERATED_PER_SUBJECT) + GENERATED_PER_SUBJECT) % GENERATED_PER_SUBJECT;
  const cacheKey = `${subjectId}:${safeIdx}`;
  const cached = generatedCache.get(cacheKey);
  if (cached) return cached;

  const seed = SUBJECT_SEED_OFFSET[subjectId] + safeIdx * 7919 + 1337;
  const rng = mulberry32(seed);
  const q = balanceQuestionOptions(GENERATORS[subjectId](safeIdx, rng));
  if (generatedCache.size > 1500) {
    generatedCache.clear();
  }
  generatedCache.set(cacheKey, q);
  return q;
}

const MA_CITIES_FOR_DEDUP = [
  'São Luís/MA', 'Imperatriz/MA', 'Caxias/MA', 'Timon/MA', 'Bacabal/MA',
  'Balsas/MA', 'Pinheiro/MA', 'Santa Inês/MA',
];

/**
 * Normaliza apenas elementos cosméticos (nomes, cidades e unidades) usados
 * como variáveis de preenchimento em questões paramétricas. Números e valores
 * são preservados, pois mudanças numéricas representam treinos distintos.
 */
function normalizeDedupText(text: string): string {
  let t = text.replace(/^\([^)]+\)\s*/, '').trim().replace(/\s+/g, ' ').toLowerCase();
  for (const unit of BCB_UNITS) t = t.replace(unit.toLowerCase(), '<unidade>');
  for (const city of MA_CITIES_FOR_DEDUP) t = t.replace(city.toLowerCase(), '<cidade>');
  for (const name of NAMES) t = t.replace(new RegExp(`\\b${name.toLowerCase()}\\b`, 'g'), '<nome>');
  return t;
}

function normalizedOptions(q: Question): string[] {
  return q.options.map((o) => o.trim().replace(/\s+/g, ' ').toLowerCase());
}

function questionStemKey(q: Question): string {
  return normalizeDedupText(q.statement);
}

/**
 * Cache das chaves de identidade por objeto de questão: normalizar
 * enunciado+alternativas (regex de nomes/cidades/unidades) custava
 * ~1s por pool de ~800 questões e era refeito a cada consulta.
 * Questões do banco são imutáveis; objeto novo = chave nova.
 */
const questionKeyCache = new WeakMap<
  Question,
  { variant?: string; model?: string; content?: string; contentModel?: string }
>();
function cachedKey(
  q: Question,
  kind: 'variant' | 'model' | 'content' | 'contentModel',
  compute: () => string
): string {
  let slot = questionKeyCache.get(q);
  if (!slot) {
    slot = {};
    questionKeyCache.set(q, slot);
  }
  if (slot[kind] === undefined) slot[kind] = compute();
  return slot[kind] as string;
}

function questionVariantKey(q: Question): string {
  return cachedKey(q, 'variant', () => questionVariantKeyUncached(q));
}

function questionVariantKeyUncached(q: Question): string {
  // Metadados de apresentação (banca, explicação, dificuldade, lei) NÃO diferenciam
  // variantes: duas questões com o mesmo enunciado e alternativas são a mesma questão.
  return JSON.stringify([
    q.subjectId,
    q.topicId,
    questionStemKey(q),
    [...normalizedOptions(q)].sort(),
    normalizeDedupText(q.options[q.correctIndex] ?? ''),
    [...(q.images ?? [])].sort(),
    [...(q.optionImages ?? []).map((image) => image ?? '')].sort(),
  ]);
}

function questionCanonicalKey(q: Question): string {
  return questionVariantKey(q);
}

// Prefixos cosméticos que o gerador de Tecnologia sorteia antes do enunciado;
// não mudam o modelo da questão.
const COSMETIC_STATEMENT_PREFIXES = [
  'no contexto das atividades de suporte técnico no banco central: ',
  'considerando o conteúdo de letramento em tecnologia do edital bcb 02/2026: ',
  'em avaliação técnica sobre sistemas institucionais: ',
];

/**
 * Normalização de MODELO: além dos elementos cosméticos de normalizeDedupText
 * (nomes, cidades, unidades), ignora todos os números/valores. Duas variantes
 * paramétricas que só mudam os números (ex.: ponto de pedido com consumo e
 * prazo diferentes) têm a mesma chave de modelo.
 */
function normalizeModelText(text: string): string {
  let t = normalizeDedupText(text);
  for (const unit of BCB_UNITS) t = t.split(unit.toLowerCase()).join('<unidade>');
  for (const city of MA_CITIES_FOR_DEDUP) t = t.split(city.toLowerCase()).join('<cidade>');
  for (const prefix of COSMETIC_STATEMENT_PREFIXES) {
    if (t.startsWith(prefix)) t = t.slice(prefix.length);
  }
  // Palavras derivadas dos parâmetros numéricos também não criam modelo novo:
  // dia da semana de partida/chegada (RLM) e nível/comparação da matriz de
  // risco (Segurança) mudam só porque os números mudaram. Sem isto, esses
  // dois modelos escapavam do teto (78 variantes em seg-1, 117 em rlm-2).
  t = t
    .replace(/\b(segunda|terça|quarta|quinta|sexta)-feira\b/g, '<dia>')
    .replace(/\b(sábado|domingo)\b/g, '<dia>')
    .replace(/\((crítico \/ extremo|médio \/ moderado|alto|baixo)\)/g, '(<nivel>)')
    .replace(/(prioritário em relação|inferior em prioridade|equivalente em pontuação)/g, '<comparacao>');
  return t.replace(/\d(?:[\d.,]*\d)?/g, '#');
}

/**
 * Chave de modelo da questão: disciplina + tópico + enunciado e alternativas
 * ignorando números, nomes, cidades e unidades. Usada para limitar variantes
 * por modelo no banco visível e para garantir no máximo 1 questão por modelo
 * em cada simulado.
 */
export function questionModelKey(q: Question): string {
  return cachedKey(q, 'model', () => questionModelKeyUncached(q));
}

function questionModelKeyUncached(q: Question): string {
  return JSON.stringify([
    q.subjectId,
    q.topicId,
    normalizeModelText(q.statement),
    q.options.map(normalizeModelText).sort(),
    normalizeModelText(q.options[q.correctIndex] ?? ''),
  ]);
}

/**
 * Identidade de CONTEÚDO p/ o simulado, sem disciplina/tópico/gabarito:
 * a mesma questão cadastrada sob dois tópicos (ex.: cópia própria de
 * uma curada, ou genérica pt-* e mapeada LP) tem chaves canônica/de
 * modelo distintas e entrava DUAS vezes no mesmo simulado, inclusive
 * vizinha. Enunciado + alternativas iguais = mesma questão na prova,
 * mesmo se o gabarito cadastrado divergir entre as cópias.
 */
function questionContentKey(q: Question): string {
  return cachedKey(q, 'content', () =>
    JSON.stringify([questionStemKey(q), [...normalizedOptions(q)].sort()])
  );
}

/** Modelo de conteúdo (ignora números), idem sem disciplina/tópico. */
function questionContentModelKey(q: Question): string {
  return cachedKey(q, 'contentModel', () =>
    JSON.stringify([
      normalizeModelText(q.statement),
      q.options.map(normalizeModelText).sort(),
    ])
  );
}

/**
 * Quarentena (questionQuarantine.ts): id registrado OU gêmeo de conteúdo
 * de um id registrado — copiar a questão quebrada para outro id/tópico
 * não a traz de volta. Sem quarentena registrada, custo zero (nem a
 * chave de conteúdo é calculada). O conjunto de chaves gêmeas é montado
 * uma vez por versão do registro, resolvendo cada id pelo índice do
 * banco (GEN-* inclusive); id que não resolve bloqueia só ele mesmo.
 */
let quarantineTwinCache: { version: number; contentKeys: Set<string> } | null = null;

function isQuarantinedQuestion(q: Question): boolean {
  if (quarantinedQuestionCount() === 0) return false;
  if (isQuestionQuarantined(q.id)) return true;
  const version = quarantineVersion();
  if (!quarantineTwinCache || quarantineTwinCache.version !== version) {
    const contentKeys = new Set<string>();
    for (const id of quarantinedQuestionIds()) {
      const original = getQuestionById(id);
      if (original) contentKeys.add(questionContentKey(original));
    }
    quarantineTwinCache = { version, contentKeys };
  }
  return (
    quarantineTwinCache.contentKeys.size > 0 &&
    quarantineTwinCache.contentKeys.has(questionContentKey(q))
  );
}

const uniqueIndexCache = new Map<SubjectId, number[]>();

/** Índices do motor que produzem variantes realmente distintas. */
export function getUniqueGeneratedIndices(subjectId: SubjectId): number[] {
  let indices = uniqueIndexCache.get(subjectId);
  if (!indices) {
    const seen = new Set<string>();
    indices = [];
    for (let i = 0; i < GENERATED_PER_SUBJECT; i++) {
      const q = generateQuestionAt(subjectId, i);
      const key = questionVariantKey(q);
      if (!seen.has(key)) {
        seen.add(key);
        indices.push(i);
      }
    }
    uniqueIndexCache.set(subjectId, indices);
  }
  return indices;
}

/**
 * Teto de variantes paramétricas por modelo no banco visível. Antes, modelos
 * como ponto de pedido (log-1) exibiam 200 variantes que só mudavam os
 * números, inundando disciplinas como logística (587 geradas de 16 modelos)
 * e RLM (788 de 84). Seis variantes preservam treino de cálculo com
 * parâmetros diversos sem fingir que o banco é maior do que é. O teto vale
 * só para o motor paramétrico (generateQuestionAt); questões estáticas —
 * inclusive as marcadas source='gerada' de outros concursos — não são
 * cortadas, para não quebrar IBGE/IPREV/ENEM/ITA/OAB.
 */
export const MAX_GENERATED_VARIANTS_PER_MODEL = 6;

const cappedIndexCache = new Map<SubjectId, number[]>();

/**
 * Índices gerados visíveis no banco: variantes únicas com no máximo
 * MAX_GENERATED_VARIANTS_PER_MODEL por modelo, escolhidas de forma espaçada
 * ao longo dos índices do modelo (diversidade de parâmetros, primeira e
 * última variantes incluídas).
 */
export function getCappedGeneratedIndices(subjectId: SubjectId): number[] {
  let indices = cappedIndexCache.get(subjectId);
  if (!indices) {
    const byModel = new Map<string, number[]>();
    for (const index of getUniqueGeneratedIndices(subjectId)) {
      const key = questionModelKey(generateQuestionAt(subjectId, index));
      const group = byModel.get(key);
      if (group) group.push(index);
      else byModel.set(key, [index]);
    }
    const allowed = new Set<number>();
    for (const group of byModel.values()) {
      if (group.length <= MAX_GENERATED_VARIANTS_PER_MODEL) {
        group.forEach((index) => allowed.add(index));
      } else {
        for (let i = 0; i < MAX_GENERATED_VARIANTS_PER_MODEL; i++) {
          const position = Math.floor((i * (group.length - 1)) / (MAX_GENERATED_VARIANTS_PER_MODEL - 1));
          allowed.add(group[position]);
        }
      }
    }
    indices = getUniqueGeneratedIndices(subjectId).filter((index) => allowed.has(index));
    cappedIndexCache.set(subjectId, indices);
  }
  return indices;
}

/** Banco visível, sem variantes duplicadas e respeito aos filtros do concurso. */
function getBankQuestions(
  customQuestions: Question[] = [],
  contestSubjects?: SubjectInfo[],
  contestId?: string
): Question[] {
  const customKey = customQuestions.length === 0 ? EMPTY_CUSTOM_QUESTIONS : customQuestions;
  if (
    bankQuestionsCache &&
    bankQuestionsCache.customQuestions === customKey &&
    bankQuestionsCache.contestSubjects === contestSubjects &&
    bankQuestionsCache.contestId === contestId &&
    bankQuestionsCache.quarantineVersion === quarantineVersion()
  ) {
    return bankQuestionsCache.questions;
  }
  const activeSubjects = contestSubjects && contestSubjects.length > 0 ? contestSubjects : ALL_SUBJECTS;
  const activeSet = new Set(activeSubjects.map((s) => s.id));
  const seen = new Set<string>();
  const questions: Question[] = [];
  const add = (raw: Question) => {
    const q = applyContestQuality(raw, contestId);
    if (!q) return;
    // Quarentenada fora do banco visível: contadores por disciplina,
    // direcionadas e totalInBank enxergam o mesmo banco da seleção.
    if (isQuarantinedQuestion(q)) return;
    if (q.simuladoOnly || !activeSet.has(q.subjectId) || !isQuestionCompatibleWithContest(q, contestId)) return;
    const key = questionCanonicalKey(q);
    if (seen.has(key)) return;
    seen.add(key);
    questions.push(q);
  };

  [...customQuestions, ...realExamQuestions, ...vadeLawQuestions, ...allCuratedQuestions()].forEach(add);
  for (const subject of activeSubjects) {
    for (const index of getCappedGeneratedIndices(subject.id)) {
      add(generateQuestionAt(subject.id, index));
    }
  }
  bankQuestionsCache = {
    customQuestions: customKey,
    contestSubjects,
    contestId,
    quarantineVersion: quarantineVersion(),
    questions,
  };
  return questions;
}

/**
 * Índice id -> questão de todo o banco carregado (inclui inéditas de
 * simulado), primeira ocorrência vencendo na mesma precedência de
 * sempre: reais, lei seca, livros em PDF, curadas, cadernos exclusivos.
 * Sem ele, resolver um histórico de 50 mil respostas era 50 mil
 * varreduras lineares do banco.
 */
function getQuestionIdIndex(): Map<string, Question> {
  if (!questionIdIndex) {
    questionIdIndex = new Map();
    const add = (q: Question) => {
      if (!questionIdIndex!.has(q.id)) questionIdIndex!.set(q.id, q);
    };
    realExamQuestions.forEach(add);
    vadeLawQuestions.forEach(add);
    pdfBookQuestions().forEach(add);
    allCuratedQuestions().forEach(add);
    for (const exam of [...ibgeExclusiveSimulados, ...bcbExclusiveSimulados, ...iprevExclusiveSimulados]) {
      exam.questions.forEach(add);
    }
  }
  return questionIdIndex;
}

export function getQuestionById(id: string, customQuestions: Question[] = []): Question | null {
  const custom = customQuestions.find((q) => q.id === id);
  if (custom) return custom;
  const indexed = getQuestionIdIndex().get(id);
  if (indexed) return indexed;

  const match = /^GEN-([A-Z]+)-(\d{4})$/.exec(id);
  if (match) {
    const subj = PREFIX_TO_SUBJECT[match[1]];
    const idx = parseInt(match[2], 10) - 1;
    if (subj && idx >= 0 && idx < GENERATED_PER_SUBJECT) {
      // Disciplina do motor extra cujo grupo ainda não foi baixado neste
      // concurso: a questão não faz parte do banco visível agora.
      if (!extraSubjectGenerator && EXTRA_GENERATOR_SUBJECTS.has(subj)) return null;
      return generateQuestionAt(subj, idx);
    }
  }
  return null;
}

export interface QuestionFilter {
  subjectId: SubjectId | 'all';
  topicId: string | 'all';
  difficulty: Difficulty | 'all';
  source: 'all' | 'curada' | 'gerada' | 'propria' | 'importada' | 'prova_real';
  /**
   * 'unanswered' = nunca respondida (nem errada: errada volta pela
   * fila espaçada/Caderno de Erros). Antes incluía as erradas e elas
   * reapareciam na hora. 'all' inclui respondidas, mas sempre depois
   * de todas as não-vistas do filtro.
   */
  status: 'all' | 'unanswered' | 'wrong' | 'correct' | 'favorites';
  banca?: string;
  contestId?: string;
  contestName?: string;
  contestBanca?: string;
  onlyTargetedForContest?: boolean;
  onlyRealAndLaw?: boolean;
  onlyWithImages?: boolean;
  shuffleSeed?: number;
  /** Ids já apresentados nesta sessão (snapshot ao embaralhar). */
  sessionSeenIds?: string[];
  /** Relógio injetável p/ testes do vencimento da fila espaçada. */
  now?: number;
  search: string;
  page: number;
  pageSize: number;
}

export interface QuestionPageResult {
  items: Question[];
  totalMatched: number;
  totalInBank: number;
  targetedCount: number;
  /** Contadores honestos do filtro atual (status ignorado).
   * `quarantined`: quantas questões quarentenadas passariam neste
   * filtro e estão fora da seleção (0 no banco são). */
  stats: SelectionStats & { favorites: number; quarantined: number };
  /** Contadores por dimensão (cada um ignorando a própria dimensão). */
  breakdowns: {
    difficulty: Record<Difficulty, number>;
    source: Record<Question['source'], number>;
    banca: Record<string, number>;
  };
  /** Adaptativo declarado: ativo só com histórico suficiente. */
  adaptive: { active: boolean; recentAccuracy: number | null };
}

function shuffleWithSeed<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = (seed >>> 0) || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (Math.imul(s ^ (s >>> 15), 2246822507) + 1) >>> 0;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * A explicação cita a letra das alternativas ("E. O pois...", "na letra
 * A", "alternativa C")? São 800+ questões dos livros em PDF comentadas
 * na ordem original da prova. Embaralhar as alternativas dessas
 * questões fazia a explicação apontar para a alternativa errada na
 * tela de revisão/simulado (gabarito virava C, explicação dizia "E.").
 */
const EXPLANATION_CITES_LETTER =
  /^\s*\(?[A-E][).]\s|\b(?:alternativa|letra|opção|item)\s+\(?[A-E]\)?\b/i;

export function reshuffleQuestionOptions(q: Question, seed: number): Question {
  // Sem embaralhar quem cita letra: a ordem original dessas questões já
  // é a da prova (gabarito distribuído), e a explicação continua certa.
  if (EXPLANATION_CITES_LETTER.test(q.explanation)) return q;
  return permuteQuestionOptions(q, seed);
}

const foldText = (text: string) =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

export function queryQuestionPage(
  filter: QuestionFilter,
  answeredMap: Record<string, AnswerLike>,
  favorites: string[],
  customQuestions: Question[],
  contestSubjects?: SubjectInfo[],
  options?: { reviewProgress?: Record<string, ReviewLike> }
): QuestionPageResult {
  const favSet = new Set(favorites);
  const reviewProgress = options?.reviewProgress;
  const now = filter.now ?? Date.now();
  // Busca/banca sem acento nem caixa: "funcao" encontra "função" (o
  // usuário digita sem acento no celular; antes retornava 0 resultados).
  const searchLower = foldText(filter.search.trim());
  const bancaLower = foldText((filter.banca ?? 'all').trim());
  // Página/tamanho saneados: page negativa ou pageSize inválido
  // devolvia lista vazia com totalMatched > 0 (slice com início < 0).
  const page = Number.isFinite(filter.page) ? Math.max(0, Math.floor(filter.page)) : 0;
  const pageSize =
    Number.isFinite(filter.pageSize) && filter.pageSize > 0
      ? Math.floor(filter.pageSize)
      : 20;
  const activeSubjects = contestSubjects && contestSubjects.length > 0 ? contestSubjects : ALL_SUBJECTS;
  const activeSubjectSet = new Set(activeSubjects.map((s) => s.id));
  const ctx = (q: Question) =>
    contextualizeGeneratedQuestion(q, filter.contestId, filter.contestName, filter.contestBanca);
  const relevanceOf = (q: Question): number => {
    if (!filter.contestId) return 0;
    if (isQuestionDirectlyTargeted(q, filter.contestId) || q.source === 'propria' || q.source === 'importada') return 0;
    if (matchesContestBanca(q, filter.contestBanca)) return 1;
    return 2;
  };
  const toEntry = (q: Question): SelectionEntry => ({
    question: q,
    contentKey: questionContentKey(q),
    modelKey: questionModelKey(q),
    relevance: relevanceOf(q),
    topicKey: resolveQuestionTopicIdForContest(q, filter.contestId),
  });

  // Filtro-base do pool: tudo exceto status/dificuldade/fonte/banca
  // (dimensões com contador próprio, aplicadas sobre o pool cacheado).
  const baseMatches = (
    q: Question,
    allowSimuladoOnly = false,
    ignoreQuarantine = false
  ): boolean => {
    // Quarentena vale em todo status (treino, Caderno de Erros,
    // Acertadas, Favoritas): questão quebrada não volta nem p/ revisão.
    if (!ignoreQuarantine && isQuarantinedQuestion(q)) return false;
    // Inédita (simuladoOnly) nunca entra no banco de treino; quem já a
    // respondeu num caderno a acha no Caderno de Erros / Acertadas /
    // Favoritas pelos extras abaixo.
    if (q.simuladoOnly && !allowSimuladoOnly) return false;
    if (filter.onlyRealAndLaw && !isRealOrLawQuestion(q)) return false;
    if (filter.subjectId === 'all' && !activeSubjectSet.has(q.subjectId)) return false;
    if (filter.subjectId !== 'all' && q.subjectId !== filter.subjectId) return false;
    if (!isQuestionCompatibleWithContest(q, filter.contestId)) return false;
    if (filter.onlyTargetedForContest && filter.contestId && !isQuestionDirectlyTargeted(q, filter.contestId)) {
      return false;
    }
    // No IBGE, Português genérico (pt-*) filtra pelo tópico LP mapeado
    // (ibgePortuguesTopicMap); nos demais concursos, pelo topicId original.
    if (filter.topicId !== 'all' && resolveQuestionTopicIdForContest(q, filter.contestId) !== filter.topicId) return false;
    if (filter.onlyWithImages) {
      const hasImg = (q.images && q.images.length > 0) || (q.optionImages && q.optionImages.some(Boolean));
      if (!hasImg) return false;
    }
    if (searchLower) {
      // Alternativas entram na busca: termo que só aparece numa opção
      // ("subsistência" num distrator) não encontrava a questão.
      const hay = foldText(
        `${q.id} ${q.statement} ${q.options.join(' ')} ${q.topicTitle} ${q.explanation} ${q.lawRef ?? ''} ${q.banca}`
      );
      if (!hay.includes(searchLower)) return false;
    }
    return true;
  };

  const poolKey = [
    filter.subjectId, filter.topicId, filter.contestId ?? '', filter.contestName ?? '',
    filter.contestBanca ?? '', filter.onlyTargetedForContest ? 1 : 0,
    filter.onlyRealAndLaw ? 1 : 0, filter.onlyWithImages ? 1 : 0, filter.search,
  ].join('\u0001');
  const poolCustomKey = customQuestions.length === 0 ? EMPTY_CUSTOM_QUESTIONS : customQuestions;
  const cachedPool = poolCache.find(
    (entry) =>
      entry.key === poolKey &&
      entry.customQuestions === poolCustomKey &&
      entry.contestSubjects === contestSubjects &&
      entry.quarantineVersion === quarantineVersion()
  );
  let pool = cachedPool?.entries;
  let poolQuarantined = cachedPool?.quarantined ?? [];
  if (!pool) {
    // TODAS as listas estáticas entram e o subfiltro decide a fonte:
    // `source` não mora numa lista só — a maior parte das 'prova_real'
    // (1.762 de 2.671 no BCB) e parte das 'gerada' vivem nas folhas
    // curadas, e o recorte antigo por lista fazia o filtro "Provas
    // Reais" devolver 2 questões no BCB e 1 no IBGE.
    // Quarentenadas que passariam no filtro-base são coletadas à parte
    // (contador honesto em stats.quarantined), nunca no pool.
    const collected: Question[] = [];
    const collectedQuarantined: Question[] = [];
    const seenStems = new Set<string>();
    const pushUnique = (q: Question) => {
      const canonicalKey = questionCanonicalKey(q);
      if (seenStems.has(canonicalKey)) return;
      seenStems.add(canonicalKey);
      if (isQuarantinedQuestion(q)) collectedQuarantined.push(q);
      else collected.push(q);
    };
    for (const list of [customQuestions, realExamQuestions, vadeLawQuestions, allCuratedQuestions()]) {
      for (const raw of list) {
        const q = applyContestQuality(raw, filter.contestId);
        if (q && baseMatches(q, false, true)) pushUnique(q);
      }
    }
    if (!filter.onlyRealAndLaw && !filter.onlyTargetedForContest) {
      const subjectsToScan: SubjectId[] =
        filter.subjectId === 'all' ? activeSubjects.map((s) => s.id) : [filter.subjectId];
      for (const sId of subjectsToScan) {
        // Mesmo teto por modelo do banco visível (getBankQuestions), para a
        // consulta e os contadores enxergarem exatamente o mesmo banco.
        for (const localIdx of getCappedGeneratedIndices(sId)) {
          const q = ctx(generateQuestionAt(sId, localIdx));
          if (baseMatches(q, false, true)) pushUnique(q);
        }
      }
    }
    pool = collected.map(toEntry);
    poolQuarantined = collectedQuarantined;
    poolCache.push({
      key: poolKey,
      customQuestions: poolCustomKey,
      contestSubjects,
      quarantineVersion: quarantineVersion(),
      entries: pool,
      quarantined: poolQuarantined,
    });
    if (poolCache.length > 6) poolCache.shift();
  }

  const bankQuestions = getBankQuestions(customQuestions, activeSubjects, filter.contestId);
  const totalInBank = bankQuestions.length;
  const inScopeSubject = (q: Question) =>
    filter.subjectId === 'all' ? activeSubjectSet.has(q.subjectId) : q.subjectId === filter.subjectId;
  const targetedCount = filter.contestId
    ? bankQuestions.filter((q) => inScopeSubject(q) && isQuestionDirectlyTargeted(q, filter.contestId)).length
    : 0;

  // Histórico: índice por identidade do mapa (responder gera mapa novo
  // e reindexa em O(respostas); navegar/filtrar reusa). A chave inclui o
  // contexto do concurso: a chave de conteúdo de questão gerada depende
  // da contextualização (BCB × outro órgão no enunciado), e o mesmo mapa
  // de respostas atravessa a troca de concurso sem mudar de identidade.
  const historyCtxKey = `${filter.contestId ?? ''}\u0001${filter.contestName ?? ''}\u0001${filter.contestBanca ?? ''}`;
  let history: HistoryIndex;
  const cachedHistory = historyIndexCache.get(answeredMap);
  if (
    cachedHistory &&
    cachedHistory.review === reviewProgress &&
    cachedHistory.ctxKey === historyCtxKey
  ) {
    history = cachedHistory.index;
  } else {
    const customById = new Map(customQuestions.map((q) => [q.id, q]));
    history = buildHistoryIndex(answeredMap, reviewProgress, (id) => {
      const q = customById.get(id) ?? getQuestionById(id, customQuestions);
      return q ? questionContentKey(ctx(q)) : null;
    });
    historyIndexCache.set(answeredMap, { review: reviewProgress, ctxKey: historyCtxKey, index: history });
  }

  const matchesDifficulty = (q: Question) =>
    filter.difficulty === 'all' || q.difficulty === filter.difficulty;
  const matchesSource = (q: Question) => filter.source === 'all' || q.source === filter.source;
  const matchesBanca = (q: Question) =>
    bancaLower === 'all' || foldText(q.banca).includes(bancaLower);

  const classifiedPool = classifyEntries(pool, answeredMap, reviewProgress, history, now);
  const inSubfilter = classifiedPool.filter(
    (entry) =>
      matchesDifficulty(entry.question) && matchesSource(entry.question) && matchesBanca(entry.question)
  );
  const stats = {
    ...selectionStats(inSubfilter),
    favorites: inSubfilter.filter((entry) => favSet.has(entry.question.id)).length,
    quarantined: poolQuarantined.filter(
      (q) => matchesDifficulty(q) && matchesSource(q) && matchesBanca(q)
    ).length,
  };
  const breakdowns: QuestionPageResult['breakdowns'] = {
    difficulty: { facil: 0, medio: 0, dificil: 0 },
    source: { curada: 0, gerada: 0, importada: 0, propria: 0, prova_real: 0 },
    banca: {},
  };
  for (const entry of classifiedPool) {
    const q = entry.question;
    if (matchesSource(q) && matchesBanca(q)) breakdowns.difficulty[q.difficulty]++;
    if (matchesDifficulty(q) && matchesBanca(q)) breakdowns.source[q.source]++;
    if (matchesDifficulty(q) && matchesSource(q)) {
      breakdowns.banca[q.banca] = (breakdowns.banca[q.banca] ?? 0) + 1;
    }
  }

  const seed = filter.shuffleSeed ?? 0;
  let ordered: ClassifiedEntry[];
  if (filter.status === 'wrong' || filter.status === 'correct' || filter.status === 'favorites') {
    // Extras fora do pool de treino (inédita de simulado respondida,
    // favorita de outro recorte): entram se passarem no filtro-base
    // (simuladoOnly liberado) e no subfiltro, sem duplicar conteúdo
    // que o pool já representa.
    const poolIds = new Set(pool.map((entry) => entry.question.id));
    const poolContent = new Set(pool.map((entry) => entry.contentKey));
    const idPool =
      filter.status === 'favorites'
        ? favorites
        : Object.keys(answeredMap).filter((id) =>
            filter.status === 'correct'
              ? answeredMap[id]?.isCorrect
              : answeredMap[id] && !answeredMap[id].isCorrect
          );
    const extras: SelectionEntry[] = [];
    const seenExtraContent = new Set<string>();
    for (const qid of idPool) {
      if (poolIds.has(qid)) continue;
      const found = getQuestionById(qid, customQuestions);
      if (!found) continue;
      const quality = applyContestQuality(found, filter.contestId);
      if (!quality) continue;
      const q = ctx(quality);
      if (!baseMatches(q, true)) continue;
      if (!matchesDifficulty(q) || !matchesSource(q) || !matchesBanca(q)) continue;
      const entry = toEntry(q);
      if (poolContent.has(entry.contentKey) || seenExtraContent.has(entry.contentKey)) continue;
      seenExtraContent.add(entry.contentKey);
      extras.push(entry);
    }
    const classifiedExtras = classifyEntries(extras, answeredMap, reviewProgress, history, now);
    const wanted = [...inSubfilter, ...classifiedExtras].filter((entry) => {
      if (filter.status === 'favorites') return favSet.has(entry.question.id);
      if (filter.status === 'correct') return entry.historyClass === 'correct';
      return entry.historyClass === 'wrongDue' || entry.historyClass === 'wrongPending';
    });
    // Deduplica conteúdo gêmeo dentro do próprio pool (ids distintos).
    const seenContent = new Set<string>();
    const unique = wanted.filter((entry) => {
      if (seenContent.has(entry.contentKey)) return false;
      seenContent.add(entry.contentKey);
      return true;
    });
    ordered =
      filter.status === 'wrong'
        ? orderForWrongReview(unique, seed)
        : filter.status === 'correct'
          ? orderForCorrectRedo(unique, seed)
          : orderForTraining(unique, { seed, history });
  } else {
    const wanted =
      filter.status === 'unanswered'
        ? inSubfilter.filter((entry) => entry.historyClass === 'unseen')
        : inSubfilter;
    // Cooldown de modelo: respondido hoje ou já apresentado na sessão
    // empurra as variantes não-vistas p/ depois das demais não-vistas.
    const cooldownModelKeys = new Set<string>();
    const startOfToday = new Date(now);
    startOfToday.setHours(0, 0, 0, 0);
    const modelKeyOfId = (id: string): string | null => {
      const q = getQuestionById(id, customQuestions);
      return q ? questionModelKey(ctx(q)) : null;
    };
    for (const recent of history.recentIds) {
      if (recent.answeredAt < startOfToday.getTime()) break;
      const key = modelKeyOfId(recent.id);
      if (key) cooldownModelKeys.add(key);
    }
    const sessionSeenIds = new Set(filter.sessionSeenIds ?? []);
    for (const id of sessionSeenIds) {
      const key = modelKeyOfId(id);
      if (key) cooldownModelKeys.add(key);
    }
    ordered = orderForTraining(wanted, { seed, sessionSeenIds, cooldownModelKeys, history });
  }

  const start = page * pageSize;
  return {
    items: ordered.slice(start, start + pageSize).map((entry) => entry.question),
    totalMatched: ordered.length,
    totalInBank,
    targetedCount,
    stats,
    breakdowns,
    adaptive: {
      active: history.recentAccuracy !== null || history.topicStats.size > 0,
      recentAccuracy: history.recentAccuracy,
    },
  };
}

type SimuladoContestMeta = {
  id: string;
  name: string;
  banca: string;
  totalQuestions?: number;
  generalQuestions?: number;
  specificQuestions?: number;
};

function allocateEvenly(count: number, total: number): number[] {
  const result = Array<number>(count).fill(0);
  if (count === 0 || total <= 0) return result;
  const base = Math.floor(total / count);
  const remainder = total % count;
  for (let i = 0; i < count; i++) result[i] = base + (i < remainder ? 1 : 0);
  return result;
}

function allocateProportional(weights: number[], total: number): number[] {
  if (weights.length === 0 || total <= 0) return [];
  const sum = weights.reduce((acc, weight) => acc + weight, 0);
  if (sum <= 0) return allocateEvenly(weights.length, total);
  const exact = weights.map((weight) => (weight * total) / sum);
  const result = exact.map((slot) => Math.floor(slot));
  let remaining = total - result.reduce((acc, count) => acc + count, 0);
  const order = exact
    .map((slot, index) => ({ index, remainder: slot - Math.floor(slot) }))
    .sort((a, b) => b.remainder - a.remainder || weights[b.index] - weights[a.index]);
  for (let i = 0; remaining > 0; i = (i + 1) % order.length) {
    result[order[i].index] += 1;
    remaining--;
  }
  return result;
}

function allocateSimuladoSlots(
  subjects: SubjectInfo[],
  targetTotal: number,
  meta?: SimuladoContestMeta
): number[] {
  const subjectTotal = subjects.reduce((sum, subject) => sum + subject.examQuestions, 0);
  if (subjectTotal > 0 && subjects.every((subject) => subject.examQuestions > 0)) {
    return allocateProportional(subjects.map((subject) => subject.examQuestions), targetTotal);
  }

  const generalIndexes = subjects.map((subject, index) => ({ subject, index }))
    .filter(({ subject }) => subject.module === 'gerais').map(({ index }) => index);
  const specificIndexes = subjects.map((subject, index) => ({ subject, index }))
    .filter(({ subject }) => subject.module === 'especificos').map(({ index }) => index);
  if (generalIndexes.length === 0 && specificIndexes.length === 0) return allocateEvenly(subjects.length, targetTotal);

  const generalOfficial = meta?.generalQuestions;
  const specificOfficial = meta?.specificQuestions;
  if (generalOfficial === undefined && specificOfficial === undefined) {
    return allocateEvenly(subjects.length, targetTotal);
  }

  let generalTarget = 0;
  if (generalIndexes.length > 0) {
    if (generalOfficial !== undefined && specificOfficial !== undefined) {
      const moduleTotal = generalOfficial + specificOfficial;
      generalTarget = moduleTotal > 0 ? Math.round((targetTotal * generalOfficial) / moduleTotal) : 0;
    } else {
      generalTarget = Math.min(targetTotal, Math.max(0, generalOfficial ?? 0));
    }
  }
  const specificTarget = Math.max(0, targetTotal - generalTarget);
  const generalSlots = allocateEvenly(generalIndexes.length, generalTarget);
  const specificSlots = allocateEvenly(specificIndexes.length, specificTarget);
  const slots = Array<number>(subjects.length).fill(0);
  generalIndexes.forEach((subjectIndex, i) => { slots[subjectIndex] = generalSlots[i]; });
  specificIndexes.forEach((subjectIndex, i) => { slots[subjectIndex] = specificSlots[i]; });
  const allocated = slots.reduce((sum, count) => sum + count, 0);
  return allocated === targetTotal ? slots : allocateEvenly(subjects.length, targetTotal);
}

// Concursos cuja prova objetiva é de 5 alternativas: o simulado não deve
// misturar itens Certo/Errado (2 alternativas, estilo Cebraspe vindos dos
// PDFs) nem de 4 alternativas. Eles continuam no banco como treino; só não
// entram no simulado que imita a prova. Concursos Cebraspe (INSS, TCE-MA)
// ficam sem essa restrição, pois lá Certo/Errado é o formato real.
const CONTESTS_WITH_FIVE_OPTION_EXAM = new Set(['bcb-2026', 'iprev-ma-2026', 'ibge-apm-2026']);

/** Fração das vagas de cada disciplina preenchida primeiro com questões
 * curadas/reais direcionadas (ou da mesma banca), quando há acervo. O
 * restante vem do motor paramétrico, para variedade entre simulados. */
const SIMULADO_CURATED_SHARE = 0.7;

/**
 * Rotação dos cadernos inéditos (fora do banco de treino) de um concurso.
 * `seenTitles` são os títulos dos simulados já finalizados, do mais recente
 * para o mais antigo. Escolhe o primeiro caderno (ordem A, B, C...) cujo
 * título não aparece em nenhum título visto; se todos já foram feitos,
 * retorna o de uso mais antigo — aquele cuja ocorrência mais recente está
 * mais atrás na lista — com `reused: true`.
 */
/**
 * O título gravado no histórico ("<título> (60 questões)") corresponde a
 * este caderno? Exige fronteira após o título: sem ela, "Versão AA"
 * marcava a "Versão A" como feita para sempre. Título vazio nunca casa.
 */
export function exclusiveExamWasSeen(exam: ExclusiveExam, title: string): boolean {
  if (!exam.title || typeof title !== 'string') return false;
  let from = 0;
  for (;;) {
    const at = title.indexOf(exam.title, from);
    if (at < 0) return false;
    const after = title[at + exam.title.length];
    if (after === undefined || !/[\p{L}\p{N}]/u.test(after)) return true;
    from = at + 1;
  }
}

export function pickExclusiveExam(
  exams: ExclusiveExam[],
  seenTitles: string[]
): { exam: ExclusiveExam; reused: boolean } {
  // Grupo ainda baixando: as telas aguardam via useQuestionBank, mas nunca
  // quebrar a renderização se algo chamar antes da hora.
  if (exams.length === 0) {
    return { exam: { id: '', title: '', questions: [] }, reused: false };
  }
  // Histórico parcial/corrompido não pode quebrar a rotação nem marcar
  // caderno errado: título visto precisa conter o título do caderno
  // com fronteira (o registro grava "<título> (60 questões)") — sem a
  // fronteira, "Versão AA" marcava a "Versão A" como feita para sempre,
  // título vazio casava com qualquer histórico e null no histórico
  // lançava TypeError.
  const seen = (Array.isArray(seenTitles) ? seenTitles : []).filter(
    (title): title is string => typeof title === 'string'
  );
  const wasSeen = exclusiveExamWasSeen;
  for (const exam of exams) {
    if (!seen.some((title) => wasSeen(exam, title))) {
      return { exam, reused: false };
    }
  }
  let oldest = exams[0];
  let oldestLastUse = -1;
  for (const exam of exams) {
    const lastUse = seen.findIndex((title) => wasSeen(exam, title));
    if (lastUse > oldestLastUse) {
      oldestLastUse = lastUse;
      oldest = exam;
    }
  }
  return { exam: oldest, reused: true };
}

export function pickIbgeExclusiveExam(seenTitles: string[]): {
  exam: ExclusiveExam;
  reused: boolean;
} {
  return pickExclusiveExam(ibgeExclusiveSimulados, seenTitles);
}

export function buildSimuladoQuestions(
  mode: 'completo_80' | 'meio_40' | 'rapido_20' | 'materia',
  customQuestions: Question[],
  focusSubject?: SubjectId,
  contestSubjects?: SubjectInfo[],
  contestMeta?: SimuladoContestMeta,
  seenSimuladoTitles?: string[],
  seenQuestionIds?: Iterable<string>
): Question[] {
  // Simulado completo de IBGE/BCB/IPREV é sempre um caderno inédito
  // reservado (simuladoOnly, fora do banco de treino): quem treinou no
  // banco não reconhece nenhuma questão. A view embaralha as alternativas.
  if (mode === 'completo_80') {
    const exclusivePool = getExclusiveSimuladosForContest(contestMeta?.id);
    if (exclusivePool.length > 0) {
      return [...pickExclusiveExam(exclusivePool, seenSimuladoTitles ?? []).exam.questions];
    }
  }
  const seed = Date.now() % 100000;
  const rng = mulberry32(seed);
  const result: Question[] = [];
  const usedIds = new Set<string>();
  const usedStems = new Set<string>();
  const usedModels = new Set<string>();
  const modelCounts = new Map<string, number>();
  const seenIds = new Set(seenQuestionIds ?? []);
  /** Estável: questões ainda não vistas primeiro, sem mudar a ordem interna. */
  const unseenFirst = (list: Question[]): Question[] =>
    seenIds.size === 0
      ? list
      : [...list.filter((q) => !seenIds.has(q.id)), ...list.filter((q) => seenIds.has(q.id))];
  const activeSubjects = contestSubjects && contestSubjects.length > 0 ? contestSubjects : ALL_SUBJECTS;
  const ctx = (q: Question) =>
    contextualizeGeneratedQuestion(q, contestMeta?.id, contestMeta?.name, contestMeta?.banca);
  const randomSeed = () => Math.floor(rng() * 0xffffffff);
  const requiredOptions =
    contestMeta?.id && CONTESTS_WITH_FIVE_OPTION_EXAM.has(contestMeta.id) ? 5 : undefined;

  // No máximo 1 questão por modelo (ignorando números) por simulado: antes o
  // mesmo modelo paramétrico caía várias vezes mudando só os valores
  // (modelo repetido em 27/30 simulados BCB amostrados, até 4x o mesmo).
  // As relaxações só existem como último recurso para nunca entregar
  // simulado incompleto em concursos com acervo pequeno por disciplina.
  const tryAdd = (
    q: Question,
    relax: { allowModelRepeat?: boolean; allowOptionMismatch?: boolean } = {}
  ): boolean => {
    const quality = applyContestQuality(q, contestMeta?.id);
    if (!quality) return false;
    q = quality;
    if (isQuarantinedQuestion(q)) return false;
    if (q.simuladoOnly || !isQuestionCompatibleWithContest(q, contestMeta?.id)) return false;
    if (requiredOptions && q.options.length !== requiredOptions && !relax.allowOptionMismatch) return false;
    const canonicalKey = questionContentKey(q);
    if (usedIds.has(q.id) || usedStems.has(canonicalKey)) return false;
    const modelKey = questionContentModelKey(q);
    if (!relax.allowModelRepeat && usedModels.has(modelKey)) return false;
    usedIds.add(q.id);
    usedStems.add(canonicalKey);
    usedModels.add(modelKey);
    modelCounts.set(modelKey, (modelCounts.get(modelKey) ?? 0) + 1);
    result.push(q);
    return true;
  };

  const generatedInOrder = (subjectId: SubjectId) => {
    const shuffled = shuffleWithSeed(getCappedGeneratedIndices(subjectId), randomSeed());
    if (seenIds.size === 0) return shuffled;
    const unseen: number[] = [];
    const seen: number[] = [];
    for (const index of shuffled) {
      (seenIds.has(generateQuestionAt(subjectId, index).id) ? seen : unseen).push(index);
    }
    return [...unseen, ...seen];
  };

  /**
   * Pool estático da disciplina em camadas de relevância, embaralhado dentro
   * de cada camada (antes a ordem era a da lista, e o simulado repetia
   * sempre as mesmas primeiras questões curadas):
   * 1) próprias do usuário + direcionadas ao concurso (difíceis primeiro em
   *    uma fração de desafio), 2) mesma banca, 3) demais compatíveis.
   * Retorna também quantas são "preferenciais" (camadas 1+2).
   */
  const staticPoolFor = (subjectId: SubjectId, count = 0): { ordered: Question[]; preferredCount: number } => {
    const custom = customQuestions.filter((q) => q.subjectId === subjectId);
    const compat = [
      ...allCuratedQuestions().filter((q) => q.subjectId === subjectId),
      ...realExamQuestions.filter((q) => q.subjectId === subjectId),
      ...vadeLawQuestions.filter((q) => q.subjectId === subjectId),
    ].filter((q) => !q.simuladoOnly && isQuestionCompatibleWithContest(q, contestMeta?.id));
    const direct = compat.filter((q) => isQuestionDirectlyTargeted(q, contestMeta?.id));
    const sameBanca = compat.filter(
      (q) => !isQuestionDirectlyTargeted(q, contestMeta?.id) && matchesContestBanca(q, contestMeta?.banca)
    );
    const rest = compat.filter(
      (q) => !isQuestionDirectlyTargeted(q, contestMeta?.id) && !matchesContestBanca(q, contestMeta?.banca)
    );
    const shuffledDirect = shuffleWithSeed(direct, randomSeed());
    // Fração de desafio: algumas direcionadas difíceis na frente, sem
    // transformar o simulado inteiro em prova só de itens difíceis.
    const hardDirect = shuffledDirect.filter((q) => q.difficulty === 'dificil');
    const challengeCount = Math.min(hardDirect.length, Math.max(1, Math.ceil(count * 0.2)));
    const challenge = hardDirect.slice(0, challengeCount);
    const orderedDirect = [
      ...challenge,
      ...shuffledDirect.filter((q) => !challenge.includes(q)),
    ];
    const ordered = [
      ...custom,
      ...orderedDirect,
      ...shuffleWithSeed(sameBanca, randomSeed()),
      ...shuffleWithSeed(rest, randomSeed()),
    ];
    const preferredCount = custom.length + direct.length + sameBanca.length;
    return {
      ordered: [
        ...unseenFirst(ordered.slice(0, preferredCount)),
        ...unseenFirst(ordered.slice(preferredCount)),
      ],
      preferredCount,
    };
  };

  /**
   * Último recurso balanceado: quando o pool distinto da disciplina é menor
   * que as vagas (ex.: Física/Química no ENEM e no ITA), repetir modelo é
   * inevitável — mas a repetição deve ser distribuída. Escolhe sempre o
   * candidato elegível cujo modelo foi menos usado até aqui (desempate:
   * não-vista primeiro, depois a ordem embaralhada do pool), o que limita a
   * multiplicidade máxima a ~ceil(vagas/modelos) em vez de empilhar 5-6
   * variantes do mesmo modelo. Chaves pré-computadas uma vez por candidato.
   */
  const addBalanced = (
    candidates: Question[],
    maxToAdd: number,
    relax: { allowModelRepeat?: boolean; allowOptionMismatch?: boolean }
  ): number => {
    const keyed = candidates.map((q, order) => ({
      q,
      order,
      canonicalKey: questionContentKey(q),
      modelKey: questionContentModelKey(q),
    }));
    let added = 0;
    while (added < maxToAdd) {
      let best: (typeof keyed)[number] | null = null;
      let bestScore: [number, number, number] | null = null;
      for (const item of keyed) {
        const { q } = item;
        if (isQuarantinedQuestion(q)) continue;
        if (q.simuladoOnly || !isQuestionCompatibleWithContest(q, contestMeta?.id)) continue;
        if (requiredOptions && q.options.length !== requiredOptions && !relax.allowOptionMismatch) continue;
        if (usedIds.has(q.id) || usedStems.has(item.canonicalKey)) continue;
        const count = modelCounts.get(item.modelKey) ?? 0;
        if (!relax.allowModelRepeat && count > 0) continue;
        const score: [number, number, number] = [count, seenIds.has(q.id) ? 1 : 0, item.order];
        if (
          !bestScore ||
          score[0] < bestScore[0] ||
          (score[0] === bestScore[0] &&
            (score[1] < bestScore[1] || (score[1] === bestScore[1] && score[2] < bestScore[2])))
        ) {
          best = item;
          bestScore = score;
        }
      }
      if (!best || !tryAdd(best.q, relax)) break;
      added++;
    }
    return added;
  };

  /**
   * Espaça modelos repetidos dentro de cada bloco contíguo da mesma
   * disciplina (a ordem por disciplina da prova é preservada): rearranjo
   * guloso que evita o mesmo modelo em posições vizinhas sempre que o
   * bloco permite, priorizando o modelo com mais cópias restantes.
   */
  const spaceRepeatedModels = (questions: Question[]): Question[] => {
    const out: Question[] = [];
    let i = 0;
    while (i < questions.length) {
      let j = i;
      while (j < questions.length && questions[j].subjectId === questions[i].subjectId) j++;
      const block = questions.slice(i, j).map((q, order) => ({ q, order, modelKey: questionContentModelKey(q) }));
      const remaining = new Map<string, number>();
      for (const item of block) remaining.set(item.modelKey, (remaining.get(item.modelKey) ?? 0) + 1);
      let lastModel: string | null = null;
      while (block.length > 0) {
        let pickIndex = -1;
        let pickScore: [number, number] | null = null;
        for (let k = 0; k < block.length; k++) {
          if (block[k].modelKey === lastModel && block.some((item) => item.modelKey !== lastModel)) continue;
          const score: [number, number] = [remaining.get(block[k].modelKey) ?? 0, -block[k].order];
          if (!pickScore || score[0] > pickScore[0] || (score[0] === pickScore[0] && score[1] > pickScore[1])) {
            pickIndex = k;
            pickScore = score;
          }
        }
        const [picked] = block.splice(pickIndex, 1);
        remaining.set(picked.modelKey, (remaining.get(picked.modelKey) ?? 1) - 1);
        lastModel = picked.modelKey;
        out.push(picked.q);
      }
      i = j;
    }
    return out;
  };

  /** Preenche `count` vagas de uma disciplina respeitando modelo único. */
  const fillSubject = (subjectId: SubjectId, count: number): number => {
    const { ordered, preferredCount } = staticPoolFor(subjectId, count);
    let added = 0;
    // 1) Curadas/reais preferenciais até a fração-alvo (se houver acervo).
    const curatedTarget = Math.min(preferredCount, Math.ceil(count * SIMULADO_CURATED_SHARE), count);
    for (const q of ordered.slice(0, preferredCount)) {
      if (added >= curatedTarget) break;
      if (tryAdd(ctx(q))) added++;
    }
    // 2) Motor paramétrico (1 por modelo) para o restante.
    for (const index of generatedInOrder(subjectId)) {
      if (added >= count) break;
      if (tryAdd(ctx(generateQuestionAt(subjectId, index)))) added++;
    }
    // 3) Restante do acervo estático compatível.
    for (const q of ordered) {
      if (added >= count) break;
      if (tryAdd(ctx(q))) added++;
    }
    // 4) Último recurso dentro da disciplina (preserva a distribuição):
    // variantes além do teto do banco, admitindo repetir modelo e, só
    // depois, formato de alternativas diverso do da prova.
    for (const relax of [
      { allowModelRepeat: true },
      { allowModelRepeat: true, allowOptionMismatch: true },
    ]) {
      if (added >= count) break;
      const candidates = [
        ...ordered.map((q) => ctx(q)),
        ...shuffleWithSeed(getUniqueGeneratedIndices(subjectId), randomSeed()).map((index) =>
          ctx(generateQuestionAt(subjectId, index))
        ),
      ];
      added += addBalanced(candidates, count - added, relax);
    }
    return added;
  };

  if (mode === 'materia' && focusSubject) {
    fillSubject(focusSubject, 20);
    return spaceRepeatedModels(result);
  }

  const divisor = mode === 'completo_80' ? 1 : mode === 'meio_40' ? 2 : 4;
  const subjectTotal = activeSubjects.reduce((sum, subject) => sum + subject.examQuestions, 0);
  const contestTotal = contestMeta?.totalQuestions && contestMeta.totalQuestions > 0 ? contestMeta.totalQuestions : subjectTotal;
  const baseTotal = contestTotal > 0 ? contestTotal : subjectTotal > 0 ? subjectTotal : activeSubjects.length * 20;
  const targetTotal = Math.max(0, Math.round(baseTotal / divisor));
  const slotCounts = allocateSimuladoSlots(activeSubjects, targetTotal, contestMeta);

  for (const [subjectIndex, subj] of activeSubjects.entries()) {
    const count = slotCounts[subjectIndex] ?? 0;
    if (count > 0) fillSubject(subj.id, count);
  }

  // Último recurso: aproveita itens válidos de outras disciplinas se a
  // distribuição individual não tiver acervo suficiente para fechar o total.
  if (result.length < targetTotal) {
    // Empréstimo balanceado: uma questão por disciplina em rodízio (ordem
    // das disciplinas embaralhada), em vez de varrer a lista na ordem do
    // edital — antes o empréstimo vinha quase todo da 1ª disciplina com
    // acervo grande (ENEM 180 saía com 80 de Português para 40 vagas).
    const pools = shuffleWithSeed(
      activeSubjects.map((subj) =>
        unseenFirst([
          ...staticPoolFor(subj.id).ordered,
          ...shuffleWithSeed(getCappedGeneratedIndices(subj.id), randomSeed()).map((index) =>
            generateQuestionAt(subj.id, index)
          ),
        ])
      ),
      randomSeed()
    );
    for (const relax of [
      {},
      { allowModelRepeat: true },
      { allowModelRepeat: true, allowOptionMismatch: true },
    ]) {
      let progressed = true;
      while (result.length < targetTotal && progressed) {
        progressed = false;
        for (const pool of pools) {
          if (result.length >= targetTotal) break;
          for (const q of pool) {
            if (tryAdd(ctx(q), relax)) {
              progressed = true;
              break;
            }
          }
        }
      }
      if (result.length >= targetTotal) break;
    }
  }
  return spaceRepeatedModels(result);
}

export function getSubjectQuestionCounts(
  customQuestions: Question[],
  contestSubjects?: SubjectInfo[],
  contestId?: string
): Record<SubjectId, number> {
  const counts = {} as Record<SubjectId, number>;
  const targetSubjects = contestSubjects && contestSubjects.length > 0 ? contestSubjects : ALL_SUBJECTS;
  for (const subject of targetSubjects) counts[subject.id] = 0;
  for (const question of getBankQuestions(customQuestions, targetSubjects, contestId)) {
    if (counts[question.subjectId] !== undefined) counts[question.subjectId] += 1;
  }
  return counts;
}

export function getContestTargetedQuestionCount(
  customQuestions: Question[],
  contestSubjects: SubjectInfo[],
  contestId: string
): number {
  return getBankQuestions(customQuestions, contestSubjects, contestId)
    .filter((question) => isQuestionDirectlyTargeted(question, contestId)).length;
}

