/**
 * Mapa concurso → grupos do banco de questões (módulo leve, sem importar
 * nenhum dado: pode ser usado pela tela inicial/offline sem puxar o banco).
 *
 * Cada grupo é um conjunto de folhas de dados carregado via dynamic import
 * pelo questionEngine somente quando o concurso ativo realmente usa aquelas
 * questões. O critério de inclusão foi medido no acervo atual: um grupo só
 * entra para um concurso se tiver ao menos uma questão compatível com ele
 * (isQuestionCompatibleWithContest) numa disciplina do edital — ou, no caso
 * de 'provas-reais', se a tela de Simulados exibe os cadernos anteriores.
 *
 * Antes desta divisão, abrir Questões/Simulados baixava TODOS os acervos
 * (~3,7 MB de chunks de dados): quem estudava para o IBGE baixava também
 * IPREV, BCB, ENEM/ITA/OAB e a fatia de RLM dos livros em PDF, que o filtro
 * de compatibilidade descarta integralmente para o Recenseador.
 */
export type QuestionBankGroupId =
  | 'comum'
  | 'focado'
  | 'bcb'
  | 'ibge'
  | 'iprev'
  | 'provas-reais'
  | 'pdf-portugues'
  | 'pdf-rlm'
  | 'vade-mecum'
  | 'geradores-extras'
  | 'secundarios';

export const ALL_QUESTION_BANK_GROUPS: QuestionBankGroupId[] = [
  'comum',
  'focado',
  'bcb',
  'ibge',
  'iprev',
  'provas-reais',
  'pdf-portugues',
  'pdf-rlm',
  'vade-mecum',
  'geradores-extras',
  'secundarios',
];

/**
 * Grupos por concurso embutido. Concurso desconhecido/personalizado recebe
 * todos os grupos (comportamento anterior: banco completo), para nunca
 * esconder questão de um edital que este mapa não conhece.
 *
 * Notas de medição (questões que efetivamente entram no banco do concurso):
 * - 'vade-mecum' (questões de lei): 0 para IBGE/ENEM/ITA (sem disciplina de
 *   Direito no edital), 2–39 nos demais.
 * - 'pdf-rlm': 0 para IBGE (RLM genérico é incompatível com o Recenseador),
 *   ITA (disciplina é matematica_ita) e OAB (sem Português/RLM).
 * - 'pdf-portugues': 0 apenas para OAB.
 * - 'focado' (focusedStudyAdditions): só BCB/IPREV/IBGE têm itens.
 * - 'geradores-extras' (motor paramétrico das disciplinas fora do núcleo
 *   BCB): todos exceto BCB, cujas 10 disciplinas são geradas no núcleo.
 * - 'secundarios' (lotes autorais ENEM Humanas/Geografia/Natureza/Inglês,
 *   Matemática ITA e OAB): só ENEM/ITA/OAB, cujos gargalos eles preenchem.
 */
const GROUPS_BY_CONTEST: Record<string, QuestionBankGroupId[]> = {
  'bcb-2026': ['comum', 'focado', 'bcb', 'provas-reais', 'pdf-portugues', 'pdf-rlm', 'vade-mecum'],
  'iprev-ma-2026': [
    'comum',
    'focado',
    'iprev',
    'provas-reais',
    'pdf-portugues',
    'pdf-rlm',
    'vade-mecum',
    'geradores-extras',
  ],
  'ibge-apm-2026': ['comum', 'focado', 'ibge', 'provas-reais', 'pdf-portugues', 'geradores-extras'],
  'tj-ma-tecnico': ['comum', 'provas-reais', 'pdf-portugues', 'pdf-rlm', 'vade-mecum', 'geradores-extras'],
  'mp-ma-tecnico': ['comum', 'provas-reais', 'pdf-portugues', 'pdf-rlm', 'vade-mecum', 'geradores-extras'],
  'tce-ma-tecnico': ['comum', 'provas-reais', 'pdf-portugues', 'pdf-rlm', 'vade-mecum', 'geradores-extras'],
  'detran-ma-assistente': [
    'comum',
    'provas-reais',
    'pdf-portugues',
    'pdf-rlm',
    'vade-mecum',
    'geradores-extras',
  ],
  'inss-tecnico': ['comum', 'provas-reais', 'pdf-portugues', 'pdf-rlm', 'vade-mecum', 'geradores-extras'],
  'bb-escriturario': ['comum', 'provas-reais', 'pdf-portugues', 'pdf-rlm', 'vade-mecum', 'geradores-extras'],
  'enem-2026': ['comum', 'provas-reais', 'pdf-portugues', 'pdf-rlm', 'geradores-extras', 'secundarios'],
  'ita-2027': ['comum', 'provas-reais', 'pdf-portugues', 'geradores-extras', 'secundarios'],
  'oab-exame-ordem': ['comum', 'provas-reais', 'vade-mecum', 'geradores-extras', 'secundarios'],
};

export function questionBankGroupsForContest(contestId?: string): QuestionBankGroupId[] {
  if (!contestId) return ALL_QUESTION_BANK_GROUPS;
  return GROUPS_BY_CONTEST[contestId] ?? ALL_QUESTION_BANK_GROUPS;
}

/**
 * Prefixo do nome do chunk (manualChunks no vite.config.ts) de cada grupo.
 * Usado pelo download offline para localizar os arquivos do concurso no
 * manifesto de build sem importar o banco na tela inicial.
 */
export const QUESTION_BANK_GROUP_CHUNK_PREFIX: Record<QuestionBankGroupId, string> = {
  comum: 'data-questions-comum',
  focado: 'data-questions-focado',
  bcb: 'data-questions-bcb',
  ibge: 'data-questions-ibge',
  iprev: 'data-questions-iprev',
  'provas-reais': 'data-provas-reais',
  'pdf-portugues': 'data-pdf-portugues',
  'pdf-rlm': 'data-pdf-rlm',
  'vade-mecum': 'data-vade-mecum',
  'geradores-extras': 'data-geradores-extras',
  secundarios: 'data-questions-secundarios',
};
