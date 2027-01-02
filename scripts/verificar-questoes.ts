import {
  buildSimuladoQuestions,
  getExclusiveSimuladosForContest,
  getQuestionById,
  pickExclusiveExam,
  pickIbgeExclusiveExam,
  generateQuestionAt,
  getContestTargetedQuestionCount,
  getSubjectQuestionCounts,
  getUniqueGeneratedIndices,
  isQuestionCompatibleWithContest,
  mapIbgePortuguesQuestion,
  mapIprevQuestion,
  MAX_GENERATED_VARIANTS_PER_MODEL,
  questionModelKey,
  queryQuestionPage,
} from '../src/data/questionEngine';
import type { QuestionFilter } from '../src/data/questionEngine';
import { ALL_SUBJECTS } from '../src/data/syllabus';
import { BUILTIN_CONTEST_CONFIGS } from '../src/data/contestEngine';
import { REAL_EXAM_QUESTIONS } from '../src/data/realExams';
import { PDF_BOOK_QUESTIONS } from '../src/data/pdfBookQuestions';
import { getAllVadeMecumQuestions } from '../src/data/lawQuestionGenerator';
import { balanceQuestionOptions } from '../src/data/questionBalancer';
import { CURATED_QUESTIONS } from '../src/data/curatedQuestions';
import { PORTUGUES_QUESTIONS } from '../src/data/portuguesQuestions';
import { IBGE_BULK_QUESTIONS } from '../src/data/ibgeBulkQuestions';
import { IBGE_HARD_QUESTIONS } from '../src/data/ibgeHardQuestions';
import { IBGE_CES_QUESTIONS } from '../src/data/ibgeCesQuestions';
import { IBGE_CES2_QUESTIONS } from '../src/data/ibgeCes2Questions';
import { IBGE_CES3_QUESTIONS } from '../src/data/ibgeCes3Questions';
import { IBGE_CES4_QUESTIONS } from '../src/data/ibgeCes4Questions';
import { IBGE_VERTICALIZED_QUESTIONS } from '../src/data/ibgeVerticalizedQuestions';
import { IBGE_CHALLENGE_QUESTIONS } from '../src/data/ibgeChallengeQuestions';
import { IBGE_RECENSEADOR_TOPICS } from '../src/data/ibgeRecenseadorProgram';
import { IBGE_EXCLUSIVE_SIMULADOS } from '../src/data/ibgeExclusiveSimulados';
import { BCB_EXCLUSIVE_SIMULADOS } from '../src/data/bcbSimExclusiveSimulados';
import { IPREV_EXCLUSIVE_SIMULADOS } from '../src/data/iprevSimCadernos';
import { FOCUSED_PRACTICE_QUESTIONS, FOCUSED_VIDEO_LESSONS } from '../src/data/focusedStudyAdditions';
import { EXPANDED_CURATED_QUESTIONS } from '../src/data/expandedCuratedByArea';
import { EXPANDED_CURATED_PART2 } from '../src/data/expandedCuratedPart2';
import { CONTEST_TARGETED_QUESTIONS } from '../src/data/contestTargetedQuestions';
import { ADDITIONAL_TARGETED_QUESTIONS } from '../src/data/additionalTargetedQuestions';
import { BCB_TARGETED_QUESTIONS } from '../src/data/bcbTargetedQuestions';
import { BCB_QUESTOES_TREINO2 } from '../src/data/bcbQuestoesTreino2';
import { ENEM_AUTORAIS_HUMANAS_GEO } from '../src/data/enemAutoraisHumanasGeo';
import { ENEM_ITA_AUTORAIS_NATUREZA_INGLES } from '../src/data/enemItaAutoraisNaturezaIngles';
import { OAB_AUTORAIS } from '../src/data/oabAutorais';
import { IPREV_TARGETED_QUESTIONS } from '../src/data/iprevTargetedQuestions';
import { IPREV_QUESTOES_TREINO2 } from '../src/data/iprevQuestoesTreino2';
import { IPREV_VERTICALIZED_QUESTIONS } from '../src/data/iprevVerticalizedQuestions';
import { BOOK_RESOURCES, INITIAL_VIDEOS, STUDY_ARTICLES } from '../src/data/studyLibrary';
import { VIDEO_TOPIC_ASSIGNMENTS, videoTopicIdsForContest } from '../src/data/videoTopicMap';
import { interleavedTopicIds, trailDayFor } from '../src/data/studyTrail';
import { ARTICLE_INDEX, BOOK_INDEX, FOCUSED_VIDEO_INDEX, VIDEO_INDEX } from '../src/data/materialsIndex';
import type { ContestConfig, Question, UserStudyState } from '../src/types';
import { computeProgression, legacyXpOf, XP_LEVELS, XP_RULES } from '../src/services/xpEngine';
import {
  createInitialStudyState,
  mergeStudyStates,
  normalizeStudyState,
  recordSyncMeta,
} from '../src/services/storage';
import { DEFAULT_POMODORO, resolvePomodoroOnLoad } from '../src/services/pomodoroState';
import {
  ALL_QUESTION_BANK_GROUPS,
  QUESTION_BANK_GROUP_CHUNK_PREFIX,
  questionBankGroupsForContest,
} from '../src/data/questionBankGroups';
import {
  explanationLetterDivergence,
  foldQuality,
  hasCitationPrefixResidue,
  hasEquivalentOptions,
  isTemplateExplanation,
  loteBiases,
  missingBaseTextSuspect,
  similarPairs,
  vocabularyIssues,
} from './bancoQualidade';
import {
  isQuestionQuarantined,
  quarantineReason,
  quarantinedQuestionIds,
} from '../src/data/questionQuarantine';
import { existsSync, readFileSync } from 'node:fs';

const erros: string[] = [];
let totalVariantes = 0;

const genericClauses = [
  'segundo critério objetivo adotado pela banca examinadora',
  'conforme previsão expressa no regulamento aplicável',
  'independentemente de autorização específica da chefia',
];

function validateQuestion(question: Question, label: string): void {
  const balanced = balanceQuestionOptions(question);
  if (!Number.isInteger(balanced.correctIndex) || balanced.correctIndex < 0 || balanced.correctIndex >= balanced.options.length) {
    erros.push(`${label}: gabarito inválido`);
  }
  if (balanced.options.some((option) => !option.trim())) erros.push(`${label}: alternativa vazia`);
  const normalized = balanced.options.map((option) => option.trim().toLowerCase().replace(/\s+/g, ' '));
  if (new Set(normalized).size !== normalized.length) erros.push(`${label}: alternativas repetidas`);
  for (const option of balanced.options) {
    for (const clause of genericClauses) {
      if (option.includes(clause)) erros.push(`${label}: enriquecimento semântico na alternativa`);
    }
  }
}

// Travas de formatação (rodada 2027-01-01): o enunciado/alternativas/explicação
// só podem usar <b>/<u> balanceados e quebras de linha antes de cada inciso e
// do comando. Sem markdown cru (**), HTML estranho, espaços duplos, ligaturas
// de extração de PDF (ﬁ/ﬂ), frase colada, prefixo de alternativa duplicado
// ("A) ..." — exceto marcadores (A)–(E) citados no enunciado e "D. Pedro II"),
// inciso corrido sem quebra, comando final colado no texto-base e alternativa
// outlier com vazamento da próxima questão (>250 chars e >3x a mediana).
const ROMAN_SEQUENCE = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
const COMMAND_FINAL = /^(Assinale|Marque|Indique|Julgue|Determine|Calcule|Escolha|Identifique|Aponte|Selecione|Classifique|Relacione|Complete|Reescreva|Está correto|É correto|A sequência|Assinalem|Estão corretas|Está correta|Estão corretos|A correta|As corretas|Pode-se afirmar|Com base nessas|Com relação a|Diante d|As palavras grifadas|Os termos grifados)\b/;
function validateFormatting(question: Question, label: string): void {
  for (const text of [question.statement, ...question.options, question.explanation]) {
    if (/\*\*/.test(text)) erros.push(`${label}: markdown cru (**) no texto da questão`);
    if (/<\/?(?!b>|u>)[a-zA-Z][^>]*>/.test(text)) erros.push(`${label}: HTML além de <b>/<u>`);
    if ((text.match(/<b>/g) ?? []).length !== (text.match(/<\/b>/g) ?? []).length ||
        (text.match(/<u>/g) ?? []).length !== (text.match(/<\/u>/g) ?? []).length) {
      erros.push(`${label}: marcação <b>/<u> desbalanceada`);
    }
    if (/ {2,}|\t|\r|\n{3,}| \n/.test(text) || text !== text.trim()) erros.push(`${label}: espaços/quebras irregulares`);
    if (/ﬁ|ﬂ|ﬀ|ﬃ|ﬄ|�|&amp;|&lt;|&gt;|&quot;|&#\d+;|&nbsp;/.test(text)) erros.push(`${label}: caractere quebrado ou ligatura de PDF`);
    if (/[a-zà-ÿ][.!?][A-ZÀ-Þ]/.test(text)) erros.push(`${label}: frases coladas sem espaço`);
  }
  question.options.forEach((option, index) => {
    const prefix = option.match(/^\s*\(?([A-E])[).]\s+\S/);
    if (prefix && prefix[1].charCodeAt(0) - 65 === index &&
        !(question.statement.includes('(A)') && question.statement.includes('(E)')) &&
        !/^\s*[A-E]\.\s+[A-ZÀ-Þ][a-zà-ÿ]+\s+(I{1,3}|IV|V)\b/.test(option)) {
      erros.push(`${label}: prefixo de alternativa duplicado`);
    }
  });
  const lengths = question.options.map((option) => option.length);
  const median = [...lengths].sort((a, b) => a - b)[Math.floor(lengths.length / 2)];
  if (Math.max(...lengths) > 250 && Math.max(...lengths) > median * 3) {
    erros.push(`${label}: alternativa outlier (possível vazamento da próxima questão)`);
  }
  const statement = question.statement;
  const sequenceInline = (
    pattern: RegExp,
    key: (match: RegExpMatchArray) => string | number,
    start: string | number,
    step: (value: string | number) => string | number,
    minimum: number,
  ): boolean => {
    const sequence: RegExpMatchArray[] = [];
    let expected: string | number = start;
    for (const match of statement.matchAll(pattern)) {
      if (key(match) === expected) { sequence.push(match); expected = step(expected); }
    }
    return sequence.length >= minimum && sequence.some((match) => match[1] === ' ');
  };
  if (sequenceInline(/(^|\n| |<\/?u>)((I{1,3}|IV|V|VI{1,3}|IX|X)(?:\s*[\-–—]|\.)\s)/g,
      (match) => match[3], 'I', (value) => ROMAN_SEQUENCE[ROMAN_SEQUENCE.indexOf(value as string) + 1], 2)) {
    erros.push(`${label}: incisos romanos corridos sem quebra de linha`);
  } else if (sequenceInline(/(^|\n| |<\/?u>)((\d{1,2})[.)]\s)/g,
      (match) => Number(match[3]), 1, (value) => (value as number) + 1, 3)) {
    erros.push(`${label}: itens numerados corridos sem quebra de linha`);
  }
  if ((statement.match(/; [a-e]\)\s/g) ?? []).length >= 2 && /\ba\)\s/.test(statement)) {
    erros.push(`${label}: itens com letra corridos sem quebra de linha`);
  }
  if (statement.length >= 350) {
    const sentences = statement.split(/(?<=[.!?][”"']?)\s+/);
    const last = sentences[sentences.length - 1];
    if (sentences.length >= 3 && COMMAND_FINAL.test(last) && last.length <= 220 &&
        !statement.slice(0, statement.lastIndexOf(last)).endsWith('\n')) {
      erros.push(`${label}: comando final colado no texto-base`);
    }
  }
}

for (const { id } of ALL_SUBJECTS) {
  for (let index = 0; index < 1200; index++) {
    const q = generateQuestionAt(id, index);
    if (q.subjectId !== id) erros.push(`${q.id}: disciplina divergente`);
    validateQuestion(q, q.id);
  }
  const indices = getUniqueGeneratedIndices(id);
  for (const index of indices) { const q = generateQuestionAt(id, index); validateFormatting(q, q.id); }
  totalVariantes += indices.length;
  if (new Set(indices).size !== indices.length) erros.push(`${id}: índice duplicado na lista única`);
  console.log(`${id}: ${indices.length} variantes distintas`);
}

const staticGroups: [string, Question[]][] = [
  ['curadas', CURATED_QUESTIONS],
  ['portugues', PORTUGUES_QUESTIONS],
  ['provas reais', REAL_EXAM_QUESTIONS],
  ['livros e apostilas (PDF)', PDF_BOOK_QUESTIONS],
  ['vade mecum', getAllVadeMecumQuestions()],
  ['IBGE bulk', IBGE_BULK_QUESTIONS],
  ['IBGE difíceis', IBGE_HARD_QUESTIONS],
  ['IBGE Cesgranrio', IBGE_CES_QUESTIONS],
  ['IBGE Cesgranrio 2', IBGE_CES2_QUESTIONS],
  ['IBGE Cesgranrio 3', IBGE_CES3_QUESTIONS],
  ['IBGE Cesgranrio 4', IBGE_CES4_QUESTIONS],
  ['prática focada', FOCUSED_PRACTICE_QUESTIONS],
  ['cadernos exclusivos', IBGE_EXCLUSIVE_SIMULADOS.flatMap((exam) => exam.questions)],
  ['BCB direcionadas', BCB_TARGETED_QUESTIONS],
  ['BCB treino 2', BCB_QUESTOES_TREINO2],
  ['IPREV direcionadas', IPREV_TARGETED_QUESTIONS],
  ['IPREV treino 2', IPREV_QUESTOES_TREINO2],
  ['IPREV verticalizadas', IPREV_VERTICALIZED_QUESTIONS],
];
for (const [group, questions] of staticGroups) {
  for (const question of questions) validateQuestion(question, `${group}/${question.id}`);
}
const formattingGroups: [string, Question[]][] = [
  ...staticGroups,
  ['expandidas 1', EXPANDED_CURATED_QUESTIONS],
  ['expandidas 2', EXPANDED_CURATED_PART2],
  ['direcionadas por concurso', CONTEST_TARGETED_QUESTIONS],
  ['direcionadas adicionais', ADDITIONAL_TARGETED_QUESTIONS],
  ['ENEM autorais Humanas/Geo', ENEM_AUTORAIS_HUMANAS_GEO],
  ['ENEM/ITA autorais Natureza/Inglês', ENEM_ITA_AUTORAIS_NATUREZA_INGLES],
  ['OAB autorais', OAB_AUTORAIS],
  ['IBGE verticalizadas', IBGE_VERTICALIZED_QUESTIONS],
  ['IBGE desafio', IBGE_CHALLENGE_QUESTIONS],
  ['cadernos exclusivos BCB', BCB_EXCLUSIVE_SIMULADOS.flatMap((exam) => exam.questions)],
  ['cadernos exclusivos IPREV', IPREV_EXCLUSIVE_SIMULADOS.flatMap((exam) => exam.questions)],
];
for (const [group, questions] of formattingGroups) {
  for (const question of questions) validateFormatting(question, `${group}/${question.id}`);
}

const videos = [...FOCUSED_VIDEO_LESSONS, ...INITIAL_VIDEOS];
if (new Set(videos.map((video) => video.id)).size !== videos.length) erros.push('Videoteca: IDs duplicados');
if (new Set(videos.map((video) => video.youtubeId)).size !== videos.length) erros.push('Videoteca: vídeos do YouTube duplicados');

// Videoaulas por tópico (IBGE, BCB, IPREV-MA): tópico válido do edital do
// respectivo concurso, ID do YouTube bem-formado e cobertura mínima
// alcançada na curadoria de 2027-01-01 — IBGE 41/44 (CT15/CT18/CT19 sem
// vídeo aceitável), BCB 45/45, IPREV 85/87 (iprev-tech-search e
// iprev-prev-ma sem vídeo aceitável; não forçar lixo).
{
  const minCoverage: Record<string, number> = {
    'ibge-apm-2026': 41,
    'bcb-2026': 45,
    'iprev-ma-2026': 85,
  };
  const videoIds = new Set(videos.map((video) => video.id));
  for (const videoId of Object.keys(VIDEO_TOPIC_ASSIGNMENTS)) {
    if (!videoIds.has(videoId)) erros.push(`Videoteca: atribuição para vídeo inexistente ${videoId}`);
  }
  for (const video of videos) {
    if (!/^[\w-]{11}$/.test(video.youtubeId)) {
      erros.push(`Videoteca/${video.id}: youtubeId malformado ${video.youtubeId}`);
    }
  }
  for (const [contestId, min] of Object.entries(minCoverage)) {
    const config = BUILTIN_CONTEST_CONFIGS[contestId];
    const topicIds = new Set(config.subjects.flatMap((subj) => subj.topics.map((t) => t.id)));
    const covered = new Set<string>();
    for (const video of videos) {
      for (const topicId of videoTopicIdsForContest(video, contestId)) {
        if (!topicIds.has(topicId)) erros.push(`Videoteca/${video.id}: tópico inexistente em ${contestId}: ${topicId}`);
        else covered.add(topicId);
      }
    }
    if (covered.size < min) {
      erros.push(`Videoteca ${contestId}: cobertura por tópico caiu para ${covered.size}/${topicIds.size} (mínimo ${min})`);
    }
  }
  // Trilha BCB/IPREV: todos os tópicos exatamente uma vez entre 01/02 e 04/04/2027.
  for (const contestId of ['bcb-2026', 'iprev-ma-2026']) {
    const config = BUILTIN_CONTEST_CONFIGS[contestId];
    const all = interleavedTopicIds(config);
    if (new Set(all).size !== all.length) erros.push(`Trilha ${contestId}: tópico repetido na distribuição`);
    const seen = new Set<string>();
    for (let d = new Date(2027, 1, 1); d <= new Date(2027, 3, 4); d.setDate(d.getDate() + 1)) {
      const day = trailDayFor(config, new Date(d));
      for (const id of day?.topicIds ?? []) {
        if (seen.has(id)) erros.push(`Trilha ${contestId}: tópico repetido entre dias: ${id}`);
        seen.add(id);
      }
    }
    if (seen.size !== all.length) {
      erros.push(`Trilha ${contestId}: cobre ${seen.size}/${all.length} tópicos entre 01/02 e 04/04/2027`);
    }
  }
}

for (const question of FOCUSED_PRACTICE_QUESTIONS) {
  const contest = BUILTIN_CONTEST_CONFIGS[question.examInfo?.contestId ?? ''];
  const subject = contest?.subjects.find((item) => item.id === question.subjectId);
  if (!subject?.topics.some((topic) => topic.id === question.topicId)) {
    erros.push(`prática focada/${question.id}: tópico inexistente ${question.topicId}`);
  }
}
for (const question of IBGE_BULK_QUESTIONS) {
  const subject = BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'].subjects.find((item) => item.id === question.subjectId);
  if (!subject?.topics.some((topic) => topic.id === question.topicId)) {
    erros.push(`IBGE bulk/${question.id}: tópico inexistente ${question.topicId}`);
  }
}

const rlmSamples = Array.from({ length: 120 }, (_, index) => generateQuestionAt('rlm', index));
if (!rlmSamples.some((question) => question.statement.includes('média aritmética')) ||
    !rlmSamples.some((question) => question.statement.includes('mediana'))) {
  erros.push('RLM: ramo média/mediana inacessível');
}
const logisticsSamples = Array.from({ length: 120 }, (_, index) => generateQuestionAt('logistica_patrimonial', index));
if (!logisticsSamples.some((question) => question.statement.includes('PEPS')) ||
    !logisticsSamples.some((question) => question.statement.includes('Custo Médio Ponderado'))) {
  erros.push('Logística: ramo PEPS/custo médio inacessível');
}

for (const contest of Object.values(BUILTIN_CONTEST_CONFIGS)) {
  const subjectQuestions = contest.subjects.reduce((sum, subject) => sum + subject.examQuestions, 0);
  if (subjectQuestions > 0 && subjectQuestions !== contest.totalQuestions) {
    erros.push(`${contest.id}: disciplinas somam ${subjectQuestions}, esperado ${contest.totalQuestions}`);
  }
}
const ibgeConfig = BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'];
const ibgePoints = ibgeConfig.subjects.reduce((sum, subject) => sum + subject.maxPoints, 0);
if (Math.abs(ibgePoints - ibgeConfig.maxScore) > 0.001) erros.push(`IBGE: pontos ${ibgePoints}, esperado ${ibgeConfig.maxScore}`);
const bcbConfig = BUILTIN_CONTEST_CONFIGS['bcb-2026'];
const bcbPoints = bcbConfig.subjects.reduce((sum, subject) => sum + subject.maxPoints, 0);
if (Math.abs(bcbPoints - bcbConfig.maxScore) > 0.001) erros.push(`BCB: pontos ${bcbPoints}, esperado ${bcbConfig.maxScore}`);

const realOrLawIds = new Set([
  ...REAL_EXAM_QUESTIONS,
  ...PDF_BOOK_QUESTIONS,
  ...getAllVadeMecumQuestions(),
].map((question) => question.id));

// Auditoria específica das questões extraídas de livros e apostilas
if (new Set(PDF_BOOK_QUESTIONS.map((q) => q.id)).size !== PDF_BOOK_QUESTIONS.length) {
  erros.push('PDF: IDs duplicados');
}
for (const q of PDF_BOOK_QUESTIONS) {
  if (q.correctIndex < 0 || q.correctIndex >= q.options.length) {
    erros.push(`PDF/${q.id}: gabarito fora das alternativas`);
  }
  if (!q.explanation.trim()) erros.push(`PDF/${q.id}: sem justificativa/gabarito documentado`);
  if (!/^PDF-(SERIE|RLM|APOST)-/.test(q.id)) erros.push(`PDF/${q.id}: identificador fora do padrão`);
  for (const text of [q.statement, ...q.options]) {
    if ((text.match(/<u>/g) ?? []).length !== (text.match(/<\/u>/g) ?? []).length ||
        (text.match(/<b>/g) ?? []).length !== (text.match(/<\/b>/g) ?? []).length) {
      erros.push(`PDF/${q.id}: marcação de destaque desbalanceada`);
    }
  }
}

const makeFilter = (contest: ContestConfig, overrides: Partial<QuestionFilter> = {}): QuestionFilter => ({
  subjectId: 'all',
  topicId: 'all',
  difficulty: 'all',
  source: 'all',
  status: 'all',
  contestId: contest.id,
  contestName: contest.name,
  contestBanca: contest.banca,
  onlyTargetedForContest: false,
  onlyRealAndLaw: false,
  onlyWithImages: false,
  search: '',
  page: 0,
  pageSize: 1,
  ...overrides,
});

const runQuery = (contest: ContestConfig, overrides: Partial<QuestionFilter> = {}) =>
  queryQuestionPage(makeFilter(contest, overrides), {}, [], [], contest.subjects);

const customContest = BUILTIN_CONTEST_CONFIGS['bcb-2026'];
const customBase = REAL_EXAM_QUESTIONS.find(
  (question) => customContest.subjects.some((subject) => subject.id === question.subjectId)
    && isQuestionCompatibleWithContest(question, customContest.id)
);
if (!customBase) throw new Error('Não há questão real compatível para o teste de importação');
const customQuestions: Question[] = [
  { ...customBase, id: 'CUSTOM-DUPLICADA', source: 'propria' },
  { ...customBase, id: 'CUSTOM-UNICA', statement: `${customBase.statement} Contexto único de importação.`, source: 'propria' },
];
const customAll = queryQuestionPage(
  makeFilter(customContest, { pageSize: 10000 }), {}, [], customQuestions, customContest.subjects
);
const duplicateEntries = customAll.items.filter((question) => question.id === customBase.id || question.id === 'CUSTOM-DUPLICADA');
if (duplicateEntries.length !== 1) erros.push('Questão importada duplicou uma questão real no banco canônico');
if (!customAll.items.some((question) => question.id === 'CUSTOM-UNICA')) erros.push('Questão única importada foi removida indevidamente');
const customCountSum = Object.values(getSubjectQuestionCounts(customQuestions, customContest.subjects, customContest.id))
  .reduce((sum, count) => sum + count, 0);
if (customCountSum !== customAll.totalInBank) erros.push('Contador por disciplina difere do banco com questões importadas');
const customTargeted = queryQuestionPage(
  makeFilter(customContest, { onlyTargetedForContest: true, pageSize: 10000 }), {}, [], customQuestions, customContest.subjects
);
const customTargetedCount = getContestTargetedQuestionCount(customQuestions, customContest.subjects, customContest.id);
if (customTargeted.totalMatched !== customTargetedCount || customTargeted.targetedCount !== customTargetedCount) {
  erros.push('Contador de direcionadas diverge com questões personalizadas');
}

for (const contest of Object.values(BUILTIN_CONTEST_CONFIGS)) {
  const all = runQuery(contest);
  if (['iprev-ma-2026', 'ibge-apm-2026'].includes(contest.id)) {
    const bcbGenerated = runQuery(contest, { source: 'gerada', pageSize: 10000 }).items.find((question) => question.banca.includes('BCB 2026'));
    if (bcbGenerated) erros.push(`${contest.id}: questão BCB vazou para o banco (${bcbGenerated.id})`);
  }
  if (all.totalMatched !== all.totalInBank) {
    erros.push(`${contest.id}: total filtrado ${all.totalMatched} difere do banco ${all.totalInBank}`);
  }
  const counts = getSubjectQuestionCounts([], contest.subjects, contest.id);
  const countSum = Object.values(counts).reduce((sum, count) => sum + count, 0);
  if (countSum !== all.totalInBank) {
    erros.push(`${contest.id}: soma por disciplina ${countSum} difere do total ${all.totalInBank}`);
  }
  const targeted = runQuery(contest, { onlyTargetedForContest: true });
  const targetedCount = getContestTargetedQuestionCount([], contest.subjects, contest.id);
  if (targeted.totalMatched !== targetedCount || targeted.targetedCount !== targetedCount) {
    erros.push(`${contest.id}: direcionadas ${targeted.totalMatched}/${targeted.targetedCount} difere do contador ${targetedCount}`);
  }
  const realAndLaw = runQuery(contest, { onlyRealAndLaw: true, pageSize: 10000 });
  const invalidRealAndLaw = realAndLaw.items.find((question) => !realOrLawIds.has(question.id));
  if (invalidRealAndLaw) erros.push(`${contest.id}: filtro Real+Lei incluiu ${invalidRealAndLaw.id}`);
  const realCount = REAL_EXAM_QUESTIONS.filter((question) =>
    question.source === 'prova_real' &&
    contest.subjects.some((subject) => subject.id === question.subjectId) &&
    isQuestionCompatibleWithContest(question, contest.id)
  ).length;
  if (['ibge-apm-2026', 'iprev-ma-2026'].includes(contest.id) && realCount === 0) {
    erros.push(`${contest.id}: caderno de provas reais ficou vazio`);
  }

  const meta = {
    id: contest.id,
    name: contest.name,
    banca: contest.banca,
    totalQuestions: contest.totalQuestions,
    generalQuestions: contest.generalQuestions,
    specificQuestions: contest.specificQuestions,
  };
  for (const [mode, divisor] of [['completo_80', 1], ['meio_40', 2], ['rapido_20', 4]] as const) {
    const questions = buildSimuladoQuestions(mode, [], undefined, contest.subjects, meta);
    const expected = Math.round(contest.totalQuestions / divisor);
    if (questions.length !== expected) erros.push(`${contest.id} ${mode}: ${questions.length} questões, esperado ${expected}`);
    if (new Set(questions.map((question) => question.id)).size !== questions.length) {
      erros.push(`${contest.id} ${mode}: IDs duplicados`);
    }
    // IBGE/BCB/IPREV completo é caderno inédito (simuladoOnly por desenho);
    // os demais modos/concursos sorteiam do banco e não podem trazer
    // questão reservada.
    const isExclusiveCompleto =
      mode === 'completo_80' &&
      ['ibge-apm-2026', 'bcb-2026', 'iprev-ma-2026'].includes(contest.id);
    const invalid = isExclusiveCompleto
      ? questions.find((question) => !question.simuladoOnly)
      : questions.find((question) => question.simuladoOnly || !isQuestionCompatibleWithContest(question, contest.id));
    if (invalid) erros.push(`${contest.id} ${mode}: questão incompatível ${invalid.id}`);
  }
}

const variantContest = BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'];
const easyVariants = runQuery(variantContest, {
  subjectId: 'historia_geo_ma',
  source: 'gerada',
  difficulty: 'facil',
  pageSize: 1000,
});
if (easyVariants.items.length === 0 || easyVariants.items.some((question) => question.difficulty !== 'facil')) {
  erros.push('Variantes de Difficulty foram perdidas ou filtradas incorretamente');
}
const generatedVariants = runQuery(variantContest, {
  subjectId: 'historia_geo_ma',
  source: 'gerada',
  pageSize: 10000,
});
if (!generatedVariants.items.some((question) => question.id === 'GEN-MA-0001')) {
  erros.push('Variante GEN-MA-0001 ausente do banco');
}
if (generatedVariants.items.some((question) => question.id === 'GEN-MA-0006')) {
  erros.push('Variante GEN-MA-0006 duplicada não foi removida na deduplicação');
}

// ---------------------------------------------------------------------------
// IBGE Recenseador: trava contra "questões sem sentido" e conteúdo raso.
// Origem: o bulk antigo repetia os mesmos modelos com "versão/registro N"
// falso no enunciado (mesma questão 5–9x), tinha item com dois gabaritos
// defensáveis e alternativas-fragmento; os guias por tópico eram um template
// genérico com atividades meta ("qual primeiro procedimento ajuda a dominar
// o tópico?"). Estas checagens impedem a regressão.
// ---------------------------------------------------------------------------
{
  const ibgeTopics = Object.values(IBGE_RECENSEADOR_TOPICS).flat();
  const ibgeTopicIds = new Set(ibgeTopics.map((topic) => topic.id));
  const ibgeTargeted: [string, Question[]][] = [
    ['IBGE bulk', IBGE_BULK_QUESTIONS],
    ['IBGE verticalizadas', IBGE_VERTICALIZED_QUESTIONS],
    ['IBGE desafio', IBGE_CHALLENGE_QUESTIONS],
    ['IBGE cadernos', IBGE_EXCLUSIVE_SIMULADOS.flatMap((exam) => exam.questions)],
  ];
  const fakeVersion = /\b(versão|registro|procedimento|orientação|instrução|situação|operação|expediente|questionário|percurso|frase|caso)\s+\d+\b/i;
  const placeholder = /\b(lorem|placeholder|TODO|XXX|undefined|NaN)\b/;
  const seenStems = new Map<string, string>();
  for (const [group, questions] of ibgeTargeted) {
    for (const q of questions) {
      const label = `${group}/${q.id}`;
      if (!ibgeTopicIds.has(q.topicId)) erros.push(`${label}: tópico fora do edital IBGE (${q.topicId})`);
      if (q.options.length !== 5) erros.push(`${label}: esperado 5 alternativas, tem ${q.options.length}`);
      if (q.statement.trim().length < 20) erros.push(`${label}: enunciado curto demais`);
      if (q.explanation.trim().length < 40) erros.push(`${label}: explicação curta demais (não ensina)`);
      if (fakeVersion.test(q.statement)) erros.push(`${label}: número falso de versão/registro no enunciado`);
      if (placeholder.test(q.statement) || q.options.some((o) => placeholder.test(o))) {
        erros.push(`${label}: placeholder no enunciado/alternativas`);
      }
      // Mesma questão disfarçada: enunciado E alternativas iguais ignorando
      // números (variante paramétrica de matemática, com contas diferentes,
      // é treino legítimo; repetir enunciado+opções com "versão N" não é).
      const stem =
        q.statement.toLowerCase().replace(/\d+([.,]\d+)?/g, '#').replace(/\s+/g, ' ').trim() +
        ' || ' +
        [...q.options].sort().join(' | ').toLowerCase();
      const previous = seenStems.get(stem);
      if (previous) erros.push(`${label}: enunciado repetido (mesmo modelo de ${previous})`);
      else seenStems.set(stem, q.id);
    }
  }
  // Cobertura mínima por tópico: verticalizadas (2) + desafio (1) + bulk.
  const perTopic = new Map<string, number>();
  for (const [, questions] of ibgeTargeted.slice(0, 3)) {
    for (const q of questions) perTopic.set(q.topicId, (perTopic.get(q.topicId) ?? 0) + 1);
  }
  for (const topic of ibgeTopics) {
    if ((perTopic.get(topic.id) ?? 0) < 4) {
      erros.push(`IBGE ${topic.code} (${topic.id}): só ${perTopic.get(topic.id) ?? 0} questões de treino`);
    }
  }
  // Conteúdo profundo: os 44 guias precisam de seções próprias, texto
  // substancial e ao menos 3 atividades de fixação reais por tópico.
  const guides = STUDY_ARTICLES.filter((a) => a.id.startsWith('guide-ibge-rec-'));
  if (guides.length !== ibgeTopics.length) {
    erros.push(`IBGE guias: ${guides.length} artigos para ${ibgeTopics.length} tópicos`);
  }
  const seenBodies = new Map<string, string>();
  const metaActivity = /primeiro procedimento ajuda a dominar|aplicação correta deste tópico|memorizar o nome do tópico/i;
  for (const guide of guides) {
    const label = `IBGE guia/${guide.id}`;
    if (!guide.topicId || !ibgeTopicIds.has(guide.topicId)) erros.push(`${label}: topicId inválido`);
    if (guide.sections.length < 5) erros.push(`${label}: só ${guide.sections.length} seções`);
    const bodyChars = guide.sections.reduce((sum, s) => sum + s.body.length, 0);
    if (bodyChars < 3000) erros.push(`${label}: conteúdo raso (${bodyChars} caracteres de corpo)`);
    for (const section of guide.sections) {
      const key = section.body.trim().toLowerCase().replace(/\s+/g, ' ');
      const previous = seenBodies.get(key);
      if (previous) erros.push(`${label}: seção repetida de ${previous} (template genérico)`);
      else seenBodies.set(key, guide.id);
    }
    const activities = guide.activities ?? [];
    if (activities.length < 3) erros.push(`${label}: só ${activities.length} atividades de fixação`);
    for (const act of activities) {
      if (metaActivity.test(act.prompt)) erros.push(`${label}/${act.id}: atividade meta genérica`);
      if (act.options.length !== 4) erros.push(`${label}/${act.id}: esperado 4 alternativas`);
      if (new Set(act.options.map((o) => o.trim().toLowerCase())).size !== act.options.length) {
        erros.push(`${label}/${act.id}: alternativas repetidas`);
      }
      if (act.correctIndex < 0 || act.correctIndex >= act.options.length) {
        erros.push(`${label}/${act.id}: gabarito fora do intervalo`);
      }
      if (act.feedback.trim().length < 60) erros.push(`${label}/${act.id}: feedback curto demais`);
    }
  }
}


// ---------------------------------------------------------------------------
// IBGE lote DIFÍCIL (ibge-hard-*): anti-repetição é o coração do pedido.
// Nenhuma questão do lote pode colidir — enunciado normalizado (sem acento,
// números mascarados) idêntico ou com similaridade de tokens >= 0,8 — com
// qualquer outra questão do banco IBGE (incl. cadernos exclusivos) nem
// dentro do próprio lote. Cobertura mínima: CT>=3, MAT>=2, LP>=2 por tópico.
// ---------------------------------------------------------------------------
{
  const normalize = (text: string) =>
    text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\d+([.,]\d+)?/g, '#').replace(/[^a-z# ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  const tokensOf = (text: string) => new Set(normalize(text).split(' ').filter(Boolean));
  const jaccard = (a: Set<string>, b: Set<string>) => {
    let inter = 0;
    for (const t of a) if (b.has(t)) inter += 1;
    return inter / (a.size + b.size - inter || 1);
  };
  const hardIds = new Set(IBGE_HARD_QUESTIONS.map((q) => q.id));
  if (hardIds.size !== IBGE_HARD_QUESTIONS.length) erros.push('IBGE difíceis: IDs duplicados no lote');
  const bank = runQuery(ibgeConfig, { pageSize: 100000 }).items
    .filter((q) => !hardIds.has(q.id));
  const others = [
    ...bank,
    ...IBGE_EXCLUSIVE_SIMULADOS.flatMap((exam) => exam.questions),
  ].map((q) => ({ id: q.id, norm: normalize(q.statement), tokens: tokensOf(q.statement) }));
  const seenHard: { id: string; norm: string; tokens: Set<string> }[] = [];
  const perHardTopic = new Map<string, number>();
  for (const q of IBGE_HARD_QUESTIONS) {
    const label = `IBGE difíceis/${q.id}`;
    if (!/^ibge-hard-(ct|mat|lp)\d{2}-\d{2}$/.test(q.id)) erros.push(`${label}: id fora do padrão ibge-hard-*`);
    if (q.difficulty !== 'dificil') erros.push(`${label}: dificuldade deveria ser 'dificil'`);
    if (q.options.length !== 5) erros.push(`${label}: esperado 5 alternativas`);
    if (q.explanation.trim().length < 150) erros.push(`${label}: explicação curta demais para questão difícil`);
    if (q.examInfo?.contestId !== 'ibge-apm-2026') erros.push(`${label}: sem examInfo.contestId do IBGE`);
    perHardTopic.set(q.topicId, (perHardTopic.get(q.topicId) ?? 0) + 1);
    const norm = normalize(q.statement);
    const tokens = tokensOf(q.statement);
    for (const other of [...others, ...seenHard]) {
      if (other.norm === norm) {
        erros.push(`${label}: enunciado repetido (idêntico normalizado a ${other.id})`);
        break;
      }
      if (jaccard(tokens, other.tokens) >= 0.8) {
        erros.push(`${label}: enunciado quase repetido de ${other.id} (similaridade >= 0,8)`);
        break;
      }
    }
    seenHard.push({ id: q.id, norm, tokens });
  }
  for (const topic of IBGE_RECENSEADOR_TOPICS.ibge_tecnicos) {
    if ((perHardTopic.get(topic.id) ?? 0) < 3) erros.push(`IBGE difíceis ${topic.code}: só ${perHardTopic.get(topic.id) ?? 0} questões (mínimo 3)`);
  }
  for (const topic of [...IBGE_RECENSEADOR_TOPICS.rlm, ...IBGE_RECENSEADOR_TOPICS.portugues]) {
    if ((perHardTopic.get(topic.id) ?? 0) < 2) erros.push(`IBGE difíceis ${topic.code}: só ${perHardTopic.get(topic.id) ?? 0} questões (mínimo 2)`);
  }
}

// ---------------------------------------------------------------------------
// Lote Cesgranrio "anatomia da banca" (ibge-ces-*): contextualização
// detalhada + comando separado em parágrafo próprio + 5 alternativas.
// Mesma trava anti-repetição do lote ibge-hard-* (normalizado, números
// mascarados, similaridade >= 0,8 falha), cobertura mínima de 2 por
// tópico nos 44 tópicos, enunciado longo de verdade (>= 250 caracteres,
// com quebra de parágrafo entre contextualização e comando) e
// explicação substantiva (>= 400 caracteres).
// ---------------------------------------------------------------------------
{
  const normalize = (text: string) =>
    text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
      .replace(/\d+([.,]\d+)?/g, '#').replace(/[^a-z# ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  const tokensOf = (text: string) => new Set(normalize(text).split(' ').filter(Boolean));
  const jaccard = (a: Set<string>, b: Set<string>) => {
    let inter = 0;
    for (const t of a) if (b.has(t)) inter += 1;
    return inter / (a.size + b.size - inter || 1);
  };
  const cesAll = [...IBGE_CES_QUESTIONS, ...IBGE_CES2_QUESTIONS, ...IBGE_CES3_QUESTIONS];
  const cesIds = new Set(cesAll.map((q) => q.id));
  if (cesIds.size !== cesAll.length) erros.push('IBGE Cesgranrio: IDs duplicados nos lotes');
  const bank = runQuery(ibgeConfig, { pageSize: 100000 }).items
    .filter((q) => !cesIds.has(q.id));
  const others = [
    ...bank,
    ...IBGE_EXCLUSIVE_SIMULADOS.flatMap((exam) => exam.questions),
  ].map((q) => ({ id: q.id, norm: normalize(q.statement), tokens: tokensOf(q.statement) }));
  const seenCes: { id: string; norm: string; tokens: Set<string> }[] = [];
  const perCesTopic = new Map<string, number>();
  const perCes2Topic = new Map<string, number>();
  const perCes3Topic = new Map<string, number>();
  for (const q of cesAll) {
    const label = `IBGE Cesgranrio/${q.id}`;
    if (!/^ibge-ces[23]?-(ct|mat|lp)\d{2}-\d{2}$/.test(q.id)) erros.push(`${label}: id fora do padrão ibge-ces*`);
    if (q.id.startsWith('ibge-ces2-')) perCes2Topic.set(q.topicId, (perCes2Topic.get(q.topicId) ?? 0) + 1);
    if (q.id.startsWith('ibge-ces3-')) perCes3Topic.set(q.topicId, (perCes3Topic.get(q.topicId) ?? 0) + 1);
    if (q.difficulty !== 'dificil') erros.push(`${label}: dificuldade deveria ser 'dificil'`);
    if (q.options.length !== 5) erros.push(`${label}: esperado 5 alternativas`);
    if (q.statement.trim().length < 250) erros.push(`${label}: contextualização curta demais para o padrão Cesgranrio`);
    if (!q.statement.includes('\n\n')) erros.push(`${label}: comando deveria vir em parágrafo próprio (\\n\\n)`);
    if (q.explanation.trim().length < 400) erros.push(`${label}: explicação curta demais para questão difícil`);
    if (q.examInfo?.contestId !== 'ibge-apm-2026') erros.push(`${label}: sem examInfo.contestId do IBGE`);
    perCesTopic.set(q.topicId, (perCesTopic.get(q.topicId) ?? 0) + 1);
    const norm = normalize(q.statement);
    const tokens = tokensOf(q.statement);
    for (const other of [...others, ...seenCes]) {
      if (other.norm === norm) {
        erros.push(`${label}: enunciado repetido (idêntico normalizado a ${other.id})`);
        break;
      }
      if (jaccard(tokens, other.tokens) >= 0.8) {
        erros.push(`${label}: enunciado quase repetido de ${other.id} (similaridade >= 0,8)`);
        break;
      }
    }
    seenCes.push({ id: q.id, norm, tokens });
  }
  for (const topic of [
    ...IBGE_RECENSEADOR_TOPICS.ibge_tecnicos,
    ...IBGE_RECENSEADOR_TOPICS.rlm,
    ...IBGE_RECENSEADOR_TOPICS.portugues,
  ]) {
    if ((perCesTopic.get(topic.id) ?? 0) < 7) erros.push(`IBGE Cesgranrio ${topic.code}: só ${perCesTopic.get(topic.id) ?? 0} questões nos três lotes (mínimo 7)`);
    if ((perCes3Topic.get(topic.id) ?? 0) < 3) erros.push(`IBGE Cesgranrio 3 ${topic.code}: só ${perCes3Topic.get(topic.id) ?? 0} questões (mínimo 3)`);
    if ((perCes2Topic.get(topic.id) ?? 0) < 2) erros.push(`IBGE Cesgranrio 2 ${topic.code}: só ${perCes2Topic.get(topic.id) ?? 0} questões (mínimo 2)`);
  }
}

// ---------------------------------------------------------------------------
// Lote 4 autoral IBGE (ibge-ces4-*): 180 questões de treino no padrão
// Cesgranrio, dificuldade mista com peso difícil e rotulagem honesta de
// autoral (nunca prova_real). Distribuição pela auditoria de
// profundidade: CT 91 (vale 30/60), MAT 56, LP 33 concentrado nos
// tópicos rasos. Travas: mínimo por tópico, formatação nova (comando
// em parágrafo próprio, incisos em linhas próprias), zero EXCETO,
// gabaritos distribuídos e anti-repetição contra treino + inéditas.
// ---------------------------------------------------------------------------
{
  const normalize = (text: string) =>
    text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\d+([.,]\d+)?/g, '#').replace(/[^a-z# ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  const tokensOf = (text: string) => new Set(normalize(text).split(' ').filter(Boolean));
  const jaccard = (a: Set<string>, b: Set<string>) => {
    let inter = 0;
    for (const t of a) if (b.has(t)) inter += 1;
    return inter / (a.size + b.size - inter || 1);
  };
  const lote = IBGE_CES4_QUESTIONS;
  if (lote.length !== 180) erros.push(`IBGE Cesgranrio 4: ${lote.length} questões, esperado 180`);
  const ces4Ids = new Set(lote.map((q) => q.id));
  if (ces4Ids.size !== lote.length) erros.push('IBGE Cesgranrio 4: IDs duplicados no lote');
  const bySubject = new Map<string, number>();
  const byDifficulty = new Map<string, number>();
  const byAnswer = new Map<number, number>();
  const perTopic = new Map<string, number>();
  let withLineItems = 0;
  for (const q of lote) {
    bySubject.set(q.subjectId, (bySubject.get(q.subjectId) ?? 0) + 1);
    byDifficulty.set(q.difficulty, (byDifficulty.get(q.difficulty) ?? 0) + 1);
    byAnswer.set(q.correctIndex, (byAnswer.get(q.correctIndex) ?? 0) + 1);
    perTopic.set(q.topicId, (perTopic.get(q.topicId) ?? 0) + 1);
    if (/\n(I{1,3}|IV|V)\. /.test(q.statement) || q.statement.includes('\n— <b>')) withLineItems += 1;
  }
  if (bySubject.get('ibge_tecnicos') !== 91 || bySubject.get('rlm') !== 56 || bySubject.get('portugues') !== 33) {
    erros.push(`IBGE Cesgranrio 4: distribuição ${JSON.stringify([...bySubject])}, esperado CT 91/MAT 56/LP 33`);
  }
  if ((byDifficulty.get('dificil') ?? 0) < 90 || (byDifficulty.get('medio') ?? 0) < 40 || (byDifficulty.get('facil') ?? 0) < 15) {
    erros.push(`IBGE Cesgranrio 4: dificuldade não é mista com peso difícil (${JSON.stringify([...byDifficulty])})`);
  }
  for (let i = 0; i < 5; i++) {
    if ((byAnswer.get(i) ?? 0) < 30) erros.push(`IBGE Cesgranrio 4: gabarito ${'ABCDE'[i]} só ${byAnswer.get(i) ?? 0} vezes (mínimo 30)`);
  }
  if (withLineItems < 8) erros.push(`IBGE Cesgranrio 4: só ${withLineItems} questões com incisos/itens em linhas próprias (mínimo 8)`);
  const minPerTopic = (topicId: string) =>
    topicId.startsWith('ibge-rec-ct-') || topicId.startsWith('ibge-rec-mat-') ? 4
    : topicId === 'ibge-rec-pt-01' ? 5
    : topicId === 'ibge-rec-pt-03' || topicId === 'ibge-rec-pt-06' ? 4
    : topicId === 'ibge-rec-pt-04' || topicId === 'ibge-rec-pt-07' ? 1
    : 3;
  for (const topic of [
    ...IBGE_RECENSEADOR_TOPICS.ibge_tecnicos,
    ...IBGE_RECENSEADOR_TOPICS.rlm,
    ...IBGE_RECENSEADOR_TOPICS.portugues,
  ]) {
    if ((perTopic.get(topic.id) ?? 0) < minPerTopic(topic.id)) {
      erros.push(`IBGE Cesgranrio 4 ${topic.code}: só ${perTopic.get(topic.id) ?? 0} questões (mínimo ${minPerTopic(topic.id)})`);
    }
  }
  const bank = runQuery(ibgeConfig, { pageSize: 100000 }).items
    .filter((q) => !ces4Ids.has(q.id));
  const others = [
    ...bank,
    ...IBGE_EXCLUSIVE_SIMULADOS.flatMap((exam) => exam.questions),
  ].map((q) => ({ id: q.id, norm: normalize(q.statement), tokens: tokensOf(q.statement) }));
  const seen: { id: string; norm: string; tokens: Set<string> }[] = [];
  for (const q of lote) {
    const label = `IBGE Cesgranrio 4/${q.id}`;
    if (!/^ibge-ces4-(ct|mat|lp)\d{2}-\d{2}$/.test(q.id)) erros.push(`${label}: id fora do padrão ibge-ces4-*`);
    if (q.options.length !== 5) erros.push(`${label}: esperado 5 alternativas`);
    if (q.statement.trim().length < 220) erros.push(`${label}: contextualização curta demais para o padrão Cesgranrio`);
    if (!q.statement.includes('\n\n')) erros.push(`${label}: comando deveria vir em parágrafo próprio (\\n\\n)`);
    if (q.explanation.trim().length < 220 || !q.explanation.includes('\n\n')) erros.push(`${label}: explicação curta ou sem formatação em parágrafos`);
    if (/\bEXCETO\b/i.test(q.statement)) erros.push(`${label}: comando com EXCETO fora do padrão do lote`);
    if (q.source !== 'curada' || !q.banca.includes('Autoral') || !q.banca.includes('não é prova real')) {
      erros.push(`${label}: rotulagem de fonte não é autoral honesta (${q.source}/${q.banca})`);
    }
    if (q.examInfo?.contestId !== 'ibge-apm-2026') erros.push(`${label}: sem examInfo.contestId do IBGE`);
    const norm = normalize(q.statement);
    const tokens = tokensOf(q.statement);
    for (const other of [...others, ...seen]) {
      if (other.norm === norm) {
        erros.push(`${label}: enunciado repetido (idêntico normalizado a ${other.id})`);
        break;
      }
      if (jaccard(tokens, other.tokens) >= 0.8) {
        erros.push(`${label}: enunciado quase repetido de ${other.id} (similaridade >= 0,8)`);
        break;
      }
    }
    seen.push({ id: q.id, norm, tokens });
  }
}

// ---------------------------------------------------------------------------
// Simulados inéditos IBGE: o simulado completo só pode usar questões fora
// do banco de treino (pool simuladoOnly). Trava: pool disjunto do banco
// (ID e enunciado normalizado, similaridade >= 0,8 falha), cada caderno
// 15 LP + 15 MAT + 30 CT, cadernos novos (C+) no padrão Cesgranrio com
// dificuldade mista, e rotação sem repetir caderno até esgotar o pool.
// ---------------------------------------------------------------------------
{
  const normalize = (text: string) =>
    text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\d+([.,]\d+)?/g, '#').replace(/[^a-z# ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  const tokensOf = (text: string) => new Set(normalize(text).split(' ').filter(Boolean));
  const jaccard = (a: Set<string>, b: Set<string>) => {
    let inter = 0;
    for (const t of a) if (b.has(t)) inter += 1;
    return inter / (a.size + b.size - inter || 1);
  };
  const pool = IBGE_EXCLUSIVE_SIMULADOS.flatMap((exam) => exam.questions);
  const poolIds = new Set(pool.map((q) => q.id));
  if (poolIds.size !== pool.length) erros.push('IBGE inéditos: IDs duplicados no pool');
  if (IBGE_EXCLUSIVE_SIMULADOS.length < 5) {
    erros.push(`IBGE inéditos: só ${IBGE_EXCLUSIVE_SIMULADOS.length} cadernos (mínimo 5)`);
  }
  const bank = runQuery(ibgeConfig, { pageSize: 100000 }).items;
  const bankIds = new Set(bank.map((q) => q.id));
  const bankNorms = bank.map((q) => ({ id: q.id, norm: normalize(q.statement), tokens: tokensOf(q.statement) }));
  for (const exam of IBGE_EXCLUSIVE_SIMULADOS) {
    const counts = exam.questions.reduce<Record<string, number>>(
      (acc, q) => ({ ...acc, [q.subjectId]: (acc[q.subjectId] ?? 0) + 1 }), {}
    );
    if (exam.questions.length !== 60 || counts.portugues !== 15 || counts.rlm !== 15 || counts.ibge_tecnicos !== 30) {
      erros.push(`IBGE inéditos ${exam.id}: distribuição ${JSON.stringify(counts)}, esperado 15/15/30`);
    }
  }
  const seenPool: { id: string; norm: string; tokens: Set<string> }[] = [];
  for (const q of pool) {
    const label = `IBGE inéditos/${q.id}`;
    if (!q.simuladoOnly) erros.push(`${label}: questão do pool sem simuladoOnly (vazaria para o treino)`);
    if (bankIds.has(q.id)) erros.push(`${label}: ID presente no banco de treino`);
    if (q.options.length !== 5) erros.push(`${label}: esperado 5 alternativas`);
    const norm = normalize(q.statement);
    const tokens = tokensOf(q.statement);
    for (const other of [...bankNorms, ...seenPool]) {
      if (other.norm === norm) {
        erros.push(`${label}: enunciado repetido (idêntico normalizado a ${other.id})`);
        break;
      }
      if (jaccard(tokens, other.tokens) >= 0.8) {
        erros.push(`${label}: enunciado quase repetido de ${other.id} (similaridade >= 0,8)`);
        break;
      }
    }
    seenPool.push({ id: q.id, norm, tokens });
  }
  // Cadernos C em diante: padrão Cesgranrio e dificuldade mista de prova.
  for (const exam of IBGE_EXCLUSIVE_SIMULADOS.slice(2)) {
    const difficulties = new Set(exam.questions.map((q) => q.difficulty));
    if (difficulties.size < 3) erros.push(`IBGE inéditos ${exam.id}: dificuldade não é mista (${[...difficulties].join(', ')})`);
    for (const q of exam.questions) {
      const label = `IBGE inéditos/${q.id}`;
      if (q.statement.trim().length < 250) erros.push(`${label}: contextualização curta demais para o padrão Cesgranrio`);
      if (!q.statement.includes('\n\n')) erros.push(`${label}: comando deveria vir em parágrafo próprio (\\n\\n)`);
      if (q.explanation.trim().length < 300) erros.push(`${label}: explicação curta demais`);
    }
  }
  // Simulado completo IBGE: só pool inédito, rotação sem repetir caderno
  // até esgotar; depois, reuso do mais antigo.
  const meta = {
    id: ibgeConfig.id, name: ibgeConfig.name, banca: ibgeConfig.banca,
    totalQuestions: ibgeConfig.totalQuestions,
    generalQuestions: ibgeConfig.generalQuestions,
    specificQuestions: ibgeConfig.specificQuestions,
  };
  const seenTitles: string[] = [];
  const pickedIds: string[] = [];
  for (let run = 0; run < IBGE_EXCLUSIVE_SIMULADOS.length + 1; run++) {
    const questions = buildSimuladoQuestions('completo_80', [], undefined, ibgeConfig.subjects, meta, seenTitles);
    if (questions.length !== 60) erros.push(`IBGE completo inédito: ${questions.length} questões, esperado 60`);
    if (questions.some((q) => !q.simuladoOnly || bankIds.has(q.id))) {
      erros.push('IBGE completo inédito: questão do banco de treino no simulado');
    }
    const pick = pickIbgeExclusiveExam(seenTitles);
    if (run < IBGE_EXCLUSIVE_SIMULADOS.length && pick.reused) {
      erros.push(`IBGE completo inédito: caderno repetido antes de esgotar o pool (${pick.exam.id})`);
    }
    if (run === IBGE_EXCLUSIVE_SIMULADOS.length && (!pick.reused || pick.exam.id !== pickedIds[0])) {
      erros.push('IBGE completo inédito: após esgotar o pool, deveria refazer o caderno mais antigo');
    }
    pickedIds.push(pick.exam.id);
    seenTitles.unshift(`${pick.exam.title} (60 questões)`);
  }
  if (new Set(pickedIds.slice(0, IBGE_EXCLUSIVE_SIMULADOS.length)).size !== IBGE_EXCLUSIVE_SIMULADOS.length) {
    erros.push('IBGE completo inédito: rotação repetiu caderno dentro do pool');
  }
}

// ---------------------------------------------------------------------------
// Simulados inéditos BCB/IPREV: mesma regra do IBGE — simulado completo só
// com questões fora do banco de treino (pool simuladoOnly), distribuição
// oficial, dificuldade mista, pool disjunto do banco (ID e enunciado
// normalizado, similaridade >= 0,8 falha) e rotação sem repetir caderno
// até esgotar o pool.
// ---------------------------------------------------------------------------
{
  const normalize = (text: string) =>
    text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\d+([.,]\d+)?/g, '#').replace(/[^a-z# ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  const tokensOf = (text: string) => new Set(normalize(text).split(' ').filter(Boolean));
  const jaccard = (a: Set<string>, b: Set<string>) => {
    let inter = 0;
    for (const t of a) if (b.has(t)) inter += 1;
    return inter / (a.size + b.size - inter || 1);
  };
  const pools: {
    label: string;
    config: ContestConfig;
    exams: { id: string; title: string; questions: Question[] }[];
    expected: Record<string, number>;
    minExams: number;
  }[] = [
    {
      label: 'BCB',
      config: bcbConfig,
      exams: BCB_EXCLUSIVE_SIMULADOS,
      expected: Object.fromEntries(
        bcbConfig.subjects.filter((sub) => sub.examQuestions > 0).map((sub) => [sub.id, sub.examQuestions])
      ),
      // Cadernos A, B e C: o pool BCB não pode regredir abaixo de 3 (240 questões).
      minExams: 3,
    },
    {
      label: 'IPREV',
      config: BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'],
      exams: IPREV_EXCLUSIVE_SIMULADOS,
      // Edital não distribui por disciplina: distribuição interna do
      // simulado atual (repartição igual dentro de Gerais/Específicos).
      expected: {
        portugues: 5, rlm: 5, historia_geo_ma: 5, tecnologia: 5,
        direito: 8, previdenciario: 8, orcamentaria_financeira: 7, gestao_pessoas: 7,
      },
      // Cadernos A, B e C: o pool IPREV não pode regredir abaixo de 3.
      minExams: 3,
    },
  ];
  for (const { label, config, exams, expected, minExams } of pools) {
    const pool = exams.flatMap((exam) => exam.questions);
    const poolIds = new Set(pool.map((q) => q.id));
    if (poolIds.size !== pool.length) erros.push(`${label} inéditos: IDs duplicados no pool`);
    if (exams.length < minExams) erros.push(`${label} inéditos: só ${exams.length} cadernos (mínimo ${minExams})`);
    const bank = runQuery(config, { pageSize: 100000 }).items;
    const bankIds = new Set(bank.map((q) => q.id));
    const bankNorms = bank.map((q) => ({ id: q.id, norm: normalize(q.statement), tokens: tokensOf(q.statement) }));
    const validTopicIds = new Set(config.subjects.flatMap((sub) => sub.topics.map((t) => t.id)));
    for (const exam of exams) {
      const counts = exam.questions.reduce<Record<string, number>>(
        (acc, q) => ({ ...acc, [q.subjectId]: (acc[q.subjectId] ?? 0) + 1 }), {}
      );
      const total = Object.values(expected).reduce((sum, n) => sum + n, 0);
      if (exam.questions.length !== total || JSON.stringify(counts) !== JSON.stringify(expected)) {
        erros.push(`${label} inéditos ${exam.id}: distribuição ${JSON.stringify(counts)}, esperado ${JSON.stringify(expected)}`);
      }
      const difficulties = new Set(exam.questions.map((q) => q.difficulty));
      if (difficulties.size < 3) erros.push(`${label} inéditos ${exam.id}: dificuldade não é mista (${[...difficulties].join(', ')})`);
    }
    const seenPool: { id: string; norm: string; tokens: Set<string> }[] = [];
    for (const q of pool) {
      const qLabel = `${label} inéditos/${q.id}`;
      if (!q.simuladoOnly) erros.push(`${qLabel}: questão do pool sem simuladoOnly (vazaria para o treino)`);
      if (bankIds.has(q.id)) erros.push(`${qLabel}: ID presente no banco de treino`);
      if (!validTopicIds.has(q.topicId)) erros.push(`${qLabel}: topicId fora do edital (${q.topicId})`);
      if (q.options.length !== 5) erros.push(`${qLabel}: esperado 5 alternativas`);
      if (new Set(q.options).size !== q.options.length) erros.push(`${qLabel}: alternativas duplicadas`);
      if (q.statement.trim().length < 200) erros.push(`${qLabel}: contextualização curta demais`);
      if (!q.statement.includes('\n\n')) erros.push(`${qLabel}: comando deveria vir em parágrafo próprio (\\n\\n)`);
      if (q.explanation.trim().length < 300) erros.push(`${qLabel}: explicação curta demais`);
      const norm = normalize(q.statement);
      const tokens = tokensOf(q.statement);
      for (const other of [...bankNorms, ...seenPool]) {
        if (other.norm === norm) {
          erros.push(`${qLabel}: enunciado repetido (idêntico normalizado a ${other.id})`);
          break;
        }
        if (jaccard(tokens, other.tokens) >= 0.8) {
          erros.push(`${qLabel}: enunciado quase repetido de ${other.id} (similaridade >= 0,8)`);
          break;
        }
      }
      seenPool.push({ id: q.id, norm, tokens });
    }
    // Simulado completo: só pool inédito, rotação sem repetir até esgotar.
    const meta = {
      id: config.id, name: config.name, banca: config.banca,
      totalQuestions: config.totalQuestions,
      generalQuestions: config.generalQuestions,
      specificQuestions: config.specificQuestions,
    };
    const seenTitles: string[] = [];
    const pickedIds: string[] = [];
    for (let run = 0; run < exams.length + 1; run++) {
      const questions = buildSimuladoQuestions('completo_80', [], undefined, config.subjects, meta, seenTitles);
      if (questions.length !== config.totalQuestions) {
        erros.push(`${label} completo inédito: ${questions.length} questões, esperado ${config.totalQuestions}`);
      }
      if (questions.some((q) => !q.simuladoOnly || bankIds.has(q.id))) {
        erros.push(`${label} completo inédito: questão do banco de treino no simulado`);
      }
      const pick = pickExclusiveExam(exams, seenTitles);
      if (run < exams.length && pick.reused) {
        erros.push(`${label} completo inédito: caderno repetido antes de esgotar o pool (${pick.exam.id})`);
      }
      if (run === exams.length && (!pick.reused || pick.exam.id !== pickedIds[0])) {
        erros.push(`${label} completo inédito: após esgotar o pool, deveria refazer o caderno mais antigo`);
      }
      pickedIds.push(pick.exam.id);
      seenTitles.unshift(`${pick.exam.title} (${config.totalQuestions} questões)`);
    }
    if (new Set(pickedIds.slice(0, exams.length)).size !== exams.length) {
      erros.push(`${label} completo inédito: rotação repetiu caderno dentro do pool`);
    }
  }
}

// Mapeamento do Português genérico (pt-*) para os tópicos LP1–LP11 do IBGE:
// toda questão genérica que entra no banco IBGE precisa ter destino mapeado
// ou exclusão explícita (tema fora do edital), cada LP precisa de cobertura
// mínima no filtro por tópico, e os outros concursos não podem perder o
// filtro pelos tópicos antigos pt-*.
{
  const ibgePt = runQuery(ibgeConfig, { subjectId: 'portugues', pageSize: 100000 });
  const genericPt = ibgePt.items.filter((q) => /^pt-\d+$/.test(q.topicId));
  let mappedCount = 0;
  for (const q of genericPt) {
    const mapping = mapIbgePortuguesQuestion(q);
    if (mapping.via === 'sem-sinal-suficiente') {
      erros.push(`IBGE Português/${q.id}: sem destino LP nem exclusão explícita (topicId ${q.topicId})`);
    }
    if (mapping.topicId) {
      mappedCount += 1;
      if (!IBGE_RECENSEADOR_TOPICS.portugues.some((t) => t.id === mapping.topicId)) {
        erros.push(`IBGE Português/${q.id}: destino fora dos tópicos LP (${mapping.topicId})`);
      }
    }
  }
  let lpSum = 0;
  for (const topic of IBGE_RECENSEADOR_TOPICS.portugues) {
    const filtered = runQuery(ibgeConfig, { subjectId: 'portugues', topicId: topic.id, pageSize: 1 });
    lpSum += filtered.totalMatched;
    if (filtered.totalMatched < 15) {
      erros.push(`IBGE ${topic.code} (${topic.id}): só ${filtered.totalMatched} questões no filtro por tópico`);
    }
  }
  const unmappedCount = genericPt.length - mappedCount;
  if (lpSum + unmappedCount !== ibgePt.totalMatched) {
    erros.push(`IBGE Português: soma LP ${lpSum} + não mapeadas ${unmappedCount} difere do total ${ibgePt.totalMatched}`);
  }
  // Regressão nos outros concursos: o filtro pelos tópicos antigos continua.
  for (const contestId of ['bcb-2026', 'enem-2026']) {
    const contest = BUILTIN_CONTEST_CONFIGS[contestId];
    const legacy = runQuery(contest, { subjectId: 'portugues', topicId: 'pt-3', pageSize: 1 });
    // 600 (era 700): a quarentena de qualidade tirou fragmentos sem
    // texto-base do legado pt-3; o filtro continua farto e honesto.
    if (legacy.totalMatched < 600) {
      erros.push(`${contestId}: filtro legado pt-3 caiu para ${legacy.totalMatched} questões`);
    }
  }
}


// ---------------------------------------------------------------------------
// BCB e IPREV-MA: mesmo padrão aplicado ao IBGE. Guias profundos por tópico
// (45 BCB + 87 IPREV), banco sem inundação de variantes do mesmo modelo,
// mapeamento IPREV sem questão genérica órfã e cobertura mínima por tópico.
// ---------------------------------------------------------------------------
{
  const metaActivity = /primeiro procedimento ajuda a dominar|aplicação correta deste tópico|memorizar o nome do tópico|passo mais seguro antes de comparar|aplique o método deste capítulo/i;
  const seenBodies = new Map<string, string>();
  for (const contestId of ['bcb-2026', 'iprev-ma-2026']) {
    const contest = BUILTIN_CONTEST_CONFIGS[contestId];
    const topicIds = contest.subjects.flatMap((subject) => subject.topics.map((topic) => topic.id));
    const guides = STUDY_ARTICLES.filter(
      (a) => a.topicId && topicIds.includes(a.topicId) && a.id === `guide-${a.topicId}`
    );
    if (guides.length !== topicIds.length) {
      erros.push(`${contestId} guias: ${guides.length} artigos para ${topicIds.length} tópicos`);
    }
    for (const guide of guides) {
      const label = `${contestId} guia/${guide.id}`;
      if (guide.sections.length < 5) erros.push(`${label}: só ${guide.sections.length} seções`);
      const bodyChars = guide.sections.reduce((sum, section) => sum + section.body.length, 0);
      if (bodyChars < 2800) erros.push(`${label}: conteúdo raso (${bodyChars} caracteres de corpo)`);
      for (const section of guide.sections) {
        const key = section.body.trim().toLowerCase().replace(/\s+/g, ' ');
        const previous = seenBodies.get(key);
        if (previous) erros.push(`${label}: seção repetida de ${previous} (template genérico)`);
        else seenBodies.set(key, guide.id);
      }
      const activities = guide.activities ?? [];
      if (activities.length < 4) erros.push(`${label}: só ${activities.length} atividades de fixação`);
      for (const act of activities) {
        if (metaActivity.test(act.prompt)) erros.push(`${label}/${act.id}: atividade meta genérica`);
        if (act.options.length !== 4) erros.push(`${label}/${act.id}: esperado 4 alternativas`);
        if (new Set(act.options.map((o) => o.trim().toLowerCase())).size !== act.options.length) {
          erros.push(`${label}/${act.id}: alternativas repetidas`);
        }
        if (act.correctIndex < 0 || act.correctIndex >= act.options.length) {
          erros.push(`${label}/${act.id}: gabarito fora do intervalo`);
        }
        if (act.feedback.trim().length < 60) erros.push(`${label}/${act.id}: feedback curto demais`);
      }
    }

    // Banco: teto de variantes geradas por modelo e cobertura por tópico.
    const bank = runQuery(contest, { pageSize: 100000 });
    const modelCounts = new Map<string, number>();
    for (const q of bank.items) {
      if (q.source !== 'gerada') continue;
      const key = questionModelKey(q);
      modelCounts.set(key, (modelCounts.get(key) ?? 0) + 1);
    }
    for (const [key, count] of modelCounts) {
      if (count > MAX_GENERATED_VARIANTS_PER_MODEL) {
        erros.push(`${contestId}: modelo gerado com ${count} variantes no banco (${key.slice(0, 80)}...)`);
      }
    }
    for (const subject of contest.subjects) {
      for (const topic of subject.topics) {
        const filtered = runQuery(contest, { subjectId: subject.id, topicId: topic.id, pageSize: 1 });
        const minimum = contestId === 'iprev-ma-2026' ? 2 : 1;
        if (filtered.totalMatched < minimum) {
          erros.push(`${contestId} ${topic.code} (${topic.id}): só ${filtered.totalMatched} questões no filtro por tópico`);
        }
      }
    }
    // Simulado completo: tamanho oficial, 5 alternativas, sem modelo repetido.
    const meta = {
      id: contest.id,
      name: contest.name,
      banca: contest.banca,
      totalQuestions: contest.totalQuestions,
      generalQuestions: contest.generalQuestions,
      specificQuestions: contest.specificQuestions,
    };
    const simulado = buildSimuladoQuestions('completo_80', [], undefined, contest.subjects, meta);
    if (simulado.length !== contest.totalQuestions) {
      erros.push(`${contestId} simulado: ${simulado.length} questões, esperado ${contest.totalQuestions}`);
    }
    if (simulado.some((q) => q.options.length !== 5)) {
      erros.push(`${contestId} simulado: questão sem 5 alternativas (prova é de 5)`);
    }
    const simModels = new Map<string, number>();
    for (const q of simulado) simModels.set(questionModelKey(q), (simModels.get(questionModelKey(q)) ?? 0) + 1);
    for (const count of simModels.values()) {
      if (count > 1) erros.push(`${contestId} simulado: modelo repetido ${count}x no mesmo simulado`);
    }
  }

  // Questões direcionadas autorais: tópico do edital, 5 alternativas,
  // explicação que ensina.
  const targetedGroups: [string, string, Question[]][] = [
    ['BCB direcionadas', 'bcb-2026', BCB_TARGETED_QUESTIONS],
    ['BCB treino 2', 'bcb-2026', BCB_QUESTOES_TREINO2],
    ['IPREV direcionadas', 'iprev-ma-2026', IPREV_TARGETED_QUESTIONS],
    ['IPREV treino 2', 'iprev-ma-2026', IPREV_QUESTOES_TREINO2],
  ];
  for (const [group, contestId, questions] of targetedGroups) {
    const topicIds = new Set(
      BUILTIN_CONTEST_CONFIGS[contestId].subjects.flatMap((subject) => subject.topics.map((topic) => topic.id))
    );
    for (const q of questions) {
      const label = `${group}/${q.id}`;
      if (!topicIds.has(q.topicId)) erros.push(`${label}: tópico fora do edital (${q.topicId})`);
      if (q.options.length !== 5) erros.push(`${label}: esperado 5 alternativas, tem ${q.options.length}`);
      if (q.statement.trim().length < 20) erros.push(`${label}: enunciado curto demais`);
      if (q.explanation.trim().length < 80) erros.push(`${label}: explicação curta demais (não ensina)`);
    }
  }

  // Mapeamento IPREV: nenhuma questão genérica órfã — destino no edital ou
  // exclusão explícita; soma dos filtros por tópico + excluídas = banco.
  const iprevConfig = BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'];
  const iprevTopicIds = new Set(
    iprevConfig.subjects.flatMap((subject) => subject.topics.map((topic) => topic.id))
  );
  const iprevBank = runQuery(iprevConfig, { pageSize: 100000 });
  let excludedCount = 0;
  for (const q of iprevBank.items) {
    if (iprevTopicIds.has(q.topicId)) continue;
    const mapping = mapIprevQuestion(q);
    if (mapping.via === 'sem-sinal-suficiente') {
      erros.push(`IPREV/${q.id}: sem destino no edital nem exclusão explícita (topicId ${q.topicId})`);
    }
    if (mapping.topicId && !iprevTopicIds.has(mapping.topicId)) {
      erros.push(`IPREV/${q.id}: destino fora dos tópicos do edital (${mapping.topicId})`);
    }
    if (!mapping.topicId) excludedCount += 1;
  }
  let topicSum = 0;
  for (const subject of iprevConfig.subjects) {
    for (const topic of subject.topics) {
      topicSum += runQuery(iprevConfig, { subjectId: subject.id, topicId: topic.id, pageSize: 1 }).totalMatched;
    }
  }
  if (topicSum + excludedCount !== iprevBank.totalMatched) {
    erros.push(
      `IPREV: soma dos tópicos ${topicSum} + excluídas ${excludedCount} difere do banco ${iprevBank.totalMatched}`
    );
  }
  // BCB: nenhum vazamento de tópico de outro edital (ex.: dir-6 do MA).
  const bcbConfig2 = BUILTIN_CONTEST_CONFIGS['bcb-2026'];
  const bcbTopicIds = new Set(
    bcbConfig2.subjects.flatMap((subject) => subject.topics.map((topic) => topic.id))
  );
  const bcbBank = runQuery(bcbConfig2, { pageSize: 100000 });
  for (const q of bcbBank.items) {
    if (!bcbTopicIds.has(q.topicId)) {
      erros.push(`BCB/${q.id}: tópico fora do edital (${q.topicId})`);
    }
  }
}

// Índice leve de materiais (materialsIndex.ts) precisa estar em sincronia
// com os dados reais, senão o bundle inicial mostra contagens erradas.
// Correção: rode `npm run gerar-indice`.
{
  const sameList = (label: string, real: string[], indexed: string[]) => {
    if (real.length !== indexed.length || real.some((value, i) => value !== indexed[i])) {
      erros.push(`materialsIndex desatualizado (${label}): rode npm run gerar-indice`);
    }
  };
  sameList(
    'apostilas',
    STUDY_ARTICLES.map((a) => `${a.id}|${a.subjectId}|${a.title}|${a.topicId ?? ''}`),
    ARTICLE_INDEX.map((a) => `${a.id}|${a.subjectId}|${a.title}|${a.topicId ?? ''}`)
  );
  sameList(
    'livros',
    BOOK_RESOURCES.map((b) => `${b.id}|${b.subjectId}|${b.offlineChapters?.length ?? 0}`),
    BOOK_INDEX.map((b) => `${b.id}|${b.subjectId}|${b.chapterCount}`)
  );
  sameList(
    'vídeos',
    INITIAL_VIDEOS.map((v) => `${v.id}|${v.subjectId}|${v.topicId ?? ''}|${(v.alsoTopicIds ?? []).join(',')}`),
    VIDEO_INDEX.map((v) => `${v.id}|${v.subjectId}|${v.topicId ?? ''}|${(v.alsoTopicIds ?? []).join(',')}`)
  );
  sameList(
    'vídeos focados',
    FOCUSED_VIDEO_LESSONS.map((v) => `${v.id}|${v.subjectId}|${v.topicId ?? ''}|${(v.alsoTopicIds ?? []).join(',')}`),
    FOCUSED_VIDEO_INDEX.map((v) => `${v.id}|${v.subjectId}|${v.topicId ?? ''}|${(v.alsoTopicIds ?? []).join(',')}`)
  );
}

// ---------------------------------------------------------------------------
// Gamificação (xpEngine): escada de níveis íntegra, regras legíveis sem ID
// repetido, estado vazio zerado, anti-farm (errar e acertar depois nunca
// rende mais que acertar de primeira) e totalXp nunca abaixo do XP legado.
// ---------------------------------------------------------------------------
{
  if (XP_LEVELS.length !== 18) erros.push(`XP: escada com ${XP_LEVELS.length} níveis, esperado 18`);
  if (XP_LEVELS[0]?.minXp !== 0 || XP_LEVELS[0]?.level !== 1) {
    erros.push('XP: escada deveria começar no nível 1 com 0 XP');
  }
  for (let i = 0; i < XP_LEVELS.length; i++) {
    if (XP_LEVELS[i].level !== i + 1) erros.push(`XP: nível fora de sequência em ${XP_LEVELS[i].name}`);
    if (!XP_LEVELS[i].name.trim()) erros.push(`XP: nível ${XP_LEVELS[i].level} sem nome`);
    if (i > 0 && XP_LEVELS[i].minXp <= XP_LEVELS[i - 1].minXp) {
      erros.push(`XP: minXp não é estritamente crescente no nível ${XP_LEVELS[i].level}`);
    }
  }
  if (XP_RULES.length === 0) erros.push('XP: XP_RULES vazia');
  if (new Set(XP_RULES.map((rule) => rule.id)).size !== XP_RULES.length) {
    erros.push('XP: XP_RULES com IDs duplicados');
  }
  for (const rule of XP_RULES) {
    if (!rule.label.trim() || !rule.xp.trim() || !rule.description.trim()) {
      erros.push(`XP: regra ${rule.id} incompleta (label/xp/description)`);
    }
  }

  const emptyState = {
    answers: {},
    topicProgress: {},
    readArticles: [],
    readBooks: [],
    readVadeArticles: [],
    watchedVideos: [],
    flashcardProgress: {},
    simulados: [],
    essays: [],
    dailyActivity: {},
    dailyGoalQuestions: 25,
    dailyGoalMinutes: 90,
  } as unknown as UserStudyState;
  const empty = computeProgression(emptyState, Date.UTC(2027, 0, 15, 12));
  if (empty.totalXp !== 0 || empty.derivedXp !== 0 || empty.legacyXp !== 0 || empty.level !== 1) {
    erros.push(`XP: estado vazio deveria ser 0 XP nível 1, veio ${empty.totalXp} XP nível ${empty.level}`);
  }
  if (empty.breakdown.length !== 0) erros.push('XP: estado vazio com breakdown não vazio');
  if (empty.achievements.some((a) => a.unlocked)) erros.push('XP: estado vazio com conquista desbloqueada');

  const stateWithAnswer = (difficulty: 'facil' | 'medio' | 'dificil', attempts: number, isCorrect = true) =>
    ({
      ...emptyState,
      answers: {
        q1: {
          questionId: 'q1',
          subjectId: 'portugues',
          topicId: 'pt-1',
          difficulty,
          selectedIndex: 0,
          isCorrect,
          answeredAt: Date.UTC(2027, 0, 10, 12),
          timeSpentSec: 30,
          attempts,
        },
      },
    }) as unknown as UserStudyState;
  const now = Date.UTC(2027, 0, 15, 12);
  for (const difficulty of ['facil', 'medio', 'dificil'] as const) {
    const firstTry = computeProgression(stateWithAnswer(difficulty, 1), now).derivedXp;
    const secondTry = computeProgression(stateWithAnswer(difficulty, 2), now).derivedXp;
    const thirdTry = computeProgression(stateWithAnswer(difficulty, 3), now).derivedXp;
    const wrong = computeProgression(stateWithAnswer(difficulty, 1, false), now).derivedXp;
    // XP nunca regride por estudar mais: re-acertar vale +0 (teto por
    // questão), nunca menos que o já ganho.
    if (!(secondTry === firstTry)) {
      erros.push(`XP monotônico ${difficulty}: acertar na 2ª (${secondTry}) deveria manter o teto da 1ª (${firstTry})`);
    }
    if (!(thirdTry === firstTry)) {
      erros.push(`XP monotônico ${difficulty}: acertar na 3ª (${thirdTry}) deveria manter o teto da 1ª (${firstTry})`);
    }
    if (!(wrong < thirdTry)) {
      erros.push(`XP anti-farm ${difficulty}: errar (${wrong}) deveria render menos que revisar e acertar (${thirdTry})`);
    }
  }

  // Nunca regride: histórico que o sistema antigo pagava mais (muitos
  // acertos fáceis = 15 XP legados contra 5 derivados) mantém o total
  // legado, com a diferença itemizada no breakdown.
  const legacyHeavy = {
    ...emptyState,
    answers: Object.fromEntries(
      Array.from({ length: 100 }, (_, i) => [
        `q${i}`,
        {
          questionId: `q${i}`,
          subjectId: 'portugues',
          topicId: 'pt-1',
          difficulty: 'facil',
          selectedIndex: 0,
          isCorrect: true,
          answeredAt: Date.UTC(2027, 0, 10, 12),
          timeSpentSec: 30,
          attempts: 1,
        },
      ])
    ),
  } as unknown as UserStudyState;
  const legacyProg = computeProgression(legacyHeavy, now);
  if (legacyXpOf(legacyHeavy) !== 1500) {
    erros.push(`XP: legacyXpOf divergiu da fórmula antiga (${legacyXpOf(legacyHeavy)}, esperado 1500)`);
  }
  if (legacyProg.totalXp < legacyProg.legacyXp) {
    erros.push(`XP: totalXp ${legacyProg.totalXp} abaixo do legado ${legacyProg.legacyXp}`);
  }
  const breakdownSum = legacyProg.breakdown.reduce((sum, item) => sum + item.xp, 0);
  if (breakdownSum !== legacyProg.totalXp) {
    erros.push(`XP: soma do breakdown ${breakdownSum} difere do totalXp ${legacyProg.totalXp}`);
  }
  if (!legacyProg.breakdown.some((item) => item.id === 'legado-preservado' && item.xp === 1000)) {
    erros.push('XP: diferença legada não itemizada como XP preservado do sistema antigo');
  }
}

// ---------------------------------------------------------------------------
// Lotes de treino BCB/IPREV nº 2 (rodada "Aba de Questões"): autorais no
// padrão da banca (FGV/FCC), rotulagem honesta de treino, cobertura por
// tópico (BCB 2x45; IPREV 1x87 + reforço nos rasos), explicação substantiva,
// gabaritos distribuídos e anti-repetição (normalizado, números mascarados,
// similaridade >= 0,8 falha) contra o banco de treino, os cadernos inéditos
// de simulado e dentro do próprio lote.
// ---------------------------------------------------------------------------
{
  const normalize = (text: string) =>
    text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\d+([.,]\d+)?/g, '#').replace(/[^a-z# ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  const tokensOf = (text: string) => new Set(normalize(text).split(' ').filter(Boolean));
  const jaccard = (a: Set<string>, b: Set<string>) => {
    let inter = 0;
    for (const token of a) if (b.has(token)) inter += 1;
    return inter / (a.size + b.size - inter || 1);
  };
  const lotesTreino2: {
    label: string; contestId: string; questions: Question[];
    exclusive: { questions: Question[] }[]; minTotal: number; minPerTopic: number; idPattern: RegExp;
  }[] = [
    {
      label: 'BCB treino 2', contestId: 'bcb-2026', questions: BCB_QUESTOES_TREINO2,
      exclusive: BCB_EXCLUSIVE_SIMULADOS, minTotal: 90, minPerTopic: 2, idPattern: /^BCB-TR2-/,
    },
    {
      label: 'IPREV treino 2', contestId: 'iprev-ma-2026', questions: IPREV_QUESTOES_TREINO2,
      exclusive: IPREV_EXCLUSIVE_SIMULADOS, minTotal: 110, minPerTopic: 1, idPattern: /^IPREV-TR2-/,
    },
  ];
  for (const lote of lotesTreino2) {
    const contest = BUILTIN_CONTEST_CONFIGS[lote.contestId];
    const topicIds = contest.subjects.flatMap((subject) => subject.topics.map((topic) => topic.id));
    const lotIds = new Set(lote.questions.map((q) => q.id));
    if (lotIds.size !== lote.questions.length) erros.push(`${lote.label}: IDs duplicados no lote`);
    if (lote.questions.length < lote.minTotal) {
      erros.push(`${lote.label}: só ${lote.questions.length} questões (mínimo ${lote.minTotal})`);
    }
    const perTopic = new Map<string, number>();
    const gabaritos = [0, 0, 0, 0, 0];
    const bank = runQuery(contest, { pageSize: 100000 }).items.filter((q) => !lotIds.has(q.id));
    const others = [
      ...bank,
      ...lote.exclusive.flatMap((exam) => exam.questions),
    ].map((q) => ({ id: q.id, norm: normalize(q.statement), tokens: tokensOf(q.statement) }));
    const seen: { id: string; norm: string; tokens: Set<string> }[] = [];
    for (const q of lote.questions) {
      const label = `${lote.label}/${q.id}`;
      if (!lote.idPattern.test(q.id)) erros.push(`${label}: id fora do padrão do lote`);
      if (q.options.length !== 5) erros.push(`${label}: esperado 5 alternativas, tem ${q.options.length}`);
      if (q.statement.trim().length < 40) erros.push(`${label}: enunciado curto demais`);
      if (q.explanation.trim().length < 140) erros.push(`${label}: explicação curta demais (não ensina)`);
      if (q.examInfo?.contestId !== lote.contestId) erros.push(`${label}: sem examInfo.contestId do concurso`);
      if (!q.banca.includes('Treino autoral')) erros.push(`${label}: rotulagem de fonte deveria declarar treino autoral`);
      if (q.simuladoOnly) erros.push(`${label}: questão de treino marcada simuladoOnly (sumiria do banco)`);
      perTopic.set(q.topicId, (perTopic.get(q.topicId) ?? 0) + 1);
      gabaritos[q.correctIndex] += 1;
      const norm = normalize(q.statement);
      const tokens = tokensOf(q.statement);
      for (const other of [...others, ...seen]) {
        if (other.norm === norm) {
          erros.push(`${label}: enunciado repetido (idêntico normalizado a ${other.id})`);
          break;
        }
        if (jaccard(tokens, other.tokens) >= 0.8) {
          erros.push(`${label}: enunciado quase repetido de ${other.id} (similaridade >= 0,8)`);
          break;
        }
      }
      seen.push({ id: q.id, norm, tokens });
    }
    for (const topicId of topicIds) {
      if ((perTopic.get(topicId) ?? 0) < lote.minPerTopic) {
        erros.push(`${lote.label} ${topicId}: só ${perTopic.get(topicId) ?? 0} questões no lote (mínimo ${lote.minPerTopic})`);
      }
    }
    if (gabaritos.some((count) => count < lote.questions.length * 0.15)) {
      erros.push(`${lote.label}: gabaritos mal distribuídos (${gabaritos.join('/')})`);
    }
  }
}

// ---------------------------------------------------------------------------
// Lotes autorais dos secundários finos (ENEM Humanas/Geografia/Natureza/
// Inglês, Matemática ITA e OAB): cobertura mínima por disciplina que fecha
// as vagas do simulado, 5 alternativas (padrão atual dos três bancos),
// comando em parágrafo próprio, explicação substantiva, gabaritos
// distribuídos e anti-repetição (normalizado, números mascarados,
// similaridade >= 0,8 falha) contra os bancos ENEM/ITA/OAB e dentro do lote.
// ---------------------------------------------------------------------------
{
  const normalize = (text: string) =>
    text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\d+([.,]\d+)?/g, '#').replace(/[^a-z# ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  const tokensOf = (text: string) => new Set(normalize(text).split(' ').filter(Boolean));
  const jaccard = (a: Set<string>, b: Set<string>) => {
    let inter = 0;
    for (const t of a) if (b.has(t)) inter += 1;
    return inter / (a.size + b.size - inter || 1);
  };
  const secundarios = [
    ...ENEM_AUTORAIS_HUMANAS_GEO,
    ...ENEM_ITA_AUTORAIS_NATUREZA_INGLES,
    ...OAB_AUTORAIS,
  ];
  const secundariosIds = new Set(secundarios.map((q) => q.id));
  if (secundariosIds.size !== secundarios.length) erros.push('Secundários autorais: IDs duplicados nos lotes');
  const minPorDisciplina: Record<string, number> = {
    humanas_filosofia: 21,
    geografia_geral: 15,
    fisica: 5,
    quimica: 7,
    biologia: 8,
    ingles: 7,
    matematica_ita: 3,
    oab_privado: 14,
    oab_trabalho_trib: 5,
    penal_processual: 3,
  };
  const porDisciplina = new Map<string, number>();
  const gabaritos = [0, 0, 0, 0, 0];
  const topicosValidos = new Map<string, Set<string>>();
  for (const contestId of ['enem-2026', 'ita-2027', 'oab-exame-ordem']) {
    for (const subj of BUILTIN_CONTEST_CONFIGS[contestId].subjects) {
      const set = topicosValidos.get(subj.id) ?? new Set<string>();
      subj.topics.forEach((t) => set.add(t.id));
      topicosValidos.set(subj.id, set);
    }
  }
  const bankById = new Map<string, Question>();
  for (const contestId of ['enem-2026', 'ita-2027', 'oab-exame-ordem']) {
    for (const q of runQuery(BUILTIN_CONTEST_CONFIGS[contestId], { pageSize: 100000 }).items) {
      if (!secundariosIds.has(q.id)) bankById.set(q.id, q);
    }
  }
  const others = [...bankById.values()].map((q) => ({
    id: q.id, norm: normalize(q.statement), tokens: tokensOf(q.statement),
  }));
  const seenSecundarios: { id: string; norm: string; tokens: Set<string> }[] = [];
  for (const q of secundarios) {
    const label = `Secundários autorais/${q.id}`;
    if (!/^(enem-aut|enem-ita-aut|oab-aut)-/.test(q.id)) erros.push(`${label}: id fora do padrão dos lotes`);
    if (q.options.length !== 5) erros.push(`${label}: esperado 5 alternativas, tem ${q.options.length}`);
    if (!q.statement.includes('\n\n')) erros.push(`${label}: comando deveria vir em parágrafo próprio (\\n\\n)`);
    if (q.statement.trim().length < 120) erros.push(`${label}: contextualização curta demais`);
    if (q.explanation.trim().length < 200) erros.push(`${label}: explicação curta demais`);
    if (!topicosValidos.get(q.subjectId)?.has(q.topicId)) {
      erros.push(`${label}: tópico ${q.topicId} inexistente na disciplina ${q.subjectId} dos secundários`);
    }
    // Compartilhadas ENEM/ITA (Física/Química/Inglês) não têm contestId e
    // trazem as duas bancas; as demais são isoladas no seu concurso.
    const compartilhada = ['fisica', 'quimica', 'ingles'].includes(q.subjectId);
    if (compartilhada && (q.examInfo?.contestId || !q.banca.includes('ENEM') || !q.banca.includes('ITA'))) {
      erros.push(`${label}: questão compartilhada deveria ter banca ENEM / ITA e nenhum contestId`);
    }
    if (!compartilhada && !q.examInfo?.contestId) erros.push(`${label}: sem examInfo.contestId de isolamento`);
    porDisciplina.set(q.subjectId, (porDisciplina.get(q.subjectId) ?? 0) + 1);
    gabaritos[q.correctIndex] += 1;
    const norm = normalize(q.statement);
    const tokens = tokensOf(q.statement);
    for (const other of [...others, ...seenSecundarios]) {
      if (other.norm === norm) {
        erros.push(`${label}: enunciado repetido (idêntico normalizado a ${other.id})`);
        break;
      }
      if (jaccard(tokens, other.tokens) >= 0.8) {
        erros.push(`${label}: enunciado quase repetido de ${other.id} (similaridade >= 0,8)`);
        break;
      }
    }
    seenSecundarios.push({ id: q.id, norm, tokens });
  }
  for (const [subjectId, min] of Object.entries(minPorDisciplina)) {
    if ((porDisciplina.get(subjectId) ?? 0) < min) {
      erros.push(`Secundários autorais ${subjectId}: só ${porDisciplina.get(subjectId) ?? 0} questões (mínimo ${min})`);
    }
  }
  if (gabaritos.some((count) => count < 10)) {
    erros.push(`Secundários autorais: gabaritos mal distribuídos (${gabaritos.join('/')})`);
  }
}

// ===== Travas da rodada melhorias+design (sync, pomodoro, grupos) =====
{
  const baseState = (patch: Partial<UserStudyState>): UserStudyState =>
    normalizeStudyState({ ...createInitialStudyState(), ...patch });

  // Tombstone: desfavoritar num aparelho não ressuscita no merge (2 sentidos).
  let comum = baseState({ updatedAt: 1000 });
  comum = recordSyncMeta(comum, { ...comum, favorites: ['Q1', 'Q2'], watchedVideos: ['vid1'] }, 'devA', 1500);
  const desmarcou = recordSyncMeta(
    comum,
    { ...comum, favorites: ['Q2'], watchedVideos: [], updatedAt: 3000 },
    'devB',
    3000
  );
  for (const merged of [mergeStudyStates(desmarcou, comum), mergeStudyStates(comum, desmarcou)]) {
    if (merged.favorites.includes('Q1') || !merged.favorites.includes('Q2')) {
      erros.push('Sync: desfavoritar ressuscitou no merge');
    }
    if (merged.watchedVideos.length !== 0) erros.push('Sync: vídeo desmarcado ressuscitou no merge');
  }
  // Estado antigo sem carimbos: união de antes (compatibilidade).
  const legadoA = baseState({ favorites: ['Q1'] });
  const legadoB = baseState({ favorites: ['Q2'] });
  const legadoMerged = mergeStudyStates(legadoA, legadoB);
  if (!legadoMerged.favorites.includes('Q1') || !legadoMerged.favorites.includes('Q2')) {
    erros.push('Sync: estado antigo sem syncPresenceAt deveria mergear por união');
  }

  // dailyActivity: dois aparelhos somam; mesmo aparelho 2x não duplica.
  const dia = '2027-01-10';
  const mkDia = (dev: string, q: number, min: number) => {
    const st = baseState({});
    return recordSyncMeta(
      st,
      {
        ...st,
        dailyActivity: {
          [dia]: { date: dia, questionsAnswered: q, questionsCorrect: q, studyMinutes: min, flashcardsReviewed: 0 },
        },
      },
      dev,
      5000
    );
  };
  const devA = mkDia('devA', 10, 30);
  const devB = mkDia('devB', 7, 25);
  const soma = mergeStudyStates(devA, devB);
  if (soma.dailyActivity[dia]?.questionsAnswered !== 17 || soma.dailyActivity[dia]?.studyMinutes !== 55) {
    erros.push(
      `Sync: dailyActivity de dois aparelhos deveria somar 17q/55min, veio ${soma.dailyActivity[dia]?.questionsAnswered}q/${soma.dailyActivity[dia]?.studyMinutes}min`
    );
  }
  const idempotente = mergeStudyStates(soma, devB);
  if (idempotente.dailyActivity[dia]?.questionsAnswered !== 17) {
    erros.push('Sync: merge de dailyActivity não é idempotente (duplicou ao sincronizar 2x)');
  }

  // Pomodoro: foco vencido com app fechado gera exatamente um crédito.
  const endAt = Date.UTC(2027, 0, 10, 15, 0, 0);
  const resolvido = resolvePomodoroOnLoad(
    { ...DEFAULT_POMODORO, mode: 'focus', running: true, endAt, presetMin: 25 },
    endAt + 60_000
  );
  if (resolvido.pendingCredit?.sessionId !== `POM-${endAt}` || resolvido.pendingCredit?.minutes !== 25) {
    erros.push('Pomodoro: foco vencido fechado deveria gerar pendingCredit POM-<endAt> de 25min');
  }
  if (resolvido.running || resolvido.mode !== 'break') {
    erros.push('Pomodoro: após foco vencido deveria armar pausa pausada, sem encadear ciclos');
  }

  // Grupos de questões por concurso: todo embutido mapeado, prefixos únicos.
  for (const contest of Object.values(BUILTIN_CONTEST_CONFIGS)) {
    const groups = questionBankGroupsForContest(contest.id);
    if (groups.length === 0 || groups.length >= ALL_QUESTION_BANK_GROUPS.length) {
      erros.push(`Grupos: concurso ${contest.id} sem recorte de grupos válido (${groups.length})`);
    }
  }
  const prefixes = Object.values(QUESTION_BANK_GROUP_CHUNK_PREFIX);
  if (new Set(prefixes).size !== prefixes.length) erros.push('Grupos: prefixos de chunk duplicados');

  // Fatias PDF: 2.000 questões, ids únicos.
  if (PDF_BOOK_QUESTIONS.length !== 2000) {
    erros.push(`PDF: fatias somam ${PDF_BOOK_QUESTIONS.length}, esperado 2000`);
  }
  if (new Set(PDF_BOOK_QUESTIONS.map((q) => q.id)).size !== PDF_BOOK_QUESTIONS.length) {
    erros.push('PDF: ids duplicados entre as fatias de Português/RLM');
  }
}

// ---------------------------------------------------------------------------
// Qualidade do banco (rodada qualidade): travas por classe de bug sobre a
// UNIÃO do que o usuário pode encontrar (bancos visíveis de todos os
// concursos + cadernos inéditos), relatório de saúde e trava de chunks
// offline. Calibração em scripts/bancoQualidade.ts: classe zerada = erro;
// classe com violação pré-existente = aviso quantificado com ids (não
// afrouxar limiar p/ o aviso sumir; ao zerar, promover p/ erro).
// Questão quarentenada (questionQuarantine.ts) fica fora das travas — é o
// defeito reconhecido e fora de seleção — mas entra no relatório com
// motivo, e quarentena órfã (id inexistente) reprova.
// ---------------------------------------------------------------------------
{
  const avisos: string[] = [];
  const aviso = (label: string, ids: string[]) => {
    if (ids.length === 0) return;
    avisos.push(
      `${label}: ${ids.length} (${ids.slice(0, 12).join(', ')}${ids.length > 12 ? ', …' : ''})`
    );
  };

  const byId = new Map<string, Question>();
  const bankByContest = new Map<string, Question[]>();
  for (const contest of Object.values(BUILTIN_CONTEST_CONFIGS)) {
    const bank = runQuery(contest, { pageSize: 100000 }).items;
    bankByContest.set(contest.id, bank);
    for (const q of bank) if (!byId.has(q.id)) byId.set(q.id, q);
    for (const q of getExclusiveSimuladosForContest(contest.id).flatMap((e) => e.questions)) {
      if (!byId.has(q.id)) byId.set(q.id, q);
    }
  }
  const universe = [...byId.values()];
  const quarantinedIds = quarantinedQuestionIds();
  for (const id of quarantinedIds) {
    // Órfã de verdade: nem na união selecionável nem resolvível pelo
    // índice do banco. Id que existe no dado bruto mas já estava fora
    // da união (deduplicação canônica/compatibilidade) é quarentena
    // válida — ela também bloqueia o gêmeo que o representava.
    if (!byId.has(id) && !getQuestionById(id)) {
      erros.push(`Quarentena órfã: ${id} não existe no banco (erro de digitação?)`);
    }
  }
  const active = universe.filter((q) => !isQuestionQuarantined(q.id));
  const validContestIds = new Set(Object.keys(BUILTIN_CONTEST_CONFIGS));

  // Tópico válido: syllabus da disciplina ou edital de algum concurso
  // que usa a disciplina (genérico pt-* e mapeados convivem por desenho).
  const topicsBySubject = new Map<string, Set<string>>();
  const noteTopic = (subjectId: string, topicId: string) => {
    const set = topicsBySubject.get(subjectId) ?? new Set<string>();
    set.add(topicId);
    topicsBySubject.set(subjectId, set);
  };
  for (const subject of ALL_SUBJECTS) subject.topics.forEach((t) => noteTopic(subject.id, t.id));
  for (const contest of Object.values(BUILTIN_CONTEST_CONFIGS)) {
    for (const subject of contest.subjects) subject.topics.forEach((t) => noteTopic(subject.id, t.id));
  }
  const topicOwnerSubjects = new Map<string, Set<string>>();
  for (const [subjectId, topics] of topicsBySubject) {
    for (const topicId of topics) {
      const set = topicOwnerSubjects.get(topicId) ?? new Set<string>();
      set.add(subjectId);
      topicOwnerSubjects.set(topicId, set);
    }
  }

  const contentSeen = new Map<string, string>();
  const letterDivergent: string[] = [];
  const missingBase: string[] = [];
  const citationResidue: string[] = [];
  const templateExpl: string[] = [];
  let shortExpl = 0;
  for (const q of active) {
    const label = `Banco/${q.id}`;
    if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= q.options.length) {
      erros.push(`${label}: gabarito fora do intervalo (${q.correctIndex}/${q.options.length})`);
    }
    if (q.options.length < 2 || q.options.length > 5) {
      erros.push(`${label}: ${q.options.length} alternativas (esperado 2–5)`);
    }
    if (q.options.some((option) => !option.trim())) erros.push(`${label}: alternativa vazia`);
    if (hasEquivalentOptions(q)) {
      erros.push(`${label}: alternativas equivalentes após normalização conservadora`);
    }
    if (!q.explanation?.trim()) erros.push(`${label}: explicação vazia`);
    if (q.statement.trim().length < 12 && !(q.images && q.images.length > 0)) {
      erros.push(`${label}: enunciado fragmento (${q.statement.trim().length} caracteres)`);
    }
    for (const issue of vocabularyIssues(q, validContestIds)) {
      erros.push(`${label}: ${issue}`);
    }
    if (!topicsBySubject.get(q.subjectId)?.has(q.topicId)) {
      const owners = topicOwnerSubjects.get(q.topicId);
      erros.push(
        owners
          ? `${label}: tópico ${q.topicId} é de outra disciplina (${[...owners].join(', ')})`
          : `${label}: tópico inexistente ${q.topicId} na disciplina ${q.subjectId}`
      );
    }
    const contentKey =
      foldQuality(q.statement) + '||' + q.options.map(foldQuality).sort().join('|');
    const previousContent = contentSeen.get(contentKey);
    if (previousContent && previousContent !== q.id) {
      erros.push(`${label}: conteúdo idêntico ao de ${previousContent} (enunciado+alternativas)`);
    } else {
      contentSeen.set(contentKey, q.id);
    }
    const divergent = explanationLetterDivergence(q);
    if (divergent) letterDivergent.push(`${q.id} (gabarito ${'ABCDE'[q.correctIndex]}, explicação afirma ${divergent})`);
    if (missingBaseTextSuspect(q)) missingBase.push(q.id);
    if (hasCitationPrefixResidue(q)) citationResidue.push(q.id);
    if (isTemplateExplanation(q)) templateExpl.push(q.id);
    if (q.explanation.trim().length < 80) shortExpl += 1;
  }
  for (const bias of loteBiases(active)) {
    erros.push(
      `Banco/lote ${bias.lote}: viés extremo de gabarito (${bias.n} questões, ` +
        `${bias.shares.map((s) => `${Math.round(s * 100)}%`).join('/')})`
    );
  }
  aviso('Explicação afirmando letra diferente do gabarito', letterDivergent);
  aviso('Enunciado provavelmente sem texto-base (referência "acima" sem citação)', missingBase);
  aviso('Resíduo de citação da prova no início do enunciado', citationResidue);
  aviso('Explicação-template "Gabarito oficial da fonte" (livros em PDF)', templateExpl);
  const similar = similarPairs(active);
  if (similar.count > 0) {
    avisos.push(
      `Pares quase idênticos no mesmo tópico (Jaccard >= 0,95, estáticas): ${similar.count} ` +
        `(${similar.samples.join('; ')}${similar.count > similar.samples.length ? '; …' : ''})`
    );
  }

  // Trava de chunks/offline (lição PR #22/#27): toda folha alcançável de
  // um grupo do banco precisa cair no chunk manual do grupo (prefixo do
  // manifesto offline) ou num chunk compartilhado leve conhecido. Módulo
  // alcançável sem manualChunk vira chunk com nome próprio e o plano
  // offline do concurso não o baixa — o banco some offline em silêncio.
  {
    const root = process.cwd();
    const viteConfig = readFileSync(`${root}/vite.config.ts`, 'utf8');
    const engineSource = readFileSync(`${root}/src/data/questionEngine.ts`, 'utf8');
    const chunkByFile = new Map<string, string>();
    for (const match of viteConfig.matchAll(
      /\/\\\/src\\\/data\\\/\(([^)]+)\)\\\.(?:ts|json)\$\/\.test\(\s*id,?\s*\)\s*\)?\s*return '([^']+)'/g
    )) {
      match[1].split('|').forEach((file) => chunkByFile.set(file, match[2]));
    }
    for (const match of viteConfig.matchAll(
      /\/\\\/src\\\/data\\\/([A-Za-z0-9]+)\\\.(?:ts|json)\$\/\.test\(id\)\) return '([^']+)'/g
    )) {
      chunkByFile.set(match[1], match[2]);
    }
    if (chunkByFile.size === 0) erros.push('Chunks: não consegui ler o manualChunks do vite.config.ts');
    // Módulos leves/compartilhados que o Rollup hospeda no chunk do
    // importador ou no contest-programs sem quebrar o plano offline.
    const LIGHT_SHARED = new Set([
      'questionBalancer', 'questionBankGroups', 'questionQuarantine',
      'ibgePortuguesTopicMap', 'iprevTopicMap',
    ]);
    const loaders = engineSource.slice(
      engineSource.indexOf('const GROUP_LOADERS'),
      engineSource.indexOf('const loadedGroups')
    );
    const groupStarts: [string, number][] = [];
    for (const match of loaders.matchAll(/^\s{2}'?([a-z-]+)'?: \{/gm)) {
      groupStarts.push([match[1], match.index]);
    }
    const importsOf = (name: string): string[] | null => {
      for (const ext of ['.ts', '.tsx', '.json']) {
        const path = `${root}/src/data/${name}${ext}`;
        if (existsSync(path)) {
          if (ext === '.json') return [];
          const text = readFileSync(path, 'utf8');
          return [...text.matchAll(/from\s+'\.\/([A-Za-z0-9]+)'|import\('\.\/([A-Za-z0-9]+)'\)/g)].map(
            (m) => m[1] ?? m[2]
          );
        }
      }
      return null;
    };
    groupStarts.forEach(([group, start], index) => {
      const segment = loaders.slice(start, groupStarts[index + 1]?.[1]);
      const loadSegment = segment.slice(0, segment.indexOf('loadSyncNode'));
      const leaves = [...loadSegment.matchAll(/import\('\.\/([A-Za-z0-9]+)(?:\.json)?'\)/g)].map(
        (m) => m[1]
      );
      const expectedChunk =
        QUESTION_BANK_GROUP_CHUNK_PREFIX[group as keyof typeof QUESTION_BANK_GROUP_CHUNK_PREFIX];
      if (!expectedChunk) {
        erros.push(`Chunks: grupo ${group} do questionEngine sem prefixo em questionBankGroups`);
        return;
      }
      if (leaves.length === 0) erros.push(`Chunks: grupo ${group} sem folhas no GROUP_LOADERS`);
      const seen = new Set<string>();
      const queue = [...leaves];
      while (queue.length > 0) {
        const name = queue.pop() as string;
        if (seen.has(name)) continue;
        seen.add(name);
        const chunk = chunkByFile.get(name);
        if (chunk !== expectedChunk && chunk !== 'contest-programs' && !LIGHT_SHARED.has(name)) {
          erros.push(
            `Chunks: ${name} (grupo ${group}) cai em ${chunk ?? 'chunk próprio sem manualChunk'}, ` +
              `esperado ${expectedChunk} — o plano offline não o baixaria`
          );
        }
        const imports = importsOf(name);
        if (imports === null) erros.push(`Chunks: folha ${name} do grupo ${group} não existe em src/data`);
        else queue.push(...imports.filter((item) => !seen.has(item)));
      }
    });
  }

  // Relatório de saúde do banco (leve: só imprime, nada vai p/ o bundle).
  const pct = (part: number, total: number) =>
    total === 0 ? '0%' : `${Math.round((part / total) * 100)}%`;
  console.log('\n— Saúde do banco de questões —');
  console.log(
    `União selecionável: ${universe.length} ids (já sem as ${quarantinedIds.length} em quarentena) | ` +
      `explicação <80 chars: ${shortExpl} (${pct(shortExpl, active.length)})`
  );
  for (const contest of Object.values(BUILTIN_CONTEST_CONFIGS)) {
    const bank = bankByContest.get(contest.id) ?? [];
    const exclusive = getExclusiveSimuladosForContest(contest.id).flatMap((e) => e.questions);
    const five = bank.filter((q) => q.options.length === 5);
    const gabarito = [0, 0, 0, 0, 0];
    five.forEach((q) => { gabarito[q.correctIndex] += 1; });
    const difficulty = { facil: 0, medio: 0, dificil: 0 };
    bank.forEach((q) => { difficulty[q.difficulty] += 1; });
    const short = bank.filter((q) => q.explanation.trim().length < 80).length;
    console.log(
      `${contest.id}: banco ${bank.length} + inéditas ${exclusive.length} | ` +
        `expl. curta ${pct(short, bank.length)} | dificuldade ` +
        `${pct(difficulty.facil, bank.length)}/${pct(difficulty.medio, bank.length)}/${pct(difficulty.dificil, bank.length)} | ` +
        `gabarito 5 alt. ${gabarito.map((n) => pct(n, five.length)).join('/')}`
    );
  }
  for (const contestId of ['ibge-apm-2026', 'bcb-2026', 'iprev-ma-2026']) {
    const contest = BUILTIN_CONTEST_CONFIGS[contestId];
    const bank = bankByContest.get(contestId) ?? [];
    const perTopic = new Map<string, number>();
    for (const subject of contest.subjects) {
      for (const topic of subject.topics) {
        perTopic.set(
          topic.id,
          runQuery(contest, { subjectId: subject.id, topicId: topic.id, pageSize: 1 }).totalMatched
        );
      }
    }
    const counts = [...perTopic.values()];
    const thin = [...perTopic.entries()].filter(([, n]) => n < 5);
    console.log(
      `${contestId} tópicos: ${counts.length} | mín ${Math.min(...counts)} máx ${Math.max(...counts)} | ` +
        `<5 questões: ${thin.length}${thin.length ? ` (${thin.slice(0, 8).map(([id, n]) => `${id}:${n}`).join(', ')})` : ''} | banco ${bank.length}`
    );
  }
  const bySource = new Map<string, { n: number; short: number }>();
  for (const q of active) {
    const entry = bySource.get(q.source) ?? { n: 0, short: 0 };
    entry.n += 1;
    if (q.explanation.trim().length < 80) entry.short += 1;
    bySource.set(q.source, entry);
  }
  console.log(
    'Por fonte: ' +
      [...bySource.entries()]
        .sort((a, b) => b[1].n - a[1].n)
        .map(([source, e]) => `${source} ${e.n} (expl. curta ${pct(e.short, e.n)})`)
        .join(' | ')
  );
  if (quarantinedIds.length > 0) {
    console.log('Quarentena:');
    for (const id of quarantinedIds) {
      const entry = quarantineReason(id);
      console.log(`  ${id} — ${entry?.reason ?? '?'} (desde ${entry?.since ?? '?'})`);
    }
  }
  if (avisos.length > 0) {
    console.log('Avisos de qualidade (dado pré-existente, não reprova):');
    for (const line of avisos) console.log(`  ⚠ ${line}`);
  }
}

console.log(`Total de variantes: ${totalVariantes} | Erros: ${erros.length}`);
if (erros.length > 0) {
  console.error(erros.join('\n'));
  process.exit(1);
}
