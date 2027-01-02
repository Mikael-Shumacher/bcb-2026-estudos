import type { Question } from '../types';
import { normalizeSearch as normalize } from '../services/shared';

/**
 * Mapeamento das questões genéricas do banco IPREV-MA (topicId antigo
 * pt-*, rlm-*, dir-*, prev-*, gof-*, gpe-*, ma-*, tec-*, compartilhadas com
 * BCB/IBGE/ENEM/outros cargos) para os 87 tópicos do edital verticalizado do
 * Técnico Previdenciário (Edital Unificado MA 01/2026, FCC):
 * G1 Português 21, G2 Matemática/RLM 14, G3 História/Geografia MA 17,
 * G4 Informática 16, E1/E2 Direito 6, E3 Previdenciário 3,
 * E4/E5 AFO/Financeira/Contabilidade 6, E6 Gestão de Pessoas 4.
 *
 * Mesma camada de leitura do IBGE (ibgePortuguesTopicMap.ts): o topicId
 * original nunca é alterado; só a resolução no contexto 'iprev-ma-2026'
 * (resolveQuestionTopicIdForContest) enxerga o tópico iprev-* mapeado.
 *
 * Ordem de decisão (qualidade acima de cobertura — não forçar tópico errado):
 * 1. Questão já iprev-* válida → ela mesma.
 * 2. Tema fora do edital IPREV → null com exclusão explícita
 *    (ex.: lógica proposicional formal/equivalências, combinatória,
 *    probabilidade, conjuntos, funções da linguagem, Lei 8.112 federal,
 *    CPC, SQL/banco de dados, LC 179/BCB). A questão continua no banco como
 *    treino complementar, mas não entra em nenhum filtro de tópico do edital.
 * 3. Palavras-chave no enunciado (+ topicTitle curto e específico), regras
 *    específicas antes das genéricas.
 * 4. Estrutura da fonte: capítulo da série de apostilas de Português
 *    (PDF-SERIE-Cxx), página da apostila PRF (PDF-APOST-Pxxx) e capítulo do
 *    livro de RLM (PDF-RLM-Cxx) são capítulos temáticos — sinal mais
 *    confiável que palavra incidental. No RLM, os capítulos C01 (proposições),
 *    C04 (conjuntos), C05 (combinatória) e C06 (probabilidade) são capítulos
 *    inteiros fora do recorte G2 e caem na exclusão explícita.
 * 5. Palavras-chave na explicação comentada.
 * 6. pt-1 (compreensão/interpretação) → G1.1. Sem nenhum sinal → null
 *    ('sem-sinal-suficiente'), nunca um tópico chutado.
 *
 * Integração (coordenador): o filtro por tópico do questionEngine já chama
 * resolveQuestionTopicIdForContest(q, filter.contestId) em queryQuestionPage
 * (matches), e App/QuestionsView usam a mesma função para abrir o guia do
 * tópico. Estender resolveQuestionTopicIdForContest para 'iprev-ma-2026'
 * (feito em ibgePortuguesTopicMap.ts) liga o filtro sem tocar no engine.
 * Quem precisar do destino + motivo (auditoria/verificar) usa
 * mapIprevQuestion; quem só precisa do tópico usa resolveIprevTopicId.
 */

export const IPREV_TOPIC_IDS_BY_SUBJECT = {
  portugues: [
    'iprev-pt-base-01', 'iprev-pt-base-02', 'iprev-pt-base-03', 'iprev-pt-base-04',
    'iprev-pt-base-05', 'iprev-pt-base-06', 'iprev-pt-base-07', 'iprev-pt-base-08',
    'iprev-pt-base-09', 'iprev-pt-base-10', 'iprev-pt-base-11', 'iprev-pt-denotative',
    'iprev-pt-speech', 'iprev-pt-intertext', 'iprev-pt-figures', 'iprev-pt-word-formation',
    'iprev-pt-flexion', 'iprev-pt-tense', 'iprev-pt-connectives', 'iprev-pt-correction',
    'iprev-pt-official-writing',
  ],
  rlm: [
    'iprev-rlm-base-01', 'iprev-rlm-base-02', 'iprev-rlm-base-03', 'iprev-rlm-base-04',
    'iprev-rlm-base-05', 'iprev-rlm-base-06', 'iprev-rlm-base-07', 'iprev-rlm-base-12',
    'iprev-rlm-base-13', 'iprev-rlm-logic', 'iprev-rlm-concepts',
    'iprev-rlm-weighted-average', 'iprev-rlm-dispersion', 'iprev-rlm-graphs',
  ],
  historia_geo_ma: [
    'iprev-ma-base-ma-1', 'iprev-ma-base-ma-2', 'iprev-ma-base-ma-3', 'iprev-ma-base-ma-4',
    'iprev-ma-territory', 'iprev-ma-nature', 'iprev-ma-population', 'iprev-ma-economy',
    'iprev-ma-infrastructure', 'iprev-ma-environment', 'iprev-ma-peoples',
    'iprev-ma-colonial', 'iprev-ma-slavery', 'iprev-ma-independence', 'iprev-ma-balaiada',
    'iprev-ma-republic', 'iprev-ma-culture',
  ],
  tecnologia: [
    'iprev-tech-hardware', 'iprev-tech-windows', 'iprev-tech-devices', 'iprev-tech-files',
    'iprev-tech-utilities', 'iprev-tech-office', 'iprev-tech-workspace', 'iprev-tech-email',
    'iprev-tech-meetings', 'iprev-tech-network', 'iprev-tech-browsers', 'iprev-tech-search',
    'iprev-tech-cloud', 'iprev-tech-ai', 'iprev-tech-digital-government', 'iprev-tech-security',
  ],
  direito: [
    'iprev-dir-constitution', 'iprev-dir-state', 'iprev-dir-administrative',
    'iprev-dir-process', 'iprev-dir-improbity', 'iprev-dir-bidding',
  ],
  previdenciario: [
    'iprev-prev-regimes', 'iprev-prev-financing', 'iprev-prev-ma',
  ],
  orcamentaria_financeira: [
    'iprev-afo-planning', 'iprev-afo-execution', 'iprev-afo-controls',
    'iprev-fin-financial', 'iprev-fin-statements', 'iprev-fin-assets',
  ],
  gestao_pessoas: [
    'iprev-gp-selection', 'iprev-gp-motivation', 'iprev-gp-work', 'iprev-gp-ethics',
  ],
} as const;

export const IPREV_TOPIC_IDS: readonly string[] = Object.values(IPREV_TOPIC_IDS_BY_SUBJECT).flat();
const IPREV_TOPIC_ID_SET = new Set(IPREV_TOPIC_IDS);

export function isIprevTopicId(topicId: string): boolean {
  return IPREV_TOPIC_ID_SET.has(topicId);
}


type Rule = readonly [topicId: string, pattern: RegExp];
type Exclusion = readonly [detail: string, pattern: RegExp];

interface SubjectRules {
  excluded: Exclusion[];
  rules: Rule[];
  /** Fallback por capítulo/página da fonte; null = capítulo fora do edital. */
  sourceTopic?: (question: Question) => { topicId: string | null; detail: string } | undefined;
  /**
   * Capítulos inteiros fora do edital (RLM C01/C04/C05/C06): o capítulo vale
   * antes da palavra-chave, senão um "%"/"tabela"/"primo" incidental dentro
   * de uma questão de probabilidade/proposição a puxaria para o G2.
   */
  sourceBeforeKeywords?: (question: Question) => boolean;
  /** Último recurso pelo topicId antigo (ex.: pt-1 → compreensão). */
  legacyTopic?: Record<string, string>;
}

// ---------------------------------------------------------------------------
// G1 — Língua Portuguesa (21 tópicos)
// Base G1.1–G1.11 = mesmos recortes LP1–LP11 do IBGE; G1.12–G1.21 são os
// temas que o IBGE excluía (figuras, formação de palavras, redação oficial)
// mais denotação/conotação, discurso, intertextualidade, flexão, correlação
// verbal, conectivos e reescrita — aqui eles têm tópico próprio.
// ---------------------------------------------------------------------------
const PT = {
  compreensao: 'iprev-pt-base-01',
  significacao: 'iprev-pt-base-02',
  pontuacao: 'iprev-pt-base-03',
  estrutura: 'iprev-pt-base-04',
  ortografia: 'iprev-pt-base-05',
  acentuacao: 'iprev-pt-base-06',
  classes: 'iprev-pt-base-07',
  concordancia: 'iprev-pt-base-08',
  regencia: 'iprev-pt-base-09',
  verbos: 'iprev-pt-base-10',
  pronomes: 'iprev-pt-base-11',
  denotacao: 'iprev-pt-denotative',
  discurso: 'iprev-pt-speech',
  intertexto: 'iprev-pt-intertext',
  figuras: 'iprev-pt-figures',
  formacao: 'iprev-pt-word-formation',
  flexao: 'iprev-pt-flexion',
  tempos: 'iprev-pt-tense',
  conectivos: 'iprev-pt-connectives',
  reescrita: 'iprev-pt-correction',
  oficial: 'iprev-pt-official-writing',
} as const;

const PORTUGUES: SubjectRules = {
  excluded: [
    ['funções da linguagem fora do G1', /funca[ao] (da|de) linguagem|funcoes da linguagem|funcao (referencial|metalinguistica|emotiva|conativa|fatica|poetica|apelativa)/],
    ['variação/registro linguístico fora do G1', /variacao linguistica|registro coloquial|linguagem coloquial|variedade (linguistica|regional)|preconceito linguistico/],
    ['escola literária fora do G1', /escola literaria|movimento literario|caracteristica do (romantismo|realismo|naturalismo|modernismo|parnasianismo|simbolismo|arcadismo|barroco)/],
  ],
  rules: [
    // Temas com tópico próprio no G1 antes das regras genéricas que os
    // capturariam pelo termo citado (pronome de tratamento ≠ pronome G1.11;
    // discurso indireto ≠ reescrita; correlação ≠ verbo G1.10).
    [PT.oficial, /redacao oficial|correspondencia oficial|manual de redacao|pronome de tratamento|pronomes de tratamento|vossa (excelencia|senhoria|magnificencia)|documento oficial|registro formal adequado|transforma.{0,30}registro formal|oficio enderecado|vocativo.{0,40}(oficio|juiz|autoridade)|fecho (de|do) (oficio|documento)|impessoalidade.{0,30}redacao/],
    [PT.discurso, /discurso (direto|indireto)|transposicao.{0,30}discurso|transformacao.{0,40}discurso indireto|fala do personagem|indireto livre/],
    [PT.intertexto, /intertextual|dialogo (com|entre) (outro|o) texto|parodia|alusao a (outro|um) texto|retoma.{0,30}(texto|discurso) (anterior|conhecido)/],
    [PT.figuras, /figura de linguagem|figuras de linguagem|linguagem figurada|metafora|metonimia|hiperbole|personificacao|prosopopeia|eufemismo|antitese|catacrese|sinestesia|onomatopeia|silepse|zeugma|pleonasmo vicioso/],
    [PT.denotacao, /denotac|conotac|sentido (figurado|literal|denotativo|conotativo)|uso conotativo|valor conotativo/],
    [PT.formacao, /formacao de palavras|formacao (dos|das|de) (vocabulos|palavras)|processo de formacao|derivacao (prefixal|sufixal|parassintetica|regressiva|impropria)|parassintetic|composicao por (aglutinacao|justaposicao)|elementos (morficos|estruturais) (da|das) palavra|prefixo e sufixo|acrescimo (do|de) sufixo|radical da palavra|hibridismo|valor semantico do (prefixo|sufixo)|significado do (prefixo|sufixo|elemento)|prefixo tenha o mesmo valor|elemento que antecede/],
    // Regência/crase e concordância antes de pronome/verbo/classe citados.
    [PT.regencia, /crase|acento grave|regencia|predicacao|verbo transitivo|transitividade|complemento verbal|exige a preposicao|preposicao exigida|regido pela preposicao|rege a preposicao|verbo (assistir|obedecer|informar|preferir|visar|aspirar|implicar)|exige o mesmo tipo de complemento|tipo de complemento (verbal|que)|presenca ou ausencia da preposicao/],
    [PT.concordancia, /concordancia|concorda com|flexao (do|de) verbo|verbo concorda|sujeito composto|expressao partitiva|permanece no singular|verbo impessoal|indicando tempo decorrido|indice de indeterminacao|particula apassivadora|pronome apassivador/],
    [PT.pontuacao, /pontuacao|uso da virgula|emprego da virgula|emprego das virgulas|entre virgulas|virgula(s)? (pode|deve|esta|separa|isola|marca)|dois-pontos|ponto e virgula|sinais de pontuacao|uso do travessao|emprego das aspas|uso das aspas|isol\w+ corretamente a oracao|usa virgulas|emprego de virgulas/],
    [PT.acentuacao, /acentuacao|acentuada|acentuado|acentuam|acentua-se|oxitona|paroxitona|proparoxitona|acento (agudo|circunflexo|diferencial)|hiato acentuado|ditongo aberto|regra de acentuacao|deve ser acentuada|acentuados pelo mesmo motivo/],
    [PT.ortografia, /ortografia|grafia|grafada|grafado|hifen|separacao de silabas|silabas separadas|palavras partidas|fonema|digrafo|encontro (vocalico|consonantal)|emprego (do|da|de) (x|ch|ss|sc)\b|uso dos porques|uso correto de .?por ?que|emprego de por ?que|mal e mau|mas e mais|onde e aonde|emprego de mal|emprego de mau|valor fonetico|grupo vocalico|estrangeirismo|escritas corretamente|escrita de modo incorreto/],
    [PT.flexao, /flexao (nominal|verbal)|plural (do|da|de|dos) (substantivo|adjetivo|composto)|genero (do|da) (substantivo|palavra)|grau (do|de) (adjetivo|adverbio)|superlativo|comparativo de (superioridade|inferioridade|igualdade)|feminino de|masculino de|forma correta de plural|formacao do plural|plural dos|flexao de numero|genero e numero|grau (aumentativo|diminutivo)|desinencia|pluraliz|forma de plural/],
    // Conectivos: relação semântica nomeada ou conjunção/conectivo em foco.
    // Antes de classes/estrutura para não cair em "conjunção = classe".
    [PT.conectivos, /conectivo|relacao (logica|de sentido|semantica) entre|nocao (adversativa|concessiva|causal|condicional)|ideia de (adversidade|concessao|causa|consequencia|condicao|finalidade|adicao|oposicao)|valor (adversativo|concessivo|causal|condicional|conclusivo|explicativo)|oracao subordinada adverbial (condicional|causal|concessiva|final|consecutiva|temporal)|conjuncao (adversativa|concessiva|causal|condicional|conclusiva|explicativa|aditiva|integrante)|estabelece.{0,30}(contraste|oposicao|concessao|causa|consequencia)|introduz (uma ideia de|concessao|causa|condicao|finalidade|contraste)|articula.{0,30}(frase|segmento|ideia)|oracao concessiva|valor concessivo|emprega corretamente .?(embora|conquanto|a fim de que|porque|portanto).?|expressao .{1,25} introduz|nem\.\.\. nem|(porque|uma vez que|visto que|embora|conquanto).{0,3}introduz|“se” introduz|conjuncao .{1,20}estabelece/],
    [PT.tempos, /correlacao|correlacionad|tempos e modos|tempo verbal|modo verbal|subjuntivo|imperativo|preterito|futuro do|presente do indicativo|mais-que-perfeito|emprego do (pretérito|futuro|presente)/],
    [PT.pronomes, /pronome|colocacao pronominal|proclise|enclise|mesoclise|referente do|retoma\b|retomada de|termo retomado|elemento de referencia|palavra .?que.? introduz|que introduz (uma|o|a) (oracao|relacao)/],
    [PT.verbos, /voz (ativa|passiva)|agente da passiva|forma verbal|formas verbais|conjugacao|gerundio|infinitivo|participio|verbo irregular|locucao verbal|verbo auxiliar|funcao do se|particula se|verbo (em destaque|grifado|sublinhado|destacado)/],
    [PT.reescrita, /reescrita|reescrever|reescrito|nova redacao|redacao (clara e correta|correta|adequada)|frase redigida|redigida (corretamente|de forma clara)|transcrita sem alteracao|transformacao da frase|equivalencia de estruturas|sem alteracao (do|de) sentido|preserva (o sentido|a causa|a condicao|a conclusao)/],
    [PT.classes, /classe gramatical|classe de palavra|substantivo|adjetivo|artigo (definido|indefinido)|numeral|adverbio|preposicao|conjuncao|interjeicao|locucao adverbial|locucao prepositiva|locucao conjuntiva|valor adverbial/],
    [PT.significacao, /sinonimo|antonimo|homonimo|paronimo|significacao|sentido (da|do|de) (palavra|expressao|vocabulo|termo)|significado (da|do|de)|mesmo sentido|sentido expresso|valor semantico|polissemia|ambiguidade|duplo sentido|equivale a|substituid[ao].{0,40}sem alterar|\bsignifica\b|uso correto de .[a-zçãõáéíóúâêôà]+./],
    [PT.estrutura, /coesao|elemento de ligacao|sequencia logica|estrutura do (texto|paragrafo|periodo)|oracao (coordenada|subordinada)|oracoes (coordenadas|subordinadas)|coordenacao|subordinacao|periodo composto|sujeito|predicado|objeto (direto|indireto)|adjunto|aposto|vocativo|complemento nominal|funcao sintatica|elemento coesivo|progressao tematica|operador argumentativo|exerce funcao de/],
    [PT.compreensao, /compreensao (de|do) texto|interpretacao (de|do) texto|infere|inferencia|conclui-se|conclusao (adequada|correta|decorre)|ideia principal|tema do texto|autor (afirma|defende|argumenta|mantem)|de acordo com o texto|segundo o texto|genero textual|finalidade do texto|posicao do autor|entende-se|depreende-se|estrategias argumentativas/],
  ],
  sourceTopic: (question) => {
    const chapter = /^PDF-SERIE-(C\d+)/.exec(question.id)?.[1];
    if (chapter && chapter in PT_CHAPTER_TOPIC) {
      const topicId = PT_CHAPTER_TOPIC[chapter];
      return { topicId, detail: `capítulo ${chapter} da série de apostilas` };
    }
    const page = /^PDF-APOST-P(\d+)/.exec(question.id)?.[1];
    if (page && Number(page) in PT_APOSTILA_PAGE_TOPIC) {
      const topicId = PT_APOSTILA_PAGE_TOPIC[Number(page)];
      return { topicId, detail: `página ${page} da apostila PRF` };
    }
    return undefined;
  },
  legacyTopic: { 'pt-1': PT.compreensao },
};

/** Capítulos da série de apostilas (PDF-SERIE-Cxx). null = fora do G1. */
const PT_CHAPTER_TOPIC: Record<string, string | null> = {
  C01: PT.ortografia, // fonética/sílaba
  C02: PT.acentuacao,
  C03: PT.ortografia,
  C04: PT.significacao, // homônimos/parônimos
  C06: PT.formacao,
  C07: PT.classes, // substantivo (plural/gênero caem em flexão pela palavra-chave)
  C08: PT.classes, // adjetivo
  C09: PT.classes, // artigo
  C10: PT.classes, // numeral
  C11: PT.pronomes,
  C12: PT.verbos, // verbo (tempo/modo/correlação caem em G1.18)
  C13: PT.classes, // advérbio
  C14: PT.classes, // preposição
  C15: PT.conectivos, // conjunção/relações semânticas
  C16: PT.classes, // interjeição
  C19: PT.estrutura, // sujeito/predicado
  C20: PT.regencia, // complementos/regência
  C21: PT.estrutura, // adjunto/aposto
  C22: PT.estrutura, // coordenação
  C23: PT.estrutura, // coordenação
  C24: PT.estrutura, // subordinação
  C26: PT.estrutura, // período composto
  C27: PT.pontuacao,
  C28: PT.concordancia,
  C29: PT.regencia,
  C30: PT.regencia, // crase
  C31: PT.classes, // que/se
  C32: PT.figuras,
  C33: null, // funções da linguagem: fora do G1
  C34: PT.estrutura, // coesão (discurso/compreensão caem pela palavra-chave)
  C35: PT.estrutura, // coesão/referenciação
  C36: PT.reescrita, // redação/correção
  C37: PT.reescrita,
};

/** Páginas temáticas da apostila PRF (PDF-APOST-Pxxx). */
const PT_APOSTILA_PAGE_TOPIC: Record<number, string | null> = {
  4: PT.compreensao,
  12: PT.ortografia,
  21: PT.acentuacao,
  28: PT.ortografia,
  32: PT.significacao,
  34: PT.ortografia,
  36: PT.ortografia, // porquês
  41: PT.formacao, // morfologia/formação de palavras
  72: PT.concordancia,
  86: PT.pronomes,
  92: PT.pronomes, // colocação pronominal
  111: PT.verbos,
  121: PT.regencia, // predicação
  128: PT.regencia,
  166: PT.concordancia,
  172: PT.regencia, // crase
  183: PT.estrutura, // orações
  186: PT.pontuacao,
};

// ---------------------------------------------------------------------------
// G2 — Matemática e Raciocínio Lógico (14 tópicos)
// O banco genérico de RLM é o livro Cespe de lógica: proposições, conjuntos,
// combinatória e probabilidade — quase tudo fora do recorte FCC do G2
// (naturais/inteiros/racionais, razão, regra de três, porcentagem, tabelas,
// gráficos, dedução, conceitos, média ponderada, dispersão). Excluir é a
// resposta certa para a maior parte; mapear só o que tem sinal do G2.
// ---------------------------------------------------------------------------
const RLM = {
  naturais: 'iprev-rlm-base-01',
  problemas: 'iprev-rlm-base-02',
  inteiros: 'iprev-rlm-base-03',
  racionais: 'iprev-rlm-base-04',
  razao: 'iprev-rlm-base-05',
  regra3: 'iprev-rlm-base-06',
  porcentagem: 'iprev-rlm-base-07',
  tabelas: 'iprev-rlm-base-12',
  graficos: 'iprev-rlm-base-13',
  logica: 'iprev-rlm-logic',
  conceitos: 'iprev-rlm-concepts',
  mediaPonderada: 'iprev-rlm-weighted-average',
  dispersao: 'iprev-rlm-dispersion',
  histogramas: 'iprev-rlm-graphs',
} as const;

const RLM_RULES: SubjectRules = {
  excluded: [
    ['probabilidade fora do G2', /probabilidade|ao acaso|escolhid\w+ aleatoriamente|sortead\w+ ao acaso|chance de|sortead|sorteio/],
    ['análise combinatória fora do G2', /analise combinatoria|permutac|combinac(ao|oes) de|arranjo simples|fatorial|anagrama|quantas maneiras|de quantas (maneiras|formas)|maneiras distintas de|equipes distintas|senhas? (de|com) \d|codigos? (de|com) \d|palavras diferentes, de \w+ letras/],
    ['conjuntos fora do G2', /operacoes com conjuntos|diagrama de venn|conjunto (a|b|universo|s\d)|a ∪ b|a ∩ b|intersecao (de|entre) conjuntos|uniao de conjuntos|pertence ao conjunto|subconjunto|∩|∪|⊂|⊃/],
    ['lógica proposicional formal fora do G2', /valor logico|equivalen(cia|te) logica|logicamente equivalente|negacao (da|de|do) proposic|tabela[- ]verdade|conectivo logico|tautologia|contingencia|proposic(ao|oes) (composta|simples|compostas|simples)|e uma proposicao|nao e (uma )?proposicao|simboliz|contrapositiva|conjunto dos numeros (racionais|irracionais|reais)|∀|∃|→|↔|∧|∨|¬/],
    // PA/PG formal não consta do Anexo V; "raciocínio sequencial" (padrão
    // reconhecível em poucos termos) consta e cai no G2.10 pela regra abaixo.
    ['progressões formais fora do G2', /progressao (aritmetica|geometrica)|termo geral da (pa|pg|progressao)|soma dos termos da (pa|pg|progressao)/],
    ['geometria fora do G2', /area (do|da|de) (triangulo|quadrado|retangulo|circulo)|perimetro|volume (do|da)|hipotenusa|circunferencia de raio/],
    ['equações e sistemas fora do G2', /equacao (do|de) (1|primeiro) grau|equacao do 2|equacao quadratica|sistema de equacoes|incognita|funcao (afim|quadratica|exponencial|logaritmica)|logaritmo|trigonometria|seno de|tangente de/],
    ['escalas e medidas fora do G2', /escala (de|do mapa|cartografica)|distancia real entre|unidades de medida de (area|volume)|conversao de unidades/],
    ['juros fora do G2 (Anexo V não lista juros simples nem compostos)', /juros (simples|compostos)|sistema de amortizacao|tabela price|\bsac\b|valor presente liquido|\bvpl\b|taxa interna de retorno|desconto racional composto/],
  ],
  rules: [
    [RLM.dispersao, /variancia|desvio (padrao|medio)/],
    [RLM.mediaPonderada, /media (aritmetica )?ponderada|ponderada|pesos? (de|iguais a|diferentes)/],
    [RLM.histogramas, /histograma|grafico de setores|infografico|grafico de pizza/],
    [RLM.graficos, /grafico (de barras|de linhas)|interpretacao de grafico|leitura do grafico|dados (do|apresentados no) grafico/],
    [RLM.tabelas, /dados (da|apresentados na) tabela|tabela (abaixo|a seguir).{0,60}(dados|valores|quantidade|percentual)|quadro (informativo|abaixo).{0,40}(dados|valores)|leitura (da|de) tabela/],
    [RLM.porcentagem, /porcent|percentual|%|aumentos? sucessivos|acrescimo de \d|desconto de \d|reajuste de \d/],
    [RLM.regra3, /regra de tres|grandezas (direta|inversa)mente proporcionais|inversamente proporcionais|diretamente proporcionais/],
    [RLM.razao, /razao entre|proporcao|divisao proporcional|partes proporcionais|densidade demografica/],
    [RLM.racionais, /fracao|fracoes|numero decimal|parte do todo|terca parte|quarta parte/],
    [RLM.inteiros, /numeros inteiros|saldo negativo|abaixo de zero|temperatura (de|negativa)|numeros negativos/],
    [RLM.naturais, /multiplos|divisores|numero primo|numeros primos|\bmdc\b|\bmmc\b|divisibilidade|resto da divisao|numeros naturais|potencia(cao|s)?\b|expoente|expressao numerica|elevado a/],
    [RLM.problemas, /dividid\w+ igualmente|repartid\w+ (igualmente|entre)|quantos (grupos|pacotes|caixas) (de|com)|sobraram|restaram/],
    // G2.11: classificação por conceitos/quantificadores e falácias.
    [RLM.conceitos, /falacia|formacao de conceitos|caracteristica essencial|classificac\w+ (de|dos) elementos|discriminacao de elementos|\b(nenhum|todo|todos|algum|alguns|existem)\b.{0,80}\b(premissa|conclusao|raciocinio|deduz|infere)\b|\b(premissa|premissas)\b.{0,80}\b(nenhum|todo|todos|algum|existem)\b/],
    // G2.10: dedução de informações e avaliação de condições (FCC), sem a
    // formalização proposicional excluída acima.
    [RLM.logica, /premissa|conclusao|deducao|deduz|inferir|infere|argumentacao|raciocinio (valido|logico|sequencial|verbal)|diz a verdade|sempre mente|mentiroso|a esquerda de|a direita de|vizinh|quem (e|foi|esta|ocupa)|ordem (de chegada|das pessoas|dos lugares)|posicao (de|do|da) \w+ na fila|condicoes a seguir|avaliacao de condicoes|declaracao de \w+ nao pode ser verdadeira|sequencia (numerica|de numeros|de letras|logica)|proximo termo|orientacao (espacial|temporal)|pontos cardeais|daqui a \d+ dias|dias da semana/],
  ],
  sourceTopic: (question) => {
    const chapter = /^PDF-RLM-(C\d+)/.exec(question.id)?.[1];
    if (!chapter) return undefined;
    switch (chapter) {
      case 'C01':
        return { topicId: null, detail: 'capítulo C01 do livro de RLM: proposições/equivalências, fora do G2' };
      case 'C02':
        return { topicId: RLM.logica, detail: 'capítulo C02 do livro de RLM: dedução a partir de condições' };
      case 'C03':
        return { topicId: RLM.logica, detail: 'capítulo C03 do livro de RLM: argumentação/dedução' };
      case 'C04':
        return { topicId: null, detail: 'capítulo C04 do livro de RLM: conjuntos, fora do G2' };
      case 'C05':
        return { topicId: null, detail: 'capítulo C05 do livro de RLM: análise combinatória, fora do G2' };
      case 'C06':
        return { topicId: null, detail: 'capítulo C06 do livro de RLM: probabilidade, fora do G2' };
      case 'C07':
        return { topicId: null, detail: 'capítulo C07 do livro de RLM: revisão mista sem sinal de tópico do G2' };
      default:
        return undefined;
    }
  },
  sourceBeforeKeywords: (question) => /^PDF-RLM-C0[1456]/.test(question.id),
};

// ---------------------------------------------------------------------------
// G3 — Geografia e História do Maranhão (17 tópicos; base G3.1–G3.4 se
// sobrepõe aos específicos G3.5–G3.17: preferir o específico quando a
// palavra-chave é dele — Balaiada, Independência, colonização, natureza...)
// ---------------------------------------------------------------------------
const MARANHAO: SubjectRules = {
  excluded: [
    ['tema de outro estado/região fora do G3', /historia do (piaui|para|ceara|tocantins)|geografia do (piaui|para|ceara|tocantins)/],
  ],
  rules: [
    ['iprev-ma-balaiada', /balaiada|manuel (francisco dos anjos|balaio)|raimundo gomes|cosme bento|preto cosme/],
    ['iprev-ma-base-ma-1', /beckman|bequimao|companhia de comercio do (estado do )?maranhao|invasao holandesa|grao-para/],
    ['iprev-ma-colonial', /franca equinocial|fundacao de sao luis|colonizacao|sociedade colonial|daniel de la touche|la ravardi|guaxenduba|povos originarios/],
    ['iprev-ma-independence', /adesao (do maranhao )?a independencia|independencia.{0,40}1823|28 de julho de 1823|lorde (thomas )?cochrane|formacao da provincia/],
    ['iprev-ma-slavery', /escravid|escraviz|ciclo do algodao|trabalho (indigena|africano) escravizado/],
    ['iprev-ma-culture', /bumba meu boi|tambor de crioula|tambor de mina|cultura maranhense|patrimonio (material|imaterial|cultural)|literatura maranhense|reggae maranhense/],
    ['iprev-ma-peoples', /quilombol|povos indigenas|populacoes tradicionais|comunidades tradicionais/],
    ['iprev-ma-environment', /meio ambiente|desenvolvimento sustentavel|biodiversidade|conservacao ambiental|impacto ambiental|uso sustentavel/],
    ['iprev-ma-infrastructure', /itaqui|ferrovia|estrada de ferro|porto (de|do)|logistica|infraestrutura|ponta da madeira|alcantara.{0,30}(lancamento|base)/],
    ['iprev-ma-economy', /matopiba|agronegocio|agricultura|pecuaria|extrativismo|mineracao|atividade economica|economia (do|maranhense)|polo (industrial|de imperatriz)|turismo/],
    ['iprev-ma-population', /populacao|migrac|urbanizacao|dinamica demografica|rede urbana|crescimento populacional/],
    ['iprev-ma-nature', /bacia|itapecuru|mearim|parnaiba|bioma|cocais|babacu|carnauba|clima|relevo|hidrografia|ecossistema|lencois maranhenses|chapada das mesas|solos|recursos naturais|zona de transicao/],
    ['iprev-ma-territory', /limites (do|com)|divisao (administrativa|politico-administrativa)|municipios (do|maranhenses)|localizacao do maranhao|regionalizacao|formacao territorial|ocupacao do espaco maranhense/],
    ['iprev-ma-republic', /vitorinismo|era vargas|primeira republica|redemocratizacao|seculo xx|industrializacao|grandes projetos|atenas brasileira/],
  ],
};

// ---------------------------------------------------------------------------
// G4 — Noções de Informática (16 tópicos)
// ---------------------------------------------------------------------------
const TECNOLOGIA: SubjectRules = {
  excluded: [
    ['banco de dados/SQL fora do G4', /\bsql\b|banco de dados|group by|normalizacao (de dados|1fn|2fn|3fn)|modelagem de dados/],
    ['programação/algoritmos fora do G4', /algoritmo|linguagem de programacao|estrutura de dados|compilador/],
    ['redes avançadas fora do G4', /modelo osi|protocolo tcp|enderecamento ip|sub-rede|roteamento/],
  ],
  rules: [
    ['iprev-tech-security', /lgpd|lei geral de protecao de dados|phishing|ransomware|malware|autenticacao (multifator|de dois fatores)|\bmfa\b|senha|incidente de seguranca|protecao de dados|https|certificado digital|confidencialidade|engenharia social/],
    ['iprev-tech-ai', /inteligencia artificial generativa|\bia generativa\b|copilot|gemini|chatgpt/],
    ['iprev-tech-digital-government', /governo digital|transformacao digital|processo (administrativo )?eletronico|documento eletronico|assinatura (eletronica|digital)|interoperabilidade|\bsei\b/],
    ['iprev-tech-meetings', /microsoft teams|google meet|\bzoom\b|reuniao (online|virtual)|compartilhamento de tela/],
    ['iprev-tech-email', /gmail|outlook|correio eletronico|e-mail|mensagem eletronica/],
    ['iprev-tech-workspace', /google workspace|google docs|google planilhas|documentos colaborativos/],
    ['iprev-tech-office', /microsoft office|microsoft word|microsoft excel|microsoft powerpoint|\bword\b|\bexcel\b|powerpoint|planilha eletronica|editor de textos/],
    ['iprev-tech-browsers', /navegador|google chrome|mozilla firefox|microsoft edge|historico de navegacao|abas do navegador/],
    ['iprev-tech-search', /busca avancada|operadores de busca|pesquisa na internet|refinar (a )?busca|motor de busca/],
    ['iprev-tech-cloud', /nuvem|armazenamento em rede|compartilhamento de arquivos|permissao de acesso|google drive|onedrive|dropbox/],
    ['iprev-tech-utilities', /compactador|antivirus|backup|software utilitario|ferramenta de manutencao/],
    ['iprev-tech-files', /arquivos e pastas|gerenciamento de arquivos|organizar arquivos|renomear arquivo|excluir arquivo|lixeira/],
    ['iprev-tech-devices', /dispositivo de (entrada|saida|armazenamento)|teclado|mouse|monitor|impressora|\bhd\b|\bssd\b|pendrive|midia removivel/],
    ['iprev-tech-windows', /sistema operacional|windows|area de trabalho do windows|menu iniciar|painel de controle/],
    ['iprev-tech-network', /internet|intranet|rede (local|interna|de computadores)|conexao de rede/],
    ['iprev-tech-hardware', /hardware|software|componente(s)? (do computador|de hardware)|processador|memoria ram|placa-mae/],
  ],
};

// ---------------------------------------------------------------------------
// E1/E2 — Direito Constitucional e Administrativo (6 tópicos)
// ---------------------------------------------------------------------------
const DIREITO: SubjectRules = {
  excluded: [
    ['Lei 8.112 federal fora do edital (servidor MA é Lei 6.107/94)', /8\.112|lei n.? 8\.112/],
    ['processo civil (CPC) fora do E1/E2', /\bcpc\b|codigo de processo civil|prazos recursais|recurso de apelacao|agravo de instrumento/],
    ['fontes do Direito Administrativo fora do recorte E1/E2', /fontes do direito administrativo/],
    ['outro ramo do direito fora do E1/E2', /direito (penal|tributario|do trabalho|empresarial)|codigo penal|codigo civil|consolidacao das leis do trabalho|\bclt\b/],
  ],
  rules: [
    ['iprev-dir-improbity', /improbidade|8\.429|14\.230|6\.107|estatuto dos servidores (publicos civis )?(do ma|do maranhao)|regime juridico dos funcionarios/],
    ['iprev-dir-bidding', /licitac|14\.133|pregao|concorrencia|dialogo competitivo|dispensa de licitacao|inexigibilidade|contrato administrativo/],
    ['iprev-dir-process', /responsabilidade civil do estado|responsabilidade objetiva|direito de regresso|processo administrativo|9\.784|controle (interno|externo) da administracao|tribunal de contas|acumulacao de cargos|servidor(es)? publico|estabilidade|estagio probatorio|sumula vinculante (13|37|43)|nepotismo/],
    ['iprev-dir-administrative', /principio(s)? da (legalidade|impessoalidade|moralidade|publicidade|eficiencia)|ato administrativo|poder (de policia|hierarquico|disciplinar|regulamentar|vinculado|discricionario)|autoexecutoriedade|presuncao de legitimidade|anulacao|revogacao|administracao (direta|indireta)|autarquia|orgao publico|entidade(s)? (publica|administrativa)/],
    ['iprev-dir-state', /organizacao do estado|organizacao dos poderes|poder(es)? (legislativo|executivo|judiciario)|entes federativos|uniao, estados|separacao dos poderes|administracao publica e servidores/],
    ['iprev-dir-constitution', /constituicao|principios fundamentais|direitos (e garantias )?fundamentais|direitos sociais|nacionalidade|direitos politicos|habeas (corpus|data)|mandado de (seguranca|injuncao)|acao popular|remedio constitucional|inviolabilidade do domicilio|sumula vinculante (11|21)|algemas|art\.? 5/],
  ],
};

// ---------------------------------------------------------------------------
// E3 — Direito Previdenciário (3 tópicos)
// ---------------------------------------------------------------------------
const PREVIDENCIARIO: SubjectRules = {
  excluded: [
    ['direito do trabalho/CLT fora do E3', /direito do trabalho|\bclt\b|verbas rescisorias|fgts/],
  ],
  rules: [
    ['iprev-prev-ma', /militares estaduais|protecao social dos militares|legislacao previdenciaria estadual|servidores (publicos )?(do estado )?do maranhao|sistema previdenciario (estadual|do maranhao)|rpps (do maranhao|estadual)|dependentes.{0,40}(iprev|fepa|maranhao)/],
    ['iprev-prev-financing', /equilibrio (financeiro|atuarial)|financiamento|custeio|fonte de custeio|contrapartida|anterioridade nonagesimal|noventena|avaliacao atuarial|deficit atuarial|contribuicao extraordinaria|precedencia da fonte/],
    ['iprev-prev-regimes', /seguridade social|\brgps\b|\brpps\b|regime (geral|proprio) de previdencia|previdencia (social|complementar)|dependentes|carencia|filiacao|8\.213|art\.? 40|art\.? 194|aposentadoria|pensao por morte|segurado/],
  ],
};

// ---------------------------------------------------------------------------
// E4/E5 — Administração Orçamentária/Financeira e Contabilidade (6 tópicos)
// Licitação aqui é o recorte E4.3 ("noções de licitações, contratos e
// fiscalização de despesas"); a disciplina direito tem o tópico E2.4 próprio.
// ---------------------------------------------------------------------------
const ORCAMENTARIA: SubjectRules = {
  excluded: [
    ['LC 179/Banco Central fora do E4/E5 (outro cargo)', /179\/2021|banco central|autonomia do bcb/],
    ['auditoria/controle externo avançado fora do E4/E5', /auditoria (governamental|interna|externa)|normas de auditoria/],
  ],
  rules: [
    ['iprev-afo-planning', /\bppa\b|plano plurianual|\bldo\b|lei de diretrizes orcamentarias|\bloa\b|lei orcamentaria anual|planejamento (e orcamento|orcamentario)|principio da (exclusividade|anualidade)|exercicio financeiro|metas e prioridades/],
    ['iprev-afo-execution', /empenho|liquidacao|pagamento da despesa|restos a pagar|credito(s)? adicional|credito (suplementar|especial|extraordinario)|suprimento de fundos|execucao (orcamentaria|financeira)|estagio(s)? da despesa|receita (publica|orcamentaria)|despesa (publica|orcamentaria)/],
    ['iprev-afo-controls', /responsabilidade fiscal|\blrf\b|101\/2000|4\.320|receita corrente liquida|\brcl\b|limite(s)? de despesa com pessoal|\brreo\b|\brgf\b|licitac|14\.133|fiscalizacao de despesas|renuncia de receita/],
    ['iprev-fin-financial', /administracao financeira|planejamento financeiro|controle financeiro|fluxo de caixa|liquidez|disponibilidade financeira|orcamento e fluxo/],
    ['iprev-fin-statements', /custo(s)? (de|da|do|e despesas)|receitas, despesas|resultado do (periodo|exercicio)|superavit|deficit (do periodo|financeiro)|demonstracao do resultado/],
    ['iprev-fin-assets', /patrimonio|balanco patrimonial|ativo|passivo|demonstrativo(s)? financeiro|contabilidade|variacoes patrimoniais|fluxos de caixa/],
  ],
};

// ---------------------------------------------------------------------------
// E6 — Gestão de Pessoas (4 tópicos)
// ---------------------------------------------------------------------------
const GESTAO_PESSOAS: SubjectRules = {
  excluded: [
    ['teorias clássicas da administração fora do E6', /fayol|taylor|teoria classica da administracao|administracao cientifica|burocracia de weber|teoria das relacoes humanas/],
  ],
  rules: [
    ['iprev-gp-ethics', /etica|confidencialidade|sigilo|conflito de interesse|canal de (denuncia|apuracao|orientacao)|conduta etica|favorecimento/],
    ['iprev-gp-work', /cargo(s)?, salarios|jornada de trabalho|carga horaria|ferias|licenca(s)?|frequencia|assedio|seguranca no trabalho|saude (e seguranca )?no trabalho|qualidade de vida no trabalho|\bqvt\b|remuneracao|beneficios/],
    ['iprev-gp-motivation', /motivacao|herzberg|maslow|dois fatores|trabalho em equipe|comunicacao interpessoal|feedback|lideranca|engajamento|reconhecimento/],
    ['iprev-gp-selection', /recrutamento|selecao|treinamento|capacitacao|desenvolvimento (profissional|de pessoas|de competencias)|avaliacao de desempenho|efeito halo|gestao por competencias|\bcha\b|gestao de pessoas|conceitos e principios da gestao/],
  ],
};

const SUBJECT_RULES: Record<string, SubjectRules> = {
  portugues: PORTUGUES,
  rlm: RLM_RULES,
  historia_geo_ma: MARANHAO,
  tecnologia: TECNOLOGIA,
  direito: DIREITO,
  previdenciario: PREVIDENCIARIO,
  orcamentaria_financeira: ORCAMENTARIA,
  gestao_pessoas: GESTAO_PESSOAS,
};

export type IprevMappingVia =
  | 'topico-iprev'
  | 'excluida-tema-fora-do-edital'
  | 'palavra-chave-enunciado'
  | 'capitulo-ou-pagina-da-fonte'
  | 'palavra-chave-explicacao'
  | 'topico-antigo'
  | 'sem-sinal-suficiente'
  | 'disciplina-fora-do-edital';

export interface IprevQuestionMapping {
  /** topicId iprev-* de destino, ou null se ficar fora do filtro por tópico. */
  topicId: string | null;
  via: IprevMappingVia;
  /** Motivo legível (exclusão, capítulo da fonte etc.), para auditoria. */
  detail: string;
}

/**
 * Resolve o tópico do edital IPREV-MA de uma questão do banco.
 * Retorna null para disciplinas fora do edital, temas excluídos
 * explicitamente e questões genéricas sem sinal confiável.
 */
export function mapIprevQuestion(question: Question): IprevQuestionMapping {
  if (isIprevTopicId(question.topicId)) {
    return { topicId: question.topicId, via: 'topico-iprev', detail: 'questão já direcionada ao tópico do edital' };
  }
  const subject = SUBJECT_RULES[question.subjectId];
  if (!subject) {
    return { topicId: null, via: 'disciplina-fora-do-edital', detail: `disciplina ${question.subjectId} fora do edital IPREV` };
  }

  // topicTitle curto e específico (ex.: "Crase e Regência Verbal",
  // "Lei 6.107/94 (MA) — Prazo da Posse") é sinal; o título genérico do
  // syllabus antigo (pt-*/rlm-*) contaminaria a classificação.
  const titleLimit = question.subjectId === 'portugues' || question.subjectId === 'rlm' ? 45 : 70;
  const specificTitle = question.topicTitle.length < titleLimit ? question.topicTitle : '';
  const statement = normalize(`${question.statement} ${specificTitle}`);

  for (const [detail, pattern] of subject.excluded) {
    if (pattern.test(statement)) {
      return { topicId: null, via: 'excluida-tema-fora-do-edital', detail };
    }
  }
  if (subject.sourceBeforeKeywords?.(question)) {
    const fromSource = subject.sourceTopic?.(question);
    if (fromSource) {
      return {
        topicId: fromSource.topicId,
        via: fromSource.topicId ? 'capitulo-ou-pagina-da-fonte' : 'excluida-tema-fora-do-edital',
        detail: fromSource.detail,
      };
    }
  }
  for (const [topicId, pattern] of subject.rules) {
    if (pattern.test(statement)) {
      return { topicId, via: 'palavra-chave-enunciado', detail: 'palavra-chave no enunciado/título específico' };
    }
  }

  const fromSource = subject.sourceTopic?.(question);
  if (fromSource) {
    return {
      topicId: fromSource.topicId,
      via: fromSource.topicId ? 'capitulo-ou-pagina-da-fonte' : 'excluida-tema-fora-do-edital',
      detail: fromSource.detail,
    };
  }

  const explanation = normalize(question.explanation);
  for (const [topicId, pattern] of subject.rules) {
    if (pattern.test(explanation)) {
      return { topicId, via: 'palavra-chave-explicacao', detail: 'palavra-chave na explicação comentada' };
    }
  }

  const legacy = subject.legacyTopic?.[question.topicId];
  if (legacy) {
    return { topicId: legacy, via: 'topico-antigo', detail: `topicId antigo ${question.topicId}` };
  }
  return { topicId: null, via: 'sem-sinal-suficiente', detail: 'sem palavra-chave nem capítulo temático confiável' };
}

export function resolveIprevTopicId(question: Question): string | null {
  return mapIprevQuestion(question).topicId;
}
