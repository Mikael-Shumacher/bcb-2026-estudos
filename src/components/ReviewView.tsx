import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Brain,
  CalendarClock,
  CheckCircle2,
  Eye,
  Layers,
  Plus,
  RotateCcw,
  Sparkles,
  TableProperties,
} from 'lucide-react';
import { ContestConfig, Flashcard, SubjectId, UserStudyState } from '../types';
import { CHEAT_SHEETS, INITIAL_FLASHCARDS } from '../data/reviewContent';
import { SUBJECT_MAP } from '../data/syllabus';
import { computeNextSm2, formatIntervalLabel } from '../services/spacedRepetition';
import { DAY_MS } from '../services/shared';

interface ReviewViewProps {
  state: UserStudyState;
  contestConfig: ContestConfig;
  onRateFlashcard: (cardId: string, rating: 'again' | 'hard' | 'good' | 'easy') => void;
  onAddFlashcard: (card: Flashcard) => void;
  onMarkTopicReviewedToday: (topicId: string) => void;
  onGoToQuestions: (subjectId: SubjectId, topicId?: string) => void;
  onOpenStudyLibrary?: (subjectId: SubjectId, topicId?: string) => void;
}

export const ReviewView: React.FC<ReviewViewProps> = ({
  state,
  contestConfig,
  onRateFlashcard,
  onAddFlashcard,
  onMarkTopicReviewedToday,
  onGoToQuestions,
  onOpenStudyLibrary,
}) => {
  const [subTab, setSubTab] = useState<'flashcards' | 'agenda' | 'decorebas'>('flashcards');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [onlyDue, setOnlyDue] = useState(false);
  const [showAllCheatSheets, setShowAllCheatSheets] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Criar novo flashcard
  const [showCreate, setShowCreate] = useState(false);
  const [newSubj, setNewSubj] = useState<SubjectId>(contestConfig.subjects[0]?.id ?? 'direito');
  const [newTag, setNewTag] = useState('');
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');

  useEffect(() => {
    if (subjectFilter !== 'all' && !contestConfig.subjects.some((s) => s.id === subjectFilter)) {
      setSubjectFilter('all');
      setCardIndex(0);
      setFlipped(false);
    }
    if (!contestConfig.subjects.some((s) => s.id === newSubj)) {
      setNewSubj(contestConfig.subjects[0]?.id ?? 'direito');
    }
  }, [contestConfig, subjectFilter, newSubj]);

  const activeSubjectIds = useMemo(
    () => new Set(contestConfig.subjects.map((s) => s.id)),
    [contestConfig.subjects]
  );

  const allCards = useMemo(() => {
    const seen = new Set<string>();
    return [...state.customFlashcards, ...INITIAL_FLASHCARDS].filter((c) => {
      if (!activeSubjectIds.has(c.subjectId) || seen.has(c.id)) return false;
      seen.add(c.id);
      return true;
    });
  }, [state.customFlashcards, activeSubjectIds]);

  const now = Date.now();

  const filteredCards = useMemo(() => {
    return allCards.filter((c) => {
      if (subjectFilter !== 'all' && c.subjectId !== subjectFilter) return false;
      if (onlyDue) {
        const p = state.flashcardProgress[c.id];
        return !p || p.nextReviewAt <= now;
      }
      return true;
    });
  }, [allCards, subjectFilter, onlyDue, state.flashcardProgress, now]);

  const safeIdx = filteredCards.length > 0 ? cardIndex % filteredCards.length : 0;
  const activeCard = filteredCards[safeIdx] ?? null;

  const stats = useMemo(() => {
    let dueCount = 0;
    let masteredCount = 0;
    for (const c of allCards) {
      const p = state.flashcardProgress[c.id];
      if (!p || p.nextReviewAt <= now) dueCount++;
      if (p && p.level >= 3) masteredCount++;
    }

    // Agenda de revisão espaçada dos tópicos do Edital (1 → 7 → 15 → 30 dias)
    const dueTopics: {
      subjectId: SubjectId;
      subjectName: string;
      topicId: string;
      code: string;
      title: string;
      reviewCount: number;
      nextReviewAt: number;
      overdueDays: number;
    }[] = [];
    const upcomingTopics: typeof dueTopics = [];

    for (const subj of contestConfig.subjects) {
      for (const topic of subj.topics) {
        const tp = state.topicProgress[topic.id];
        if (!tp || (!tp.theoryDone && !tp.videoDone && !tp.practiceDone && !tp.reviewDone)) continue;
        const nextAt = tp.nextReviewAt ?? (tp.updatedAt + DAY_MS);
        const item = {
          subjectId: subj.id,
          subjectName: subj.shortName,
          topicId: topic.id,
          code: topic.code,
          title: topic.title,
          reviewCount: tp.reviewCount ?? (tp.reviewDone ? 1 : 0),
          nextReviewAt: nextAt,
          overdueDays: Math.max(0, Math.floor((now - nextAt) / DAY_MS)),
        };
        if (nextAt <= now) dueTopics.push(item);
        else upcomingTopics.push(item);
      }
    }

    dueTopics.sort((a, b) => a.nextReviewAt - b.nextReviewAt);
    upcomingTopics.sort((a, b) => a.nextReviewAt - b.nextReviewAt);

    return { dueCount, masteredCount, dueTopics, upcomingTopics };
  }, [allCards, state.flashcardProgress, state.topicProgress, now]);

  const handleRate = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!activeCard) return;
    onRateFlashcard(activeCard.id, rating);
    setFlipped(false);
    if (!onlyDue) {
      setCardIndex((i) => i + 1);
    } else if (rating === 'again') {
      setCardIndex((i) => (filteredCards.length > 1 ? (i + 1) % filteredCards.length : 0));
    }
  };

  // Atalhos de teclado na aba Flashcards (Espaço/Enter virar, 1-4 avaliar)
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyRef.current = (e: KeyboardEvent) => {
    if (subTab !== 'flashcards' || showCreate || !activeCard) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (tag === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;

    if (!flipped && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      setFlipped(true);
    } else if (flipped) {
      if (e.key === '1') { e.preventDefault(); handleRate('again'); }
      else if (e.key === '2') { e.preventDefault(); handleRate('hard'); }
      else if (e.key === '3') { e.preventDefault(); handleRate('good'); }
      else if (e.key === '4') { e.preventDefault(); handleRate('easy'); }
    }
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyRef.current(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    const card: Flashcard = {
      id: `fc-usr-${Date.now()}`,
      subjectId: newSubj,
      tag: newTag.trim() || 'Pessoal',
      front: newFront.trim(),
      back: newBack.trim(),
      isCustom: true,
    };
    onAddFlashcard(card);
    setNewFront('');
    setNewBack('');
    setNewTag('');
    setShowCreate(false);
    setCardIndex(0);
    setFlipped(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      {/* Header + Resumo */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 style={{ margin: '0 0 4px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Brain size={20} color="var(--brand)" /> Central de Revisão, Flashcards &amp; Memorização (Sem Áudio)
            </h1>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
              Ideal para estudar em silêncio no celular ou computador: flashcards com <strong>repetição espaçada (1–7–15–30 dias)</strong>, agenda automática de revisões do edital e tabelas de decoreba 100% offline.
            </p>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowCreate((s) => !s)}>
            <Plus size={15} /> {showCreate ? 'Fechar' : 'Criar Flashcard'}
          </button>
        </div>

        <div className="grid-3">
          <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-2)' }}>
            <div className="stat-label">Flashcards para Revisar</div>
            <div style={{ fontWeight: 800, fontSize: '1.25rem' }} className="tabular">
              {stats.dueCount} / {allCards.length}
            </div>
          </div>
          <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-2)' }}>
            <div className="stat-label">Flashcards Dominados</div>
            <div style={{ fontWeight: 800, fontSize: '1.25rem', color: 'var(--success)' }} className="tabular">
              {stats.masteredCount}
            </div>
          </div>
          <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-2)' }}>
            <div className="stat-label">Tópicos Pendentes Hoje</div>
            <div style={{ fontWeight: 800, fontSize: '1.25rem', color: stats.dueTopics.length > 0 ? 'var(--warning)' : 'var(--success)' }} className="tabular">
              {stats.dueTopics.length}
            </div>
          </div>
        </div>

        <div className="tablist-row" role="tablist" aria-label="Modos de revisão">
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subTab === 'flashcards'}
            onClick={() => setSubTab('flashcards')}
          >
            <Layers size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            Flashcards ({allCards.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subTab === 'agenda'}
            onClick={() => setSubTab('agenda')}
          >
            <CalendarClock size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            Agenda ({stats.dueTopics.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subTab === 'decorebas'}
            onClick={() => setSubTab('decorebas')}
          >
            <TableProperties size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
            Decorebas ({showAllCheatSheets ? CHEAT_SHEETS.length : CHEAT_SHEETS.filter((cs) => activeSubjectIds.has(cs.subjectId)).length})
          </button>
        </div>
      </div>

      {showCreate && (
        <form onSubmit={handleCreateCard} className="card" style={{ display: 'grid', gap: 10 }}>
          <div style={{ fontWeight: 700 }}>Criar Novo Flashcard Pessoal (salvo na sua conta)</div>
          <div className="filter-bar">
            <select className="select" value={newSubj} onChange={(e) => setNewSubj(e.target.value as SubjectId)}>
              {contestConfig.subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <input
              className="input"
              placeholder="Etiqueta (ex.: RPPS, Lei 6.107, Crase)"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
            />
          </div>
          <textarea
            className="textarea"
            rows={2}
            placeholder="Frente do cartão (Pergunta / Conceito)..."
            value={newFront}
            onChange={(e) => setNewFront(e.target.value)}
            required
          />
          <textarea
            className="textarea"
            rows={3}
            placeholder="Verso do cartão (Resposta / Regra / Macete)..."
            value={newBack}
            onChange={(e) => setNewBack(e.target.value)}
            required
          />
          <div>
            <button type="submit" className="btn btn-primary btn-sm">Salvar Flashcard</button>
          </div>
        </form>
      )}

      {/* ABA 1: FLASHCARDS */}
      {subTab === 'flashcards' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card filter-bar">
            <select
              className="select"
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value as SubjectId | 'all');
                setCardIndex(0);
                setFlipped(false);
              }}
              aria-label="Filtrar flashcards por matéria"
            >
              <option value="all">Todas do Concurso ({allCards.length})</option>
              {contestConfig.subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>

            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer', flex: '0 0 auto' }}>
              <input
                type="checkbox"
                checked={onlyDue}
                onChange={(e) => {
                  setOnlyDue(e.target.checked);
                  setCardIndex(0);
                  setFlipped(false);
                }}
              />
              Apenas pendentes de revisão hoje
            </label>
          </div>

          {!activeCard ? (
            <div className="card" style={{ textAlign: 'center', padding: 32 }}>
              <CheckCircle2 size={34} color="var(--success)" />
              <h2 style={{ margin: '10px 0 6px' }}>
                {allCards.length === 0 ? 'Nenhum flashcard neste concurso ainda' : 'Tudo revisado por hoje!'}
              </h2>
              <p style={{ margin: '0 0 14px', color: 'var(--muted)' }}>
                {allCards.length === 0
                  ? 'Crie um flashcard pessoal ou vire uma questão errada em flashcard para começar.'
                  : 'Você zerou os cartões pendentes nesse filtro. Desmarque \u201cApenas pendentes\u201d para revisar livremente.'}
              </p>
              {allCards.length > 0 && (
                <button type="button" className="btn btn-primary" onClick={() => setOnlyDue(false)}>
                  Revisar Todos os Cartões
                </button>
              )}
            </div>
          ) : (
            <div className="card flashcard-stage">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <span
                    className="tag"
                    style={{
                      background: `color-mix(in srgb, ${(SUBJECT_MAP[activeCard.subjectId]?.color ?? '#888')} 15%, transparent)`,
                      color: `color-mix(in srgb, ${(SUBJECT_MAP[activeCard.subjectId]?.color ?? '#888')} 62%, var(--text))`,
                    }}
                  >
                    {SUBJECT_MAP[activeCard.subjectId]?.shortName ?? activeCard.subjectId}
                  </span>
                  <span className="tag">{activeCard.tag}</span>
                  <span className="tag tabular">
                    Cartão {safeIdx + 1} de {filteredCards.length}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    setFlipped(false);
                    setCardIndex((i) => i + 1);
                  }}
                >
                  Pular →
                </button>
              </div>

              <button
                type="button"
                className={`flashcard-box ${flipped ? 'is-flipped' : ''}`}
                onClick={() => setFlipped((f) => !f)}
              >
                <span className="tag" style={{ alignSelf: 'center' }}>
                  {flipped ? `RESPOSTA / REGRA — ${contestConfig.banca}` : 'PERGUNTA — TOQUE PARA VIRAR'}
                </span>
                <div className="flashcard-text">
                  {flipped ? activeCard.back : activeCard.front}
                </div>
                {!flipped && (
                  <span style={{ fontSize: '0.82rem', color: 'var(--muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Eye size={14} /> Toque no cartão para revelar a resposta
                  </span>
                )}
              </button>

              {flipped ? (() => {
                const prog = state.flashcardProgress[activeCard.id];
                const againLbl = formatIntervalLabel(computeNextSm2(prog, 'again').intervalDays);
                const hardLbl = formatIntervalLabel(computeNextSm2(prog, 'hard').intervalDays);
                const goodLbl = formatIntervalLabel(computeNextSm2(prog, 'good').intervalDays);
                const easyLbl = formatIntervalLabel(computeNextSm2(prog, 'easy').intervalDays);
                return (
                  <div style={{ display: 'grid', gap: 8 }}>
                    <div className="flashcard-actions">
                      <button type="button" className="btn btn-danger" onClick={() => handleRate('again')}>
                        <RotateCcw size={14} /> Errei ({againLbl})
                      </button>
                      <button type="button" className="btn" onClick={() => handleRate('hard')}>
                        Difícil ({hardLbl})
                      </button>
                      <button type="button" className="btn btn-primary" onClick={() => handleRate('good')}>
                        Bom ({goodLbl})
                      </button>
                      <button type="button" className="btn btn-success" onClick={() => handleRate('easy')}>
                        <Sparkles size={14} /> Fácil ({easyLbl})
                      </button>
                    </div>
                    <div style={{ fontSize: '0.73rem', color: 'var(--muted)', textAlign: 'center' }}>
                      Atalhos: <code>1</code> Errei • <code>2</code> Difícil • <code>3</code> Bom • <code>4</code> Fácil
                    </div>
                  </div>
                );
              })() : (
                <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
                  <button type="button" className="btn btn-primary" onClick={() => setFlipped(true)}>
                    <Eye size={16} /> Mostrar Resposta
                  </button>
                  <span style={{ fontSize: '0.73rem', color: 'var(--muted)' }}>
                    Atalho: <code>Espaço</code> ou <code>Enter</code> para virar
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ABA 2: AGENDA DE REVISÃO ESPAÇADA (1-7-15-30 DIAS) */}
      {subTab === 'agenda' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <h2 style={{ margin: 0, fontSize: '1.05rem' }}>
              Revisões Pendentes Hoje ({stats.dueTopics.length})
            </h2>
            {stats.dueTopics.length === 0 ? (
              <div className="callout-box">
                Nenhum tópico atrasado! Conforme você marca conteúdos como vistos no <strong>Edital Verticalizado</strong>,
                esta agenda programa automaticamente suas revisões em ciclos de <strong>1 → 7 → 15 → 30 dias</strong>.
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 10 }}>
                {stats.dueTopics.map((item) => (
                  <div
                    key={item.topicId}
                    style={{
                      border: '1px solid var(--border)',
                      borderRadius: 12,
                      padding: '12px 14px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 10,
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                        <span className="tag" style={{ color: 'var(--brand)' }}>{item.subjectName}</span>
                        <span className="tag">Revisões feitas: {item.reviewCount}</span>
                        {item.overdueDays > 0 && (
                          <span className="tag" style={{ color: 'var(--danger)' }}>
                            Atrasado há {item.overdueDays}d
                          </span>
                        )}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                        [{item.code}] {item.title}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {onOpenStudyLibrary && (
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => onOpenStudyLibrary(item.subjectId, item.topicId)}
                        >
                          Ver Teoria
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => onGoToQuestions(item.subjectId, item.topicId)}
                      >
                        Fazer Questões
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onMarkTopicReviewedToday(item.topicId)}
                      >
                        <CheckCircle2 size={14} /> Revisado Hoje
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {stats.upcomingTopics.length > 0 && (
            <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <h2 style={{ margin: 0, fontSize: '1.02rem' }}>
                Próximas Revisões Agendadas ({stats.upcomingTopics.length})
              </h2>
              <div style={{ display: 'grid', gap: 8 }}>
                {stats.upcomingTopics.slice(0, 12).map((item) => (
                  <div
                    key={item.topicId}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 8,
                      padding: '10px 12px',
                      borderRadius: 10,
                      border: '1px solid var(--border)',
                      fontSize: '0.86rem',
                    }}
                  >
                    <div>
                      <strong>{item.subjectName}</strong> — [{item.code}] {item.title}
                    </div>
                    <span className="tag tabular">
                      Próxima: {new Date(item.nextReviewAt).toLocaleDateString('pt-BR')} (ciclo #{item.reviewCount + 1})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ABA 3: TABELAS DE DECOREBA & FÓRMULAS */}
      {subTab === 'decorebas' && (() => {
        const visibleSheets = showAllCheatSheets
          ? CHEAT_SHEETS
          : CHEAT_SHEETS.filter((cs) => activeSubjectIds.has(cs.subjectId));
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, padding: '12px 16px' }}>
              <span style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
                Mostrando <strong>{visibleSheets.length}</strong> tabela(s) de ouro{' '}
                {showAllCheatSheets ? '(todas as 18 matérias)' : `do concurso ativo (${contestConfig.name.split('—')[0].trim()})`}
              </span>
              <button
                type="button"
                className={`btn btn-sm ${showAllCheatSheets ? 'btn-primary' : ''}`}
                onClick={() => setShowAllCheatSheets((v) => !v)}
              >
                {showAllCheatSheets ? `Só ${contestConfig.name.split('—')[0].trim()}` : `Ver todas as 18 matérias (${CHEAT_SHEETS.length})`}
              </button>
            </div>
            <div className="grid-2">
              {visibleSheets.map((sheet) => (
                <article key={sheet.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <span className="tag" style={{ alignSelf: 'flex-start', color: `color-mix(in srgb, ${(SUBJECT_MAP[sheet.subjectId]?.color ?? '#888')} 62%, var(--text))` }}>
                    {SUBJECT_MAP[sheet.subjectId]?.name ?? sheet.subjectId}
                  </span>
                  <h2 style={{ margin: 0, fontSize: '1.05rem' }}>{sheet.title}</h2>
                  <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>{sheet.subtitle}</div>
                  <div style={{ display: 'grid', gap: 8 }}>
                    {sheet.rows.map((r, i) => (
                      <div
                        key={i}
                        style={{
                          padding: '10px 12px',
                          borderRadius: 10,
                          background: 'var(--surface-2)',
                          display: 'grid',
                          gap: 3,
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 6 }}>
                          <strong style={{ fontSize: '0.86rem' }}>{r.label}</strong>
                          <span style={{ color: 'var(--brand)', fontWeight: 800, fontSize: '0.88rem' }}>{r.value}</span>
                        </div>
                        {r.tip && <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>{r.tip}</div>}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
};
