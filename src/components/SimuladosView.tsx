import React, { useEffect, useState } from 'react';
import { Award, Bookmark, CheckCircle2, Clock, ExternalLink, Flag, Play, RotateCcw, XCircle } from 'lucide-react';
import { ContestConfig, Question, SimuladoRecord, SubjectId, UserStudyState } from '../types';
import { SUBJECT_MAP } from '../data/syllabus';
import { buildSimuladoQuestions, getQuestionById, reshuffleQuestionOptions } from '../data/questionEngine';
import { PAST_EXAM_PAPERS, REAL_EXAM_QUESTIONS } from '../data/realExams';
import { QuestionImagesBlock, QuestionOptionMedia } from './QuestionMedia';

interface SimuladosViewProps {
  state: UserStudyState;
  contestConfig: ContestConfig;
  onFinishSimulado: (record: SimuladoRecord, answers: { question: Question; selectedIndex: number }[]) => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const SimuladosView: React.FC<SimuladosViewProps> = ({
  state,
  contestConfig,
  onFinishSimulado,
}) => {
  const [activeQuestions, setActiveQuestions] = useState<Question[] | null>(null);
  const [simMode, setSimMode] = useState<SimuladoRecord['mode']>('completo_80');
  const [simTitle, setSimTitle] = useState('');
  const [focusSubject, setFocusSubject] = useState<SubjectId>(contestConfig.subjects[0]?.id ?? 'direito');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selections, setSelections] = useState<Record<string, number>>({});
  const [markedForReview, setMarkedForReview] = useState<Record<string, boolean>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [finishedResult, setFinishedResult] = useState<SimuladoRecord | null>(null);

  useEffect(() => {
    if (!contestConfig.subjects.some((s) => s.id === focusSubject)) {
      setFocusSubject(contestConfig.subjects[0]?.id ?? 'direito');
    }
  }, [contestConfig, focusSubject]);

  useEffect(() => {
    if (!activeQuestions || finishedResult) return;
    const id = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [activeQuestions, finishedResult]);

  const contestSubjMap = Object.fromEntries(contestConfig.subjects.map((s) => [s.id, s]));
  const activeSubjectIds = new Set<string>(contestConfig.subjects.map((s) => s.id));
  const contestRealQuestions = REAL_EXAM_QUESTIONS.filter((q) => activeSubjectIds.has(q.subjectId));

  const wrongQuestionPool = Object.entries(state.answers)
    .filter(([, rec]) => !rec.isCorrect)
    .map(([qid]) => getQuestionById(qid, state.customQuestions))
    .filter((q): q is Question => Boolean(q));

  const startErrorsSimulado = () => {
    if (wrongQuestionPool.length === 0) return;
    const seed = Date.now() % 100000;
    const shuffled = [...wrongQuestionPool]
      .sort(() => Math.random() - 0.5)
      .slice(0, 30)
      .map((q, idx) => reshuffleQuestionOptions(q, seed + idx * 97));
    setSimMode('rapido_20');
    setSimTitle(`Simulado Só de Erros (${shuffled.length} Questões)`);
    setActiveQuestions(shuffled);
    setCurrentIdx(0);
    setSelections({});
    setMarkedForReview({});
    setElapsedSec(0);
    setFinishedResult(null);
  };

  const startRealExamSimulado = () => {
    const pool = contestRealQuestions.length > 0 ? contestRealQuestions : REAL_EXAM_QUESTIONS;
    setSimMode('rapido_20');
    setSimTitle(`Caderno de Provas Reais — ${contestConfig.name} (${pool.length} Questões)`);
    setActiveQuestions(pool);
    setCurrentIdx(0);
    setSelections({});
    setMarkedForReview({});
    setElapsedSec(0);
    setFinishedResult(null);
  };

  const startSimulado = (mode: SimuladoRecord['mode']) => {
    const qs = buildSimuladoQuestions(
      mode,
      state.customQuestions,
      mode === 'materia' ? focusSubject : undefined,
      contestConfig.subjects
    );
    const title =
      mode === 'completo_80'
        ? `Simulado Oficial ${contestConfig.name} (${qs.length} Questões)`
        : mode === 'meio_40'
          ? `Meio Simulado ${contestConfig.name} (${qs.length} Questões)`
          : mode === 'rapido_20'
            ? `Simulado Rápido Geral (${qs.length} Questões)`
            : `Simulado Focado — ${(contestSubjMap[focusSubject] ?? SUBJECT_MAP[focusSubject]).shortName}`;
    setSimMode(mode);
    setSimTitle(title);
    setActiveQuestions(qs);
    setCurrentIdx(0);
    setSelections({});
    setMarkedForReview({});
    setElapsedSec(0);
    setFinishedResult(null);
  };

  const handleFinish = () => {
    if (!activeQuestions) return;
    let geraisCorrect = 0;
    let geraisTotal = 0;
    let espCorrect = 0;
    let espTotal = 0;
    let score = 0;
    let maxScore = 0;
    const bySubject: SimuladoRecord['bySubject'] = {};
    const answerPairs: { question: Question; selectedIndex: number }[] = [];

    for (const q of activeQuestions) {
      const subj = contestSubjMap[q.subjectId] ?? SUBJECT_MAP[q.subjectId];
      const sel = selections[q.id];
      const ok = sel === q.correctIndex;
      maxScore += subj.weight;
      if (!bySubject[q.subjectId]) bySubject[q.subjectId] = { correct: 0, total: 0 };
      bySubject[q.subjectId]!.total += 1;

      if (subj.module === 'gerais') {
        geraisTotal += 1;
        if (ok) {
          geraisCorrect += 1;
          score += subj.weight;
        }
      } else {
        espTotal += 1;
        if (ok) {
          espCorrect += 1;
          score += subj.weight;
        }
      }
      if (ok) bySubject[q.subjectId]!.correct += 1;
      if (sel !== undefined) answerPairs.push({ question: q, selectedIndex: sel });
    }

    const passedGerais = geraisTotal === 0 || geraisCorrect >= Math.ceil((geraisTotal * contestConfig.minGeraisPct) / 100);
    const passedEsp = espTotal === 0 || espCorrect >= Math.ceil((espTotal * contestConfig.minEspecificosPct) / 100);

    const record: SimuladoRecord = {
      id: `SIM-${Date.now()}`,
      title: simTitle,
      mode: simMode,
      createdAt: Date.now(),
      durationSec: elapsedSec,
      totalQuestions: activeQuestions.length,
      geraisCorrect,
      geraisTotal,
      especificosCorrect: espCorrect,
      especificosTotal: espTotal,
      score: Math.round(score * 100) / 100,
      maxScore: Math.round(maxScore * 100) / 100,
      passedCutoff: passedGerais && passedEsp,
      bySubject,
    };

    setFinishedResult(record);
    onFinishSimulado(record, answerPairs);
  };

  const formatDuration = (sec: number) => {
    const safe = Math.max(0, sec);
    const h = Math.floor(safe / 3600);
    const m = Math.floor((safe % 3600) / 60);
    const s = safe % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Tela inicial de seleção de simulado
  if (!activeQuestions) {
    const geraisCount = contestConfig.subjects.filter((s) => s.module === 'gerais').reduce((a, s) => a + s.examQuestions, 0);
    const espCount = contestConfig.subjects.filter((s) => s.module === 'especificos').reduce((a, s) => a + s.examQuestions, 0);
    const halfCount = Math.round(contestConfig.totalQuestions / 2);
    const distSummary = contestConfig.subjects.map((s) => `${s.examQuestions} ${s.shortName}`).join(', ');
    const relatedPapers = PAST_EXAM_PAPERS.filter((p) => p.contestIds.includes(contestConfig.id));
    const displayPapers = relatedPapers.length > 0 ? relatedPapers : PAST_EXAM_PAPERS.slice(0, 4);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div className="card">
          <h1 style={{ margin: '0 0 6px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={20} color="var(--brand)" /> Simulados Oficiais &amp; Provas Reais — {contestConfig.name}
          </h1>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--muted)' }}>
            Distribuição oficial: <strong>{geraisCount} Gerais (mín. {contestConfig.minGeraisPct}%)</strong> +{' '}
            <strong>{espCount} Específicos (mín. {contestConfig.minEspecificosPct}%)</strong> = <strong>{contestConfig.maxScore} pontos</strong> • Duração:{' '}
            <strong>{Math.floor(contestConfig.durationMin / 60)}h{String(contestConfig.durationMin % 60).padStart(2, '0')}</strong>.
          </p>
        </div>

        <div className="grid-2">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="tag" style={{ alignSelf: 'flex-start', color: 'var(--brand)' }}>Padrão Completo do Edital</span>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>
              Prova Completa {contestConfig.name.split('—')[0].trim()} ({contestConfig.totalQuestions} Questões)
            </h2>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
              {distSummary}.
            </p>
            <button type="button" className="btn btn-primary" style={{ marginTop: 'auto' }} onClick={() => startSimulado('completo_80')}>
              <Play size={16} /> Iniciar Simulado Completo ({contestConfig.totalQuestions}q)
            </button>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="tag" style={{ alignSelf: 'flex-start', color: 'var(--accent)' }}>★ Questões Oficiais Anteriores</span>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>
              Caderno de Provas Reais ({contestRealQuestions.length || REAL_EXAM_QUESTIONS.length} Questões Reais)
            </h2>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
              Questões reais cobradas em provas anteriores da <strong>FGV, FCC, Cebraspe, Cesgranrio e IBFC</strong> com gabarito comentado.
            </p>
            <button type="button" className="btn btn-primary" style={{ marginTop: 'auto' }} onClick={startRealExamSimulado}>
              <Play size={16} /> Resolver Provas Reais
            </button>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="tag" style={{ alignSelf: 'flex-start' }}>Treino Intermediário</span>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Meio Simulado Proporcional ({halfCount} Questões)</h2>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
              Metade proporcional das {contestConfig.subjects.length} matérias com os pesos exatos do edital ({contestConfig.banca}).
            </p>
            <button type="button" className="btn" style={{ marginTop: 'auto' }} onClick={() => startSimulado('meio_40')}>
              <Play size={16} /> Iniciar Meio Simulado ({halfCount}q)
            </button>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <span className="tag" style={{ alignSelf: 'flex-start' }}>Ataque a Pontos Fracos</span>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Simulado Focado por Disciplina (20 Questões)</h2>
            <select
              className="select"
              value={focusSubject}
              onChange={(e) => setFocusSubject(e.target.value as SubjectId)}
              aria-label="Escolher disciplina do simulado focado"
            >
              {contestConfig.subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <button type="button" className="btn" style={{ marginTop: 'auto' }} onClick={() => startSimulado('materia')}>
              <Play size={16} /> Iniciar Simulado da Matéria (20q)
            </button>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10, borderColor: wrongQuestionPool.length > 0 ? 'var(--danger)' : undefined }}>
            <span className="tag" style={{ alignSelf: 'flex-start', color: 'var(--danger)' }}>Revisão Direcionada</span>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Simulado Só de Erros ({wrongQuestionPool.length} Disponíveis)</h2>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
              Gera uma prova cronometrada apenas com as questões que você errou, já com alternativas reembaralhadas para treinar sem vício de gabarito.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              style={{ marginTop: 'auto' }}
              disabled={wrongQuestionPool.length === 0}
              onClick={startErrorsSimulado}
            >
              <Play size={16} /> {wrongQuestionPool.length > 0 ? `Treinar Erros (${Math.min(30, wrongQuestionPool.length)}q)` : 'Nenhum erro pendente ainda'}
            </button>
          </div>
        </div>

        {/* Cadernos Oficiais de Provas Reais (PDF + Gabarito) */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Provas Reais Anteriores em PDF (Bancas Oficiais)</h2>
          <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--muted)' }}>
            Baixe os cadernos originais e gabaritos oficiais e, se quiser, importe o PDF na aba <strong>Estudar → PDFs Offline</strong> para ler sem internet.
          </p>
          <div className="grid-2">
            {displayPapers.map((p) => (
              <div key={p.id} className="subject-row-card">
                <div className="header-top-row">
                  <strong style={{ fontSize: '0.88rem' }}>{p.title}</strong>
                  <span className="tag">{p.banca} • {p.ano}</span>
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                  {p.orgao} • {p.cargo} ({p.escolaridade})
                </div>
                <a href={p.provaUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm" style={{ alignSelf: 'flex-start', marginTop: 4 }}>
                  <ExternalLink size={13} /> Baixar Prova &amp; Gabarito
                </a>
              </div>
            ))}
          </div>
        </div>

        {state.simulados.length > 0 && (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: '1.05rem' }}>Seus Simulados Anteriores ({state.simulados.length})</h2>
            <div style={{ display: 'grid', gap: 8 }}>
              {state.simulados.slice(0, 10).map((s) => (
                <div
                  key={s.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid var(--border)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{s.title}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                      {new Date(s.createdAt).toLocaleString('pt-BR')} • Duração: {formatDuration(s.durationSec)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <strong className="tabular">{s.score.toFixed(1)} / {s.maxScore.toFixed(1)} pts</strong>
                    <span
                      className="tag"
                      style={{
                        color: s.passedCutoff ? 'var(--success)' : 'var(--danger)',
                        background: s.passedCutoff
                          ? 'color-mix(in srgb, var(--success) 12%, transparent)'
                          : 'color-mix(in srgb, var(--danger) 12%, transparent)',
                      }}
                    >
                      {s.passedCutoff ? 'Aprovado no Corte' : 'Abaixo do Corte'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Resultado pós-simulado com gabarito comentado
  if (finishedResult) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card hero-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
            <div>
              <span className="tag" style={{ background: 'rgb(255 255 255 / 0.16)', color: '#fff' }}>
                Resultado Salvo na Conta
              </span>
              <h1 style={{ margin: '8px 0 4px', fontSize: '1.4rem' }}>{finishedResult.title}</h1>
              <div className="muted-on-hero" style={{ fontSize: '0.9rem' }}>
                Tempo total: {formatDuration(finishedResult.durationSec)} •{' '}
                Gerais: {finishedResult.geraisCorrect}/{finishedResult.geraisTotal} •{' '}
                Específicos: {finishedResult.especificosCorrect}/{finishedResult.especificosTotal}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="stat-value tabular" style={{ color: '#f7d16c' }}>
                {finishedResult.score.toFixed(1)} / {finishedResult.maxScore.toFixed(1)} pts
              </div>
              <div style={{ fontWeight: 700, marginTop: 4, color: finishedResult.passedCutoff ? '#6ee7b7' : '#fca5a5' }}>
                {finishedResult.passedCutoff ? 'APROVADO NO CRITÉRIO DE CORTE DO EDITAL' : 'ABAIXO DO MÍNIMO ELIMINATÓRIO'}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
            <button type="button" className="btn" style={{ background: '#fff', color: '#071b2e' }} onClick={() => setActiveQuestions(null)}>
              <RotateCcw size={15} /> Voltar aos Simulados
            </button>
          </div>
        </div>

        <div className="card">
          <h2 style={{ margin: '0 0 12px', fontSize: '1.05rem' }}>Revisão Comentada do Simulado</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {activeQuestions.map((q, idx) => {
              const sel = selections[q.id];
              const ok = sel === q.correctIndex;
              return (
                <div key={q.id} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                    <span className="tag">
                      #{idx + 1} • {SUBJECT_MAP[q.subjectId].shortName} • {q.id}
                    </span>
                    {ok ? (
                      <span style={{ color: 'var(--success)', fontWeight: 700, fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <CheckCircle2 size={15} /> Correta ({LETTERS[q.correctIndex]})
                      </span>
                    ) : (
                      <span style={{ color: 'var(--danger)', fontWeight: 700, fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <XCircle size={15} /> Marcada: {sel !== undefined ? LETTERS[sel] : 'Branco'} • Gabarito: {LETTERS[q.correctIndex]}
                      </span>
                    )}
                  </div>
                  <p style={{ margin: '0 0 8px', fontSize: '0.92rem', fontWeight: 500 }}>{q.statement}</p>
                  <QuestionImagesBlock images={q.images} label={q.id} lazy />
                  <div className="explanation-box" style={{ marginTop: 6 }}>
                    <strong>Comentário:</strong> {q.explanation}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Execução ativa do simulado
  const q = activeQuestions[currentIdx];
  const subj = SUBJECT_MAP[q.subjectId];
  const answeredCount = Object.keys(selections).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <div style={{ fontWeight: 800 }}>{simTitle}</div>
          <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
            Questão {currentIdx + 1} de {activeQuestions.length} • Respondidas: {answeredCount}/{activeQuestions.length}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {(() => {
            const minPerQ = state.settings?.simuladoMinutesPerQuestion ?? 3;
            const totalLimitSec =
              simMode === 'completo_80'
                ? contestConfig.durationMin * 60
                : Math.round(activeQuestions.length * minPerQ * 60);
            const remainingSec = Math.max(0, totalLimitSec - elapsedSec);
            const isLow = remainingSec <= Math.min(900, Math.round(totalLimitSec * 0.15));
            return (
              <span
                className="pill tabular"
                style={{ color: isLow ? 'var(--danger)' : undefined }}
                title={
                  simMode === 'completo_80'
                    ? 'Cronômetro oficial regressivo do edital'
                    : `Meta regressiva: ${minPerQ} min/questão (${activeQuestions.length}q)`
                }
              >
                <Clock size={14} /> Restante: {formatDuration(remainingSec)}
              </span>
            );
          })()}
          <button type="button" className="btn btn-success btn-sm" onClick={handleFinish}>
            <Flag size={14} /> Finalizar e Corrigir
          </button>
        </div>
      </div>

      {/* Cartão-Resposta Rápido (com marcação de revisão) */}
      <div className="card" style={{ padding: '12px 14px', display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, fontSize: '0.78rem', color: 'var(--muted)' }}>
          <span>Cartão-Resposta ({answeredCount}/{activeQuestions.length} respondidas)</span>
          <button
            type="button"
            className={`btn btn-sm ${markedForReview[q.id] ? 'btn-primary' : ''}`}
            onClick={() => setMarkedForReview((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
          >
            <Bookmark size={13} /> {markedForReview[q.id] ? 'Marcada p/ Revisar' : 'Marcar p/ Revisar'}
          </button>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {activeQuestions.map((item, idx) => {
            const isAns = selections[item.id] !== undefined;
            const isCur = idx === currentIdx;
            const isRev = Boolean(markedForReview[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                className="btn btn-sm tabular"
                style={{
                  minWidth: 36,
                  padding: '4px 6px',
                  background: isCur
                    ? 'var(--brand)'
                    : isRev
                      ? 'color-mix(in srgb, var(--accent) 22%, transparent)'
                      : isAns
                        ? 'color-mix(in srgb, var(--success) 18%, transparent)'
                        : 'var(--surface)',
                  color: isCur ? 'var(--brand-contrast)' : 'var(--text)',
                  borderColor: isCur ? 'var(--brand)' : isRev ? 'var(--accent)' : isAns ? 'var(--success)' : 'var(--border)',
                }}
                onClick={() => setCurrentIdx(idx)}
              >
                {idx + 1}{isRev ? '⚑' : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* Questão atual */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="tag" style={{ background: `color-mix(in srgb, ${subj.color} 15%, transparent)`, color: subj.color }}>
            {subj.name} (peso {subj.weight.toFixed(1)})
          </span>
          <span className="tag">{q.topicTitle}</span>
        </div>

        <p style={{ margin: 0, fontSize: '1rem', fontWeight: 500, lineHeight: 1.6 }}>
          <strong>{currentIdx + 1}.</strong> {q.statement}
        </p>

        <QuestionImagesBlock images={q.images} label={q.id} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {q.options.map((opt, idx) => {
            const optImg = q.optionImages?.[idx];
            return (
              <button
                key={idx}
                type="button"
                className={`option-btn ${selections[q.id] === idx ? 'selected' : ''}`}
                onClick={() => setSelections((prev) => ({ ...prev, [q.id]: idx }))}
              >
                <span className="option-letter">{LETTERS[idx]}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span>{opt}</span>
                  {optImg && (
                    <QuestionOptionMedia src={optImg} alt={`Figura da alternativa ${LETTERS[idx]} da questão ${q.id}`} />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
          <button
            type="button"
            className="btn"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          >
            Anterior
          </button>
          {currentIdx + 1 < activeQuestions.length ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setCurrentIdx((i) => Math.min(activeQuestions.length - 1, i + 1))}
            >
              Próxima Questão
            </button>
          ) : (
            <button type="button" className="btn btn-success" onClick={handleFinish}>
              <Flag size={15} /> Encerrar e Ver Resultado
            </button>
          )}
        </div>
      </div>

      <div style={{ fontSize: '0.78rem', color: 'var(--muted)', textAlign: 'center' }}>
        Referência do concurso ativo: {contestConfig.name} • Banca {contestConfig.banca} ({contestConfig.totalQuestions} questões • {contestConfig.maxScore} pontos).
      </div>
    </div>
  );
};
