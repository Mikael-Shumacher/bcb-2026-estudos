import { BookResource, StudyArticle, VideoLesson } from '../types';
import { GENERAL_DETAILED_GUIDES } from './detailedGuidesPart1';
import { SPECIFIC_DETAILED_GUIDES } from './detailedGuidesPart2';
import { EXTRA_DETAILED_GUIDES } from './extraGuides';
import { EXTRA_DETAILED_GUIDES_PART2 } from './extraGuidesPart2';
import { EXTRA_DETAILED_GUIDES_PART3 } from './extraGuidesPart3';
import { IBGE_RECENSEADOR_GUIDES } from './ibgeRecenseadorGuides';
import { IPREV_VERTICALIZED_GUIDES } from './iprevVerticalizedProgram';
import { BCB_DEEP_PORTUGUES_RLM } from './bcbDeepPortuguesRlm';
import { BCB_DEEP_TECNOLOGIA_CIDADANIA } from './bcbDeepTecnologiaCidadania';
import { BCB_DEEP_DIREITO_GESTAO } from './bcbDeepDireitoGestao';
import { BCB_DEEP_LOGISTICA_ORC_SEG } from './bcbDeepLogisticaOrcSeg';
import { IPREV_DEEP_PORTUGUES } from './iprevDeepPortugues';
import { IPREV_DEEP_MATEMATICA } from './iprevDeepMatematica';
import { IPREV_DEEP_MARANHAO } from './iprevDeepMaranhao';
import { IPREV_DEEP_TECNOLOGIA } from './iprevDeepTecnologia';
import { IPREV_DEEP_ESPECIFICOS } from './iprevDeepEspecificos';
import type { IbgeDeepContentMap } from './ibgeDeepTypes';
import { IBGE_TOPIC_VIDEOS } from './ibgeTopicVideos';
import { BCB_TOPIC_VIDEOS } from './bcbTopicVideos';
import { IPREV_TOPIC_VIDEOS } from './iprevTopicVideos';

/**
 * Conteúdo aprofundado por tópico do BCB (45 tópicos) e do IPREV-MA
 * (87 tópicos), no mesmo padrão do IBGE: seções específicas, glossário,
 * exemplo estilo prova resolvido, pegadinha da banca e 4 atividades de
 * fixação com gabarito comentado. Fica neste módulo (chunk preguiçoso da
 * biblioteca) para não pesar o bundle inicial.
 */
const DEEP_CONTENT_BY_TOPIC: IbgeDeepContentMap = {
  ...BCB_DEEP_PORTUGUES_RLM,
  ...BCB_DEEP_TECNOLOGIA_CIDADANIA,
  ...BCB_DEEP_DIREITO_GESTAO,
  ...BCB_DEEP_LOGISTICA_ORC_SEG,
  ...IPREV_DEEP_PORTUGUES,
  ...IPREV_DEEP_MATEMATICA,
  ...IPREV_DEEP_MARANHAO,
  ...IPREV_DEEP_TECNOLOGIA,
  ...IPREV_DEEP_ESPECIFICOS,
};

function withDeepContent(article: StudyArticle): StudyArticle {
  const deep = article.topicId ? DEEP_CONTENT_BY_TOPIC[article.topicId] : undefined;
  if (!deep || article.id !== `guide-${article.topicId}`) return article;
  return {
    ...article,
    readTimeMin: deep.readTimeMin,
    tags: [...article.tags, 'Conteúdo aprofundado', 'Atividades de fixação'],
    sections: deep.sections,
    glossary: deep.glossary,
    concreteExample: deep.concreteExample,
    fgvTrap: deep.trap,
    activities: deep.activities,
  };
}

/**
 * 102 Apostilas Detalhadas Tópico-a-Tópico (Cobertura 100% dos Editais BCB 2026,
 * IBGE Recenseador/APM, IPREV-MA, TJ-MA, MP-MA, TCE-MA, DETRAN-MA, INSS, BB, ENEM, ITA e OAB + Redação).
 * Cada capítulo traz linguagem descomplicada, glossário completo de termos, exemplos concretos,
 * alertas de pegadinhas de banca e atividades interativas pós-leitura.
 */
export const STUDY_ARTICLES: StudyArticle[] = [
  ...GENERAL_DETAILED_GUIDES,
  ...SPECIFIC_DETAILED_GUIDES,
  ...EXTRA_DETAILED_GUIDES,
  ...EXTRA_DETAILED_GUIDES_PART2,
  ...EXTRA_DETAILED_GUIDES_PART3,
  ...IBGE_RECENSEADOR_GUIDES,
  ...IPREV_VERTICALIZED_GUIDES,
].map(withDeepContent);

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
    excludeContestIds: ['iprev-ma-2026'],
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
    excludeContestIds: ['iprev-ma-2026'],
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
    excludeContestIds: ['iprev-ma-2026'],
    title: 'Manual de Redação da Presidência da República (3ª Edição)',
    author: 'Presidência da República (Gratuito — Domínio Público)',
    type: 'manual_oficial',
    description: 'Referência oficial para clareza, concisão, coesão, formalidade, impessoalidade e padrão culto da língua portuguesa cobrado pela FGV.',
    url: 'https://www.gov.br/planalto/pt-br/centrais-de-conteudo/publicacoes/manual-de-redacao-da-presidencia-da-republica',
    offlineExcerpt: 'Atributos da redação oficial e culta: clareza, precisão, objetividade, concisão, coesão, coerência, impessoalidade, formalidade e padronização.',
    offlineChapters: [
      { title: 'Atributos da Redação Oficial e Discursiva FGV', content: 'Clareza (entendimento imediato sem ambiguidade), Concisão (máximo de informação com mínimo de palavras), Impessoalidade (foco no interesse público, sem 1ª pessoa subjetiva), Coesão e Coerência (progressão lógica com conectores precisos).' },
      { title: 'Emprego dos Pronomes de Tratamento e Padrão Culto', content: 'Vossa Excelência / Vossa Senhoria exigem concordância verbal na 3ª pessoa e pronomes possessivos "seu/sua" (nunca "vosso"). Evite clichês, gerundismo e redundâncias ("elo de ligação", "há anos atrás").' },
    ],
  },
  {
    id: 'book-4320',
    subjectId: 'orcamentaria_financeira',
    title: 'Lei nº 4.320/1964 — Normas Gerais de Direito Financeiro e Orçamento Público',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Base clássica de AFO: exercício financeiro, regimes contábeis (art. 35), créditos adicionais (arts. 40–46), empenho/liquidação/pagamento (arts. 58–65) e restos a pagar.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l4320.htm',
    offlineExcerpt: 'Art. 35. Pertencem ao exercício financeiro: I - as receitas nele arrecadadas; II - as despesas nele legalmente empenhadas.',
    offlineChapters: [
      { title: 'Princípios Orçamentários e Exercício Financeiro', content: 'Exercício financeiro coincide com o ano civil (1º/jan a 31/dez). Unidade, Universalidade e Anualidade (art. 2º). Regime orçamentário misto: caixa para receitas (arrecadadas) e competência para despesas (empenhadas).' },
      { title: 'Créditos Adicionais (Arts. 40 a 46)', content: 'Suplementares (reforço de dotação), Especiais (despesa nova sem dotação) e Extraordinários (urgência/imprevisibilidade — guerra, comoção, calamidade). Fontes (art. 43): superávit financeiro, excesso de arrecadação, anulação de dotações e operações de crédito.' },
      { title: 'Estágios da Despesa e Restos a Pagar', content: 'Empenho (art. 58 — ordinário, estimativa, global), Liquidação (art. 63 — verificação do direito do credor) e Pagamento (art. 64 — ordem bancária). Restos a Pagar: processados (liquidados) e não processados (ainda não liquidados em 31/12).' },
    ],
  },
  {
    id: 'book-9784',
    subjectId: 'direito',
    excludeContestIds: ['iprev-ma-2026'],
    title: 'Lei nº 9.784/1999 — Processo Administrativo no Âmbito da Administração Federal',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Princípios do processo administrativo, competência, delegação e avocação, impedimento/suspeição, anulação/revogação/convalidação (arts. 53–55) e prazo decadencial de 5 anos.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l9784.htm',
    offlineExcerpt: 'Art. 54. O direito da Administração de anular os atos administrativos de que decorram efeitos favoráveis para os destinatários decai em cinco anos, salvo comprovada má-fé.',
    offlineChapters: [
      { title: 'Delegação vs. Avocação (Arts. 11 a 15)', content: 'NÃO podem ser objeto de delegação (CE-NO-RA): Competência Exclusiva, edição de atos de caráter Normativo e decisão de Recursos Administrativos. Avocação é temporária, excepcional e por motivos relevantes.' },
      { title: 'Anulação, Revogação e Convalidação (Arts. 53 a 55)', content: 'A Administração deve anular seus próprios atos quando eivados de vício de legalidade e pode revogá-los por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos. Defeitos sanáveis sem lesão ao interesse público nem prejuízo a terceiros podem ser convalidados.' },
    ],
  },
  {
    id: 'book-9373',
    subjectId: 'logistica_patrimonial',
    title: 'Decreto nº 9.373/2018 — Alienação, Cessão, Transferência e Desfazimento de Bens Móveis',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Classificação oficial de bens móveis inservíveis na Administração Federal: ocioso, recuperável, antieconômico e irrecuperável.',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/d9373.htm',
    offlineExcerpt: 'Art. 3º Para que seja considerado inservível, o bem será classificado como: I - ocioso; II - recuperável; III - antieconômico; ou IV - irrecuperável.',
    offlineChapters: [
      { title: 'As 4 Classificações de Bens Inservíveis (Cai Sempre na FGV)', content: 'Ocioso: em perfeitas condições de uso, mas não aproveitado. Recuperável: não está em uso e o custo de recuperação é de até 50% do valor de mercado. Antieconômico: manutenção onerosa ou rendimento precário. Irrecuperável: não pode ser utilizado para o fim a que se destina ou recuperação supera 50% do valor de mercado.' },
    ],
  },
  {
    id: 'book-8159',
    subjectId: 'logistica_patrimonial',
    title: 'Lei nº 8.159/1991 — Política Nacional de Arquivos Públicos e Privados',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Gestão de documentos, Teoria das 3 Idades (corrente, intermediário, permanente), Tabela de Temporalidade e preservação do patrimônio documental.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l8159.htm',
    offlineExcerpt: 'Art. 8º Os documentos públicos são identificados como correntes, intermediários e permanentes. § 3º Os documentos de valor permanente são inalienáveis e imprescritíveis.',
    offlineChapters: [
      { title: 'Teoria das Três Idades Arquivísticas', content: '1ª Idade (Corrente): documentos em curso ou frequentemente consultados, mantidos junto aos setores produtores. 2ª Idade (Intermediário): uso pouco frequente, aguardando eliminação ou recolhimento. 3ª Idade (Permanente): valor histórico, probatório ou informativo — NUNCA são eliminados!' },
      { title: 'Gestão Documental e Tabela de Temporalidade', content: 'A Tabela de Temporalidade define prazos de guarda nas fases corrente e intermediária e determina a destinação final (eliminação mediante autorização da instituição arquivística pública ou guarda permanente).' },
    ],
  },
  {
    id: 'book-certbr',
    subjectId: 'tecnologia',
    title: 'Cartilha de Segurança para Internet — CERT.br / NIC.br',
    author: 'Centro de Estudos, Resposta e Tratamento de Incidentes (Gratuito)',
    type: 'livro_referencia',
    description: 'A referência brasileira mais usada pelas bancas (FGV/Cebraspe) para golpes, phishing, ransomware, criptografia, autenticação em dois fatores (MFA) e backup.',
    url: 'https://cartilha.cert.br/',
    offlineExcerpt: 'Segurança da Informação envolve proteger Confidencialidade, Integridade e Disponibilidade por meio de controles técnicos, processos e conscientização contra engenharia social.',
    offlineChapters: [
      { title: 'Códigos Maliciosos (Malware) sem Confusão', content: 'Vírus: precisa de hospedeiro e execução. Worm: propaga-se automaticamente pela rede sem hospedeiro. Trojan (Cavalo de Troia): disfarça-se de legítimo e abre brecha. Ransomware: criptografa arquivos e exige resgate. Spyware/Keylogger: espiona dados e teclas. Rootkit: oculta invasão com privilégios elevados.' },
      { title: 'Engenharia Social, Criptografia e Backup 3-2-1', content: 'Phishing (e-mail/link falso), Vishing (ligação), Smishing (SMS). Criptografia Simétrica (AES — 1 chave) vs. Assimétrica (RSA — chave pública cifra; chave privada decifra ou assina). Backup 3-2-1: 3 cópias, 2 mídias distintas, 1 cópia offline/fora do local contra ransomware.' },
    ],
  },
  {
    id: 'book-sql-pg',
    subjectId: 'tecnologia',
    excludeContestIds: ['iprev-ma-2026'],
    title: 'Guia Prático de Banco de Dados Relacional, Normalização e SQL Padrão',
    author: 'PostgreSQL Global Development Group / Documentação Aberta',
    type: 'livro_referencia',
    description: 'Referência completa de comandos DDL/DML/DCL, chaves PK/FK, JOINs, agregações (GROUP BY/HAVING), transações ACID e modelagem normalizada.',
    url: 'https://www.postgresql.org/docs/current/tutorial.html',
    offlineExcerpt: 'Ordem lógica de execução SQL: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.',
    offlineChapters: [
      { title: 'Comandos SQL Essenciais (DDL, DML, DCL, TCL)', content: 'DDL (Estrutura): CREATE, ALTER, DROP, TRUNCATE. DML (Dados): SELECT, INSERT, UPDATE, DELETE. DCL (Permissões): GRANT, REVOKE. TCL (Transações ACID): BEGIN, COMMIT, ROLLBACK, SAVEPOINT.' },
      { title: 'Propriedades ACID e Normalização 1FN–3FN', content: 'ACID: Atomicidade (tudo ou nada), Consistência (regras válidas), Isolamento (transações simultâneas não interferem) e Durabilidade (gravado após COMMIT). 1FN: valores atômicos; 2FN: sem dependência parcial da PK composta; 3FN: sem dependência transitiva entre colunas não-chave.' },
    ],
  },
  {
    id: 'book-ia-enap',
    subjectId: 'tecnologia',
    excludeContestIds: ['iprev-ma-2026'],
    title: 'Guia de Inteligência Artificial e IA Generativa no Setor Público',
    author: 'ENAP / TCU / Governo Digital (Domínio Público)',
    type: 'manual_oficial',
    description: 'Fundamentos de Machine Learning, Deep Learning, LLMs, engenharia de prompts, governança algorítmica, alucinações, viés e supervisão humana (human-in-the-loop).',
    url: 'https://www.escolavirtual.gov.br/',
    offlineExcerpt: 'O uso responsável de IA Generativa na Administração Pública exige proteção de dados sigilosos, validação humana obrigatória, mitigação de vieses e transparência decisória.',
    offlineChapters: [
      { title: 'IA, Machine Learning, Deep Learning e LLMs', content: 'IA é o campo amplo. Machine Learning aprende padrões a partir de dados (Supervisionado = rotulado; Não Supervisionado = agrupamento; Reforço = recompensas). Deep Learning usa redes neurais profundas. LLMs (Modelos de Linguagem) geram texto probabilístico por tokens.' },
      { title: 'Riscos Críticos e Boas Práticas no BCB', content: 'Alucinação (invenção plausível de fatos/leis), Viés algorítmico (dados históricos enviesados), Vazamento de dados (jamais colar dados sigilosos/LGPD em ferramentas públicas) e Overfitting (decorar treino e falhar no teste).' },
    ],
  },
  {
    id: 'book-riscos-cgu',
    subjectId: 'seguranca_institucional',
    title: 'Manual de Gestão de Integridade, Riscos e Controles Internos (CGU / ISO 31000)',
    author: 'Controladoria-Geral da União — CGU (Gratuito)',
    type: 'manual_oficial',
    description: 'Metodologia oficial de gestão de riscos no Executivo Federal: identificação, probabilidade × impacto, respostas ao risco, 3 Linhas de Defesa e prevenção de fraudes.',
    url: 'https://www.gov.br/cgu/pt-br/centrais-de-conteudo/publicacoes/integridade',
    offlineExcerpt: 'O risco é mensurado pela combinação da probabilidade de ocorrência de um evento e seu impacto sobre os objetivos institucionais.',
    offlineChapters: [
      { title: 'Processo ISO 31000 e Respostas ao Risco', content: 'Etapas: Estabelecer contexto → Identificar riscos → Analisar (Probabilidade × Impacto) → Avaliar → Tratar → Monitorar e Comunicar. Respostas: Evitar, Mitigar/Reduzir, Transferir/Compartilhar ou Aceitar.' },
      { title: 'Continuidade (PCN/BIA) e Prevenção a Fraudes', content: 'BIA define RTO (tempo máximo de parada aceitável) e RPO (perda máxima de dados aceitável). Triângulo da Fraude (Cressey): Pressão + Oportunidade (combatida com segregação de funções e dupla alçada!) + Racionalização.' },
    ],
  },
  {
    id: 'book-financas-bcb',
    subjectId: 'rlm',
    excludeContestIds: ['iprev-ma-2026'],
    title: 'Caderno de Educação Financeira & Metodologia da Calculadora do Cidadão (BCB)',
    author: 'Banco Central do Brasil (Domínio Público)',
    type: 'manual_oficial',
    description: 'Publicação oficial do próprio Banco Central cobrindo juros compostos, taxas equivalentes, inflação/taxa real (Fisher), sistemas de amortização SAC/Price e avaliação financeira.',
    url: 'https://www.bcb.gov.br/cidadaniafinanceira',
    offlineExcerpt: 'A taxa real de juros desconta a inflação pela Equação de Fisher: (1 + i_aparente) = (1 + i_real) × (1 + inflação).',
    offlineChapters: [
      { title: 'Juros Simples, Compostos e Taxa Real', content: 'Simples: M = C(1 + i·t) — crescimento linear. Compostos: M = C(1 + i)^t — juros sobre juros (exponencial). Taxa equivalente anual composta: i_a = (1 + i_m)^12 - 1. Nunca some ou subtraia inflação diretamente da taxa nominal!' },
      { title: 'SAC vs. Tabela Price na Prática', content: 'SAC: amortização constante (A = PV/n); juros e prestações caem linearmente (PA de razão -A·i). Price: prestações fixas; juros caem e amortizações crescem em PG de razão (1 + i). No início, a parcela do SAC é maior, mas o total de juros pagos ao final é menor!' },
    ],
  },
  {
    id: 'book-gramatica-abl',
    subjectId: 'portugues',
    excludeContestIds: ['iprev-ma-2026'],
    title: 'Vocabulário Ortográfico (VOLP) & Guia Rápido de Gramática FGV',
    author: 'Academia Brasileira de Letras / Síntese Normativa (Gratuito)',
    type: 'livro_referencia',
    description: 'Consulta oficial do Novo Acordo Ortográfico, crase, regência verbal/nominal, concordância, colocação pronominal e conectivos discursivos.',
    url: 'https://www.academia.org.br/nossa-lingua/busca-no-vocabulario',
    offlineExcerpt: 'Na FGV, a reescrita só está correta quando preserva rigorosamente a correção gramatical E o sentido lógico-semântico original.',
    offlineChapters: [
      { title: 'Tabela de Ouro de Conectivos FGV', content: 'Adversativos (oposição coordenada): mas, porém, contudo, todavia, entretanto. Concessivos (ressalva + subjuntivo): embora, conquanto, ainda que, posto que, malgrado. Conclusivos: logo, portanto, destarte, por conseguinte. Explicativos/Causais: pois, porquanto, visto que, já que.' },
      { title: 'Crase e Regência Sem Erro', content: 'Regra prática da crase: troque o substantivo feminino por um masculino equivalente — se virar "ao", há crase! Ex.: "Refiro-me à norma" → "Refiro-me ao decreto" (crase obrigatória). Proibida antes de verbo, masculino e entre palavras repetidas.' },
    ],
  },
  {
    id: 'book-lei-6107-ma',
    subjectId: 'direito',
    title: 'Lei Estadual nº 6.107/1994 — portal oficial da Assembleia',
    author: 'Assembleia Legislativa do Estado do Maranhão (Domínio Público)',
    type: 'legislacao',
    description: 'Material de consulta ao portal da Assembleia Legislativa. Consulte o texto oficial atualizado da Lei 6.107/1994; o link abre a homepage do portal.',
    url: 'https://www.al.ma.leg.br/',
    offlineExcerpt: 'Art. 16. Posse é a aceitação expressa das atribuições, deveres e responsabilidades inerentes ao cargo público, com o compromisso de bem servir, formalizada com a assinatura do termo pela autoridade competente e pelo empossado.',
    offlineChapters: [
      { title: 'Provimento, Posse e Exercício no Estado do MA', content: 'Formas de provimento na Lei 6.107/94: nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução. Atenção à banca FCC: posse ocorre em até 30 dias da publicação do ato (prorrogável por mais 30 a requerimento), e o prazo para entrar em exercício é de 15 dias contados da posse. Estágio probatório é de 3 anos (CF/88 art. 41).' },
      { title: 'Regime Disciplinar Estadual', content: 'Penalidades disciplinares: advertência, suspensão (até 90 dias), demissão, cassação de aposentadoria/disponibilidade e destituição de cargo em comissão. A sindicância pode resultar em arquivamento, aplicação de advertência/suspensão até 30 dias ou instauração de PAD.' },
    ],
  },
  {
    id: 'book-previdenciario-rpps',
    subjectId: 'previdenciario',
    excludeContestIds: ['iprev-ma-2026'],
    title: 'Seguridade Social & RPPS (CF/88 Arts. 40, 194–204 + LC 73/2004 MA / FEPA)',
    author: 'Planalto / IPREV-MA — Compêndio Normativo Gratuito',
    type: 'legislacao',
    description: 'Base legal completa para Técnico Previdenciário do IPREV-MA e Técnico do INSS: princípios da Seguridade, EC 103/2019, regras de aposentadoria no RPPS, pensão por morte e FEPA-MA.',
    url: 'https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm',
    offlineExcerpt: 'Art. 194. A seguridade social compreende um conjunto integrado de ações de iniciativa dos Poderes Públicos e da sociedade, destinadas a assegurar os direitos relativos à saúde, à previdência e à assistência social.',
    offlineChapters: [
      { title: 'Princípios Constitucionais da Seguridade Social', content: 'Universalidade da cobertura e do atendimento; uniformidade e equivalência dos benefícios urbanos e rurais; seletividade e distributividade; irredutibilidade do valor dos benefícios; equidade na forma de participação no custeio; diversidade da base de financiamento; caráter democrático e descentralizado (gestão quadripartite).' },
      { title: 'RPPS do Maranhão (IPREV-MA & FEPA)', content: 'O IPREV-MA é a autarquia gestora única do Regime Próprio de Previdência Social do Estado do Maranhão (FEPA — Fundo Estadual de Pensão e Aposentadoria). Pela CF/88 (art. 40, EC 103/19) e LC Estadual nº 73/2004, aposentadoria voluntária exige idade mínima e tempo de contribuição, sendo vedada a contagem de tempo fictício.' },
    ],
  },
  {
    id: 'book-atlas-maranhao',
    subjectId: 'historia_geo_ma',
    excludeContestIds: ['iprev-ma-2026'],
    title: 'História e Geografia do Maranhão — Síntese para Concursos (FCC)',
    author: 'IMESC / IPHAN — Compêndio Didático Gratuito',
    type: 'apostila',
    description: 'Da França Equinocial (1612) e Revolta de Beckman (1684) à Balaiada (1838–1841), mesorregiões maranhenses, biomas de transição (Amazônia, Cerrado, Mata dos Cocais) e logística do Porto do Itaqui.',
    url: 'https://imesc.ma.gov.br/',
    offlineExcerpt: 'O Maranhão ocupa posição geoestratégica singular no Meio-Norte brasileiro, unindo Amazônia Oriental, Cerrado, Caatinga e o Sistema Costeiro dos Lençóis Maranhenses.',
    offlineChapters: [
      { title: 'Marcos Históricos do Maranhão', content: '1612: Fundação de São Luís pelos franceses (Daniel de La Touche — França Equinocial), expulsos em 1615 pelos portugueses. 1621: Criação do Estado do Maranhão e Grão-Pará (subordinado direto a Lisboa). 1684: Revolta de Beckman contra a Companhia de Comércio. 1838–1841: Balaiada (Manuel dos Anjos Ferreira, Raimundo Gomes e Cosme Bento). 1823: Adesão tardia do Maranhão à Independência (Lorde Cochrane).' },
      { title: 'Geografia Física, Econômica e Portuária', content: 'Mesorregiões: Norte, Oeste, Centro, Leste e Sul Maranhense. Vegetação: Floresta Amazônica (Oeste), Cerrado (Sul — soja em Balsas), Mata dos Cocais (babaçu) e Manguezais/Restinga (Litoral). Bacias hidrográficas genuinamente maranhenses: Itapecuru e Mearim. Complexo Portuário do Itaqui e Estrada de Ferro Carajás (EFC).' },
    ],
  },
  {
    id: 'book-codigo-penal-cpc',
    subjectId: 'penal_processual',
    title: 'Código Penal (Crimes contra a Adm. Pública) & CPC/2015 Essencial',
    author: 'Planalto — Decreto-Lei nº 2.848/1940 e Lei nº 13.105/2015',
    type: 'legislacao',
    description: 'Artigos mais cobrados nos concursos de Tribunais e Ministérios Públicos (TJ-MA, MP-MA): peculato, concussão, corrupção passiva/ativa, prevaricação, prazos em dias úteis e recursos no CPC.',
    url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del2848compilado.htm',
    offlineExcerpt: 'Art. 312. Apropriar-se o funcionário público de dinheiro, valor ou qualquer outro bem móvel, público ou particular, de que tem a posse em razão do cargo, ou desviá-lo, em proveito próprio ou alheio: Pena - reclusão, de dois a doze anos, e multa.',
    offlineChapters: [
      { title: 'Crimes Funcionais Típicos (CP Arts. 312–327)', content: 'Peculato (art. 312): apropriação ou desvio com posse em razão do cargo (admite forma culposa — art. 312, § 2º). Concussão (art. 316): EXIGIR vantagem indevida. Corrupção Passiva (art. 317): SOLICITAR, RECEBER ou ACEITAR promessa. Prevaricação (art. 319): retardar ou deixar de praticar ato de ofício para satisfazer interesse ou sentimento pessoal.' },
      { title: 'Prazos, Atos e Recursos no CPC/2015', content: 'Contagem de prazos processuais em DIAS ÚTEIS (art. 219 CPC). Prazo padrão de recursos: 15 dias úteis (Apelação, Agravo de Instrumento, Agravo Interno, Recurso Especial/Extraordinário), EXCETO Embargos de Declaração, cujo prazo é de 5 dias úteis (art. 1.023 CPC). Fazenda Pública e MP gozam de prazo em dobro (art. 180 e art. 183).' },
    ],
  },
  {
    id: 'book-conhecimentos-bancarios',
    subjectId: 'conhecimentos_bancarios',
    title: 'Sistema Financeiro Nacional & Produtos Bancários (Manual SFN/BCB)',
    author: 'Banco Central do Brasil / Febraban — Material Gratuito',
    type: 'livro_referencia',
    description: 'Estrutura do SFN (CMN, BCB, CVM), Copom e Taxa Selic, Pix, Open Finance, garantias bancárias (aval, fiança, hipoteca, alienação fiduciária) e prevenção à lavagem de dinheiro (Lei 9.613/98).',
    url: 'https://www.bcb.gov.br/estabilidadefinanceira/sfn',
    offlineExcerpt: 'O Conselho Monetário Nacional (CMN) é o órgão normativo máximo do SFN, cabendo ao Banco Central do Brasil (BCB) executar as políticas monetária, cambial e de supervisão.',
    offlineChapters: [
      { title: 'Órgãos Normativos vs. Supervisores', content: 'Normativos: CMN (moeda/crédito), CNSP (seguros privados) e CNPC (previdência complementar fechada). Supervisores: BCB, CVM (valores mobiliários), SUSEP e PREVIC. Nunca confunda: o CMN não fiscaliza bancos diretamente — quem fiscaliza é o BCB!' },
      { title: 'Garantias e Prevenção à Lavagem de Dinheiro', content: 'Garantias pessoais (fidejussórias): Aval (título de crédito) e Fiança (contrato). Garantias reais: Penhor (móvel), Hipoteca (imóvel) e Alienação Fiduciária. Lavagem de Dinheiro (Lei 9.613/98): 3 fases — Colocação (Placement), Ocultação (Layering) e Integração (Integration); comunicações vão ao COAF.' },
    ],
  },
  {
    id: 'book-ctb-transito',
    subjectId: 'legislacao_transito',
    title: 'Código de Trânsito Brasileiro — Lei nº 9.503/1997 (DETRAN-MA)',
    author: 'Planalto / SENATRAN — Texto Atualizado',
    type: 'legislacao',
    description: 'SNT (CONTRAN, CETRAN, DETRAN), normas de circulação e conduta, validade da CNH (10/5/3 anos), pontuação (40/30/20 pontos), penalidades (art. 256) e medidas administrativas (art. 269).',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l9503compilado.htm',
    offlineExcerpt: 'Art. 256. A autoridade de trânsito, na esfera das competências estabelecidas neste Código e dentro de sua circunscrição, deverá aplicar, às infrações nele previstas, as seguintes penalidades...',
    offlineChapters: [
      { title: 'Habilitação, Pontuação e Penalidades', content: 'Validade CNH: 10 anos (< 50 anos), 5 anos (50 a 69 anos) e 3 anos (≥ 70 anos). Suspensão por pontos em 12 meses: 20 pontos (≥ 2 gravíssimas), 30 pontos (1 gravíssima) ou 40 pontos (nenhuma gravíssima). Penalidades (art. 256): advertência por escrito, multa, suspensão do direito de dirigir, cassação e frequência obrigatória em curso de reciclagem.' },
    ],
  },
  {
    id: 'book-ibge-etica-sigilo',
    subjectId: 'ibge_tecnicos',
    title: 'Código de Ética do IBGE & Lei do Sigilo Estatístico (Lei nº 5.534/1968)',
    author: 'IBGE / Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Normas de ética e sigilo estatístico para o Recenseador e demais pesquisas do IBGE: deveres, vedações e proteção das informações individualizadas.',
    url: 'https://biblioteca.ibge.gov.br/',
    offlineExcerpt: 'Art. 1º Toda pessoa natural ou jurídica de direito público ou privado é obrigada a prestar as informações solicitadas pelo IBGE para a execução do Plano Nacional de Estatísticas.',
    offlineChapters: [
      { title: 'Código de Ética do Servidor do IBGE', content: 'Dignidade, decoro, zelo, eficácia e consciência dos princípios morais norteiam o servidor no exercício do cargo ou fora dele. A Comissão de Ética pode aplicar a penalidade de CENSURA (mediante parecer fundamentado).' },
      { title: 'Sigilo Estatístico (Lei nº 5.534/68)', content: 'As informações prestadas ao IBGE têm caráter sigiloso, destinam-se exclusivamente a fins estatísticos e não podem ser objeto de certidão nem servir de prova em processo administrativo, fiscal ou judicial.' },
    ],
  },
  {
    id: 'book-ibge-manual-apm',
    subjectId: 'geografia_geral',
    title: 'Manual Técnico do IBGE — Setor Censitário, Cartografia & Regionalização',
    author: 'IBGE — Diretoria de Geociências (Material Gratuito)',
    type: 'manual_oficial',
    description: 'Conceitos de setor censitário, posto de coleta, Censo vs. PNAD Contínua, escalas cartográficas (E = d/D), projeções e divisão regional oficial do Brasil.',
    url: 'https://www.ibge.gov.br/geociencias/',
    offlineExcerpt: 'O Setor Censitário é a menor unidade territorial, formada por área contínua e com limites físicos identificáveis em campo, dimensionada para coleta por um agente.',
    offlineChapters: [
      { title: 'Organização Territorial & Pesquisas', content: 'Censo Demográfico: pesquisa universal (100% dos domicílios) a cada 10 anos. PNAD Contínua: pesquisa amostral periódica que acompanha força de trabalho e rendimento. IPCA: índice oficial de inflação medido pelo IBGE.' },
      { title: 'Cartografia Prática para Provas', content: 'Escala E = d / D. Ex.: na escala 1:50.000, 1 cm = 500 m; na escala 1:100.000, 1 cm = 1 km. Quanto menor o denominador, maior a escala e maior o nível de detalhe.' },
    ],
  },
  {
    id: 'book-controle-mcasp',
    subjectId: 'controle_externo',
    title: 'Manual de Contabilidade Aplicada ao Setor Público (MCASP) & NBASP — TCE/TCU',
    author: 'Secretaria do Tesouro Nacional (STN) & IRB (Gratuito)',
    type: 'manual_oficial',
    description: 'Referência oficial para Controle Externo (CF arts. 70–75), PCASP (8 classes), VPA/VPD, Demonstrações Contábeis Públicas (BO, BF, DVP, BP) e Auditoria Governamental.',
    url: 'https://www.gov.br/tesouronacional/pt-br/contabilidade-e-custos/manuais',
    offlineExcerpt: 'A fiscalização contábil, financeira, orçamentária, operacional e patrimonial abrange os aspectos de legalidade, legitimidade, economicidade, aplicação das subvenções e renúncia de receitas (CF/88, art. 70).',
    offlineChapters: [
      { title: 'Controle Externo & Tribunais de Contas (Arts. 70–75 CF)', content: 'O Tribunal de Contas emite parecer prévio sobre as contas anuais do Chefe do Executivo (julgamento cabe ao Legislativo) e julga as contas dos administradores e demais responsáveis por dinheiros, bens e valores públicos.' },
      { title: 'PCASP, DVP e Elementos do Achado', content: 'PCASP separa Natureza Patrimonial (1–4), Orçamentária (5–6) e de Controle (7–8). Na Auditoria Governamental (NBASP), todo achado reúne Critério, Condição, Causa e Efeito (CCCE), sustentados por evidências suficientes e apropriadas.' },
    ],
  },
  {
    id: 'book-iprev-fepa-ma',
    subjectId: 'previdenciario',
    excludeContestIds: ['iprev-ma-2026'],
    title: 'LC Estadual-MA nº 73/2004 (FEPA / IPREV-MA) & Lei Estadual nº 6.107/1994',
    author: 'Assembleia Legislativa do Estado do Maranhão (Domínio Público)',
    type: 'legislacao',
    description: 'Base legislativa estadual para Técnico Previdenciário (IPREV-MA) e carreiras estaduais do Maranhão: RPPS estadual, dependentes, custeio e regras estatutárias.',
    url: 'https://www.iprev.ma.gov.br/',
    offlineExcerpt: 'O Fundo Estadual de Pensão e Aposentadoria (FEPA), gerido pelo IPREV-MA, destina-se ao custeio dos benefícios previdenciários dos servidores estaduais titulares de cargo efetivo e seus dependentes.',
    offlineChapters: [
      { title: 'FEPA e Vinculação ao RPPS-MA', content: 'Titulares de cargo efetivo integram obrigatoriamente o RPPS estadual gerido pelo IPREV-MA. Comissionados exclusivos, temporários e celetistas vinculam-se ao RGPS (INSS).' },
      { title: 'Prazos Estatutários do Maranhão (Lei 6.107/94)', content: 'Posse: 30 dias da publicação (prorrogável por mais 30 dias a requerimento). Exercício: 15 dias contados da posse. Estabilidade: 3 anos de efetivo exercício e avaliação especial de desempenho (CF, art. 41).' },
    ],
  },
  {
    id: 'book-enem-manual-red',
    subjectId: 'redacao',
    contestId: 'enem-2026',
    title: 'Manual de Redação do ENEM — Revisão Final (Drive Pessoal)',
    author: 'Acervo Google Drive — ESTUDOS/REDAÇÃO',
    type: 'apostila',
    description: 'PDF salvo no seu Google Drive com as 5 Competências do INEP, estrutura da proposta de intervenção e repertórios nota 1000.',
    url: 'https://drive.google.com/file/d/1GiRd6j4CHHFolDyUGljSlZ_99cJ2BZcI/view',
    offlineExcerpt: 'A competência V avalia a proposta de intervenção respeitando os direitos humanos: Agente + Ação + Meio/Modo + Efeito/Finalidade + Detalhamento.',
    offlineChapters: [
      { title: 'As 5 Competências (0–200 pts cada)', content: 'C1: Norma culta (desvios gramaticais). C2: Compreensão do tema e repertório produtivo. C3: Projeto de texto e autoria argumentativa. C4: Coesão inter e intraparágrafos (operadores argumentativos). C5: Proposta de intervenção completa com 5 elementos.' },
    ],
  },
  {
    id: 'book-ita-poliedro-mat',
    subjectId: 'matematica_ita',
    contestId: 'ita-2027',
    title: 'Coleção Poliedro IME/ITA — Matemática, Física e Química (Drive)',
    author: 'Sistema Poliedro — Pasta no seu Google Drive',
    type: 'apostila',
    description: 'Acesso direto aos volumes de Matemática 0–4, Física 1–4 + Moderna, Química 1–4, Português 1–4 e Inglês salvos na sua pasta IME-ITA Poliedro.',
    url: 'https://drive.google.com/drive/folders/1RXSKULtyV93WQDvbnz2YaLhsO1-GMcsI',
    offlineExcerpt: 'Roteiro ITA: resolva primeiro as listas de Matemática 1–4 (complexos, polinômios, matrizes e cônicas) combinadas com as Provas Antigas (1989–2025).',
    offlineChapters: [
      { title: 'Como combinar Poliedro + Provas Antigas', content: 'Estude cada capítulo teórico do Poliedro, resolva os exercícios propostos e finalize com os cadernos separados por matéria na pasta ITA - Questões por Matéria.' },
    ],
  },
  {
    id: 'book-ita-o-que-cai',
    subjectId: 'fisica',
    contestId: 'ita-2027',
    title: 'Ebook — O Que Mais Cai no ITA & Apostila Eleva IME/ITA (Drive)',
    author: 'Acervo Google Drive — Books/',
    type: 'apostila',
    description: 'Guia estatístico de incidência de Física, Matemática e Química nas provas do ITA/IME salvo diretamente na sua pasta Books/.',
    url: 'https://drive.google.com/file/d/1XzUQaPnyJWmRKQyPZAqKhXbkoFBeYZPn/view',
    offlineExcerpt: 'Mecânica, Eletromagnetismo, Termodinâmica, Complexos, Polinômios, Equilíbrio Químico e Eletroquímica concentram a maior parte da pontuação da 1ª e 2ª Fases.',
  },
  {
    id: 'book-oab-estatuto',
    subjectId: 'oab_etica',
    contestId: 'oab-exame-ordem',
    title: 'Estatuto da Advocacia e da OAB (Lei nº 8.906/1994) + CED',
    author: 'Planalto / CFOAB (Domínio Público)',
    type: 'legislacao',
    description: 'Texto oficial compilado da Lei nº 8.906/1994 — base das 8 questões de Ética Profissional na 1ª Fase OAB/FGV.',
    url: 'https://www.planalto.gov.br/ccivil_03/leis/l8906.htm',
    offlineExcerpt: 'Art. 6º Não há hierarquia nem subordinação entre advogados, magistrados e membros do Ministério Público, devendo todos tratar-se com consideração e respeito recíprocos.',
  },
  {
    id: 'book-oab-clt-ctn',
    subjectId: 'oab_trabalho_trib',
    contestId: 'oab-exame-ordem',
    title: 'CLT (Reforma Trabalhista) & Código Tributário Nacional (CTN)',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Legislação seca essencial para 1ª e 2ª Fases da OAB em Direito do Trabalho, Processo do Trabalho e Direito Tributário.',
    url: 'https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452.htm',
    offlineExcerpt: 'Art. 3º CTN: Tributo é toda prestação pecuniária compulsória, em moeda, que não constitua sanção de ato ilícito, instituída em lei e cobrada mediante atividade administrativa plenamente vinculada.',
  },
  {
    id: 'book-oab-civil-cpc',
    subjectId: 'oab_privado',
    contestId: 'oab-exame-ordem',
    title: 'Código Civil (2002), CDC (Lei 8.078/90) e CPC/2015',
    author: 'Planalto — Presidência da República (Domínio Público)',
    type: 'legislacao',
    description: 'Tripé de maior peso na 1ª Fase da OAB (22 questões somadas entre Civil, Consumidor, Empresarial e Processo Civil).',
    url: 'https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm',
    offlineExcerpt: 'Art. 219 CPC: Na contagem de prazo em dias, estabelecido por lei ou pelo juiz, computar-se-ão somente os dias úteis.',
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

  // RLM & Matemática Financeira (12 aulas)
  { id: 'vid-rlm-1', youtubeId: 'U_ieL-a8pfo', subjectId: 'rlm', title: 'Gabaritando Raciocínio Lógico com Questões da Banca FGV', channel: 'Faz Questão Concursos', topicTag: 'Lógica FGV', durationHint: 'Aula completa' },
  { id: 'vid-rlm-2', youtubeId: 'qt1NCSeqVmo', excludeContestIds: ['iprev-ma-2026'], subjectId: 'rlm', title: 'Matemática Financeira FGV — Juros, Taxas e Equivalência', channel: 'Simplifica Concursos', topicTag: 'Mat. Financeira', durationHint: 'Aula objetiva' },
  { id: 'vid-rlm-3', youtubeId: 'ZdzI0In62tc', subjectId: 'rlm', title: 'Raciocínio Lógico para FGV: Diagramas Lógicos', channel: 'Prof. Michel Vargas', topicTag: 'Diagramas Lógicos', durationHint: 'Aula completa' },
  { id: 'vid-rlm-4', youtubeId: 'qt9c5rWE73c', subjectId: 'rlm', title: 'Relações Lógicas, Sequências e Orientação Espacial e Temporal', channel: 'Simplifica Concursos', topicTag: 'Sequências', durationHint: 'Aula objetiva' },
  { id: 'vid-rlm-5', youtubeId: 'MLKCq1rJaIY', subjectId: 'rlm', title: 'Aulão de Raciocínio Lógico Matemático — Banca FGV', channel: 'Bizutemática', topicTag: 'Revisão FGV', durationHint: 'Aulão' },
  { id: 'vid-rlm-6', youtubeId: 's9Nrck5WluY', excludeContestIds: ['iprev-ma-2026'], subjectId: 'rlm', title: 'Tabela Price e Sistemas de Amortização: Questões Resolvidas', channel: 'Matemática Financeira', topicTag: 'SAC & Price', durationHint: 'Questões resolvidas' },
  { id: 'vid-rlm-7', youtubeId: 'vsa14O7Hlu4', excludeContestIds: ['iprev-ma-2026'], subjectId: 'rlm', title: 'Probabilidade — 12 Questões Resolvidas da Banca FGV', channel: 'Matemática FGV', topicTag: 'Probabilidade FGV', durationHint: '12 questões' },
  { id: 'vid-rlm-8', youtubeId: 'zho7JDMyByA', excludeContestIds: ['iprev-ma-2026'], subjectId: 'rlm', title: 'Melhores Questões de Análise Combinatória e Probabilidade', channel: 'Revisão RLM', topicTag: 'Combinatória', durationHint: 'Super revisão' },
  { id: 'vid-rlm-9', youtubeId: '0h5aYWPTkwM', excludeContestIds: ['iprev-ma-2026'], subjectId: 'rlm', title: 'Análise Combinatória: 5 Questões que Mais Caem (FGV/FCC)', channel: 'RLM Concursos', topicTag: 'Combinatória', durationHint: 'Aula direta' },
  { id: 'vid-rlm-10', youtubeId: 'Io33H7MD-N0', subjectId: 'rlm', title: 'Aprenda Probabilidade de Maneira Fácil (Concursos)', channel: 'Matemática Fácil', topicTag: 'Probabilidade', durationHint: 'Aula completa' },
  { id: 'vid-rlm-11', youtubeId: 'M6LwZwR9js0', excludeContestIds: ['iprev-ma-2026'], subjectId: 'rlm', title: '10 Questões de Análise Combinatória e Probabilidade — Prof. Douglas', channel: 'Prof. Douglas de Souza', topicTag: 'Combinatória & Prob.', durationHint: '10 questões' },
  { id: 'vid-rlm-12', youtubeId: 'V_-AFGGG2EU', excludeContestIds: ['iprev-ma-2026'], subjectId: 'rlm', title: 'FGV — Proporcionalidade e Probabilidade Resolvidas', channel: 'Exatas FGV', topicTag: 'Proporção & Prob.', durationHint: 'Resolução FGV' },

  // Letramento em Tecnologia / Informática (16 aulas)
  { id: 'vid-tec-1', youtubeId: 'LaJ3M65pb_o', excludeContestIds: ['iprev-ma-2026'], subjectId: 'tecnologia', title: 'Banco de Dados para Concursos — Conceitos e Arquitetura', channel: 'Concursos TI', topicTag: 'Banco de Dados', durationHint: 'Aula completa' },
  { id: 'vid-tec-2', youtubeId: 'NkDcU4jQrTU', excludeContestIds: ['iprev-ma-2026'], subjectId: 'tecnologia', title: 'Aula sobre SQL (Banco de Dados) para Concursos', channel: 'TI para Concursos', topicTag: 'Linguagem SQL', durationHint: 'DDL/DML + Questões' },
  { id: 'vid-tec-3', youtubeId: 'aa20TRygT7U', excludeContestIds: ['iprev-ma-2026'], subjectId: 'tecnologia', title: 'Curso de Banco de Dados para Concursos Públicos — Prof. Emannuelle Gouveia', channel: 'Estratégia Concursos', topicTag: 'Modelagem & SGBD', durationHint: 'Curso completo' },
  { id: 'vid-tec-4', youtubeId: 'pCOTqQ7iT-4', subjectId: 'tecnologia', title: 'Segurança da Informação: Pilares, Gestão de Riscos e O Que Mais Cai', channel: 'Concursos TI', topicTag: 'Segurança da Info', durationHint: 'Aula completa' },
  { id: 'vid-tec-5', youtubeId: 'waYFn3LUeHE', subjectId: 'tecnologia', title: 'Inteligência Artificial e Aprendizado de Máquina — Prof. Emannuelle Gouveia', channel: 'Estratégia Concursos', topicTag: 'IA & Machine Learning', durationHint: 'Reta final' },
  { id: 'vid-tec-6', youtubeId: 'HrPiaVrBXdY', subjectId: 'tecnologia', title: 'TI para Concursos | Introdução à Inteligência Artificial', channel: 'TI para Concursos', topicTag: 'Fundamentos IA', durationHint: 'Aula completa' },
  { id: 'vid-tec-7', youtubeId: '-LZTk67WWQ8', excludeContestIds: ['iprev-ma-2026'], subjectId: 'tecnologia', title: 'Banco de Dados Relacional: Normalização (1FN, 2FN e 3FN)', channel: 'Banco de Dados TI', topicTag: 'Normalização 1FN-3FN', durationHint: 'Aula prática' },
  { id: 'vid-tec-8', youtubeId: 'ADbEEeTd0qA', excludeContestIds: ['iprev-ma-2026'], subjectId: 'tecnologia', title: 'Normalização de Dados — 1FN, 2FN e 3FN (Exemplos Concretos)', channel: 'Modelagem de Dados', topicTag: 'Normalização', durationHint: 'Aula completa' },
  { id: 'vid-tec-9', youtubeId: 'c_WGssorPYc', excludeContestIds: ['iprev-ma-2026'], subjectId: 'tecnologia', title: 'Normalização de Banco de Dados — 1FN, 2FN e 3FN (Prof. Daniel Maia)', channel: 'Prof. Daniel Maia', topicTag: 'Formas Normais', durationHint: 'Aula completa' },
  { id: 'vid-tec-10', youtubeId: 'Kd1yqYjylCg', excludeContestIds: ['iprev-ma-2026'], subjectId: 'tecnologia', title: 'Curso Completo de Modelagem de Bancos de Dados com Projeto', channel: 'Modelagem & DER', topicTag: 'DER & Chaves PK/FK', durationHint: 'Curso completo' },
  { id: 'vid-tec-11', youtubeId: 'hnx-wS3i1TY', subjectId: 'tecnologia', title: 'Lei Geral de Proteção de Dados (LGPD — Lei 13.709/2018)', channel: 'LGPD Concursos', topicTag: 'LGPD', durationHint: 'Aula completa' },
  { id: 'vid-tec-12', youtubeId: 'hjnd-8AZtMI', subjectId: 'tecnologia', title: 'LGPD para Concursos (Lei 13.709/18) — Prof. Herbert Almeida', channel: 'Prof. Herbert Almeida', topicTag: 'LGPD Parte 1', durationHint: 'Aula completa' },
  { id: 'vid-tec-13', youtubeId: 'ci8lLCtoiHk', subjectId: 'tecnologia', title: 'LGPD para Concursos — Parte 2 (Agentes, Bases e Sanções)', channel: 'Prof. Herbert Almeida', topicTag: 'LGPD Parte 2', durationHint: 'Aula completa' },
  { id: 'vid-tec-14', youtubeId: 'rjFgOpCwjoM', subjectId: 'tecnologia', title: 'Curso de LGPD Direto ao Ponto — Prof. Paulo Sousa', channel: 'Prof. Paulo Sousa', topicTag: 'LGPD Esquematizada', durationHint: 'Curso direto' },
  { id: 'vid-tec-15', youtubeId: '3SDG-CJBwXA', subjectId: 'tecnologia', title: 'LGPD Aplicada à Administração Pública (Lei 13.709/2018)', channel: 'Direito Digital', topicTag: 'LGPD Setor Público', durationHint: 'Aula completa' },
  { id: 'vid-tec-16', youtubeId: '_z1lW9UzF5Y', subjectId: 'tecnologia', title: 'Segurança da Informação: Malwares, Phishing, Backup, Criptografia e Assinatura Digital', channel: 'TI para Concursos', topicTag: 'Criptografia & Malware', durationHint: 'Revisão completa' },

  // Cidadania & Ética (10 aulas)
  { id: 'vid-cid-1', youtubeId: 't6hY4A7gCqw', subjectId: 'cidadania', title: 'Decreto 1.171/94 na Prática: Tudo que Cai em Prova (Ética)', channel: 'Concursos Públicos', topicTag: 'Decreto 1.171/94', durationHint: 'Aula completa' },
  { id: 'vid-cid-2', youtubeId: 'KBB1p1IXFf4', subjectId: 'cidadania', title: 'Decreto 1.171/94 — Código de Ética Atualizado', channel: 'Prof. Guilherme de Luca', topicTag: 'Código de Ética', durationHint: 'Aula completa' },
  { id: 'vid-cid-3', youtubeId: 'pc8eZwQyv9U', subjectId: 'direito', recommendedContestIds: ['iprev-ma-2026'], topicId: 'iprev-dir-improbity', title: 'Aula Completa — Lei de Improbidade Administrativa (Lei 8.429/92)', channel: 'Direito Administrativo', topicTag: 'Lei 8.429/92', durationHint: 'Aula completa' },
  { id: 'vid-cid-4', youtubeId: 'aijSNepZW9U', subjectId: 'cidadania', title: 'Ética e Lei 8.112/90 — Questões FGV', channel: 'Questões FGV', topicTag: 'Regime Disciplinar', durationHint: 'Questões' },
  { id: 'vid-cid-5', youtubeId: 'QwNcy04oq8I', subjectId: 'cidadania', title: 'Improbidade Administrativa — Lei 8.429/92 Atualizada pela Lei 14.230/21', channel: 'Direito Adm Concursos', topicTag: 'Lei 14.230/21', durationHint: 'Aula atualizada' },
  { id: 'vid-cid-6', youtubeId: 'dJ9f4ME-sdI', subjectId: 'cidadania', title: 'Nova Lei de Improbidade (Lei 14.230/2021) — Saiba Tudo que Mudou', channel: 'Legislação Esquematizada', topicTag: 'Mudanças 14.230', durationHint: 'Resumo completo' },
  { id: 'vid-cid-7', youtubeId: 'LvRdegIoTzQ', subjectId: 'cidadania', title: 'Questões Comentadas sobre a Nova Lei de Improbidade Administrativa', channel: 'Questões Concursos', topicTag: 'Questões LIA', durationHint: 'Questões' },
  { id: 'vid-cid-8', youtubeId: 'SIxRBhnGt_M', subjectId: 'cidadania', title: 'Lei 14.230/21: Prescrição (8 anos) e Sanções na Improbidade', channel: 'Focus Concursos', topicTag: 'Prescrição & Sanções', durationHint: 'Aula completa' },
  { id: 'vid-cid-9', youtubeId: 'L00sfZ35-eA', subjectId: 'cidadania', title: 'Dolo Específico na Improbidade conforme a Lei nº 14.230/2021', channel: 'Direito Administrativo', topicTag: 'Dolo Específico', durationHint: 'Conceito-chave' },
  { id: 'vid-cid-10', youtubeId: 'zEXn7mJK1OI', excludeContestIds: ['iprev-ma-2026'], subjectId: 'cidadania', title: 'Lei 8.112/90 — Regime Disciplinar e Penalidades (Arts. 127 a 142)', channel: 'Legislação Federal', topicTag: 'Penalidades 8.112', durationHint: 'Aula completa' },

  // Direito Constitucional e Administrativo / Legislação (16 aulas)
  { id: 'vid-dir-1', youtubeId: '1ZMIAVX-abI', subjectId: 'direito', recommendedContestIds: ['iprev-ma-2026'], topicId: 'iprev-dir-constitution', title: 'Curso Completo de Direito Constitucional — Direto ao Ponto', channel: 'Constitucional Sem Complicação', topicTag: 'CF/88 Completa', durationHint: 'Curso completo' },
  { id: 'vid-dir-2', youtubeId: 'YNn2K6VMS68', subjectId: 'direito', title: 'Direito Constitucional — Princípios Fundamentais (Arts. 1º a 4º)', channel: 'Direito Constitucional', topicTag: 'Princípios CF/88', durationHint: 'Aula completa' },
  { id: 'vid-dir-3', youtubeId: 'iUAN_M8Htc0', excludeContestIds: ['iprev-ma-2026'], subjectId: 'direito', title: 'Aula Completa: Lei 8.112/90 Atualizada (Regime Jurídico Único)', channel: 'Legislação Federal', topicTag: 'Lei 8.112/90', durationHint: 'Aula completa' },
  { id: 'vid-dir-4', youtubeId: 'Eh3Vz649T08', subjectId: 'direito', recommendedContestIds: ['iprev-ma-2026'], topicId: 'iprev-dir-administrative', title: 'Esquematizando Direito Administrativo — Prof. Thallius Moraes', channel: 'Prof. Thallius Moraes', topicTag: 'Dir. Administrativo', durationHint: 'Aula esquematizada' },
  { id: 'vid-dir-5', youtubeId: 'TprXbKOQBoo', subjectId: 'direito', title: 'Agentes Públicos — Direito Administrativo para Concursos', channel: 'Direito Administrativo', topicTag: 'Agentes Públicos', durationHint: 'Aula completa' },
  { id: 'vid-dir-6', youtubeId: 'm_ow9DvIb9k', subjectId: 'direito', recommendedContestIds: ['iprev-ma-2026'], topicId: 'iprev-dir-administrative', title: 'Atos Administrativos: Requisitos (COFIFOMO), Atributos (PATI), Anulação e Revogação', channel: 'Direito Administrativo', topicTag: 'Atos Administrativos', durationHint: 'Aula completa' },
  { id: 'vid-dir-7', youtubeId: 'xXS3QU-I79A', subjectId: 'direito', title: 'Atos Administrativos — Aula Completa (Teoria + Questões)', channel: 'Concursos Direito', topicTag: 'Atos + Questões', durationHint: 'Aula completa' },
  { id: 'vid-dir-8', youtubeId: 'S5gLQkG0miY', subjectId: 'direito', title: 'Aula Completa de Atos Administrativos — Direito Administrativo', channel: 'Direito Administrativo', topicTag: 'Atos Administrativos', durationHint: 'Aula completa' },
  { id: 'vid-dir-9', youtubeId: 'WQMwGFje3NE', subjectId: 'direito', title: 'Poderes e Atos Administrativos — Resumo Completo (Prof. Herbert Almeida)', channel: 'Prof. Herbert Almeida', topicTag: 'Poderes & Atos', durationHint: 'Resumo completo' },
  { id: 'vid-dir-10', youtubeId: 'zrbSAQecQrY', subjectId: 'direito', title: 'Atos Administrativos Esquematizados — Prof. Flávia Campos', channel: 'Prof. Flávia Campos', topicTag: 'Atos Administrativos', durationHint: 'Aula esquematizada' },
  { id: 'vid-dir-11', youtubeId: '0Rrk5t5nepQ', subjectId: 'direito', title: 'Atos Administrativos: Revisão Completa em Uma Aula', channel: 'Revisão Direito Adm', topicTag: 'Revisão Atos', durationHint: 'Revisão rápida' },
  { id: 'vid-dir-12', youtubeId: 'ygPoJjgzrho', subjectId: 'direito', title: 'Poderes Administrativos — Aula Completa (Focus Concursos)', channel: 'Focus Concursos', topicTag: 'Poderes Adm.', durationHint: 'Aula completa' },
  { id: 'vid-dir-13', youtubeId: 'rVE06eyU4UA', subjectId: 'direito', title: 'Poderes Administrativos: Vinculado, Discricionário e Hierárquico', channel: 'Direito Adm Concursos', topicTag: 'Poderes Parte 1', durationHint: 'Aula completa' },
  { id: 'vid-dir-14', youtubeId: 'p3TskaE-9-s', subjectId: 'direito', title: 'Poderes Administrativos: Disciplinar, Regulamentar e de Polícia', channel: 'Direito Adm Concursos', topicTag: 'Poderes Parte 2', durationHint: 'Aula completa' },
  { id: 'vid-dir-15', youtubeId: '8NnOabE2tS0', subjectId: 'direito', title: 'Direito Administrativo Banca FGV — Questões de Poderes e Atos', channel: 'Simplifica Concursos', topicTag: 'Questões FGV', durationHint: 'Foco FGV' },
  { id: 'vid-dir-16', youtubeId: 'adDuezDTd9U', excludeContestIds: ['iprev-ma-2026'], subjectId: 'direito', title: 'Regime Disciplinar na Lei 8.112/90 — Advertência, Suspensão e Demissão', channel: 'Direito Administrativo', topicTag: 'Lei 8.112 Disciplinar', durationHint: 'Aula completa' },

  // Gestão Pública (10 aulas)
  { id: 'vid-gp-1', youtubeId: 'YnWn3rsAmYI', subjectId: 'gestao_publica', title: 'Gestão Pública — Teoria Completa para Gabaritar', channel: 'Administração Pública', topicTag: 'Teoria Completa', durationHint: 'Aula completa' },
  { id: 'vid-gp-2', youtubeId: '-nqZPjmTuNc', subjectId: 'gestao_publica', title: 'Curso de Gestão Pública — Direto ao Ponto (Prof. Elisabete Moreira)', channel: 'Prof. Elisabete Moreira', topicTag: 'Gestão Pública', durationHint: 'Curso direto' },
  { id: 'vid-gp-3', youtubeId: 'FCHp8KUKmvc', subjectId: 'gestao_publica', title: 'Administração Pública para Concursos (Aula Completa)', channel: 'Administração Pública', topicTag: 'Estado & Governo', durationHint: 'Aula completa' },
  { id: 'vid-gp-4', youtubeId: 'bNwthZ3Wskg', subjectId: 'gestao_publica', title: 'Administração Pública: Modelos e Novas Tendências', channel: 'Administração Geral', topicTag: 'Governança', durationHint: 'Aula completa' },
  { id: 'vid-gp-5', youtubeId: 'UD0E32fK9Yg', subjectId: 'gestao_publica', title: 'Matriz SWOT (FOFA) e Planejamento Estratégico para Concursos', channel: 'Administração Concursos', topicTag: 'Matriz SWOT', durationHint: 'Teoria + Questões' },
  { id: 'vid-gp-6', youtubeId: 'LeIYudm9zto', subjectId: 'gestao_publica', title: 'Gestão Estratégica: Análise SWOT vs. Balanced Scorecard (BSC)', channel: 'ADM Academy', topicTag: 'SWOT & BSC', durationHint: 'Aula completa' },
  { id: 'vid-gp-7', youtubeId: 'yVl1w4liSO4', subjectId: 'gestao_publica', title: 'Decreto nº 9.203/2017 — Política de Governança Pública Federal', channel: 'Legislação & Gestão', topicTag: 'Decreto 9.203/17', durationHint: 'Aula completa' },
  { id: 'vid-gp-8', youtubeId: 'SJdqHvexAKA', subjectId: 'gestao_publica', title: 'Princípios da Governança Pública (Teoria + Questões)', channel: 'Prof. Alan — Gestão', topicTag: 'Princípios Governança', durationHint: 'Teoria + Questões' },
  { id: 'vid-gp-9', youtubeId: 'Svn9Jktjohs', subjectId: 'gestao_publica', title: 'Política de Governança Pública: Mecanismos (Liderança, Estratégia e Controle)', channel: 'TEC Concursos', topicTag: 'Mecanismos Governança', durationHint: 'Aula completa' },
  { id: 'vid-gp-10', youtubeId: 'ctiCPCNBUBk', subjectId: 'gestao_publica', title: 'Governança Pública e Decisão Baseada em Evidências — Revisão Intensiva', channel: 'Administração Pública', topicTag: 'Revisão Governança', durationHint: 'Aula intensiva' },

  // Gestão de Pessoas (7 aulas)
  { id: 'vid-gpe-1', youtubeId: 'SjRwcFlFKb8', subjectId: 'gestao_pessoas', title: 'Questões FGV — Gestão de Pessoas para Concursos', channel: 'Administração FGV', topicTag: 'Questões FGV', durationHint: 'Resolução FGV' },
  { id: 'vid-gpe-2', youtubeId: 'Ibpyldtqe8o', subjectId: 'gestao_pessoas', title: 'Administração Pública e Gestão de Pessoas para Concursos', channel: 'Gestão de Pessoas', topicTag: 'Modelos & RH', durationHint: 'Aula completa' },
  { id: 'vid-gpe-3', youtubeId: 'feCLVDsVQYw', subjectId: 'gestao_pessoas', recommendedContestIds: ['iprev-ma-2026'], topicId: 'iprev-gp-selection', title: 'Gestão de Pessoas — Treinamento e Desenvolvimento (TD&E)', channel: 'Gestão de Pessoas', topicTag: 'TD&E', durationHint: 'Aula completa' },
  { id: 'vid-gpe-4', youtubeId: 'ZbFbgBdFGhI', subjectId: 'gestao_pessoas', title: 'FGV: Gestão de Pessoas — Métodos de Avaliação de Desempenho', channel: 'Administração FGV', topicTag: 'Avaliação Desempenho', durationHint: 'Foco FGV' },
  { id: 'vid-gpe-5', youtubeId: 'NgIWZfOrZ0o', subjectId: 'gestao_pessoas', title: 'Gestão de Desempenho (O Que Mais Cai em Concursos)', channel: 'Administração', topicTag: 'Desempenho', durationHint: 'Aula objetiva' },
  { id: 'vid-gpe-6', youtubeId: 'jEZ7mcdBow4', subjectId: 'gestao_pessoas', title: 'Treinamento, Desenvolvimento e Educação (TD&E) — Aula Completa', channel: 'RH Concursos', topicTag: 'Kirkpatrick & TD&E', durationHint: 'Aula completa' },
  { id: 'vid-gpe-7', youtubeId: 'fZnZ63dpRIY', subjectId: 'gestao_pessoas', title: 'Gestão de Desempenho x Avaliação de Desempenho (Diferenças-Chave)', channel: 'Administração Pública', topicTag: 'Desempenho', durationHint: 'Aula objetiva' },

  // Gestão Logística e Patrimonial (9 aulas)
  { id: 'vid-log-1', youtubeId: 'WSzViE4JOy8', subjectId: 'logistica_patrimonial', title: 'Aula Completa de Noções de Administração de Materiais', channel: 'TEC Concursos', topicTag: 'Admin. Materiais', durationHint: 'Aula completa' },
  { id: 'vid-log-2', youtubeId: 'FWlLRhzlocs', subjectId: 'logistica_patrimonial', title: 'Administração de Materiais — Prof. Ricardo Campanario', channel: 'Estratégia Concursos', topicTag: 'Estoques & ABC', durationHint: 'Aula completa' },
  { id: 'vid-log-3', youtubeId: 'ES0P0-dN4Kk', subjectId: 'logistica_patrimonial', title: 'Gestão Patrimonial para Concursos', channel: 'Administração', topicTag: 'Patrimônio', durationHint: 'Aula completa' },
  { id: 'vid-log-4', youtubeId: 'Xp-8sBopWl8', subjectId: 'logistica_patrimonial', title: 'Administração de Patrimônio, Materiais e Logística', channel: 'Concursos Públicos', topicTag: 'Logística & Patrimônio', durationHint: 'Revisão' },
  { id: 'vid-log-5', youtubeId: 'wCPlvsppdII', subjectId: 'logistica_patrimonial', title: 'Classificação de Materiais, Curva ABC/XYZ e Gestão de Estoques', channel: 'Recursos Materiais', topicTag: 'Curva ABC & XYZ', durationHint: 'Aula completa' },
  { id: 'vid-log-6', youtubeId: '7NyEjj_iGQI', subjectId: 'logistica_patrimonial', title: 'Ponto de Pedido, Estoque de Segurança e Recursos Patrimoniais (Questões)', channel: 'Administração Materiais', topicTag: 'Ponto de Pedido', durationHint: 'Cálculos práticos' },
  { id: 'vid-log-7', youtubeId: '_jxbQz3ki50', subjectId: 'logistica_patrimonial', title: 'Aulão de Curva ABC — Como Calcular e Aplicar na Gestão de Estoques', channel: 'Logística Prática', topicTag: 'Curva ABC', durationHint: 'Aulão' },
  { id: 'vid-log-8', youtubeId: 'zO4LGPUyESc', subjectId: 'logistica_patrimonial', title: 'Arquivologia para Concursos: Princípios, 3 Idades e Exercícios', channel: 'Arquivologia Concursos', topicTag: 'Arquivologia', durationHint: 'Teoria + Questões' },
  { id: 'vid-log-9', youtubeId: 'Edxj7WOosms', subjectId: 'logistica_patrimonial', title: 'Legislação Arquivística (Lei nº 8.159/91) e Tabela de Temporalidade', channel: 'Arquivologia Federal', topicTag: 'Lei 8.159/91', durationHint: 'Aula completa' },

  // Gestão Orçamentária e Financeira (10 aulas)
  { id: 'vid-gof-1', youtubeId: 'UF5vhHLvXbg', subjectId: 'orcamentaria_financeira', topicId: 'iprev-afo-planning', title: 'AFO para Concursos: PPA, LDO e LOA — Resumo Completo', channel: 'Diego Jacques', topicTag: 'PPA / LDO / LOA', durationHint: 'Resumo completo' },
  { id: 'vid-gof-2', youtubeId: '4r8e_bg_whU', subjectId: 'orcamentaria_financeira', title: 'PPA, LDO e LOA em 1 Aula', channel: 'Diego Jacques', topicTag: 'Ciclo Orçamentário', durationHint: 'Aula intensiva' },
  { id: 'vid-gof-3', youtubeId: 'Pecf9lc-UGo', subjectId: 'orcamentaria_financeira', topicId: 'iprev-dir-bidding', title: 'Nova Lei de Licitações e Contratos — Lei 14.133/2021 Esquematizada', channel: 'Licitações & Contratos', topicTag: 'Lei 14.133/2021', durationHint: 'Aula completa' },
  { id: 'vid-gof-4', youtubeId: '2TUR6tDnVcQ', subjectId: 'orcamentaria_financeira', recommendedContestIds: ['iprev-ma-2026'], topicId: 'iprev-afo-controls', title: 'Lei de Responsabilidade Fiscal (LC 101/2000) do Zero — Prof. Gabriela Zavadinack', channel: 'AFO & LRF', topicTag: 'LRF (LC 101/00)', durationHint: 'Aula completa' },
  { id: 'vid-gof-5', youtubeId: 'RFMOSmqsz8A', subjectId: 'orcamentaria_financeira', title: 'Noções de AFO e Orçamento Público — Prof. Luciana Marinho', channel: 'Estratégia Concursos', topicTag: 'AFO Completa', durationHint: 'Hora da verdade' },
  { id: 'vid-gof-6', youtubeId: 'QenNA5q3uDM', subjectId: 'orcamentaria_financeira', topicId: 'iprev-dir-bidding', title: 'As 5 Modalidades de Licitação na Lei nº 14.133/2021 (Pregão ao Diálogo)', channel: 'Contratos Públicos', topicTag: 'Modalidades 14.133', durationHint: 'Aula direta' },
  { id: 'vid-gof-7', youtubeId: 'tFoestWFnDY', subjectId: 'orcamentaria_financeira', topicId: 'iprev-dir-bidding', title: 'Lei 14.133/21: Fases do Art. 17, Dispensa vs. Inexigibilidade e Julgamento', channel: 'Licitações Concursos', topicTag: 'Fases & Contratação Direta', durationHint: 'Revisão 2026' },
  { id: 'vid-gof-8', youtubeId: 'IA14hlQRiC0', subjectId: 'orcamentaria_financeira', topicId: 'iprev-afo-execution', title: 'AFO: Restos a Pagar (Processados e Não Processados) — Aula Completa', channel: 'AFO Completa', topicTag: 'Restos a Pagar', durationHint: 'Aula completa' },
  { id: 'vid-gof-9', youtubeId: 'EMqeOp-DE1Q', subjectId: 'orcamentaria_financeira', topicId: 'iprev-afo-execution', title: 'Despesas de Exercícios Anteriores (DEA) vs. Restos a Pagar', channel: 'AFO Completa', topicTag: 'DEA & Despesa', durationHint: 'Aula completa' },
  { id: 'vid-gof-10', youtubeId: 'j_OxzRhNhtU', subjectId: 'orcamentaria_financeira', topicId: 'iprev-afo-execution', title: 'Suprimento de Fundos (Regime de Adiantamento) e Estágios da Despesa', channel: 'AFO Concursos', topicTag: 'Suprimento & Empenho', durationHint: 'Aula completa' },

  // Segurança Institucional (6 aulas)
  { id: 'vid-seg-1', youtubeId: 'TQ4yQXdSCxs', subjectId: 'seguranca_institucional', title: 'Curso de Segurança Institucional para Concursos — Prof. Alexandre Herculano', channel: 'Estratégia Concursos', topicTag: 'Seg. Institucional', durationHint: 'Curso completo' },
  { id: 'vid-seg-2', youtubeId: 'IPtSYbuicLI', subjectId: 'seguranca_institucional', title: 'Conceitos de Segurança Institucional — Wilson Garcia', channel: 'Segurança Institucional', topicTag: 'Conceitos & Crises', durationHint: 'Aula completa' },
  { id: 'vid-seg-3', youtubeId: 'eDfnWmZD8ps', subjectId: 'seguranca_institucional', title: 'Segurança da Informação: Gestão de Riscos', channel: 'Foco no Concurso', topicTag: 'Gestão de Riscos', durationHint: 'Aula completa' },
  { id: 'vid-seg-4', youtubeId: 'im-sJkT7sag', subjectId: 'seguranca_institucional', title: 'Fundamentos de Gestão de Riscos e NBR ISO 31.000', channel: 'Gestão de Riscos', topicTag: 'ISO 31000', durationHint: 'Aula especial' },
  { id: 'vid-seg-5', youtubeId: '3jT1kgmtGMU', subjectId: 'seguranca_institucional', title: 'Plano de Continuidade de Negócios (PCN), BIA, RTO e RPO — ISO 22301', channel: 'Gestão de Riscos & PCN', topicTag: 'PCN / BIA / RTO-RPO', durationHint: 'Aula completa' },
  { id: 'vid-seg-6', youtubeId: 'lKBmbe4yS1U', subjectId: 'seguranca_institucional', title: 'Integridade, Gestão de Riscos e Prevenção a Fraudes (Decreto 9.203/17)', channel: 'Legislação Federal', topicTag: 'Integridade & Fraudes', durationHint: 'Aula completa' },

  // Prova Discursiva / Redação FGV (6 aulas)
  { id: 'vid-red-1', youtubeId: 'cRSqJhj19xs', excludeContestIds: ['iprev-ma-2026'], subjectId: 'redacao', title: 'Como Argumentar com a Banca FGV na Redação', channel: 'Redação FGV', topicTag: 'Argumentação FGV', durationHint: 'Aula estratégica' },
  { id: 'vid-red-2', youtubeId: 'WuRGmM1RMFM', excludeContestIds: ['iprev-ma-2026'], subjectId: 'redacao', title: 'Modelo Nota Máxima de Redação | Banca FGV', channel: 'Redação para Concursos', topicTag: 'Estrutura Nota 10', durationHint: 'Análise de modelo' },
  { id: 'vid-red-3', youtubeId: 'b-FdNpgGlKQ', excludeContestIds: ['iprev-ma-2026'], subjectId: 'redacao', title: 'Redação e Discursivas para Concursos — Prof. Adriana Figueiredo', channel: 'Prof. Adriana Figueiredo', topicTag: 'Minicurso Discursiva', durationHint: 'Minicurso' },
  { id: 'vid-red-4', youtubeId: 'QXrW1BYAgyQ', excludeContestIds: ['iprev-ma-2026'], subjectId: 'redacao', title: 'Questão Discursiva FGV: Exemplo, Estrutura e Solução Comentada', channel: 'Prof. Alex Maia — Redação', topicTag: 'Modelo FGV', durationHint: 'Exemplo resolvido' },
  { id: 'vid-red-5', youtubeId: 'HenrjTzb8Tc', excludeContestIds: ['iprev-ma-2026'], subjectId: 'redacao', title: 'O Verbo do Comando na Discursiva FGV — Como Não Zerar a Abordagem', channel: 'Estuda com a Pat', topicTag: 'Comando FGV', durationHint: 'Dica decisiva' },
  { id: 'vid-red-6', youtubeId: 'rJdq7v8wU2M', excludeContestIds: ['iprev-ma-2026'], subjectId: 'redacao', title: 'Estratégia de Distribuição de Linhas e Critérios da Banca FGV', channel: 'Discursivas FGV', topicTag: '20 a 30 Linhas', durationHint: 'Guia rápido' },

  // Direito Previdenciário & RPPS (IPREV-MA / INSS — 5 aulas)
  { id: 'vid-prev-1', youtubeId: 'M11qlQfNvrM', subjectId: 'previdenciario', recommendedContestIds: ['iprev-ma-2026'], topicId: 'iprev-prev-regimes', title: 'Seguridade Social na CF/88: Saúde, Assistência e Previdência (Conceitos e Princípios)', channel: 'Direito Previdenciário', topicTag: 'Seguridade CF/88', durationHint: 'Aula completa' },
  { id: 'vid-prev-2', youtubeId: 'I4nbERVt1WE', subjectId: 'previdenciario', title: 'Princípios Constitucionais da Seguridade Social (Art. 194 CF/88)', channel: 'Previdenciário Esquematizado', topicTag: 'Princípios Art. 194', durationHint: 'Aula completa' },
  { id: 'vid-prev-3', youtubeId: 'Yu1nJ85Te4I', subjectId: 'previdenciario', recommendedContestIds: ['iprev-ma-2026'], topicId: 'iprev-prev-regimes', title: 'RPPS vs. RGPS e Regras de Aposentadoria após a Reforma (EC 103/2019)', channel: 'RPPS na Prática', topicTag: 'RPPS & EC 103/19', durationHint: 'Aula completa' },
  { id: 'vid-prev-4', youtubeId: 'Vv1xS73-sf0', subjectId: 'previdenciario', title: 'Benefícios Previdenciários, Carência e Pensão por Morte — Revisão Completa', channel: 'Previdenciário Concursos', topicTag: 'Benefícios & Carência', durationHint: 'Revisão' },
  { id: 'vid-prev-5', youtubeId: 'V83PE8ckGl0', subjectId: 'previdenciario', recommendedContestIds: ['iprev-ma-2026'], topicId: 'iprev-prev-financing', title: 'Questões Comentadas de Direito Previdenciário (Banca FCC / Cebraspe)', channel: 'Questões Previdenciário', topicTag: 'Questões FCC', durationHint: 'Resolução' },

  // História & Geografia do Maranhão (4 aulas)
  { id: 'vid-ma-1', youtubeId: '1Tbs1cd2Ak4', subjectId: 'historia_geo_ma', title: 'História do Maranhão para Concursos: França Equinocial, Beckman e Balaiada', channel: 'Maranhão Concursos', topicTag: 'História do MA', durationHint: 'Aula completa' },
  { id: 'vid-ma-2', youtubeId: '2UBe2F-3n20', subjectId: 'historia_geo_ma', title: 'Geografia do Maranhão: Mesorregiões, Biomas de Transição e Hidrografia', channel: 'Geografia MA', topicTag: 'Geografia do MA', durationHint: 'Aula completa' },
  { id: 'vid-ma-3', youtubeId: 'mSYbsfsWDC0', subjectId: 'historia_geo_ma', title: 'Economia Maranhense, Porto do Itaqui, MATOPIBA e Bacias Itapecuru/Mearim', channel: 'Atualidades MA', topicTag: 'Economia & Porto Itaqui', durationHint: 'Aulão' },
  { id: 'vid-ma-4', youtubeId: 'FlRa2QFYuW0', subjectId: 'historia_geo_ma', title: 'Questões de História e Geografia do Maranhão (Foco IPREV-MA / FCC)', channel: 'Maranhão em Questões', topicTag: 'Questões MA', durationHint: 'Exercícios' },

  // Conhecimentos Bancários (4 aulas)
  { id: 'vid-cb-1', youtubeId: 'cmBJ9dadVzY', subjectId: 'conhecimentos_bancarios', title: 'Sistema Financeiro Nacional (SFN): CMN, Banco Central e CVM', channel: 'Conhecimentos Bancários', topicTag: 'SFN / CMN / BCB', durationHint: 'Aula completa' },
  { id: 'vid-cb-2', youtubeId: 'zVjEEdJzZxo', subjectId: 'conhecimentos_bancarios', title: 'Política Monetária, Copom, Taxa Selic e Mercado de Câmbio', channel: 'Bancários Pro', topicTag: 'Selic & Copom', durationHint: 'Aula completa' },
  { id: 'vid-cb-3', youtubeId: 'u70YPTTdznE', subjectId: 'conhecimentos_bancarios', title: 'Garantias Bancárias (Aval, Fiança, Hipoteca, Alienação Fiduciária) & Pix', channel: 'Carreiras Bancárias', topicTag: 'Garantias & Pix', durationHint: 'Aula prática' },
  { id: 'vid-cb-4', youtubeId: 'WeKntkiPZEA', subjectId: 'conhecimentos_bancarios', title: 'Prevenção à Lavagem de Dinheiro (Lei nº 9.613/98) e Papel do COAF', channel: 'Compliance Bancário', topicTag: 'Lavagem de Dinheiro', durationHint: 'Aula completa' },

  // Direito Penal, Civil & Processual Civil (6 aulas)
  { id: 'vid-pcp-1', youtubeId: 'd5P1ODdPj2o', subjectId: 'penal_processual', title: 'Crimes contra a Administração Pública: Peculato, Concussão e Corrupção', channel: 'Penal Concursos', topicTag: 'Crimes Funcionais', durationHint: 'Aula completa' },
  { id: 'vid-pcp-2', youtubeId: 'l2sGCgIf_ik', subjectId: 'penal_processual', title: 'Prevaricação, Advocacia Administrativa e Condescendência Criminosa (CP)', channel: 'Penal Esquematizado', topicTag: 'Arts. 319–327 CP', durationHint: 'Aula direta' },
  { id: 'vid-pcp-3', youtubeId: '05E2EC-hhUk', subjectId: 'penal_processual', title: 'Direito Civil: Personalidade, Bens, Fatos e Negócios Jurídicos (LINDB)', channel: 'Civil para Tribunais', topicTag: 'Parte Geral CC', durationHint: 'Aula completa' },
  { id: 'vid-pcp-4', youtubeId: 'N8DdnvnniqY', subjectId: 'penal_processual', title: 'Processo Civil (CPC/2015): Prazos em Dias Úteis, Citação e Intimação', channel: 'CPC Concursos', topicTag: 'Atos & Prazos CPC', durationHint: 'Aula completa' },
  { id: 'vid-pcp-5', youtubeId: 'VTbnsdwGaVE', subjectId: 'penal_processual', title: 'Recursos no CPC/2015: Apelação, Agravo de Instrumento e Embargos', channel: 'Processo Civil Pro', topicTag: 'Recursos CPC', durationHint: 'Revisão' },
  { id: 'vid-pcp-6', youtubeId: 'wsYMAICY1Lc', subjectId: 'penal_processual', title: 'Questões de Tribunais (TJ-MA / MP-MA): Penal e Processo Civil', channel: 'Tribunais em Foco', topicTag: 'Questões TJ/MP', durationHint: 'Resolução' },

  // Controle Externo & Contabilidade Pública (TCE-MA — 3 aulas)
  { id: 'vid-ce-1', youtubeId: 'QwsJdwtG234', subjectId: 'controle_externo', title: 'Controle Externo na CF/88 (Arts. 70–75) e Competências dos Tribunais de Contas', channel: 'Controle Externo Pro', topicTag: 'Arts. 70–75 CF', durationHint: 'Aula completa' },
  { id: 'vid-ce-2', youtubeId: 'WLIy7ra1Ze4', subjectId: 'controle_externo', title: 'Auditoria Governamental, Fiscalização Contábil e Parecer Prévio vs. Julgamento', channel: 'TCE em Foco', topicTag: 'Auditoria & TCE', durationHint: 'Aula completa' },
  { id: 'vid-ce-3', youtubeId: '2erHSbBEm-s', subjectId: 'controle_externo', title: 'Contabilidade Aplicada ao Setor Público (MCASP): Receitas, Despesas e Balanços', channel: 'CASP Concursos', topicTag: 'CASP / MCASP', durationHint: 'Aula completa' },

  // IBGE — Conhecimentos Técnicos, Ética e Geografia (8 aulas)
  { id: 'vid-ibge-1', youtubeId: 'Dq_kS25HeGI', subjectId: 'ibge_tecnicos', title: 'Conhecimentos Técnicos do IBGE do Zero — Setor Censitário, Posto de Coleta e Pesquisas', channel: 'IBGE Concursos', topicTag: 'Setor & Coleta', durationHint: 'Aula 01' },
  { id: 'vid-ibge-2', youtubeId: 'eYL07-h2nkE', subjectId: 'ibge_tecnicos', title: 'Reta Final IBGE Pós-Edital: Conhecimentos Técnicos (APM / SCQ)', channel: 'Reta Final IBGE', topicTag: 'Conhecimentos Técnicos', durationHint: 'Simulado & Teoria' },
  { id: 'vid-ibge-3', youtubeId: 'npHGtf448z4', subjectId: 'ibge_tecnicos', title: 'Simulado Especial IBGE — Agente de Pesquisas e Mapeamento (APM)', channel: 'Prof. Leandro', topicTag: 'Simulado APM', durationHint: 'Resolução' },
  { id: 'vid-ibge-4', youtubeId: '1pNgdy3CAKA', subjectId: 'ibge_tecnicos', title: 'Correção Completa e Comentada — Simulado IBGE APM', channel: 'Concurso IBGE', topicTag: 'Questões APM', durationHint: 'Correção' },
  { id: 'vid-ibge-5', youtubeId: 'uqzLgPcKo2c', subjectId: 'ibge_tecnicos', title: 'Código de Ética do IBGE — Aula Completa Esquematizada (Petronio Castro)', channel: 'Petronio Castro', topicTag: 'Código de Ética IBGE', durationHint: 'Aula completa' },
  { id: 'vid-ibge-6', youtubeId: 'eJcucUJBIyc', subjectId: 'ibge_tecnicos', title: 'Ética no Serviço Público — IBGE (Revisão Final + Lei 8.112)', channel: 'Faz Questão', topicTag: 'Ética IBGE', durationHint: 'Revisão final' },
  { id: 'vid-ibge-7', youtubeId: '1DJEhMXyyT4', subjectId: 'geografia_geral', title: 'Reta Final IBGE Pós-Edital: Geografia do Brasil e Cartografia (Prof. Leandro Signori)', channel: 'Prof. Leandro Signori', topicTag: 'Geografia IBGE', durationHint: 'Aula completa' },
  { id: 'vid-ibge-8', youtubeId: 'T9nXJ5NhYt0', subjectId: 'geografia_geral', title: 'Como Gabaritar Geografia no Concurso IBGE (APM / SCQ)', channel: 'Projeto IBGE', topicTag: 'Cartografia & Biomas', durationHint: 'Estratégia' },

  // Legislação de Trânsito / CTB (DETRAN-MA — 4 aulas)
  { id: 'vid-tr-1', youtubeId: 'KWZbUlYVPvM', subjectId: 'legislacao_transito', title: 'CTB — Conceitos Fundamentais e Sistema Nacional de Trânsito (SNT)', channel: 'Aulas de Trânsito', topicTag: 'SNT & Conceitos', durationHint: 'Aula completa' },
  { id: 'vid-tr-2', youtubeId: '60f4z_nLpv4', subjectId: 'legislacao_transito', title: 'Código de Trânsito Brasileiro (Lei 9.503/97) — Artigos 7º ao 13', channel: 'Concursos Trânsito', topicTag: 'Órgãos do SNT', durationHint: 'Lei comentada' },
  { id: 'vid-tr-3', youtubeId: 'SSgxbEVhHkI', subjectId: 'legislacao_transito', title: 'Introdução ao CTB que Mais Cai em Prova — DETRAN', channel: 'Trânsito Fácil Online', topicTag: 'Revisão CTB', durationHint: 'Aula prática' },
  { id: 'vid-tr-4', youtubeId: 'onkjfsz1kfw', subjectId: 'legislacao_transito', title: 'Normas Gerais de Circulação e Conduta (Arts. 26 ao 39 do CTB)', channel: 'Direito de Trânsito', topicTag: 'Circulação & Preferência', durationHint: 'Artigos comentados' },
  // Videoaulas curadas por tópico do IBGE Recenseador (41 vídeos, 41/44 tópicos)
  ...IBGE_TOPIC_VIDEOS,
  // Videoaulas curadas por tópico do BCB (18 novos) e do IPREV-MA (43 novos);
  // vídeos do acervo geral mapeados a tópicos vivem em videoTopicMap.ts.
  ...BCB_TOPIC_VIDEOS,
  ...IPREV_TOPIC_VIDEOS,
];
