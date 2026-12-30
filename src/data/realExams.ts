import { Question } from '../types';
import { IMPORTED_PDF_QUESTIONS } from './importedPdfExams';
import { ENEM_ITA_OAB_QUESTIONS } from './enemItaOabQuestions';

export interface PastExamPaper {
  id: string;
  contestIds: string[];
  title: string;
  banca: string;
  orgao: string;
  ano: number;
  cargo: string;
  escolaridade: string;
  provaUrl: string;
  gabaritoUrl?: string;
}

export const PAST_EXAM_PAPERS: PastExamPaper[] = [
  {
    id: 'paper-ibge-apm-2026',
    contestIds: ['ibge-apm-2026'],
    title: 'IBGE — Agente de Pesquisas e Mapeamento (APM) • Edital 04/2025–2026',
    banca: 'FGV',
    orgao: 'IBGE',
    ano: 2026,
    cargo: 'Agente de Pesquisas e Mapeamento (APM)',
    escolaridade: 'Nível Médio',
    provaUrl: 'https://conhecimento.fgv.br/concursos/pssibge25',
  },
  {
    id: 'paper-ibge-apm-ibfc',
    contestIds: ['ibge-apm-2026'],
    title: 'IBGE — Agente de Pesquisas e Mapeamento (PSS IBFC)',
    banca: 'IBFC',
    orgao: 'IBGE',
    ano: 2023,
    cargo: 'Agente de Pesquisas e Mapeamento',
    escolaridade: 'Nível Médio',
    provaUrl: 'https://concursos.ibfc.org.br/informacoes/426/',
  },
  {
    id: 'paper-iprev-ma-segep',
    contestIds: ['iprev-ma-2026'],
    title: 'SEGEP-MA / Maranhão — Provas Anteriores FCC (Lei 6.107/94 & Geral)',
    banca: 'FCC',
    orgao: 'Estado do Maranhão',
    ano: 2016,
    cargo: 'Técnico / Analista Estadual (MA)',
    escolaridade: 'Nível Médio / Superior',
    provaUrl: 'https://www.pciconcursos.com.br/provas/fcc',
  },
  {
    id: 'paper-tj-ma-2019',
    contestIds: ['tj-ma-tecnico', 'mp-ma-tecnico'],
    title: 'TJ-MA — Técnico Judiciário & Oficial de Justiça (FCC 2019 / Consulplan 2024)',
    banca: 'FCC / Consulplan',
    orgao: 'Tribunal de Justiça do Maranhão',
    ano: 2024,
    cargo: 'Técnico Judiciário / Analista',
    escolaridade: 'Nível Médio / Direito',
    provaUrl: 'https://www.pciconcursos.com.br/provas/tj-ma',
  },
  {
    id: 'paper-inss-2022',
    contestIds: ['inss-tecnico', 'iprev-ma-2026'],
    title: 'INSS — Técnico do Seguro Social (Cebraspe 2022)',
    banca: 'Cebraspe',
    orgao: 'INSS',
    ano: 2022,
    cargo: 'Técnico do Seguro Social',
    escolaridade: 'Nível Médio',
    provaUrl: 'https://www.pciconcursos.com.br/provas/download/tecnico-do-seguro-social-inss-cebraspe-2022',
  },
  {
    id: 'paper-bb-2023',
    contestIds: ['bb-escriturario'],
    title: 'Banco do Brasil — Escriturário / Agente Comercial (Cesgranrio 2023)',
    banca: 'Cesgranrio',
    orgao: 'Banco do Brasil',
    ano: 2023,
    cargo: 'Escriturário',
    escolaridade: 'Nível Médio',
    provaUrl: 'https://www.pciconcursos.com.br/provas/banco-do-brasil',
  },
  {
    id: 'paper-bcb-2024',
    contestIds: ['bcb-2026'],
    title: 'Banco Central do Brasil (BCB) — Provas Anteriores Cebraspe/FGV',
    banca: 'FGV / Cebraspe',
    orgao: 'Banco Central do Brasil',
    ano: 2024,
    cargo: 'Analista / Técnico BCB',
    escolaridade: 'Médio / Superior',
    provaUrl: 'https://www.pciconcursos.com.br/provas/banco-central',
  },
  {
    id: 'paper-enem-inep',
    contestIds: ['enem-2026'],
    title: 'ENEM — Cadernos Oficiais & Gabaritos INEP (2009–2024)',
    banca: 'INEP / MEC',
    orgao: 'INEP',
    ano: 2024,
    cargo: '1º e 2º Dias + Redação',
    escolaridade: 'Ensino Médio',
    provaUrl: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem/provas-e-gabaritos',
  },
  {
    id: 'paper-ita-vest',
    contestIds: ['ita-2027'],
    title: 'ITA — Provas Anteriores (1989–2025) & Coletânea Física (no Drive)',
    banca: 'ITA / DCTA',
    orgao: 'ITA',
    ano: 2025,
    cargo: '1ª e 2ª Fases',
    escolaridade: 'Ensino Médio (Exatas)',
    provaUrl: 'https://drive.google.com/drive/folders/12vWVJK-t8NUbaJEdLQFIg2134RN9wNKZ',
  },
  {
    id: 'paper-oab-fgv',
    contestIds: ['oab-exame-ordem'],
    title: 'OAB — Exames de Ordem Unificados (1ª e 2ª Fases FGV)',
    banca: 'FGV / OAB',
    orgao: 'CFOAB',
    ano: 2025,
    cargo: 'Advogado (1ª Fase e Peça)',
    escolaridade: 'Direito',
    provaUrl: 'https://oab.fgv.br/',
  },
  {
    id: 'paper-paes-uema',
    contestIds: ['enem-2026', 'iprev-ma-2026'],
    title: 'PAES UEMA — Provas Anteriores (2009–2023 • Pasta no seu Drive)',
    banca: 'UEMA',
    orgao: 'Universidade Estadual do Maranhão',
    ano: 2023,
    cargo: 'Vestibular Estadual MA',
    escolaridade: 'Ensino Médio',
    provaUrl: 'https://drive.google.com/drive/folders/10m0TiHC2Xi7ELByG0kcYQxF-9hXKYi0H',
  },
];

/**
 * Banco de Questões de Provas Reais Anteriores (FGV, FCC, Cebraspe, Cesgranrio, IBFC)
 * com gabarito oficial e comentário didático completo.
 */
export const REAL_EXAM_QUESTIONS: Question[] = [
  // ================= IBGE (FGV / IBFC) =================
  {
    id: 'REAL-IBGE-01',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-3',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'FGV (IBGE 2022)',
    topicTitle: 'Sigilo Estatístico (Lei nº 5.534/68)',
    statement:
      '(FGV • IBGE) Nos termos da Lei nº 5.534/1968, as informações prestadas por pessoas naturais ou jurídicas ao IBGE para fins de levantamentos estatísticos:',
    options: [
      'São facultativas e podem ser compartilhadas livremente com a Receita Federal para fins de fiscalização tributária.',
      'Têm caráter obrigatório e sigiloso, não podendo servir de prova em processo administrativo, fiscal ou judicial, salvo no caso de infração prevista na própria lei.',
      'São públicas após 30 dias da coleta, permitindo a identificação nominal dos informantes no portal do IBGE.',
      'Podem ser vendidas a instituições financeiras para análise de risco de crédito mediante autorização do Posto de Coleta.',
      'Dependem de ordem judicial prévia para serem coletadas em domicílios particulares urbanos.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 1º e parágrafo único da Lei nº 5.534/1968: toda pessoa natural ou jurídica é obrigada a prestar as informações solicitadas pelo IBGE, as quais terão sigilo absoluto, destinam-se exclusivamente a fins estatísticos e não podem ser objeto de certidão nem servir de prova em processo administrativo, fiscal ou judicial (exceto nas infrações da própria lei).',
    lawRef: 'Lei nº 5.534/1968, art. 1º',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2022, cargo: 'Recenseador / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'REAL-IBGE-02',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-3',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FGV (IBGE 2022/2026)',
    topicTitle: 'Código de Ética do Servidor Público do IBGE',
    statement:
      '(FGV • IBGE) De acordo com o Código de Ética Profissional do Servidor Público do IBGE, a dignidade, o decoro, o zelo, a eficácia e a consciência dos princípios morais são primados maiores que devem nortear o servidor:',
    options: [
      'Apenas durante o horário de expediente no Posto de Coleta, sendo irrelevante sua conduta fora do órgão.',
      'Seja no exercício do cargo ou função, ou fora dele, já que refletirá o exercício da vocação do próprio poder estatal.',
      'Somente quando estiver em contato presencial com o informante, não se aplicando ao trabalho interno administrativo.',
      'Exclusivamente para servidores efetivos regidos pela Lei nº 8.112/90, não alcançando contratados temporários (APM/Recenseador).',
      'Apenas mediante termo de adesão facultativo assinado junto à Comissão de Ética.',
    ],
    correctIndex: 1,
    explanation:
      'Seção I, inciso I do Código de Ética do IBGE: tais primados maiores devem nortear o servidor público no IBGE "seja no exercício do cargo ou função, ou fora dele, já que refletirá o exercício da vocação do próprio poder estatal". Aplica-se também aos temporários da Lei nº 8.745/93.',
    lawRef: 'Código de Ética do IBGE, Seção I, inc. I',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2022, cargo: 'Agente de Pesquisas e Mapeamento', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'REAL-IBGE-03',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-1',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'FGV (IBGE 2019/2026)',
    topicTitle: 'Setor Censitário e Posto de Coleta',
    statement:
      '(FGV • IBGE) Na organização operacional das pesquisas e censos do IBGE, a menor unidade territorial formada por área contínua, integralmente contida em área urbana ou rural, com dimensão adequada à operação de coleta por um único agente/recenseador, denomina-se:',
    options: [
      'Microrregião Geográfica.',
      'Posto de Coleta.',
      'Setor Censitário.',
      'Área de Ponderação.',
      'Mesorregião Estatística.',
    ],
    correctIndex: 2,
    explanation:
      'Setor Censitário é a unidade territorial de coleta do IBGE, de área contínua e limites físicos identificáveis em campo (ruas, rios, estradas), dimensionada para ser percorrida por um recenseador ou agente no prazo previsto.',
    lawRef: 'Manual Técnico do IBGE',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2019, cargo: 'Agente Censitário / APM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'REAL-IBGE-04',
    subjectId: 'geografia_geral',
    topicId: 'geo-1',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FGV (IBGE)',
    topicTitle: 'Cartografia e Escala Numérica',
    statement:
      '(FGV • IBGE) Em um mapa utilizado por um Agente de Pesquisas e Mapeamento na escala 1:50.000, a distância em linha reta entre dois pontos de coleta é de 6 cm. A distância real correspondente no terreno é de:',
    options: ['300 metros.', '3 quilômetros.', '30 quilômetros.', '500 metros.', '6 quilômetros.'],
    correctIndex: 1,
    explanation:
      'Escala E = d / D → 1 / 50.000 = 6 cm / D → D = 300.000 cm. Como 1 km = 100.000 cm, temos D = 300.000 / 100.000 = 3 km.',
    lawRef: 'Cartografia Básica — Escalas',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2022, cargo: 'APM / ACM', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'REAL-IBGE-05',
    subjectId: 'geografia_geral',
    topicId: 'geo-2',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'IBFC (IBGE)',
    topicTitle: 'Divisão Regional Oficial do IBGE',
    statement:
      '(IBFC • IBGE) Na divisão regional oficial do Brasil estabelecida pelo IBGE desde 1988, o Estado do Maranhão integra a Grande Região:',
    options: ['Norte.', 'Centro-Oeste.', 'Nordeste.', 'Meio-Norte (oficial do IBGE).', 'Sudeste.'],
    correctIndex: 2,
    explanation:
      'Na divisão regional oficial do IBGE (5 macrorregiões: Norte, Nordeste, Centro-Oeste, Sudeste e Sul), o Maranhão pertence à Região Nordeste. Já "Meio-Norte" é uma sub-região da divisão geoeconômica (complexo regional de Pedro Pinchas Geiger), não a oficial do IBGE!',
    lawRef: 'Divisão Regional do Brasil — IBGE',
    examInfo: { banca: 'IBFC', orgao: 'IBGE', ano: 2023, cargo: 'Agente de Pesquisas e Mapeamento', contestId: 'ibge-historico-2021' },
  },

  // ================= MARANHÃO (IPREV-MA / TJ-MA / SEGEP-MA) =================
  {
    id: 'REAL-MA-01',
    subjectId: 'direito',
    topicId: 'dir-6',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FCC (TJ-MA / SEGEP-MA)',
    topicTitle: 'Lei Estadual nº 6.107/1994 (Estatuto do Maranhão)',
    statement:
      '(FCC • Maranhão) Nos termos da Lei Estadual nº 6.107/1994 (Estatuto dos Servidores Públicos Civis do Estado do Maranhão), a investidura em cargo público ocorre com a posse, a qual deverá verificar-se no prazo de:',
    options: [
      '15 dias, improrrogáveis, contados da publicação do ato de provimento.',
      '30 dias contados da publicação do ato de provimento, prorrogável por igual período a requerimento do interessado.',
      '45 dias contados da homologação do concurso público.',
      '10 dias úteis contados da assinatura do termo de exercício.',
      '60 dias improrrogáveis contados da nomeação.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 17 da Lei Estadual nº 6.107/1994 (MA): a posse ocorrerá no prazo de 30 dias contados da publicação do ato de provimento, prorrogável por mais 30 dias a requerimento do interessado (diferente da Lei Federal 8.112/90, em que os 30 dias da posse são improrrogáveis!).',
    lawRef: 'Lei Estadual nº 6.107/1994 (MA), art. 17',
    examInfo: { banca: 'FCC', orgao: 'Estado do Maranhão (SEGEP-MA / TJ-MA)', ano: 2019, cargo: 'Técnico / Oficial', contestId: 'tj-ma-tecnico' },
  },
  {
    id: 'REAL-MA-02',
    subjectId: 'direito',
    topicId: 'dir-6',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'Consulplan (TJ-MA 2024)',
    topicTitle: 'Formas de Provimento na Lei nº 6.107/1994',
    statement:
      '(TJ-MA • Maranhão) Segundo o Estatuto dos Servidores Públicos Civis do Estado do Maranhão (Lei nº 6.107/1994), o retorno à atividade de servidor aposentado por invalidez, quando junta médica oficial declarar insubsistentes os motivos da aposentadoria, denomina-se:',
    options: ['Reintegração.', 'Recondução.', 'Readaptação.', 'Reversão.', 'Aproveitamento.'],
    correctIndex: 3,
    explanation:
      'Reversão é o retorno do aposentado à atividade (seja por insubsistência dos motivos da aposentadoria por invalidez ou no interesse da Administração). Reintegração decorre de invalidação da demissão; Recondução é o retorno do estável ao cargo anterior; Aproveitamento é o retorno do servidor em disponibilidade.',
    lawRef: 'Lei Estadual nº 6.107/1994 (MA), art. 28',
    examInfo: { banca: 'Consulplan', orgao: 'TJ-MA', ano: 2024, cargo: 'Analista / Técnico', contestId: 'tj-ma-tecnico' },
  },
  {
    id: 'REAL-MA-03',
    subjectId: 'historia_geo_ma',
    topicId: 'ma-1',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'FCC (SEGEP-MA / SEMA-MA)',
    topicTitle: 'História Colonial do Maranhão',
    statement:
      '(FCC • Maranhão) A Revolta de Beckman (1684), ocorrida em São Luís do Maranhão, teve como uma de suas causas centrais:',
    options: [
      'A transferência da capital federal do Rio de Janeiro para Brasília.',
      'A insatisfação dos colonos com o monopólio da Companhia de Comércio do Maranhão e com as restrições à escravização dos indígenas.',
      'A disputa pela demarcação da fronteira sul entre Maranhão e Tocantins no ciclo da soja.',
      'A proclamação da República em 1889 pelos fazendeiros do sertão de Pastos Bons.',
      'A invasão holandesa liderada por Maurício de Nassau no século XIX.',
    ],
    correctIndex: 1,
    explanation:
      'Em 1684, liderados por Manuel Beckman ("Bequimão"), colonos e senhores de engenho revoltaram-se contra os abusos da Companhia de Comércio do Estado do Maranhão (preços altos, escassez de produtos e não entrega de escravizados africanos prometidos) e contra a oposição dos jesuítas ao trabalho compulsório indígena.',
    lawRef: 'História do Maranhão — Período Colonial',
    examInfo: { banca: 'FCC', orgao: 'Estado do Maranhão', ano: 2016, cargo: 'Concurso Estadual MA', contestId: 'historico-ma-estadual' },
  },
  {
    id: 'REAL-MA-04',
    subjectId: 'historia_geo_ma',
    topicId: 'ma-2',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FCC (SEMA-MA)',
    topicTitle: 'Geografia e Bacias Hidrográficas do Maranhão',
    statement:
      '(FCC • Maranhão) Assinale a alternativa que indica duas bacias hidrográficas genuinamente maranhenses, cujas nascentes e fozes situam-se integralmente no território do Estado do Maranhão:',
    options: [
      'Parnaíba e Tocantins.',
      'Itapecuru e Mearim.',
      'São Francisco e Gurupi.',
      'Araguaia e Parnaíba.',
      'Tocantins e Mearim.',
    ],
    correctIndex: 1,
    explanation:
      'As bacias dos rios Itapecuru (que abastece grande parte de São Luís via Sistema Italuís) e Mearim são genuinamente maranhenses. Já Parnaíba (divisa MA/PI), Tocantins (divisa MA/TO) e Gurupi (divisa MA/PA) são rios interestaduais.',
    lawRef: 'Geografia do Maranhão — Hidrografia',
    examInfo: { banca: 'FCC', orgao: 'SEMA-MA', ano: 2016, cargo: 'Analista / Técnico MA', contestId: 'historico-ma-estadual' },
  },

  // ================= INSS / PREVIDENCIÁRIO (CEBRASPE) =================
  {
    id: 'REAL-INSS-01',
    subjectId: 'previdenciario',
    topicId: 'prev-1',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'Cebraspe (INSS 2022)',
    topicTitle: 'Seguridade Social na CF/88',
    statement:
      '(Cebraspe • INSS 2022 — Adaptada 5 alt.) Com base na Constituição Federal de 1988, acerca da Seguridade Social e da Previdência Social, assinale a opção correta:',
    options: [
      'A assistência social será prestada a quem dela necessitar, mediante contribuição prévia à seguridade social por no mínimo 12 meses.',
      'Nenhum benefício que substitua o salário de contribuição ou o rendimento do trabalho do segurado terá valor mensal inferior ao salário mínimo.',
      'As contribuições sociais instituídas ou modificadas por lei poderão ser cobradas imediatamente na data da publicação, sem observar anterioridade.',
      'A gestão da seguridade social é exclusivamente estatal, vedada a participação de trabalhadores e aposentados nos órgãos colegiados.',
      'O atendimento à saúde é restrito aos segurados filiados ao RGPS e aos servidores vinculados ao RPPS.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 201, § 2º da CF/88: nenhum benefício que substitua o salário de contribuição ou o rendimento do trabalho do segurado terá valor mensal inferior ao salário mínimo. Assistência e Saúde independem de contribuição; contribuições sociais observam anterioridade nonagesimal (90 dias — art. 195, § 6º); a gestão é quadripartite (art. 194, VII).',
    lawRef: 'CF/88, arts. 194, 195 § 6º e 201 § 2º',
    examInfo: { banca: 'Cebraspe', orgao: 'INSS', ano: 2022, cargo: 'Técnico do Seguro Social', contestId: 'inss-tecnico' },
  },
  {
    id: 'REAL-INSS-02',
    subjectId: 'previdenciario',
    topicId: 'prev-3',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'Cebraspe (INSS 2022)',
    topicTitle: 'Carência e Benefícios Previdenciários',
    statement:
      '(Cebraspe • INSS 2022 — Adaptada) No Regime Geral de Previdência Social (Lei nº 8.213/1991), independe de carência a concessão do seguinte benefício:',
    options: [
      'Aposentadoria por idade urbana.',
      'Aposentadoria por tempo de contribuição nas regras de transição.',
      'Pensão por morte.',
      'Auxílio por incapacidade temporária decorrente de doença comum não listada como grave.',
      'Salário-maternidade da contribuinte individual.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 26, I da Lei nº 8.213/1991: independe de carência a concessão de pensão por morte, salário-família e auxílio-acidente (além de auxílio-doença/aposentadoria por incapacidade em caso de acidente de qualquer natureza ou doença grave especificada). Contribuinte individual precisa de 10 meses de carência para salário-maternidade.',
    lawRef: 'Lei nº 8.213/1991, art. 26, I',
    examInfo: { banca: 'Cebraspe', orgao: 'INSS', ano: 2022, cargo: 'Técnico do Seguro Social', contestId: 'inss-tecnico' },
  },

  // ================= BANCO DO BRASIL / BANCÁRIOS (CESGRANRIO) =================
  {
    id: 'REAL-BB-01',
    subjectId: 'conhecimentos_bancarios',
    topicId: 'cb-1',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'Cesgranrio (Banco do Brasil 2023)',
    topicTitle: 'Conselho Monetário Nacional (CMN)',
    statement:
      '(Cesgranrio • Banco do Brasil) No Sistema Financeiro Nacional, o órgão normativo máximo responsável por formular a política da moeda e do crédito, objetivando a estabilidade da moeda e o desenvolvimento econômico e social do País, é o:',
    options: [
      'Banco do Brasil S.A.',
      'Conselho Monetário Nacional (CMN).',
      'Banco Central do Brasil (BCB).',
      'Conselho de Controle de Atividades Financeiras (COAF).',
      'Comissão de Valores Mobiliários (CVM).',
    ],
    correctIndex: 1,
    explanation:
      'O CMN (Lei nº 4.595/1964) é o órgão deliberativo e normativo máximo do SFN, composto pelo Ministro da Fazenda (presidente), Ministro do Planejamento e Presidente do Banco Central. Quem executa e fiscaliza os bancos é o BCB.',
    lawRef: 'Lei nº 4.595/1964, arts. 2º e 3º',
    examInfo: { banca: 'Cesgranrio', orgao: 'Banco do Brasil', ano: 2023, cargo: 'Escriturário', contestId: 'bb-escriturario' },
  },
  {
    id: 'REAL-BB-02',
    subjectId: 'conhecimentos_bancarios',
    topicId: 'cb-3',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'Cesgranrio (Banco do Brasil 2021/2023)',
    topicTitle: 'Prevenção à Lavagem de Dinheiro (Lei nº 9.613/98)',
    statement:
      '(Cesgranrio • Banco do Brasil) No processo de lavagem de dinheiro, a etapa em que os recursos ilícitos são movimentados por meio de múltiplas transações financeiras, contas de passagem ou paraísos fiscais para dificultar o rastreamento de sua origem ilícita denomina-se:',
    options: [
      'Colocação (Placement).',
      'Ocultação ou Estratificação (Layering).',
      'Integração (Integration).',
      'Securitização.',
      'Subscrição Primária.',
    ],
    correctIndex: 1,
    explanation:
      'As 3 fases da lavagem de dinheiro: 1) Colocação (inserção do dinheiro ilícito no sistema financeiro); 2) Ocultação/Estratificação (Layering — quebra da cadeia de evidências por múltiplas transferências/camadas); 3) Integração (retorno à economia formal com aparência lícita).',
    lawRef: 'Lei nº 9.613/1998 — Fases da Lavagem de Dinheiro',
    examInfo: { banca: 'Cesgranrio', orgao: 'Banco do Brasil', ano: 2023, cargo: 'Escriturário', contestId: 'bb-escriturario' },
  },

  // ================= TRIBUNAIS / PENAL & CPC (FCC / CONSULPLAN) =================
  {
    id: 'REAL-TJ-01',
    subjectId: 'penal_processual',
    topicId: 'pcp-1',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FCC (TJ-MA 2019)',
    topicTitle: 'Crimes contra a Administração Pública (CP)',
    statement:
      '(FCC • TJ-MA) O funcionário público que exige, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida, pratica o crime de:',
    options: [
      'Corrupção passiva.',
      'Peculato mediante erro de outrem.',
      'Concussão.',
      'Prevaricação.',
      'Excesso de exação.',
    ],
    correctIndex: 2,
    explanation:
      'Art. 316 do Código Penal: Concussão tem como núcleo o verbo EXIGIR vantagem indevida. Já na Corrupção Passiva (art. 317), os núcleos são SOLICITAR, RECEBER ou ACEITAR PROMESSA de vantagem indevida.',
    lawRef: 'Código Penal, art. 316',
    examInfo: { banca: 'FCC', orgao: 'TJ-MA', ano: 2019, cargo: 'Técnico / Oficial de Justiça', contestId: 'tj-ma-tecnico' },
  },
  {
    id: 'REAL-TJ-02',
    subjectId: 'penal_processual',
    topicId: 'pcp-3',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'FCC (Tribunais / TJ-MA)',
    topicTitle: 'Prazos e Recursos no CPC/2015',
    statement:
      '(FCC • Tribunais) Nos termos do Código de Processo Civil (Lei nº 13.105/2015), na contagem de prazo em dias, estabelecido por lei ou pelo juiz, computar-se-ão somente os dias úteis, e o prazo padrão para interposição de recursos — com exceção dos Embargos de Declaração — é de:',
    options: [
      '5 dias úteis (e 3 dias úteis para Embargos).',
      '10 dias úteis (e 5 dias úteis para Embargos).',
      '15 dias úteis (e 5 dias úteis para Embargos de Declaração).',
      '15 dias corridos (e 5 dias corridos para Embargos).',
      '30 dias úteis para todos os recursos.',
    ],
    correctIndex: 2,
    explanation:
      'Arts. 219 e 1.003, § 5º do CPC/2015: os prazos processuais são contados em dias úteis e o prazo geral para interpor recursos e respondê-los é de 15 dias úteis, excetuados os Embargos de Declaração, cujo prazo é de 5 dias úteis (art. 1.023).',
    lawRef: 'CPC/2015, arts. 219, 1.003 § 5º e 1.023',
    examInfo: { banca: 'FCC', orgao: 'TJ-MA', ano: 2019, cargo: 'Técnico Judiciário', contestId: 'tj-ma-tecnico' },
  },

  // ================= NOVAS QUESTÕES REAIS (FGV IBGE APM 2026, FCC MARANHÃO, CEBRASPE, CESGRANRIO) =================
  {
    id: 'REAL-IBGE-06',
    subjectId: 'geografia_geral',
    topicId: 'geo-2',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'FGV (IBGE APM 2026)',
    topicTitle: 'Fluxos Migratórios Internos no Brasil',
    statement:
      '(FGV • IBGE APM 2026) O principal fluxo migratório interno ocorrido no Brasil ao longo do século XX foi caracterizado pelo movimento populacional da região:',
    options: [
      'Sul para o Norte.',
      'Nordeste para o Sudeste.',
      'Amazônica para o Sudeste.',
      'Sudeste para o Centro-Oeste.',
      'Centro-Oeste para o Nordeste.',
    ],
    correctIndex: 1,
    explanation:
      'Questão oficial FGV — IBGE APM 2026: impulsionado pela industrialização e urbanização de São Paulo e Rio de Janeiro entre 1950 e 1980, o principal fluxo migratório interno brasileiro do século XX deu-se do Nordeste para o Sudeste.',
    lawRef: 'Geografia do Brasil — Dinâmica Populacional (IBGE)',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Agente de Pesquisas e Mapeamento (APM)', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'REAL-IBGE-07',
    subjectId: 'ibge_tecnicos',
    topicId: 'ibge-2',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FGV (IBGE APM 2026)',
    topicTitle: 'Finalidade das Pesquisas Oficiais do IBGE',
    statement:
      '(FGV • IBGE APM 2026) Sobre o papel das pesquisas censitárias e amostrais do IBGE, avalie as afirmativas:\nI. Os dados coletados servem para guiar apenas as decisões dos governos, não sendo utilizados para subsidiar o setor privado.\nII. Os indicadores censitários fornecem a base para as projeções e estimativas futuras da população e de suas condições de vida.\nIII. As informações levantadas orientam o planejamento e a implementação das políticas públicas, incluindo infraestrutura de transporte e comunicação.\nEstá correto o que se afirma em:',
    options: ['I, apenas.', 'III, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
    correctIndex: 3,
    explanation:
      'Questão oficial FGV — IBGE APM 2026: o item I está errado porque os dados públicos agregados do IBGE subsidiam tanto o setor público quanto o setor privado e acadêmico. Os itens II e III estão corretos.',
    lawRef: 'Metodologia e Uso Social das Estatísticas IBGE',
    examInfo: { banca: 'FGV', orgao: 'IBGE', ano: 2026, cargo: 'Agente de Pesquisas e Mapeamento (APM)', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'REAL-MA-05',
    subjectId: 'direito',
    topicId: 'dir-2',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FCC (SEFAZ-MA / SEGEP-MA)',
    topicTitle: 'Fontes do Direito Administrativo',
    statement:
      '(FCC • Maranhão — SEFAZ-MA) Considere os seguintes itens:\nI. Lei\nII. Razoabilidade\nIII. Moralidade\nIV. Jurisprudência\nV. Proporcionalidade\nSão fontes do Direito Administrativo apenas o que consta em:',
    options: ['III e V.', 'IV e V.', 'I e II.', 'II e IV.', 'I e IV.'],
    correctIndex: 4,
    explanation:
      'Questão oficial FCC (Maranhão): as fontes do Direito Administrativo são a lei, a jurisprudência, a doutrina e os costumes. Razoabilidade, moralidade e proporcionalidade são PRINCÍPIOS administrativos, e não fontes.',
    lawRef: 'Direito Administrativo — Fontes vs. Princípios',
    examInfo: { banca: 'FCC', orgao: 'SEFAZ-MA / SEGEP-MA', ano: 2016, cargo: 'Concurso Estadual MA', contestId: 'historico-ma-estadual' },
  },
  {
    id: 'REAL-MA-06',
    subjectId: 'historia_geo_ma',
    topicId: 'ma-1',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FCC (Maranhão)',
    topicTitle: 'Adesão do Maranhão à Independência (1823)',
    statement:
      '(FCC • Maranhão) Diferentemente das províncias do Centro-Sul, o Maranhão manteve-se fiel a Portugal após o Grito do Ipiranga (1822), vindo a aderir oficialmente à Independência do Brasil somente em 28 de julho de 1823, episódio diretamente ligado à atuação naval de:',
    options: [
      'Almirante Tamandaré.',
      'Lorde Thomas Cochrane.',
      'Duque de Caxias.',
      'Daniel de La Touche.',
      'Bento Manuel Ribeiro.',
    ],
    correctIndex: 1,
    explanation:
      'Em 28 de julho de 1823 (feriado estadual no Maranhão!), a Junta Governativa de São Luís assinou a adesão à Independência diante do bloqueio naval comandado por Lorde Thomas Cochrane.',
    lawRef: 'História do Maranhão — Adesão à Independência (1823)',
    examInfo: { banca: 'FCC', orgao: 'Estado do Maranhão', ano: 2018, cargo: 'Concurso Estadual MA', contestId: 'historico-ma-estadual' },
  },
  {
    id: 'REAL-MA-07',
    subjectId: 'historia_geo_ma',
    topicId: 'ma-1',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'FCC (Maranhão)',
    topicTitle: 'A Balaiada (1838–1841)',
    statement:
      '(FCC • Maranhão) A Balaiada (1838–1841), uma das maiores revoltas populares do Período Regencial no Maranhão, contou com a liderança de vaqueiros, artesãos e quilombolas, destacando-se entre seus líderes:',
    options: [
      'Manuel Beckman, Felipe dos Santos e Tiradentes.',
      'Raimundo Gomes ("Cara Preta"), Manuel dos Anjos Ferreira ("Balaio") e Cosme Bento ("Negro Cosme").',
      'Frei Caneca, Cipriano Barata e Bento Gonçalves.',
      'Antônio Conselheiro, Padre Cícero e Lampião.',
      'Domingos Jorge Velho e Bartolomeu Bueno.',
    ],
    correctIndex: 1,
    explanation:
      'A Balaiada foi liderada por Raimundo Gomes, Manuel dos Anjos Ferreira (fabricante de balaios) e Cosme Bento das Chagas (líder de quilombo com cerca de 3 mil homens), sendo pacificada por Luís Alves de Lima e Silva (futuro Duque de Caxias).',
    lawRef: 'História do Maranhão — Período Regencial',
    examInfo: { banca: 'FCC', orgao: 'Estado do Maranhão', ano: 2019, cargo: 'Concurso Estadual MA', contestId: 'historico-ma-estadual' },
  },
  {
    id: 'REAL-PT-01',
    subjectId: 'portugues',
    topicId: 'pt-4',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FCC (Tribunais / MA)',
    topicTitle: 'Concordância Verbal (Verbo Haver e Sujeito Composto)',
    statement:
      '(FCC • Nível Médio) De acordo com a norma-padrão da Língua Portuguesa, assinale a frase em que a concordância verbal está integralmente correta:',
    options: [
      'Houveram muitas dúvidas sobre as novas regras previdenciárias do estado.',
      'Fazem exatamente dois anos que o edital estadual foi publicado.',
      'Aluga-se salas comerciais próximas ao centro administrativo de São Luís.',
      'Deve haver soluções técnicas para o equilíbrio atuarial do fundo estadual.',
      'Existe muitas soluções possíveis para o equilíbrio atuarial do fundo estadual.',
    ],
    correctIndex: 3,
    explanation:
      'O verbo "haver" no sentido de existir é impessoal (3ª pessoa do singular) e transmite sua impessoalidade ao auxiliar ("Deve haver soluções"). Em A: "Houve"; em B: "Faz"; em C: "Alugam-se salas"; em E: "Existem muitas soluções".',
    lawRef: 'Gramática Normativa — Concordância Verbal (FCC)',
    examInfo: { banca: 'FCC', orgao: 'TJ-MA / Tribunais', ano: 2022, cargo: 'Técnico Judiciário', contestId: 'tj-ma-tecnico' },
  },
  {
    id: 'REAL-PT-02',
    subjectId: 'portugues',
    topicId: 'pt-5',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FGV (IBGE / BCB)',
    topicTitle: 'Crase e Regência Verbal',
    statement:
      '(FGV • Nível Médio) Assinale a alternativa em que o uso do acento indicativo de crase está inteiramente correto:',
    options: [
      'O agente dirigiu-se àquela repartição para entregar os formulários à supervisora.',
      'Passou à responder todas as questões de português com tranquilidade.',
      'Referiu-se à todos os municípios da mesorregião norte maranhense.',
      'Chegou à São Luís no início da manhã para a coleta censitária.',
      'Entregou o relatório à um servidor do Posto de Coleta.',
    ],
    correctIndex: 0,
    explanation:
      'Quem se dirige, dirige-se A + aquela = àquela; quem entrega, entrega algo A + a supervisora = à supervisora. Proibida crase antes de verbo ("a responder"), pronome indefinido ("a todos"), artigo indefinido ("a um") e cidade sem especificação ("a São Luís" — quem volta de São Luís, volta DA? Não, volta DE São Luís!).',
    lawRef: 'Emprego da Crase — Banca FGV',
    examInfo: { banca: 'FGV', orgao: 'IBGE / BCB', ano: 2024, cargo: 'Nível Médio', contestId: 'ibge-historico-2021' },
  },
  {
    id: 'REAL-RLM-01',
    subjectId: 'rlm',
    topicId: 'rlm-1',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FGV (IBGE / BCB)',
    topicTitle: 'Negação de Proposição Condicional',
    statement:
      '(FGV • Nível Médio) A negação lógica da afirmação "Se o servidor entrega o relatório no prazo, então recebe a gratificação" é:',
    options: [
      'Se o servidor não entrega o relatório no prazo, então não recebe a gratificação.',
      'O servidor entrega o relatório no prazo e não recebe a gratificação.',
      'O servidor não entrega o relatório no prazo ou recebe a gratificação.',
      'Se o servidor recebe a gratificação, então entrega o relatório no prazo.',
      'O servidor não entrega o relatório no prazo e não recebe a gratificação.',
    ],
    correctIndex: 1,
    explanation:
      'Negação da condicional (P → Q) pela regra do "Mané": mantém a primeira parte (P) E nega a segunda (~Q), ou seja: P ∧ ~Q ("entrega o relatório no prazo E não recebe a gratificação").',
    lawRef: 'Lógica Proposicional — Negação de Condicional',
    examInfo: { banca: 'FGV', orgao: 'IBGE / BCB', ano: 2023, cargo: 'Técnico / APM', contestId: 'bcb-2026' },
  },
  {
    id: 'REAL-TEC-01',
    subjectId: 'tecnologia',
    topicId: 'tec-1',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'FCC (IPREV-MA / Tribunais)',
    topicTitle: 'Segurança da Informação — Phishing e Ransomware',
    statement:
      '(FCC • Nível Médio) Um servidor recebe e-mail aparentemente enviado pelo setor de RH solicitando que clique em um link para atualizar sua senha funcional. Ao acessar, o computador tem seus arquivos criptografados com exigência de pagamento em criptomoeda para resgate. Trata-se, respectivamente, de:',
    options: [
      'Trojan e Spyware.',
      'Phishing e Ransomware.',
      'Worm e Adware.',
      'Keylogger e Backdoor.',
      'Sniffing e DDoS.',
    ],
    correctIndex: 1,
    explanation:
      'Enganar o usuário por e-mail/mensagem falsa simulando órgão oficial para induzi-lo a clicar ou fornecer credenciais é Phishing. Sequestrar arquivos mediante criptografia exigindo resgate é Ransomware.',
    lawRef: 'Cartilha de Segurança CERT.br — Malware e Golpes',
    examInfo: { banca: 'FCC', orgao: 'Tribunais / MA', ano: 2023, cargo: 'Técnico', contestId: 'historico-ma-tribunais' },
  },
  {
    id: 'REAL-PREV-03',
    subjectId: 'previdenciario',
    topicId: 'iprev-prev-regimes',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FCC (IPREV / RPPS)',
    topicTitle: 'Natureza do RPPS e EC nº 103/2019',
    statement:
      '(FCC • RPPS Estadual) Com relação ao Regime Próprio de Previdência Social (RPPS) dos servidores públicos titulares de cargos efetivos (art. 40 da CF/88), é correto afirmar que:',
    options: [
      'É vedada a existência de mais de um RPPS e de mais de um órgão ou entidade gestora desse regime em cada ente federativo, ressalvados os militares.',
      'Os servidores ocupantes exclusivamente de cargo em comissão declarado em lei de livre nomeação vinculam-se obrigatoriamente ao RPPS estadual.',
      'A contribuição previdenciária dos servidores aposentados incide sempre sobre a totalidade dos proventos, sem faixa de isenção.',
      'É permitida a incorporação de vantagens temporárias de função comissionada à aposentadoria após a EC nº 103/2019.',
      'O ente federativo pode instituir tempo de contribuição fictício por decreto estadual.',
    ],
    correctIndex: 0,
    explanation:
      'Art. 40, § 20 da CF/88: é vedada a existência de mais de um RPPS para os servidores titulares de cargos efetivos e de mais de uma unidade gestora do respectivo regime em cada ente federativo (no Maranhão, a unidade gestora única é o IPREV-MA).',
    lawRef: 'CF/88, art. 40, § 20 (Unidade Gestora Única)',
    examInfo: { banca: 'FCC', orgao: 'Estaduais / IPREV', ano: 2022, cargo: 'Técnico Previdenciário', contestId: 'iprev-ma-2026' },
  },
  {
    id: 'REAL-CE-01',
    subjectId: 'controle_externo',
    topicId: 'ce-2',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FCC / FGV (TCE)',
    topicTitle: 'Tomada de Contas Especial',
    statement:
      '(FCC • Tribunais de Contas) Quando ocorre omissão no dever de prestar contas, não comprovação da aplicação de recursos repassados mediante convênio ou desfalque de dinheiro público, a autoridade administrativa competente deve instaurar:',
    options: [
      'Tomada de Contas Especial (TCE), processo administrativo devidamente formalizado para apurar fatos, identificar responsáveis e quantificar o dano.',
      'Ação Direta de Inconstitucionalidade perante o Supremo Tribunal Federal.',
      'Inquérito Civil Privado exclusivo do Poder Legislativo municipal.',
      'Pregão Eletrônico para recomposição patrimonial imediata.',
      'Recurso Extraordinário de Revisão Orçamentária.',
    ],
    correctIndex: 0,
    explanation:
      'A Tomada de Contas Especial (TCE) é o instrumento excepcional de natureza administrativa destinado a apurar responsabilidade por ocorrência de dano à Administração Pública e obter o respectivo ressarcimento.',
    lawRef: 'Controle Externo — Lei Orgânica dos TCs',
    examInfo: { banca: 'FCC', orgao: 'TCE', ano: 2022, cargo: 'Técnico de Controle Externo', contestId: 'tce-ma-tecnico' },
  },
  {
    id: 'REAL-TR-01',
    subjectId: 'legislacao_transito',
    topicId: 'tr-1',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'FCC (DETRAN)',
    topicTitle: 'Competências no Sistema Nacional de Trânsito',
    statement:
      '(FCC • DETRAN) No Sistema Nacional de Trânsito (CTB, Lei nº 9.503/1997), o órgão máximo normativo e consultivo do SNT, com sede no Distrito Federal, responsável por estabelecer as normas regulamentares do Código de Trânsito, é o:',
    options: [
      'DETRAN.',
      'CONTRAN.',
      'CETRAN.',
      'DENIT.',
      'JARI.',
    ],
    correctIndex: 1,
    explanation:
      'Art. 12 do CTB: o CONTRAN (Conselho Nacional de Trânsito) é o coordenador do Sistema e órgão máximo normativo e consultivo. Os DETRANs são órgãos executivos estaduais e as JARIs julgam recursos em 1ª instância.',
    lawRef: 'CTB, art. 7º e art. 12',
    examInfo: { banca: 'FCC', orgao: 'DETRAN', ano: 2021, cargo: 'Assistente / Agente de Trânsito', contestId: 'detran-ma-assistente' },
  },
  {
    id: 'REAL-BCB-01',
    subjectId: 'orcamentaria_financeira',
    topicId: 'gof-1',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FGV / Cebraspe (AFO)',
    topicTitle: 'Estágios da Despesa Pública (Lei nº 4.320/64)',
    statement:
      '(FGV • AFO) Conforme a Lei nº 4.320/1964, o ato emanado de autoridade competente que cria para o Estado obrigação de pagamento pendente ou não de implemento de condição, reservando dotação orçamentária, denomina-se:',
    options: ['Liquidação.', 'Empenho.', 'Pagamento.', 'Inscrição em Restos a Pagar.', 'Suprimento de Fundos.'],
    correctIndex: 1,
    explanation:
      'Art. 58 da Lei nº 4.320/1964: Empenho é o ato emanado de autoridade competente que cria para o Estado obrigação de pagamento pendente ou não de implemento de condição. Segue a ordem: Empenho → Liquidação → Pagamento.',
    lawRef: 'Lei nº 4.320/1964, art. 58',
    examInfo: { banca: 'FGV', orgao: 'Administração Federal / BCB', ano: 2023, cargo: 'Técnico / Analista', contestId: 'bcb-2026' },
  },
  {
    id: 'REAL-GPE-01',
    subjectId: 'gestao_pessoas',
    topicId: 'gpe-1',
    difficulty: 'medio',
    source: 'prova_real',
    banca: 'FCC (IPREV-MA / Tribunais)',
    topicTitle: 'Avaliação de Desempenho — Efeitos e Erros',
    statement:
      '(FCC • Gestão de Pessoas) Na avaliação de desempenho organizacional, quando o avaliador permite que uma única característica positiva ou negativa do servidor influencie sua nota em todos os demais critérios avaliados, ocorre o viés conhecido como:',
    options: [
      'Efeito de tendência central.',
      'Efeito halo (ou horn).',
      'Erro de leniência ou complacência.',
      'Erro de recenticidade.',
      'Escolha forçada.',
    ],
    correctIndex: 1,
    explanation:
      'Efeito Halo (positivo) ou Horn (negativo) ocorre quando a impressão geral de uma única característica contamina toda a avaliação. A Escolha Forçada é um método criado justamente para mitigar esse viés.',
    lawRef: 'Gestão de Pessoas — Avaliação de Desempenho',
    examInfo: { banca: 'FCC', orgao: 'Estaduais / Tribunais', ano: 2022, cargo: 'Técnico / Analista', contestId: 'historico-ma-tribunais' },
  },
  {
    id: 'REAL-GP-01',
    subjectId: 'gestao_publica',
    topicId: 'gp-1',
    difficulty: 'facil',
    source: 'prova_real',
    banca: 'FGV / FCC',
    topicTitle: 'Modelos de Administração Pública',
    statement:
      '(FCC • Administração Pública) A transição do modelo burocrático weberiano para a Administração Pública Gerencial (Nova Gestão Pública), consolidada no Brasil pela Reforma do Aparelho do Estado de 1995, caracterizou-se pela mudança do foco:',
    options: [
      'Do controle rígido a priori de processos para o controle a posteriori de resultados e foco no cidadão-usuário.',
      'Da meritocracia profissional para o patrimonialismo personalista.',
      'Da eficiência administrativa para a extinção de concursos públicos.',
      'Da descentralização de serviços para o sigilo absoluto dos atos públicos.',
      'Da impessoalidade para a confusão entre patrimônio público e privado.',
    ],
    correctIndex: 0,
    explanation:
      'A Administração Gerencial desloca a ênfase do controle rígido dos meios/procedimentos (burocracia) para a avaliação de resultados, eficiência e atendimento ao cidadão.',
    lawRef: 'PDRAE (1995) — Evolução da Administração Pública',
    examInfo: { banca: 'FCC', orgao: 'Administração Pública', ano: 2022, cargo: 'Técnico / Analista', contestId: 'historico-administracao-publica' },
  },
  ...IMPORTED_PDF_QUESTIONS,
  ...ENEM_ITA_OAB_QUESTIONS,
];

