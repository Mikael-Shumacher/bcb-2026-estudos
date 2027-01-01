import React, { useEffect, useMemo, useRef, useState } from 'react';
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

function clampScore(value: unknown, max: number, step = 0): number {
  const n = typeof value === 'number' && Number.isFinite(value) ? value : 0;
  const clamped = Math.min(max, Math.max(0, n));
  return step > 0 ? Math.round(clamped / step) * step : clamped;
}

/** Nota com vírgula decimal (pt-BR); valor corrompido vira 0,0, nunca NaN. */
export function formatEssayScore(value: unknown): string {
  const n = typeof value === 'number' && Number.isFinite(value) ? value : 0;
  return n.toFixed(1).replace('.', ',');
}

/** Meta de uma redação salva, tolerante a registro vindo de sync/import
 *  com campos fora do tipo (antes: "Invalid Date", "undefined linhas",
 *  "NaN/60 pts" na lista). */
export function essaySavedMeta(d: EssayDraft): { title: string; dateLabel: string; lines: number; total: number } {
  const date = new Date(d.updatedAt);
  return {
    title:
      typeof d.promptTitle === 'string' && d.promptTitle.trim()
        ? d.promptTitle
        : 'Redação sem título',
    dateLabel: Number.isNaN(date.getTime())
      ? 'data não registrada'
      : date.toLocaleDateString('pt-BR'),
    lines:
      typeof d.lineCount === 'number' && Number.isFinite(d.lineCount)
        ? Math.max(0, Math.round(d.lineCount))
        : 0,
    total:
      typeof d.totalScore === 'number' && Number.isFinite(d.totalScore) ? d.totalScore : 0,
  };
}

interface StoredEssayDraft {
  promptId?: string;
  text: string;
}

function loadStoredEssayDraft(): StoredEssayDraft {
  try {
    const raw = localStorage.getItem(ESSAY_DRAFT_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { promptId?: unknown; text?: unknown };
      // Rascunho corrompido (text não-string) derrubava a tela no trim().
      if (typeof parsed?.text === 'string') {
        return {
          text: parsed.text,
          promptId: typeof parsed.promptId === 'string' ? parsed.promptId : undefined,
        };
      }
    }
  } catch {
    // ignore
  }
  return { text: '' };
}

export const EssayView: React.FC<EssayViewProps> = ({
  state,
  contestConfig,
  onSaveEssay,
  onDeleteEssay,
}) => {
  const isEnemRubric =
    contestConfig.id === 'enem-2026' || contestConfig.discursivaMaxPoints >= 1000;
  const activePrompts = contestConfig.essayPrompts?.length ? contestConfig.essayPrompts : ESSAY_PROMPTS;

  const [storedDraft] = useState(loadStoredEssayDraft);
  // O promptId era salvo no autosave mas nunca restaurado: o texto voltava
  // sob o primeiro tema da lista e era salvo com o tema errado.
  const [selectedPromptId, setSelectedPromptId] = useState(
    storedDraft.promptId && activePrompts.some((p) => p.id === storedDraft.promptId)
      ? storedDraft.promptId
      : activePrompts[0].id
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  // Tema de redação salva de outro concurso (fora da lista ativa): preserva
  // id/título originais em vez de reatribuir ao primeiro tema ao salvar.
  const [editingPrompt, setEditingPrompt] = useState<{ id: string; title: string } | null>(null);
  const [text, setText] = useState(storedDraft.text);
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
  // Excluir fica ao lado de abrir a redação: 1 toque errado apagava o texto
  // sem volta. Primeiro toque arma a confirmação no próprio botão.
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const savedNoticeTimer = useRef<number | null>(null);
  const [draftSavedAt, setDraftSavedAt] = useState<number | null>(null);
  const [essaySecLeft, setEssaySecLeft] = useState(60 * 60);
  const [essayRunning, setEssayRunning] = useState(false);

  const essayDeadlineRef = useRef<number | null>(null);
  useEffect(() => {
    if (!essayRunning) {
      essayDeadlineRef.current = null;
      return;
    }
    // Deadline absoluto: intervalo de 1s em aba de fundo é estrangulado e
    // o cronômetro atrasava minutos numa redação de 60.
    if (!essayDeadlineRef.current) {
      essayDeadlineRef.current = Date.now() + essaySecLeft * 1000;
    }
    const tick = () => {
      const left = Math.max(
        0,
        Math.ceil(((essayDeadlineRef.current ?? Date.now()) - Date.now()) / 1000)
      );
      setEssaySecLeft(left);
      if (left <= 0) setEssayRunning(false);
    };
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
    // essaySecLeft só entra na montagem do deadline (início/retomada).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [essayRunning]);

  useEffect(() => {
    if (
      !activePrompts.some((p) => p.id === selectedPromptId) &&
      editingPrompt?.id !== selectedPromptId
    ) {
      setSelectedPromptId(activePrompts[0].id);
    }
  }, [activePrompts, selectedPromptId, editingPrompt]);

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

  const prompt =
    activePrompts.find((p) => p.id === selectedPromptId) ??
    (editingPrompt && editingPrompt.id === selectedPromptId
      ? { id: editingPrompt.id, title: editingPrompt.title, theme: editingPrompt.title, guidance: 'Tema de redação salva (outro concurso).' }
      : activePrompts[0]);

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
    const usedConnectives = connectives.filter((c) =>
      new RegExp(`(?<![a-zà-ú])${c.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![a-zà-ú])`).test(lower)
    );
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
    if (savedNoticeTimer.current) window.clearTimeout(savedNoticeTimer.current);
    savedNoticeTimer.current = window.setTimeout(() => setSavedNotice(null), 3500);
  };

  const handleLoadDraft = (d: EssayDraft) => {
    setEditingId(d.id);
    setEditingPrompt(
      activePrompts.some((p) => p.id === d.promptId)
        ? null
        : { id: d.promptId, title: d.promptTitle }
    );
    setSelectedPromptId(d.promptId);
    setText(typeof d.text === 'string' ? d.text : '');
    // Scores vindos de sync/import podem vir fora da faixa/NaN: slider e
    // total (toFixed) quebravam ou exibiam NaN.
    setAbordagem(clampScore(d.scores?.abordagem, 21));
    setProgressao(clampScore(d.scores?.progressao, 21));
    setVocabulario(clampScore(d.scores?.vocabulario, 6));
    setNormaCulta(clampScore(d.scores?.normaCulta, 12));
    if (d.enemScores) {
      setC1(clampScore(d.enemScores.c1, 200, 40));
      setC2(clampScore(d.enemScores.c2, 200, 40));
      setC3(clampScore(d.enemScores.c3, 200, 40));
      setC4(clampScore(d.enemScores.c4, 200, 40));
      setC5(clampScore(d.enemScores.c5, 200, 40));
    }
  };

  const handleNew = () => {
    setEditingId(null);
    setEditingPrompt(null);
    setText('');
    try {
      localStorage.removeItem(ESSAY_DRAFT_KEY);
    } catch {
      // ignore
    }
    setDraftSavedAt(null);
  };

  // ENEM aceita 7–30 linhas; a régua fixa 20–30 marcava redação ENEM
  // válida de 10 linhas como "abaixo do mínimo".
  const minLines = isEnemRubric ? 7 : 20;
  const maxLines = 30;
  const inLineRange =
    stats.estHandwrittenLines >= minLines && stats.estHandwrittenLines <= maxLines;
  const lineStatus =
    stats.estHandwrittenLines === 0
      ? `Escreva entre ${minLines} e ${maxLines} linhas`
      : stats.estHandwrittenLines < minLines
        ? `Abaixo do mínimo (${stats.estHandwrittenLines}/${minLines} linhas)`
        : stats.estHandwrittenLines > maxLines
          ? `Acima do limite (${stats.estHandwrittenLines}/${maxLines} linhas)`
          : `Faixa ideal (${stats.estHandwrittenLines} linhas)`;

  return (
    <div className="view-stack">
      <div className="card">
        <h1 className="page-title-130">
          <FileEdit size={20} color="var(--brand)" /> Oficina de Redação — {contestConfig.name}
        </h1>
        <p className="u-p-86">
          {isEnemRubric
            ? 'Padrão ENEM (5 Competências × 200 pts = 1000 pontos): texto dissertativo-argumentativo de 7 a 30 linhas com proposta de intervenção.'
            : contestConfig.hasDiscursiva
              ? `Prova Discursiva (${contestConfig.banca}): texto dissertativo-argumentativo de 20 a 30 linhas com grade de autoavaliação por critérios.`
              : `Este concurso (${contestConfig.name}) possui apenas Prova Objetiva — use esta oficina para treinar redação discursiva para outros editais (TJ-MA, BCB, Tribunais).`}
        </p>
      </div>

      <div className="grid-2 u-align-start">
        {/* Editor */}
        <div className="card u-stack-12">
          <label className="field-stack-85">
            Tema Proposto ({contestConfig.banca} • {contestConfig.name})
            <select
              className="select"
              value={selectedPromptId}
              onChange={(e) => {
                setSelectedPromptId(e.target.value);
                if (editingPrompt && e.target.value !== editingPrompt.id) {
                  setEditingPrompt(null);
                }
              }}
            >
              {editingPrompt && (
                <option value={editingPrompt.id}>{editingPrompt.title} (salva)</option>
              )}
              {activePrompts.map((p) => (
                <option key={p.id} value={p.id}>{p.title}</option>
              ))}
            </select>
          </label>

          <div className="callout-box u-fs-85">
            <strong>Proposta:</strong>{' '}
            {'context' in prompt ? String((prompt as { context: string }).context) : `${prompt.theme} — ${prompt.guidance}`}
          </div>

          <div className="u-between-8-fs82">
            <span
              className="tag"
              style={{
                color: inLineRange
                  ? 'var(--success)'
                  : stats.estHandwrittenLines > maxLines
                    ? 'var(--danger)'
                    : 'var(--warning)',
              }}
            >
              {lineStatus}
            </span>
            <div className="btn-row">
              <span
                className="tag tabular"
                role="timer"
                aria-label={`Tempo restante: ${Math.floor(essaySecLeft / 60)} minutos e ${essaySecLeft % 60} segundos`}
              >
                <Clock size={12} aria-hidden="true" /> {String(Math.floor(essaySecLeft / 60)).padStart(2, '0')}:
                {String(essaySecLeft % 60).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => setEssayRunning((r) => !r)}
                aria-pressed={essayRunning}
                aria-label={essayRunning ? 'Pausar cronômetro de redação' : 'Iniciar cronômetro de redação'}
              >
                {essayRunning ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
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
                <RotateCcw size={16} aria-hidden="true" />
              </button>
              <span className="tag tabular">{stats.words} {stats.words === 1 ? 'palavra' : 'palavras'}</span>
            </div>
          </div>

          <div
            className="progress-track u-h-6"
            role="progressbar"
            aria-label={`Régua de linhas (meta: ${minLines} a ${maxLines} linhas)`}
            aria-valuemin={0}
            aria-valuemax={30}
            aria-valuenow={Math.min(30, stats.estHandwrittenLines)}
            title={`Régua de linhas (meta: ${minLines} a ${maxLines} linhas)`}
          >
            <div
              className="progress-fill"
              style={{
                width: `${Math.min(100, Math.round((stats.estHandwrittenLines / 30) * 100))}%`,
                background: inLineRange
                  ? 'var(--success)'
                  : stats.estHandwrittenLines > maxLines
                    ? 'var(--danger)'
                    : 'var(--warning)',
              }}
            />
          </div>

          <textarea
            id="essay-editor"
            aria-label="Texto da redação"
            className="textarea essay-textarea"
            lang="pt-BR"
            spellCheck
            autoCapitalize="sentences"
            autoCorrect="on"
            rows={15}
            placeholder="Redija aqui sua dissertação argumentativa (Introdução, Desenvolvimento 1, Desenvolvimento 2 e Conclusão)..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div className="u-between-8">
            <div className="btn-row">
              <button type="button" className="btn btn-primary" onClick={handleSave} disabled={!text.trim()}>
                <Save size={15} /> Salvar Redação na Conta
              </button>
              <button type="button" className="btn" onClick={handleNew}>
                Nova Redação
              </button>
            </div>
            {draftSavedAt && (
              <span className="u-note-74">Rascunho salvo automaticamente</span>
            )}
          </div>

          {savedNotice && (
            <div className="essay-saved-notice" role="status">
              <CheckCircle2 size={15} /> {savedNotice}
            </div>
          )}

          {text.trim().length > 20 && (
            <div className="callout-box u-grid-8-fs82">
              <strong>Analisador Offline de Redação</strong>
              <div>
                Parágrafos: <strong className="tabular">{stats.paragraphs}</strong> (ideal: 4) • Frases:{' '}
                <strong className="tabular">{stats.sentenceCount}</strong> • Média:{' '}
                <strong className="tabular">{stats.avgWordsPerSentence} palavras/frase</strong>
                {stats.avgWordsPerSentence > 35 && (
                  <span className="u-ink-warning u-fw-600"> (frases muito longas — considere dividir!)</span>
                )}
              </div>
              <div className="u-flex-wrap-6">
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
                Conectivos detectados: <strong className="tabular">{stats.usedConnectives.length}</strong>{' '}
                {stats.usedConnectives.length > 0
                  ? `(${stats.usedConnectives.slice(0, 6).join(', ')}${stats.usedConnectives.length > 6 ? ', …' : ''})`
                  : '(use conectivos como "portanto", "contudo", "além disso")'}
              </div>
              {stats.repeatedWords.length > 0 && (
                <div className="u-ink-warning">
                  Palavras muito repetidas:{' '}
                  {stats.repeatedWords.map(([w, c]) => `${w} (${c}x)`).join(', ')} — considere usar sinônimos.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Grade de Autoavaliação (Nativa ENEM 1000 ou FGV/Concursos 60) + Histórico */}
        <div className="u-stack-16">
          {isEnemRubric ? (
            <div className="card u-stack-12">
              <div className="u-between-8">
                <h2 className="u-h-102">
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

              {(
                [
                  ['C1 — Domínio da Norma Culta', c1, setC1],
                  ['C2 — Compreensão do Tema & Repertório', c2, setC2],
                  ['C3 — Argumentação & Projeto de Texto', c3, setC3],
                  ['C4 — Coesão Textual (Conectivos)', c4, setC4],
                  ['C5 — Proposta de Intervenção (5 elementos)', c5, setC5],
                ] as const
              ).map(([label, value, setter]) => (
                <label key={label} className="range-label">
                  <span>{label}: <strong className="tabular">{value}</strong> / 200</span>
                  <input type="range" min={0} max={200} step={40} value={value} onChange={(e) => setter(Number(e.target.value))} />
                </label>
              ))}
            </div>
          ) : (
            <div className="card u-stack-12">
              {(() => {
                const targetMax = contestConfig.hasDiscursiva && contestConfig.discursivaMaxPoints > 0
                  ? contestConfig.discursivaMaxPoints
                  : 60;
                const scaledScore = Math.round(((stats.fgvTotal / 60) * targetMax) * 10) / 10;
                const minPass = Math.round(targetMax * 0.5 * 10) / 10;
                return (
                  <div className="u-between-8">
                    <h2 className="u-h-102">
                      Grade de Avaliação — {contestConfig.banca}
                    </h2>
                    <span
                      className="tag tabular"
                      style={{
                        fontSize: '0.9rem',
                        color: scaledScore >= minPass ? 'var(--success)' : 'var(--danger)',
                      }}
                    >
                      {formatEssayScore(scaledScore)} / {targetMax} pts ({scaledScore >= minPass ? 'Acima de 50%' : `Abaixo de ${formatEssayScore(minPass)}`})
                    </span>
                  </div>
                );
              })()}

              {(
                [
                  ['Parte 1A — Abordagem do Tema (0 a 21 pts base)', abordagem, setAbordagem, 21, 0.5, false],
                  ['Parte 1B — Progressão Textual / Coesão (0 a 21 pts base)', progressao, setProgressao, 21, 0.5, false],
                  ['Parte 2A — Seleção Vocabular (6 pts base, -0,6/erro)', vocabulario, setVocabulario, 6, 0.6, true],
                  ['Parte 2B — Norma Culta (12 pts base, -1,2/erro)', normaCulta, setNormaCulta, 12, 1.2, true],
                ] as const
              ).map(([label, value, setter, max, step, fixed]) => (
                <label key={label} className="range-label">
                  <span>{label}: <strong className="tabular">{fixed || !Number.isInteger(value) ? formatEssayScore(value) : value}</strong></span>
                  <input type="range" min={0} max={max} step={step} value={value} onChange={(e) => setter(Number(e.target.value))} />
                </label>
              ))}
            </div>
          )}

          <div className="card u-stack-10">
            <h2 className="u-h-102">Redações Salvas ({state.essays.length})</h2>
            {state.essays.length === 0 ? (
              <div className="empty-state essay-empty">
                <span>Nenhuma redação salva ainda. Escreva sua primeira discursiva e acompanhe sua evolução até a prova!</span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => document.getElementById('essay-editor')?.focus()}
                >
                  Começar a escrever
                </button>
              </div>
            ) : (
              state.essays.map((d) => {
                const meta = essaySavedMeta(d);
                const isEnemDraft = d.rubricType === 'enem' || meta.total > 100;
                return (
                  <div
                    key={d.id} className="essay-saved-item"
                  >
                    <button
                      type="button"
                      onClick={() => handleLoadDraft(d)} className="essay-saved-open"
                    >
                      <div className="u-fw700-86" style={{ overflowWrap: 'break-word' }}>{meta.title}</div>
                      <div className="u-note-76 tabular">
                        {meta.dateLabel} • {meta.lines} {meta.lines === 1 ? 'linha' : 'linhas'} •{' '}
                        <strong>
                          {isEnemDraft ? `${Math.round(meta.total)}/1000 pts (ENEM)` : `${formatEssayScore(meta.total)}/60 pts`}
                        </strong>
                      </div>
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-danger"
                      onClick={() => {
                        if (pendingDeleteId !== d.id) {
                          setPendingDeleteId(d.id);
                          return;
                        }
                        setPendingDeleteId(null);
                        onDeleteEssay(d.id);
                        if (editingId === d.id) {
                          setEditingId(null);
                          setEditingPrompt(null);
                        }
                      }}
                      onBlur={() => setPendingDeleteId((cur) => (cur === d.id ? null : cur))}
                      aria-label={
                        pendingDeleteId === d.id
                          ? `Confirmar exclusão da redação: ${meta.title}`
                          : `Excluir redação: ${meta.title}`
                      }
                    >
                      <Trash2 size={14} aria-hidden="true" />
                      {pendingDeleteId === d.id ? ' Confirmar exclusão?' : ''}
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
