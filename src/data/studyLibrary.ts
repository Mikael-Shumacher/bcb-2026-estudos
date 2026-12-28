import { BookResource, StudyArticle, VideoLesson } from '../types';
import { GENERAL_DETAILED_GUIDES } from './detailedGuidesPart1';
import { SPECIFIC_DETAILED_GUIDES } from './detailedGuidesPart2';

/**
 * 46 Apostilas Detalhadas Tópico-a-Tópico (100% dos 45 blocos do Edital nº 02/2026 + Manual da Redação FGV).
 * Cada capítulo traz linguagem descomplicada, glossário completo de termos, exemplos concretos,
 * alertas de pegadinhas FGV e atividades interativas pós-leitura.
 */
export const STUDY_ARTICLES: StudyArticle[] = [
  ...GENERAL_DETAILED_GUIDES,
  ...SPECIFIC_DETAILED_GUIDES,
];

export const BOOK_RESOURCES: BookResource[] = [
  {
    id: 'book-cf88',
    subjectId: 'direito',
    title: 'Constituição da República Federativa do Brasil de 1988 (Texto Compilado)',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Foco no Edital: Arts. 1º a 4º (Princípios Fundamentais), Arts. 5º a 11 (Direitos e Garantias Fundamentais), Arts. 37 a 41 (Administração Pública) e Arts. 44 a 126 (Poderes da União).',
    url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
    offlineExcerpt: 'Art. 37. A administração pública direta e indireta de qualquer dos Poderes da União, dos Estados, do Distrito Federal e dos Municípios obedecerá aos princípios de legalidade, impessoalidade, moralidade, publicidade e eficiência...',
    offlineChapters: [
      { title: 'Arts. 1º a 4º — Princípios Fundamentais', content: 'Fundamentos (art. 1º): Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, Pluralismo político. Poderes (art. 2º): Legislativo, Executivo e Judiciário, independentes e harmônicos entre si. Objetivos (art. 3º): construir sociedade livre, justa e solidária; garantir desenvolvimento nacional; erradicar pobreza e marginalização; promover o bem de todos sem preconceitos.' },
      { title: 'Art. 5º — Direitos Individuais e Remédios Constitucionais', content: 'Todos são iguais perante a lei. Garantias-chave em prova: inviolabilidade do domicílio (salvo flagrante, desastre, socorro ou ordem judicial durante o dia), sigilo de comunicações, direito de petição e certidão. Remédios: Habeas Corpus (locomoção), Habeas Data (dados pessoais), Mandado de Segurança (direito líquido e certo), Mandado de Injunção (omissão normativa) e Ação Popular (cidadão contra ato lesivo ao patrimônio público).' },
      { title: 'Arts. 37 a 41 — Administração Pública e Servidores', content: 'Princípios LIMPE (Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência). Concurso público válido por até 2 anos, prorrogável uma vez por igual período. Acumulação remunerada vedada, salvo compatibilidade de horários (2 professores; 1 professor + 1 técnico/científico; 2 saúde). Responsabilidade civil objetiva do Estado (§ 6º) com regresso por dolo/culpa. Estabilidade após 3 anos de efetivo exercício e avaliação especial (art. 41).' },
    ],
  },
  {
    id: 'book-8112',
    subjectId: 'direito',
    title: 'Lei nº 8.112/1990 — Regime Jurídico dos Servidores Públicos Civis da União',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Cobrada em Direito Administrativo e Cidadania: arts. 1º–4º, 5º–35 (provimento e vacância), 40–115 (direitos/vantagens), 116–142 (regime disciplinar), 183–231 (seguridade) e 236–242.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l8112cons.htm',
    offlineExcerpt: 'Art. 8º São formas de provimento de cargo público: I - nomeação; II - promoção; V - readaptação; VI - reversão; VII - aproveitamento; VIII - reintegração; IX - recondução. Art. 13 § 1º A posse ocorrerá no prazo de trinta dias contados da publicação do ato de provimento.',
    offlineChapters: [
      { title: 'Provimento, Posse e Exercício (Arts. 5º a 32)', content: 'Formas de provimento: Nomeação (única originária), Promoção, Readaptação, Reversão, Aproveitamento, Reintegração e Recondução. Posse em 30 dias da publicação (não tomou posse = ato sem efeito). Exercício em 15 dias da posse (não entrou em exercício = exoneração de ofício). Estágio probatório avalia assiduidade, disciplina, capacidade de iniciativa, produtividade e responsabilidade.' },
      { title: 'Vacância, Direitos e Vantagens (Arts. 33 a 115)', content: 'Vacância: exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento. Indenizações (não incorporam): ajuda de custo, diárias, transporte e auxílio-moradia. Ausências sem prejuízo (art. 97): 1 dia doação de sangue, até 2 dias alistamento eleitoral, 8 dias casamento ou luto.' },
      { title: 'Regime Disciplinar e Penalidades (Arts. 116 a 142)', content: 'Penalidades: advertência (prescreve em 180d), suspensão até 90d (prescreve em 2 anos; conversível em multa de 50%/dia permanecendo em serviço), demissão, cassação de aposentadoria/disponibilidade e destituição de cargo em comissão/função (prescrevem em 5 anos). Instâncias civil, penal e administrativa são independentes; só absolvição criminal por inexistência do fato ou negativa de autoria afasta a esfera administrativa.' },
    ],
  },
  {
    id: 'book-1171',
    subjectId: 'cidadania',
    title: 'Decreto nº 1.171/1994 — Código de Ética Profissional do Serviço Público',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Texto integral exigido no tópico 2.1 de Cidadania: Regras Deontológicas, Principais Deveres, Vedações e Comissões de Ética.',
    url: 'https://www.planalto.gov.br/ccivil_03/decreto/d1171.htm',
    offlineExcerpt: 'XXII - A pena aplicável ao servidor público pela Comissão de Ética é a de censura e sua fundamentação constará do respectivo parecer, assinado por todos os seus integrantes, com ciência do faltoso.',
    offlineChapters: [
      { title: 'Regras Deontológicas Essenciais', content: 'A dignidade, o decoro, o zelo, a eficácia e a consciência dos princípios morais são primados maiores. O servidor nunca decide apenas entre legal e ilegal, mas principalmente entre honesto e desonesto. A função pública integra-se à vida particular. Deixar qualquer cidadão em fila à espera de solução constitui grave dano moral.' },
      { title: 'Vedações e Comissão de Ética', content: 'É vedado usar cargo para obter favorecimento, retirar documento/bem sem autorização, apresentar-se embriagado habitualmente ou desviar servidor para interesse particular. A ÚNICA pena aplicada pela Comissão de Ética é a CENSURA, por parecer fundamentado assinado por todos os integrantes.' },
    ],
  },
  {
    id: 'book-8429',
    subjectId: 'cidadania',
    title: 'Lei nº 8.429/1992 — Lei de Improbidade Administrativa (atualizada pela Lei 14.230/2021)',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Disposições gerais, exigência de dolo específico, espécies de atos de improbidade (arts. 9º, 10 e 11), sanções e prescrição.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l8429.htm',
    offlineExcerpt: 'Art. 1º § 1º Consideram-se atos de improbidade administrativa as condutas dolosas tipificadas nos arts. 9º, 10 e 11 desta Lei, ressalvados tipos previstos em leis especiais.',
    offlineChapters: [
      { title: 'Dolo Específico e Espécies de Improbidade', content: 'Após a Lei nº 14.230/2021, não existe improbidade culposa: exige-se dolo específico. Art. 9º (Enriquecimento ilícito — rol exemplificativo, suspensão política até 14 anos); Art. 10 (Prejuízo ao erário — rol exemplificativo, suspensão política até 12 anos); Art. 11 (Princípios — rol TAXATIVO, sem suspensão de direitos políticos). Prescrição: 8 anos da ocorrência do fato.' },
    ],
  },
  {
    id: 'book-14133',
    subjectId: 'orcamentaria_financeira',
    title: 'Lei nº 14.133/2021 — Nova Lei de Licitações e Contratos Administrativos',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Cobrada em Gestão Orçamentária/Financeira e Logística: planejamento (PCA, ETP, TR), modalidades, critérios de julgamento, SRP, contratos, reajustes e repactuações.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14133.htm',
    offlineExcerpt: 'Art. 28. São modalidades de licitação: I - pregão; II - concorrência; III - concurso; IV - leilão; V - diálogo competitivo.',
    offlineChapters: [
      { title: 'Fase Preparatória e Modalidades', content: 'Planejamento rigoroso: Plano de Contratações Anual (PCA), Estudo Técnico Preliminar (ETP), Termo de Referência (TR) e pesquisa de preços. Cinco modalidades: Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo. Procedimentos auxiliares: credenciamento, pré-qualificação, PMI, SRP e registro cadastral.' },
      { title: 'Gestão Financeira de Contratos', content: 'Reajuste (índice pré-fixado após 12 meses), Repactuação (serviços contínuos com dedicação exclusiva de mão de obra conforme convenção coletiva) e Revisão/Reequilíbrio (fato imprevisível/caso fortuito a qualquer tempo).' },
    ],
  },
  {
    id: 'book-lrf',
    subjectId: 'orcamentaria_financeira',
    title: 'Lei Complementar nº 101/2000 — Lei de Responsabilidade Fiscal (LRF)',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Princípios da gestão fiscal responsável, RCL, limites de despesa com pessoal, dívida pública, transparência, RREO e RGF.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp101.htm',
    offlineExcerpt: 'Art. 19. Para os fins do disposto no caput do art. 169 da Constituição, a despesa total com pessoal, em cada período de apuração e em cada ente da Federação, não poderá exceder os percentuais da receita corrente líquida: I - União: 50%.',
  },
  {
    id: 'book-lc179',
    subjectId: 'orcamentaria_financeira',
    title: 'Lei Complementar nº 179/2021 — Autonomia do Banco Central do Brasil',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Objetivos do BCB, mandatos fixos não coincidentes da Diretoria e autonomia técnica, operacional, administrativa e financeira.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp179.htm',
    offlineExcerpt: 'Art. 6º O Banco Central do Brasil é autarquia de natureza especial caracterizada pela ausência de vinculação a Ministério, de tutela ou de subordinação hierárquica, pela autonomia técnica, operacional, administrativa e financeira...',
  },
  {
    id: 'book-lgpd',
    subjectId: 'tecnologia',
    title: 'Lei nº 13.709/2018 — Lei Geral de Proteção de Dados Pessoais (LGPD)',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Fundamentos, princípios (art. 6º), bases legais, dados pessoais sensíveis, agentes de tratamento e segurança/boas práticas.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm',
    offlineExcerpt: 'Art. 6º As atividades de tratamento de dados pessoais deverão observar a boa-fé e os seguintes princípios: finalidade, adequação, necessidade, livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação e responsabilização.',
  },
  {
    id: 'book-mto',
    subjectId: 'orcamentaria_financeira',
    title: 'Manual Técnico de Orçamento (MTO) & MCASP — Tesouro Nacional',
    author: 'Ministério do Planejamento e Orçamento / STN (Gratuito)',
    type: 'manual_oficial',
    description: 'Referência oficial do Governo Federal para classificações orçamentárias, PPA/LDO/LOA, créditos adicionais, estágios da despesa e demonstrações contábeis aplicadas ao setor público.',
    url: 'https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/manuais',
    offlineExcerpt: 'Regime Orçamentário (Art. 35 Lei 4.320/64): pertencem ao exercício financeiro as receitas nele arrecadadas (caixa) e as despesas nele legalmente empenhadas (competência orçamentária). Regime Patrimonial (MCASP): competência integral para VPA e VPD.',
  },
  {
    id: 'book-governanca',
    subjectId: 'gestao_publica',
    title: 'Guia da Política de Governança Pública — Casa Civil & TCU',
    author: 'Governo Federal / Tribunal de Contas da União (Gratuito)',
    type: 'manual_oficial',
    description: 'Manual oficial de governança pública (Decreto nº 9.203/2017): liderança, estratégia, controle, gestão de riscos e entrega de valor público.',
    url: 'https://portal.tcu.gov.br/governanca/governancapublica/',
    offlineExcerpt: 'Governança no setor público compreende essencialmente os mecanismos de liderança, estratégia e controle postos em prática para avaliar, direcionar e monitorar a atuação da gestão, com vistas à condução de políticas públicas.',
  },
  {
    id: 'book-enap',
    subjectId: 'gestao_pessoas',
    title: 'Catálogo Gratuito EV.G / ENAP — Gestão de Pessoas, Logística e Ética',
    author: 'Escola Nacional de Administração Pública (Gratuito com PDF)',
    type: 'livro_referencia',
    description: 'Apostilas e cursos abertos oficiais da ENAP sobre Gestão de Pessoas no Setor Público, Administração de Materiais/Patrimônio, Gestão de Riscos e Atendimento ao Cidadão.',
    url: 'https://www.escolavirtual.gov.br/',
    offlineExcerpt: 'A Gestão por Competências no setor público integra Conhecimentos (saber), Habilidades (saber fazer) e Atitudes (querer fazer) para alinhar o desenvolvimento das equipes aos objetivos estratégicos institucionais.',
  },
  {
    id: 'book-redacao-manual',
    subjectId: 'redacao',
    title: 'Manual de Redação da Presidência da República (3ª Edição)',
    author: 'Presidência da República (Gratuito — Domínio Público)',
    type: 'manual_oficial',
    description: 'Referência oficial para clareza, concisão, coesão, formalidade, impessoalidade e padrão culto da língua portuguesa cobrado pela FGV.',
    url: 'https://www.gov.br/planalto/pt-br/centrais-de-conteudo/publicacoes/manual-de-redacao-da-presidencia-da-republica',
    offlineExcerpt: 'Atributos da redação oficial e culta: clareza, precisão, objetividade, concisão, coesão, coerência, impessoalidade, formalidade e padronização.',
  },
];

export const INITIAL_VIDEOS: VideoLesson[] = [
  // Língua Portuguesa (10 aulas)
  { id: 'vid-pt-1', youtubeId: '8D7F72jNOlo', subjectId: 'portugues', title: 'Questões de Língua Portuguesa | Banca FGV', channel: 'Concursos FGV', topicTag: 'Estilo FGV', durationHint: 'Aula completa' },
  { id: 'vid-pt-2', youtubeId: '3pWhK20lS8Q', subjectId: 'portugues', title: 'Língua Portuguesa FGV — Teoria e Questões (Prof. Arnaldo Filho)', channel: 'Prof. Arnaldo Filho', topicTag: 'Teoria & Questões', durationHint: 'Aula completa' },
  { id: 'vid-pt-3', youtubeId: 'pH1xpxOW1ow', subjectId: 'portugues', title: 'Como Dominar o Português da Banca FGV — Prof. Sidney Martins', channel: 'Sidney Martins', topicTag: 'Estratégia FGV', durationHint: 'Aulão' },
  { id: 'vid-pt-4', youtubeId: 'nKal-zkSBzQ', subjectId: 'portugues', title: 'Papirando o Português (FGV) — Interpretação e Compreensão', channel: 'Focus Concursos', topicTag: 'Interpretação', durationHint: 'Aula completa' },
  { id: 'vid-pt-5', youtubeId: 'UsopbpNXIMo', subjectId: 'portugues', title: 'Regência Verbal e Nominal — Banca FGV', channel: 'Português FGV', topicTag: 'Regência FGV', durationHint: 'Aula prática' },
  { id: 'vid-pt-6', youtubeId: 'loDHZHkLK28', subjectId: 'portugues', title: 'Concursos 2026: Regência, Crase e Concordância', channel: 'Português Concursos', topicTag: 'Crase & Concordância', durationHint: 'Aulão 2026' },
  { id: 'vid-pt-7', youtubeId: 'bc_FN4uwq5I', subjectId: 'portugues', title: 'Crase — Língua Portuguesa (Banca FGV)', channel: 'Português FGV', topicTag: 'Crase FGV', durationHint: 'Aula completa' },
  { id: 'vid-pt-8', youtubeId: 'Y5ChEVWOWRk', subjectId: 'portugues', title: 'Revisão de Regência Verbal e Nominal para Concursos', channel: 'Revisão Português', topicTag: 'Regência', durationHint: 'Revisão' },
  { id: 'vid-pt-9', youtubeId: 'GEfaIe7n3jw', subjectId: 'portugues', title: 'Exercícios de Crase — Banca FGV (Prof. Pamba)', channel: 'Prof. Pamba', topicTag: 'Questões Crase', durationHint: 'Exercícios FGV' },
  { id: 'vid-pt-10', youtubeId: 'hI1rHY_aKJg', subjectId: 'portugues', title: 'Crase para a Banca FGV — Pablo Jamilk', channel: 'Pablo Jamilk', topicTag: 'Crase FGV', durationHint: 'Aula completa' },

  // RLM & Matemática Financeira (6 aulas)
  { id: 'vid-rlm-1', youtubeId: 'U_ieL-a8pfo', subjectId: 'rlm', title: 'Gabaritando Raciocínio Lógico com Questões da Banca FGV', channel: 'Faz Questão Concursos', topicTag: 'Lógica FGV', durationHint: 'Aula completa' },
  { id: 'vid-rlm-2', youtubeId: 'qt1NCSeqVmo', subjectId: 'rlm', title: 'Matemática Financeira FGV — Juros, Taxas e Equivalência', channel: 'Simplifica Concursos', topicTag: 'Mat. Financeira', durationHint: 'Aula objetiva' },
  { id: 'vid-rlm-3', youtubeId: 'ZdzI0In62tc', subjectId: 'rlm', title: 'Raciocínio Lógico para FGV: Diagramas Lógicos', channel: 'Prof. Michel Vargas', topicTag: 'Diagramas Lógicos', durationHint: 'Aula completa' },
  { id: 'vid-rlm-4', youtubeId: 'qt9c5rWE73c', subjectId: 'rlm', title: 'Relações Lógicas, Sequências e Orientação Espacial e Temporal', channel: 'Simplifica Concursos', topicTag: 'Sequências', durationHint: 'Aula objetiva' },
  { id: 'vid-rlm-5', youtubeId: 'MLKCq1rJaIY', subjectId: 'rlm', title: 'Aulão de Raciocínio Lógico Matemático — Banca FGV', channel: 'Bizutemática', topicTag: 'Revisão FGV', durationHint: 'Aulão' },
  { id: 'vid-rlm-6', youtubeId: 's9Nrck5WluY', subjectId: 'rlm', title: 'Tabela Price e Sistemas de Amortização: Questões Resolvidas', channel: 'Matemática Financeira', topicTag: 'SAC & Price', durationHint: 'Questões resolvidas' },

  // Letramento em Tecnologia / Informática (16 aulas — reforço máximo BD, SQL, Normalização, Segurança, LGPD e IA)
  { id: 'vid-tec-1', youtubeId: 'LaJ3M65pb_o', subjectId: 'tecnologia', title: 'Banco de Dados para Concursos — Conceitos e Arquitetura', channel: 'Concursos TI', topicTag: 'Banco de Dados', durationHint: 'Aula completa' },
  { id: 'vid-tec-2', youtubeId: 'NkDcU4jQrTU', subjectId: 'tecnologia', title: 'Aula sobre SQL (Banco de Dados) para Concursos', channel: 'TI para Concursos', topicTag: 'Linguagem SQL', durationHint: 'DDL/DML + Questões' },
  { id: 'vid-tec-3', youtubeId: 'aa20TRygT7U', subjectId: 'tecnologia', title: 'Curso de Banco de Dados para Concursos Públicos — Prof. Emannuelle Gouveia', channel: 'Estratégia Concursos', topicTag: 'Modelagem & SGBD', durationHint: 'Curso completo' },
  { id: 'vid-tec-4', youtubeId: 'pCOTqQ7iT-4', subjectId: 'tecnologia', title: 'Segurança da Informação: Pilares, Gestão de Riscos e O Que Mais Cai', channel: 'Concursos TI', topicTag: 'Segurança da Info', durationHint: 'Aula completa' },
  { id: 'vid-tec-5', youtubeId: 'waYFn3LUeHE', subjectId: 'tecnologia', title: 'Inteligência Artificial e Aprendizado de Máquina — Prof. Emannuelle Gouveia', channel: 'Estratégia Concursos', topicTag: 'IA & Machine Learning', durationHint: 'Reta final' },
  { id: 'vid-tec-6', youtubeId: 'HrPiaVrBXdY', subjectId: 'tecnologia', title: 'TI para Concursos | Introdução à Inteligência Artificial', channel: 'TI para Concursos', topicTag: 'Fundamentos IA', durationHint: 'Aula completa' },
  { id: 'vid-tec-7', youtubeId: '-LZTk67WWQ8', subjectId: 'tecnologia', title: 'Banco de Dados Relacional: Normalização (1FN, 2FN e 3FN)', channel: 'Banco de Dados TI', topicTag: 'Normalização 1FN-3FN', durationHint: 'Aula prática' },
  { id: 'vid-tec-8', youtubeId: 'ADbEEeTd0qA', subjectId: 'tecnologia', title: 'Normalização de Dados — 1FN, 2FN e 3FN (Exemplos Concretos)', channel: 'Modelagem de Dados', topicTag: 'Normalização', durationHint: 'Aula completa' },
  { id: 'vid-tec-9', youtubeId: 'c_WGssorPYc', subjectId: 'tecnologia', title: 'Normalização de Banco de Dados — 1FN, 2FN e 3FN (Prof. Daniel Maia)', channel: 'Prof. Daniel Maia', topicTag: 'Formas Normais', durationHint: 'Aula completa' },
  { id: 'vid-tec-10', youtubeId: 'Kd1yqYjylCg', subjectId: 'tecnologia', title: 'Curso Completo de Modelagem de Bancos de Dados com Projeto', channel: 'Modelagem & DER', topicTag: 'DER & Chaves PK/FK', durationHint: 'Curso completo' },
  { id: 'vid-tec-11', youtubeId: 'hnx-wS3i1TY', subjectId: 'tecnologia', title: 'Lei Geral de Proteção de Dados (LGPD — Lei 13.709/2018)', channel: 'LGPD Concursos', topicTag: 'LGPD', durationHint: 'Aula completa' },
  { id: 'vid-tec-12', youtubeId: 'hjnd-8AZtMI', subjectId: 'tecnologia', title: 'LGPD para Concursos (Lei 13.709/18) — Prof. Herbert Almeida', channel: 'Prof. Herbert Almeida', topicTag: 'LGPD Parte 1', durationHint: 'Aula completa' },
  { id: 'vid-tec-13', youtubeId: 'ci8lLCtoiHk', subjectId: 'tecnologia', title: 'LGPD para Concursos — Parte 2 (Agentes, Bases e Sanções)', channel: 'Prof. Herbert Almeida', topicTag: 'LGPD Parte 2', durationHint: 'Aula completa' },
  { id: 'vid-tec-14', youtubeId: 'rjFgOpCwjoM', subjectId: 'tecnologia', title: 'Curso de LGPD Direto ao Ponto — Prof. Paulo Sousa', channel: 'Prof. Paulo Sousa', topicTag: 'LGPD Esquematizada', durationHint: 'Curso direto' },
  { id: 'vid-tec-15', youtubeId: '3SDG-CJBwXA', subjectId: 'tecnologia', title: 'LGPD Aplicada à Administração Pública (Lei 13.709/2018)', channel: 'Direito Digital', topicTag: 'LGPD Setor Público', durationHint: 'Aula completa' },
  { id: 'vid-tec-16', youtubeId: '_z1lW9UzF5Y', subjectId: 'tecnologia', title: 'Segurança da Informação: Malwares, Phishing, Backup, Criptografia e Assinatura Digital', channel: 'TI para Concursos', topicTag: 'Criptografia & Malware', durationHint: 'Revisão completa' },

  // Cidadania & Ética (4 aulas)
  { id: 'vid-cid-1', youtubeId: 't6hY4A7gCqw', subjectId: 'cidadania', title: 'Decreto 1.171/94 na Prática: Tudo que Cai em Prova (Ética)', channel: 'Concursos Públicos', topicTag: 'Decreto 1.171/94', durationHint: 'Aula completa' },
  { id: 'vid-cid-2', youtubeId: 'KBB1p1IXFf4', subjectId: 'cidadania', title: 'Decreto 1.171/94 — Código de Ética Atualizado', channel: 'Prof. Guilherme de Luca', topicTag: 'Código de Ética', durationHint: 'Aula completa' },
  { id: 'vid-cid-3', youtubeId: 'pc8eZwQyv9U', subjectId: 'cidadania', title: 'Aula Completa — Lei de Improbidade Administrativa (Lei 8.429/92)', channel: 'Direito Administrativo', topicTag: 'Lei 8.429/92', durationHint: 'Aula completa' },
  { id: 'vid-cid-4', youtubeId: 'aijSNepZW9U', subjectId: 'cidadania', title: 'Ética e Lei 8.112/90 — Questões FGV', channel: 'Questões FGV', topicTag: 'Regime Disciplinar', durationHint: 'Questões' },

  // Direito Constitucional e Administrativo / Legislação (11 aulas — reforço Atos, Poderes, CF/88 e Lei 8.112)
  { id: 'vid-dir-1', youtubeId: '1ZMIAVX-abI', subjectId: 'direito', title: 'Curso Completo de Direito Constitucional — Direto ao Ponto', channel: 'Constitucional Sem Complicação', topicTag: 'CF/88 Completa', durationHint: 'Curso completo' },
  { id: 'vid-dir-2', youtubeId: 'YNn2K6VMS68', subjectId: 'direito', title: 'Direito Constitucional — Princípios Fundamentais (Arts. 1º a 4º)', channel: 'Direito Constitucional', topicTag: 'Princípios CF/88', durationHint: 'Aula completa' },
  { id: 'vid-dir-3', youtubeId: 'iUAN_M8Htc0', subjectId: 'direito', title: 'Aula Completa: Lei 8.112/90 Atualizada (Regime Jurídico Único)', channel: 'Legislação Federal', topicTag: 'Lei 8.112/90', durationHint: 'Aula completa' },
  { id: 'vid-dir-4', youtubeId: 'Eh3Vz649T08', subjectId: 'direito', title: 'Esquematizando Direito Administrativo — Prof. Thallius Moraes', channel: 'Prof. Thallius Moraes', topicTag: 'Dir. Administrativo', durationHint: 'Aula esquematizada' },
  { id: 'vid-dir-5', youtubeId: 'TprXbKOQBoo', subjectId: 'direito', title: 'Agentes Públicos — Direito Administrativo para Concursos', channel: 'Direito Administrativo', topicTag: 'Agentes Públicos', durationHint: 'Aula completa' },
  { id: 'vid-dir-6', youtubeId: 'm_ow9DvIb9k', subjectId: 'direito', title: 'Atos Administrativos: Requisitos (COFIFOMO), Atributos (PATI), Anulação e Revogação', channel: 'Direito Administrativo', topicTag: 'Atos Administrativos', durationHint: 'Aula completa' },
  { id: 'vid-dir-7', youtubeId: 'xXS3QU-I79A', subjectId: 'direito', title: 'Atos Administrativos — Aula Completa (Teoria + Questões)', channel: 'Concursos Direito', topicTag: 'Atos + Questões', durationHint: 'Aula completa' },
  { id: 'vid-dir-8', youtubeId: 'S5gLQkG0miY', subjectId: 'direito', title: 'Aula Completa de Atos Administrativos — Direito Administrativo', channel: 'Direito Administrativo', topicTag: 'Atos Administrativos', durationHint: 'Aula completa' },
  { id: 'vid-dir-9', youtubeId: 'WQMwGFje3NE', subjectId: 'direito', title: 'Poderes e Atos Administrativos — Resumo Completo (Prof. Herbert Almeida)', channel: 'Prof. Herbert Almeida', topicTag: 'Poderes & Atos', durationHint: 'Resumo completo' },
  { id: 'vid-dir-10', youtubeId: 'zrbSAQecQrY', subjectId: 'direito', title: 'Atos Administrativos Esquematizados — Prof. Flávia Campos', channel: 'Prof. Flávia Campos', topicTag: 'Atos Administrativos', durationHint: 'Aula esquematizada' },
  { id: 'vid-dir-11', youtubeId: '0Rrk5t5nepQ', subjectId: 'direito', title: 'Atos Administrativos: Revisão Completa em Uma Aula', channel: 'Revisão Direito Adm', topicTag: 'Revisão Atos', durationHint: 'Revisão rápida' },

  // Gestão Pública (4 aulas)
  { id: 'vid-gp-1', youtubeId: 'YnWn3rsAmYI', subjectId: 'gestao_publica', title: 'Gestão Pública — Teoria Completa para Gabaritar', channel: 'Administração Pública', topicTag: 'Teoria Completa', durationHint: 'Aula completa' },
  { id: 'vid-gp-2', youtubeId: '-nqZPjmTuNc', subjectId: 'gestao_publica', title: 'Curso de Gestão Pública — Direto ao Ponto (Prof. Elisabete Moreira)', channel: 'Prof. Elisabete Moreira', topicTag: 'Gestão Pública', durationHint: 'Curso direto' },
  { id: 'vid-gp-3', youtubeId: 'FCHp8KUKmvc', subjectId: 'gestao_publica', title: 'Administração Pública para Concursos (Aula Completa)', channel: 'Administração Pública', topicTag: 'Estado & Governo', durationHint: 'Aula completa' },
  { id: 'vid-gp-4', youtubeId: 'bNwthZ3Wskg', subjectId: 'gestao_publica', title: 'Administração Pública: Modelos e Novas Tendências', channel: 'Administração Geral', topicTag: 'Governança', durationHint: 'Aula completa' },

  // Gestão de Pessoas (7 aulas — reforço Avaliação de Desempenho & TD&E)
  { id: 'vid-gpe-1', youtubeId: 'SjRwcFlFKb8', subjectId: 'gestao_pessoas', title: 'Questões FGV — Gestão de Pessoas para Concursos', channel: 'Administração FGV', topicTag: 'Questões FGV', durationHint: 'Resolução FGV' },
  { id: 'vid-gpe-2', youtubeId: 'Ibpyldtqe8o', subjectId: 'gestao_pessoas', title: 'Administração Pública e Gestão de Pessoas para Concursos', channel: 'Gestão de Pessoas', topicTag: 'Modelos & RH', durationHint: 'Aula completa' },
  { id: 'vid-gpe-3', youtubeId: 'feCLVDsVQYw', subjectId: 'gestao_pessoas', title: 'Gestão de Pessoas — Treinamento e Desenvolvimento (TD&E)', channel: 'Gestão de Pessoas', topicTag: 'TD&E', durationHint: 'Aula completa' },
  { id: 'vid-gpe-4', youtubeId: 'ZbFbgBdFGhI', subjectId: 'gestao_pessoas', title: 'FGV: Gestão de Pessoas — Métodos de Avaliação de Desempenho', channel: 'Administração FGV', topicTag: 'Avaliação Desempenho', durationHint: 'Foco FGV' },
  { id: 'vid-gpe-5', youtubeId: 'NgIWZfOrZ0o', subjectId: 'gestao_pessoas', title: 'Gestão de Desempenho (O Que Mais Cai em Concursos)', channel: 'Administração', topicTag: 'Desempenho', durationHint: 'Aula objetiva' },
  { id: 'vid-gpe-6', youtubeId: 'jEZ7mcdBow4', subjectId: 'gestao_pessoas', title: 'Treinamento, Desenvolvimento e Educação (TD&E) — Aula Completa', channel: 'RH Concursos', topicTag: 'Kirkpatrick & TD&E', durationHint: 'Aula completa' },
  { id: 'vid-gpe-7', youtubeId: 'fZnZ63dpRIY', subjectId: 'gestao_pessoas', title: 'Gestão de Desempenho x Avaliação de Desempenho (Diferenças-Chave)', channel: 'Administração Pública', topicTag: 'Desempenho', durationHint: 'Aula objetiva' },

  // Gestão Logística e Patrimonial (4 aulas)
  { id: 'vid-log-1', youtubeId: 'WSzViE4JOy8', subjectId: 'logistica_patrimonial', title: 'Aula Completa de Noções de Administração de Materiais', channel: 'TEC Concursos', topicTag: 'Admin. Materiais', durationHint: 'Aula completa' },
  { id: 'vid-log-2', youtubeId: 'FWlLRhzlocs', subjectId: 'logistica_patrimonial', title: 'Administração de Materiais — Prof. Ricardo Campanario', channel: 'Estratégia Concursos', topicTag: 'Estoques & ABC', durationHint: 'Aula completa' },
  { id: 'vid-log-3', youtubeId: 'ES0P0-dN4Kk', subjectId: 'logistica_patrimonial', title: 'Gestão Patrimonial para Concursos', channel: 'Administração', topicTag: 'Patrimônio', durationHint: 'Aula completa' },
  { id: 'vid-log-4', youtubeId: 'Xp-8sBopWl8', subjectId: 'logistica_patrimonial', title: 'Administração de Patrimônio, Materiais e Logística', channel: 'Concursos Públicos', topicTag: 'Logística & Patrimônio', durationHint: 'Revisão' },

  // Gestão Orçamentária e Financeira (5 aulas)
  { id: 'vid-gof-1', youtubeId: 'UF5vhHLvXbg', subjectId: 'orcamentaria_financeira', title: 'AFO para Concursos: PPA, LDO e LOA — Resumo Completo', channel: 'Diego Jacques', topicTag: 'PPA / LDO / LOA', durationHint: 'Resumo completo' },
  { id: 'vid-gof-2', youtubeId: '4r8e_bg_whU', subjectId: 'orcamentaria_financeira', title: 'PPA, LDO e LOA em 1 Aula', channel: 'Diego Jacques', topicTag: 'Ciclo Orçamentário', durationHint: 'Aula intensiva' },
  { id: 'vid-gof-3', youtubeId: 'Pecf9lc-UGo', subjectId: 'orcamentaria_financeira', title: 'Nova Lei de Licitações e Contratos — Lei 14.133/2021 Esquematizada', channel: 'Licitações & Contratos', topicTag: 'Lei 14.133/2021', durationHint: 'Aula completa' },
  { id: 'vid-gof-4', youtubeId: '2TUR6tDnVcQ', subjectId: 'orcamentaria_financeira', title: 'Lei de Responsabilidade Fiscal (LC 101/2000) do Zero — Prof. Gabriela Zavadinack', channel: 'AFO & LRF', topicTag: 'LRF (LC 101/00)', durationHint: 'Aula completa' },
  { id: 'vid-gof-5', youtubeId: 'RFMOSmqsz8A', subjectId: 'orcamentaria_financeira', title: 'Noções de AFO e Orçamento Público — Prof. Luciana Marinho', channel: 'Estratégia Concursos', topicTag: 'AFO Completa', durationHint: 'Hora da verdade' },

  // Segurança Institucional (4 aulas)
  { id: 'vid-seg-1', youtubeId: 'TQ4yQXdSCxs', subjectId: 'seguranca_institucional', title: 'Curso de Segurança Institucional para Concursos — Prof. Alexandre Herculano', channel: 'Estratégia Concursos', topicTag: 'Seg. Institucional', durationHint: 'Curso completo' },
  { id: 'vid-seg-2', youtubeId: 'IPtSYbuicLI', subjectId: 'seguranca_institucional', title: 'Conceitos de Segurança Institucional — Wilson Garcia', channel: 'Segurança Institucional', topicTag: 'Conceitos & Crises', durationHint: 'Aula completa' },
  { id: 'vid-seg-3', youtubeId: 'eDfnWmZD8ps', subjectId: 'seguranca_institucional', title: 'Segurança da Informação: Gestão de Riscos', channel: 'Foco no Concurso', topicTag: 'Gestão de Riscos', durationHint: 'Aula completa' },
  { id: 'vid-seg-4', youtubeId: 'im-sJkT7sag', subjectId: 'seguranca_institucional', title: 'Fundamentos de Gestão de Riscos e NBR ISO 31.000', channel: 'Gestão de Riscos', topicTag: 'ISO 31000', durationHint: 'Aula especial' },

  // Prova Discursiva / Redação FGV (3 aulas)
  { id: 'vid-red-1', youtubeId: 'cRSqJhj19xs', subjectId: 'redacao', title: 'Como Argumentar com a Banca FGV na Redação', channel: 'Redação FGV', topicTag: 'Argumentação FGV', durationHint: 'Aula estratégica' },
  { id: 'vid-red-2', youtubeId: 'WuRGmM1RMFM', subjectId: 'redacao', title: 'Modelo Nota Máxima de Redação | Banca FGV', channel: 'Redação para Concursos', topicTag: 'Estrutura Nota 10', durationHint: 'Análise de modelo' },
  { id: 'vid-red-3', youtubeId: 'b-FdNpgGlKQ', subjectId: 'redacao', title: 'Redação e Discursivas para Concursos — Prof. Adriana Figueiredo', channel: 'Prof. Adriana Figueiredo', topicTag: 'Minicurso Discursiva', durationHint: 'Minicurso' },
];
