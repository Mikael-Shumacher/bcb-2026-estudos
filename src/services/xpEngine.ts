// Motor de XP / progressão (gamificação).
//
// Princípio central: o XP é 100% DERIVADO do UserStudyState já existente.
// Nenhum estado novo é salvo — sincronização entre aparelhos e migração de
// versões antigas continuam seguras, e o XP de um mesmo estado é sempre o
// mesmo (função pura, sem relógio próprio além do `now` injetável).
//
// Anti-farm por construção: cada fonte paga por REGISTRO ÚNICO (uma questão
// respondida, um tópico marcado, um vídeo assistido...). Repetir a mesma
// ação não soma além do registro que já existe no estado.
//
// Nunca regride: totalXp = max(derivedXp, legacyXp), onde legacyXp é a
// fórmula antiga do Dashboard (acerto*15 + erro*4 + vade*10 + simulado*50).
// Se o sistema antigo pagava mais para aquele histórico, a diferença entra
// no breakdown como "XP preservado do sistema antigo".

import type { UserStudyState } from '../types';

export interface XpLevel {
  level: number;
  name: string;
  minXp: number;
}

export const XP_LEVELS: XpLevel[] = [
  { level: 1, name: 'Calouro do Edital', minXp: 0 },
  { level: 2, name: 'Explorador do Censo', minXp: 300 },
  { level: 3, name: 'Leitor de Edital', minXp: 700 },
  { level: 4, name: 'Caçador de Questões', minXp: 1200 },
  { level: 5, name: 'Recenseador em Treino', minXp: 1900 },
  { level: 6, name: 'Técnico de Campo', minXp: 2800 },
  { level: 7, name: 'Analista de Setor', minXp: 4000 },
  { level: 8, name: 'Mestre dos Tópicos', minXp: 5500 },
  { level: 9, name: 'Estrategista da Banca', minXp: 7400 },
  { level: 10, name: 'Auditor de Simulados', minXp: 9800 },
  { level: 11, name: 'Especialista da Banca', minXp: 12800 },
  { level: 12, name: 'Guardião do Vade Mecum', minXp: 16500 },
  { level: 13, name: 'Capitão do Censo', minXp: 21000 },
  { level: 14, name: 'Mestre Concurseiro', minXp: 26500 },
  { level: 15, name: 'Elite do Serviço Público', minXp: 33000 },
  { level: 16, name: 'Lenda do Edital', minXp: 41000 },
  { level: 17, name: 'Nomeado Honorário', minXp: 51000 },
  { level: 18, name: 'Aprovado Lendário', minXp: 65000 },
];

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
    description: 'Acerto de primeira em questão fácil. Cada questão conta uma única vez.',
  },
  {
    id: 'questao-media',
    label: 'Questão média certa',
    xp: '8 XP',
    description: 'Acerto de primeira em questão média (ou sem dificuldade registrada).',
  },
  {
    id: 'questao-dificil',
    label: 'Questão difícil certa',
    xp: '12 XP',
    description: 'Acerto de primeira em questão difícil: a que mais paga no treino.',
  },
  {
    id: 'questao-errada',
    label: 'Questão errada',
    xp: '2 XP',
    description: 'Errar também ensina — mas paga pouco, para nunca valer a pena errar de propósito.',
  },
  {
    id: 'erro-revisado',
    label: 'Erro revisado e acertado depois',
    xp: 'até 11 XP',
    description:
      'Acertar na 2ª tentativa rende 50% do valor + 5 de bônus de revisão; da 3ª em diante, 30% + 5. ' +
      'Sempre menos que acertar de primeira.',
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
const uniqueCount = (value: string[] | undefined | null): number => new Set(asArray(value)).size;
const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

/** Fórmula antiga exata do DashboardView (antes desta rodada). */
export function legacyXpOf(state: UserStudyState): number {
  const answers = Object.values(asRecord(state?.answers));
  const correctCount = answers.filter((a) => a?.isCorrect).length;
  const wrongCount = answers.length - correctCount;
  const vadeCount = asArray(state?.readVadeArticles).length;
  return correctCount * 15 + wrongCount * 4 + vadeCount * 10 + asArray(state?.simulados).length * 50;
}

const QUESTION_XP: Record<string, number> = { facil: 5, medio: 8, dificil: 12 };

function questionXp(answer: { isCorrect?: boolean; difficulty?: string; attempts?: number }): number {
  if (!answer?.isCorrect) return 2;
  const base = QUESTION_XP[answer.difficulty ?? 'medio'] ?? QUESTION_XP.medio;
  const attempts = Math.max(1, Math.floor(finite(answer.attempts)) || 1);
  if (attempts === 1) return base;
  // Erro revisado: fração do valor + 5 de bônus, com teto abaixo do acerto
  // de primeira (sem o teto, fácil/média pagariam mais errando antes:
  // 5*0,5+5=7,5 > 5). O teto garante o anti-farm em toda dificuldade.
  if (attempts === 2) return Math.min(base - 1, Math.round(base * 0.5) + 5);
  return Math.min(base - 2, Math.round(base * 0.3) + 5);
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

export function computeProgression(state: UserStudyState, now: number = Date.now()): Progression {
  const answers = Object.values(asRecord(state?.answers));
  const topicProgress = Object.values(asRecord(state?.topicProgress));
  const simulados = asArray(state?.simulados);
  const essays = asArray(state?.essays);
  const flashcardProgress = Object.values(asRecord(state?.flashcardProgress));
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
  let todayXp = 0;
  let weekXp = 0;
  const addTimed = (xp: number, timestamp: number | undefined | null) => {
    const ts = finite(timestamp);
    if (xp <= 0 || ts <= 0 || ts > now) return;
    const day = localDayNumber(ts);
    if (day === todayDay) todayXp += xp;
    if (day >= weekStartDay && day <= todayDay) weekXp += xp;
  };

  let questionsXp = 0;
  for (const answer of answers) {
    const xp = questionXp(answer ?? {});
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
    const isActive = questions > 0 || minutes > 0;
    const goalMet =
      (goalQuestions > 0 && questions >= goalQuestions) ||
      (goalMinutes > 0 && minutes >= goalMinutes);
    const day = dayNumberOf(date);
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
  const legacyXp = legacyXpOf(state);
  const totalXp = Math.max(derivedXp, legacyXp);
  if (legacyXp > derivedXp) {
    breakdown.push({
      id: 'legado-preservado',
      label: 'XP preservado do sistema antigo',
      xp: legacyXp - derivedXp,
      count: 1,
    });
  }

  // --- Nível ---------------------------------------------------------------
  let current = XP_LEVELS[0];
  for (const level of XP_LEVELS) {
    if (totalXp >= level.minXp) current = level;
  }
  const nextLevel = XP_LEVELS[current.level] ?? null;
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
  const passedSimulados = simulados.filter((sim) => sim?.passedCutoff).length;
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
    achievement('nivel-5', 'Recenseador em Treino', 'Alcançar o nível 5.', current.level, 5),
    achievement('nivel-10', 'Auditor de Simulados', 'Alcançar o nível 10.', current.level, 10),
  ];

  const estimatedDaysToNextLevel =
    nextLevel && weekXp > 0 ? Math.ceil(xpRemaining / (weekXp / 7)) : null;

  return {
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
  Math.round(value).toLocaleString('pt-BR');

/** "~3 dias no seu ritmo" a partir da estimativa do engine (null = sem ritmo). */
export const formatEstimatedDays = (days: number | null): string => {
  if (days === null || !Number.isFinite(days)) return '';
  const rounded = Math.max(1, Math.round(days));
  return rounded === 1 ? ' (~1 dia no seu ritmo)' : ` (~${rounded} dias no seu ritmo)`;
};
