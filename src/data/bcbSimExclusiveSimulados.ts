import { Question, SubjectId } from '../types';
import { SUBJECTS } from './syllabus';
import { BCB_SIM_A_SEEDS, type BcbSimSeed } from './bcbSimCadernoA';
import { BCB_SIM_B_SEEDS } from './bcbSimCadernoB';
import { BCB_SIM_C_SEEDS } from './bcbSimCadernoC';

/**
 * Cadernos inéditos exclusivos do BCB Técnico (padrão FGV): 3 cadernos
 * completos de 80 questões na distribuição oficial do Edital nº 02/2026
 * (Gerais PT 10 / RLM 6 / Tecnologia 10 / Cidadania 4; Específicos
 * Direito 10 / Gestão Pública 8 / Gestão de Pessoas 8 / Logística 8 /
 * Orçamentária 8 / Segurança Institucional 8).
 *
 * Todas as questões são simuladoOnly: ficam fora do banco de treino e só
 * aparecem nos simulados exclusivos, como os cadernos do IBGE
 * (ibgeExclusiveSimulados.ts). IDs: bcb-sim-a-01..80, bcb-sim-b-01..80 e bcb-sim-c-01..80.
 */

const topicTitleById = SUBJECTS.flatMap((subject) => subject.topics).reduce<Record<string, string>>(
  (acc, topic) => {
    acc[topic.id] = topic.title;
    return acc;
  },
  {},
);

function buildExam(examKey: 'a' | 'b' | 'c', seeds: BcbSimSeed[]): Question[] {
  return seeds.map(([subjectId, topicId, difficulty, statement, options, correctIndex, explanation], index) => ({
    id: `bcb-sim-${examKey}-${String(index + 1).padStart(2, '0')}`,
    subjectId,
    topicId,
    topicTitle: topicTitleById[topicId] ?? topicId,
    difficulty,
    source: 'curada',
    banca: 'Caderno inédito autoral — BCB Técnico (padrão FGV)',
    statement,
    options,
    correctIndex,
    explanation,
    simuladoOnly: true,
    examInfo: {
      banca: 'FGV Conhecimento',
      orgao: 'Banco Central do Brasil',
      ano: 2026,
      cargo: 'Técnico do BCB (Suporte Técnico Administrativo)',
      contestId: 'bcb-2026',
    },
  }));
}

export const BCB_EXCLUSIVE_SIMULADOS = [
  { id: 'bcb-caderno-a', title: 'Caderno Inédito BCB — Versão A', questions: buildExam('a', BCB_SIM_A_SEEDS) },
  { id: 'bcb-caderno-b', title: 'Caderno Inédito BCB — Versão B', questions: buildExam('b', BCB_SIM_B_SEEDS) },
  { id: 'bcb-caderno-c', title: 'Caderno Inédito BCB — Versão C', questions: buildExam('c', BCB_SIM_C_SEEDS) },
];

const EXPECTED_DISTRIBUTION: Partial<Record<SubjectId, number>> = {
  portugues: 10,
  rlm: 6,
  tecnologia: 10,
  cidadania: 4,
  direito: 10,
  gestao_publica: 8,
  gestao_pessoas: 8,
  logistica_patrimonial: 8,
  orcamentaria_financeira: 8,
  seguranca_institucional: 8,
};

for (const exam of BCB_EXCLUSIVE_SIMULADOS) {
  const counts = exam.questions.reduce<Record<string, number>>(
    (acc, q) => ({ ...acc, [q.subjectId]: (acc[q.subjectId] ?? 0) + 1 }),
    {},
  );
  const distributionOk = Object.entries(EXPECTED_DISTRIBUTION).every(
    ([subjectId, expected]) => counts[subjectId] === expected,
  );
  if (exam.questions.length !== 80 || !distributionOk) {
    throw new Error(`Caderno ${exam.id} não respeita a distribuição oficial BCB (80 questões).`);
  }
  if (new Set(exam.questions.map((q) => q.id)).size !== exam.questions.length) {
    throw new Error(`Caderno ${exam.id} possui IDs duplicados.`);
  }
}
