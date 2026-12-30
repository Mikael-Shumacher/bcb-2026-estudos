import { ContestConfig, ContestProfile, SubjectId, SubjectInfo } from '../types';
import { ESSAY_PROMPTS, EXAM_METADATA, MA_STATUTE_TOPIC, SUBJECTS, SUBJECT_MAP } from './syllabus';

function customizeSubject(
  baseId: SubjectId,
  overrides: Partial<Omit<SubjectInfo, 'id'>>
): SubjectInfo {
  const base = SUBJECT_MAP[baseId];
  const examQuestions = overrides.examQuestions ?? base.examQuestions;
  const weight = overrides.weight ?? base.weight;
  return {
    ...base,
    ...overrides,
    examQuestions,
    weight,
    maxPoints: Number((examQuestions * weight).toFixed(1)),
  };
}

const MA_DIREITO_TOPICS = [...SUBJECT_MAP.direito.topics, MA_STATUTE_TOPIC];

export const BUILTIN_CONTEST_CONFIGS: Record<string, ContestConfig> = {
  'bcb-2026': {
    id: 'bcb-2026',
    name: 'BCB 2026 — Técnico',
    orgao: 'Banco Central do Brasil',
    cargo: 'Técnico do BCB (Suporte Técnico Administrativo)',
    banca: 'FGV Conhecimento',
    estado: 'Nacional (10 capitais)',
    escolaridade: 'Nível Médio',
    remuneracao: 'R$ 8.300,00',
    statusLabel: 'Edital Publicado (02/2026)',
    examDate: '2027-04-11',
    durationMin: EXAM_METADATA.duracaoProvaMin,
    totalQuestions: 80,
    maxScore: 90,
    hasDiscursiva: true,
    discursivaMaxPoints: 60,
    minGeraisPct: 50,
    minEspecificosPct: 50,
    portalUrl: EXAM_METADATA.portalUrl,
    color: '#0b4f8a',
    subjects: SUBJECTS,
    essayPrompts: ESSAY_PROMPTS.map((p) => ({
      id: p.id,
      title: p.title,
      theme: p.title,
      guidance: p.context,
    })),
    editalPreamble: [
      'O conteúdo programático contempla legislação, jurisprudência e doutrina pertinentes aos temas. As alterações legislativas ocorridas após a publicação do Edital poderão ser exigidas nas provas.',
      'Em todas as matérias deverão ser considerados os enunciados de súmulas, sejam eles vinculantes ou não, recursos repetitivos e entendimento jurisprudencial dominante dos Tribunais Superiores.',
    ],
  },

  'iprev-ma-2026': {
    id: 'iprev-ma-2026',
    name: 'Maranhão — IPREV Técnico Previdenciário (Edital Unificado)',
    orgao: 'Instituto de Previdência dos Servidores do Estado do Maranhão',
    cargo: 'Técnico Previdenciário (Cód. 38 • Nível Médio • 30h)',
    banca: 'FCC (Fundação Carlos Chagas)',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio',
    remuneracao: 'R$ 2.507,00 + GEAP (Lei 12.419/2024) • 30h',
    statusLabel: 'Edital Unificado MA 01/2026 • Cargo 38 • FCC',
    examDate: '2027-04-11',
    durationMin: 180,
    totalQuestions: 50,
    maxScore: 10,
    hasDiscursiva: false,
    discursivaMaxPoints: 0,
    minGeraisPct: 0,
    minEspecificosPct: 0,
    portalUrl: 'https://www.concursosfcc.com.br/',
    color: '#0f766e',
    subjects: [
      customizeSubject('portugues', { module: 'gerais', examQuestions: 0, weight: 1.0 }),
      customizeSubject('rlm', {
        name: 'Matemática, Raciocínio Lógico & Estatística',
        shortName: 'Mat./RLM/Est.',
        module: 'gerais',
        examQuestions: 0,
        weight: 1.0,
      }),
      customizeSubject('historia_geo_ma', { module: 'gerais', examQuestions: 0, weight: 1.0 }),
      customizeSubject('tecnologia', {
        name: 'Informática, IA Generativa (Copilot/Gemini) & LGPD',
        shortName: 'Informática/IA',
        module: 'gerais',
        examQuestions: 0,
        weight: 1.0,
      }),
      customizeSubject('previdenciario', {
        name: 'Noções de Direito Previdenciário',
        shortName: 'Previdenciário',
        module: 'especificos',
        examQuestions: 0,
        weight: 2.0,
        topics: [
          { id: 'iprev-prev-1', code: '1', title: 'Previdência social e regimes previdenciários', details: 'Conceitos básicos de previdência social; Regime Geral de Previdência Social (RGPS); Regime Próprio de Previdência Social (RPPS); previdência complementar.' },
          { id: 'iprev-prev-2', code: '2', title: 'Financiamento e equilíbrio previdenciário', details: 'Princípios gerais do financiamento e do equilíbrio financeiro e atuarial.' },
          { id: 'iprev-prev-3', code: '3', title: 'Previdência dos servidores do Maranhão', details: 'Sistema previdenciário dos servidores públicos do Estado do Maranhão e sistema de proteção social dos militares estaduais.' },
        ],
      }),
      customizeSubject('direito', {
        name: 'Noções de Direito Constitucional e Administrativo',
        shortName: 'Const./Adm.',
        module: 'especificos',
        examQuestions: 0,
        weight: 2.0,
        topics: [
          { id: 'iprev-dir-1', code: '1', title: 'Constituição e direitos fundamentais', details: 'Constituição Federal de 1988; princípios fundamentais; direitos e garantias fundamentais; direitos e deveres individuais e coletivos; direitos sociais; nacionalidade e direitos políticos.' },
          { id: 'iprev-dir-2', code: '2', title: 'Estado, Poderes e Administração Pública', details: 'Organização do Estado; Administração Pública e servidores públicos; noções dos Poderes Legislativo, Executivo e Judiciário; princípios administrativos; órgãos e entidades; poderes e atos administrativos.' },
          { id: 'iprev-dir-3', code: '3', title: 'Servidores e processo administrativo', details: 'Direitos, deveres e responsabilidades dos servidores; processo e controle da Administração Pública; responsabilidade civil do Estado; improbidade administrativa (Lei nº 8.429/1992); Regime Jurídico dos Funcionários Públicos Civis do Maranhão.' },
          { id: 'iprev-dir-4', code: '4', title: 'Licitações e contratos', details: 'Licitações e contratos administrativos conforme a Lei nº 14.133/2021.' },
        ],
      }),
      customizeSubject('orcamentaria_financeira', {
        name: 'Administração Pública, Orçamento, Finanças e Contabilidade',
        shortName: 'Adm./AFO/Cont.',
        module: 'especificos',
        examQuestions: 0,
        weight: 2.0,
        topics: [
          { id: 'iprev-afo-1', code: '1', title: 'Planejamento e orçamento público', details: 'PPA, LDO e LOA; receitas e despesas públicas; fases da execução orçamentária e financeira; créditos adicionais; restos a pagar; suprimento de fundos.' },
          { id: 'iprev-afo-2', code: '2', title: 'Responsabilidade fiscal e legislação orçamentária', details: 'Lei de Responsabilidade Fiscal (Lei Complementar nº 101/2000); Lei nº 4.320/1964 e alterações; licitações, contratos e fiscalização de despesas.' },
          { id: 'iprev-afo-3', code: '3', title: 'Administração financeira e contabilidade', details: 'Planejamento e controle financeiro; orçamento e fluxo de caixa; receitas, despesas, custos e resultados; patrimônio, contabilidade e análise de demonstrativos financeiros.' },
        ],
      }),
      customizeSubject('gestao_pessoas', {
        name: 'Gestão de Pessoas',
        shortName: 'Gestão Pessoas',
        module: 'especificos',
        examQuestions: 0,
        weight: 2.0,
        topics: [
          { id: 'iprev-gp-1', code: '1', title: 'Práticas de gestão de pessoas', details: 'Recrutamento e seleção; treinamento e capacitação; avaliação de desempenho; motivação e trabalho em equipe; comunicação interpessoal e desenvolvimento profissional.' },
          { id: 'iprev-gp-2', code: '2', title: 'Relações e condições de trabalho', details: 'Qualidade de vida no trabalho; ética; cargos, salários e benefícios; jornada, férias, licenças e frequência; saúde e segurança do trabalho; prevenção ao assédio moral e sexual.' },
        ],
      }),
    ],
    editalPreamble: [
      'Edital Unificado SEAD-MA nº 01/2026 (FCC) — código 38: Técnico Previdenciário do IPREV-MA, nível médio, 30h, 13 vagas + cadastro de reserva, vencimento inicial de R$ 2.507,00 + GEAP.',
      'Prova prevista para 11/04/2027, pela manhã, com 3h: 20 questões de Conhecimentos Gerais (peso 1) e 30 de Conhecimentos Específicos (peso 2). O edital divulga apenas os totais por bloco, sem quantidade por disciplina. Nota final mínima: 6,00. Sem discursiva para nível médio.',
      'Inscrições de 05/01/2027 a 04/02/2027 (DARE até 05/02/2027). Cidades de prova: Balsas, Barra do Corda, Caxias, Colinas, Imperatriz, Pinheiro e São Luís.',
    ],
    essayPrompts: [],
  },

  'tj-ma-tecnico': {
    id: 'tj-ma-tecnico',
    name: 'TJ-MA — Técnico Judiciário',
    orgao: 'Tribunal de Justiça do Estado do Maranhão',
    cargo: 'Técnico Judiciário — Apoio Técnico / Direito (Nível Médio)',
    banca: 'FGV / IBGP / FCC',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio / Direito',
    remuneracao: 'R$ 4.800+ (com auxílios)',
    statusLabel: 'Carreira Tribunais MA',
    examDate: '2027-09-20',
    durationMin: 270,
    totalQuestions: 60,
    maxScore: 80,
    hasDiscursiva: true,
    discursivaMaxPoints: 40,
    minGeraisPct: 50,
    minEspecificosPct: 50,
    portalUrl: 'https://www.tjma.jus.br/',
    color: '#7c3aed',
    subjects: [
      customizeSubject('portugues', { module: 'gerais', examQuestions: 10, weight: 1.0 }),
      customizeSubject('rlm', { module: 'gerais', examQuestions: 5, weight: 1.0 }),
      customizeSubject('historia_geo_ma', { module: 'gerais', examQuestions: 5, weight: 1.0 }),
      customizeSubject('tecnologia', { name: 'Noções de Informática', shortName: 'Informática', module: 'gerais', examQuestions: 5, weight: 1.0 }),
      customizeSubject('direito', { module: 'especificos', examQuestions: 12, weight: 1.5, topics: MA_DIREITO_TOPICS }),
      customizeSubject('penal_processual', { module: 'especificos', examQuestions: 15, weight: 1.5 }),
      customizeSubject('gestao_publica', { name: 'Administração Pública & PJe', shortName: 'Gestão/PJe', module: 'especificos', examQuestions: 8, weight: 1.5 }),
    ],
    essayPrompts: [
      {
        id: 'tjma-red-1',
        title: 'Acesso à Justiça, Celeridade Processual e Processo Judicial Eletrônico no Poder Judiciário Maranhense',
        theme: 'Eficiência no Poder Judiciário',
        guidance: 'Redija texto dissertativo-argumentativo (20 a 30 linhas) articulando o princípio constitucional da duração razoável do processo (art. 5º, LXXVIII, CF) e a transformação digital nos tribunais.',
      },
    ],
  },

  'mp-ma-tecnico': {
    id: 'mp-ma-tecnico',
    name: 'MP-MA — Técnico Ministerial',
    orgao: 'Ministério Público do Estado do Maranhão',
    cargo: 'Técnico Ministerial — Área Administrativa / Direito',
    banca: 'Instituto AOCP / FCC',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio / Direito',
    remuneracao: 'R$ 4.500+ (com benefícios)',
    statusLabel: 'Ministério Público MA',
    examDate: '2027-10-15',
    durationMin: 240,
    totalQuestions: 60,
    maxScore: 80,
    hasDiscursiva: true,
    discursivaMaxPoints: 40,
    minGeraisPct: 50,
    minEspecificosPct: 50,
    portalUrl: 'https://www.mpma.mp.br/',
    color: '#991b1b',
    subjects: [
      customizeSubject('portugues', { module: 'gerais', examQuestions: 10, weight: 1.0 }),
      customizeSubject('rlm', { module: 'gerais', examQuestions: 5, weight: 1.0 }),
      customizeSubject('cidadania', { module: 'gerais', examQuestions: 5, weight: 1.0 }),
      customizeSubject('tecnologia', { name: 'Informática & LGPD', shortName: 'Informática', module: 'gerais', examQuestions: 5, weight: 1.0 }),
      customizeSubject('direito', { module: 'especificos', examQuestions: 13, weight: 1.5, topics: MA_DIREITO_TOPICS }),
      customizeSubject('penal_processual', { module: 'especificos', examQuestions: 12, weight: 1.5 }),
      customizeSubject('gestao_publica', { module: 'especificos', examQuestions: 10, weight: 1.5 }),
    ],
    essayPrompts: [
      {
        id: 'mpma-red-1',
        title: 'O Papel do Ministério Público na Defesa da Probidade Administrativa e dos Direitos Fundamentais',
        theme: 'Improbidade e Controle Institucional',
        guidance: 'Analise a atuação ministerial à luz da CF/88 (arts. 127–129) e da Lei nº 8.429/1992 (atualizada pela Lei nº 14.230/2021).',
      },
    ],
  },

  'tce-ma-tecnico': {
    id: 'tce-ma-tecnico',
    name: 'TCE-MA — Apoio ao Controle Externo',
    orgao: 'Tribunal de Contas do Estado do Maranhão',
    cargo: 'Analista/Técnico Estadual de Apoio ao Controle Externo (Nível Médio)',
    banca: 'Cebraspe (CESPE)',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio / Direito / Contábeis',
    remuneracao: 'R$ 5.400+',
    statusLabel: 'Controle Externo MA',
    examDate: '2027-08-22',
    durationMin: 240,
    totalQuestions: 60,
    maxScore: 80,
    hasDiscursiva: true,
    discursivaMaxPoints: 40,
    minGeraisPct: 50,
    minEspecificosPct: 50,
    portalUrl: 'https://www.tce.ma.gov.br/',
    color: '#1d4ed8',
    subjects: [
      customizeSubject('portugues', { module: 'gerais', examQuestions: 10, weight: 1.0 }),
      customizeSubject('rlm', { module: 'gerais', examQuestions: 5, weight: 1.0 }),
      customizeSubject('tecnologia', { module: 'gerais', examQuestions: 5, weight: 1.0 }),
      customizeSubject('direito', { module: 'especificos', examQuestions: 12, weight: 1.5, topics: MA_DIREITO_TOPICS }),
      customizeSubject('controle_externo', { module: 'especificos', examQuestions: 16, weight: 1.5 }),
      customizeSubject('orcamentaria_financeira', { module: 'especificos', examQuestions: 12, weight: 1.5 }),
    ],
    essayPrompts: [
      {
        id: 'tcema-red-1',
        title: 'Controle Externo, Lei de Responsabilidade Fiscal e Transparência dos Gastos Municipais no Maranhão',
        theme: 'Fiscalização e Responsabilidade Fiscal',
        guidance: 'Disserte sobre a missão constitucional dos Tribunais de Contas (arts. 70–75 CF) na fiscalização preventiva e corretiva das contas públicas.',
      },
    ],
  },

  'detran-ma-assistente': {
    id: 'detran-ma-assistente',
    name: 'DETRAN-MA — Assistente de Trânsito',
    orgao: 'Departamento Estadual de Trânsito do Maranhão',
    cargo: 'Assistente de Trânsito (Cód. 37 • Concurso Unificado MA • 30h)',
    banca: 'FCC (Fundação Carlos Chagas)',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio',
    remuneracao: 'R$ 2.080,24 + GAT (Lei 12.420/2024) • 30h',
    statusLabel: 'Edital Unificado MA 01/2026 • 55 vagas (FCC)',
    examDate: '2027-04-11',
    durationMin: 180,
    totalQuestions: 50,
    maxScore: 80,
    hasDiscursiva: false,
    discursivaMaxPoints: 0,
    minGeraisPct: 50,
    minEspecificosPct: 50,
    portalUrl: 'https://www.concursosfcc.com.br/',
    color: '#0369a1',
    subjects: [
      customizeSubject('portugues', { module: 'gerais', examQuestions: 8, weight: 1.0 }),
      customizeSubject('rlm', { module: 'gerais', examQuestions: 4, weight: 1.0 }),
      customizeSubject('historia_geo_ma', { module: 'gerais', examQuestions: 4, weight: 1.0 }),
      customizeSubject('tecnologia', { name: 'Noções de Informática', shortName: 'Informática', module: 'gerais', examQuestions: 4, weight: 1.0 }),
      customizeSubject('legislacao_transito', { module: 'especificos', examQuestions: 18, weight: 2.0 }),
      customizeSubject('direito', { name: 'Direito Const., Adm. & Lei 6.107/MA', shortName: 'Dir. + Lei 6.107', module: 'especificos', examQuestions: 12, weight: 2.0, topics: MA_DIREITO_TOPICS }),
    ],
    essayPrompts: [],
  },

  'inss-tecnico': {
    id: 'inss-tecnico',
    name: 'INSS — Técnico do Seguro Social',
    orgao: 'Instituto Nacional do Seguro Social',
    cargo: 'Técnico do Seguro Social (Nível Médio)',
    banca: 'Cebraspe (CESPE)',
    estado: 'Nacional (inclui Gerência São Luís/Imperatriz MA)',
    escolaridade: 'Nível Médio',
    remuneracao: 'R$ 5.938,00',
    statusLabel: 'Carreira Previdenciária Federal',
    examDate: '2027-11-15',
    durationMin: 210,
    totalQuestions: 60,
    maxScore: 90,
    hasDiscursiva: false,
    discursivaMaxPoints: 0,
    minGeraisPct: 30,
    minEspecificosPct: 30,
    portalUrl: 'https://www.gov.br/inss/',
    color: '#0d9488',
    subjects: [
      customizeSubject('portugues', { module: 'gerais', examQuestions: 8, weight: 1.0 }),
      customizeSubject('rlm', { module: 'gerais', examQuestions: 4, weight: 1.0 }),
      customizeSubject('tecnologia', { name: 'Noções de Informática', shortName: 'Informática', module: 'gerais', examQuestions: 4, weight: 1.0 }),
      customizeSubject('cidadania', { name: 'Ética no Serviço Público (Dec. 1.171/94)', shortName: 'Ética', module: 'gerais', examQuestions: 4, weight: 1.0 }),
      customizeSubject('direito', { name: 'Direito Constitucional, Adm. & Lei 8.112', shortName: 'Dir. Const/Adm', module: 'especificos', examQuestions: 10, weight: 1.75 }),
      customizeSubject('previdenciario', { name: 'Seguridade Social & RGPS (Leis 8.212/8.213)', shortName: 'Previdenciário', module: 'especificos', examQuestions: 30, weight: 1.75 }),
    ],
    essayPrompts: [],
  },

  'bb-escriturario': {
    id: 'bb-escriturario',
    name: 'Banco do Brasil — Escriturário',
    orgao: 'Banco do Brasil S.A.',
    cargo: 'Escriturário — Agente Comercial (Nível Médio)',
    banca: 'Fundação Cesgranrio',
    estado: 'Nacional (vagas no Maranhão)',
    escolaridade: 'Nível Médio',
    remuneracao: 'R$ 5.436,00 + PLR e VA/VR',
    statusLabel: 'Carreira Bancária Federal',
    examDate: '2027-09-12',
    durationMin: 300,
    totalQuestions: 70,
    maxScore: 100,
    hasDiscursiva: true,
    discursivaMaxPoints: 100,
    minGeraisPct: 50,
    minEspecificosPct: 50,
    portalUrl: 'https://www.bb.com.br/',
    color: '#ca8a04',
    subjects: [
      customizeSubject('portugues', { module: 'gerais', examQuestions: 10, weight: 1.5 }),
      customizeSubject('rlm', { name: 'Matemática Financeira & Lógica', shortName: 'Mat. Fin.', module: 'gerais', examQuestions: 10, weight: 1.5 }),
      customizeSubject('tecnologia', { name: 'Informática, SQL, Segurança & IA', shortName: 'Informática', module: 'especificos', examQuestions: 15, weight: 1.5 }),
      customizeSubject('conhecimentos_bancarios', { module: 'especificos', examQuestions: 20, weight: 1.5 }),
      customizeSubject('gestao_publica', { name: 'Vendas, Negociação, CDC & Atendimento', shortName: 'Vendas/Atend.', module: 'especificos', examQuestions: 15, weight: 1.2 }),
    ],
    essayPrompts: [
      {
        id: 'bb-red-1',
        title: 'Inclusão Financeira Digital, Pix e Proteção de Dados dos Clientes no Sistema Bancário Brasileiro',
        theme: 'Sistema Financeiro e Cidadania Digital',
        guidance: 'Redação dissertativo-argumentativa estilo Cesgranrio sobre como bancos públicos promovem inclusão financeira segura com Open Finance e LGPD.',
      },
    ],
  },

  'ibge-apm-2026': {
    id: 'ibge-apm-2026',
    name: 'IBGE — Recenseador (Edital 10/2021)',
    orgao: 'Instituto Brasileiro de Geografia e Estatística (IBGE)',
    cargo: 'Recenseador — Censo Demográfico 2022',
    banca: 'FGV',
    estado: 'Nacional',
    escolaridade: 'Ensino Fundamental completo',
    remuneracao: 'Por produção (conforme edital)',
    statusLabel: 'Edital histórico 10/2021 • prova aplicada em 27/03/2022',
    examDate: '2022-03-27',
    durationMin: 180,
    totalQuestions: 50,
    maxScore: 50,
    hasDiscursiva: false,
    discursivaMaxPoints: 0,
    minGeraisPct: 0,
    minEspecificosPct: 0,
    portalUrl: 'https://conhecimento.fgv.br/concursos/ibgepss21',
    color: '#0d9488',
    subjects: [
      customizeSubject('portugues', { module: 'gerais', examQuestions: 10, weight: 1.0 }),
      customizeSubject('rlm', { name: 'Matemática', shortName: 'Matemática', module: 'gerais', examQuestions: 10, weight: 1.0 }),
      customizeSubject('cidadania', { name: 'Ética no Serviço Público', shortName: 'Ética', module: 'gerais', examQuestions: 5, weight: 1.0 }),
      customizeSubject('ibge_tecnicos', { name: 'Conhecimentos Técnicos do Censo (Recenseador)', shortName: 'Técnicos Censo', module: 'especificos', examQuestions: 25, weight: 1.0 }),
    ],
    essayPrompts: [],
  },

  'enem-2026': {
    id: 'enem-2026',
    name: 'ENEM — 1º e 2º Dias + Redação 1000',
    orgao: 'INEP / Ministério da Educação (MEC)',
    cargo: 'Exame Nacional do Ensino Médio (SiSU / ProUni / FIES)',
    banca: 'INEP / MEC',
    estado: 'Nacional (Todo o Brasil)',
    escolaridade: 'Ensino Médio / Vestibular',
    remuneracao: 'Vagas em Universidades Públicas / Medicina',
    statusLabel: 'Exame Nacional • TRI + Redação 1000',
    examDate: '2026-11-08',
    durationMin: 330,
    totalQuestions: 180,
    maxScore: 1000,
    hasDiscursiva: true,
    discursivaMaxPoints: 1000,
    minGeraisPct: 50,
    minEspecificosPct: 50,
    portalUrl: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/avaliacao-e-exames-educacionais/enem',
    color: '#0284c7',
    subjects: [
      customizeSubject('portugues', {
        name: 'Linguagens, Códigos e Interpretação (ENEM)',
        shortName: 'Linguagens',
        module: 'gerais',
        examQuestions: 40,
        weight: 1.0,
      }),
      customizeSubject('ingles', {
        name: 'Língua Inglesa (5q ENEM)',
        shortName: 'Inglês',
        module: 'gerais',
        examQuestions: 5,
        weight: 1.0,
      }),
      customizeSubject('humanas_filosofia', {
        name: 'História, Filosofia e Sociologia (ENEM)',
        shortName: 'Humanas/Filo',
        module: 'gerais',
        examQuestions: 25,
        weight: 1.0,
      }),
      customizeSubject('geografia_geral', {
        name: 'Geografia Geral, do Brasil e Cartografia (ENEM)',
        shortName: 'Geografia',
        module: 'gerais',
        examQuestions: 20,
        weight: 1.0,
      }),
      customizeSubject('rlm', {
        name: 'Matemática e suas Tecnologias (45q ENEM)',
        shortName: 'Matemática',
        module: 'especificos',
        examQuestions: 45,
        weight: 1.2,
      }),
      customizeSubject('fisica', { module: 'especificos', examQuestions: 15, weight: 1.1 }),
      customizeSubject('quimica', { module: 'especificos', examQuestions: 15, weight: 1.1 }),
      customizeSubject('biologia', { module: 'especificos', examQuestions: 15, weight: 1.1 }),
    ],
    essayPrompts: [
      {
        id: 'enem-red-1',
        title: 'Desafios da alfabetização científica e combate à desinformação em saúde no Brasil',
        theme: 'Saúde Pública e Ciência (5 Competências)',
        guidance: 'Modelo ENEM (até 30 linhas, nota 0–1000): C1 norma culta; C2 repertório sociocultural produtivo; C3 projeto de texto argumentativo; C4 conectivos inter/intraparágrafos; C5 proposta de intervenção com 5 elementos (Agente, Ação, Meio/Modo, Efeito/Finalidade e Detalhamento).',
      },
      {
        id: 'enem-red-2',
        title: 'Caminhos para reduzir a desigualdade educacional digital entre jovens de baixa renda no Brasil',
        theme: 'Educação e Inclusão Digital (5 Competências)',
        guidance: 'Articule dados de conectividade, papel do Estado (CF/88 art. 205), repertório sociológico/filosófico (Zygmunt Bauman, Paulo Freire ou Constituição Cidadã) e conclua com proposta de intervenção completa respeitando os direitos humanos.',
      },
      {
        id: 'enem-red-3',
        title: 'Impactos das mudanças climáticas e preservação dos biomas brasileiros na segurança alimentar',
        theme: 'Meio Ambiente e Sociedade (5 Competências)',
        guidance: 'Relacione Amazônia, Cerrado e Mata dos Cocais (MA) com economia sustentável, direitos das comunidades tradicionais e proposta de intervenção com os 5 elementos exigidos pelo INEP.',
      },
    ],
    editalPreamble: [
      'Avaliação pela Teoria de Resposta ao Item (TRI): valorize a coerência pedagógica — priorize acertar questões fáceis e médias antes de gastar tempo excessivo em itens difíceis.',
      'Estrutura oficial: 1º Dia (5h30) = 45 Linguagens + 45 Ciências Humanas + Redação (0–1000 pts); 2º Dia (5h00) = 45 Matemática + 45 Ciências da Natureza (Física, Química e Biologia).',
    ],
  },

  'ita-2027': {
    id: 'ita-2027',
    name: 'ITA — Instituto Tecnológico de Aeronáutica (1ª e 2ª Fases)',
    orgao: 'Instituto Tecnológico de Aeronáutica (ITA / DCTA)',
    cargo: 'Vestibular Engenharia Aeroespacial, Computação, Eletrônica e Mecânica',
    banca: 'ITA / DCTA',
    estado: 'Nacional (São José dos Campos — SP / Fortaleza — CE)',
    escolaridade: 'Ensino Médio (Alto Nível Exatas)',
    remuneracao: 'Formação Gratuita + Carreira Engenharia de Ponta',
    statusLabel: '1ª Fase Objetiva + 2ª Fase Discursiva',
    examDate: '2026-10-18',
    durationMin: 300,
    totalQuestions: 60,
    maxScore: 100,
    hasDiscursiva: true,
    discursivaMaxPoints: 100,
    minGeraisPct: 40,
    minEspecificosPct: 50,
    portalUrl: 'https://www.vestibular.ita.br/',
    color: '#1e3a8a',
    subjects: [
      customizeSubject('matematica_ita', {
        name: 'Matemática ITA (Complexos, Polinômios, Matrizes & Analítica)',
        shortName: 'Mat. ITA',
        module: 'especificos',
        examQuestions: 12,
        weight: 2.0,
      }),
      customizeSubject('fisica', {
        name: 'Física ITA (Mecânica, Eletromagnetismo, Óptica & Moderna)',
        shortName: 'Física ITA',
        module: 'especificos',
        examQuestions: 12,
        weight: 2.0,
      }),
      customizeSubject('quimica', {
        name: 'Química ITA (Físico-Química, Inorgânica & Orgânica)',
        shortName: 'Química ITA',
        module: 'especificos',
        examQuestions: 12,
        weight: 2.0,
      }),
      customizeSubject('portugues', {
        name: 'Português, Gramática Avançada e Literatura (ITA)',
        shortName: 'Port./Lit.',
        module: 'gerais',
        examQuestions: 12,
        weight: 1.5,
      }),
      customizeSubject('ingles', {
        name: 'Língua Inglesa ITA (Gramática, Phrasal Verbs & Leitura)',
        shortName: 'Inglês ITA',
        module: 'gerais',
        examQuestions: 12,
        weight: 1.0,
      }),
    ],
    essayPrompts: [
      {
        id: 'ita-red-1',
        title: 'A responsabilidade ética da engenharia e da inteligência artificial diante dos limites do progresso tecnológico',
        theme: 'Filosofia da Ciência e Tecnologia (Estilo ITA)',
        guidance: 'Redação dissertativo-argumentativa de alto rigor conceitual e precisão lexical, sem obrigatoriedade de proposta interventiva estilo ENEM: privilegie tese crítica original, argumentação lógica e repertório filosófico/científico.',
      },
      {
        id: 'ita-red-2',
        title: 'A tensão entre mérito individual, cooperação científica e desenvolvimento soberano nacional',
        theme: 'Ciência, Sociedade e Soberania (Estilo ITA)',
        guidance: 'Construa uma análise aprofundada com coesão coesa, variedade sintática culta e progressão argumentativa rigorosa, característica das provas discursivas do ITA.',
      },
    ],
    editalPreamble: [
      '1ª Fase Objetiva: 60 questões (12 de Matemática, 12 de Física, 12 de Química, 12 de Português e 12 de Inglês) em 5 horas — exige domínio conceitual, álgebra limpa e eliminação rápida de absurdos dimensionais.',
      '2ª Fase Discursiva: Provas analíticas de Matemática, Física e Química (10 questões cada) + Redação — use os PDFs Poliedro, Eleva, Saraeva, Farias Brito e Provas Antigas disponíveis na aba Estudar → Drive & Cursos.',
    ],
  },

  'oab-exame-ordem': {
    id: 'oab-exame-ordem',
    name: 'OAB — Exame de Ordem Unificado (1ª e 2ª Fases FGV)',
    orgao: 'Ordem dos Advogados do Brasil (CFOAB)',
    cargo: 'Advogado — Habilitação Profissional (FGV)',
    banca: 'FGV Conhecimento',
    estado: 'Nacional (Todas as Seccionais / OAB-MA)',
    escolaridade: 'Bacharelado / Estudante de Direito',
    remuneracao: 'Exercício Pleno da Advocacia',
    statusLabel: 'Exame Nacional • Corte 40/80 (50%)',
    examDate: '2027-02-28',
    durationMin: 300,
    totalQuestions: 80,
    maxScore: 80,
    hasDiscursiva: true,
    discursivaMaxPoints: 10,
    minGeraisPct: 50,
    minEspecificosPct: 50,
    portalUrl: 'https://oab.fgv.br/',
    color: '#991b1b',
    subjects: [
      customizeSubject('oab_etica', { module: 'especificos', examQuestions: 8, weight: 1.0 }),
      customizeSubject('direito', {
        name: 'Direito Constitucional, Administrativo & Direitos Humanos',
        shortName: 'Const/Adm/DH',
        module: 'especificos',
        examQuestions: 15,
        weight: 1.0,
      }),
      customizeSubject('oab_privado', { module: 'especificos', examQuestions: 22, weight: 1.0 }),
      customizeSubject('penal_processual', {
        name: 'Direito Penal e Processo Penal (OAB)',
        shortName: 'Penal/CPP',
        module: 'especificos',
        examQuestions: 14,
        weight: 1.0,
      }),
      customizeSubject('oab_trabalho_trib', { module: 'especificos', examQuestions: 16, weight: 1.0 }),
      customizeSubject('cidadania', {
        name: 'Filosofia do Direito, Ética e Legislação Complementar',
        shortName: 'Filo/Ética',
        module: 'gerais',
        examQuestions: 5,
        weight: 1.0,
      }),
    ],
    essayPrompts: [
      {
        id: 'oab-peca-1',
        title: '2ª Fase OAB (Constitucional): Mandado de Segurança com Pedido Liminar',
        theme: 'Peça Prático-Profissional (0–5,0 pts)',
        guidance: 'Estruture: Endereçamento correto, qualificação (sem inventar dados!), cabimento (art. 5º, LXIX, CF e Lei 12.016/09), autoridade coatora e pessoa jurídica interessada, fatos, fundamentos jurídicos, liminar (fumus boni iuris e periculum in mora), pedidos e valor da causa.',
      },
      {
        id: 'oab-peca-2',
        title: '2ª Fase OAB (Civil): Petição Inicial de Ação Indenizatória c/c Tutela de Urgência',
        theme: 'Peça Prático-Profissional (0–5,0 pts)',
        guidance: 'Observe os requisitos do art. 319 do CPC/2015: juízo competente, qualificação, fatos e fundamentos jurídicos (responsabilidade civil/CDC), tutela provisória de urgência (art. 300 CPC), pedidos determinados, provas, opção pela audiência (art. 334) e valor da causa.',
      },
      {
        id: 'oab-peca-3',
        title: '2ª Fase OAB (Trabalho): Reclamação Trabalhista (Rito Ordinário / Sumaríssimo)',
        theme: 'Peça Prático-Profissional (0–5,0 pts)',
        guidance: 'Indique competência territorial (art. 651 CLT), indicação do rito, preliminares (justiça gratuita / tutela), mérito item a item com indicação líquida do valor de cada pedido (art. 840, § 1º, CLT), honorários advocatícios sucumbenciais (art. 791-A CLT) e requerimentos finais.',
      },
    ],
    editalPreamble: [
      '1ª Fase (Objetiva FGV): 80 questões de múltipla escolha (A–D) em 5 horas. Aprovação com mínimo de 40 acertos (50%) — Ética Profissional, Civil, CPC, Constitucional, Trabalho e Penal somam mais de 60% da prova.',
      '2ª Fase (Prático-Profissional): 1 Peça Profissional (5,0 pts) + 4 Questões Discursivas (1,25 pt cada). Aprovação com nota mínima 6,0 pontos. Consulte o Vade Mecum atualizado (Estatuto OAB, CLT, CTN, CF/88 e Súmulas STF/STJ) direto na aba Estudar!',
    ],
  },
};

export function inferSubjectFromLabel(raw: string): SubjectId {
  const s = raw.toLowerCase();
  if (s.includes('oab') || s.includes('estatuto da advocacia') || s.includes('prerrogativ') || s.includes('honorário')) return 'oab_etica';
  if (s.includes('clt') || s.includes('trabalh') || s.includes('tribut') || s.includes('ctn') || s.includes('icms')) return 'oab_trabalho_trib';
  if (s.includes('consumidor') || s.includes('cdc') || s.includes('empresarial') || s.includes('falência') || s.includes('civil') || s.includes('cpc')) return 'oab_privado';
  if (s.includes('física') || s.includes('fisica') || s.includes('mecân') || s.includes('termodin') || s.includes('óptica') || s.includes('eletromag')) return 'fisica';
  if (s.includes('químic') || s.includes('quimic') || s.includes('estequio') || s.includes('orgânic') || s.includes('ph ') || s.includes('átomo')) return 'quimica';
  if (s.includes('biolog') || s.includes('ecolog') || s.includes('genétic') || s.includes('citolog') || s.includes('fisiolog')) return 'biologia';
  if (s.includes('filosof') || s.includes('sociolog') || s.includes('história geral') || s.includes('história do brasil') || s.includes('humanas')) return 'humanas_filosofia';
  if (s.includes('inglês') || s.includes('ingles') || s.includes('english') || s.includes('phrasal')) return 'ingles';
  if (s.includes('complexo') || s.includes('polinôm') || s.includes('cônica') || s.includes('ita') || s.includes('ime')) return 'matematica_ita';
  if (s.includes('ibge') || s.includes('censo') || s.includes('pnad') || s.includes('setor censit')) return 'ibge_tecnicos';
  if (s.includes('previden') || s.includes('rpps') || s.includes('rgps') || s.includes('inss') || s.includes('iprev')) return 'previdenciario';
  if (s.includes('maranh') || (s.includes('hist') && s.includes('ma'))) return 'historia_geo_ma';
  if (s.includes('geograf') || s.includes('cartograf') || s.includes('bioma')) return 'geografia_geral';
  if (s.includes('hist')) return 'humanas_filosofia';
  if (s.includes('bancar') || s.includes('sfn') || s.includes('mercado financ') || s.includes('vendas')) return 'conhecimentos_bancarios';
  if (s.includes('penal') || s.includes('process')) return 'penal_processual';
  if (s.includes('controle') || s.includes('auditor') || s.includes('contab')) return 'controle_externo';
  if (s.includes('transit') || s.includes('trânsit') || s.includes('ctb') || s.includes('detran')) return 'legislacao_transito';
  if (s.includes('portug') || s.includes('redaç') || s.includes('reda')) return 'portugues';
  if (s.includes('lógic') || s.includes('logic') || s.includes('matem') || s.includes('financ')) return 'rlm';
  if (s.includes('inform') || s.includes('tecnol') || s.includes('sql') || s.includes('dados') || s.includes('ia')) return 'tecnologia';
  if (s.includes('étic') || s.includes('etic') || s.includes('cidadan') || s.includes('improb')) return 'cidadania';
  if (s.includes('orçament') || s.includes('afo') || s.includes('lrf') || s.includes('licit')) return 'orcamentaria_financeira';
  if (s.includes('pesso') || s.includes('rh') || s.includes('td&e')) return 'gestao_pessoas';
  if (s.includes('logist') || s.includes('materi') || s.includes('patrim') || s.includes('arquiv')) return 'logistica_patrimonial';
  if (s.includes('seguran')) return 'seguranca_institucional';
  if (s.includes('gest')) return 'gestao_publica';
  return 'direito';
}

/**
 * Retorna a configuração completa e adaptativa do concurso ativo.
 * Se for um concurso embutido (IPREV-MA, BCB, TJ-MA, MP-MA, TCE-MA, DETRAN-MA, INSS, BB),
 * devolve a grade oficial exata. Se for um concurso personalizado do usuário, monta
 * automaticamente os módulos e pesos com base nos tópicos cadastrados.
 */
export function getContestConfig(contest: ContestProfile): ContestConfig {
  const builtin = BUILTIN_CONTEST_CONFIGS[contest.id];
  if (builtin) {
    return {
      ...builtin,
      name: contest.name || builtin.name,
      examDate: contest.examDate || builtin.examDate,
      color: contest.color || builtin.color,
    };
  }

  // Concurso customizado criado pelo usuário
  const pickedIds = Array.from(
    new Set(
      (contest.customTopics ?? []).map((t) => inferSubjectFromLabel(`${t.subject} ${t.title}`))
    )
  );
  if (pickedIds.length === 0) {
    pickedIds.push('portugues', 'rlm', 'tecnologia', 'direito');
  }

  const subjects: SubjectInfo[] = pickedIds.map((id, idx) => {
    const isGeneral = ['portugues', 'rlm', 'tecnologia', 'cidadania', 'historia_geo_ma'].includes(id);
    return customizeSubject(id, {
      module: isGeneral ? 'gerais' : 'especificos',
      examQuestions: isGeneral ? 6 : 10,
      weight: isGeneral ? 1.0 : 1.5,
      color: SUBJECT_MAP[id]?.color ?? (idx % 2 === 0 ? '#0b4f8a' : '#0d9488'),
    });
  });

  const totalQuestions = subjects.reduce((a, s) => a + s.examQuestions, 0);
  const maxScore = Number(subjects.reduce((a, s) => a + s.maxPoints, 0).toFixed(1));

  return {
    id: contest.id,
    name: contest.name,
    orgao: contest.orgao,
    cargo: contest.cargo,
    banca: contest.banca,
    estado: 'Maranhão / Brasil',
    escolaridade: 'Nível Médio / Direito',
    remuneracao: 'Conforme Edital',
    statusLabel: 'Edital Personalizado',
    examDate: contest.examDate,
    durationMin: 240,
    totalQuestions,
    maxScore,
    hasDiscursiva: true,
    discursivaMaxPoints: 40,
    minGeraisPct: 50,
    minEspecificosPct: 50,
    portalUrl: '#',
    color: contest.color || '#0b4f8a',
    subjects,
    essayPrompts: ESSAY_PROMPTS.slice(0, 2).map((p) => ({
      id: p.id,
      title: p.title,
      theme: p.title,
      guidance: p.context,
    })),
  };
}
