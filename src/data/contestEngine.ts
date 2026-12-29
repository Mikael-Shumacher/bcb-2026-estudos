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
    name: 'IPREV-MA — Técnico Previdenciário',
    orgao: 'Instituto de Previdência dos Servidores do Estado do Maranhão',
    cargo: 'Técnico Previdenciário (Nível Médio • 30h)',
    banca: 'FCC (Fundação Carlos Chagas)',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio',
    remuneracao: 'R$ 2.507,00 + Gratificação Previdenciária',
    statusLabel: 'Edital Publicado MA (Suspenso p/ Retificação)',
    examDate: '2027-04-11',
    durationMin: 180,
    totalQuestions: 50,
    maxScore: 80,
    hasDiscursiva: false,
    discursivaMaxPoints: 0,
    minGeraisPct: 50,
    minEspecificosPct: 50,
    portalUrl: 'https://www.concursosfcc.com.br/',
    color: '#0f766e',
    subjects: [
      customizeSubject('portugues', { module: 'gerais', examQuestions: 8, weight: 1.0 }),
      customizeSubject('rlm', { module: 'gerais', examQuestions: 4, weight: 1.0 }),
      customizeSubject('historia_geo_ma', { module: 'gerais', examQuestions: 4, weight: 1.0 }),
      customizeSubject('tecnologia', {
        name: 'Noções de Informática',
        shortName: 'Informática',
        module: 'gerais',
        examQuestions: 4,
        weight: 1.0,
      }),
      customizeSubject('previdenciario', {
        name: 'Direito Previdenciário & Legislação IPREV-MA (FEPA)',
        shortName: 'Previdenciário',
        module: 'especificos',
        examQuestions: 10,
        weight: 2.0,
      }),
      customizeSubject('direito', {
        name: 'Direito Const., Adm. & Estatuto MA (Lei nº 6.107/94)',
        shortName: 'Dir. + Lei 6.107',
        module: 'especificos',
        examQuestions: 8,
        weight: 2.0,
        topics: MA_DIREITO_TOPICS,
      }),
      customizeSubject('orcamentaria_financeira', {
        name: 'Administração Pública, Orçamentária e Financeira',
        shortName: 'Adm/AFO',
        module: 'especificos',
        examQuestions: 6,
        weight: 2.0,
      }),
      customizeSubject('gestao_pessoas', {
        module: 'especificos',
        examQuestions: 6,
        weight: 2.0,
      }),
    ],
    essayPrompts: [
      {
        id: 'iprev-red-1',
        title: 'Sustentabilidade dos Regimes Próprios de Previdência (RPPS) e Governança Pública no Maranhão',
        theme: 'Previdência Pública e Equilíbrio Atuarial',
        guidance: 'Treino opcional estilo FCC: analise os princípios da Seguridade Social (art. 194 CF), o papel do RPPS estadual (IPREV-MA/FEPA) e a importância da transparência na gestão dos recursos previdenciários.',
      },
    ],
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
    cargo: 'Assistente de Trânsito (Concurso Unificado MA — Nível Médio)',
    banca: 'FCC (Fundação Carlos Chagas)',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio',
    remuneracao: 'R$ 2.080,24 + Benefícios',
    statusLabel: 'Edital Unificado MA 02/2026',
    examDate: '2027-04-04',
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
    name: 'IBGE — Agente de Pesquisas e Mapeamento (APM)',
    orgao: 'Instituto Brasileiro de Geografia e Estatística (IBGE)',
    cargo: 'Agente de Pesquisas e Mapeamento / Técnico IBGE (Nível Médio)',
    banca: 'FGV / IBFC',
    estado: 'Nacional (com vagas em todo o Maranhão)',
    escolaridade: 'Nível Médio',
    remuneracao: 'R$ 2.676,24 + Auxílio-Alimentação',
    statusLabel: 'PSS / Concurso Nacional (MA e Brasil)',
    examDate: '2027-06-20',
    durationMin: 240,
    totalQuestions: 60,
    maxScore: 60,
    hasDiscursiva: false,
    discursivaMaxPoints: 0,
    minGeraisPct: 30,
    minEspecificosPct: 30,
    portalUrl: 'https://conhecimento.fgv.br/concursos/pssibge25',
    color: '#0d9488',
    subjects: [
      customizeSubject('portugues', { module: 'gerais', examQuestions: 20, weight: 1.0 }),
      customizeSubject('rlm', { name: 'Matemática e Raciocínio Lógico', shortName: 'Mat./RLM', module: 'gerais', examQuestions: 15, weight: 1.0 }),
      customizeSubject('cidadania', { name: 'Ética no Serviço Público & Código do IBGE', shortName: 'Ética IBGE', module: 'gerais', examQuestions: 5, weight: 1.0 }),
      customizeSubject('ibge_tecnicos', { module: 'especificos', examQuestions: 10, weight: 1.0 }),
      customizeSubject('geografia_geral', { module: 'especificos', examQuestions: 10, weight: 1.0 }),
    ],
    essayPrompts: [],
  },
};

export function inferSubjectFromLabel(raw: string): SubjectId {
  const s = raw.toLowerCase();
  if (s.includes('ibge') || s.includes('censo') || s.includes('pnad') || s.includes('setor censit')) return 'ibge_tecnicos';
  if (s.includes('previden') || s.includes('rpps') || s.includes('rgps') || s.includes('inss') || s.includes('iprev')) return 'previdenciario';
  if (s.includes('maranh') || (s.includes('hist') && s.includes('ma'))) return 'historia_geo_ma';
  if (s.includes('geograf') || s.includes('cartograf') || s.includes('bioma')) return 'geografia_geral';
  if (s.includes('hist')) return 'historia_geo_ma';
  if (s.includes('bancar') || s.includes('sfn') || s.includes('mercado financ') || s.includes('vendas')) return 'conhecimentos_bancarios';
  if (s.includes('penal') || s.includes('civil') || s.includes('process')) return 'penal_processual';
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
