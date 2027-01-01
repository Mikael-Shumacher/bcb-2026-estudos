import type { Question } from '../types';
import { resolveIprevTopicId } from './iprevTopicMap';

/**
 * Mapeamento das questões genéricas de Português (topicId antigo pt-1..pt-5,
 * compartilhadas com BCB/IPREV/ENEM) para os tópicos LP1–LP11 do edital
 * verticalizado do IBGE Recenseador (ibge-rec-pt-01..11).
 *
 * A camada é só de leitura no contexto IBGE: o topicId original nunca é
 * alterado, então os outros concursos continuam filtrando por pt-* como antes.
 *
 * Ordem de decisão (qualidade acima de cobertura):
 * 1. Tema fora do edital (figuras/funções de linguagem, formação de palavras,
 *    variação/registro, redação oficial...) → null: a questão continua no
 *    banco IBGE como treino complementar, mas não é forçada num LP qualquer.
 * 2. Palavras-chave no enunciado (regras específicas antes das genéricas:
 *    crase/regência e concordância antes de pronome/verbo/classe, para não
 *    classificar pelo termo citado e sim pelo assunto cobrado).
 * 3. Estrutura da fonte: capítulo da série de apostilas (PDF-SERIE-Cxx) e
 *    página da apostila PRF (PDF-APOST-Pxxx) são capítulos temáticos — sinal
 *    mais confiável que palavra incidental na explicação.
 * 4. Palavras-chave na explicação comentada.
 * 5. pt-1 (compreensão/interpretação) → LP1. Sem nenhum sinal → null.
 */

export const IBGE_PORTUGUES_TOPIC_IDS = [
  'ibge-rec-pt-01',
  'ibge-rec-pt-02',
  'ibge-rec-pt-03',
  'ibge-rec-pt-04',
  'ibge-rec-pt-05',
  'ibge-rec-pt-06',
  'ibge-rec-pt-07',
  'ibge-rec-pt-08',
  'ibge-rec-pt-09',
  'ibge-rec-pt-10',
  'ibge-rec-pt-11',
] as const;

const LP = (n: number) => `ibge-rec-pt-${String(n).padStart(2, '0')}`;

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');
}

const EXCLUDED_THEME =
  /figura de linguagem|figuras de linguagem|linguagem figurada|metafora|metonimia|hiperbole|eufemismo|prosopopeia|antitese|paradoxo|catacrese|sinestesia|onomatopeia|funca[ao] (da|de) linguagem|funcoes da linguagem|formacao de palavras|formacao (dos|das|de) (vocabulos|palavras)|acrescimo (do|de) sufixo|processo de formacao|derivacao|parassintetic|elementos morficos|morfema|prefixo e sufixo|sufixo (nominal|verbal)|radical da palavra|etimolog|estrangeirismo|neologismo|arcaismo|variacao linguistica|registro coloquial|linguagem coloquial|formalidade|redacao oficial|pronome de tratamento|manual de redacao/;

const KEYWORD_RULES: Array<[number, RegExp]> = [
  // LP9 — regência e crase antes de pronome/verbo/classe citados no enunciado.
  [9, /crase|acento grave|regencia|predicacao|verbo transitivo|transitividade|complemento verbal|exige a preposicao|preposicao exigida|regido pela preposicao|verbo (assistir|obedecer|informar|preferir|visar|aspirar|implicar)/],
  // LP8 — concordância (inclui verbo impessoal: "faz dois anos").
  [8, /concordancia|concorda com|flexao (do|de) verbo|verbo concorda|sujeito composto|expressao partitiva|permanece no singular|verbo impessoal|indicando tempo decorrido/],
  // LP3 — pontuação (termos fortes; "vírgula" solta num trecho citado não basta).
  [3, /pontuacao|uso da virgula|emprego da virgula|entre virgulas|virgula(s)? (pode|deve|esta|separa|isola|marca)|dois-pontos|ponto e virgula|sinais de pontuacao|uso do travessao|emprego das aspas|uso das aspas/],
  // LP6 — acentuação gráfica.
  [6, /acentuacao|acentuada|acentuado|acentuam|acentua-se|oxitona|paroxitona|proparoxitona|acento (agudo|circunflexo|diferencial)|hiato acentuado|ditongo aberto|regra de acentuacao/],
  // LP5 — ortografia oficial (grafia, hífen, sílabas, fonema/letra, porquês).
  [5, /ortografia|grafia|grafada|grafado|hifen|separacao de silabas|silabas separadas|palavras partidas|fonema|digrafo|encontro (vocalico|consonantal)|emprego (do|da|de) (x|ch|ss|sc)\b|uso dos porques|uso correto de .?por ?que|emprego de por ?que|mal e mau|mas e mais|onde e aonde|emprego de mal|emprego de mau|valor fonetico|grupo vocalico/],
  // LP11 — pronomes e colocação pronominal.
  [11, /pronome|colocacao pronominal|proclise|enclise|mesoclise|referente do|retoma o|retomada de|termo retomado|palavra .?que.? introduz|que introduz (uma|o|a) (oracao|relacao)/],
  // LP10 — verbos e vozes verbais.
  [10, /voz (ativa|passiva)|agente da passiva|forma verbal|formas verbais|tempo verbal|modo verbal|conjugacao|subjuntivo|imperativo|gerundio|infinitivo|participio|verbo irregular|preterito|futuro do|presente do indicativo|locucao verbal|verbo auxiliar|pronome apassivador|indice de indeterminacao|funcao do se|particula se|verbo (em destaque|grifado|sublinhado|destacado)/],
  // LP7 — classes de palavras (pronome e verbo já resolvidos acima).
  [7, /classe gramatical|classe de palavra|substantivo|adjetivo|artigo (definido|indefinido)|numeral|adverbio|preposicao|conjuncao|interjeicao|locucao adverbial|locucao prepositiva|locucao conjuntiva|valor adverbial/],
  // LP2 — significação: sinônimos, antônimos, homônimos/parônimos, sentido.
  [2, /sinonimo|antonimo|homonimo|paronimo|significacao|sentido (da|do|de) (palavra|expressao|vocabulo|termo)|significado (da|do|de)|mesmo sentido|sentido expresso|valor semantico|sentido figurado|sentido literal|conotacao|denotacao|polissemia|equivale a|substituid[ao].{0,40}sem alterar|sem alteracao (do|de) sentido|sentido denotativo|sentido conotativo|\bsignifica\b|uso correto de .[a-zçãõáéíóúâêôà]+./],
  // LP4 — estrutura e sequência lógica: coesão, conectivos, orações, reescrita.
  [4, /coesao|conectivo|elemento de ligacao|sequencia logica|estrutura do (texto|paragrafo|periodo)|oracao (coordenada|subordinada)|oracoes (coordenadas|subordinadas)|coordenacao|subordinacao|periodo composto|sujeito|predicado|objeto (direto|indireto)|adjunto|aposto|vocativo|complemento nominal|reescrita|reescrever|reescrito|reorganiza|relacao (logica|de sentido) entre|operador argumentativo|progressao tematica|introduz uma ideia de|introduz:|articula:|exerce funcao de/],
  // LP1 — compreensão de texto.
  [1, /compreensao|interpretacao|infere|inferencia|conclui-se|conclusao (adequada|correta|decorre)|ideia principal|tema do texto|autor (afirma|defende|argumenta)|de acordo com o texto|segundo o texto|genero textual|finalidade do texto|posicao do autor|entende-se|depreende-se/],
];

/**
 * Capítulos da série de apostilas (PDF-SERIE-Cxx): cada capítulo é temático.
 * null = capítulo fora do recorte do edital (formação de palavras, figuras
 * de linguagem, funções da linguagem) — não forçar num LP.
 */
const CHAPTER_TOPIC: Record<string, number | null> = {
  C01: 5, // fonética/sílaba → ortografia
  C02: 6, // acentuação
  C03: 5, // ortografia
  C04: 2, // homônimos/parônimos/significação
  C06: null, // formação de palavras
  C07: 7, // substantivo
  C08: 7, // adjetivo
  C09: 7, // artigo
  C10: 7, // numeral
  C11: 11, // pronome
  C12: 10, // verbo
  C13: 7, // advérbio
  C14: 7, // preposição
  C15: 4, // conjunção/conectivos
  C16: 7, // interjeição
  C19: 4, // sujeito/predicado (estrutura da frase)
  C20: 9, // complementos (regência)
  C21: 4, // adjunto/aposto/agente (estrutura)
  C22: 4, // coordenação
  C23: 4, // coordenação
  C24: 4, // subordinação
  C26: 4, // período composto
  C27: 3, // pontuação
  C28: 8, // concordância
  C29: 9, // regência
  C30: 9, // crase
  C31: 7, // que/se (classes)
  C32: null, // figuras de linguagem
  C33: null, // funções da linguagem
  C34: 4, // coesão
  C35: 4, // coesão/referenciação
  C36: 4, // redação/reescrita
  C37: 4, // reescrita
};

/** Páginas temáticas da apostila PRF (PDF-APOST-Pxxx). null = fora do edital. */
const APOSTILA_PAGE_TOPIC: Record<number, number | null> = {
  4: 1, // interpretação
  12: 5, // ortografia/sílaba
  21: 6, // acentuação
  28: 5, // ortografia
  32: 2, // significação
  34: 5, // ortografia
  36: 5, // porquês
  41: null, // morfologia/formação de palavras
  72: 8, // concordância nominal
  86: 11, // pronomes
  92: 11, // colocação pronominal
  111: 10, // verbos
  121: 9, // predicação/regência
  128: 9, // regência
  166: 8, // concordância
  172: 9, // crase
  183: 4, // orações
  186: 3, // pontuação
};

export type IbgePortuguesMappingVia =
  | 'topico-ibge'
  | 'excluida-tema-fora-do-edital'
  | 'palavra-chave-enunciado'
  | 'capitulo-apostila'
  | 'pagina-apostila'
  | 'palavra-chave-explicacao'
  | 'topico-antigo-pt1'
  | 'sem-sinal-suficiente';

export interface IbgePortuguesMapping {
  /** topicId ibge-rec-pt-* de destino, ou null se ficar fora do filtro LP. */
  topicId: string | null;
  via: IbgePortuguesMappingVia;
}

/**
 * Resolve o tópico LP de uma questão de Português no contexto IBGE.
 * Retorna null para questões que não são de Português genérico nem já são
 * ibge-rec-pt-*, e para as genéricas sem encaixe confiável no edital.
 */
export function mapIbgePortuguesQuestion(question: Question): IbgePortuguesMapping {
  if (question.subjectId !== 'portugues') return { topicId: null, via: 'sem-sinal-suficiente' };
  if (question.topicId.startsWith('ibge-rec-pt-')) {
    return { topicId: question.topicId, via: 'topico-ibge' };
  }
  if (!/^pt-\d+$/.test(question.topicId)) return { topicId: null, via: 'sem-sinal-suficiente' };

  // topicTitle curto e específico (ex.: "Crase e Regência Verbal") é sinal;
  // o título genérico do syllabus (pt-1..pt-5) contaminaria a classificação.
  const specificTitle = question.topicTitle.length < 45 ? question.topicTitle : '';
  const statement = normalize(`${question.statement} ${specificTitle}`);

  if (EXCLUDED_THEME.test(statement)) {
    return { topicId: null, via: 'excluida-tema-fora-do-edital' };
  }
  for (const [lp, pattern] of KEYWORD_RULES) {
    if (pattern.test(statement)) return { topicId: LP(lp), via: 'palavra-chave-enunciado' };
  }

  const chapter = /^PDF-SERIE-(C\d+)/.exec(question.id)?.[1];
  if (chapter && chapter in CHAPTER_TOPIC) {
    const lp = CHAPTER_TOPIC[chapter];
    return { topicId: lp === null ? null : LP(lp), via: 'capitulo-apostila' };
  }
  const page = /^PDF-APOST-P(\d+)/.exec(question.id)?.[1];
  if (page && Number(page) in APOSTILA_PAGE_TOPIC) {
    const lp = APOSTILA_PAGE_TOPIC[Number(page)];
    return { topicId: lp === null ? null : LP(lp), via: 'pagina-apostila' };
  }

  const explanation = normalize(question.explanation);
  for (const [lp, pattern] of KEYWORD_RULES) {
    if (pattern.test(explanation)) return { topicId: LP(lp), via: 'palavra-chave-explicacao' };
  }

  if (question.topicId === 'pt-1') return { topicId: LP(1), via: 'topico-antigo-pt1' };
  return { topicId: null, via: 'sem-sinal-suficiente' };
}

export function resolveIbgePortuguesTopicId(question: Question): string | null {
  return mapIbgePortuguesQuestion(question).topicId;
}

/**
 * topicId efetivo da questão no contexto de um concurso: no IBGE, Português
 * genérico resolve para o LP mapeado (ou mantém o pt-* se ficar fora do
 * filtro); no IPREV-MA, qualquer disciplina genérica resolve para o tópico
 * iprev-* mapeado em iprevTopicMap.ts (ou mantém o topicId original se o
 * tema estiver fora do edital/sem sinal); nos demais concursos, é sempre o
 * topicId original.
 */
export function resolveQuestionTopicIdForContest(question: Question, contestId?: string): string {
  if (contestId === 'ibge-apm-2026' && question.subjectId === 'portugues') {
    return resolveIbgePortuguesTopicId(question) ?? question.topicId;
  }
  if (contestId === 'iprev-ma-2026') {
    return resolveIprevTopicId(question) ?? question.topicId;
  }
  return question.topicId;
}
