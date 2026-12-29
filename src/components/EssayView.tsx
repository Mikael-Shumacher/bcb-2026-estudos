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

export const EssayView: React.FC<EssayViewProps> = ({
  state,
  contestConfig,
  onSaveEssay,
  onDeleteEssay,
}) => {
  const activePrompts = contestConfig.essayPrompts?.length ? contestConfig.essayPrompts : ESSAY_PROMPTS;
  const [selectedPromptId, setSelectedPromptId] = useState(activePrompts[0].id);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [abordagem, setAbordagem] = useState(17);
  const [progressao, setProgressao] = useState(17);
  const [vocabulario, setVocabulario] = useState(5.4);
  const [normaCulta, setNormaCulta] = useState(9.6);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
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

  const prompt = activePrompts.find((p) => p.id === selectedPromptId) ?? activePrompts[0];

  const stats = useMemo(() => {
    const trimmed = text.trim();
    const words = trimmed ? trimmed.split(/\s+/).length : 0;
    // Estimativa realista de linhas manuscritas (~11 palavras por linha ou quebras explícitas)
    const explicitLines = trimmed ? trimmed.split(/\r?\n/).length : 0;
    const estHandwrittenLines = trimmed ? Math.max(explicitLines, Math.ceil(words / 11)) : 0;
    const totalScore = Math.round((abordagem + progressao + vocabulario + normaCulta) * 10) / 10;

    // Analisador offline de estrutura dissertativa
    const lower = trimmed.toLowerCase();
    const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length : 0;
    const connectives = [
      'portanto', 'contudo', 'entretanto', 'todavia', 'além disso', 'ademais',
      'logo', 'assim', 'embora', 'conquanto', 'visto que', 'dessa forma', 'nesse sentido', 'diante disso',
    ];
    const usedConnectives = connectives.filter((c) => lower.includes(c));
    const stopWords = new Set(['para', 'como', 'mais', 'sobre', 'entre', 'pelo', 'pela', 'seus', 'suas', 'essa', 'esse', 'isso', 'este', 'esta', 'como', 'onde', 'qual', 'pode', 'deve', 'sido']);
    const freq: Record<string, number> = {};
    for (const w of lower.replace(/[^a-zà-ú\s]/g, ' ').split(/\s+/)) {
      if (w.length >= 4 && !stopWords.has(w)) freq[w] = (freq[w] ?? 0) + 1;
    }
    const repeatedWords = Object.entries(freq)
      .filter(([, count]) => count >= 4)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    return { words, estHandwrittenLines, totalScore, paragraphs, usedConnectives, repeatedWords };
  }, [text, abordagem, progressao, vocabulario, normaCulta]);

  const handleSave = () => {
    if (!text.trim()) return;
    const draft: EssayDraft = {
      id: editingId || `ESS-${Date.now()}`,
      promptId: prompt.id,
      promptTitle: prompt.title,
      text,
      lineCount: stats.estHandwrittenLines,
      scores: { abordagem, progressao, vocabulario, normaCulta },
      totalScore: stats.totalScore,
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
  };

  const handleNew = () => {
    setEditingId(null);
    setText('');
  };

  const lineStatus =
    stats.estHandwrittenLines === 0
      ? 'Escreva entre 20 e 30 linhas'
      : stats.estHandwrittenLines < 20
        ? `Abaixo do mínimo (${stats.estHandwrittenLines}/20 linhas)`
        : stats.estHandwrittenLines > 30
          ? `Acima do limite (${stats.estHandwrittenLines}/30 linhas)`
          : `Faixa ideal do Edital (${stats.estHandwrittenLines} linhas)`;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card">
        <h1 style={{ margin: '0 0 6px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 8 }}>
          <FileEdit size={20} color="var(--brand)" /> Oficina de Redação — {contestConfig.name}
        </h1>
        <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
          {contestConfig.hasDiscursiva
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
            {'context' in prompt ? prompt.context : `${prompt.theme} — ${prompt.guidance}`}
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
              <button type="button" className="btn btn-sm" onClick={() => setEssayRunning((r) => !r)}>
                {essayRunning ? <Pause size={12} /> : <Play size={12} />}
              </button>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => {
                  setEssayRunning(false);
                  setEssaySecLeft(60 * 60);
                }}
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

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary" onClick={handleSave} disabled={!text.trim()}>
              <Save size={15} /> Salvar Redação na Conta
            </button>
            <button type="button" className="btn" onClick={handleNew}>
              Nova Redação
            </button>
          </div>
          {savedNotice && (
            <div style={{ color: 'var(--success)', fontWeight: 600, fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: 6 }}>
              <CheckCircle2 size={15} /> {savedNotice}
            </div>
          )}

          {text.trim().length > 20 && (
            <div className="callout-box" style={{ display: 'grid', gap: 6, fontSize: '0.82rem' }}>
              <strong>Analisador Offline de Redação</strong>
              <div>
                Parágrafos: <strong>{stats.paragraphs}</strong> (ideal: 4) • Conectivos detectados:{' '}
                <strong>{stats.usedConnectives.length}</strong>{' '}
                {stats.usedConnectives.length > 0 ? `(${stats.usedConnectives.slice(0, 5).join(', ')})` : '(use conectivos como "portanto", "contudo", "além disso")'}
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

        {/* Grade de Autoavaliação adaptada ao Concurso + Histórico */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {(() => {
              const targetMax = contestConfig.hasDiscursiva && contestConfig.discursivaMaxPoints > 0
                ? contestConfig.discursivaMaxPoints
                : 60;
              const scaledScore = Math.round(((stats.totalScore / 60) * targetMax) * 10) / 10;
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

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <h2 style={{ margin: 0, fontSize: '1.02rem' }}>Redações Salvas ({state.essays.length})</h2>
            {state.essays.length === 0 ? (
              <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                Nenhuma redação salva ainda. Escreva sua primeira discursiva e acompanhe sua evolução até a prova!
              </div>
            ) : (
              state.essays.map((d) => (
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
                      <strong>{d.totalScore.toFixed(1)}/60 pts</strong>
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
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
