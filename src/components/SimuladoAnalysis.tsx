import React, { useId } from 'react';
import { ArrowRight, CheckCircle2, Clock, ListChecks, TrendingDown, TrendingUp, XCircle } from 'lucide-react';
import type { SimuladoAnalysis as SimuladoAnalysisData } from '../services/simuladoAnalysis';

/**
 * Relatório de análise pós-simulado (apresentação pura: recebe o resultado
 * de `analyzeSimulado`). Usado ao finalizar e ao abrir um simulado do
 * histórico. Mobile-first, classes existentes do app.css, uma ação
 * primária (o próximo passo) — o resultado oficial continua no hero da
 * tela que monta este componente, nunca escondido aqui.
 */

interface SimuladoAnalysisProps {
  analysis: SimuladoAnalysisData;
  /** Ação primária única (ex.: revisar erros). Sem ela, usa o nextStep só como texto. */
  primaryAction?: { label: string; onClick: () => void } | null;
}

function fmt(value: number, digits = 1): string {
  if (!Number.isFinite(value)) return '—';
  return value.toFixed(digits).replace('.', ',');
}

function fmtSigned(value: number, digits = 1): string {
  return `${value > 0 ? '+' : ''}${fmt(value, digits)}`;
}

function fmtSec(sec: number | null): string {
  if (sec === null || !Number.isFinite(sec)) return '—';
  const safe = Math.max(0, Math.round(sec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return m > 0 ? `${m}min ${String(s).padStart(2, '0')}s` : `${s}s`;
}

function pctColor(pct: number): string {
  return pct >= 70 ? 'var(--success)' : pct >= 50 ? 'var(--warning)' : 'var(--danger)';
}

const Bar: React.FC<{ pct: number; label: string; color?: string }> = ({ pct: rawPct, label, color }) => {
  const pct = Number.isFinite(rawPct) ? rawPct : 0;
  return (
  <div
    className="progress-track u-h-7"
    role="progressbar"
    aria-label={label}
    aria-valuemin={0}
    aria-valuemax={100}
    aria-valuenow={Math.round(Math.min(100, Math.max(0, pct)))}
  >
    <div
      className="progress-fill"
      style={{ width: `${Math.min(100, Math.max(0, pct))}%`, background: color ?? pctColor(pct) }}
    />
  </div>
  );
};

const listStyle: React.CSSProperties = { listStyle: 'none', margin: 0, padding: 0 };

export const SimuladoAnalysis: React.FC<SimuladoAnalysisProps> = ({ analysis, primaryAction }) => {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const { cutoff, time, comparison } = analysis;
  const reviewTopics = analysis.reviewNext.filter((item) => item.kind !== 'questao');
  const reviewQuestions = analysis.reviewNext.filter((item) => item.kind === 'questao');
  const topLosses = analysis.pointLosses.slice(0, 5);
  const maxTrendPct = Math.max(100, ...(comparison?.trend.map((t) => t.scorePct) ?? [0]));

  return (
    <div className="u-stack-14">
      {/* Próximo passo: a única ação primária do relatório */}
      <section className="card u-stack-10" aria-labelledby={`${uid}-next`}>
        <h2 id={`${uid}-next`} className="u-h-105">
          Próximo passo
        </h2>
        <p className="u-p-90" style={{ margin: 0 }}>
          <strong>{analysis.nextStep.label}.</strong> {analysis.nextStep.detail}
        </p>
        <div className="u-note-82 tabular">
          {analysis.correct}/{analysis.totalQuestions} acertos ({fmt(analysis.correctPct)}%) •{' '}
          {analysis.wrong} errada(s) • {analysis.blank} em branco • perdeu {fmt(analysis.lostPoints)} de{' '}
          {fmt(analysis.maxScore)} pt(s)
        </div>
        {primaryAction && (
          <button type="button" className="btn btn-primary btn-lg" onClick={primaryAction.onClick}>
            {primaryAction.label} <ArrowRight size={16} aria-hidden />
          </button>
        )}
        {!analysis.hasDetail && (
          <p className="u-note-82" style={{ margin: 0 }}>
            Simulado antigo, salvo só com agregados: a análise abaixo é por disciplina. Simulados novos
            guardam tópico, resposta e tempo de cada questão.
          </p>
        )}
      </section>

      {/* Leitura contra o corte oficial */}
      <section className="card u-stack-10" aria-labelledby={`${uid}-cutoff`}>
        <h2 id={`${uid}-cutoff`} className="u-h-105">
          Corte oficial{cutoff.isOfficialSize ? '' : ' (proporcional ao treino)'}
        </h2>
        <p className="u-p-90" style={{ margin: 0 }}>
          {cutoff.passed === true && <CheckCircle2 size={16} color="var(--success)" aria-hidden />}{' '}
          {cutoff.passed === false && <XCircle size={16} color="var(--danger)" aria-hidden />}{' '}
          {cutoff.summary}
        </p>
        {cutoff.checks.length > 0 && (
          <ul style={listStyle} className="u-stack-8">
            {cutoff.checks.map((item) => (
              <li key={item.id} className="subject-row-card">
                <div className="header-top-row">
                  <strong className="u-fs-88">{item.label}</strong>
                  <span
                    className="tag tabular"
                    style={{ color: item.passed ? 'var(--success)' : 'var(--danger)' }}
                  >
                    {item.unit === 'nota' ? fmt(item.achieved, 2) : item.achieved} /{' '}
                    {item.unit === 'nota' ? fmt(item.required, 2) : item.required}
                    {item.passed
                      ? item.surplus > 0
                        ? ` • folga de ${item.unit === 'nota' ? fmt(item.surplus, 2) : item.surplus}`
                        : ' • no limite'
                      : ` • faltou ${item.unit === 'nota' ? fmt(item.missing, 2) : item.missing}`}
                  </span>
                </div>
                <Bar
                  pct={item.required > 0 ? (item.achieved / item.required) * 100 : 100}
                  label={`${item.label}: ${item.achieved} de ${item.required}`}
                  color={item.passed ? 'var(--success)' : 'var(--danger)'}
                />
              </li>
            ))}
          </ul>
        )}
        {cutoff.notes.map((note) => (
          <p key={note} className="u-note-82" style={{ margin: 0 }}>
            {note}
          </p>
        ))}
      </section>

      {/* Onde perdeu ponto */}
      {topLosses.length > 0 && (
        <section className="card u-stack-10" aria-labelledby={`${uid}-losses`}>
          <h2 id={`${uid}-losses`} className="u-h-105">
            Onde você perdeu ponto
            {analysis.pointLosses.length > topLosses.length
              ? ` (${topLosses.length} maiores de ${analysis.pointLosses.length})`
              : ''}
          </h2>
          <ol style={listStyle} className="u-stack-8">
            {topLosses.map((loss, index) => (
              <li key={`${loss.kind}:${loss.id}`} className="subject-row-card">
                <div className="header-top-row">
                  <strong className="u-fs-88">
                    {index + 1}. {loss.label}
                    {loss.kind === 'topico' ? ` (${loss.subjectShortName})` : ''}
                  </strong>
                  <span className="tag tabular" style={{ color: 'var(--danger)' }}>
                    −{fmt(loss.lostPoints)} pt ({fmt(loss.shareOfLossPct)}% da perda)
                  </span>
                </div>
                <div className="u-note-82">
                  {loss.total - loss.wrong - loss.blank}/{loss.total} acertos ({fmt(loss.pct)}%)
                  {loss.blank > 0 ? ` • ${loss.blank} em branco` : ''}
                </div>
                <Bar
                  pct={loss.shareOfLossPct}
                  label={`${loss.label}: ${fmt(loss.shareOfLossPct)}% dos pontos perdidos`}
                  color="var(--danger)"
                />
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* Por disciplina */}
      <section className="card u-stack-10" aria-labelledby={`${uid}-subjects`}>
        <h2 id={`${uid}-subjects`} className="u-h-105">
          Por disciplina
        </h2>
        <div className="grid-2 u-gap-10">
          {analysis.bySubject.map((subject) => (
            <div key={subject.subjectId} className="subject-row-card">
              <div className="header-top-row">
                <strong className="u-fs-88">{subject.shortName}</strong>
                <span className="tag tabular">
                  {subject.correct}/{subject.total} ({fmt(subject.pct, 0)}%) • {fmt(subject.points)}/
                  {fmt(subject.maxPoints)} pts
                </span>
              </div>
              <Bar pct={subject.pct} label={`${subject.shortName}: ${fmt(subject.pct)}% de acertos`} />
              <div className="u-note-82">
                Peso {fmt(subject.weight)} • perdeu {fmt(subject.lostPoints)} pt(s)
                {subject.blank > 0 ? ` • ${subject.blank} em branco` : ''}
                {subject.avgTimeSec !== null ? ` • ${fmtSec(subject.avgTimeSec)}/questão` : ''}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Por tópico */}
      {analysis.byTopic.length > 0 && (
        <section className="card u-stack-10" aria-labelledby={`${uid}-topics`}>
          <h2 id={`${uid}-topics`} className="u-h-105">
            Por tópico
          </h2>
          <details>
            <summary className="tabular" style={{ cursor: 'pointer', fontWeight: 700 }}>
              Todos os tópicos ({analysis.byTopic.length}), do maior impacto para o menor
            </summary>
            <ul style={{ ...listStyle, marginTop: 10 }} className="u-stack-8">
              {analysis.byTopic.map((topic) => (
                <li key={topic.topicId} className="subject-row-card">
                  <div className="header-top-row">
                    <strong className="u-fs-88">
                      {topic.title} ({topic.subjectShortName})
                    </strong>
                    <span className="tag tabular" style={{ color: pctColor(topic.pct) }}>
                      {topic.correct}/{topic.total} ({fmt(topic.pct, 0)}%)
                      {topic.lostPoints > 0 ? ` • −${fmt(topic.lostPoints)} pt` : ''}
                    </span>
                  </div>
                  <Bar pct={topic.pct} label={`${topic.title}: ${fmt(topic.pct)}% de acertos`} />
                  {topic.avgTimeSec !== null && (
                    <div className="u-note-82">Tempo médio: {fmtSec(topic.avgTimeSec)}/questão</div>
                  )}
                </li>
              ))}
            </ul>
          </details>
        </section>
      )}

      {/* Tempo */}
      <section className="card u-stack-10" aria-labelledby={`${uid}-time`}>
        <h2 id={`${uid}-time`} className="u-h-105">
          <Clock size={16} aria-hidden /> Tempo
        </h2>
        {time.source === 'ausente' ? (
          <p className="u-p-90" style={{ margin: 0 }}>
            Sem registro de tempo neste simulado.
          </p>
        ) : (
          <>
            <p className="u-p-90" style={{ margin: 0 }}>
              Total {fmtSec(time.totalSec)} • média de <strong>{fmtSec(time.avgPerQuestionSec)}/questão</strong>
              {time.source === 'por-questao'
                ? ` (medido em ${time.timedQuestions}/${analysis.totalQuestions} questões)`
                : ' (duração total ÷ questões; simulado sem medição por questão)'}
              {time.avgWrongSec !== null && time.avgCorrectSec !== null
                ? ` • nas erradas ${fmtSec(time.avgWrongSec)}, nas certas ${fmtSec(time.avgCorrectSec)}`
                : ''}
              .
            </p>
            {time.slowest.length > 0 && (
              <ul style={listStyle} className="u-stack-8" aria-label="Questões mais demoradas">
                {time.slowest.map((item) => (
                  <li key={item.questionId} className="u-note-82">
                    <strong className="tabular">{fmtSec(item.timeSpentSec)}</strong> — {item.topicTitle} (
                    {item.subjectShortName}) •{' '}
                    {item.isCorrect ? 'acertou' : item.blank ? 'em branco' : 'errou'}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </section>

      {/* Evolução */}
      {comparison && (
        <section className="card u-stack-10" aria-labelledby={`${uid}-trend`}>
          <h2 id={`${uid}-trend`} className="u-h-105">
            Evolução
          </h2>
          {comparison.previous === null ? (
            <p className="u-p-90" style={{ margin: 0 }}>
              Primeiro simulado deste concurso no histórico — o próximo já entra na comparação.
            </p>
          ) : (
            <>
              <p className="u-p-90" style={{ margin: 0 }}>
                {comparison.deltaScorePct !== null && comparison.deltaScorePct >= 0 ? (
                  <TrendingUp size={16} color="var(--success)" aria-hidden />
                ) : (
                  <TrendingDown size={16} color="var(--danger)" aria-hidden />
                )}{' '}
                <strong>{fmtSigned(comparison.deltaScorePct ?? 0)} p.p.</strong> de nota vs. o anterior
                {comparison.previous.sameMode ? ' do mesmo formato' : ''} (“{comparison.previous.title}”,{' '}
                {new Date(comparison.previous.createdAt).toLocaleDateString('pt-BR')}:{' '}
                {fmt(comparison.previous.scorePct)}% → {fmt(analysis.scorePct)}%).
                {comparison.isBest ? ' Melhor nota até aqui.' : ''}
              </p>
              <div
                aria-hidden
                style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 56 }}
              >
                {comparison.trend.map((point) => (
                  <div
                    key={point.id}
                    title={`${new Date(point.createdAt).toLocaleDateString('pt-BR')}: ${fmt(point.scorePct)}%`}
                    style={{
                      flex: 1,
                      minWidth: 14,
                      height: `${Math.max(6, (point.scorePct / maxTrendPct) * 100)}%`,
                      borderRadius: 4,
                      background: point.isCurrent ? 'var(--accent)' : 'var(--brand)',
                      opacity: point.isCurrent ? 1 : 0.55,
                    }}
                  />
                ))}
              </div>
              <div className="u-note-82">
                Últimos {comparison.trend.length} simulados (nota %); a barra dourada é este.
                {comparison.usedLegacyRecords
                  ? ' Inclui simulados antigos sem concurso registrado — comparação aproximada.'
                  : ''}
              </div>
              {comparison.bySubjectDelta.length > 0 && (
                <ul style={listStyle} className="u-stack-8" aria-label="Variação por disciplina">
                  {comparison.bySubjectDelta.map((item) => (
                    <li key={item.subjectId} className="u-note-82">
                      <strong>{item.shortName}</strong>: {fmt(item.currentPct, 0)}%
                      {item.deltaPct !== null
                        ? ` (${fmtSigned(item.deltaPct, 0)} p.p. vs. anterior`
                        : ' (sem anterior nesta disciplina'}
                      {item.previousAvgPct !== null
                        ? `, média anterior ${fmt(item.previousAvgPct, 0)}%)`
                        : ')'}
                    </li>
                  ))}
                </ul>
              )}
            </>
          )}
        </section>
      )}

      {/* Revisar antes do próximo */}
      {(reviewTopics.length > 0 || reviewQuestions.length > 0) && (
        <section className="card u-stack-10" aria-labelledby={`${uid}-review`}>
          <h2 id={`${uid}-review`} className="u-h-105">
            <ListChecks size={16} aria-hidden /> Revisar antes do próximo
          </h2>
          <ol style={listStyle} className="u-stack-8">
            {(reviewTopics.length > 0 ? reviewTopics : reviewQuestions.slice(0, 10)).map((item, index) => (
              <li key={`${item.kind}:${item.topicId ?? item.questionId ?? item.subjectId}`} className="u-note-82">
                <strong>
                  {index + 1}. {item.title}
                  {item.kind !== 'disciplina' ? ` (${item.subjectShortName})` : ''}
                </strong>{' '}
                — {item.reason}
                {item.wrongQuestionIds.length > 0 && item.kind === 'topico'
                  ? ` • ${item.wrongQuestionIds.length} questão(ões) para refazer`
                  : ''}
              </li>
            ))}
          </ol>
          {reviewTopics.length > 0 && reviewQuestions.length > 0 && (
            <p className="u-note-82" style={{ margin: 0 }}>
              E refazer as {reviewQuestions.length} questão(ões) errada(s)/em branco, começando pelas de
              maior peso.
            </p>
          )}
        </section>
      )}
    </div>
  );
};
