import React, { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Clock, FileEdit, Pause, Play, RotateCcw, Save, Trash2 } from 'lucide-react';
import { ContestConfig, EssayDraft, UserStudyState } from '../types';
import { ESSAY_PROMPTS } from '../data/syllabus';

interface EssayViewProps {
  state: UserStudyState;
  contestConfig: ContestConfig;
  onSaveEssay: (draft: EssayDraft) => void;
  onDeleteEssay: (id: string) => void;
}

const ESSAY_DRAFT_KEY = 'concursos_essay_draft_v1';

export const EssayView: React.FC<EssayViewProps> = ({
  state,
  contestConfig,
  onSaveEssay,
  onDeleteEssay,
}) => {
  const isEnemRubric =
    contestConfig.id === 'enem-2026' || contestConfig.discursivaMaxPoints >= 1000;
  const activePrompts = contestConfig.essayPrompts?.length ? contestConfig.essayPrompts : ESSAY_PROMPTS;

  const [selectedPromptId, setSelectedPromptId] = useState(activePrompts[0].id);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [text, setText] = useState(() => {
    try {
      const raw = localStorage.getItem(ESSAY_DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { text?: string };
        return parsed.text ?? '';
      }
    } catch {
      // ignore
    }
    return '';
  });
  const [abordagem, setAbordagem] = useState(17);
  const [progressao, setProgressao] = useState(17);
  const [vocabulario, setVocabulario] = useState(5.4);
  const [normaCulta, setNormaCulta] = useState(9.6);

  // ENEM 5 Competências (0..200, passo 40)
  const [c1, setC1] = useState(160);
  const [c2, setC2] = useState(160);
  const [c3, setC3] = useState(160);
  const [c4, setC4] = useState(160);
  const [c5, setC5] = useState(160);

  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [draftSavedAt, setDraftSavedAt] = useState<number | null>(null);
  const [essaySecLeft, setEssaySecLeft] = useState(60 * 60);
  const [essayRunning, setEssayRunning] = useState(false);

  useEffect(() => {
    if (!essayRunning) return;
    const id = window.setInterval(() => {
      setEssaySecLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [essayRunning]);

  useEffect(() => {
    if (!activePrompts.some((p) => p.id === selectedPromptId)) {
      setSelectedPromptId(activePrompts[0].id);
    }
  }, [activePrompts, selectedPromptId]);

  // Auto-save draft to localStorage
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        if (text.trim()) {
          localStorage.setItem(
            ESSAY_DRAFT_KEY,
            JSON.stringify({ promptId: selectedPromptId, text, updatedAt: Date.now() })
          );
          setDraftSavedAt(Date.now());
        } else {
          localStorage.removeItem(ESSAY_DRAFT_KEY);
          setDraftSavedAt(null);
        }
      } catch {
        // ignore
      }
    }, 600);
    return () => window.clearTimeout(id);
  }, [text, selectedPromptId]);

  const prompt = activePrompts.find((p) => p.id === selectedPromptId) ?? activePrompts[0];

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    const explicitLines = trimmed ? trimmed.split(/\r?\n/).length : 0;
    const estHandwrittenLines = trimmed ? Math.max(explicitLines, Math.ceil(words / 11)) : 0;

    const fgvTotal = Math.round((abordagem + progressao + vocabulario + normaCulta) * 10) / 10;
    const enemTotal = c1 + c2 + c3 + c4 + c5;

    const lower = trimmed.toLowerCase();
    const paragraphList = trimmed
      ? trimmed.split(/\n\s*\n/).map((p) => p.trim()).filter((p) => p.length > 0)
      : [];
    const paragraphs = paragraphList.length;

    const sentences = trimmed
      ? trimmed.split(/[.!?]+/).map((s) => s.trim()).filter((s) => s.length > 4)
      : [];
    const sentenceCount = sentences.length;
    const avgWordsPerSentence = sentenceCount > 0 ? Math.round(words / sentenceCount) : 0;

    const connectives = [
      'portanto', 'contudo', 'entretanto', 'todavia', 'além disso', 'ademais',
      'logo', 'assim', 'embora', 'conquanto', 'visto que', 'dessa forma', 'nesse sentido', 'diante disso',
      'por conseguinte', 'outrossim', 'sob essa ótica', 'em síntese',
    ];
    const usedConnectives = connectives.filter((c) => lower.includes(c));
    const stopWords = new Set(['para', 'como', 'mais', 'sobre', 'entre', 'pelo', 'pela', 'seus', 'suas', 'essa', 'esse', 'isso', 'este', 'esta', 'onde', 'qual', 'pode', 'deve', 'sido']);
    const freq: Record<string, number> = {};
    for (const w of lower.replace(/[^a-zà-ú\s]/g, ' ').split(/\s+/)) {
      if (w.length >= 4 && !stopWords.has(w)) freq[w] = (freq[w] ?? 0) + 1;
    }
    const repeatedWords = Object.entries(freq)
      .filter(([, count]) => count >= 4)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    return {
      words,
      estHandwrittenLines,
      fgvTotal,
      enemTotal,
      paragraphs,
      sentenceCount,
      avgWordsPerSentence,
      usedConnectives,
      repeatedWords,
      hasIntro: paragraphs >= 1,
      hasD1: paragraphs >= 2,
      hasD2: paragraphs >= 3,
      hasConclusao: paragraphs >= 4,
    };
  }, [text, abordagem, progressao, vocabulario, normaCulta, c1, c2, c3, c4, c5]);

  const handleSave = () => {
    if (!text.trim()) return;
    const draft: EssayDraft = isEnemRubric
      ? {
          id: editingId || `ESS-${Date.now()}`,
          promptId: prompt.id,
          promptTitle: prompt.title,
          text,
          lineCount: stats.estHandwrittenLines,
          scores: {
            abordagem: Math.round(((c2 / 200) * 21) * 10) / 10,
            progressao: Math.round((((c3 + c4) / 400) * 21) * 10) / 10,
            vocabulario: Math.round(((c5 / 200) * 6) * 10) / 10,
            normaCulta: Math.round(((c1 / 200) * 12) * 10) / 10,
          },
          enemScores: { c1, c2, c3, c4, c5 },
          rubricType: 'enem',
          totalScore: stats.enemTotal,
          updatedAt: Date.now(),
        }
      : {
          id: editingId || `ESS-${Date.now()}`,
          promptId: prompt.id,
          promptTitle: prompt.title,
          text,
          lineCount: stats.estHandwrittenLines,
          scores: { abordagem, progressao, vocabulario, normaCulta },
          rubricType: 'fgv',
          totalScore: stats.fgvTotal,
          updatedAt: Date.now(),
        };
    onSaveEssay(draft);
    setEditingId(draft.id);
    setSavedNotice('Redação salva offline e pronta para sincronizar na sua conta GitHub!');
    window.setTimeout(() => setSavedNotice(null), 3500);
  };

  const handleLoadDraft = (d: EssayDraft) => {
    setEditingId(d.id);
    setSelectedPromptId(d.promptId);
    setText(d.text);
    setAbordagem(d.scores.abordagem);
    setProgressao(d.scores.progressao);
    setVocabulario(d.scores.vocabulario);
    setNormaCulta(d.scores.normaCulta);
    if (d.enemScores) {
      setC1(d.enemScores.c1);
      setC2(d.enemScores.c2);
      setC3(d.enemScores.c3);
      setC4(d.enemScores.c4);
      setC5(d.enemScores.c5);
    }
  };

  const handleNew = () => {
    setEditingId(null);
    setText('');
    try {
      localStorage.removeItem(ESSAY_DRAFT_KEY);
    } catch {
      // ignore
    }
    setDraftSavedAt(null);
  };

  const lineStatus =
    stats.estHandwrittenLines === 0
      ? 'Escreva entre 20 e 30 linhas'
      : stats.estHandwrittenLines < 20
        ? `Abaixo do mínimo (${stats.estHandwrittenLines}/20 linhas)`
        : stats.estHandwrittenLines > 30
          ? `Acima do limite (${stats.estHandwrittenLines}/30 linhas)`
          : `Faixa ideal (${stats.estHandwrittenLines} linhas)`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card">
        <h1 style={{ margin: '0 0 6px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <FileEdit size={20} color="var(--brand)" /> Oficina de Redação — {contestConfig.name}
        </h1>
        <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
          {isEnemRubric
            ? 'Padrão ENEM (5 Competências × 200 pts = 1000 pontos): texto dissertativo-argumentativo de 7 a 30 linhas com proposta de intervenção.'
            : contestConfig.hasDiscursiva
              ? `Prova Discursiva (${contestConfig.banca}): texto dissertativo-argumentativo de 20 a 30 linhas com grade de autoavaliação por critérios.`
              : `Este concurso (${contestConfig.name}) possui apenas Prova Objetiva — use esta oficina para treinar redação discursiva para outros editais (TJ-MA, BCB, Tribunais).`}
        </p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        {/* Editor */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <label style={{ display: 'grid', gap: 6, fontSize: '0.85rem', fontWeight: 700 }}>
            Tema Proposto ({contestConfig.banca} • {contestConfig.name})
            <select
              className="select"
              value={selectedPromptId}
              onChange={(e) => setSelectedPromptId(e.target.value)}
            >
              {activePrompts.map((p) => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
            </select>
          </label>

          <div className="callout-box" style={{ fontSize: '0.85rem' }}>
            <strong>Proposta:</strong>{' '}
            {'context' in prompt ? String((prompt as { context: string }).context) : `${prompt.theme} — ${prompt.guidance}`}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, fontSize: '0.82rem' }}>
            <span
              className="tag"
              style={{
                color:
                  stats.estHandwrittenLines >= 20 && stats.estHandwrittenLines <= 30
                    ? 'var(--success)'
                    : stats.estHandwrittenLines > 30
                      ? 'var(--danger)'
                      : 'var(--warning)',
              }}
            >
              {lineStatus}
            </span>
            <div className="btn-row">
              <span className="tag tabular">
                <Clock size={12} /> {String(Math.floor(essaySecLeft / 60)).padStart(2, '0')}:
                {String(essaySecLeft % 60).padStart(2, '0')}
              </span>
              <button type="button" className="btn btn-sm" onClick={() => setEssayRunning((r) => !r)} aria-label="Iniciar ou pausar cronômetro de redação">
                {essayRunning ? <Pause size={12} /> : <Play size={12} />}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setEssayRunning(false);
                  setEssaySecLeft(60 * 60);
                }}
                aria-label="Reiniciar cronômetro"
              >
                <RotateCcw size={12} />
              </button>
              <span className="tag tabular">{stats.words} palavras</span>
            </div>
          </div>

          <div className="progress-track" style={{ height: 6 }} title="Régua de linhas (meta: 20 a 30 linhas)">
            <div
              className="progress-fill"
              style={{
                width: `${Math.min(100, Math.round((stats.estHandwrittenLines / 30) * 100))}%`,
                background:
                  stats.estHandwrittenLines >= 20 && stats.estHandwrittenLines <= 30
                    ? 'var(--success)'
                    : stats.estHandwrittenLines > 30
                      ? 'var(--danger)'
                      : 'var(--warning)',
              }}
            />
          </div>

          <textarea
            className="textarea"
            rows={15}
            style={{ lineHeight: 1.7, fontSize: '0.94rem' }}
            placeholder="Redija aqui sua dissertação argumentativa (Introdução, Desenvolvimento 1, Desenvolvimento 2 e Conclusão)..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <div className="btn-row">
              <button type="button" className="btn btn-primary" onClick={handleSave} disabled={!text.trim()}>
                <Save size={15} /> Salvar Redação na Conta
              </button>
              <button type="button" className="btn" onClick={handleNew}>
                Nova Redação
              </button>
            </div>
            {draftSavedAt && (
              <span style={{ fontSize: '0.74rem', color: 'var(--muted)' }}>
                Rascunho salvo automaticamente
              </span>
            )}
          </div>

          {savedNotice && (
            <div style={{ color: 'var(--success)', fontWeight: 600, fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={15} /> {savedNotice}
            </div>
          )}

          {text.trim().length > 20 && (
            <div className="callout-box" style={{ display: 'grid', gap: 8, fontSize: '0.82rem' }}>
              <strong>Analisador Offline de Redação</strong>
              <div>
                Parágrafos: <strong>{stats.paragraphs}</strong> (ideal: 4) • Frases: <strong>{stats.sentenceCount}</strong> •
                Média: <strong>{stats.avgWordsPerSentence} palavras/frase</strong>
                {stats.avgWordsPerSentence > 35 && (
                  <span style={{ color: 'var(--warning)', fontWeight: 600 }}> (frases muito longas — considere dividir!)</span>
                )}
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className="tag" style={{ color: stats.hasIntro ? 'var(--success)' : 'var(--muted)' }}>
                  {stats.hasIntro ? '✓' : '○'} Introdução
                </span>
                <span className="tag" style={{ color: stats.hasD1 ? 'var(--success)' : 'var(--muted)' }}>
                  {stats.hasD1 ? '✓' : '○'} Desenv. 1
                </span>
                <span className="tag" style={{ color: stats.hasD2 ? 'var(--success)' : 'var(--muted)' }}>
                  {stats.hasD2 ? '✓' : '○'} Desenv. 2
                </span>
                <span className="tag" style={{ color: stats.hasConclusao ? 'var(--success)' : 'var(--muted)' }}>
                  {stats.hasConclusao ? '✓' : '○'} Conclusão
                </span>
              </div>
              <div>
                Conectivos detectados: <strong>{stats.usedConnectives.length}</strong>{' '}
                {stats.usedConnectives.length > 0
                  ? `(${stats.usedConnectives.slice(0, 6).join(', ')})`
                  : '(use conectivos como "portanto", "contudo", "além disso")'}
              </div>
              {stats.repeatedWords.length > 0 && (
                <div style={{ color: 'var(--warning)' }}>
                  Palavras muito repetidas:{' '}
                  {stats.repeatedWords.map(([w, c]) => `${w} (${c}x)`).join(', ')} — considere usar sinônimos.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Grade de Autoavaliação (Nativa ENEM 1000 ou FGV/Concursos 60) + Histórico */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {isEnemRubric ? (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <h2 style={{ margin: 0, fontSize: '1.02rem' }}>
                  Grade Oficial ENEM (5 Competências)
                </h2>
                <span
                  className="tag tabular"
                  style={{
                    fontSize: '0.92rem',
                    color: stats.enemTotal >= 760 ? 'var(--success)' : stats.enemTotal >= 520 ? 'var(--warning)' : 'var(--danger)',
                  }}
                >
                  {stats.enemTotal} / 1000 pts
                </span>
              </div>

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem' }}>
                <span>C1 — Domínio da Norma Culta: <strong>{c1}</strong> / 200</span>
                <input type="range" min={0} max={200} step={40} value={c1} onChange={(e) => setC1(Number(e.target.value))} />
              </label>

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem' }}>
                <span>C2 — Compreensão do Tema &amp; Repertório: <strong>{c2}</strong> / 200</span>
                <input type="range" min={0} max={200} step={40} value={c2} onChange={(e) => setC2(Number(e.target.value))} />
              </label>

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem' }}>
                <span>C3 — Argumentação &amp; Projeto de Texto: <strong>{c3}</strong> / 200</span>
                <input type="range" min={0} max={200} step={40} value={c3} onChange={(e) => setC3(Number(e.target.value))} />
              </label>

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem' }}>
                <span>C4 — Coesão Textual (Conectivos): <strong>{c4}</strong> / 200</span>
                <input type="range" min={0} max={200} step={40} value={c4} onChange={(e) => setC4(Number(e.target.value))} />
              </label>

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem' }}>
                <span>C5 — Proposta de Intervenção (5 elementos): <strong>{c5}</strong> / 200</span>
                <input type="range" min={0} max={200} step={40} value={c5} onChange={(e) => setC5(Number(e.target.value))} />
              </label>
            </div>
          ) : (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {(() => {
                const targetMax = contestConfig.hasDiscursiva && contestConfig.discursivaMaxPoints > 0
                  ? contestConfig.discursivaMaxPoints
                  : 60;
                const scaledScore = Math.round(((stats.fgvTotal / 60) * targetMax) * 10) / 10;
                const minPass = Math.round(targetMax * 0.5 * 10) / 10;
                return (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                    <h2 style={{ margin: 0, fontSize: '1.02rem' }}>
                      Grade de Avaliação — {contestConfig.banca}
                    </h2>
                    <span
                      className="tag tabular"
                      style={{
                        fontSize: '0.9rem',
                        color: scaledScore >= minPass ? 'var(--success)' : 'var(--danger)',
                      }}
                    >
                      {scaledScore.toFixed(1)} / {targetMax} pts ({scaledScore >= minPass ? 'Acima de 50%' : `Abaixo de ${minPass}`})
                    </span>
                  </div>
                );
              })()}

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem' }}>
                <span>Parte 1A — Abordagem do Tema (0 a 21 pts base): <strong>{abordagem}</strong></span>
                <input type="range" min={0} max={21} step={0.5} value={abordagem} onChange={(e) => setAbordagem(Number(e.target.value))} />
              </label>

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem' }}>
                <span>Parte 1B — Progressão Textual / Coesão (0 a 21 pts base): <strong>{progressao}</strong></span>
                <input type="range" min={0} max={21} step={0.5} value={progressao} onChange={(e) => setProgressao(Number(e.target.value))} />
              </label>

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem' }}>
                <span>Parte 2A — Seleção Vocabular (6 pts base, -0,6/erro): <strong>{vocabulario.toFixed(1)}</strong></span>
                <input type="range" min={0} max={6} step={0.6} value={vocabulario} onChange={(e) => setVocabulario(Number(e.target.value))} />
              </label>

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem' }}>
                <span>Parte 2B — Norma Culta (12 pts base, -1,2/erro): <strong>{normaCulta.toFixed(1)}</strong></span>
                <input type="range" min={0} max={12} step={1.2} value={normaCulta} onChange={(e) => setNormaCulta(Number(e.target.value))} />
              </label>
            </div>
          )}

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: '1.02rem' }}>Redações Salvas ({state.essays.length})</h2>
            {state.essays.length === 0 ? (
              <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                Nenhuma redação salva ainda. Escreva sua primeira discursiva e acompanhe sua evolução até a prova!
              </div>
            ) : (
              state.essays.map((d) => {
                const isEnemDraft = d.rubricType === 'enem' || d.totalScore > 100;
                return (
                  <div
                    key={d.id}
                    style={{
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      padding: '10px 12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => handleLoadDraft(d)}
                      style={{
                        border: 0,
                        background: 'transparent',
                        textAlign: 'left',
                        cursor: 'pointer',
                        flex: 1,
                        padding: 0,
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{d.promptTitle}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>
                        {new Date(d.updatedAt).toLocaleDateString('pt-BR')} • {d.lineCount} linhas •{' '}
                        <strong>
                          {isEnemDraft ? `${Math.round(d.totalScore)}/1000 pts (ENEM)` : `${d.totalScore.toFixed(1)}/60 pts`}
                        </strong>
                      </div>
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => onDeleteEssay(d.id)}
                      aria-label="Excluir redação"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
