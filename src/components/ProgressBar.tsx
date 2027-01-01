import React from 'react';

interface ProgressBarProps {
  /** Percentual concluído (0–100; valores fora da faixa são limitados). */
  value: number;
  /** Rótulo acessível do que está progredindo (ex.: "Progresso do edital"). */
  label: string;
  tone?: 'success' | 'brand' | 'warning' | 'danger';
  size?: 'md' | 'sm' | 'xs';
}

/**
 * Barra de progresso compartilhada (substitui os pares
 * .progress-track/.progress-fill repetidos inline nas views).
 * Expõe role="progressbar" para leitores de tela.
 */
/** Percentual seguro p/ barra: NaN/Infinity viram 0 (antes: width "NaN%"
 *  e aria-valuenow inválido quebravam a barra e o leitor de tela). */
export function clampProgressPct(value: number): number {
  return Number.isFinite(value) ? Math.min(100, Math.max(0, Math.round(value))) : 0;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ value, label, tone = 'success', size = 'md' }) => {
  const pct = clampProgressPct(value);
  return (
    <div
      className={`progress-track${size !== 'md' ? ` is-${size}` : ''}`}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-valuetext={`${pct}%`}
    >
      <div className={`progress-fill${tone !== 'brand' ? ` is-${tone}` : ''}`} style={{ width: `${pct}%` }} />
    </div>
  );
};
