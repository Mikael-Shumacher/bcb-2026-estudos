import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Target,
  TrendingUp,
} from 'lucide-react';
import { ActiveTab, SubjectId, UserStudyState } from '../types';
import { EXAM_METADATA, SUBJECTS } from '../data/syllabus';
import { INITIAL_VIDEOS, STUDY_ARTICLES } from '../data/studyLibrary';
import { getTotalBankSize } from '../data/questionEngine';
import { getTodayISO } from '../services/storage';

interface DashboardViewProps {
  state: UserStudyState;
  onNavigate: (tab: ActiveTab, subjectFilter?: SubjectId) => void;
  onLogStudyMinutes: (minutes: number, subjectId: SubjectId | 'redacao' | 'geral') => void;
  onUpdateGoals: (questions: number, minutes: number) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  state,
  onNavigate,
  onLogStudyMinutes,
  onUpdateGoals,
}) => {
  // Pomodoro integrado
  const [pomoSubject, setPomoSubject] = useState<SubjectId | 'redacao' | 'geral'>('geral');
  const [pomoPresetMin, setPomoPresetMin] = useState(25);
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          onLogStudyMinutes(pomoPresetMin, pomoSubject);
          return pomoPresetMin * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, pomoPresetMin, pomoSubject, onLogStudyMinutes]);

  const metrics = useMemo(() => {
    const allAnswers = Object.values(state.answers);
    const totalAnswered = allAnswers.length;
    const totalCorrect = allAnswers.filter((a) => a.isCorrect).length;
    const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

    const totalTopics = SUBJECTS.reduce((acc, s) => acc + s.topics.length, 0);
    const completedTopics = Object.values(state.topicProgress).filter(
      (t) => t.theoryDone || t.practiceDone
    ).length;

    const totalStudyMinutes = state.studySessions.reduce((acc, s) => acc + s.minutes, 0);

    // Streak de dias consecutivos
    let streak = 0;
    const today = new Date();
    for (let d = 0; d < 365; d++) {
      const dt = new Date(today);
      dt.setDate(today.getDate() - d);
      const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      const act = state.dailyActivity[iso];
      if (act && (act.questionsAnswered > 0 || act.studyMinutes > 0)) {
        streak++;
      } else if (d > 0) {
        break;
      }
    }

    // Últimos 14 dias
    const last14 = [];
    for (let d = 13; d >= 0; d--) {
      const dt = new Date(today);
      dt.setDate(today.getDate() - d);
      const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      const act = state.dailyActivity[iso];
      last14.push({
        iso,
        label: `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}`,
        answered: act?.questionsAnswered ?? 0,
        correct: act?.questionsCorrect ?? 0,
        minutes: act?.studyMinutes ?? 0,
      });
    }

    // Desempenho por disciplina
    const bySubject = SUBJECTS.map((subj) => {
      const ans = allAnswers.filter((a) => a.subjectId === subj.id);
      const ok = ans.filter((a) => a.isCorrect).length;
      const pct = ans.length > 0 ? Math.round((ok / ans.length) * 100) : null;
      const topicsDone = subj.topics.filter(
        (t) => state.topicProgress[t.id]?.theoryDone || state.topicProgress[t.id]?.practiceDone
      ).length;
      return {
        subj,
        answered: ans.length,
        correct: ok,
        pct,
        topicsDone,
        topicsTotal: subj.topics.length,
      };
    });

    const prioritySubjects = [...bySubject]
      .sort((a, b) => {
        const scoreA = a.pct === null ? -1 : a.pct;
        const scoreB = b.pct === null ? -1 : b.pct;
        return scoreA - scoreB || b.subj.maxPoints - a.subj.maxPoints;
      })
      .slice(0, 3);

    const todayAct = state.dailyActivity[getTodayISO()] ?? {
      date: getTodayISO(),
      questionsAnswered: 0,
      questionsCorrect: 0,
      studyMinutes: 0,
    };

    const daysToExam = Math.max(
      0,
      Math.ceil((new Date(EXAM_METADATA.dataProva).getTime() - Date.now()) / (1000 * 60 * 60 * 24))
    );

    return {
      totalAnswered,
      totalCorrect,
      accuracy,
      totalTopics,
      completedTopics,
      totalStudyMinutes,
      streak,
      last14,
      bySubject,
      prioritySubjects,
      todayAct,
      daysToExam,
      bankSize: getTotalBankSize(state.customQuestions),
      totalVideos: INITIAL_VIDEOS.length + state.customVideos.length,
    };
  }, [state]);

  const maxDayAnswered = Math.max(10, ...metrics.last14.map((d) => d.answered));
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Hero Banner */}
      <section className="card hero-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, alignItems: 'center' }}>
          <div style={{ maxWidth: 680 }}>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              <span className="tag" style={{ background: 'rgb(255 255 255 / 0.14)', color: '#fff' }}>
                {EXAM_METADATA.edital} • {EXAM_METADATA.banca}
              </span>
              <span className="tag" style={{ background: 'rgb(247 209 108 / 0.22)', color: '#f7d16c' }}>
                {EXAM_METADATA.remuneracao} • 50 vagas + CR
              </span>
            </div>
            <h1 style={{ margin: '0 0 6px', fontSize: '1.45rem', lineHeight: 1.25 }}>
              Central de Preparação — Técnico do Banco Central do Brasil
            </h1>
            <p className="muted-on-hero" style={{ margin: 0, fontSize: '0.92rem' }}>
              Acervo offline de <strong>{metrics.bankSize.toLocaleString('pt-BR')} questões comentadas</strong>,{' '}
              {STUDY_ARTICLES.length} apostilas completas, leis oficiais e {metrics.totalVideos} videoaulas do YouTube
              — com evolução salva na sua conta GitHub em todas as plataformas.
            </p>
          </div>

          <div
            style={{
              background: 'rgb(255 255 255 / 0.1)',
              borderRadius: 14,
              padding: '14px 18px',
              minWidth: 190,
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: '0.78rem', opacity: 0.85, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
              <Calendar size={14} /> Prova Provável: 11/04/2027
            </div>
            <div className="stat-value tabular" style={{ color: '#f7d16c', marginTop: 4 }}>
              {metrics.daysToExam} dias
            </div>
            <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Inscrições: 04/01 a 04/02/2027</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 16 }}>
          <button type="button" className="btn btn-primary" style={{ background: '#f7d16c', color: '#071b2e', borderColor: '#f7d16c' }} onClick={() => onNavigate('questoes')}>
            <CheckCircle2 size={16} /> Questões ({metrics.bankSize.toLocaleString('pt-BR')})
          </button>
          <button type="button" className="btn" style={{ background: 'rgb(255 255 255 / 0.12)', color: '#fff', borderColor: 'rgb(255 255 255 / 0.25)' }} onClick={() => onNavigate('revisao')}>
            <Target size={16} /> Revisão &amp; Flashcards
          </button>
          <button type="button" className="btn" style={{ background: 'rgb(255 255 255 / 0.12)', color: '#fff', borderColor: 'rgb(255 255 255 / 0.25)' }} onClick={() => onNavigate('estudos')}>
            <BookOpen size={16} /> Livros &amp; Apostilas (Sem Áudio)
          </button>
          <button type="button" className="btn" style={{ background: 'rgb(255 255 255 / 0.12)', color: '#fff', borderColor: 'rgb(255 255 255 / 0.25)' }} onClick={() => onNavigate('edital')}>
            <Award size={16} /> Checklist Já Vistos
          </button>
        </div>
      </section>

      {/* KPI Cards */}
      <section className="grid-4">
        <div className="card">
          <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <CheckCircle2 size={15} color="var(--brand)" /> Questões &amp; Precisão
          </div>
          <div className="stat-value tabular" style={{ marginTop: 6 }}>
            {metrics.totalAnswered.toLocaleString('pt-BR')}
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 4 }}>
            Taxa de acerto: <strong style={{ color: metrics.accuracy >= 70 ? 'var(--success)' : 'var(--text)' }}>{metrics.accuracy}%</strong> ({metrics.totalCorrect} acertos)
          </div>
        </div>

        <div className="card">
          <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Flame size={15} color="var(--accent)" /> Sequência (Streak)
          </div>
          <div className="stat-value tabular" style={{ marginTop: 6 }}>
            {metrics.streak} {metrics.streak === 1 ? 'dia' : 'dias'}
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 4 }}>
            Hoje: <strong>{metrics.todayAct.questionsAnswered}</strong>/{state.dailyGoalQuestions} questões
          </div>
        </div>

        <div className="card">
          <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Clock size={15} color="var(--success)" /> Tempo Estudado
          </div>
          <div className="stat-value tabular" style={{ marginTop: 6 }}>
            {Math.floor(metrics.totalStudyMinutes / 60)}h {metrics.totalStudyMinutes % 60}m
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 4 }}>
            Hoje: <strong>{metrics.todayAct.studyMinutes}</strong>/{state.dailyGoalMinutes} min
          </div>
        </div>

        <div className="card">
          <div className="stat-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Target size={15} color="var(--brand)" /> Cobertura do Edital
          </div>
          <div className="stat-value tabular" style={{ marginTop: 6 }}>
            {Math.round((metrics.completedTopics / Math.max(1, metrics.totalTopics)) * 100)}%
          </div>
          <div style={{ fontSize: '0.82rem', color: 'var(--muted)', marginTop: 4 }}>
            {metrics.completedTopics}/{metrics.totalTopics} tópicos • {state.readArticles.length}/{STUDY_ARTICLES.length} apostilas • {state.watchedVideos.length} vídeos
          </div>
        </div>
      </section>

      {/* Meta Diária + Pomodoro */}
      <section className="grid-2">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '1.02rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <TrendingUp size={18} /> Evolução dos Últimos 14 Dias
            </h2>
            <span className="tag">Questões / dia</span>
          </div>

          <div className="chart-bars" aria-label="Gráfico de questões respondidas nos últimos 14 dias">
            {metrics.last14.map((day) => {
              const hPct = Math.round((day.answered / maxDayAnswered) * 100);
              const acc = day.answered > 0 ? Math.round((day.correct / day.answered) * 100) : 0;
              return (
                <div key={day.iso} className="chart-col" title={`${day.label}: ${day.answered} questões (${acc}% acerto) • ${day.minutes} min`}>
                  <div style={{ fontSize: '0.68rem', color: 'var(--muted)' }} className="tabular">
                    {day.answered > 0 ? day.answered : ''}
                  </div>
                  <div
                    className="chart-bar"
                    style={{
                      height: `${Math.max(4, hPct)}%`,
                      background:
                        day.answered === 0
                          ? 'var(--surface-2)'
                          : acc >= 70
                            ? 'var(--success)'
                            : 'var(--brand)',
                    }}
                  />
                  <div style={{ fontSize: '0.65rem', color: 'var(--muted)' }}>{day.label.slice(0, 2)}</div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, paddingTop: 6, borderTop: '1px solid var(--border)' }}>
            <label style={{ fontSize: '0.78rem', color: 'var(--muted)', display: 'grid', gap: 4 }}>
              Meta diária de questões
              <input
                type="number"
                min={5}
                max={300}
                className="input"
                value={state.dailyGoalQuestions}
                onChange={(e) => onUpdateGoals(Math.max(5, Number(e.target.value) || 30), state.dailyGoalMinutes)}
              />
            </label>
            <label style={{ fontSize: '0.78rem', color: 'var(--muted)', display: 'grid', gap: 4 }}>
              Meta diária (minutos)
              <input
                type="number"
                min={15}
                max={720}
                className="input"
                value={state.dailyGoalMinutes}
                onChange={(e) => onUpdateGoals(state.dailyGoalQuestions, Math.max(15, Number(e.target.value) || 120))}
              />
            </label>
          </div>
        </div>

        {/* Cronômetro Pomodoro */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ margin: 0, fontSize: '1.02rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Clock size={18} /> Cronômetro de Estudo (Pomodoro)
            </h2>
            <span className="tag">Salva na conta</span>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <select
              className="select"
              style={{ flex: '1 1 180px' }}
              value={pomoSubject}
              onChange={(e) => setPomoSubject(e.target.value as SubjectId | 'redacao' | 'geral')}
              aria-label="Matéria da sessão de estudo"
            >
              <option value="geral">Estudo Geral BCB 2026</option>
              <option value="redacao">Prova Discursiva (Redação)</option>
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
            {[25, 50].map((preset) => (
              <button
                key={preset}
                type="button"
                className={`btn btn-sm ${pomoPresetMin === preset ? 'btn-primary' : ''}`}
                onClick={() => {
                  setRunning(false);
                  setPomoPresetMin(preset);
                  setSecondsLeft(preset * 60);
                }}
              >
                {preset} min
              </button>
            ))}
          </div>

          <div style={{ textAlign: 'center', padding: '12px 0' }}>
            <div className="tabular" style={{ fontSize: '2.8rem', fontWeight: 800, letterSpacing: '0.03em' }}>
              {mm}:{ss}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setRunning((r) => !r)}
              >
                {running ? <Pause size={16} /> : <Play size={16} />}
                {running ? 'Pausar' : 'Iniciar Sessão'}
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(pomoPresetMin * 60);
                }}
              >
                <RotateCcw size={15} /> Reiniciar
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  const elapsedMin = Math.max(1, Math.round((pomoPresetMin * 60 - secondsLeft) / 60));
                  onLogStudyMinutes(elapsedMin, pomoSubject);
                  setRunning(false);
                  setSecondsLeft(pomoPresetMin * 60);
                }}
              >
                + Registrar Agora
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Diagnóstico Prioritário + Desempenho nas 10 Matérias */}
      <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.08rem' }}>Desempenho por Disciplina (Edital nº 02/2026)</h2>
            <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
              Conhecimentos Gerais (peso 1,0 • mín. 15/30) e Específicos (peso 1,2 • mín. 25/50)
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {metrics.prioritySubjects.map((p) => (
              <button
                key={p.subj.id}
                type="button"
                className="btn btn-sm"
                onClick={() => onNavigate('questoes', p.subj.id)}
              >
                Focar: {p.subj.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="grid-2">
          {metrics.bySubject.map(({ subj, answered, correct, pct, topicsDone, topicsTotal }) => (
            <div
              key={subj.id}
              style={{
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '12px 14px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{subj.name}</div>
                <span className="tag">
                  {subj.examQuestions}q • peso {subj.weight.toFixed(1)}
                </span>
              </div>

              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${pct ?? 0}%`,
                    background: pct === null ? 'var(--muted)' : pct >= 70 ? 'var(--success)' : pct >= 50 ? 'var(--warning)' : 'var(--danger)',
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--muted)' }}>
                <span>
                  {answered > 0
                    ? `${correct}/${answered} acertos (${pct}%)`
                    : 'Sem questões respondidas ainda'}
                  {' • '}Edital: {topicsDone}/{topicsTotal}
                </span>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onNavigate('questoes', subj.id)}
                >
                  Treinar
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Histórico de Simulados */}
      {state.simulados.length > 0 && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Histórico de Simulados Recentes</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)', color: 'var(--muted)' }}>
                  <th style={{ padding: '8px 6px' }}>Data</th>
                  <th style={{ padding: '8px 6px' }}>Simulado</th>
                  <th style={{ padding: '8px 6px' }}>Gerais</th>
                  <th style={{ padding: '8px 6px' }}>Específicos</th>
                  <th style={{ padding: '8px 6px' }}>Nota</th>
                  <th style={{ padding: '8px 6px' }}>Corte Edital</th>
                </tr>
              </thead>
              <tbody>
                {state.simulados.slice(0, 8).map((sim) => (
                  <tr key={sim.id} style={{ borderBottom: '1px solid var(--border)' }}>
                    <td style={{ padding: '8px 6px' }}>{new Date(sim.createdAt).toLocaleDateString('pt-BR')}</td>
                    <td style={{ padding: '8px 6px', fontWeight: 600 }}>{sim.title}</td>
                    <td style={{ padding: '8px 6px' }} className="tabular">{sim.geraisCorrect}/{sim.geraisTotal}</td>
                    <td style={{ padding: '8px 6px' }} className="tabular">{sim.especificosCorrect}/{sim.especificosTotal}</td>
                    <td style={{ padding: '8px 6px', fontWeight: 700 }} className="tabular">
                      {sim.score.toFixed(1)} / {sim.maxScore.toFixed(1)}
                    </td>
                    <td style={{ padding: '8px 6px' }}>
                      <span
                        className="tag"
                        style={{
                          color: sim.passedCutoff ? 'var(--success)' : 'var(--danger)',
                          background: sim.passedCutoff
                            ? 'color-mix(in srgb, var(--success) 12%, transparent)'
                            : 'color-mix(in srgb, var(--danger) 12%, transparent)',
                        }}
                      >
                        {sim.passedCutoff ? 'Aprovado no Corte' : 'Abaixo do Corte'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
