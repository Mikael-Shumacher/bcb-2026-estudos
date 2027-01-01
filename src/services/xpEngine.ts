// Motor de XP / progressão (gamificação).
//
// Princípio central: o XP é 100% DERIVADO do UserStudyState já existente.
// Nenhum estado novo é salvo — sincronização entre aparelhos e migração de
// versões antigas continuam seguras, e o XP de um mesmo estado é sempre o
// mesmo (função pura, sem relógio próprio além do `now` injetável).
//
// Anti-farm por construção: cada fonte paga por REGISTRO ÚNICO (uma questão
// respondida, um tópico marcado, um vídeo assistido...). Repetir a mesma
// ação não soma além do registro que já existe no estado — e também nunca
// SUBTRAI: estudar mais não regride XP (ver questionXpOf).
//
// Patentes por concurso: os 18 limiares são os mesmos para todo mundo; só
// os NOMES (e o ícone da família) mudam conforme o concurso ativo
// (IBGE/Censo, bancário, previdência, ENEM, ITA, jurídico, fiscalização,
// trânsito ou genérica). Como o XP é derivado/global e não depende do
// concurso, trocar de concurso nunca perde XP nem rebaixa de nível —
// só troca o rótulo da patente (getPatenteLadder/patenteForXp).
//
// Nunca regride: totalXp = max(derivedXp, legacyXp), onde legacyXp é a
// fórmula antiga do Dashboard (acerto*15 + erro*4 + vade*10 + simulado*50).
// Se o sistema antigo pagava mais para aquele histórico, a diferença entra
// no breakdown como "XP preservado do sistema antigo".

import type { UserStudyState } from '../types';
import { effectivePassedCutoffForRecord } from './storage';

export interface XpLevel {
  level: number;
  name: string;
  minXp: number;
  /** Nome do ícone (lucide) da família da patente; a UI mapeia p/ componente. */
  icon: string;
}

/** Famílias temáticas de patentes. Só nome/ícone mudam; limiares são únicos. */
export type PatenteFamilyId =
  | 'ibge'
  | 'bancario'
  | 'previdencia'
  | 'enem'
  | 'ita'
  | 'juridico'
  | 'fiscalizacao'
  | 'transito'
  | 'generica';

export interface PatenteFamily {
  id: PatenteFamilyId;
  label: string;
  /** Nome do ícone lucide da família (a UI mapeia para o componente). */
  icon: string;
  description: string;
}

export const PATENTE_FAMILIES: Record<PatenteFamilyId, PatenteFamily> = {
  ibge: {
    id: 'ibge',
    label: 'IBGE / Censo',
    icon: 'map',
    description: 'Escada temática do IBGE e da operação censitária.',
  },
  bancario: {
    id: 'bancario',
    label: 'Bancário (BCB/BB)',
    icon: 'landmark',
    description: 'Escada temática do Banco Central e da carreira bancária.',
  },
  previdencia: {
    id: 'previdencia',
    label: 'Previdência (IPREV/INSS)',
    icon: 'heart-handshake',
    description: 'Escada temática da seguridade social e dos benefícios.',
  },
  enem: {
    id: 'enem',
    label: 'ENEM / Vestibular',
    icon: 'graduation-cap',
    description: 'Escada temática do ENEM, da TRI e da redação nota 1000.',
  },
  ita: {
    id: 'ita',
    label: 'ITA / Engenharia',
    icon: 'rocket',
    description: 'Escada temática do vestibular do ITA e das exatas de alto nível.',
  },
  juridico: {
    id: 'juridico',
    label: 'Jurídico (OAB/Tribunais)',
    icon: 'scale',
    description: 'Escada temática do Exame de Ordem, tribunais e Ministério Público.',
  },
  fiscalizacao: {
    id: 'fiscalizacao',
    label: 'Fiscalização / Controle',
    icon: 'file-search',
    description: 'Escada temática do controle externo e da auditoria pública.',
  },
  transito: {
    id: 'transito',
    label: 'Trânsito (DETRAN)',
    icon: 'route',
    description: 'Escada temática do CTB, da mobilidade e da segurança viária.',
  },
  generica: {
    id: 'generica',
    label: 'Concursos em geral',
    icon: 'trophy',
    description: 'Escada genérica para concursos sem família temática própria.',
  },
};

/** Limiares únicos das 18 patentes (iguais em todas as famílias). */
const XP_THRESHOLDS = [
  0, 300, 700, 1200, 1900, 2800, 4000, 5500, 7400, 9800, 12800, 16500, 21000,
  26500, 33000, 41000, 51000, 65000,
];

/**
 * Nomes das 18 patentes por família, do iniciante ao lendário, com paridade
 * de prestígio nível a nível (trocar de concurso não parece rebaixamento).
 * A escada do IBGE é exatamente a histórica do app.
 */
const PATENTE_NAMES: Record<PatenteFamilyId, string[]> = {
  ibge: [
    'Calouro do Edital',
    'Explorador do Censo',
    'Leitor de Edital',
    'Caçador de Questões',
    'Recenseador em Treino',
    'Técnico de Campo',
    'Analista de Setor',
    'Mestre dos Tópicos',
    'Estrategista da Banca',
    'Auditor de Simulados',
    'Especialista da Banca',
    'Guardião do Vade Mecum',
    'Capitão do Censo',
    'Mestre Concurseiro',
    'Elite do Serviço Público',
    'Lenda do Edital',
    'Nomeado Honorário',
    'Aprovado Lendário',
  ],
  bancario: [
    'Aspirante à Carreira Bancária',
    'Explorador do Sistema Financeiro',
    'Leitor de Normativos',
    'Caçador de Questões Bancárias',
    'Técnico Bancário em Treino',
    'Analista de Operações',
    'Analista de Regulação',
    'Mestre dos Normativos',
    'Estrategista da Banca',
    'Revisor de Simulados',
    'Especialista do Sistema Financeiro',
    'Guardião da Estabilidade Financeira',
    'Referência em Crédito e Regulação',
    'Mestre Bancário',
    'Elite do Sistema Financeiro',
    'Lenda do Edital Bancário',
    'Servidor Honorário',
    'Aprovado Lendário',
  ],
  previdencia: [
    'Aspirante à Carreira Previdenciária',
    'Explorador da Seguridade Social',
    'Leitor da Legislação Previdenciária',
    'Caçador de Questões Previdenciárias',
    'Técnico Previdenciário em Treino',
    'Analista de Benefícios',
    'Especialista em Concessões',
    'Mestre dos Regimes Previdenciários',
    'Estrategista da Banca',
    'Auditor de Simulados',
    'Especialista em Seguridade Social',
    'Guardião dos Direitos Sociais',
    'Referência em Previdência',
    'Mestre Previdenciário',
    'Elite da Seguridade Social',
    'Lenda do Edital Previdenciário',
    'Servidor Honorário da Previdência',
    'Aprovado Lendário',
  ],
  enem: [
    'Calouro do ENEM',
    'Explorador da Matriz de Referência',
    'Leitor de Competências e Habilidades',
    'Caçador de Questões do ENEM',
    'Candidato em Treino',
    'Analista de Habilidades',
    'Analista das Áreas do Conhecimento',
    'Mestre da Interpretação',
    'Estrategista TRI',
    'Veterano de Simulados',
    'Mestre da Redação',
    'Guardião das Cinco Competências',
    'Referência em TRI e Redação',
    'Mestre do ENEM',
    'Elite do Vestibular',
    'Lenda do ENEM',
    'Universitário Honorário',
    'Aprovado Lendário',
  ],
  // ITA tem escada própria (não entra na do ENEM): é vestibular militar de
  // exatas em fases, sem TRI/redação nota 1000 — o vocabulário do ENEM
  // (matriz, competências, Sisu) não descreve essa preparação.
  ita: [
    'Aspirante ao ITA',
    'Explorador das Exatas',
    'Leitor do Edital do ITA',
    'Caçador de Questões de Alto Nível',
    'Engenheiro em Formação',
    'Analista de Problemas',
    'Especialista em Matemática e Física',
    'Mestre das Exatas',
    'Estrategista das Fases',
    'Veterano de Simulados do ITA',
    'Especialista em Problemas Complexos',
    'Guardião da Precisão',
    'Referência em Engenharia',
    'Mestre do ITA',
    'Elite da Engenharia',
    'Lenda do Vestibular do ITA',
    'Engenheiro Honorário',
    'Aprovado Lendário',
  ],
  juridico: [
    'Calouro do Direito',
    'Explorador do Ordenamento Jurídico',
    'Leitor de Lei Seca',
    'Caçador de Questões Jurídicas',
    'Jurista em Treino',
    'Analista de Jurisprudência',
    'Especialista em Doutrina',
    'Mestre dos Códigos',
    'Estrategista da Banca Jurídica',
    'Veterano de Simulados Jurídicos',
    'Mestre do Processo',
    'Guardião do Vade Mecum',
    'Referência Jurídica',
    'Mestre Jurista',
    'Elite do Direito',
    'Lenda Jurídica',
    'Jurista Honorário',
    'Aprovado Lendário',
  ],
  fiscalizacao: [
    'Aspirante ao Controle Externo',
    'Explorador das Contas Públicas',
    'Leitor de Normas de Auditoria',
    'Caçador de Questões de Controle',
    'Auditor em Treino',
    'Analista de Contas Públicas',
    'Especialista em Fiscalização',
    'Mestre da Auditoria Governamental',
    'Estrategista da Banca',
    'Auditor de Simulados',
    'Especialista em Controle Externo',
    'Guardião do Erário',
    'Referência em Auditoria Pública',
    'Mestre do Controle Externo',
    'Elite da Fiscalização',
    'Lenda do Tribunal de Contas',
    'Auditor Honorário',
    'Aprovado Lendário',
  ],
  transito: [
    'Aspirante à Carreira do Trânsito',
    'Explorador do Código de Trânsito',
    'Leitor do CTB',
    'Caçador de Questões de Trânsito',
    'Agente de Trânsito em Treino',
    'Analista de Mobilidade',
    'Especialista em Legislação de Trânsito',
    'Mestre do CTB',
    'Estrategista da Banca',
    'Veterano de Simulados',
    'Especialista em Segurança Viária',
    'Guardião da Segurança no Trânsito',
    'Referência em Mobilidade Urbana',
    'Mestre do Trânsito',
    'Elite da Segurança Viária',
    'Lenda do Edital de Trânsito',
    'Servidor Honorário do Trânsito',
    'Aprovado Lendário',
  ],
  generica: [
    'Calouro do Edital',
    'Explorador do Edital',
    'Leitor de Edital',
    'Caçador de Questões',
    'Concurseiro em Treino',
    'Técnico em Formação',
    'Analista de Conteúdo',
    'Mestre dos Tópicos',
    'Estrategista da Banca',
    'Auditor de Simulados',
    'Especialista da Banca',
    'Guardião da Constância',
    'Referência em Preparação',
    'Mestre Concurseiro',
    'Elite do Serviço Público',
    'Lenda do Edital',
    'Nomeado Honorário',
    'Aprovado Lendário',
  ],
};

const buildLadder = (family: PatenteFamilyId): XpLevel[] =>
  PATENTE_NAMES[family].map((name, index) => ({
    level: index + 1,
    name,
    minXp: XP_THRESHOLDS[index],
    icon: PATENTE_FAMILIES[family].icon,
  }));

const PATENTE_LADDERS: Record<PatenteFamilyId, XpLevel[]> = {
  ibge: buildLadder('ibge'),
  bancario: buildLadder('bancario'),
  previdencia: buildLadder('previdencia'),
  enem: buildLadder('enem'),
  ita: buildLadder('ita'),
  juridico: buildLadder('juridico'),
  fiscalizacao: buildLadder('fiscalizacao'),
  transito: buildLadder('transito'),
  generica: buildLadder('generica'),
};

/**
 * Escada histórica (IBGE), mantida por compatibilidade: quem importava
 * XP_LEVELS continua recebendo os mesmos 18 nomes/limiares de sempre.
 * Para a escada do concurso ativo, use getPatenteLadder(contestId).
 */
export const XP_LEVELS: XpLevel[] = PATENTE_LADDERS.ibge;

/**
 * Família de patentes de um contestId real do app (bcb-2026,
 * bb-escriturario, iprev-ma-2026, inss-tecnico, ibge-apm-2026, enem-2026,
 * ita-2027, oab-exame-ordem, tj-ma-tecnico, mp-ma-tecnico, tce-ma-tecnico,
 * detran-ma-assistente) ou de um concurso customizado derivado de template
 * (contest-<template>-<sufixo>). O casamento é por TOKEN do id (sem acento),
 * nunca por substring solta; id desconhecido cai na genérica e id ausente
 * mantém a escada histórica do IBGE (compatibilidade das chamadas antigas).
 */
export function patenteFamilyForContest(
  contestId?: string | null
): PatenteFamilyId {
  if (!contestId || typeof contestId !== 'string') return 'ibge';
  const tokens = contestId
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  const has = (...wanted: string[]) => wanted.some((t) => tokens.includes(t));
  if (has('ibge', 'censo', 'recenseador')) return 'ibge';
  if (has('bcb', 'bacen', 'bb', 'bnb', 'caixa', 'banco', 'bancario')) {
    return 'bancario';
  }
  if (has('iprev', 'inss', 'previdencia', 'previdenciario')) return 'previdencia';
  if (has('ita', 'ime')) return 'ita';
  if (has('enem', 'vestibular', 'uema', 'fuvest', 'unicamp', 'sisu')) return 'enem';
  if (
    has('oab', 'tj', 'mp', 'trt', 'trf', 'tre', 'tribunal', 'advocacia', 'juridico', 'defensoria')
  ) {
    return 'juridico';
  }
  if (has('tce', 'tcu', 'cgu', 'sefaz', 'receita', 'fiscalizacao', 'controle')) {
    return 'fiscalizacao';
  }
  if (has('detran', 'prf', 'transito')) return 'transito';
  return 'generica';
}

/** Metadados (rótulo/ícone) da família de patentes do concurso. */
export function getPatenteFamily(contestId?: string | null): PatenteFamily {
  return PATENTE_FAMILIES[patenteFamilyForContest(contestId)];
}

/**
 * Escada de 18 patentes do concurso (mesmos limiares em todas as famílias).
 * Sem contestId, devolve a escada histórica do IBGE (XP_LEVELS), para
 * chamadas antigas não mudarem de comportamento.
 */
export function getPatenteLadder(contestId?: string | null): XpLevel[] {
  if (!contestId) return XP_LEVELS;
  return PATENTE_LADDERS[patenteFamilyForContest(contestId)];
}

/** Patente correspondente a um XP na escada do concurso (só o rótulo muda). */
export function patenteForXp(xp: number, contestId?: string | null): XpLevel {
  const ladder = getPatenteLadder(contestId);
  const total = Math.max(0, finite(xp));
  let current = ladder[0];
  for (const entry of ladder) {
    if (total >= entry.minXp) current = entry;
  }
  return current;
}

export interface XpRule {
  id: string;
  label: string;
  xp: string;
  description: string;
}

/** Tabela legível de todas as fontes de XP (para a UI exibir "como ganhar"). */
export const XP_RULES: XpRule[] = [
  {
    id: 'questao-facil',
    label: 'Questão fácil certa',
    xp: '5 XP',
    description: 'Acerto em questão fácil. Cada questão conta uma única vez: repetir o acerto não soma de novo nem reduz o XP já ganho.',
  },
  {
    id: 'questao-media',
    label: 'Questão média certa',
    xp: '8 XP',
    description: 'Acerto em questão média (ou sem dificuldade registrada), uma única vez por questão.',
  },
  {
    id: 'questao-dificil',
    label: 'Questão difícil certa',
    xp: '12 XP',
    description: 'Acerto em questão difícil: a que mais paga no treino, uma única vez por questão.',
  },
  {
    id: 'questao-errada',
    label: 'Questão errada',
    xp: '2 XP',
    description: 'Errar também ensina — mas paga pouco, para nunca valer a pena errar de propósito. Se a questão já foi acertada antes, o XP dela não regride.',
  },
  {
    id: 'erro-revisado',
    label: 'Erro revisado e acertado depois',
    xp: 'completa o valor da questão',
    description:
      'Errar paga 2 XP; acertar depois, na revisão, completa o valor cheio da questão ' +
      '(5/8/12 XP conforme a dificuldade). Errar de propósito antes não rende mais que ' +
      'acertar direto — o teto por questão é o mesmo — e repetir o acerto vale 0 XP ' +
      'extra, nunca negativo: estudar mais nunca reduz seu XP.',
  },
  {
    id: 'topico-teoria',
    label: 'Teoria do tópico concluída',
    xp: '40 XP',
    description: 'Marcar a teoria de um tópico do edital como concluída (uma vez por tópico).',
  },
  {
    id: 'topico-pratica',
    label: 'Prática do tópico concluída',
    xp: '30 XP',
    description: 'Marcar a prática de um tópico do edital como concluída (uma vez por tópico).',
  },
  {
    id: 'topico-revisao',
    label: 'Revisão do tópico concluída',
    xp: '20 XP',
    description: 'Marcar a revisão de um tópico do edital como concluída (uma vez por tópico).',
  },
  {
    id: 'video',
    label: 'Videoaula assistida',
    xp: '25 XP',
    description: 'Cada videoaula marcada como assistida conta uma única vez.',
  },
  {
    id: 'artigo',
    label: 'Artigo de estudo lido',
    xp: '15 XP',
    description: 'Cada artigo/guia de estudo marcado como lido conta uma única vez.',
  },
  {
    id: 'vade',
    label: 'Artigo do Vade Mecum lido',
    xp: '5 XP',
    description: 'Cada artigo de lei marcado como lido no Vade Mecum conta uma única vez.',
  },
  {
    id: 'livro',
    label: 'Livro/apostila lido',
    xp: '50 XP',
    description: 'Cada livro ou apostila marcado como lido conta uma única vez.',
  },
  {
    id: 'simulado',
    label: 'Simulado finalizado',
    xp: '80 a 240 XP',
    description:
      '80 XP por finalizar + até 120 XP proporcionais à nota (score/maxScore) ' +
      '+ 40 XP se for o simulado completo (completo_80).',
  },
  {
    id: 'redacao',
    label: 'Redação salva',
    xp: '60 a 100 XP',
    description:
      'Por tema (promptId) conta só a melhor nota: 60 XP + até 40 XP proporcionais à nota ' +
      '(FGV sobre 60 pts; ENEM sobre 1000 pts). Reescrever o mesmo tema só paga se melhorar.',
  },
  {
    id: 'flashcard',
    label: 'Flashcard revisado',
    xp: '3 a 11 XP',
    description: 'Por card já revisado: 3 XP + 2 XP por nível de domínio (nível 0 a 4).',
  },
  {
    id: 'dia-ativo',
    label: 'Dia ativo de estudo',
    xp: '20 XP/dia',
    description: 'Dia com questões respondidas ou minutos de estudo registrados.',
  },
  {
    id: 'meta-diaria',
    label: 'Meta do dia cumprida',
    xp: '+30 XP/dia',
    description: 'Bônus quando o dia atinge a meta de questões ou a meta de minutos.',
  },
];

export interface XpBreakdownItem {
  id: string;
  label: string;
  xp: number;
  count: number;
}

export interface Achievement {
  id: string;
  label: string;
  description: string;
  unlocked: boolean;
  progress: number;
  goal: number;
}

export interface Progression {
  /** Concurso usado só para nomear a patente (XP/nível não dependem dele). */
  contestId: string | null;
  patenteFamily: PatenteFamilyId;
  patenteFamilyLabel: string;
  /** Escada de 18 patentes da família do concurso ativo. */
  ladder: XpLevel[];
  totalXp: number;
  derivedXp: number;
  legacyXp: number;
  level: number;
  levelName: string;
  nextLevel: XpLevel | null;
  xpIntoLevel: number;
  xpForNextLevel: number;
  xpRemaining: number;
  progressPct: number;
  breakdown: XpBreakdownItem[];
  todayXp: number;
  weekXp: number;
  streakDays: number;
  longestStreak: number;
  activeDays: number;
  achievements: Achievement[];
  estimatedDaysToNextLevel: number | null;
}

// ---------------------------------------------------------------------------
// Helpers defensivos: estados antigos/sincronizados podem vir com campos
// ausentes ou valores não finitos; nada aqui pode quebrar por isso.
// ---------------------------------------------------------------------------

const asArray = <T,>(value: T[] | undefined | null): T[] => (Array.isArray(value) ? value : []);
const asRecord = <T,>(value: Record<string, T> | undefined | null): Record<string, T> =>
  value && typeof value === 'object' ? value : {};
const finite = (value: number | undefined | null): number =>
  typeof value === 'number' && Number.isFinite(value) ? value : 0;
const uniqueCount = (value: string[] | undefined | null): number =>
  new Set(asArray(value).filter((id) => typeof id === 'string' && id.length > 0)).size;
const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/**
 * Dia ativo de estudo — fonte única (streak do Dashboard, sequência/
 * dias ativos/XP de dia ativo da Progressão e heatmap contavam
 * diferente: dia só de flashcards entrava no streak do Dashboard e no
 * heatmap, mas quebrava a sequência e não pagava o dia ativo aqui).
 */
export function isActiveStudyDay(
  activity:
    | { questionsAnswered?: number; studyMinutes?: number; flashcardsReviewed?: number }
    | undefined
    | null
): boolean {
  return Boolean(
    activity &&
      (finite(activity.questionsAnswered) > 0 ||
        finite(activity.studyMinutes) > 0 ||
        finite(activity.flashcardsReviewed) > 0)
  );
}

/**
 * Sequência atual de dias ativos (terminando hoje ou ontem, dia local),
 * sem teto — o analytics limitava a 365 e divergia da Progressão em
 * streaks maiores. Mesma regra do computeProgression.
 */
export function computeStreakDays(
  dailyActivity: UserStudyState['dailyActivity'] | undefined | null,
  now: number = Date.now()
): number {
  const todayDay = localDayNumber(now);
  const active = new Set<number>();
  for (const [date, activity] of Object.entries(asRecord(dailyActivity))) {
    if (!isActiveStudyDay(activity)) continue;
    const day = dayNumberOf(date);
    if (day !== null && day <= todayDay) active.add(day);
  }
  const anchor = active.has(todayDay) ? todayDay : active.has(todayDay - 1) ? todayDay - 1 : null;
  if (anchor === null) return 0;
  let streak = 0;
  for (let day = anchor; active.has(day); day--) streak++;
  return streak;
}

/** Fórmula antiga exata do DashboardView (antes desta rodada). */
export function legacyXpOf(state: UserStudyState): number {
  return legacyXpFromAnswers(state, uniqueAnswers(state));
}

function legacyXpFromAnswers(
  state: UserStudyState,
  answers: ReturnType<typeof uniqueAnswers>
): number {
  const correctCount = answers.filter((a) => a?.isCorrect).length;
  const wrongCount = answers.length - correctCount;
  // Único e válido, como no derivado: duplicar o mesmo artigo do Vade
  // 100x na lista pagava 1.000 XP pelo "preservado do sistema antigo",
  // furando o anti-farm por registro único.
  const vadeCount = uniqueCount(state?.readVadeArticles);
  return correctCount * 15 + wrongCount * 4 + vadeCount * 10 + asArray(state?.simulados).length * 50;
}

/**
 * Respostas por questionId único: a mesma questão sob duas chaves do
 * mapa (import/sync corrompido) pagava XP e contava conquista em
 * dobro. Vence o registro de maior XP (nunca regride); sem questionId
 * válido, a chave do mapa é a identidade.
 */
function uniqueAnswers(state: UserStudyState) {
  const byId = new Map<string, (typeof state.answers)[string]>();
  const answersRecord = asRecord(state?.answers);
  for (const key of Object.keys(answersRecord)) {
    const answer = answersRecord[key];
    if (!answer || typeof answer !== 'object') continue;
    const id =
      typeof answer.questionId === 'string' && answer.questionId.length > 0
        ? answer.questionId
        : key;
    const current = byId.get(id);
    if (!current || questionXpOf(answer) > questionXpOf(current)) byId.set(id, answer);
  }
  return [...byId.values()];
}

const QUESTION_XP: Record<string, number> = { facil: 5, medio: 8, dificil: 12 };

/**
 * XP de uma questão respondida — MONOTÔNICO em relação a novas tentativas.
 *
 * Antes, o acerto pagava menos conforme `attempts` crescia (difícil:
 * 12 -> 11 -> 9), então RE-ACERTAR no treino derrubava o XP derivado em
 * 1-2 XP: estudar mais punia. O registro guarda só o último resultado +
 * attempts, sem histórico — "errou, errou, acertou" e "acertou 3 vezes"
 * são o mesmo registro {isCorrect: true, attempts: 3} — logo nenhum
 * desconto por attempts é compatível com monotonicidade. A correção é o
 * teto por questão: acertar vale o valor cheio da dificuldade, uma única
 * vez por questão; repetir o acerto vale +0 (nunca negativo) e errar
 * antes não rende mais que acertar direto (o teto é o mesmo), então o
 * anti-farm continua valendo — repetir não farma, só não pune.
 *
 * `everCorrect` (opcional, gravado por quem registra a resposta) cobre o
 * outro sentido: acertar e depois errar a mesma questão também não
 * regride o XP dela. Sem o campo (histórico antigo), vale o último
 * resultado, como antes.
 */
export function questionXpOf(answer: {
  isCorrect?: boolean;
  difficulty?: string;
  attempts?: number;
  everCorrect?: boolean;
}): number {
  const base = QUESTION_XP[answer?.difficulty ?? 'medio'] ?? QUESTION_XP.medio;
  if (answer?.isCorrect || answer?.everCorrect) return base;
  return 2;
}

function simuladoXp(sim: { score?: number; maxScore?: number; mode?: string }): number {
  const maxScore = finite(sim?.maxScore);
  const ratio = maxScore > 0 ? clamp01(finite(sim?.score) / maxScore) : 0;
  return 80 + Math.round(120 * ratio) + (sim?.mode === 'completo_80' ? 40 : 0);
}

function essayXp(essay: { totalScore?: number; rubricType?: string }): number {
  // Escalas reais do EssayView: rubrica FGV soma 0..60 (21+21+6+12);
  // rubrica ENEM soma 0..1000 (5 competências de 200). Rascunhos antigos
  // sem rubricType com nota > 100 são ENEM (mesmo critério do EssayView).
  const total = Math.max(0, finite(essay?.totalScore));
  const max = essay?.rubricType === 'enem' || total > 100 ? 1000 : 60;
  return 60 + Math.round(40 * Math.min(1, total / max));
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** 'YYYY-MM-DD' -> número do dia (UTC, imune a fuso/DST) ou null se inválido. */
function dayNumberOf(iso: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso ?? '');
  if (!match) return null;
  const ms = Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
  const back = new Date(ms);
  if (
    back.getUTCFullYear() !== Number(match[1]) ||
    back.getUTCMonth() !== Number(match[2]) - 1 ||
    back.getUTCDate() !== Number(match[3])
  ) {
    return null;
  }
  return Math.floor(ms / DAY_MS);
}

function localDayNumber(timestamp: number): number {
  const d = new Date(timestamp);
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / DAY_MS);
}

export function computeProgression(
  state: UserStudyState,
  now: number = Date.now(),
  contestId?: string | null
): Progression {
  // O concurso só nomeia a patente; XP/nível são derivados globais do
  // estado e idênticos em qualquer escada (limiares únicos). Sem o
  // parâmetro, usa o concurso ativo do próprio estado.
  const resolvedContestId = contestId ?? state?.activeContestId ?? null;
  const patenteFamily = patenteFamilyForContest(resolvedContestId);
  const ladder = resolvedContestId ? PATENTE_LADDERS[patenteFamily] : XP_LEVELS;
  const answers = uniqueAnswers(state);
  const topicProgress = Object.values(asRecord(state?.topicProgress));
  const simulados = asArray(state?.simulados);
  const essays = asArray(state?.essays);
  const flashcardById = new Map<string, (typeof state.flashcardProgress)[string]>();
  const flashcardRecord = asRecord(state?.flashcardProgress);
  for (const key of Object.keys(flashcardRecord)) {
    const card = flashcardRecord[key];
    if (!card || typeof card !== 'object') continue;
    const id = typeof card.cardId === 'string' && card.cardId.length > 0 ? card.cardId : key;
    const current = flashcardById.get(id);
    if (!current || finite(card.level) > finite(current.level)) flashcardById.set(id, card);
  }
  const flashcardProgress = [...flashcardById.values()];
  const dailyActivity = asRecord(state?.dailyActivity);
  const goalQuestions = finite(state?.dailyGoalQuestions);
  const goalMinutes = finite(state?.dailyGoalMinutes);

  // --- Fontes derivadas (total + contagem por categoria) -------------------
  const breakdown: XpBreakdownItem[] = [];
  const addBreakdown = (id: string, label: string, xp: number, count: number) => {
    if (xp > 0) breakdown.push({ id, label, xp, count });
  };

  // todayXp/weekXp: soma apenas das fontes COM timestamp (questões,
  // simulados, redações, flashcards, tópicos e bônus de dia). Vídeo/artigo/
  // livro/Vade não têm timestamp no estado, então ficam fora do recorte —
  // todayXp/weekXp são, portanto, uma aproximação por baixo do ganho real.
  // Tópicos: todas as marcas são atribuídas ao updatedAt do tópico (não há
  // data por marca), e redação ao updatedAt do melhor rascunho do tema.
  const todayDay = localDayNumber(now);
  const weekStartDay = todayDay - 6;
  // Fronteiras do dia local calculadas uma vez: classificar cada
  // timestamp com new Date() (50 mil respostas) era o custo dominante
  // do todayXp/weekXp. Faixas [início, fim) equivalem ao dia local.
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);
  const todayStartMs = todayStart.getTime();
  const tomorrowStart = new Date(todayStart);
  tomorrowStart.setDate(tomorrowStart.getDate() + 1);
  const tomorrowStartMs = tomorrowStart.getTime();
  const weekStart = new Date(todayStart);
  weekStart.setDate(weekStart.getDate() - 6);
  const weekStartMs = weekStart.getTime();
  let todayXp = 0;
  let weekXp = 0;
  const addTimed = (xp: number, timestamp: number | undefined | null) => {
    const ts = finite(timestamp);
    if (xp <= 0 || ts <= 0 || ts > now) return;
    if (ts >= todayStartMs && ts < tomorrowStartMs) todayXp += xp;
    if (ts >= weekStartMs && ts < tomorrowStartMs) weekXp += xp;
  };

  let questionsXp = 0;
  for (const answer of answers) {
    const xp = questionXpOf(answer ?? {});
    questionsXp += xp;
    addTimed(xp, answer?.answeredAt);
  }
  addBreakdown('questoes', 'Questões respondidas', questionsXp, answers.length);

  let topicsXp = 0;
  let topicsCount = 0;
  let theoryDoneCount = 0;
  for (const topic of topicProgress) {
    if (!topic) continue;
    let xp = 0;
    if (topic.theoryDone) {
      xp += 40;
      theoryDoneCount += 1;
    }
    if (topic.practiceDone) xp += 30;
    if (topic.reviewDone) xp += 20;
    if (xp > 0) {
      topicsXp += xp;
      topicsCount += 1;
      addTimed(xp, topic.updatedAt);
    }
  }
  addBreakdown('topicos', 'Tópicos do edital', topicsXp, topicsCount);

  const videosCount = uniqueCount(state?.watchedVideos);
  addBreakdown('videos', 'Videoaulas assistidas', videosCount * 25, videosCount);

  const articlesCount = uniqueCount(state?.readArticles);
  addBreakdown('artigos', 'Artigos de estudo lidos', articlesCount * 15, articlesCount);

  const vadeCount = uniqueCount(state?.readVadeArticles);
  addBreakdown('vade', 'Artigos do Vade Mecum', vadeCount * 5, vadeCount);

  const booksCount = uniqueCount(state?.readBooks);
  addBreakdown('livros', 'Livros e apostilas lidos', booksCount * 50, booksCount);

  let simuladosXp = 0;
  for (const sim of simulados) {
    const xp = simuladoXp(sim ?? {});
    simuladosXp += xp;
    addTimed(xp, sim?.createdAt);
  }
  addBreakdown('simulados', 'Simulados finalizados', simuladosXp, simulados.length);

  // Redações: por promptId único, só o rascunho de maior XP conta.
  const bestEssayByPrompt = new Map<string, { xp: number; updatedAt: number }>();
  for (const essay of essays) {
    if (!essay?.promptId) continue;
    const xp = essayXp(essay);
    const current = bestEssayByPrompt.get(essay.promptId);
    if (!current || xp > current.xp) {
      bestEssayByPrompt.set(essay.promptId, { xp, updatedAt: finite(essay.updatedAt) });
    }
  }
  let essaysXp = 0;
  for (const best of bestEssayByPrompt.values()) {
    essaysXp += best.xp;
    addTimed(best.xp, best.updatedAt);
  }
  addBreakdown('redacoes', 'Redações', essaysXp, bestEssayByPrompt.size);

  let flashcardsXp = 0;
  let flashcardsCount = 0;
  for (const card of flashcardProgress) {
    if (!card || finite(card.reviewsCount) <= 0) continue;
    const level = Math.min(4, Math.max(0, Math.floor(finite(card.level))));
    const xp = 3 + 2 * level;
    flashcardsXp += xp;
    flashcardsCount += 1;
    addTimed(xp, card.lastReviewedAt);
  }
  addBreakdown('flashcards', 'Flashcards revisados', flashcardsXp, flashcardsCount);

  // Dias ativos + meta diária; também alimenta streak/activeDays.
  const activeDayNumbers = new Set<number>();
  let activeDaysXp = 0;
  let activeDaysCount = 0;
  let goalDaysXp = 0;
  let goalDaysCount = 0;
  for (const [date, activity] of Object.entries(dailyActivity)) {
    if (!activity) continue;
    const questions = finite(activity.questionsAnswered);
    const minutes = finite(activity.studyMinutes);
    const isActive = isActiveStudyDay(activity);
    const goalMet =
      (goalQuestions > 0 && questions >= goalQuestions) ||
      (goalMinutes > 0 && minutes >= goalMinutes);
    const day = dayNumberOf(date);
    // Chave de data inválida ('2027-02-30', 'lixo') não é dia de
    // estudo: pagava 20+30 XP por chave inventada. Data futura VÁLIDA
    // continua pagando (atividade registrada noutro fuso não pode
    // regredir o XP ao viajar); ela só não entra em streak/activeDays.
    if (day === null) continue;
    if (isActive) {
      activeDaysXp += 20;
      activeDaysCount += 1;
      if (day !== null && day <= todayDay) activeDayNumbers.add(day);
      if (day === todayDay) todayXp += 20;
      if (day !== null && day >= weekStartDay && day <= todayDay) weekXp += 20;
    }
    if (goalMet) {
      goalDaysXp += 30;
      goalDaysCount += 1;
      if (day === todayDay) todayXp += 30;
      if (day !== null && day >= weekStartDay && day <= todayDay) weekXp += 30;
    }
  }
  addBreakdown('dias-ativos', 'Dias ativos de estudo', activeDaysXp, activeDaysCount);
  addBreakdown('meta-diaria', 'Metas diárias cumpridas', goalDaysXp, goalDaysCount);

  const derivedXp = breakdown.reduce((sum, item) => sum + item.xp, 0);
  // Reusa as respostas únicas já deduplicadas (legacyXpOf varria o mapa
  // inteiro de novo: com 50 mil respostas era metade do custo daqui).
  const legacyXp = legacyXpFromAnswers(state, answers);
  const totalXp = Math.max(derivedXp, legacyXp);
  if (legacyXp > derivedXp) {
    breakdown.push({
      id: 'legado-preservado',
      label: 'XP preservado do sistema antigo',
      xp: legacyXp - derivedXp,
      count: 1,
    });
  }

  // --- Nível (limiares únicos; a escada só muda os nomes) ------------------
  let current = ladder[0];
  for (const level of ladder) {
    if (totalXp >= level.minXp) current = level;
  }
  const nextLevel = ladder[current.level] ?? null;
  const xpIntoLevel = totalXp - current.minXp;
  const xpForNextLevel = nextLevel ? nextLevel.minXp - current.minXp : 0;
  const xpRemaining = nextLevel ? nextLevel.minXp - totalXp : 0;
  const progressPct = nextLevel
    ? Math.min(100, Math.max(0, Math.round((xpIntoLevel / xpForNextLevel) * 100)))
    : 100;

  // --- Streak --------------------------------------------------------------
  // Sequência de dias ativos consecutivos terminando hoje ou ontem (dia
  // local). Datas futuras não entram em streak/activeDays.
  let streakDays = 0;
  const streakAnchor = activeDayNumbers.has(todayDay)
    ? todayDay
    : activeDayNumbers.has(todayDay - 1)
      ? todayDay - 1
      : null;
  if (streakAnchor !== null) {
    let day = streakAnchor;
    while (activeDayNumbers.has(day)) {
      streakDays += 1;
      day -= 1;
    }
  }
  let longestStreak = 0;
  for (const day of activeDayNumbers) {
    if (activeDayNumbers.has(day - 1)) continue; // só conta do início da sequência
    let length = 0;
    let cursor = day;
    while (activeDayNumbers.has(cursor)) {
      length += 1;
      cursor += 1;
    }
    longestStreak = Math.max(longestStreak, length);
  }
  const activeDays = activeDayNumbers.size;

  // --- Conquistas derivadas --------------------------------------------------
  const passedSimulados = simulados.filter(
    (sim) => sim && effectivePassedCutoffForRecord(sim, state?.contests ?? []) === true
  ).length;
  const achievement = (
    id: string,
    label: string,
    description: string,
    progress: number,
    goal: number
  ): Achievement => ({
    id,
    label,
    description,
    unlocked: progress >= goal,
    progress: Math.min(progress, goal),
    goal,
  });
  const achievements: Achievement[] = [
    achievement('primeira-questao', 'Primeira questão', 'Responder a primeira questão de treino.', answers.length, 1),
    achievement('questoes-100', 'Centena inicial', 'Responder 100 questões.', answers.length, 100),
    achievement('questoes-500', 'Ritmo de prova', 'Responder 500 questões.', answers.length, 500),
    achievement('questoes-1000', 'Mil questões', 'Responder 1.000 questões.', answers.length, 1000),
    achievement('primeiro-simulado', 'Primeiro simulado', 'Finalizar o primeiro simulado.', simulados.length, 1),
    achievement('simulados-5', 'Veterano de simulados', 'Finalizar 5 simulados.', simulados.length, 5),
    achievement('simulado-aprovado', 'Acima do corte', 'Passar do corte em um simulado.', passedSimulados, 1),
    achievement('streak-3', 'Três dias seguidos', 'Estudar 3 dias consecutivos.', longestStreak, 3),
    achievement('streak-7', 'Semana perfeita', 'Estudar 7 dias consecutivos.', longestStreak, 7),
    achievement('streak-30', 'Mês de constância', 'Estudar 30 dias consecutivos.', longestStreak, 30),
    achievement('teoria-10', 'Base teórica', 'Concluir a teoria de 10 tópicos do edital.', theoryDoneCount, 10),
    achievement('teoria-44', 'Edital dominado', 'Concluir a teoria de 44 tópicos do edital.', theoryDoneCount, 44),
    achievement('videos-10', 'Maratona de aulas', 'Assistir a 10 videoaulas.', videosCount, 10),
    achievement('primeira-redacao', 'Primeira redação', 'Salvar a primeira redação.', bestEssayByPrompt.size, 1),
    achievement('dias-ativos-7', 'Uma semana de estudo', 'Acumular 7 dias ativos de estudo.', activeDays, 7),
    achievement('nivel-5', ladder[4].name, `Alcançar o nível 5 (${ladder[4].name}).`, current.level, 5),
    achievement('nivel-10', ladder[9].name, `Alcançar o nível 10 (${ladder[9].name}).`, current.level, 10),
  ];

  const estimatedDaysToNextLevel =
    nextLevel && weekXp > 0 ? Math.ceil(xpRemaining / (weekXp / 7)) : null;

  return {
    contestId: resolvedContestId,
    patenteFamily,
    patenteFamilyLabel: PATENTE_FAMILIES[patenteFamily].label,
    ladder,
    totalXp,
    derivedXp,
    legacyXp,
    level: current.level,
    levelName: current.name,
    nextLevel,
    xpIntoLevel,
    xpForNextLevel,
    xpRemaining,
    progressPct,
    breakdown,
    todayXp,
    weekXp,
    streakDays,
    longestStreak,
    activeDays,
    achievements,
    estimatedDaysToNextLevel,
  };
}

/** Número de XP formatado em pt-BR (1.234), sem casas decimais. */
export const formatXpNumber = (value: number): string =>
  Number.isFinite(value) ? Math.round(value).toLocaleString('pt-BR') : '0';

/** "~3 dias no seu ritmo" a partir da estimativa do engine (null = sem ritmo). */
export const formatEstimatedDays = (days: number | null): string => {
  if (days === null || !Number.isFinite(days)) return '';
  const rounded = Math.max(1, Math.round(days));
  return rounded === 1 ? ' (~1 dia no seu ritmo)' : ` (~${rounded} dias no seu ritmo)`;
};
