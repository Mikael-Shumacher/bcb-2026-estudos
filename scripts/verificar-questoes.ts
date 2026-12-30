import {
  buildSimuladoQuestions,
  generateQuestionAt,
  getContestTargetedQuestionCount,
  getSubjectQuestionCounts,
  getUniqueGeneratedIndices,
  isQuestionCompatibleWithContest,
  queryQuestionPage,
} from '../src/data/questionEngine';
import type { QuestionFilter } from '../src/data/questionEngine';
import { ALL_SUBJECTS } from '../src/data/syllabus';
import { BUILTIN_CONTEST_CONFIGS } from '../src/data/contestEngine';
import { REAL_EXAM_QUESTIONS } from '../src/data/realExams';
import { getAllVadeMecumQuestions } from '../src/data/lawQuestionGenerator';
import type { ContestConfig, Question } from '../src/types';

const erros: string[] = [];
let totalVariantes = 0;

for (const { id } of ALL_SUBJECTS) {
  for (let index = 0; index < 1200; index++) {
    const q = generateQuestionAt(id, index);
    if (q.subjectId !== id) erros.push(`${q.id}: disciplina divergente`);
    if (!Number.isInteger(q.correctIndex) || q.correctIndex < 0 || q.correctIndex >= q.options.length) {
      erros.push(`${q.id}: gabarito inválido`);
    }
    if (!q.options[q.correctIndex]?.trim()) erros.push(`${q.id}: resposta certa vazia`);
    if (new Set(q.options.map((option) => option.trim().toLowerCase())).size < q.options.length) {
      erros.push(`${q.id}: alternativas repetidas`);
    }
  }
  const indices = getUniqueGeneratedIndices(id);
  totalVariantes += indices.length;
  if (new Set(indices).size !== indices.length) erros.push(`${id}: índice duplicado na lista única`);
  console.log(`${id}: ${indices.length} variantes distintas`);
}

const realOrLawIds = new Set([
  ...REAL_EXAM_QUESTIONS,
  ...getAllVadeMecumQuestions(),
].map((question) => question.id));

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

for (const contest of Object.values(BUILTIN_CONTEST_CONFIGS)) {
  const all = runQuery(contest);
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
    const invalid = questions.find((question) => question.simuladoOnly || !isQuestionCompatibleWithContest(question, contest.id));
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

console.log(`Total de variantes: ${totalVariantes} | Erros: ${erros.length}`);
if (erros.length > 0) {
  console.error(erros.join('\n'));
  process.exit(1);
}
