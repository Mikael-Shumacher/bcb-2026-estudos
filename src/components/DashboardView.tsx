import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  Calendar,
  Clock,
  Download,
  ExternalLink,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Target,
  TrendingUp,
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
import { KanbanBoardSection } from './KanbanBoardSection';

const ThreeHeroScene = lazy(() =>
  import('./ThreeHeroScene').then((m) => ({ default: m.ThreeHeroScene }))
);
const ThreeProgressGlobe = lazy(() =>
  import('./ThreeProgressGlobe').then((m) => ({ default: m.ThreeProgressGlobe }))
);
const ThreeFocusOrb = lazy(() =>
  import('./ThreeFocusOrb').then((m) => ({ default: m.ThreeFocusOrb }))
);

const CALENDAR_DAY_MS = 24 * 60 * 60 * 1000;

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
  onNavigate: (section: MainSection, subjectFilter?: SubjectId) => void;
  onLogStudyMinutes: (minutes: number, subjectId: SubjectId | 'redacao' | 'geral') => void;
  onUpdateGoals: (questions: number, minutes: number) => void;
  onUpsertKanbanTask?: (task: KanbanTaskItem) => void;
  onMoveKanbanTask?: (taskId: string, stage: KanbanTaskStage) => void;
  onDeleteKanbanTask?: (taskId: string) => void;
  onGenerateWeaknessKanbanTasks?: () => void;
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
  const [subTab, setSubTab] = useState<DashboardSubTab>('hoje');
  const [calendarSnap, setCalendarSnap] = useState<OnlineCalendarSnapshot | null>(null);
  const [cycleIdx, setCycleIdx] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('concursos_cycle_idx_v1') || '0') || 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    let mounted = true;
    syncOnlineCalendar().then((snap) => {
      if (mounted) setCalendarSnap(snap);
    });
    return () => {
      mounted = false;
    };
  }, []);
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

  const analytics = useMemo(() => computeStudyAnalytics(state, contestConfig), [state, contestConfig]);
  const ibgeWeekPlan = useMemo(() => {
    if (contestConfig.id !== 'ibge-apm-2026') return [];
    const schedule = [
      ['Segunda', 'portugues'], ['Terça', 'rlm'], ['Quarta', 'ibge_tecnicos'],
      ['Quinta', 'portugues'], ['Sexta', 'rlm'], ['Sábado', 'ibge_tecnicos'],
    ] as const;
    const answers = Object.values(state.answers);
    const used = new Set<string>();
    return schedule.map(([day, subjectId]) => {
      const subject = contestConfig.subjects.find((item) => item.id === subjectId) ?? contestConfig.subjects[0];
      const ranked = subject.topics.map((topic) => {
        const records = answers.filter((answer) => answer.topicId === topic.id);
        const correct = records.filter((answer) => answer.isCorrect).length;
        const progress = state.topicProgress[topic.id];
        const due = Boolean(progress?.nextReviewAt && progress.nextReviewAt <= Date.now());
        const accuracy = records.length ? Math.round((correct / records.length) * 100) : null;
        const score = (due ? 10000 : 0) + (records.length === 0 ? 5000 : 0) + (!progress?.theoryDone ? 1500 : 0) + (accuracy === null ? 0 : (100 - accuracy) * 20) - records.length;
        return { topic, records: records.length, accuracy, due, score };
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
  }, [contestConfig, state.answers, state.topicProgress]);

  const activeDaysToExam = useMemo(() => {
    const target = calendarDayUtc(activeContest.examDate);
    if (target === null) return analytics.daysToExam;
    return Math.max(0, Math.round((target - todayCalendarDayUtc()) / CALENDAR_DAY_MS));
  }, [activeContest.examDate, analytics.daysToExam]);
  const examCalendarDay = calendarDayUtc(activeContest.examDate);
  const isPastExamDate = examCalendarDay !== null && examCalendarDay < todayCalendarDayUtc();

  const subjectMasteryVec = useMemo(
    () =>
      analytics.bySubject.map((s) => {
        const acc = s.accuracy !== null ? s.accuracy / 100 : 0;
        const cov = s.topicsTotal > 0 ? s.topicsSeen / s.topicsTotal : 0;
        return Math.max(0.15, Math.min(1, acc * 0.65 + cov * 0.35));
      }),
    [analytics.bySubject]
  );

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
    const csv = exportAnalyticsCSV(state);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `concursos-relatorio-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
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

  const enable3D = state.settings?.enable3DEffects ?? true;
  // Raw contest/subject hex colors can be unreadable on dark surfaces; mixing
  // toward the theme text color keeps the hue while adapting to light/dark themes.
  const themeInk = (rawColor: string) => `color-mix(in srgb, ${rawColor} 62%, var(--text))`;
  const contestTheme = useMemo(() => getContestTheme(activeContest), [activeContest]);

  const customDone = activeContest.customTopics.filter((t) => t.done).length;
  const customTotal = activeContest.customTopics.length;

  return (
    <div className="view-stack">
      {/* Cabeçalho compacto Multi-Concurso + Troca Rápida de Identidade Visual */}
      <div className="card compact-header dashboard-header">
        <div className="header-top-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
            <ContestEmblem themeKey={contestTheme.themeKey} size={48} label={activeContest.name} />
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <h1 className="page-h1">{activeContest.name}</h1>
                <span className="contest-theme-pill">{contestTheme.themeName}</span>
              </div>
              <p className="page-sub">
                {activeContest.orgao} • Banca {activeContest.banca} • Data da prova{' '}
                {activeContest.examDate.split('-').reverse().join('/')}
              </p>
            </div>
          </div>
          <div className="btn-row">
            {isPastExamDate ? (
              <span className="pill" title="Data histórica do edital anexado">Edital com prova já aplicada</span>
            ) : (
              <span className="pill countdown-pill tabular">
                <Calendar size={14} /> Faltam {activeDaysToExam} dias
              </span>
            )}
          </div>
        </div>

        <div className="tablist-row tabs-3" role="tablist" aria-label="Visões do painel">
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subTab === 'hoje'}
            onClick={() => setSubTab('hoje')}
          >
            Resumo de Hoje
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subTab === 'evolucao'}
            onClick={() => setSubTab('evolucao')}
          >
            Evolução {enable3D ? '& 3D' : '& Notas'}
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subTab === 'plano'}
            onClick={() => setSubTab('plano')}
          >
            Plano &amp; Kanban
          </button>
        </div>
      </div>

      {/* ================= ABA 1: RESUMO DE HOJE ================= */}
      {subTab === 'hoje' && (
        <div className="view-stack">
          {/* Próximo Passo Inteligente + Constelação 3D Dinâmica (Three.js) */}
          <section className="card hero-card">
            {enable3D && (
              <Suspense fallback={null}>
                <ThreeHeroScene subjectMastery={subjectMasteryVec} themeScene={contestTheme.threeScene} />
              </Suspense>
            )}
            <div className="hero-content">
              <span className="tag hero-tag">{contestTheme.heroEyebrow}</span>
              <h2 className="hero-title">{analytics.nextRecommendedAction.title}</h2>
              <p className="muted-on-hero" style={{ margin: 0, fontSize: '0.9rem', maxWidth: 560 }}>
                {analytics.nextRecommendedAction.subtitle}
              </p>
              <div className="btn-row" style={{ marginTop: 14 }}>
                <button
                  type="button"
                  className="btn hero-cta"
                  onClick={() =>
                    onNavigate(
                      analytics.nextRecommendedAction.targetSection,
                      analytics.nextRecommendedAction.subjectId
                    )
                  }
                >
                  Começar Agora <ArrowRight size={16} />
                </button>
                <button type="button" className="btn hero-ghost" onClick={() => onNavigate('estudar')}>
                  Apostilas &amp; {enable3D ? 'Lab 3D' : 'Vade Mecum'}
                </button>
              </div>
            </div>
          </section>

          {/* Calendário Online + Foco Principal nas 3 Provas */}
          {(() => {
            const todayISO = calendarSnap?.todayISO ?? new Date().toISOString().slice(0, 10);
            const nextHoliday = (calendarSnap?.holidays ?? []).find((h) => h.date >= todayISO);
            const others = [...state.contests]
              .filter((c) => c.id !== activeContest.id)
              .filter((c) => diffDaysISO(todayISO, c.examDate) >= 0)
              .sort((a, b) => Math.max(0, diffDaysISO(todayISO, a.examDate)) - Math.max(0, diffDaysISO(todayISO, b.examDate)));
            const priorityContests: ContestProfile[] = [activeContest, ...others].slice(0, 3);

            return (
              <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className="header-top-row dashboard-calendar-header">
                  <div>
                    <h2 className="section-h2" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Calendar size={18} color="var(--brand)" /> Calendário Online &amp; Foco nas 3 Provas Principais
                    </h2>
                    <p className="page-sub" style={{ textTransform: 'capitalize' }}>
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

                <div className="grid-3 dashboard-calendar-grid" style={{ gap: 10 }}>
                  {priorityContests.map((c) => {
                    const rawDaysLeft = diffDaysISO(todayISO, c.examDate);
                    const isPast = rawDaysLeft < 0;
                    const daysLeft = Math.max(0, rawDaysLeft);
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
                          <strong style={{ fontSize: '0.88rem' }}>{c.name}</strong>
                          <span className="tag" style={{ color: themeInk(c.color) }}>
                            {isPast ? 'Histórico' : `${daysLeft}d`}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                          Prova: <strong>{formatDateBR(c.examDate)}</strong>{isPast ? ' • edital histórico' : ` • Banca ${c.banca}`}
                        </div>
                        <div className="btn-row" style={{ marginTop: 4, flexWrap: 'wrap' }}>
                          {!isPast && <a
                            href={gcalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-sm"
                            title="Adicionar data da prova ao Google Agenda"
                          >
                            <ExternalLink size={12} /> Google Agenda
                          </a>}
                          {!isPast && <button
                            type="button"
                            className="btn btn-sm"
                            onClick={() =>
                              downloadExamICS({
                                title: `Prova: ${c.name}`,
                                dateISO: c.examDate,
                                details: `${c.cargo} • Banca ${c.banca}`,
                              })
                            }
                            title="Baixar lembrete de calendário (.ics)"
                          >
                            .ics
                          </button>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })()}

          {/* Resumo de Concurso Personalizado (quando usuário ativa um futuro concurso) */}
          {!activeContest.isBuiltin && (
            <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="header-top-row">
                <div>
                  <h2 className="section-h2">Edital Personalizado: {activeContest.name}</h2>
                  <p className="page-sub">
                    {contestConfig.subjects.length} disciplinas • {contestConfig.totalQuestions} questões na prova ({contestConfig.maxScore} pts) • Banca {contestConfig.banca}
                    {customTotal > 0 ? ` • ${customDone}/${customTotal} metas pessoais` : ''}
                  </p>
                </div>
                <button type="button" className="btn btn-primary btn-sm" onClick={onOpenContests}>
                  Gerenciar Editais
                </button>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${customTotal > 0 ? Math.round((customDone / customTotal) * 100) : analytics.editalCoveragePct}%`,
                    background: 'var(--contest-ink, var(--brand))',
                  }}
                />
              </div>
            </section>
          )}

          {/* 3 KPIs Essenciais */}
          <section className="grid-3">
            <div className="card kpi-card">
              <div className="stat-label">
                <Target size={14} /> Prontidão / Pontos Ponderados Projetados
              </div>
              <div className="stat-value tabular">
                {analytics.projectedScore.toFixed(1)} <span className="stat-unit">/ {contestConfig.maxScore} pts</span>
              </div>
              <div className="kpi-sub">
                Acerto geral: <strong>{analytics.accuracy}%</strong> ({analytics.totalAnswered}q)
              </div>
              {contestConfig.id === 'iprev-ma-2026' && (
                <div className="kpi-sub">
                  Edital: 50 questões (20 gerais + 30 específicas); nota oficial de 0 a 10, mínimo 6,0.
                </div>
              )}
            </div>

            <div className="card kpi-card">
              <div className="stat-label">
                <Flame size={14} /> Constância &amp; Hoje
              </div>
              <div className="stat-value tabular">
                {analytics.streak}{' '}
                <span className="stat-unit">{analytics.streak === 1 ? 'dia' : 'dias'}</span>
              </div>
              <div className="kpi-sub">
                Hoje: <strong>{analytics.todayQuestions}/{state.dailyGoalQuestions}q</strong> •{' '}
                <strong>{analytics.todayMinutes} min</strong>
              </div>
            </div>

            <div className="card kpi-card">
              <div className="stat-label">
                <Activity size={14} /> Conteúdo Visto &amp; Revisões
              </div>
              <div className="stat-value tabular">{analytics.overallProgressPct}%</div>
              <div className="kpi-sub">
                Edital: {analytics.editalSeenTopics}/{analytics.editalTotalTopics} • Pendentes hoje:{' '}
                <strong>{analytics.dueReviewsCount}</strong>
              </div>
            </div>
          </section>

          {/* Patente/XP (QConcursos) + Ciclo de Estudos Automático (Estudaqui/Estudei) */}
          {(() => {
            const answersArr = Object.values(state.answers || {});
            const correctCount = answersArr.filter((a) => a.isCorrect).length;
            const wrongCount = answersArr.length - correctCount;
            const vadeCount = state.readVadeArticles?.length ?? 0;
            const xp = correctCount * 15 + wrongCount * 4 + vadeCount * 10 + state.simulados.length * 50;
            const ranks = [
              { name: 'Recruta', min: 0 },
              { name: 'Técnico Júnior', min: 250 },
              { name: 'Analista Pleno', min: 800 },
              { name: 'Auditor Fiscal', min: 2000 },
              { name: 'Aprovado(a) Elite', min: 4500 },
            ];
            let rankIdx = 0;
            for (let i = 0; i < ranks.length; i++) {
              if (xp >= ranks[i].min) rankIdx = i;
            }
            const curRank = ranks[rankIdx];
            const nextRank = ranks[rankIdx + 1];
            const rankPct = nextRank
              ? Math.min(100, Math.round(((xp - curRank.min) / (nextRank.min - curRank.min)) * 100))
              : 100;

            const cycleList = [...analytics.bySubject]
              .sort((a, b) => {
                const pa = (a.weight * a.examQuestions) * (1 + (100 - (a.accuracy ?? 40)) / 100);
                const pb = (b.weight * b.examQuestions) * (1 + (100 - (b.accuracy ?? 40)) / 100);
                return pb - pa;
              })
              .map((s) => ({
                subjectId: s.subjectId,
                name: s.shortName,
                color: s.color,
                accuracy: s.accuracy,
                minutes: s.weight >= 2 || s.examQuestions >= 15 ? 45 : 30,
              }));
            const currentBlock = cycleList[cycleIdx % Math.max(1, cycleList.length)];

            const advanceCycle = (logMinutes: boolean) => {
              if (logMinutes && currentBlock) {
                onLogStudyMinutes(currentBlock.minutes, currentBlock.subjectId);
              }
              const next = (cycleIdx + 1) % Math.max(1, cycleList.length);
              setCycleIdx(next);
              try {
                localStorage.setItem('concursos_cycle_idx_v1', String(next));
              } catch {
                // ignore
              }
            };

            return (
              <section className="grid-2" style={{ gap: 12 }}>
                <div className="card" style={{ display: 'grid', gap: 8 }}>
                  <div className="header-top-row">
                    <strong style={{ fontSize: '0.94rem' }}>Patente de Estudo: {curRank.name}</strong>
                    <span className="tag" style={{ color: 'var(--brand)' }}>{xp.toLocaleString('pt-BR')} XP</span>
                  </div>
                  <div className="progress-track" style={{ height: 8 }}>
                    <div className="progress-fill" style={{ width: `${rankPct}%`, background: 'var(--brand)' }} />
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                    {nextRank
                      ? `Faltam ${(nextRank.min - xp).toLocaleString('pt-BR')} XP para ${nextRank.name} (+15 XP/acerto, +10 XP/artigo Vade Mecum).`
                      : 'Patente máxima alcançada! Continue mantendo sua constância.'}
                  </div>
                </div>

                {currentBlock && (
                  <div className="card" style={{ display: 'grid', gap: 8, borderLeft: `4px solid ${themeInk(currentBlock.color)}` }}>
                    <div className="header-top-row">
                      <strong style={{ fontSize: '0.94rem' }}>
                        Ciclo Automático: {currentBlock.name} ({currentBlock.minutes} min)
                      </strong>
                      <span className="tag">
                        Bloco {(cycleIdx % cycleList.length) + 1}/{cycleList.length}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                      Priorizado pelo peso no edital e sua taxa de acerto ({currentBlock.accuracy !== null ? `${currentBlock.accuracy}%` : 'sem treino ainda'}).
                    </div>
                    <div className="btn-row" style={{ flexWrap: 'wrap' }}>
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
              </section>
            );
          })()}

          {/* Metas do Dia + Pomodoro com Orbe 3D Respiratório */}
          <section className="grid-2">
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <h2 className="section-h2">Metas de Hoje (Captura Automática)</h2>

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
                      background: todayMinProgress >= 100 ? 'var(--success)' : 'var(--accent)',
                    }}
                  />
                </div>
              </div>

              <details className="clean-details">
                <summary>Ajustar metas diárias</summary>
                <div className="grid-2" style={{ marginTop: 10 }}>
                  <label className="field-label">
                    Questões / dia
                    <input
                      type="number"
                      min={5}
                      max={300}
                      className="input"
                      value={state.dailyGoalQuestions}
                      onChange={(e) =>
                        onUpdateGoals(Math.max(5, Number(e.target.value) || 25), state.dailyGoalMinutes)
                      }
                    />
                  </label>
                  <label className="field-label">
                    Minutos / dia
                    <input
                      type="number"
                      min={15}
                      max={720}
                      className="input"
                      value={state.dailyGoalMinutes}
                      onChange={(e) =>
                        onUpdateGoals(state.dailyGoalQuestions, Math.max(15, Number(e.target.value) || 90))
                      }
                    />
                  </label>
                </div>
              </details>
            </div>

            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="header-top-row">
                <h2 className="section-h2">
                  <Clock size={16} /> Pomodoro Global {pomoMode === 'break' ? '(Pausa)' : enable3D ? '3D' : '2D'}
                </h2>
                <div className="btn-row">
                  {[25, 50].map((m) => (
                    <button
                      key={m}
                      type="button"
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
                <option value="redacao">Redação / Discursiva</option>
                {contestConfig.subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>

              <div className="pomo-hero-row">
                {enable3D ? (
                  <Suspense fallback={<div className="three-focus-orb pomo-orb-static" aria-hidden="true" />}>
                    <ThreeFocusOrb active={running} />
                  </Suspense>
                ) : (
                  <div className="three-focus-orb pomo-orb-static" aria-hidden="true" />
                )}
                <div>
                  <div className="pomo-display tabular" style={{ textAlign: 'left', padding: 0 }}>
                    {mm}:{ss}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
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
                      const mins = Math.max(1, Math.round((localPomoPresetMin * 60 - localSecondsLeft) / 60));
                      onLogStudyMinutes(mins, localPomoSubject);
                      setLocalRunning(false);
                      setLocalSecondsLeft(localPomoPresetMin * 60);
                    }
                  }}
                >
                  Salvar Sessão
                </button>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================= ABA 2: EVOLUÇÃO & RADAR 3D ================= */}
      {subTab === 'evolucao' && (
        <div className="view-stack">
          {/* Projeção de Nota + Radar 3D Interativo */}
          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="header-top-row">
              <div>
                <h2 className="section-h2">Mapa 3D de Evolução &amp; Projeção de Nota</h2>
                <p className="page-sub">
                  Cada torre 3D cresce em tempo real conforme seus acertos e cobertura do edital (pesos 1,0 e 1,2)
                </p>
              </div>
              <span
                className="pill"
                style={{
                  color: analytics.projectedCutoffPass ? 'var(--success)' : 'var(--warning)',
                }}
              >
                {analytics.projectedCutoffPass ? 'Acima do Corte' : 'Em Evolução'}
              </span>
            </div>

            {enable3D ? (
              <Suspense
                fallback={
                  <div style={{ padding: 24, textAlign: 'center', color: 'var(--muted)' }}>
                    Carregando Radar 3D...
                  </div>
                }
              >
                <ThreeProgressGlobe items={radarItems} overallPct={analytics.overallProgressPct} />
              </Suspense>
            ) : (
              <div style={{ display: 'grid', gap: 8, padding: 14, borderRadius: 12, background: 'var(--surface-2)' }}>
                <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                  Modo econômico 2D ativo (gráficos WebGL 3D pausados nas Configurações): <strong>{analytics.overallProgressPct}% geral</strong>
                </div>
                {radarItems.map((it) => (
                  <div key={it.label} style={{ display: 'grid', gap: 4 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                      <span>{it.label}</span>
                      <strong className="tabular">{it.pct}%</strong>
                    </div>
                    <div className="progress-track" style={{ height: 6 }}>
                      <div className="progress-fill" style={{ width: `${it.pct}%`, background: themeInk(it.color) }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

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
                      {analytics.projectedScore.toFixed(1)} / {contestConfig.maxScore}
                    </strong>
                  </div>
                  <div className="mini-stat">
                    <span className="stat-label">Gerais (mín. {minGerais})</span>
                    <strong className="tabular">
                      {analytics.projectedGeraisHits} / {geraisTotalQ}
                    </strong>
                  </div>
                  <div className="mini-stat">
                    <span className="stat-label">Específicos (mín. {minEsp})</span>
                    <strong className="tabular">
                      {analytics.projectedEspecificosHits} / {espTotalQ}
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
          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="header-top-row">
              <h2 className="section-h2">
                <TrendingUp size={16} /> Evolução dos Últimos 14 Dias
              </h2>
              <div className="btn-row">
                <button
                  type="button"
                  className={`btn btn-sm ${chartMetric === 'answered' ? 'btn-primary' : ''}`}
                  onClick={() => setChartMetric('answered')}
                >
                  Questões
                </button>
                <button
                  type="button"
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
                              ? 'var(--accent)'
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
          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="header-top-row">
              <div>
                <h2 className="section-h2">
                  <Flame size={16} color="var(--accent)" /> Mapa de Constância (Últimas 12 Semanas)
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
              <div className="heatmap-grid" role="img" aria-label="Mapa de calor de constância dos últimos 84 dias">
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
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <h2 className="section-h2">Desempenho por Dificuldade</h2>
              {analytics.accuracyByDifficulty.map((row) => (
                <div key={row.difficulty} style={{ display: 'grid', gap: 4 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
                    <strong>{row.label}</strong>
                    <span className="tabular" style={{ color: 'var(--muted)' }}>
                      {row.accuracy !== null ? `${row.accuracy}% (${row.correct}/${row.answered}q)` : 'Sem treino'}
                    </span>
                  </div>
                  <div className="progress-track" style={{ height: 8 }}>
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

            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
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
                  <div key={r.reason} style={{ display: 'grid', gap: 4 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem' }}>
                      <span>{r.label}</span>
                      <strong className="tabular">{r.count} ({r.pct}%)</strong>
                    </div>
                    <div className="progress-track" style={{ height: 7 }}>
                      <div
                        className="progress-fill"
                        style={{
                          width: `${r.pct}%`,
                          background: r.reason === 'pegadinha' ? 'var(--accent)' : r.reason === 'teoria' ? 'var(--danger)' : 'var(--brand)',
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
            <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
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
                        background: sim.passed ? 'var(--success)' : 'var(--warning)',
                      }}
                    />
                    <span className="chart-lbl">{sim.label}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Desempenho por Disciplina */}
          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div className="header-top-row">
              <h2 className="section-h2">Raio-X por Disciplina</h2>
              <div className="btn-row">
                {(['all', 'gerais', 'especificos'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    className={`btn btn-sm ${moduleFilter === m ? 'btn-primary' : ''}`}
                    onClick={() => setModuleFilter(m)}
                  >
                    {m === 'all' ? `Todas (${contestConfig.subjects.length})` : m === 'gerais' ? 'Gerais' : 'Específicos'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid-2">
              {analytics.bySubject
                .filter((s) => moduleFilter === 'all' || s.module === moduleFilter)
                .map((s) => (
                  <div key={s.subjectId} className="subject-row-card">
                    <div className="header-top-row">
                      <strong style={{ fontSize: '0.9rem' }}>{s.shortName}</strong>
                      <span className="tag tabular">
                        {s.accuracy !== null ? `${s.accuracy}%` : 'Novo'} • {s.projectedPoints.toFixed(1)}/
                        {s.maxPoints} pts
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
                    <div className="header-top-row" style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                      <span>
                        {s.correct}/{s.answered}q • Edital {s.topicsSeen}/{s.topicsTotal}
                        {s.avgTimeSec > 0 ? ` • ${s.avgTimeSec}s/q` : ''}
                      </span>
                      <button
                        type="button"
                        className="btn btn-sm"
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

      {/* ================= ABA 3: PLANO SEMANAL & KANBAN ================= */}
      {subTab === 'plano' && (
        <div className="view-stack">
          <KanbanBoardSection
            state={state}
            contestId={activeContest.id}
            contestConfig={contestConfig}
            onUpsertKanbanTask={onUpsertKanbanTask}
            onMoveKanbanTask={onMoveKanbanTask}
            onDeleteKanbanTask={onDeleteKanbanTask}
            onGenerateWeaknessKanbanTasks={onGenerateWeaknessKanbanTasks}
          />

          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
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
              {ibgeWeekPlan.length > 0 ? ibgeWeekPlan.map((day) => (
                <div key={day.day} className="subject-row-card">
                  <div className="header-top-row">
                    <strong>{day.day}</strong>
                    <span className="tag">{day.subject.shortName}</span>
                  </div>
                  {day.topic && <div style={{ fontSize: '0.86rem', fontWeight: 700 }}>{day.topic.title}</div>}
                  <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{day.action}</div>
                </div>
              )) : analytics.weeklyPlan.map((day) => (
                <div key={day.dayLabel} className="subject-row-card">
                  <div className="header-top-row">
                    <strong>{day.dayLabel}</strong>
                    <span className="tag">
                      {day.primarySubject.shortName} + {day.secondarySubject.shortName}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{day.focusAction}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 className="section-h2">Simulados Realizados ({state.simulados.length})</h2>
            {state.simulados.length === 0 ? (
              <p className="page-sub">
                Nenhum simulado concluído ainda. Acesse Questões → Simulados Oficiais para seu diagnóstico inicial.
              </p>
            ) : (
              <div style={{ display: 'grid', gap: 8 }}>
                {state.simulados.slice(0, 8).map((sim) => (
                  <div key={sim.id} className="subject-row-card">
                    <div className="header-top-row">
                      <strong>{sim.title}</strong>
                      <span
                        className="tag"
                        style={{ color: sim.passedCutoff ? 'var(--success)' : 'var(--danger)' }}
                      >
                        {sim.score.toFixed(1)}/{sim.maxScore.toFixed(1)} pts
                      </span>
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                      {new Date(sim.createdAt).toLocaleDateString('pt-BR')} • Gerais {sim.geraisCorrect}/
                      {sim.geraisTotal} • Específicos {sim.especificosCorrect}/{sim.especificosTotal}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 className="section-h2">Atividades Recentes Capturadas ({state.eventLog.length})</h2>
            {state.eventLog.length === 0 ? (
              <p className="page-sub">
                Suas respostas, sessões, leituras e revisões aparecerão aqui automaticamente com carimbo de data e dispositivo.
              </p>
            ) : (
              <div style={{ display: 'grid', gap: 6 }}>
                {state.eventLog.slice(0, 12).map((ev) => (
                  <div key={ev.id} className="event-row">
                    <span className="tag">{ev.type}</span>
                    <span style={{ flex: 1, fontSize: '0.84rem' }}>{ev.label}</span>
                    <span style={{ fontSize: '0.74rem', color: 'var(--muted)' }} className="tabular">
                      {new Date(ev.timestamp).toLocaleTimeString('pt-BR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
