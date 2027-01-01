import { Question } from '../types';
import { buildIprevSubjects } from './iprevVerticalizedProgram';
import type { IprevSimSeed } from './iprevSimTypes';
import { IPREV_SIM_LP_SEEDS } from './iprevSimPortugues';
import { IPREV_SIM_MAT_SEEDS } from './iprevSimMatematica';
import { IPREV_SIM_MA_SEEDS } from './iprevSimMaranhao';
import { IPREV_SIM_INFO_SEEDS } from './iprevSimInformatica';
import {
  IPREV_SIM_DIREITO_SEEDS,
  IPREV_SIM_GP_SEEDS,
  IPREV_SIM_ORC_SEEDS,
  IPREV_SIM_PREV_SEEDS,
} from './iprevSimEspecificos';
import { IPREV_SIM_C_SEEDS } from './iprevSimCadernoC';

/**
 * Cadernos inéditos IPREV-MA (FCC), fora do banco de treino
 * (simuladoOnly): quem treinou no banco não reconhece nenhuma questão.
 * Cada caderno reproduz a prova do cargo 38 do Edital Unificado MA
 * 01/2026 — 50 questões, 20 de Conhecimentos Gerais (peso 1) e 30 de
 * Conhecimentos Específicos (peso 2), 5 alternativas — e a distribuição
 * interna do simulado IPREV atual do site: como as disciplinas não têm
 * examQuestions próprio (o edital não distribui por disciplina), o
 * simulado reparte igualmente dentro de cada bloco, resultando em
 * Português 5, Matemática/RLM 5, Geografia/História do MA 5,
 * Informática 5, Direito Constitucional/Administrativo 8,
 * Previdenciário 8, Administração/AFO/Financeira/Contabilidade 7 e
 * Gestão de Pessoas 7.
 *
 * Seeds por disciplina em iprevSimPortugues/Matematica/Maranhao/
 * Informatica/Especificos, ordenadas em 2 blocos (A, B); cada caderno
 * monta o bloco correspondente de cada disciplina, na ordem da prova.
 * O caderno C (iprevSimCadernoC) traz as 50 seeds já na ordem da prova,
 * na mesma distribuição interna. A rotação (questionEngine) percorre
 * A → B → C sem repetir até esgotar o pool.
 */

const topicTitleById = buildIprevSubjects()
  .flatMap((subject) => subject.topics)
  .reduce<Record<string, string>>((acc, topic) => {
    acc[topic.id] = topic.title;
    return acc;
  }, {});

function buildExam(examKey: 'A' | 'B' | 'C', block: number): Question[] {
  const seeds: IprevSimSeed[] = examKey === 'C' ? IPREV_SIM_C_SEEDS : [
    ...IPREV_SIM_LP_SEEDS.slice(block * 5, block * 5 + 5),
    ...IPREV_SIM_MAT_SEEDS.slice(block * 5, block * 5 + 5),
    ...IPREV_SIM_MA_SEEDS.slice(block * 5, block * 5 + 5),
    ...IPREV_SIM_INFO_SEEDS.slice(block * 5, block * 5 + 5),
    ...IPREV_SIM_DIREITO_SEEDS.slice(block * 8, block * 8 + 8),
    ...IPREV_SIM_PREV_SEEDS.slice(block * 8, block * 8 + 8),
    ...IPREV_SIM_ORC_SEEDS.slice(block * 7, block * 7 + 7),
    ...IPREV_SIM_GP_SEEDS.slice(block * 7, block * 7 + 7),
  ];
  return seeds.map(([subjectId, topicId, difficulty, statement, options, correctIndex, explanation], index) => ({
    id: `iprev-sim-${examKey.toLowerCase()}-${String(index + 1).padStart(2, '0')}`,
    subjectId,
    topicId,
    topicTitle: topicTitleById[topicId] ?? topicId,
    difficulty,
    source: 'curada',
    banca: 'Caderno inédito autoral — IPREV-MA (FCC)',
    statement,
    options,
    correctIndex,
    explanation,
    simuladoOnly: true,
    examInfo: {
      banca: 'FCC',
      orgao: 'IPREV-MA',
      ano: 2027,
      cargo: 'Técnico Previdenciário',
      contestId: 'iprev-ma-2026',
    },
  }));
}

export const IPREV_EXCLUSIVE_SIMULADOS = [
  { id: 'iprev-caderno-a', title: 'Caderno Inédito IPREV-MA — Versão A', questions: buildExam('A', 0) },
  { id: 'iprev-caderno-b', title: 'Caderno Inédito IPREV-MA — Versão B', questions: buildExam('B', 1) },
  { id: 'iprev-caderno-c', title: 'Caderno Inédito IPREV-MA — Versão C', questions: buildExam('C', 2) },
];

const EXPECTED_COUNTS: Record<string, number> = {
  portugues: 5,
  rlm: 5,
  historia_geo_ma: 5,
  tecnologia: 5,
  direito: 8,
  previdenciario: 8,
  orcamentaria_financeira: 7,
  gestao_pessoas: 7,
};

for (const exam of IPREV_EXCLUSIVE_SIMULADOS) {
  const counts = exam.questions.reduce<Record<string, number>>(
    (acc, q) => ({ ...acc, [q.subjectId]: (acc[q.subjectId] ?? 0) + 1 }),
    {}
  );
  const mismatch = Object.entries(EXPECTED_COUNTS).some(([subjectId, expected]) => counts[subjectId] !== expected);
  if (exam.questions.length !== 50 || mismatch) {
    throw new Error(
      `Caderno ${exam.id} não respeita a distribuição 20 Gerais + 30 Específicos do simulado IPREV.`
    );
  }
  for (const question of exam.questions) {
    if (!topicTitleById[question.topicId]) {
      throw new Error(`Caderno ${exam.id}: tópico fora do programa IPREV (${question.topicId}).`);
    }
  }
}
