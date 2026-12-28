import { ContestProfile } from '../types';
import { BUILTIN_CONTEST_CONFIGS } from './contestEngine';

export const BUILTIN_BCB_CONTEST: ContestProfile = {
  id: 'bcb-2026',
  name: BUILTIN_CONTEST_CONFIGS['bcb-2026'].name,
  orgao: BUILTIN_CONTEST_CONFIGS['bcb-2026'].orgao,
  cargo: BUILTIN_CONTEST_CONFIGS['bcb-2026'].cargo,
  banca: BUILTIN_CONTEST_CONFIGS['bcb-2026'].banca,
  examDate: BUILTIN_CONTEST_CONFIGS['bcb-2026'].examDate,
  color: BUILTIN_CONTEST_CONFIGS['bcb-2026'].color,
  notes: 'Edital nº 02/2026 • 80 questões objetivas (90 pts) + Discursiva (60 pts).',
  isBuiltin: true,
  customTopics: [],
  createdAt: 1766880000000,
};

export const BUILTIN_IPREV_MA_CONTEST: ContestProfile = {
  id: 'iprev-ma-2026',
  name: BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'].name,
  orgao: BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'].orgao,
  cargo: BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'].cargo,
  banca: BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'].banca,
  examDate: BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'].examDate,
  color: BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'].color,
  notes: 'Concurso Unificado do Maranhão (Edital 02/2026) • 50 questões FCC (80 pts) • Foco Técnico Previdenciário.',
  isBuiltin: true,
  customTopics: [],
  createdAt: 1766880001000,
};

export const BUILTIN_IBGE_CONTEST: ContestProfile = {
  id: 'ibge-apm-2026',
  name: 'IBGE — Recenseador / APM (Nível Médio)',
  orgao: BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'].orgao,
  cargo: 'Recenseador / Agente de Pesquisas e Mapeamento (APM)',
  banca: BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'].banca,
  examDate: BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'].examDate,
  color: BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'].color,
  notes: 'IBGE Nível Médio (60 questões FGV/IBFC): Português, Matemática/RLM, Ética IBGE, Conhecimentos Técnicos e Geografia/Cartografia.',
  isBuiltin: true,
  customTopics: [],
  createdAt: 1766880002000,
};

export interface ContestTemplate {
  templateId: string;
  idOverride?: string;
  name: string;
  orgao: string;
  cargo: string;
  banca: string;
  estado: string;
  escolaridade: string;
  statusLabel: string;
  color: string;
  description: string;
  examDate: string;
  topics: { subject: string; title: string }[];
}

export const FUTURE_CONTEST_TEMPLATES: ContestTemplate[] = [
  {
    templateId: 'iprev-ma-2026',
    idOverride: 'iprev-ma-2026',
    name: 'IPREV-MA — Técnico Previdenciário',
    orgao: 'Instituto de Previdência do Estado do Maranhão (IPREV-MA)',
    cargo: 'Técnico Previdenciário (Nível Médio • 30h)',
    banca: 'FCC',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio',
    statusLabel: 'Edital MA Publicado (Suspenso p/ Retificação)',
    color: '#0f766e',
    examDate: '2027-04-11',
    description:
      'Concurso Unificado do Maranhão: 50 questões FCC (Português, RLM, Hist/Geo do MA, Informática, Previdenciário/RPPS/FEPA, Dir. Const/Adm + Lei 6.107/MA, AFO e Gestão de Pessoas).',
    topics: [
      { subject: 'Direito Previdenciário', title: 'Seguridade Social, RPPS (Art. 40 CF), FEPA e IPREV-MA' },
      { subject: 'Legislação Estadual MA', title: 'Estatuto dos Servidores do MA (Lei nº 6.107/1994)' },
      { subject: 'Conhecimentos Regionais', title: 'História e Geografia do Maranhão' },
      { subject: 'Adm/AFO & Gestão de Pessoas', title: 'Administração Pública, Orçamento e Gestão de Pessoas' },
    ],
  },
  {
    templateId: 'tj-ma-tecnico',
    idOverride: 'tj-ma-tecnico',
    name: 'TJ-MA — Técnico Judiciário (Médio / Direito)',
    orgao: 'Tribunal de Justiça do Estado do Maranhão',
    cargo: 'Técnico Judiciário — Área Administrativa / Direito',
    banca: 'FGV / IBGP / FCC',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio / Direito',
    statusLabel: 'Carreira Tribunais MA',
    color: '#7c3aed',
    examDate: '2027-09-20',
    description:
      'Ideal para Nível Médio e base de Direito no Maranhão: Português, RLM, Hist/Geo MA, Informática, Direito Const./Adm., Direito Civil, Penal e Processual Civil.',
    topics: [
      { subject: 'Direito Civil & Penal', title: 'Pessoas, Bens, Negócio Jurídico e Crimes contra a Adm. Pública' },
      { subject: 'Processo Civil', title: 'Atos Processuais, Prazos, Citação, Tutelas e Recursos' },
      { subject: 'Direito Const. & Adm.', title: 'Arts. 1º–5º, 37, Poder Judiciário e Atos Administrativos' },
    ],
  },
  {
    templateId: 'mp-ma-tecnico',
    idOverride: 'mp-ma-tecnico',
    name: 'MP-MA — Técnico Ministerial (Médio / Direito)',
    orgao: 'Ministério Público do Estado do Maranhão',
    cargo: 'Técnico Ministerial — Área Administrativa / Direito',
    banca: 'Instituto AOCP / FCC',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio / Direito',
    statusLabel: 'Ministério Público MA',
    color: '#991b1b',
    examDate: '2027-10-15',
    description:
      'Foco no MP-MA: Português, RLM, Ética/Improbidade, Informática/LGPD, Direito Const./Adm., Penal/Civil/Processual e Gestão Pública.',
    topics: [
      { subject: 'Direito Penal & Processual', title: 'Crimes contra a Administração Pública e Inquérito Policial' },
      { subject: 'Ética & Improbidade', title: 'Lei 8.429/92 (atualizada Lei 14.230/21) e Ética' },
    ],
  },
  {
    templateId: 'tce-ma-tecnico',
    idOverride: 'tce-ma-tecnico',
    name: 'TCE-MA — Apoio ao Controle Externo (Nível Médio)',
    orgao: 'Tribunal de Contas do Estado do Maranhão',
    cargo: 'Apoio ao Controle Externo (Nível Médio)',
    banca: 'Cebraspe',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio',
    statusLabel: 'Controle Externo MA',
    color: '#1d4ed8',
    examDate: '2027-08-22',
    description:
      'Para o TCE-MA (Nível Médio): Português, RLM, Informática, Direito Const./Adm., Controle Externo (arts. 70–75 CF), Contabilidade Pública e AFO.',
    topics: [
      { subject: 'Controle Externo', title: 'Arts. 70–75 CF/88, Tomada de Contas Especial e Auditoria' },
      { subject: 'Contabilidade & AFO', title: 'Balanço Patrimonial, VPA/VPD, PPA/LDO/LOA e LRF' },
    ],
  },
  {
    templateId: 'detran-ma-assistente',
    idOverride: 'detran-ma-assistente',
    name: 'DETRAN-MA — Assistente de Trânsito (Unificado MA)',
    orgao: 'DETRAN-MA (Concurso Unificado Maranhão)',
    cargo: 'Assistente de Trânsito (Nível Médio)',
    banca: 'FCC',
    estado: 'Maranhão (MA)',
    escolaridade: 'Nível Médio',
    statusLabel: 'Edital Unificado MA 02/2026',
    color: '#0369a1',
    examDate: '2027-04-04',
    description:
      'Cargo de Nível Médio do mesmo Concurso Unificado do Maranhão: Português, RLM, Hist/Geo MA, Informática, Direito Const./Adm. + Lei 6.107/MA e CTB (Trânsito).',
    topics: [
      { subject: 'Legislação de Trânsito (CTB)', title: 'SNT, Habilitação, Pontuação, Infrações e Penalidades' },
      { subject: 'Conhecimentos Regionais', title: 'História e Geografia do Maranhão + Lei 6.107/94' },
    ],
  },
  {
    templateId: 'inss-tecnico',
    idOverride: 'inss-tecnico',
    name: 'INSS — Técnico do Seguro Social (Médio)',
    orgao: 'Instituto Nacional do Seguro Social',
    cargo: 'Técnico do Seguro Social (Nível Médio)',
    banca: 'Cebraspe',
    estado: 'Nacional (com vagas no MA)',
    escolaridade: 'Nível Médio',
    statusLabel: 'Carreira Previdenciária Federal',
    color: '#0d9488',
    examDate: '2027-11-15',
    description:
      'Aproveita 100% do seu estudo de Previdenciário do IPREV-MA + Ética (Dec. 1.171), Direito Const./Adm. e Lei 8.112!',
    topics: [
      { subject: 'Direito Previdenciário', title: 'Seguridade Social, Segurados, Dependentes e Benefícios RGPS' },
      { subject: 'Direito Const. & Adm.', title: 'Art. 5º, Art. 37, Atos Administrativos e Lei nº 8.112/90' },
    ],
  },
  {
    templateId: 'bb-escriturario',
    idOverride: 'bb-escriturario',
    name: 'Banco do Brasil — Escriturário (Nível Médio)',
    orgao: 'Banco do Brasil S.A.',
    cargo: 'Escriturário — Agente Comercial (Nível Médio)',
    banca: 'Cesgranrio',
    estado: 'Nacional (com vagas no MA)',
    escolaridade: 'Nível Médio',
    statusLabel: 'Carreira Bancária Federal',
    color: '#ca8a04',
    examDate: '2027-09-12',
    description:
      'Carreira bancária de nível médio: Conhecimentos Bancários, Vendas/Atendimento, Matemática Financeira, Português e Informática.',
    topics: [
      { subject: 'Conhecimentos Bancários', title: 'SFN, CMN, BCB, Pix, Open Finance e Lavagem de Dinheiro' },
      { subject: 'Matemática Financeira', title: 'Juros, Taxas Equivalentes, SAC e Price' },
    ],
  },
  {
    templateId: 'ibge-apm-2026',
    idOverride: 'ibge-apm-2026',
    name: 'IBGE — Agente de Pesquisas e Mapeamento (APM)',
    orgao: 'Instituto Brasileiro de Geografia e Estatística (IBGE)',
    cargo: 'Agente de Pesquisas e Mapeamento / Técnico IBGE (Nível Médio)',
    banca: 'FGV / IBFC',
    estado: 'Nacional (vagas em todo o Maranhão)',
    escolaridade: 'Nível Médio',
    statusLabel: 'Edital IBGE • Nível Médio',
    color: '#0d9488',
    examDate: '2027-06-20',
    description:
      'Concurso completo do IBGE (60 questões): Português (20), Matemática/RLM (15), Ética no Serviço Público/IBGE (5), Conhecimentos Técnicos IBGE (10) e Geografia/Cartografia (10).',
    topics: [
      { subject: 'Conhecimentos Técnicos IBGE', title: 'Setor Censitário, PNAD Contínua, Censo e Sigilo (Lei 5.534/68)' },
      { subject: 'Geografia & Cartografia', title: 'Escalas, Fusos Horários, Regionalização IBGE e Biomas' },
      { subject: 'Ética IBGE', title: 'Código de Ética do IBGE e Lei nº 8.112/90' },
    ],
  },
];
