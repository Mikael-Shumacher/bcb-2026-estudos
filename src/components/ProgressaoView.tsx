import React, { useMemo } from 'react';
import {
  Award,
  CalendarDays,
  Check,
  Flame,
  Lock,
  Medal,
  Sparkles,
  TrendingUp,
  Trophy,
  Zap,
} from 'lucide-react';
import type { UserStudyState } from '../types';
import {
  computeProgression,
  formatEstimatedDays,
  formatXpNumber,
  XP_LEVELS,
  XP_RULES,
} from '../services/xpEngine';
import { ProgressBar } from './ProgressBar';

// Re-export por compatibilidade; a definição vive no xpEngine para o
// Dashboard formatar XP na aba "Hoje" sem importar esta view (lazy).
export { formatEstimatedDays, formatXpNumber };

interface ProgressaoViewProps {
  state: UserStudyState;
}

/**
 * Aba "Progressão" do Dashboard: patente/XP (engine em services/xpEngine),
 * como ganhar XP, escada de patentes, origem do XP e conquistas.
 * Progressão pessoal — não há ranking entre usuários (sem backend para isso).
 */
export const ProgressaoView: React.FC<ProgressaoViewProps> = ({ state }) => {
  const progression = useMemo(() => computeProgression(state), [state]);
  const {
    totalXp,
    derivedXp,
    legacyXp,
    level,
    levelName,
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
  } = progression;

  const breakdownRows = useMemo(
    () => breakdown.filter((row) => row.xp > 0).sort((a, b) => b.xp - a.xp),
    [breakdown]
  );
  const maxBreakdownXp = Math.max(1, ...breakdownRows.map((row) => row.xp));

  const achievementRows = useMemo(
    () =>
      [...achievements].sort((a, b) => {
        if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;
        const ratioA = a.goal > 0 ? a.progress / a.goal : 0;
        const ratioB = b.goal > 0 ? b.progress / b.goal : 0;
        return ratioB - ratioA;
      }),
    [achievements]
  );
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  // Heatmap de constância (84 dias) derivado de dailyActivity, mesma
  // fórmula do analyticsEngine (questões*2 + minutos/10 + flashcards) —
  // sem estado novo e sem importar o analytics nesta view.
  const heatmap = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const cells: { iso: string; label: string; level: number; title: string }[] = [];
    for (let d = 83; d >= 0; d--) {
      const dt = new Date(today);
      dt.setDate(today.getDate() - d);
      const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      const act = state.dailyActivity[iso];
      const answered = act?.questionsAnswered ?? 0;
      const minutes = act?.studyMinutes ?? 0;
      const flashcards = act?.flashcardsReviewed ?? 0;
      const score = answered * 2 + Math.round(minutes / 10) + flashcards;
      const level = score === 0 ? 0 : score <= 6 ? 1 : score <= 18 ? 2 : score <= 36 ? 3 : 4;
      const label = `${String(dt.getDate()).padStart(2, '0')}/${String(dt.getMonth() + 1).padStart(2, '0')}`;
      cells.push({
        iso,
        label,
        level,
        title: `${label}: ${answered}q • ${minutes} min • ${flashcards} flashcards`,
      });
    }
    return cells;
  }, [state.dailyActivity]);
  const heatmapActiveDays = heatmap.filter((c) => c.level > 0).length;

  const stats = [
    { icon: <Zap size={14} aria-hidden="true" />, label: 'XP hoje', value: `${formatXpNumber(todayXp)} XP` },
    { icon: <TrendingUp size={14} aria-hidden="true" />, label: 'XP na semana', value: `${formatXpNumber(weekXp)} XP` },
    {
      icon: <Flame size={14} aria-hidden="true" />,
      label: 'Sequência atual',
      value: `${streakDays} ${streakDays === 1 ? 'dia' : 'dias'}`,
    },
    {
      icon: <Medal size={14} aria-hidden="true" />,
      label: 'Recorde de sequência',
      value: `${longestStreak} ${longestStreak === 1 ? 'dia' : 'dias'}`,
    },
    {
      icon: <CalendarDays size={14} aria-hidden="true" />,
      label: 'Dias ativos',
      value: `${activeDays} ${activeDays === 1 ? 'dia' : 'dias'}`,
    },
  ];

  return (
    <div className="view-stack">
      {/* Hero: patente atual + barra para o próximo nível */}
      <section className="card prog-hero" aria-label="Sua patente atual">
        <div className="prog-hero-top">
          <span className="tag prog-hero-tag">
            <Trophy size={13} aria-hidden="true" /> Patente atual • Nível {level} de {XP_LEVELS.length}
          </span>
          <span className="prog-hero-xp tabular">{formatXpNumber(totalXp)} XP</span>
        </div>
        <h2 className="prog-hero-name">{levelName}</h2>
        <ProgressBar
          value={nextLevel ? progressPct : 100}
          label={
            nextLevel
              ? `Progresso para a patente ${nextLevel.name}: ${formatXpNumber(xpIntoLevel)} de ${formatXpNumber(xpForNextLevel)} XP`
              : 'Patente máxima alcançada'
          }
          tone="brand"
        />
        <p className="prog-hero-next">
          {nextLevel ? (
            <>
              Faltam <strong className="tabular">{formatXpNumber(xpRemaining)} XP</strong> para{' '}
              <strong>{nextLevel.name}</strong>
              {formatEstimatedDays(estimatedDaysToNextLevel)} •{' '}
              <span className="tabular">
                {formatXpNumber(xpIntoLevel)}/{formatXpNumber(xpForNextLevel)} XP neste nível
              </span>
            </>
          ) : (
            'Patente máxima alcançada! Continue mantendo sua constância.'
          )}
        </p>
        {legacyXp > derivedXp && (
          <p className="prog-hero-legacy">
            Inclui {formatXpNumber(legacyXp - derivedXp)} XP preservados do sistema antigo, para
            sua patente nunca regredir na migração.
          </p>
        )}
      </section>

      {/* Stats rápidas */}
      <section className="prog-stats" aria-label="Resumo de XP e constância">
        {stats.map((stat) => (
          <div key={stat.label} className="card prog-stat">
            <div className="stat-label">
              {stat.icon} {stat.label}
            </div>
            <div className="stat-value tabular">{stat.value}</div>
          </div>
        ))}
      </section>

      {/* Constância: mesmo mapa da Evolução, aqui junto da sequência/XP */}
      <section className="card u-stack-12" aria-label="Mapa de constância das últimas 12 semanas">
        <div className="header-top-row">
          <div>
            <h2 className="section-h2">
              <Flame size={16} color="var(--accent-ink)" aria-hidden="true" /> Constância (12 semanas)
            </h2>
            <p className="page-sub">
              {heatmapActiveDays} {heatmapActiveDays === 1 ? 'dia ativo' : 'dias ativos'} nos últimos 84 dias
              {streakDays > 0 ? ` • sequência atual de ${streakDays} ${streakDays === 1 ? 'dia' : 'dias'}` : ''}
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
            {heatmap.map((cell) => (
              <div key={cell.iso} className={`heatmap-cell level-${cell.level}`} title={cell.title} />
            ))}
          </div>
        </div>
      </section>

      {/* Como ganhar XP */}
      <section className="card u-stack-12" aria-label="Como ganhar XP">
        <h2 className="section-h2">
          <Sparkles size={16} color="var(--accent-ink)" aria-hidden="true" /> Como ganhar XP
        </h2>
        <table className="prog-rules">
          <thead>
            <tr>
              <th scope="col">Ação</th>
              <th scope="col">XP</th>
              <th scope="col">Como funciona</th>
            </tr>
          </thead>
          <tbody>
            {XP_RULES.map((rule) => (
              <tr key={rule.id}>
                <td className="prog-rule-label">{rule.label}</td>
                <td className="prog-rule-xp tabular">{rule.xp}</td>
                <td className="prog-rule-desc">{rule.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="prog-notes">
          <p>
            <strong>Sem farm:</strong> repetir a mesma questão não soma de novo; erro revisado vale
            um bônus menor que acertar de primeira. O XP premia avanço real, não repetição.
          </p>
          <p>
            Esta é uma <strong>progressão pessoal</strong>: não há ranking com outros usuários (o
            app não tem backend para isso). A única comparação é com o seu próprio ritmo.
          </p>
        </div>
      </section>

      {/* Escada de patentes */}
      <section className="card u-stack-12" aria-label="Escada de patentes">
        <h2 className="section-h2">
          <Trophy size={16} color="var(--accent-ink)" aria-hidden="true" /> Escada de patentes
        </h2>
        <ol className="prog-ladder">
          {XP_LEVELS.map((entry) => {
            const isCurrent = entry.level === level;
            const isDone = !isCurrent && totalXp >= entry.minXp;
            const statusClass = isCurrent ? ' is-current' : isDone ? ' is-done' : ' is-future';
            return (
              <li
                key={entry.level}
                className={`prog-ladder-item${statusClass}`}
                aria-current={isCurrent ? 'step' : undefined}
              >
                <span className="prog-ladder-badge tabular" aria-hidden="true">
                  {isDone ? <Check size={15} /> : entry.level}
                </span>
                <span className="prog-ladder-main">
                  <strong>{entry.name}</strong>
                  <span className="prog-ladder-sub tabular">
                    {isCurrent
                      ? `Você está aqui • ${formatXpNumber(totalXp)} XP`
                      : isDone
                        ? `Concluída • a partir de ${formatXpNumber(entry.minXp)} XP`
                        : `A partir de ${formatXpNumber(entry.minXp)} XP • faltam ${formatXpNumber(entry.minXp - totalXp)} XP`}
                  </span>
                </span>
                {isCurrent ? (
                  <span className="tag prog-ladder-tag">Atual</span>
                ) : isDone ? (
                  <Check size={16} color="var(--success)" aria-label="Patente concluída" />
                ) : (
                  <Lock size={15} color="var(--muted)" aria-label="Patente futura" />
                )}
              </li>
            );
          })}
        </ol>
      </section>

      {/* De onde veio o XP */}
      <section className="card u-stack-12" aria-label="De onde veio seu XP">
        <h2 className="section-h2">
          <TrendingUp size={16} color="var(--brand)" aria-hidden="true" /> De onde veio seu XP
        </h2>
        {breakdownRows.length === 0 ? (
          <p className="page-sub">
            Ainda sem XP registrado. Responda questões, revise erros e conclua tópicos para começar
            a subir de patente.
          </p>
        ) : (
          <div className="prog-breakdown">
            {breakdownRows.map((row) => (
              <div key={row.id} className="prog-breakdown-row">
                <div className="prog-breakdown-head">
                  <span>
                    {row.label}
                    {row.count > 0 && <span className="prog-breakdown-count tabular"> ×{row.count}</span>}
                  </span>
                  <strong className="tabular">
                    {formatXpNumber(row.xp)} XP
                    {totalXp > 0 && (
                      <span className="prog-breakdown-pct">
                        {' '}
                        • {Math.round((row.xp / totalXp) * 100)}%
                      </span>
                    )}
                  </strong>
                </div>
                <ProgressBar
                  value={(row.xp / maxBreakdownXp) * 100}
                  label={`XP vindo de ${row.label}`}
                  tone="brand"
                  size="sm"
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Conquistas */}
      <section className="card u-stack-12" aria-label="Conquistas">
        <div className="header-top-row">
          <h2 className="section-h2">
            <Medal size={16} color="var(--accent-ink)" aria-hidden="true" /> Conquistas
          </h2>
          <span className="tag tabular">
            {unlockedCount}/{achievements.length} desbloqueadas
          </span>
        </div>
        {achievementRows.length === 0 ? (
          <p className="page-sub">Nenhuma conquista cadastrada para este concurso ainda. Seu XP e nível acima continuam contando normalmente.</p>
        ) : (
          <div className="prog-achievements">
            {achievementRows.map((achievement) => {
              const pct =
                achievement.goal > 0
                  ? Math.min(100, (achievement.progress / achievement.goal) * 100)
                  : achievement.unlocked
                    ? 100
                    : 0;
              return (
                <div
                  key={achievement.id}
                  className={`prog-achievement${achievement.unlocked ? ' is-unlocked' : ''}`}
                >
                  <div className="prog-achievement-head">
                    <span className="prog-achievement-icon" aria-hidden="true">
                      {achievement.unlocked ? <Award size={18} /> : <Lock size={16} />}
                    </span>
                    <strong>{achievement.label}</strong>
                    {achievement.unlocked && <span className="tag prog-achievement-tag">Desbloqueada</span>}
                  </div>
                  <p className="prog-achievement-desc">{achievement.description}</p>
                  {!achievement.unlocked && (
                    <>
                      <div className="prog-achievement-progress tabular">
                        {formatXpNumber(Math.min(achievement.progress, achievement.goal))}/
                        {formatXpNumber(achievement.goal)}
                      </div>
                      <ProgressBar
                        value={pct}
                        label={`Progresso da conquista ${achievement.label}`}
                        tone="brand"
                        size="sm"
                      />
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
