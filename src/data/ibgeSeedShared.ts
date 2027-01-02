import type { Question, SubjectId } from '../types';

/**
 * Base compartilhada dos lotes autorais IBGE Recenseador (hard/ces/ces2/ces3):
 * tipo Seed, títulos dos tópicos LP/MAT/CT e o builder Seed -> Question,
 * antes copiados em 16 arquivos (QA redundâncias). Os ids gerados são
 * `<idPrefix><nº do tópico>-<seq. no tópico>` e a posição do gabarito
 * rotaciona com `(index + correctOffset) % 5`, como nos builders originais.
 */

export type IbgeSeed = {
  topicId: string;
  topicTitle: string;
  statement: string;
  correct: string;
  distractors: [string, string, string, string];
  explanation: string;
};

// Língua Portuguesa
export const LP1 = 'Compreensão de texto';
export const LP2 = 'Significação: sinônimos, antônimos e homônimos';
export const LP3 = 'Pontuação';
export const LP4 = 'Estrutura e sequência lógica de frases e parágrafos';
export const LP5 = 'Ortografia oficial';
export const LP6 = 'Acentuação gráfica';
export const LP7 = 'Classes de palavras';
export const LP8 = 'Concordância nominal e verbal';
export const LP9 = 'Regência nominal e verbal';
export const LP10 = 'Verbos regulares e irregulares; vozes verbais';
export const LP11 = 'Emprego dos pronomes';

// Matemática
export const MAT1 = 'Números naturais: operações, propriedades, múltiplos e divisores';
export const MAT2 = 'Problemas com números naturais';
export const MAT3 = 'Números inteiros: operações e propriedades';
export const MAT4 = 'Números racionais: frações, decimais e problemas';
export const MAT5 = 'Razão, proporção e divisão proporcional';
export const MAT6 = 'Regra de três simples e grandezas proporcionais';
export const MAT7 = 'Porcentagem';
export const MAT8 = 'Equações do 1º grau e problemas';
export const MAT9 = 'Medidas e conversões no sistema métrico decimal';
export const MAT10 = 'Áreas e perímetros';
export const MAT11 = 'Volumes';
export const MAT12 = 'Leitura de tabelas e quadros informativos';
export const MAT13 = 'Leitura e interpretação de gráficos';
export const MAT14 = 'Mapas, croquis, esquemas e representações gráficas';

// Conhecimentos Técnicos
export const CT1 = 'O IBGE e a produção de informações';
export const CT2 = 'Objetivo, abrangência e referência do 12º Censo Agro';
export const CT3 = 'Estrutura censitária e funções de campo';
export const CT4 = 'Setor, área de trabalho e posto censitário';
export const CT5 = 'Instrumentos: mapa, descritivo, MME, DMC e manual';
export const CT6 = 'Lista prévia e atualização de endereços';
export const CT7 = 'Navegação, legenda, escala e imagem de satélite';
export const CT8 = 'Descritivo do setor e cobertura territorial';
export const CT9 = 'Divisão político-administrativa e geocódigo';
export const CT10 = 'Situação e tipo dos setores censitários';
export const CT11 = 'Povos e Comunidades Tradicionais e AIO';
export const CT12 = 'Endereço segundo o CNEFE';
export const CT13 = 'Coordenadas geográficas e ponto de acesso';
export const CT14 = 'Estabelecimento recenseável e produção de subsistência';
export const CT15 = 'Atividades e unidades não recenseáveis';
export const CT16 = 'Produtor sem área';
export const CT17 = 'Situações especiais e formas de exploração';
export const CT18 = 'Sigilo estatístico e proteção de dados';
export const CT19 = 'Crítica e consistência do questionário';

export function buildIbgeSeedQuestions(
  seeds: IbgeSeed[],
  options: { idPrefix: string; subjectId: SubjectId; correctOffset?: number }
): Question[] {
  const counters = new Map<string, number>();
  return seeds.map((seed, index) => {
    const next = (counters.get(seed.topicId) ?? 0) + 1;
    counters.set(seed.topicId, next);
    const topicNumber = seed.topicId.slice(-2);
    const correctPosition = (index + (options.correctOffset ?? 0)) % 5;
    const opts = [...seed.distractors];
    opts.splice(correctPosition, 0, seed.correct);
    return {
      id: `${options.idPrefix}${topicNumber}-${String(next).padStart(2, '0')}`,
      subjectId: options.subjectId,
      topicId: seed.topicId,
      topicTitle: seed.topicTitle,
      difficulty: 'dificil',
      source: 'curada',
      banca: 'Estilo Cesgranrio • IBGE Recenseador',
      statement: seed.statement,
      options: opts,
      correctIndex: correctPosition,
      explanation: seed.explanation,
      examInfo: {
        banca: 'Cesgranrio (padrão autoral)',
        orgao: 'IBGE',
        ano: 2027,
        cargo: 'Recenseador',
        contestId: 'ibge-apm-2026',
      },
    };
  });
}
