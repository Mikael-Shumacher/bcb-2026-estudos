import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Plus,
  Search,
  Sparkles,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import { Difficulty, Question, SubjectId, UserStudyState } from '../types';
import { SUBJECTS, SUBJECT_MAP } from '../data/syllabus';
import { getSubjectQuestionCounts, queryQuestionPage } from '../data/questionEngine';
import { parseImportedQuestions } from '../services/githubSync';

interface QuestionsViewProps {
  state: UserStudyState;
  initialSubject?: SubjectId | 'all';
  onAnswer: (question: Question, selectedIndex: number, timeSpentSec: number) => void;
  onToggleFavorite: (questionId: string) => void;
  onAddCustomQuestions: (questions: Question[]) => void;
}

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export const QuestionsView: React.FC<QuestionsViewProps> = ({
  state,
  initialSubject = 'all',
  onAnswer,
  onToggleFavorite,
  onAddCustomQuestions,
}) => {
  const [subjectId, setSubjectId] = useState<SubjectId | 'all'>(initialSubject);
  const [topicId, setTopicId] = useState<string>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [source, setSource] = useState<'all' | 'curada' | 'gerada' | 'propria' | 'importada'>('all');
  const [status, setStatus] = useState<'all' | 'unanswered' | 'wrong' | 'correct' | 'favorites'>('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const pageSize = 10;

  // Draft selections per question on current view
  const [draftSelection, setDraftSelection] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const questionStartRef = useRef<number>(Date.now());

  // Modal de importação / criação
  const importDialogRef = useRef<HTMLDialogElement>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [importTab, setImportTab] = useState<'create' | 'bulk'>('create');
  const [bulkText, setBulkText] = useState('');
  const [importFeedback, setImportFeedback] = useState<string | null>(null);

  // Nova questão própria
  const [newSubj, setNewSubj] = useState<SubjectId>('portugues');
  const [newStmt, setNewStmt] = useState('');
  const [newOpts, setNewOpts] = useState<[string, string, string, string, string]>(['', '', '', '', '']);
  const [newCorrect, setNewCorrect] = useState(0);
  const [newExp, setNewExp] = useState('');

  useEffect(() => {
    setSubjectId(initialSubject);
    setTopicId('all');
    setPage(0);
  }, [initialSubject]);

  useEffect(() => {
    const dlg = importDialogRef.current;
    if (!dlg) return;
    if (importOpen && !dlg.open) dlg.showModal();
    else if (!importOpen && dlg.open) dlg.close();
  }, [importOpen]);

  const subjectCounts = useMemo(
    () => getSubjectQuestionCounts(state.customQuestions),
    [state.customQuestions]
  );

  const queryRes = useMemo(
    () =>
      queryQuestionPage(
        { subjectId, topicId, difficulty, source, status, search, page, pageSize },
        state.answers,
        state.favorites,
        state.customQuestions
      ),
    [subjectId, topicId, difficulty, source, status, search, page, state.answers, state.favorites, state.customQuestions]
  );

  const totalPages = Math.max(1, Math.ceil(queryRes.totalMatched / pageSize));
  const topicsForSubject = subjectId === 'all' ? [] : SUBJECT_MAP[subjectId].topics;

  const handleConfirmAnswer = (q: Question) => {
    const selected = draftSelection[q.id];
    if (selected === undefined) return;
    const elapsed = Math.min(300, Math.max(2, Math.round((Date.now() - questionStartRef.current) / 1000)));
    questionStartRef.current = Date.now();
    onAnswer(q, selected, elapsed);
    setRevealed((prev) => ({ ...prev, [q.id]: true }));
  };

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStmt.trim() || newOpts.some((o) => !o.trim())) {
      setImportFeedback('Preencha o enunciado e todas as 5 alternativas.');
      return;
    }
    const subj = SUBJECT_MAP[newSubj];
    const q: Question = {
      id: `USR-${Date.now()}`,
      subjectId: newSubj,
      topicId: subj.topics[0].id,
      topicTitle: subj.topics[0].title,
      difficulty: 'medio',
      source: 'propria',
      banca: 'Questão Própria',
      statement: newStmt.trim(),
      options: [newOpts[0].trim(), newOpts[1].trim(), newOpts[2].trim(), newOpts[3].trim(), newOpts[4].trim()],
      correctIndex: newCorrect,
      explanation: newExp.trim() || 'Questão adicionada pelo estudante.',
    };
    onAddCustomQuestions([q]);
    setNewStmt('');
    setNewOpts(['', '', '', '', '']);
    setNewExp('');
    setImportFeedback('Questão criada e salva na sua conta com sucesso!');
  };

  const handleBulkImport = () => {
    try {
      const parsed = parseImportedQuestions(bulkText);
      if (parsed.length === 0) {
        setImportFeedback('Nenhuma questão válida encontrada. Verifique o formato JSON ou CSV.');
        return;
      }
      onAddCustomQuestions(parsed);
      setBulkText('');
      setImportFeedback(`${parsed.length} questão(ões) importada(s) e sincronizada(s) com sucesso!`);
    } catch {
      setImportFeedback('Erro ao ler os dados. Confira se o JSON está bem formatado ou use CSV com ponto e vírgula.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header & Summary */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={20} color="var(--brand)" /> Banco de Questões BCB 2026 (Estilo FGV)
            </h1>
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
              <strong>{queryRes.totalInBank.toLocaleString('pt-BR')} questões disponíveis 100% offline</strong>{' '}
              (curadas + motor paramétrico determinístico comentado nas 10 disciplinas + importadas).
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setImportOpen(true)}>
            <Plus size={15} /> Importar / Criar Questões
          </button>
        </div>

        {/* Filtros */}
        <div className="filter-bar">
          <select
            className="select"
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value as SubjectId | 'all');
              setTopicId('all');
              setPage(0);
            }}
            aria-label="Filtrar por disciplina"
          >
            <option value="all">Todas as 10 Disciplinas ({queryRes.totalInBank.toLocaleString('pt-BR')})</option>
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} ({subjectCounts[s.id].toLocaleString('pt-BR')})
              </option>
            ))}
          </select>

          {topicsForSubject.length > 0 && (
            <select
              className="select"
              value={topicId}
              onChange={(e) => {
                setTopicId(e.target.value);
                setPage(0);
              }}
              aria-label="Filtrar por tópico do edital"
            >
              <option value="all">Todos os tópicos</option>
              {topicsForSubject.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.code} — {t.title}
                </option>
              ))}
            </select>
          )}

          <select
            className="select"
            value={status}
            onChange={(e) => {
              setStatus(e.target.value as typeof status);
              setPage(0);
            }}
            aria-label="Filtrar por status de resolução"
          >
            <option value="all">Status: Todas</option>
            <option value="unanswered">Não resolvidas</option>
            <option value="wrong">Caderno de Erros (Erradas)</option>
            <option value="correct">Acertadas</option>
            <option value="favorites">Favoritas ({state.favorites.length})</option>
          </select>

          <select
            className="select"
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value as Difficulty | 'all');
              setPage(0);
            }}
            aria-label="Filtrar por dificuldade"
          >
            <option value="all">Dificuldade: Todas</option>
            <option value="facil">Fácil</option>
            <option value="medio">Médio</option>
            <option value="dificil">Difícil (FGV)</option>
          </select>

          <select
            className="select"
            value={source}
            onChange={(e) => {
              setSource(e.target.value as typeof source);
              setPage(0);
            }}
            aria-label="Filtrar por origem"
          >
            <option value="all">Origem: Todo o acervo</option>
            <option value="curada">Curadas FGV (Destaque)</option>
            <option value="gerada">Motor Paramétrico (12.000)</option>
            <option value="propria">Criadas por mim</option>
            <option value="importada">Importadas</option>
          </select>

          <div style={{ position: 'relative', flex: '1 1 220px' }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input
              type="search"
              className="input"
              style={{ paddingLeft: 32 }}
              placeholder="Buscar palavra, lei ou ID..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
            />
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: 'var(--muted)' }}>
          <span>
            Exibindo <strong>{queryRes.items.length}</strong> de{' '}
            <strong>{queryRes.totalMatched.toLocaleString('pt-BR')}</strong> questões filtradas
          </span>
          <span className="tabular">
            Página {page + 1} de {totalPages.toLocaleString('pt-BR')}
          </span>
        </div>
      </div>

      {/* Lista de Questões */}
      {queryRes.items.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: 32, color: 'var(--muted)' }}>
          Nenhuma questão encontrada com esses filtros. Tente ampliar a busca ou trocar o status.
        </div>
      ) : (
        queryRes.items.map((q) => {
          const prevAns = state.answers[q.id];
          const isRevealed = Boolean(revealed[q.id] || prevAns);
          const selectedIdx = draftSelection[q.id] ?? prevAns?.selectedIndex;
          const isFav = state.favorites.includes(q.id);
          const subj = SUBJECT_MAP[q.subjectId];

          return (
            <article key={q.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  <span className="tag" style={{ background: `color-mix(in srgb, ${subj.color} 15%, transparent)`, color: subj.color }}>
                    {subj.shortName}
                  </span>
                  <span className="tag">{q.id}</span>
                  <span className="tag">{q.difficulty.toUpperCase()}</span>
                  <span className="tag">{q.banca}</span>
                </div>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onToggleFavorite(q.id)}
                  aria-pressed={isFav}
                  title={isFav ? 'Remover dos favoritos' : 'Favoritar questão'}
                >
                  <Bookmark size={14} fill={isFav ? 'currentColor' : 'none'} />
                  {isFav ? 'Favorita' : 'Favoritar'}
                </button>
              </div>

              <div style={{ fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>
                Tópico: {q.topicTitle}
              </div>

              <p style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.6, fontWeight: 500 }}>
                {q.statement}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {q.options.map((opt, idx) => {
                  let cls = 'option-btn';
                  if (isRevealed) {
                    if (idx === q.correctIndex) cls += ' correct';
                    else if (idx === selectedIdx && idx !== q.correctIndex) cls += ' wrong';
                  } else if (selectedIdx === idx) {
                    cls += ' selected';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      className={cls}
                      onClick={() => {
                        setDraftSelection((prev) => ({ ...prev, [q.id]: idx }));
                        if (isRevealed) {
                          // Permite refazer a questão para praticar novamente
                          setRevealed((prev) => ({ ...prev, [q.id]: false }));
                        }
                      }}
                    >
                      <span className="option-letter">{LETTERS[idx]}</span>
                      <span style={{ fontSize: '0.92rem' }}>{opt}</span>
                    </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
                {!isRevealed ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={draftSelection[q.id] === undefined}
                    onClick={() => handleConfirmAnswer(q)}
                  >
                    Responder e Ver Gabarito
                  </button>
                ) : (
                  <>
                    {selectedIdx === q.correctIndex ? (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--success)', fontWeight: 700, fontSize: '0.9rem' }}>
                        <CheckCircle2 size={18} /> Acertou! Gabarito: {LETTERS[q.correctIndex]}
                      </span>
                    ) : (
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--danger)', fontWeight: 700, fontSize: '0.9rem' }}>
                        <XCircle size={18} /> Errou. Gabarito correto: {LETTERS[q.correctIndex]}
                      </span>
                    )}
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => {
                        setDraftSelection((prev) => {
                          const next = { ...prev };
                          delete next[q.id];
                          return next;
                        });
                        setRevealed((prev) => ({ ...prev, [q.id]: false }));
                      }}
                    >
                      Refazer
                    </button>
                  </>
                )}
              </div>

              {isRevealed && (
                <div className="explanation-box">
                  <strong>Comentário / Resolução:</strong> {q.explanation}
                  {q.lawRef && (
                    <div style={{ marginTop: 6, fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>
                      Referência normativa: {q.lawRef}
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })
      )}

      {/* Paginação */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        <button
          type="button"
          className="btn"
          disabled={page === 0}
          onClick={() => {
            setPage((p) => Math.max(0, p - 1));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <ChevronLeft size={16} /> Anterior
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem' }}>
          <span>Ir para página:</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            className="input tabular"
            style={{ width: 88, padding: '6px 8px' }}
            value={page + 1}
            onChange={(e) => {
              const target = Math.max(1, Math.min(totalPages, Number(e.target.value) || 1));
              setPage(target - 1);
            }}
          />
          <span className="tabular">/ {totalPages.toLocaleString('pt-BR')}</span>
        </div>

        <button
          type="button"
          className="btn"
          disabled={page + 1 >= totalPages}
          onClick={() => {
            setPage((p) => Math.min(totalPages - 1, p + 1));
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          Próxima <ChevronRight size={16} />
        </button>
      </div>

      {/* Modal Nativo: Importar / Criar Questões */}
      <dialog
        ref={importDialogRef}
        aria-labelledby="import-q-title"
        onClose={() => setImportOpen(false)}
        onCancel={(e) => {
          e.preventDefault();
          setImportOpen(false);
        }}
      >
        <div className="dialog-head">
          <h1 id="import-q-title">Expandir Banco de Questões</h1>
          <button type="button" className="btn btn-sm" onClick={() => setImportOpen(false)} aria-label="Fechar">
            <X size={16} />
          </button>
        </div>

        <div className="dialog-body">
          <div className="tablist-row" role="tablist" aria-label="Modo de adição de questões">
            <button
              type="button"
              role="tab"
              className="tab-item"
              aria-selected={importTab === 'create'}
              onClick={() => {
                setImportTab('create');
                setImportFeedback(null);
              }}
            >
              Criar Questão Própria
            </button>
            <button
              type="button"
              role="tab"
              className="tab-item"
              aria-selected={importTab === 'bulk'}
              onClick={() => {
                setImportTab('bulk');
                setImportFeedback(null);
              }}
            >
              Importar em Lote (JSON / CSV)
            </button>
          </div>

          {importTab === 'create' ? (
            <form onSubmit={handleCreateQuestion} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem', fontWeight: 600 }}>
                Disciplina
                <select className="select" value={newSubj} onChange={(e) => setNewSubj(e.target.value as SubjectId)}>
                  {SUBJECTS.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </label>

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem', fontWeight: 600 }}>
                Enunciado
                <textarea className="textarea" rows={3} value={newStmt} onChange={(e) => setNewStmt(e.target.value)} required />
              </label>

              {LETTERS.map((letter, idx) => (
                <label key={letter} style={{ display: 'grid', gap: 4, fontSize: '0.82rem' }}>
                  Alternativa {letter}
                  <input
                    className="input"
                    value={newOpts[idx]}
                    onChange={(e) => {
                      const copy = [...newOpts] as [string, string, string, string, string];
                      copy[idx] = e.target.value;
                      setNewOpts(copy);
                    }}
                    required
                  />
                </label>
              ))}

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem', fontWeight: 600 }}>
                Gabarito Correto
                <select className="select" value={newCorrect} onChange={(e) => setNewCorrect(Number(e.target.value))}>
                  {LETTERS.map((l, i) => (
                    <option key={l} value={i}>Alternativa {l}</option>
                  ))}
                </select>
              </label>

              <label style={{ display: 'grid', gap: 4, fontSize: '0.84rem', fontWeight: 600 }}>
                Comentário / Explicação
                <textarea className="textarea" rows={2} value={newExp} onChange={(e) => setNewExp(e.target.value)} />
              </label>

              <button type="submit" className="btn btn-primary">
                <Plus size={15} /> Salvar Questão na Conta
              </button>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                Cole um array JSON ou linhas CSV no formato:
                <br />
                <code>subjectId;Enunciado;Alt A;Alt B;Alt C;Alt D;Alt E;B;Comentário</code>
              </div>
              <textarea
                className="textarea"
                rows={7}
                placeholder='direito;Qual o prazo de posse na Lei 8.112?;15 dias;30 dias;45 dias;60 dias;90 dias;B;Art. 13 §1º: 30 dias.'
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
              />
              <button type="button" className="btn btn-primary" onClick={handleBulkImport}>
                <Upload size={15} /> Importar Questões
              </button>
            </div>
          )}

          {importFeedback && (
            <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--brand)' }}>{importFeedback}</div>
          )}
        </div>
      </dialog>
    </div>
  );
};
