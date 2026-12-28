import { ContestProfile } from '../types';

export const BUILTIN_BCB_CONTEST: ContestProfile = {
  id: 'bcb-2026',
  name: 'BCB 2026 — Técnico',
  orgao: 'Banco Central do Brasil',
  cargo: 'Técnico do Banco Central (Suporte Técnico Administrativo)',
  banca: 'FGV',
  examDate: '2027-04-11',
  color: '#0b4f8a',
  notes: 'Edital nº 02/2026 • 80 questões objetivas (90 pts) + Discursiva (60 pts).',
  isBuiltin: true,
  customTopics: [],
  createdAt: 1766880000000,
};

export interface ContestTemplate {
  templateId: string;
  name: string;
  orgao: string;
  cargo: string;
  banca: string;
  color: string;
  description: string;
  topics: { subject: string; title: string }[];
}

export const FUTURE_CONTEST_TEMPLATES: ContestTemplate[] = [
  {
    templateId: 'bb-escriturario',
    name: 'Banco do Brasil — Agente Comercial',
    orgao: 'Banco do Brasil S.A.',
    cargo: 'Escriturário — Agente Comercial / TI',
    banca: 'Cesgranrio',
    color: '#ca8a04',
    description: 'Carreira bancária federal: Conhecimentos Bancários, Vendas, Matemática Financeira, Português e Informática.',
    topics: [
      { subject: 'Conhecimentos Bancários', title: 'Sistema Financeiro Nacional (CMN, BCB, CVM, Bancos)' },
      { subject: 'Conhecimentos Bancários', title: 'Mercado Financeiro, Produtos Bancários, Pix e Open Finance' },
      { subject: 'Conhecimentos Bancários', title: 'Prevenção à Lavagem de Dinheiro (Lei nº 9.613/98) e Sigilo Bancário' },
      { subject: 'Vendas e Negociação', title: 'Atendimento ao Cliente, CDC (Lei 8.078/90) e Técnicas de Vendas' },
      { subject: 'Matemática Financeira', title: 'Juros Simples, Compostos, Taxas Equivalentes, SAC e Price' },
      { subject: 'Informática & Dados', title: 'Segurança da Informação, Redes, SQL, Python e Ferramentas de Escritório' },
      { subject: 'Língua Portuguesa', title: 'Interpretação, Reescrita, Concordância, Regência e Crase' },
      { subject: 'Redação', title: 'Texto Dissertativo-Argumentativo (Atualidades Bancárias/ESG)' },
    ],
  },
  {
    templateId: 'caixa-tbn',
    name: 'Caixa Econômica — Técnico Bancário',
    orgao: 'Caixa Econômica Federal',
    cargo: 'Técnico Bancário Novo (TBN)',
    banca: 'Cesgranrio',
    color: '#0284c7',
    description: 'Excelente aproveitamento do edital do BCB: SFN, Mat. Financeira, Atendimento, TI e Comportamento Ético.',
    topics: [
      { subject: 'Conhecimentos Bancários', title: 'SFN, Política Monetária, Selic, Copom e Produtos Caixa (FGTS/Habitação)' },
      { subject: 'Comportamento Digital', title: 'Transformação Digital, Open Finance, Mindset Ágil e UX' },
      { subject: 'Matemática Financeira', title: 'Descontos, Amortização (SAC/Price) e Equivalência de Capitais' },
      { subject: 'Ética & Compliance', title: 'Código de Ética, LGPD (Lei 13.709/18) e Integridade' },
      { subject: 'Português & Inglês', title: 'Compreensão Textual, Gramática e Leitura Instrumental em Inglês' },
    ],
  },
  {
    templateId: 'inss-tecnico',
    name: 'INSS — Técnico do Seguro Social',
    orgao: 'Instituto Nacional do Seguro Social',
    cargo: 'Técnico do Seguro Social',
    banca: 'Cebraspe',
    color: '#0d9488',
    description: 'Aproveita 100% da base de Português, RLM, Informática, Ética (Dec. 1.171), Direito Const./Adm e Lei 8.112!',
    topics: [
      { subject: 'Direito Previdenciário', title: 'Seguridade Social na CF/88 (Arts. 194–204) e Princípios' },
      { subject: 'Direito Previdenciário', title: 'Segurados Obrigatórios, Facultativos e Dependentes (Lei 8.213/91)' },
      { subject: 'Direito Previdenciário', title: 'Financiamento da Seguridade Social e Salário de Contribuição (Lei 8.212/91)' },
      { subject: 'Direito Previdenciário', title: 'Benefícios: Aposentadorias, Auxílios, Pensão por Morte e BPC/LOAS' },
      { subject: 'Direito Const. & Adm.', title: 'Art. 5º, Art. 37, Atos Administrativos e Lei nº 8.112/90' },
      { subject: 'Ética & Informática', title: 'Decreto nº 1.171/94, Segurança da Informação e Noções de Redes' },
    ],
  },
  {
    templateId: 'receita-federal',
    name: 'Receita Federal — Analista-Tributário',
    orgao: 'Secretaria Especial da Receita Federal',
    cargo: 'Analista-Tributário da Receita Federal (ATRFB)',
    banca: 'FGV',
    color: '#1d4ed8',
    description: 'Mesma banca do BCB (FGV)! Aproveita Português, RLM, Fluência em Dados, Direito Const./Adm e Administração Pública.',
    topics: [
      { subject: 'Direito Tributário', title: 'Sistema Tributário Nacional, Princípios, Imunidades e CTN' },
      { subject: 'Legislação Tributária', title: 'IRPF, IRPJ, IPI, PIS/COFINS e Processo Administrativo Fiscal' },
      { subject: 'Contabilidade Geral', title: 'Balanço Patrimonial, DRE, Lançamentos e Pronunciamentos CPC' },
      { subject: 'Fluência em Dados', title: 'SQL, Banco de Dados, Modelagem, LGPD e Ciência de Dados' },
      { subject: 'Direito Const. & Adm.', title: 'Administração Pública, Lei 14.133/21, Improbidade e Lei 8.112/90' },
    ],
  },
  {
    templateId: 'policia-federal',
    name: 'Polícia Federal — Agente / Administrativo',
    orgao: 'Polícia Federal (MJSP)',
    cargo: 'Agente de Polícia Federal / Agente Administrativo',
    banca: 'Cebraspe',
    color: '#334155',
    description: 'Alto peso em Informática/TI, Contabilidade/Estatística, Direito Constitucional, Administrativo e Penal.',
    topics: [
      { subject: 'Informática & TI', title: 'Banco de Dados, SQL, Redes TCP/IP, Segurança da Informação e Python/R' },
      { subject: 'Direito Penal & Proc.', title: 'Crimes contra a Administração Pública, Inquérito Policial e Provas' },
      { subject: 'Direito Const. & Adm.', title: 'Direitos Fundamentais, Segurança Pública (Art. 144) e Atos Adm.' },
      { subject: 'Contabilidade / Estatística', title: 'Patrimônio, Probabilidade, Estatística Descritiva e Inferência' },
      { subject: 'Português & RLM', title: 'Interpretação Cebraspe, Lógica Proposicional e Redação Oficial' },
    ],
  },
  {
    templateId: 'tribunais-trt-trf',
    name: 'Tribunais (TRT / TRF / TJ) — Técnico Judiciário',
    orgao: 'Poder Judiciário da União / Estadual',
    cargo: 'Técnico Judiciário — Área Administrativa',
    banca: 'FCC / FGV',
    color: '#7c3aed',
    description: 'Aproveita quase toda a base do BCB: Português, RLM, Direito Const./Adm, Gestão Pública, Pessoas e AFO!',
    topics: [
      { subject: 'Direito Constitucional', title: 'Arts. 1º–5º, Organização do Estado e Poder Judiciário (Arts. 92–126)' },
      { subject: 'Direito Administrativo', title: 'Atos, Poderes, Licitações (14.133/21), Improbidade e Lei 8.112/90' },
      { subject: 'AFO & Gestão Pública', title: 'PPA, LDO, LOA, Estágios da Despesa, Governança e Gestão de Pessoas' },
      { subject: 'Regimento Interno', title: 'Estrutura do Tribunal, Competências das Turmas e Processo Eletrônico (PJe)' },
      { subject: 'Português & Discursiva', title: 'Interpretação, Gramática Aplicada e Estudo de Caso / Redação' },
    ],
  },
];
