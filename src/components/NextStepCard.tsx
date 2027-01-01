import React from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import type { MainSection, SubjectId } from '../types';
import {
  TIME_BUDGETS,
  type NavigateOptions,
  type Recommendation,
  type RecommendationResult,
  type TimeBudgetMin,
} from '../services/recommendation';

/**
 * Card "próximo melhor passo": ocupa o lugar do hero do Dashboard (mesma
 * faixa navy/dourado e tema do concurso via classes hero-*), para não
 * empurrar KPIs/XP para baixo da dobra no mobile. A recomendação principal
 * fica aberta com o porquê; as alternativas ficam a 1 toque em <details>.
 *
 * Estilo: classes existentes (card, hero, btn, tag, muted-on-hero) +
 * layout inline mínimo. Classes next-step são ganchos para o CSS final
 * do coordenador (ver relatório da rodada); sem elas o card já funciona.
 */

export interface NextStepCardProps {
  result: RecommendationResult;
  /** Eyebrow do tema do concurso (contestTheme.heroEyebrow). */
  eyebrow: string;
  timeBudgetMin: TimeBudgetMin;
  onTimeBudgetChange: (minutes: TimeBudgetMin) => void;
  onNavigate: (section: MainSection, subjectId?: SubjectId, topicId?: string, opts?: NavigateOptions) => void;
  /** Ação secundária do hero (ex.: Apostilas & Lab Visual). */
  secondaryAction?: { label: string; onClick: () => void };
}

const BUDGET_LABEL: Record<TimeBudgetMin, string> = {
  25: '25 min',
  60: '1h',
  180: '3h',
};

function metaLine(rec: Recommendation): string {
  const parts = [`~${rec.minutosEstimados} min`];
  if (rec.questoesSugeridas) {
    parts.push(`${rec.questoesSugeridas} ${rec.questoesSugeridas === 1 ? 'questão' : 'questões'}`);
  }
  return parts.join(' • ');
}

export const NextStepCard: React.FC<NextStepCardProps> = ({
  result,
  eyebrow,
  timeBudgetMin,
  onTimeBudgetChange,
  onNavigate,
  secondaryAction,
}) => {
  const { principal, alternativas } = result;
  // Deep-link: "estudar tópico" abre o Edital no tópico; simulado abre
  // Simulados no modo certo (opts vindas do destino da recomendação).
  const go = (rec: Recommendation) =>
    onNavigate(rec.destino.section, rec.destino.subjectId, rec.destino.topicId, {
      editalTopic: rec.destino.editalTopic,
      simuladoQuestions: rec.destino.simuladoQuestions,
      reviewTab: rec.destino.reviewTab,
    });

  return (
    <section className="card hero-card dash-hero next-step-card" aria-labelledby="next-step-title">
      <div className="hero-content">
        <div
          className="next-step-head"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <span className="tag hero-tag">{eyebrow}</span>
          <div
            className="next-step-time"
            role="group"
            aria-label="Tempo disponível para a sessão"
            style={{ display: 'flex', alignItems: 'center', gap: 6 }}
          >
            <span
              className="muted-on-hero"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: '0.78rem' }}
              aria-hidden="true"
            >
              <Clock size={13} /> Tempo
            </span>
            {TIME_BUDGETS.map((minutes) => {
              const selected = minutes === timeBudgetMin;
              return (
                <button
                  key={minutes}
                  type="button"
                  className={`btn btn-sm ${selected ? 'hero-cta' : 'hero-ghost'} next-step-time-btn`}
                  style={{ minHeight: 44, paddingInline: 12 }}
                  aria-pressed={selected}
                  aria-label={`Sessão de ${BUDGET_LABEL[minutes]}`}
                  onClick={() => onTimeBudgetChange(minutes)}
                >
                  {BUDGET_LABEL[minutes]}
                </button>
              );
            })}
          </div>
        </div>

        <h2 id="next-step-title" className="hero-title">
          {principal.titulo}
        </h2>
        <p className="muted-on-hero" style={{ margin: 0, fontSize: '0.9rem', maxWidth: 560 }}>
          {principal.porque}
        </p>
        <p
          className="muted-on-hero tabular next-step-meta"
          style={{ margin: '8px 0 0', fontSize: '0.78rem', fontWeight: 600 }}
        >
          {metaLine(principal)}
        </p>

        <div className="btn-row" style={{ marginTop: 12 }}>
          <button type="button" className="btn hero-cta" onClick={() => go(principal)}>
            {principal.ctaLabel} <ArrowRight size={16} aria-hidden="true" />
          </button>
          {secondaryAction && (
            <button type="button" className="btn hero-ghost" onClick={secondaryAction.onClick}>
              {secondaryAction.label}
            </button>
          )}
        </div>

        {alternativas.length > 0 && (
          <details className="next-step-alternativas" style={{ marginTop: 10 }}>
            <summary
              className="muted-on-hero"
              style={{
                cursor: 'pointer',
                minHeight: 44,
                display: 'flex',
                alignItems: 'center',
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              Outras opções ({alternativas.length})
            </summary>
            <div style={{ display: 'grid', gap: 8, paddingBottom: 4 }}>
              {alternativas.map((alt) => (
                <div
                  key={alt.id}
                  className="next-step-alt"
                  style={{
                    border: '1px solid rgb(255 255 255 / 0.22)',
                    borderRadius: 12,
                    padding: '10px 12px',
                    background: 'rgb(255 255 255 / 0.07)',
                  }}
                >
                  <strong style={{ fontSize: '0.88rem', lineHeight: 1.35 }}>{alt.titulo}</strong>
                  <p
                    className="muted-on-hero"
                    style={{ margin: '4px 0 0', fontSize: '0.82rem', lineHeight: 1.45 }}
                  >
                    {alt.porque}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: 8,
                      marginTop: 8,
                    }}
                  >
                    <span className="muted-on-hero tabular" style={{ fontSize: '0.76rem', fontWeight: 600 }}>
                      {metaLine(alt)}
                    </span>
                    <button
                      type="button"
                      className="btn btn-sm hero-ghost"
                      style={{ minHeight: 44 }}
                      onClick={() => go(alt)}
                    >
                      {alt.ctaLabel} <ArrowRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </details>
        )}
      </div>
    </section>
  );
};
