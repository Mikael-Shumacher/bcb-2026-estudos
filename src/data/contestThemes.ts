import { ContestProfile } from '../types';

export type ContestThemeKey =
  | 'bcb'
  | 'iprev'
  | 'ibge'
  | 'enem'
  | 'ita'
  | 'oab'
  | 'tribunal'
  | 'controle'
  | 'transito'
  | 'bancario'
  | 'previdencia';

export interface ContestThemeSpec {
  themeKey: ContestThemeKey;
  themeName: string;
  badgeLabel: string;
  heroEyebrow: string;
  shortCode: string;
  lightThemeColor: string;
  darkThemeColor: string;
}

const THEME_SPECS: Record<ContestThemeKey, ContestThemeSpec> = {
  bcb: {
    themeKey: 'bcb',
    themeName: 'Institucional Soberano',
    badgeLabel: 'BCB • Autoridade Monetária',
    heroEyebrow: 'Banco Central • Próximo Passo Estratégico',
    shortCode: 'BCB',
    lightThemeColor: '#0b3b60',
    darkThemeColor: '#061322',
  },
  iprev: {
    themeKey: 'iprev',
    themeName: 'Cívico Esmeralda MA',
    badgeLabel: 'SEAD-MA • Edital 01/2026 FCC',
    heroEyebrow: 'IPREV-MA • Missão Previdenciária FCC',
    shortCode: 'IPREV',
    lightThemeColor: '#0f766e',
    darkThemeColor: '#051917',
  },
  ibge: {
    themeKey: 'ibge',
    themeName: 'Cartográfico & Estatístico',
    badgeLabel: 'IBGE • Censo & Mapeamento',
    heroEyebrow: 'IBGE • Operação Censitária & Coleta FGV',
    shortCode: 'IBGE',
    lightThemeColor: '#0369a1',
    darkThemeColor: '#061826',
  },
  enem: {
    themeKey: 'enem',
    themeName: 'Acadêmico Aurora',
    badgeLabel: 'INEP • Matriz TRI + Redação 1000',
    heroEyebrow: 'ENEM • Trilha TRI & Redação Nota 1000',
    shortCode: 'ENEM',
    lightThemeColor: '#2563eb',
    darkThemeColor: '#0b1026',
  },
  ita: {
    themeKey: 'ita',
    themeName: 'Blueprint Aeroespacial',
    badgeLabel: 'ITA / DCTA • Engenharia & Exatas',
    heroEyebrow: 'ITA TELEMETRIA • Ciclo de Alta Precisão',
    shortCode: 'ITA',
    lightThemeColor: '#1e3a8a',
    darkThemeColor: '#050b18',
  },
  oab: {
    themeKey: 'oab',
    themeName: 'Jurídico Editorial',
    badgeLabel: 'CFOAB • Exame Unificado FGV',
    heroEyebrow: 'Exame de Ordem • Doutrina & Lei Seca',
    shortCode: 'OAB',
    lightThemeColor: '#881337',
    darkThemeColor: '#160a0f',
  },
  tribunal: {
    themeKey: 'tribunal',
    themeName: 'Judicial Solene',
    badgeLabel: 'Tribunais • Direito & Processo',
    heroEyebrow: 'Carreira Jurídica • Jurisprudência & Processo',
    shortCode: 'TJ',
    lightThemeColor: '#5b21b6',
    darkThemeColor: '#120b24',
  },
  controle: {
    themeKey: 'controle',
    themeName: 'Fiscal & Controle Externo',
    badgeLabel: 'TCE • Auditoria & LRF',
    heroEyebrow: 'Controle Externo • Auditoria & Contas Públicas',
    shortCode: 'TCE',
    lightThemeColor: '#1d4ed8',
    darkThemeColor: '#07142b',
  },
  transito: {
    themeKey: 'transito',
    themeName: 'Sinalização & Mobilidade',
    badgeLabel: 'DETRAN-MA • CTB & Gestão FCC',
    heroEyebrow: 'DETRAN-MA • Trânsito & Legislação Aplicada',
    shortCode: 'DET',
    lightThemeColor: '#0284c7',
    darkThemeColor: '#071929',
  },
  bancario: {
    themeKey: 'bancario',
    themeName: 'Financeiro & Bancário',
    badgeLabel: 'BB • Carreira Bancária',
    heroEyebrow: 'Banco do Brasil • Negócios & SFN',
    shortCode: 'BB',
    lightThemeColor: '#1e3a8a',
    darkThemeColor: '#081326',
  },
  previdencia: {
    themeKey: 'previdencia',
    themeName: 'Seguridade Social',
    badgeLabel: 'INSS • Direito Previdenciário',
    heroEyebrow: 'INSS • Seguridade Social & Benefícios RGPS',
    shortCode: 'INSS',
    lightThemeColor: '#047857',
    darkThemeColor: '#051a14',
  },
};

export function getContestTheme(
  contest: Pick<ContestProfile, 'id'> & Partial<Pick<ContestProfile, 'name' | 'orgao' | 'banca'>>
): ContestThemeSpec {
  const id = contest.id.toLowerCase();
  if (id === 'bcb-2026') return THEME_SPECS.bcb;
  if (id === 'iprev-ma-2026') return THEME_SPECS.iprev;
  if (id === 'ibge-apm-2026') return THEME_SPECS.ibge;
  if (id === 'enem-2026') return THEME_SPECS.enem;
  if (id === 'ita-2027') return THEME_SPECS.ita;
  if (id === 'oab-exame-ordem') return THEME_SPECS.oab;
  if (id === 'tj-ma-tecnico') return { ...THEME_SPECS.tribunal, shortCode: 'TJ', badgeLabel: 'TJ-MA • Judiciário Estadual' };
  if (id === 'mp-ma-tecnico') return { ...THEME_SPECS.tribunal, shortCode: 'MP', badgeLabel: 'MP-MA • Ministério Público' };
  if (id === 'tce-ma-tecnico') return THEME_SPECS.controle;
  if (id === 'detran-ma-assistente') return THEME_SPECS.transito;
  if (id === 'bb-escriturario') return THEME_SPECS.bancario;
  if (id === 'inss-tecnico') return THEME_SPECS.previdencia;

  const hay = `${id} ${contest.name ?? ''} ${contest.orgao ?? ''} ${contest.banca ?? ''}`.toLowerCase();
  if (hay.includes('banco central') || hay.includes('bcb') || hay.includes('bacen')) return THEME_SPECS.bcb;
  if (hay.includes('iprev')) return THEME_SPECS.iprev;
  if (hay.includes('ibge') || hay.includes('censo') || hay.includes('recenseador')) return THEME_SPECS.ibge;
  if (hay.includes('enem') || hay.includes('vestibular') || hay.includes('uema') || hay.includes('fuvest')) return THEME_SPECS.enem;
  if (hay.includes('ita') || hay.includes('ime') || hay.includes('engenharia')) return THEME_SPECS.ita;
  if (hay.includes('oab') || hay.includes('advocacia')) return THEME_SPECS.oab;
  if (hay.includes('detran') || hay.includes('prf') || hay.includes('trânsito') || hay.includes('transito')) return THEME_SPECS.transito;
  if (hay.includes('tce') || hay.includes('tcu') || hay.includes('cgu') || hay.includes('sefaz') || hay.includes('receita')) return THEME_SPECS.controle;
  if (hay.includes('inss') || hay.includes('previd')) return THEME_SPECS.previdencia;
  if (hay.includes('banco') || hay.includes('caixa') || hay.includes('bnb')) return THEME_SPECS.bancario;
  if (hay.includes('tribunal') || hay.includes('tj-') || hay.includes('mp-') || hay.includes('ministério público') || hay.includes('trt') || hay.includes('trf')) {
    return THEME_SPECS.tribunal;
  }
  return THEME_SPECS.bcb;
}

export function getShortContestLabel(name: string): string {
  return name.split('—')[0].split('(')[0].trim();
}
