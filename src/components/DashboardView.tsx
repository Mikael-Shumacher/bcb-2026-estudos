import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { handleTablistKeyDown } from './tablistKeyboard';
import {
  Activity,
  ArrowRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  ClipboardList,
  Home,
  Award,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  Flame,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Target,
  TrendingUp,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { GlobalPomodoroController } from '../App';
import {
  ContestConfig,
  ContestProfile,
  DashboardSubTab,
  KanbanTaskItem,
  KanbanTaskStage,
  MainSection,
  SubjectId,
  UserStudyState,
} from '../types';
import { computeStudyAnalytics, exportAnalyticsCSV } from '../services/analyticsEngine';
import { aggregateAnswersByTopic, isTopicSeen } from '../services/topicMastery';
import { getContestTheme } from '../data/contestThemes';
import { ContestEmblem } from './ContestEmblem';
import {
  buildGoogleCalendarUrl,
  diffDaysISO,
  downloadExamICS,
  formatDateBR,
  OnlineCalendarSnapshot,
  syncOnlineCalendar,
} from '../services/calendarService';
import { computeProgression, formatEstimatedDays, formatXpNumber } from '../services/xpEngine';
// Sub-abas fora da primeira tela do Painel: lazy para não pesar o bundle
// inicial (Progressão + Kanban somavam ~23 KB de fonte no index).
const ProgressaoView = lazy(() =>
  import('./ProgressaoView').then((m) => ({ default: m.ProgressaoView }))
);
const KanbanBoardSection = lazy(() =>
  import('./KanbanBoardSection').then((m) => ({ default: m.KanbanBoardSection }))
);
import { ProgressBar } from './ProgressBar';
import { OfflineButton } from './OfflineButton';
import { NextStepCard } from './NextStepCard';
import { recommendNextStep, type NavigateOptions, type TimeBudgetMin } from '../services/recommendation';
import { getDueReviews } from '../services/reviewQueue';
import { DAY_MS, downloadFile, isImplausibleExamDistance } from '../services/shared';
import { effectivePassedCutoffForRecord, getTodayISO } from '../services/storage';

function calendarDayUtc(dateString: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const value = Date.UTC(year, month - 1, day);
  const date = new Date(value);
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
  return value;
}

/** Nota/pontos em pt-BR: vírgula decimal (antes "7.5 / 10" e acertos
 *  projetados crus tipo 12.345678). Inteiro sem casa quando decimals=0. */
export function formatScorePt(value: number, decimals = 1): string {
  if (!Number.isFinite(value)) return '—';
  return value.toFixed(decimals).replace('.', ',');
}

function todayCalendarDayUtc(): number {
  const now = new Date();
  return Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
}

interface DashboardViewProps {
  state: UserStudyState;
  activeContest: ContestProfile;
  contestConfig: ContestConfig;
  pomodoro?: GlobalPomodoroController;
  onOpenContests: () => void;
  // topicId opcional: o App já aceita (handleNavigate) e abre o treino no
  // tópico; o NextStepCard usa para deep-link da recomendação.
  onNavigate: (section: MainSection, subjectFilter?: SubjectId, topicId?: string, opts?: NavigateOptions) => void;
  onLogStudyMinutes: (minutes: number, subjectId: SubjectId | 'redacao' | 'geral') => void;
  onUpdateGoals: (questions: number, minutes: number) => void;
  onUpsertKanbanTask?: (task: KanbanTaskItem) => void;
  onMoveKanbanTask?: (taskId: string, stage: KanbanTaskStage) => void;
  onDeleteKanbanTask?: (taskId: string) => void;
  onGenerateWeaknessKanbanTasks?: () => void;
}

/** Input de meta com rascunho local: confirma no blur/Enter. Antes, cada
 *  tecla gravava o estado e limpar o campo saltava para o padrão, tornando
 *  impossível digitar valores como 30 (virava 5 -> 50). */
const GoalInput: React.FC<{
  value: number;
  min: number;
  max: number;
  onCommit: (value: number) => void;
}> = ({ value, min, max, onCommit }) => {
  const [draft, setDraft] = useState<string | null>(null);
  const commit = () => {
    if (draft === null) return;
    const parsed = Number(draft);
    setDraft(null);
    if (Number.isFinite(parsed) && parsed > 0) {
      onCommit(Math.max(min, Math.min(max, Math.round(parsed))));
    }
  };
  return (
    <input
      type="number"
      min={min}
      max={max}
      inputMode="numeric"
      enterKeyHint="done"
      className="input"
      value={draft ?? value}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commit}
      onKeyDown={(e) => {
        if (e.key === 'Enter') e.currentTarget.blur();
      }}
    />
  );
};

/** Aba "semana" e local ao Dashboard: DashboardSubTab (types.ts) segue
 *  intacto e o App nao depende dele (verificado por grep). */

type DashTab = DashboardSubTab | 'semana';
type WeekTab = 'ciclo' | 'metas' | 'calendario';

function readStoredTab<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw && (allowed as readonly string[]).includes(raw) ? (raw as T) : fallback;
  } catch {
    return fallback;
  }
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  activeContest,
  contestConfig,
  pomodoro,
  onOpenContests,
  onNavigate,
  onLogStudyMinutes,
  onUpdateGoals,
  onUpsertKanbanTask,
  onMoveKanbanTask,
  onDeleteKanbanTask,
  onGenerateWeaknessKanbanTasks,
}) => {
  const [subTab, setSubTabState] = useState<DashTab>(() =>
    readStoredTab('concursos_dashboard_tab_v1', ['hoje', 'semana', 'evolucao', 'progressao', 'plano'] as const, 'hoje')
  );
  const [weekTab, setWeekTabState] = useState<WeekTab>(() =>
    readStoredTab('concursos_dashboard_week_tab_v1', ['ciclo', 'metas', 'calendario'] as const, 'ciclo')
  );
  const setSubTab = (tab: DashTab) => {
    setSubTabState(tab);
    try { localStorage.setItem('concursos_dashboard_tab_v1', tab); } catch { /* ignore */ }
  };
  const setWeekTab = (tab: WeekTab) => {
    setWeekTabState(tab);
    try { localStorage.setItem('concursos_dashboard_week_tab_v1', tab); } catch { /* ignore */ }
  };
  const [calendarSnap, setCalendarSnap] = useState<OnlineCalendarSnapshot | null>(null);
  const [cycleIdx, setCycleIdx] = useState<number>(() => {
    try {
      const parsed = Number(localStorage.getItem('concursos_cycle_idx_v1') || '0');
      return Number.isFinite(parsed) && parsed > 0 ? Math.floor(parsed) : 0;
    } catch {
      return 0;
    }
  });

  // Virada de meia-noite com o painel aberto: sem este relógio, countdown,
  // meta de hoje, fila de revisão e recomendação ficavam presos no dia
  // anterior (23h59 -> 00h01) até alguma outra ação mudar o estado.
  const [dayKey, setDayKey] = useState(() => getTodayISO());
  useEffect(() => {
    const now = new Date();
    const nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
    const timer = window.setTimeout(() => setDayKey(getTodayISO()), nextMidnight.getTime() - now.getTime());
    return () => window.clearTimeout(timer);
  }, [dayKey]);

  useEffect(() => {
    let mounted = true;
    syncOnlineCalendar().then((snap) => {
      if (mounted) setCalendarSnap(snap);
    });
    return () => {
      mounted = false;
    };
  }, [dayKey]);
  // Tempo disponível p/ a recomendação "próximo melhor passo" (25min/1h/3h),
  // persistido como o índice do ciclo de estudos.
  const [nextStepMinutes, setNextStepMinutes] = useState<TimeBudgetMin>(() => {
    try {
      const parsed = Number(localStorage.getItem('concursos_next_step_minutes_v1') || '60');
      return parsed === 25 || parsed === 180 ? parsed : 60;
    } catch {
      return 60;
    }
  });
  const handleNextStepMinutes = (minutes: TimeBudgetMin) => {
    setNextStepMinutes(minutes);
    try {
      localStorage.setItem('concursos_next_step_minutes_v1', String(minutes));
    } catch {
      // ignore
    }
  };
  const [chartMetric, setChartMetric] = useState<'answered' | 'minutes'>('answered');
  const [moduleFilter, setModuleFilter] = useState<'all' | 'gerais' | 'especificos'>('all');

  // Local fallback only if rendered without global controller
  const [localPomoSubject, setLocalPomoSubject] = useState<SubjectId | 'redacao' | 'geral'>('geral');
  const [localPomoPresetMin, setLocalPomoPresetMin] = useState(25);
  const [localSecondsLeft, setLocalSecondsLeft] = useState(25 * 60);
  const [localRunning, setLocalRunning] = useState(false);

  useEffect(() => {
    if (pomodoro || !localRunning) return;
    const timer = window.setInterval(() => {
      setLocalSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [pomodoro, localRunning]);

  useEffect(() => {
    if (pomodoro || !localRunning || localSecondsLeft > 0) return;
    setLocalRunning(false);
    onLogStudyMinutes(localPomoPresetMin, localPomoSubject);
    setLocalSecondsLeft(localPomoPresetMin * 60);
  }, [pomodoro, localRunning, localSecondsLeft, localPomoPresetMin, localPomoSubject, onLogStudyMinutes]);

  const pomoSubject = pomodoro?.subjectId ?? localPomoSubject;
  const pomoPresetMin = pomodoro?.presetMin ?? localPomoPresetMin;
  const pomoMode = pomodoro?.mode ?? 'focus';
  const secondsLeft = pomodoro?.secondsLeft ?? localSecondsLeft;
  const running = pomodoro?.running ?? localRunning;
  const soundEnabled = pomodoro?.soundEnabled ?? true;

  const analytics = useMemo(() => computeStudyAnalytics(state, contestConfig), [state, contestConfig, dayKey]);
  const progression = useMemo(() => computeProgression(state), [state, dayKey]);
  const ibgeWeekPlan = useMemo(() => {
    if (contestConfig.id !== 'ibge-apm-2026') return [];
    const schedule = [
      ['Segunda', 'portugues'], ['Terça', 'rlm'], ['Quarta', 'ibge_tecnicos'],
      ['Quinta', 'portugues'], ['Sexta', 'rlm'], ['Sábado', 'ibge_tecnicos'],
    ] as const;
    // Agregação única por tópico (memoizada por referência, compartilhada
    // com a recomendação): antes eram 88 filters sobre todas as
    // respostas (6 dias × tópicos) a cada render — ~900ms com 50 mil
    // respostas. Também alinha a contagem ao mastery/Edital: resposta
    // com resolvedTopicId de outro concurso volta a contar pelo tópico
    // original deste edital (effectiveAnswerTopicId a perdia).
    const answersByTopic = aggregateAnswersByTopic(
      state.answers,
      new Set(contestConfig.subjects.flatMap((s) => s.topics.map((t) => t.id)))
    );
    const used = new Set<string>();
    return schedule.map(([day, subjectId]) => {
      const subject = contestConfig.subjects.find((item) => item.id === subjectId) ?? contestConfig.subjects[0];
      const ranked = subject.topics.map((topic) => {
        const agg = answersByTopic.get(topic.id);
        const records = agg?.total ?? 0;
        const correct = agg?.correct ?? 0;
        const progress = state.topicProgress[topic.id];
        // Mesmo vencimento do analytics: tópico visto, fallback
        // updatedAt + 1 dia sem nextReviewAt.
        const due = Boolean(
          isTopicSeen(progress) &&
            (progress?.nextReviewAt ?? (progress?.updatedAt ?? 0) + DAY_MS) <= Date.now()
        );
        const accuracy = records ? Math.round((correct / records) * 100) : null;
        const score = (due ? 10000 : 0) + (records === 0 ? 5000 : 0) + (!progress?.theoryDone ? 1500 : 0) + (accuracy === null ? 0 : (100 - accuracy) * 20) - records;
        return { topic, records, accuracy, due, score };
      }).filter((item) => !used.has(item.topic.id)).sort((a, b) => b.score - a.score);
      const focus = ranked[0];
      if (focus) used.add(focus.topic.id);
      const action = !focus || focus.records === 0
        ? 'Estudar o resumo e resolver 10 questões do tópico.'
        : focus.due
          ? 'Fazer revisão espaçada e refazer questões erradas.'
          : (focus.accuracy ?? 100) < 70
            ? 'Reforçar a teoria e resolver 10 questões difíceis.'
            : 'Resolver 15 questões e registrar as dúvidas.';
      return { day, subject, topic: focus?.topic, action };
    });
  }, [contestConfig, state.answers, state.topicProgress, dayKey]);

  const activeDaysToExam = useMemo(() => {
    const target = calendarDayUtc(activeContest.examDate);
    if (target === null) return analytics.daysToExam;
    return Math.max(0, Math.round((target - todayCalendarDayUtc()) / DAY_MS));
  }, [activeContest.examDate, analytics.daysToExam, dayKey]);
  const examCalendarDay = calendarDayUtc(activeContest.examDate);
  const isPastExamDate = examCalendarDay !== null && examCalendarDay < todayCalendarDayUtc();
  const hasValidExamDate = examCalendarDay !== null;

  const radarItems = useMemo(
    () =>
      analytics.bySubject.map((s) => {
        const acc = s.accuracy ?? 0;
        const cov = s.topicsTotal > 0 ? Math.round((s.topicsSeen / s.topicsTotal) * 100) : 0;
        return {
          label: s.shortName,
          pct: Math.round(acc * 0.65 + cov * 0.35),
          color: s.color,
        };
      }),
    [analytics.bySubject]
  );

  const handleExportCSV = () => {
    downloadFile(`concursos-relatorio-${getTodayISO()}.csv`, exportAnalyticsCSV(state), 'text/csv;charset=utf-8');
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const maxChartVal = Math.max(
    10,
    ...analytics.last14Days.map((d) => (chartMetric === 'answered' ? d.answered : d.minutes))
  );

  const todayQProgress = Math.min(
    100,
    Math.round((analytics.todayQuestions / Math.max(1, state.dailyGoalQuestions)) * 100)
  );
  const todayMinProgress = Math.min(
    100,
    Math.round((analytics.todayMinutes / Math.max(1, state.dailyGoalMinutes)) * 100)
  );

  // Raw contest/subject hex colors can be unreadable on dark surfaces; mixing
  // toward the theme text color keeps the hue while adapting to light/dark themes.
  // 45% (não 62%): a tag de dias da lista de concursos cruza a cor de cada
  // concurso com o tema ativo qualquer — a 62% o pior caso era 3,36:1 e a
  // 55% (receita de Questões) ainda 3,96:1; a 45% o pior é 4,92:1 (AA).
  // Recalculado em scripts/testes-qa3-kanban-lab.ts.
  const themeInk = (rawColor: string) => `color-mix(in srgb, ${rawColor} 45%, var(--text))`;
  const contestTheme = useMemo(() => getContestTheme(activeContest), [activeContest]);

  const customDone = activeContest.customTopics.filter((t) => t.done).length;
  const customTotal = activeContest.customTopics.length;

  // Próximo melhor passo (regras transparentes em services/recommendation),
  // alimentado pela fila de revisão espaçada unificada (reviewQueue).
  const dueReviews = useMemo(
    () =>
      getDueReviews(state, Date.now(), {
        subjectIds: contestConfig.subjects.map((subject) => subject.id),
      }),
    [state, contestConfig, dayKey]
  );
  const nextStep = useMemo(
    () =>
      recommendNextStep({
        dueReviews: { count: dueReviews.total, overdue: dueReviews.overdueCount },
        contest: contestConfig,
        topicProgress: state.topicProgress,
        answers: state.answers,
        examDate: activeContest.examDate,
        timeBudgetMin: nextStepMinutes,
        todayQuestions: analytics.todayQuestions,
        dailyGoalQuestions: state.dailyGoalQuestions,
        simuladosCount: state.simulados.length,
        lastSimuladoAt: state.simulados.length
          ? Math.max(...state.simulados.map((sim) => sim.createdAt))
          : null,
      }),
    [
      contestConfig,
      state.topicProgress,
      state.answers,
      state.dailyGoalQuestions,
      state.simulados,
      activeContest.examDate,
      nextStepMinutes,
      analytics.todayQuestions,
      dueReviews,
      dayKey,
    ]
  );

  // Próximo tópico pendente do edital (teoria ou questões por fazer):
  // destino da linha "Edital visto" do Seu dia (deep-link no tópico).
  const nextPendingTopic = useMemo(() => {
    for (const subj of contestConfig.subjects) {
      for (const topic of subj.topics) {
        const prog = state.topicProgress[topic.id];
        if (!(prog?.theoryDone && prog?.practiceDone)) return { subj, topic };
      }
    }
    return null;
  }, [contestConfig.subjects, state.topicProgress]);

  const cycleList = useMemo(
    () =>
      [...analytics.bySubject]
        .sort((a, b) => {
          const pa = a.weight * a.examQuestions * (1 + (100 - (a.accuracy ?? 40)) / 100);
          const pb = b.weight * b.examQuestions * (1 + (100 - (b.accuracy ?? 40)) / 100);
          return pb - pa;
        })
        .map((subj) => ({
          subjectId: subj.subjectId,
          name: subj.shortName,
          color: subj.color,
          accuracy: subj.accuracy,
          minutes: subj.weight >= 2 || subj.examQuestions >= 15 ? 45 : 30,
        })),
    [analytics.bySubject]
  );
  const currentBlock = cycleList[cycleIdx % Math.max(1, cycleList.length)];
  const advanceCycle = (logMinutes: boolean) => {
    if (logMinutes && currentBlock) onLogStudyMinutes(currentBlock.minutes, currentBlock.subjectId);
    const next = (cycleIdx + 1) % Math.max(1, cycleList.length);
    setCycleIdx(next);
    try { localStorage.setItem('concursos_cycle_idx_v1', String(next)); } catch { /* ignore */ }
  };

  return (
    <div className="view-stack">
      {/* Cabeçalho enxuto: identidade + meta numa linha; countdown mora
          na faixa única da Hoje (não duplicado aqui nem no hero). */}
      <div className="card compact-header dashboard-header dashc-header">
        <div className="header-top-row dashc-header-row">
          <ContestEmblem themeKey={contestTheme.themeKey} size={44} label={activeContest.name} />
          <div className="u-minw-0 dashc-header-text">
            <div className="u-row-wrap-8">
              <h1 className="page-h1">{activeContest.name}</h1>
              <span className="contest-theme-pill">{contestTheme.themeName}</span>
            </div>
            <p className="page-sub dashc-header-meta">
              {activeContest.orgao} • Banca {activeContest.banca} •{' '}
              {!hasValidExamDate
                ? 'Sem data de prova válida registrada'
                : isPastExamDate
                  ? `Aguardando novo edital (última prova ${activeContest.examDate.split('-').reverse().join('/')})`
                  : `Prova ${activeContest.examDate.split('-').reverse().join('/')}`}
            </p>
          </div>
        </div>

        <div className="tablist-row dashc-tabs" role="tablist" aria-label="Visões do painel" onKeyDown={handleTablistKeyDown}>
          {(
            [
              { id: 'hoje', label: 'Hoje', icon: Home },
              { id: 'semana', label: 'Semana', icon: CalendarDays },
              { id: 'evolucao', label: 'Evolução', icon: TrendingUp },
              { id: 'progressao', label: 'Patente', icon: Trophy },
              { id: 'plano', label: 'Plano', icon: ClipboardList },
            ] as const
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`dash-tab-${id}`}
              aria-controls={`dash-panel-${id}`}
              className="tab-item dashc-tab"
              aria-selected={subTab === id}
              tabIndex={subTab === id ? 0 : -1}
              aria-label={id === 'progressao' ? 'Progressão e patentes' : id === 'plano' ? 'Plano e Kanban' : label}
              onClick={() => setSubTab(id)}
            >
              <Icon size={16} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ================= ABA 1: RESUMO DE HOJE ================= */}
      {subTab === 'hoje' && (
        <div className="view-stack dash-hoje dashc-hoje dashc-panel" key="hoje" role="tabpanel" id="dash-panel-hoje" aria-labelledby="dash-tab-hoje">
          {/* Próximo melhor passo: substitui o hero antigo (mesma faixa,
              sem empurrar KPIs/XP) com recomendação explicável + tempo. */}
          <NextStepCard
            result={nextStep}
            eyebrow={contestTheme.heroEyebrow}
            timeBudgetMin={nextStepMinutes}
            onTimeBudgetChange={handleNextStepMinutes}
            onNavigate={onNavigate}
            secondaryAction={{
              label: 'Apostilas & Lab Visual',
              onClick: () => onNavigate('estudar'),
            }}
          />

          {/* Faixa única: countdown + prontidão + meta de hoje + patente/XP.
              Um número grande por bloco, meta pequena; streak aparece uma
              vez só (na meta de hoje) e edital visto desce p/ "Seu dia". */}
          <section className="card dash-strip dashc-strip" aria-label="Prova, prontidão, meta de hoje e patente">
            <div className="dash-strip-grid dashc-strip-grid">
              <div className="dash-stat">
                <span className="stat-label">
                  <Calendar size={14} aria-hidden="true" /> Prova
                </span>
                <span className={`dash-stat-value tabular${isPastExamDate || !hasValidExamDate ? ' refino-stat-aguardando' : ''}`}>
                  {!hasValidExamDate
                    ? 'Sem data válida'
                    : isPastExamDate
                      ? 'Aguardando edital'
                      : activeDaysToExam === 0
                        ? 'Hoje'
                        : activeDaysToExam}
                  {hasValidExamDate && !isPastExamDate && activeDaysToExam > 0 && (
                    <span className="stat-unit"> {activeDaysToExam === 1 ? 'dia' : 'dias'}</span>
                  )}
                </span>
                <span className="kpi-sub tabular">
                  {!hasValidExamDate
                    ? 'Confira a data em Editar Datas / Editais'
                    : isPastExamDate
                      ? `Última prova ${activeContest.examDate.split('-').reverse().join('/')} • sem nova data`
                      : `${activeContest.examDate.split('-').reverse().join('/')} • Banca ${activeContest.banca}`}
                </span>
              </div>
              <div className="dash-stat">
                <span className="stat-label">
                  <Target size={14} aria-hidden="true" /> Prontidão
                </span>
                <span className="dash-stat-value tabular">
                  {analytics.totalAnswered > 0 ? formatScorePt(analytics.projectedScore) : '—'}
                  <span className="stat-unit"> / {contestConfig.maxScore} pts</span>
                </span>
                <span className="kpi-sub">
                  {analytics.totalAnswered > 0 ? (
                    <>Acerto <strong>{analytics.accuracy}%</strong> ({analytics.totalAnswered}q)</>
                  ) : (
                    'Sem questões ainda — responda para projetar'
                  )}
                </span>
              </div>
              <div className="dash-stat">
                <span className="stat-label">
                  <Flame size={14} aria-hidden="true" /> Hoje
                </span>
                <span className="dash-stat-value tabular">
                  {analytics.todayQuestions}
                  <span className="stat-unit">/{state.dailyGoalQuestions}q</span>
                </span>
                <span className="kpi-sub">
                  <strong>{analytics.todayMinutes}/{state.dailyGoalMinutes} min</strong> • Sequência{' '}
                  <strong>{analytics.streak} {analytics.streak === 1 ? 'dia' : 'dias'}</strong>
                </span>
              </div>
              <div className="dash-stat">
                <span className="stat-label" title={`${progression.levelName} · nível ${progression.level}`}>
                  <Trophy size={14} aria-hidden="true" /> {progression.levelName} · nível {progression.level}
                </span>
                <span className="dash-stat-value tabular">
                  {formatXpNumber(progression.totalXp)}
                  <span className="stat-unit"> XP</span>
                </span>
                <span className="kpi-sub">
                  Hoje <strong>+{formatXpNumber(progression.todayXp)} XP</strong>
                </span>
              </div>
            </div>
            <div className="dash-xp-row dashc-xp-row">
              <ProgressBar
                value={progression.nextLevel ? progression.progressPct : 100}
                label={
                  progression.nextLevel
                    ? `Progresso para a patente ${progression.nextLevel.name}`
                    : 'Patente máxima alcançada'
                }
                tone="brand"
              />
              <span className="u-note-78 dash-xp-note">
                {progression.nextLevel
                  ? `Faltam ${formatXpNumber(progression.xpRemaining)} XP para ${progression.nextLevel.name}${formatEstimatedDays(progression.estimatedDaysToNextLevel)}.`
                  : 'Patente máxima alcançada! Continue mantendo sua constância.'}
              </span>
              <button type="button" className="btn btn-sm dash-xp-link" onClick={() => setSubTab('progressao')}>
                Ver patente <ArrowRight size={14} aria-hidden="true" />
              </button>
            </div>
            {contestConfig.id === 'iprev-ma-2026' && (
              <p className="kpi-sub dash-strip-note">
                Edital: 50 questões (20 gerais + 30 específicas); nota oficial de 0 a 10, mínimo 6,0.
              </p>
            )}
          </section>

          {/* Seu dia: 3 linhas-resumo, cada uma a 1 toque da seção devida.
              Substitui "Sua semana" + ferramentas empilhadas na Hoje. */}
          <section className="card dashc-day" aria-label="Seu dia">
            <div className="dashc-day-head">
              <h2 className="section-h2">Seu dia</h2>
              <span className="dashc-day-meta tabular">
                Meta {todayQProgress}% • {analytics.todayMinutes} min
              </span>
            </div>
            <div className="dashc-day-rows">
              <button
                type="button"
                className="dashc-day-row"
                onClick={() => onNavigate('revisar', undefined, undefined, { reviewTab: 'flashcards' })}
                aria-label={`Revisões devidas: ${dueReviews.total}. Abrir a fila de revisão`}
              >
                <span className="dashc-day-icon"><Repeat size={16} aria-hidden="true" /></span>
                <span className="dashc-day-text">
                  <strong>Revisões devidas</strong>
                  <span>{dueReviews.total === 0 ? 'Nada vencido — fila em dia' : dueReviews.overdueCount > 0 ? `${dueReviews.overdueCount} atrasada${dueReviews.overdueCount === 1 ? '' : 's'}` : 'Vencem hoje'}</span>
                </span>
                <span className="dashc-day-value tabular">{dueReviews.total}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="dashc-day-row"
                onClick={() => { setWeekTab('ciclo'); setSubTab('semana'); }}
              >
                <span className="dashc-day-icon"><CalendarDays size={16} aria-hidden="true" /></span>
                <span className="dashc-day-text">
                  <strong>Ciclo da semana</strong>
                  <span>{currentBlock ? `Próximo bloco: ${currentBlock.name}` : 'Monte seu ciclo na aba Semana'}</span>
                </span>
                <span className="dashc-day-value tabular">{currentBlock ? `${currentBlock.minutes} min` : '—'}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="dashc-day-row"
                onClick={() =>
                  nextPendingTopic
                    ? onNavigate('revisar', nextPendingTopic.subj.id, nextPendingTopic.topic.id, {
                        editalTopic: true,
                      })
                    : onNavigate('revisar', undefined, undefined, { reviewTab: 'checklist' })
                }
                aria-label={
                  nextPendingTopic
                    ? `Edital visto: ${analytics.editalSeenTopics} de ${analytics.editalTotalTopics} tópicos. Abrir o edital no próximo tópico pendente: ${nextPendingTopic.topic.code} ${nextPendingTopic.topic.title}`
                    : `Edital visto: ${analytics.editalSeenTopics} de ${analytics.editalTotalTopics} tópicos. Abrir o checklist do edital`
                }
              >
                <span className="dashc-day-icon"><Activity size={16} aria-hidden="true" /></span>
                <span className="dashc-day-text">
                  <strong>Edital visto</strong>
                  <span className="tabular">
                    {analytics.editalSeenTopics}/{analytics.editalTotalTopics} tópicos
                    {nextPendingTopic ? ` • próximo: ${nextPendingTopic.topic.code}` : ''}
                  </span>
                </span>
                <span className="dashc-day-value tabular">{analytics.overallProgressPct}%</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ================= ABA SEMANA: ciclo/metas/calendário + ferramentas ================= */}
      {subTab === 'semana' && (
        <div className="view-stack dashc-panel" key="semana" role="tabpanel" id="dash-panel-semana" aria-labelledby="dash-tab-semana">
          {/* Secundário agrupado: ciclo, metas e calendário em abas leves
              (antes eram 4 cards empilhados; tudo a ≤1 toque). */}
          <section className="card dash-week" aria-label="Sua semana: ciclo, metas e calendário">
            <div className="dash-week-head">
              <h2 className="section-h2">Sua semana</h2>
              <div className="tablist-row dash-week-tabs" role="tablist" aria-label="Ciclo, metas e calendário" onKeyDown={handleTablistKeyDown}>
                <button
                  type="button"
                  role="tab"
                  className="tab-item"
                  id="dash-week-tab-ciclo"
                  aria-controls="dash-week-panel-ciclo"
                  aria-selected={weekTab === 'ciclo'} tabIndex={weekTab === 'ciclo' ? 0 : -1}
                  onClick={() => setWeekTab('ciclo')}
                >
                  <Repeat size={14} aria-hidden="true" /> Ciclo
                </button>
                <button
                  type="button"
                  role="tab"
                  className="tab-item"
                  id="dash-week-tab-metas"
                  aria-controls="dash-week-panel-metas"
                  aria-selected={weekTab === 'metas'} tabIndex={weekTab === 'metas' ? 0 : -1}
                  onClick={() => setWeekTab('metas')}
                >
                  <Target size={14} aria-hidden="true" /> Metas
                </button>
                <button
                  type="button"
                  role="tab"
                  className="tab-item"
                  id="dash-week-tab-calendario"
                  aria-controls="dash-week-panel-calendario"
                  aria-selected={weekTab === 'calendario'} tabIndex={weekTab === 'calendario' ? 0 : -1}
                  onClick={() => setWeekTab('calendario')}
                >
                  <Calendar size={14} aria-hidden="true" /> Calendário
                </button>
              </div>
            </div>
            {/* Ciclo de Estudos Automático (XP foi para a faixa de KPIs) */}
            {weekTab === 'ciclo' && (
              <div className="dash-panel" role="tabpanel" id="dash-week-panel-ciclo" aria-labelledby="dash-week-tab-ciclo">
                {!currentBlock && (
                  <p className="page-sub">Sem disciplinas para montar o ciclo neste concurso ainda.</p>
                )}
                {currentBlock && (
                  <div className="dash-cycle" style={{ display: 'grid', gap: 8, borderLeft: `4px solid ${themeInk(currentBlock.color)}` }}>
                    <div className="header-top-row">
                      <strong className="u-fs-94">
                        Ciclo Automático: {currentBlock.name} ({currentBlock.minutes} min)
                      </strong>
                      <span className="tag">
                        Bloco {(cycleIdx % cycleList.length) + 1}/{cycleList.length}
                      </span>
                    </div>
                    <div className="u-note-78">
                      Priorizado pelo peso no edital e sua taxa de acerto ({currentBlock.accuracy !== null ? `${currentBlock.accuracy}%` : 'sem treino ainda'}).
                    </div>
                    <div className="btn-row u-wrap">
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => advanceCycle(true)}>
                        ✓ Concluir Bloco (+{currentBlock.minutes}m)
                      </button>
                      <button type="button" className="btn btn-sm" onClick={() => onNavigate('questoes', currentBlock.subjectId)}>
                        Treinar {currentBlock.name}
                      </button>
                      <button type="button" className="btn btn-sm" onClick={() => advanceCycle(false)}>
                        Pular →
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
            {weekTab === 'metas' && (
            <div className="u-stack-14 dash-panel" role="tabpanel" id="dash-week-panel-metas" aria-labelledby="dash-week-tab-metas">

              <div className="goal-block">
                <div className="goal-row">
                  <span>Questões respondidas</span>
                  <strong className="tabular">
                    {analytics.todayQuestions} / {state.dailyGoalQuestions}
                  </strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${todayQProgress}%`,
                      background: todayQProgress >= 100 ? 'var(--success)' : 'var(--brand)',
                    }}
                  />
                </div>
              </div>

              <div className="goal-block">
                <div className="goal-row">
                  <span>Tempo ativo de estudo</span>
                  <strong className="tabular">
                    {analytics.todayMinutes} / {state.dailyGoalMinutes} min
                  </strong>
                </div>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${todayMinProgress}%`,
                      background: todayMinProgress >= 100 ? 'var(--success)' : 'var(--accent-ink)',
                    }}
                  />
                </div>
              </div>

              <details className="clean-details">
                <summary>Ajustar metas diárias</summary>
                <div className="grid-2" style={{ marginTop: 10 }}>
                  <label className="field-label">
                    Questões / dia
                    <GoalInput
                      value={state.dailyGoalQuestions}
                      min={5}
                      max={300}
                      onCommit={(v) => onUpdateGoals(v, state.dailyGoalMinutes)}
                    />
                  </label>
                  <label className="field-label">
                    Minutos / dia
                    <GoalInput
                      value={state.dailyGoalMinutes}
                      min={15}
                      max={720}
                      onCommit={(v) => onUpdateGoals(state.dailyGoalQuestions, v)}
                    />
                  </label>
                </div>
              </details>
            </div>

            )}
            {weekTab === 'calendario' && (
              <div role="tabpanel" id="dash-week-panel-calendario" aria-labelledby="dash-week-tab-calendario">
          {/* Calendário Online + Foco Principal nas 3 Provas */}
          {(() => {
            const todayISO = calendarSnap?.todayISO ?? getTodayISO();
            const nextHoliday = (calendarSnap?.holidays ?? []).find((h) => h.date >= todayISO);
            const others = [...state.contests]
              .filter((c) => c.id !== activeContest.id)
              .filter((c) => diffDaysISO(todayISO, c.examDate) >= 0)
              .sort((a, b) => Math.max(0, diffDaysISO(todayISO, a.examDate)) - Math.max(0, diffDaysISO(todayISO, b.examDate)));
            const priorityContests: ContestProfile[] = [activeContest, ...others].slice(0, 3);

            return (
              <div className="u-stack-12 dash-panel">
                <div className="header-top-row dashboard-calendar-header">
                  <div>
                    <h2 className="section-h2" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Calendar size={18} color="var(--brand)" /> Foco {priorityContests.length === 1 ? 'na prova principal' : `nas ${priorityContests.length} provas principais`}
                    </h2>
                    <p className="page-sub u-capitalize">
                      Hoje: <strong>{calendarSnap?.formattedToday ?? formatDateBR(todayISO)}</strong>{' '}
                      <span className="tag" style={{ marginLeft: 6, textTransform: 'none' }}>
                        {calendarSnap?.syncedOnline ? '● Online (BrasilAPI)' : '● Modo Offline'}
                      </span>
                      {nextHoliday && (
                        <span style={{ marginLeft: 8, textTransform: 'none' }}>
                          • Próx. feriado: <strong>{nextHoliday.name}</strong> ({formatDateBR(nextHoliday.date)})
                        </span>
                      )}
                    </p>
                  </div>
                  <button type="button" className="btn btn-sm" onClick={onOpenContests}>
                    <Award size={14} /> Editar Datas / Editais
                  </button>
                </div>

                <div className="grid-3 dashboard-calendar-grid u-gap-10">
                  {priorityContests.map((c) => {
                    const rawDaysLeft = diffDaysISO(todayISO, c.examDate);
                    const hasValidDate = Number.isFinite(rawDaysLeft);
                    // Relógio do aparelho anos fora: não mostrar countdown absurdo como fato.
                    const implausible = hasValidDate && isImplausibleExamDistance(rawDaysLeft);
                    const isPast = hasValidDate && !implausible && rawDaysLeft < 0;
                    const daysLeft = hasValidDate ? Math.max(0, rawDaysLeft) : 0;
                    const isCurrent = c.id === activeContest.id;
                    const gcalUrl = buildGoogleCalendarUrl({
                      title: `Prova: ${c.name}`,
                      dateISO: c.examDate,
                      details: `${c.cargo} • Banca ${c.banca} • ${c.notes ?? ''}`,
                    });
                    return (
                      <div
                        key={c.id}
                        className="subject-row-card"
                        style={{
                          borderLeft: `4px solid ${themeInk(c.color)}`,
                          background: isCurrent ? 'color-mix(in srgb, var(--brand) 7%, transparent)' : undefined,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 6,
                        }}
                      >
                        <div className="header-top-row">
                          <strong className="u-fs-88">{c.name}</strong>
                          <span className="tag" style={{ color: themeInk(c.color) }}>
                            {!hasValidDate ? 'Sem data válida' : implausible ? 'Confira a data do aparelho' : isPast ? 'Aguardando edital' : `${daysLeft}d`}
                          </span>
                        </div>
                        <div className="u-note-78">
                          {implausible ? (
                            <>A distância até a prova não parece plausível — confira a data e a hora deste aparelho</>
                          ) : !hasValidDate ? (
                            <>Data da prova inválida neste perfil — confira em Editar Datas / Editais</>
                          ) : isPast ? (
                            <>Última prova: <strong>{formatDateBR(c.examDate)}</strong> • aguardando novo edital, sem nova data</>
                          ) : (
                            <>Prova: <strong>{formatDateBR(c.examDate)}</strong> • Banca {c.banca}</>
                          )}
                        </div>
                        <div className="btn-row" style={{ marginTop: 4, flexWrap: 'wrap' }}>
                          {hasValidDate && !isPast && !implausible && <a
                            href={gcalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm"
                            title="Adicionar data da prova ao Google Agenda"
                          >
                            <ExternalLink size={12} /> Google Agenda
                          </a>}
                          {hasValidDate && !isPast && !implausible && <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() =>
                              downloadExamICS({
                                title: `Prova: ${c.name}`,
                                dateISO: c.examDate,
                                details: `${c.cargo} • Banca ${c.banca}`,
                              })
                            }
                            aria-label={`Baixar lembrete (.ics) da prova de ${c.name}`}
                            title="Baixar lembrete de calendário (.ics)"
                          >
                            .ics
                          </button>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

              </div>
            )}
          </section>

          {!activeContest.isBuiltin && (
            <details className="card dashc-disclosure">
              <summary>
                <span className="dashc-disclosure-title">
                  <BookOpen size={16} aria-hidden="true" /> Edital personalizado
                </span>
                <span className="dashc-disclosure-meta tabular">
                  {customTotal > 0 ? `${customDone}/${customTotal} metas pessoais` : `${analytics.editalCoveragePct}% do edital`}
                </span>
              </summary>
              <div className="dashc-disclosure-body">
                <p className="page-sub">
                  {activeContest.name} • {contestConfig.subjects.length} disciplinas • {contestConfig.totalQuestions} questões na prova ({contestConfig.maxScore} pts) • Banca {contestConfig.banca}
                  {customTotal > 0 ? ` • ${customDone}/${customTotal} metas pessoais` : ''}
                </p>
                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{
                      width: `${customTotal > 0 ? Math.round((customDone / customTotal) * 100) : analytics.editalCoveragePct}%`,
                      background: 'var(--contest-ink, var(--brand))',
                    }}
                  />
                </div>
                <button type="button" className="btn btn-primary btn-sm" onClick={onOpenContests}>
                  Gerenciar Editais
                </button>
              </div>
            </details>
          )}
          <h2 className="dashc-tools-title">Ferramentas de foco</h2>
          {/* Ferramentas: Pomodoro visível + offline recolhível (1 toque) */}
          <section className="grid-2 dash-tools" aria-label="Ferramentas de foco">
            <div className="card u-stack-12 dash-pomo">
              <div className="header-top-row">
                <h2 className="section-h2">
                  <Clock size={16} /> Pomodoro Global{pomoMode === 'break' ? ' (Pausa)' : ''}
                </h2>
                <div className="btn-row">
                  {[...new Set([25, 50, pomoPresetMin])].sort((a, b) => a - b).map((m) => (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={pomoPresetMin === m && pomoMode === 'focus'}
                      aria-label={`Foco de ${m} minutos`}
                      className={`btn btn-sm ${pomoPresetMin === m && pomoMode === 'focus' ? 'btn-primary' : ''}`}
                      onClick={() => {
                        if (pomodoro) {
                          pomodoro.onSelectPreset(m);
                        } else {
                          setLocalRunning(false);
                          setLocalPomoPresetMin(m);
                          setLocalSecondsLeft(m * 60);
                        }
                      }}
                    >
                      {m}m
                    </button>
                  ))}
                  {pomodoro && (
                    <>
                      <button
                        type="button"
                        aria-pressed={pomoMode === 'break'}
                        className={`btn btn-sm ${pomoMode === 'break' ? 'btn-primary' : ''}`}
                        onClick={pomodoro.onToggleMode}
                        title="Alternar entre Foco e Pausa"
                      >
                        {pomoMode === 'focus' ? 'Pausa' : 'Foco'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={pomodoro.onToggleSound}
                        aria-label={soundEnabled ? 'Desativar som ao finalizar' : 'Ativar som ao finalizar'}
                        title={soundEnabled ? 'Som ativo' : 'Som silenciado'}
                      >
                        {soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                      </button>
                    </>
                  )}
                </div>
              </div>

              <select
                className="select"
                value={pomoSubject}
                onChange={(e) => {
                  const val = e.target.value as SubjectId | 'redacao' | 'geral';
                  if (pomodoro) pomodoro.onChangeSubject(val);
                  else setLocalPomoSubject(val);
                }}
                aria-label="Matéria do Pomodoro"
              >
                <option value="geral">Estudo Geral ({activeContest.name})</option>
                {pomoSubject !== 'geral' &&
                  pomoSubject !== 'redacao' &&
                  !contestConfig.subjects.some((s) => s.id === pomoSubject) && (
                    <option value={pomoSubject}>Matéria de outro concurso ({pomoSubject})</option>
                  )}
                <option value="redacao">Redação / Discursiva</option>
                {contestConfig.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <div className="pomo-hero-row">
                <div className={`pomo-orb-static${running ? ' pomo-orb-running' : ''}`} aria-hidden="true" />
                <div>
                  <div className="pomo-display tabular" role="timer" aria-label={`Tempo restante: ${mm} minutos e ${ss} segundos`} style={{ textAlign: 'left', padding: 0 }}>
                    {mm}:{ss}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }} role="status">
                    {running
                      ? pomoMode === 'break'
                        ? 'Respire e descanse — timer ativo no topo'
                        : 'Foco persistente ativo em todas as abas'
                      : 'Inicie o foco para acompanhar pelo topo'}
                  </div>
                </div>
              </div>

              <div className="btn-row" style={{ justifyContent: 'center', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn btn-primary pomo-action-btn"
                  onClick={() => (pomodoro ? pomodoro.onToggle() : setLocalRunning((r) => !r))}
                >
                  {running ? <Pause size={15} /> : <Play size={15} />}
                  {running ? 'Pausar' : 'Iniciar'}
                </button>
                <button
                  type="button"
                  className="btn pomo-action-btn"
                  onClick={() => {
                    if (pomodoro) {
                      pomodoro.onReset();
                    } else {
                      setLocalRunning(false);
                      setLocalSecondsLeft(localPomoPresetMin * 60);
                    }
                  }}
                  aria-label="Reiniciar timer"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    if (pomodoro) {
                      pomodoro.onSaveSessionNow();
                    } else {
                      const mins = Math.round((localPomoPresetMin * 60 - localSecondsLeft) / 60);
                      if (mins >= 1) onLogStudyMinutes(mins, localPomoSubject);
                      setLocalRunning(false);
                      setLocalSecondsLeft(localPomoPresetMin * 60);
                    }
                  }}
                >
                  Salvar Sessão
                </button>
              </div>
            </div>
            <details className="card dash-offline">
              <summary>
                <span className="section-h2">Estudar offline</span>
                <span className="dash-offline-hint">Baixar o acervo deste concurso para treinar sem internet</span>
              </summary>
              <OfflineButton contestId={contestConfig.id} contestName={contestConfig.name} />
            </details>
          </section>
        </div>
      )}

      {/* ================= ABA 2: EVOLUÇÃO & NOTAS ================= */}
      {subTab === 'evolucao' && (
        <div className="view-stack dashc-panel" key="evolucao" role="tabpanel" id="dash-panel-evolucao" aria-labelledby="dash-tab-evolucao">
          {/* Projeção de Nota + Barras de Evolução por Disciplina */}
          <section className="card u-stack-14">
            <div className="header-top-row">
              <div>
                <h2 className="section-h2">Mapa de Evolução &amp; Projeção de Nota</h2>
                <p className="page-sub">
                  Cada barra cresce em tempo real conforme seus acertos e cobertura do edital (pesos 1,0 e 1,2)
                </p>
              </div>
              <span
                className="pill"
                style={{
                  color: analytics.projectedCutoffPass ? 'var(--success)' : 'var(--warning)',
                }}
              >
                {analytics.totalAnswered === 0 ? 'Sem dados ainda' : analytics.projectedCutoffPass ? 'Acima do Corte' : 'Em Evolução'}
              </span>
            </div>

              <div style={{ display: 'grid', gap: 8, padding: 14, borderRadius: 12, background: 'var(--surface-2)' }}>
                <div className="u-note-82">
                  Domínio por disciplina (acertos + cobertura do edital): <strong>{analytics.overallProgressPct}% geral</strong>
                </div>
                {radarItems.map((it) => (
                  <div key={it.label} className="u-grid-4">
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                      <span>{it.label}</span>
                      <strong className="tabular">{it.pct}%</strong>
                    </div>
                    <div className="progress-track" style={{ height: 6 }} role="progressbar" aria-label={`Domínio em ${it.label}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={it.pct} aria-valuetext={`${it.pct}%`}>
                      <div className="progress-fill" style={{ width: `${it.pct}%`, background: themeInk(it.color) }} />
                    </div>
                  </div>
                ))}
              </div>

            {(() => {
              const geraisTotalQ = contestConfig.subjects
                .filter((s) => s.module === 'gerais')
                .reduce((a, s) => a + s.examQuestions, 0);
              const espTotalQ = contestConfig.subjects
                .filter((s) => s.module === 'especificos')
                .reduce((a, s) => a + s.examQuestions, 0);
              if (geraisTotalQ + espTotalQ === 0) {
                return (
                  <div className="mini-stat" style={{ gridColumn: '1 / -1' }}>
                    <span className="stat-label">Distribuição da prova</span>
                    <strong>O edital informa 20 questões gerais e 30 específicas, sem detalhar a quantidade por disciplina.</strong>
                  </div>
                );
              }
              const minGerais = Math.ceil((geraisTotalQ * contestConfig.minGeraisPct) / 100);
              const minEsp = Math.ceil((espTotalQ * contestConfig.minEspecificosPct) / 100);
              return (
                <div className="grid-4">
                  <div className="mini-stat">
                    <span className="stat-label">Nota Projetada</span>
                    <strong className="tabular">
                      {analytics.totalAnswered > 0 ? formatScorePt(analytics.projectedScore) : '—'} / {contestConfig.maxScore}
                    </strong>
                  </div>
                  <div className="mini-stat">
                    <span className="stat-label">Gerais (mín. {minGerais})</span>
                    <strong className="tabular">
                      {formatScorePt(analytics.projectedGeraisHits)} / {geraisTotalQ}
                    </strong>
                  </div>
                  <div className="mini-stat">
                    <span className="stat-label">Específicos (mín. {minEsp})</span>
                    <strong className="tabular">
                      {formatScorePt(analytics.projectedEspecificosHits)} / {espTotalQ}
                    </strong>
                  </div>
                  <div className="mini-stat">
                    <span className="stat-label">Tempo Médio / Questão</span>
                    <strong className="tabular">
                      {analytics.avgTimeSec > 0 ? `${analytics.avgTimeSec}s` : '—'}
                    </strong>
                  </div>
                </div>
              );
            })()}
          </section>

          {/* Gráfico 14 dias */}
          <section className="card u-stack-12">
            <div className="header-top-row">
              <h2 className="section-h2">
                <TrendingUp size={16} /> Evolução dos Últimos 14 Dias
              </h2>
              <div className="btn-row">
                <button
                  type="button"
                  aria-pressed={chartMetric === 'answered'}
                  className={`btn btn-sm ${chartMetric === 'answered' ? 'btn-primary' : ''}`}
                  onClick={() => setChartMetric('answered')}
                >
                  Questões
                </button>
                <button
                  type="button"
                  aria-pressed={chartMetric === 'minutes'}
                  className={`btn btn-sm ${chartMetric === 'minutes' ? 'btn-primary' : ''}`}
                  onClick={() => setChartMetric('minutes')}
                >
                  Minutos
                </button>
              </div>
            </div>

            <div className="chart-bars">
              {analytics.last14Days.map((day) => {
                const val = chartMetric === 'answered' ? day.answered : day.minutes;
                const hPct = Math.round((val / maxChartVal) * 100);
                const acc = day.answered > 0 ? Math.round((day.correct / day.answered) * 100) : 0;
                return (
                  <div
                    key={day.iso}
                    className="chart-col"
                    title={`${day.label}: ${day.answered}q (${acc}%) • ${day.minutes} min`}
                  >
                    <span className="chart-val tabular">{val > 0 ? val : ''}</span>
                    <div
                      className="chart-bar"
                      style={{
                        height: `${Math.max(4, hPct)}%`,
                        background:
                          val === 0
                            ? 'var(--surface-2)'
                            : chartMetric === 'minutes'
                              ? 'var(--accent-ink)'
                              : acc >= 70
                                ? 'var(--success)'
                                : 'var(--brand)',
                      }}
                    />
                    <span className="chart-lbl">{day.label.slice(0, 2)}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Heatmap 12 Semanas (Mapa de Constância estilo GitHub) */}
          <section className="card u-stack-12">
            <div className="header-top-row">
              <div>
                <h2 className="section-h2">
                  <Flame size={16} color="var(--accent-ink)" /> Mapa de Constância (Últimas 12 Semanas)
                </h2>
                <p className="page-sub">
                  Cada quadrado representa um dia de estudo (questões + tempo ativo + flashcards)
                </p>
              </div>
              <div className="heatmap-legend" aria-hidden="true">
                <span>Menos</span>
                <span className="heatmap-cell level-0" />
                <span className="heatmap-cell level-1" />
                <span className="heatmap-cell level-2" />
                <span className="heatmap-cell level-3" />
                <span className="heatmap-cell level-4" />
                <span>Mais</span>
              </div>
            </div>
            <div className="heatmap-scroll">
              <div className="heatmap-grid" role="img" aria-label={`Mapa de calor de constância dos últimos 84 dias: ${analytics.heatmap84Days.filter((c) => c.level > 0).length} dias ativos, sequência atual de ${analytics.streak} ${analytics.streak === 1 ? 'dia' : 'dias'}`}>
                {analytics.heatmap84Days.map((cell) => (
                  <div
                    key={cell.iso}
                    className={`heatmap-cell level-${cell.level}`}
                    title={`${cell.label}: ${cell.answered}q • ${cell.minutes} min • ${cell.flashcards} flashcards`}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Raio-X: Acerto por Dificuldade & Causas de Erro */}
          <section className="grid-2">
            <div className="card u-stack-12">
              <h2 className="section-h2">Desempenho por Dificuldade</h2>
              {analytics.accuracyByDifficulty.map((row) => (
                <div key={row.difficulty} className="u-grid-4">
                  <div className="u-between-84">
                    <strong>{row.label}</strong>
                    <span className="tabular" style={{ color: 'var(--muted)' }}>
                      {row.accuracy !== null ? `${row.accuracy}% (${row.correct}/${row.answered}q)` : 'Sem treino'}
                    </span>
                  </div>
                  <div className="progress-track u-h-8">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${row.accuracy ?? 0}%`,
                        background:
                          row.accuracy === null
                            ? 'var(--surface-2)'
                            : row.accuracy >= 70
                              ? 'var(--success)'
                              : row.accuracy >= 50
                                ? 'var(--warning)'
                                : 'var(--danger)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="card u-stack-12">
              <div className="header-top-row">
                <h2 className="section-h2">Principais Motivos de Erro</h2>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onNavigate('questoes')}
                >
                  Treinar
                </button>
              </div>
              {analytics.errorReasonStats.every((r) => r.count === 0) ? (
                <p className="page-sub">
                  Quando errar uma questão no modo Treino, toque no motivo do erro (Falta de Teoria, Pegadinha, Desatenção ou Lei/Fórmula) para mapear aqui.
                </p>
              ) : (
                analytics.errorReasonStats.map((r) => (
                  <div key={r.reason} className="u-grid-4">
                    <div className="u-between-84">
                      <span>{r.label}</span>
                      <strong className="tabular">{r.count} ({r.pct}%)</strong>
                    </div>
                    <div className="progress-track u-h-7">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${r.pct}%`,
                          background: r.reason === 'pegadinha' ? 'var(--accent-ink)' : r.reason === 'teoria' ? 'var(--danger)' : 'var(--brand)',
                        }}
                      />
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Evolução nos Simulados */}
          {analytics.simuladoTrend.length > 0 && (
            <section className="card u-stack-12">
              <div className="header-top-row">
                <h2 className="section-h2">
                  <Award size={16} color="var(--brand)" /> Evolução nos Simulados (Últimos {analytics.simuladoTrend.length})
                </h2>
                <span className="tag">Verde = Acima do Corte</span>
              </div>
              <div className="chart-bars">
                {analytics.simuladoTrend.map((sim) => (
                  <div
                    key={sim.id}
                    className="chart-col"
                    title={`${sim.label} (${sim.dateLabel}): ${sim.scoreText} (${sim.pct}%)`}
                  >
                    <span className="chart-val tabular">{sim.pct}%</span>
                    <div
                      className="chart-bar"
                      style={{
                        height: `${Math.max(8, sim.pct)}%`,
                        background: sim.passed === null ? 'var(--muted)' : sim.passed ? 'var(--success)' : 'var(--warning)',
                      }}
                    />
                    <span className="chart-lbl">{sim.label}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Desempenho por Disciplina */}
          <section className="card u-stack-12">
            <div className="header-top-row">
              <h2 className="section-h2">Raio-X por Disciplina</h2>
              <div className="btn-row">
                {(['all', 'gerais', 'especificos'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={moduleFilter === m}
                    className={`btn btn-sm ${moduleFilter === m ? 'btn-primary' : ''}`}
                    onClick={() => setModuleFilter(m)}
                  >
                    {m === 'all' ? `Todas (${contestConfig.subjects.length})` : m === 'gerais' ? 'Gerais' : 'Específicos'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-2">
              {analytics.bySubject.filter((s) => moduleFilter === 'all' || s.module === moduleFilter).length === 0 && (
                <p className="page-sub">
                  Nenhuma disciplina {moduleFilter === 'gerais' ? 'geral' : 'específica'} neste concurso ainda.
                </p>
              )}
              {analytics.bySubject
                .filter((s) => moduleFilter === 'all' || s.module === moduleFilter)
                .map((s) => (
                  <div key={s.subjectId} className="subject-row-card">
                    <div className="header-top-row">
                      <strong className="u-fs-90">{s.shortName}</strong>
                      <span className="tag tabular">
                        {s.accuracy !== null ? `${s.accuracy}%` : 'Novo'} • {formatScorePt(s.projectedPoints)}/
                        {formatScorePt(s.maxPoints, Number.isInteger(s.maxPoints) ? 0 : 1)} pts
                      </span>
                    </div>
                    <div className="progress-track">
                      <div
                        className="progress-fill"
                        style={{
                          width: `${s.accuracy ?? 0}%`,
                          background:
                            s.accuracy === null
                              ? 'var(--muted)'
                              : s.accuracy >= 70
                                ? 'var(--success)'
                                : s.accuracy >= 50
                                  ? 'var(--warning)'
                                  : 'var(--danger)',
                        }}
                      />
                    </div>
                    <div className="header-top-row u-note-78">
                      <span>
                        {s.correct}/{s.answered}q • Edital {s.topicsSeen}/{s.topicsTotal}
                        {s.avgTimeSec > 0 ? ` • ${s.avgTimeSec}s/q` : ''}
                      </span>
                      <button
                        type="button"
                        className="btn btn-sm"
                        aria-label={`Treinar questões de ${s.shortName}`}
                        onClick={() => onNavigate('questoes', s.subjectId)}
                      >
                        Treinar
                      </button>
                    </div>
                    {s.weakestTopic && s.weakestTopic.accuracy < 70 && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--warning)' }}>
                        Ponto fraco: {s.weakestTopic.title} ({s.weakestTopic.accuracy}%)
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </section>
        </div>
      )}

      {/* ================= ABA 3: PROGRESSÃO (XP/PATENTES) ================= */}
      {subTab === 'progressao' && (
        <div className="dashc-panel" key="progressao" role="tabpanel" id="dash-panel-progressao" aria-labelledby="dash-tab-progressao">
        <Suspense fallback={<div className="card" role="status" aria-busy="true" style={{ padding: 28, textAlign: 'center', color: 'var(--muted)' }}>Carregando progressão…</div>}>
          <ProgressaoView state={state} />
        </Suspense>
        </div>
      )}

      {/* ================= ABA 4: PLANO SEMANAL & KANBAN ================= */}
      {subTab === 'plano' && (
        <div className="view-stack dashc-panel" key="plano" role="tabpanel" id="dash-panel-plano" aria-labelledby="dash-tab-plano">
          <Suspense fallback={<div className="card" role="status" aria-busy="true" style={{ padding: 28, textAlign: 'center', color: 'var(--muted)' }}>Carregando quadro…</div>}>
            <KanbanBoardSection
              state={state}
              contestId={activeContest.id}
              contestConfig={contestConfig}
              onUpsertKanbanTask={onUpsertKanbanTask}
              onMoveKanbanTask={onMoveKanbanTask}
              onDeleteKanbanTask={onDeleteKanbanTask}
              onGenerateWeaknessKanbanTasks={onGenerateWeaknessKanbanTasks}
            />
          </Suspense>

          <section className="card u-stack-12">
            <div className="header-top-row">
              <div>
                <h2 className="section-h2">Plano Semanal Automático (Baseado nos seus Pontos Fracos)</h2>
                <p className="page-sub">Recalculado automaticamente conforme sua taxa de acertos evolui</p>
              </div>
              <button type="button" className="btn btn-sm" onClick={handleExportCSV}>
                <Download size={14} /> Exportar CSV
              </button>
            </div>

            <div className="grid-2">
              {ibgeWeekPlan.length === 0 && analytics.weeklyPlan.length === 0 && (
                <p className="page-sub">Sem disciplinas neste concurso ainda — o plano aparece quando o edital tiver matérias.</p>
              )}
              {ibgeWeekPlan.length > 0 ? ibgeWeekPlan.map((day) => (
                <div key={day.day} className="subject-row-card">
                  <div className="header-top-row">
                    <strong>{day.day}</strong>
                    <span className="tag">{day.subject.shortName}</span>
                  </div>
                  {day.topic && <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{day.topic.title}</div>}
                  <div className="u-note-82">{day.action}</div>
                  {day.topic && (
                    <button
                      type="button"
                      className="btn btn-sm"
                      style={{ marginTop: 8, minHeight: 44 }}
                      onClick={() =>
                        onNavigate('revisar', day.subject.id, day.topic?.id, { editalTopic: true })
                      }
                      aria-label={`Abrir no edital o tópico ${day.topic.code}: ${day.topic.title}`}
                    >
                      Abrir no edital <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  )}
                </div>
              )) : analytics.weeklyPlan.map((day) => (
                <div key={day.dayLabel} className="subject-row-card">
                  <div className="header-top-row">
                    <strong>{day.dayLabel}</strong>
                    <span className="tag">
                      {day.secondarySubject.subjectId === day.primarySubject.subjectId
                        ? day.primarySubject.shortName
                        : `${day.primarySubject.shortName} + ${day.secondarySubject.shortName}`}
                    </span>
                  </div>
                  <div className="u-note-82">{day.focusAction}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="card u-stack-10">
            <h2 className="section-h2">
              Simulados Realizados ({state.simulados.filter((sim) => sim.contestId === contestConfig.id).length})
            </h2>
            {state.simulados.filter((sim) => sim.contestId === contestConfig.id).length === 0 ? (
              <p className="page-sub">
                Nenhum simulado concluído ainda. Faça o primeiro em Questões → Simulados Oficiais e o diagnóstico (nota, tempo e acerto por matéria) aparece aqui.
              </p>
            ) : (
              <div className="u-grid-8">
                {[...state.simulados].filter((sim) => sim.contestId === contestConfig.id).sort((a, b) => b.createdAt - a.createdAt).slice(0, 8).map((sim) => (
                  <div key={sim.id} className="subject-row-card">
                    <div className="header-top-row">
                      <strong>{sim.title}</strong>
                      <span
                        className="tag"
                        style={{
                          color: (() => {
                            const passed = effectivePassedCutoffForRecord(sim, state.contests);
                            return passed === null ? 'inherit' : passed ? 'var(--success)' : 'var(--danger)';
                          })(),
                        }}
                      >
                        {formatScorePt(sim.score)}/{formatScorePt(sim.maxScore)} pts
                      </span>
                    </div>
                    <div className="u-note-78">
                      {new Date(sim.createdAt).toLocaleDateString('pt-BR')} • Gerais {sim.geraisCorrect}/
                      {sim.geraisTotal} • Específicos {sim.especificosCorrect}/{sim.especificosTotal}
                    </div>
                  </div>
                ))}
                {state.simulados.filter((sim) => sim.contestId === contestConfig.id).length > 8 && (
                  <p className="u-note-78">
                    Mostrando os 8 mais recentes de {state.simulados.filter((sim) => sim.contestId === contestConfig.id).length}.
                  </p>
                )}
              </div>
            )}
          </section>

          <section className="card u-stack-10">
            <h2 className="section-h2">Atividades Recentes Capturadas ({state.eventLog.length})</h2>
            {state.eventLog.length === 0 ? (
              <p className="page-sub">
                Suas respostas, sessões, leituras e revisões aparecerão aqui automaticamente com carimbo de data e dispositivo.
              </p>
            ) : (
              <div style={{ display: 'grid', gap: 6 }}>
                {[...state.eventLog].sort((a, b) => b.timestamp - a.timestamp).slice(0, 12).map((ev) => (
                  <div key={ev.id} className="event-row">
                    <span className="tag">{ev.type}</span>
                    <span style={{ flex: 1, fontSize: '0.84rem' }}>{ev.label}</span>
                    <span style={{ fontSize: '0.74rem', color: 'var(--muted)' }} className="tabular">
                      {new Date(ev.timestamp).toLocaleDateString('pt-BR', {
                        day: '2-digit',
                        month: '2-digit',
                      })}{' '}
                      {new Date(ev.timestamp).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                ))}
                {state.eventLog.length > 12 && (
                  <p className="u-note-78">Mostrando as 12 mais recentes de {state.eventLog.length}.</p>
                )}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
