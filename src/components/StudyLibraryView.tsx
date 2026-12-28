import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  Box,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  RotateCcw,
  Search,
  Sparkles,
  Type,
  VolumeX,
} from 'lucide-react';
import { BookResource, StudyArticle, SubjectId, UserStudyState } from '../types';
import { BOOK_RESOURCES, STUDY_ARTICLES } from '../data/studyLibrary';
import { SUBJECTS, SUBJECT_MAP } from '../data/syllabus';

const ThreeVisualLab = lazy(() =>
  import('./ThreeVisualLab').then((m) => ({ default: m.ThreeVisualLab }))
);

interface StudyLibraryViewProps {
  state: UserStudyState;
  initialSubject?: SubjectId | 'redacao' | 'all';
  onToggleReadArticle: (articleId: string) => void;
  onSaveArticleNote: (articleId: string, note: string) => void;
  onToggleReadBook: (bookId: string) => void;
  onGoToQuestions: (subjectId: SubjectId) => void;
}

const DISCIPLINE_ORDER: (SubjectId | 'redacao')[] = [
  ...SUBJECTS.map((s) => s.id),
  'redacao',
];

export const StudyLibraryView: React.FC<StudyLibraryViewProps> = ({
  state,
  initialSubject = 'all',
  onToggleReadArticle,
  onSaveArticleNote,
  onToggleReadBook,
  onGoToQuestions,
}) => {
  const [tab, setTab] = useState<'apostilas' | 'livros' | 'lab3d'>('apostilas');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'redacao' | 'all'>(initialSubject);
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [search, setSearch] = useState('');
  const [expandedGroup, setExpandedGroup] = useState<SubjectId | 'redacao' | null>('tecnologia');
  const [openArticle, setOpenArticle] = useState<StudyArticle | null>(null);
  const [openBook, setOpenBook] = useState<BookResource | null>(null);
  const [fontScale, setFontScale] = useState<number>(100);
  // Respostas temporárias das atividades interativas pós-leitura por activity.id
  const [activityAnswers, setActivityAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setSubjectFilter(initialSubject);
    if (initialSubject !== 'all') {
      setExpandedGroup(initialSubject);
      const match = STUDY_ARTICLES.find((a) => a.subjectId === initialSubject);
      if (match) setOpenArticle(match);
    }
  }, [initialSubject]);

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STUDY_ARTICLES.filter((a) => {
      if (subjectFilter !== 'all' && a.subjectId !== subjectFilter) return false;
      if (onlyUnread && state.readArticles.includes(a.id)) return false;
      if (!q) return true;
      const glossaryText = (a.glossary ?? []).map((g) => `${g.term} ${g.definition}`).join(' ');
      return `${a.title} ${a.subtitle} ${a.editalCode ?? ''} ${a.tags.join(' ')} ${glossaryText}`
        .toLowerCase()
        .includes(q);
    });
  }, [subjectFilter, onlyUnread, search, state.readArticles]);

  const groupedArticles = useMemo(() => {
    return DISCIPLINE_ORDER.map((subjId) => {
      const items = filteredArticles.filter((a) => a.subjectId === subjId);
      const totalForSubj = STUDY_ARTICLES.filter((a) => a.subjectId === subjId);
      const readCount = totalForSubj.filter((a) => state.readArticles.includes(a.id)).length;
      return {
        subjectId: subjId,
        label: subjId === 'redacao' ? 'Prova Discursiva (Redação FGV)' : SUBJECT_MAP[subjId].name,
        shortLabel: subjId === 'redacao' ? 'Redação FGV' : SUBJECT_MAP[subjId].shortName,
        moduleLabel:
          subjId === 'redacao'
            ? 'Discursiva • 60 pts'
            : SUBJECT_MAP[subjId].module === 'gerais'
              ? 'Gerais • Peso 1,0'
              : 'Específicos • Peso 1,2',
        items,
        readCount,
        totalCount: totalForSubj.length,
      };
    }).filter((g) => g.items.length > 0);
  }, [filteredArticles, state.readArticles]);

  const filteredBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BOOK_RESOURCES.filter((b) => {
      if (subjectFilter !== 'all' && b.subjectId !== subjectFilter) return false;
      if (onlyUnread && state.readBooks.includes(b.id)) return false;
      if (!q) return true;
      return `${b.title} ${b.author} ${b.description} ${b.offlineExcerpt}`.toLowerCase().includes(q);
    });
  }, [subjectFilter, onlyUnread, search, state.readBooks]);

  const getSubjectName = (id: SubjectId | 'redacao') =>
    id === 'redacao' ? 'Prova Discursiva (Redação)' : SUBJECT_MAP[id].name;

  const openChapter = (art: StudyArticle) => {
    setOpenArticle(art);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==================== LEITOR INTERATIVO DE APOSTILA DETALHADA ====================
  if (openArticle) {
    const isRead = state.readArticles.includes(openArticle.id);
    const sameSubjectChapters = STUDY_ARTICLES.filter((a) => a.subjectId === openArticle.subjectId);
    const chapterIndex = sameSubjectChapters.findIndex((a) => a.id === openArticle.id);
    const prevChapter = chapterIndex > 0 ? sameSubjectChapters[chapterIndex - 1] : null;
    const nextChapter =
      chapterIndex >= 0 && chapterIndex < sameSubjectChapters.length - 1
        ? sameSubjectChapters[chapterIndex + 1]
        : null;

    const activities = openArticle.activities ?? [];
    const answeredInChapter = activities.filter((act) => activityAnswers[act.id] !== undefined);
    const correctInChapter = answeredInChapter.filter(
      (act) => activityAnswers[act.id] === act.correctIndex
    );

    return (
      <div className="view-stack">
        <div
          className="card"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}
        >
          <button type="button" className="btn btn-sm" onClick={() => setOpenArticle(null)}>
            <ArrowLeft size={14} /> Voltar às Apostilas
          </button>
          <div className="btn-row">
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setFontScale((s) => Math.max(85, s - 10))}
              aria-label="Diminuir fonte"
            >
              <Type size={13} /> A-
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setFontScale((s) => Math.min(135, s + 10))}
              aria-label="Aumentar fonte"
            >
              <Type size={15} /> A+
            </button>
            {openArticle.subjectId !== 'redacao' && (
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => onGoToQuestions(openArticle.subjectId as SubjectId)}
              >
                <HelpCircle size={14} /> Treinar 1.200+ Questões
              </button>
            )}
            <button
              type="button"
              className={`btn btn-sm ${isRead ? 'btn-success' : 'btn-primary'}`}
              onClick={() => onToggleReadArticle(openArticle.id)}
            >
              <CheckCircle2 size={15} /> {isRead ? 'Capítulo Lido ✓' : 'Concluir Leitura'}
            </button>
          </div>
        </div>

        <article className="card reader-article" style={{ fontSize: `${fontScale}%` }}>
          {/* Cabeçalho do Capítulo */}
          <div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
              {openArticle.editalCode && (
                <span className="tag" style={{ background: 'var(--brand)', color: 'var(--brand-contrast)' }}>
                  Edital {openArticle.editalCode}
                </span>
              )}
              <span className="tag" style={{ color: 'var(--brand)' }}>
                {getSubjectName(openArticle.subjectId)}
              </span>
              <span className="tag">
                <Clock size={12} /> {openArticle.readTimeMin} min
              </span>
              <span className="tag">
                <VolumeX size={12} /> 100% Offline
              </span>
            </div>
            <h1 style={{ margin: '0 0 6px', fontSize: '1.42em', lineHeight: 1.25 }}>{openArticle.title}</h1>
            <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.94em', lineHeight: 1.55 }}>
              {openArticle.subtitle}
            </p>
          </div>

          {/* Seções Explicadas de Forma Descomplicada */}
          {openArticle.sections.map((sec, idx) => (
            <section
              key={idx}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                paddingTop: 14,
                borderTop: '1px solid var(--border)',
              }}
            >
              <h2 style={{ margin: 0, fontSize: '1.12em', color: 'var(--brand)' }}>{sec.heading}</h2>
              <p style={{ margin: 0, fontSize: '0.96em', lineHeight: 1.75 }}>{sec.body}</p>
              {sec.keyPoints && sec.keyPoints.length > 0 && (
                <ul style={{ margin: '2px 0', paddingLeft: 20, display: 'grid', gap: 8 }}>
                  {sec.keyPoints.map((kp, kIdx) => (
                    <li key={kIdx} style={{ fontSize: '0.94em', lineHeight: 1.65 }}>
                      {kp}
                    </li>
                  ))}
                </ul>
              )}
              {sec.codeBlock && (
                <pre className="code-block">
                  <code>{sec.codeBlock}</code>
                </pre>
              )}
              {sec.callout && <div className="callout-box">{sec.callout}</div>}
            </section>
          ))}

          {/* Glossário Completo de Termos do Tópico */}
          {openArticle.glossary && openArticle.glossary.length > 0 && (
            <section style={{ paddingTop: 16, borderTop: '1px solid var(--border)', display: 'grid', gap: 10 }}>
              <h2 style={{ margin: 0, fontSize: '1.1em', display: 'flex', alignItems: 'center', gap: 8 }}>
                <Sparkles size={17} color="var(--brand)" /> Glossário Descomplicado ({openArticle.glossary.length}{' '}
                termos-chave)
              </h2>
              <div className="glossary-grid">
                {openArticle.glossary.map((item, idx) => (
                  <div key={idx} className="glossary-card">
                    <div className="glossary-term">{item.term}</div>
                    <div className="glossary-def">{item.definition}</div>
                    {item.example && (
                      <div className="glossary-ex">
                        <strong>Ex.:</strong> {item.example}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Exemplo Concreto na Prática */}
          {openArticle.concreteExample && (
            <section className="concrete-example-box">
              <div className="concrete-example-head">
                <Lightbulb size={17} /> {openArticle.concreteExample.title}
              </div>
              <p style={{ margin: 0, fontSize: '0.93em', lineHeight: 1.65 }}>
                <strong>Situação real:</strong> {openArticle.concreteExample.scenario}
              </p>
              <p style={{ margin: 0, fontSize: '0.93em', lineHeight: 1.65 }}>
                <strong>Resolução passo a passo:</strong> {openArticle.concreteExample.resolution}
              </p>
            </section>
          )}

          {/* Alerta Pegadinha Clássica FGV */}
          {openArticle.fgvTrap && (
            <section className="fgv-trap-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 800, marginBottom: 4 }}>
                <AlertTriangle size={16} /> Pegadinha Clássica da Banca FGV
              </div>
              <p style={{ margin: 0, fontSize: '0.92em', lineHeight: 1.6 }}>{openArticle.fgvTrap}</p>
            </section>
          )}

          {/* Atividades Interativas Pós-Leitura */}
          {activities.length > 0 && (
            <section style={{ paddingTop: 16, borderTop: '1px solid var(--border)', display: 'grid', gap: 12 }}>
              <div className="header-top-row">
                <div>
                  <h2 style={{ margin: 0, fontSize: '1.12em', display: 'flex', alignItems: 'center', gap: 8 }}>
                    <GraduationCap size={18} color="var(--brand)" /> Atividades de Fixação Pós-Leitura
                  </h2>
                  <p style={{ margin: '2px 0 0', fontSize: '0.82em', color: 'var(--muted)' }}>
                    Teste imediatamente o que você acabou de ler com feedback comentado.
                  </p>
                </div>
                <div className="btn-row">
                  <span className="pill tabular">
                    Acertos: {correctInChapter.length}/{activities.length}
                  </span>
                  {answeredInChapter.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-sm"
                      onClick={() => {
                        setActivityAnswers((prev) => {
                          const next = { ...prev };
                          activities.forEach((a) => delete next[a.id]);
                          return next;
                        });
                      }}
                    >
                      <RotateCcw size={13} /> Refazer
                    </button>
                  )}
                </div>
              </div>

              {activities.map((act, aIdx) => {
                const picked = activityAnswers[act.id];
                const isAnswered = picked !== undefined;
                const isCorrect = picked === act.correctIndex;
                return (
                  <div key={act.id} className="activity-card">
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                      <span className="tag" style={{ color: 'var(--brand)' }}>
                        Atividade {aIdx + 1}
                      </span>
                      <span className="tag">
                        {act.type === 'caso_pratico' ? 'Caso Prático' : 'Fixação Rápida'}
                      </span>
                    </div>
                    <p style={{ margin: 0, fontWeight: 600, fontSize: '0.95em', lineHeight: 1.55 }}>
                      {act.prompt}
                    </p>
                    <div className="options-stack">
                      {act.options.map((opt, optIdx) => {
                        let cls = 'option-btn';
                        if (isAnswered) {
                          if (optIdx === act.correctIndex) cls += ' correct';
                          else if (optIdx === picked) cls += ' wrong';
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            className={cls}
                            disabled={isAnswered}
                            onClick={() =>
                              setActivityAnswers((prev) => ({ ...prev, [act.id]: optIdx }))
                            }
                          >
                            <span className="option-letter">{String.fromCharCode(65 + optIdx)}</span>
                            <span style={{ fontSize: '0.9em', lineHeight: 1.45 }}>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && (
                      <div
                        className="explanation-box"
                        style={{
                          borderLeftColor: isCorrect ? 'var(--success)' : 'var(--danger)',
                        }}
                      >
                        <strong style={{ color: isCorrect ? 'var(--success)' : 'var(--danger)' }}>
                          {isCorrect ? 'Excelente! Resposta correta.' : 'Atenção! Revise este ponto:'}
                        </strong>{' '}
                        {act.feedback}
                      </div>
                    )}
                  </div>
                );
              })}

              {openArticle.subjectId !== 'redacao' && (
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onGoToQuestions(openArticle.subjectId as SubjectId)}
                  >
                    Ir para o Banco de Questões desta Matéria <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </section>
          )}

          {/* Anotações Pessoais Sincronizadas */}
          <div style={{ paddingTop: 14, borderTop: '1px solid var(--border)' }}>
            <label style={{ display: 'grid', gap: 6, fontSize: '0.88rem', fontWeight: 700 }}>
              Minhas Anotações deste Capítulo (salvas offline e sincronizadas na conta)
              <textarea
                className="textarea"
                rows={4}
                placeholder="Escreva seus pontos-chave, macetes ou dúvidas sobre este capítulo..."
                value={state.articleNotes[openArticle.id] || ''}
                onChange={(e) => onSaveArticleNote(openArticle.id, e.target.value)}
              />
            </label>
          </div>

          {/* Navegação Anterior / Próximo Capítulo */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
              paddingTop: 14,
              borderTop: '1px solid var(--border)',
            }}
          >
            {prevChapter ? (
              <button type="button" className="btn btn-sm" onClick={() => openChapter(prevChapter)}>
                <ArrowLeft size={14} /> {prevChapter.editalCode ?? 'Anterior'}
              </button>
            ) : (
              <span />
            )}

            <button
              type="button"
              className={`btn btn-sm ${isRead ? 'btn-success' : 'btn-primary'}`}
              onClick={() => onToggleReadArticle(openArticle.id)}
            >
              <CheckCircle2 size={14} /> {isRead ? 'Lido ✓' : 'Marcar Capítulo como Lido'}
            </button>

            {nextChapter ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => openChapter(nextChapter)}>
                Próximo: {nextChapter.editalCode ?? 'Capítulo'} <ArrowRight size={14} />
              </button>
            ) : (
              <span />
            )}
          </div>
        </article>
      </div>
    );
  }

  // ==================== LEITOR DE LIVRO / LEI SECA OFFLINE ====================
  if (openBook) {
    const isBookRead = state.readBooks.includes(openBook.id);
    return (
      <div className="view-stack">
        <div
          className="card"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}
        >
          <button type="button" className="btn btn-sm" onClick={() => setOpenBook(null)}>
            <ArrowLeft size={14} /> Voltar aos Livros &amp; Leis
          </button>
          <div className="btn-row">
            <button type="button" className="btn btn-sm" onClick={() => setFontScale((s) => Math.max(85, s - 10))}>
              A-
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setFontScale((s) => Math.min(135, s + 10))}>
              A+
            </button>
            <a href={openBook.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
              <ExternalLink size={14} /> Texto Oficial Integral
            </a>
            <button
              type="button"
              className={`btn btn-sm ${isBookRead ? 'btn-success' : 'btn-primary'}`}
              onClick={() => onToggleReadBook(openBook.id)}
            >
              <CheckCircle2 size={15} /> {isBookRead ? 'Livro Lido ✓' : 'Marcar como Lido'}
            </button>
          </div>
        </div>

        <article className="card reader-article" style={{ fontSize: `${fontScale}%` }}>
          <div>
            <span className="tag" style={{ color: 'var(--brand)' }}>
              {getSubjectName(openBook.subjectId)}
            </span>
            <h1 style={{ margin: '8px 0 4px', fontSize: '1.4em' }}>{openBook.title}</h1>
            <div style={{ fontSize: '0.86em', color: 'var(--muted)', fontWeight: 600 }}>{openBook.author}</div>
          </div>

          <p style={{ margin: 0, lineHeight: 1.7 }}>{openBook.description}</p>

          <div className="explanation-box">
            <strong>Trecho Essencial (Literal):</strong> “{openBook.offlineExcerpt}”
          </div>

          {openBook.offlineChapters && openBook.offlineChapters.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {openBook.offlineChapters.map((ch, idx) => (
                <section
                  key={idx}
                  style={{ paddingTop: 12, borderTop: '1px solid var(--border)', display: 'grid', gap: 6 }}
                >
                  <h2 style={{ margin: 0, fontSize: '1.08em', color: 'var(--brand)' }}>{ch.title}</h2>
                  <p style={{ margin: 0, lineHeight: 1.75 }}>{ch.content}</p>
                </section>
              ))}
            </div>
          )}
        </article>
      </div>
    );
  }

  // ==================== BIBLIOTECA ORGANIZADA (SEM POLUIÇÃO) ====================
  return (
    <div className="view-stack">
      <div className="card compact-header">
        <div>
          <h1 className="page-h1" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={20} color="var(--brand)" /> Central de Estudos Profunda (100% do Edital)
          </h1>
          <p className="page-sub">
            <strong>{state.readArticles.length}/{STUDY_ARTICLES.length} capítulos</strong> completos (com glossário,
            exemplos concretos e atividades pós-leitura) •{' '}
            <strong>{state.readBooks.length}/{BOOK_RESOURCES.length} leis/manuais</strong> • Laboratório 3D Interativo.
          </p>
        </div>

        <div className="tablist-row" role="tablist" aria-label="Tipo de material de estudo">
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={tab === 'apostilas'}
            onClick={() => setTab('apostilas')}
          >
            Apostilas ({STUDY_ARTICLES.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={tab === 'livros'}
            onClick={() => setTab('livros')}
          >
            Leis &amp; Livros ({BOOK_RESOURCES.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={tab === 'lab3d'}
            onClick={() => setTab('lab3d')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <Box size={14} /> Lab 3D
          </button>
        </div>

        {tab !== 'lab3d' && (
          <div className="filter-bar">
            <select
              className="select"
              value={subjectFilter}
              onChange={(e) => {
                const val = e.target.value as typeof subjectFilter;
                setSubjectFilter(val);
                if (val !== 'all') setExpandedGroup(val);
              }}
              aria-label="Filtrar biblioteca por disciplina"
            >
              <option value="all">Todas as Disciplinas (Agrupadas)</option>
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
              <option value="redacao">Prova Discursiva (Redação FGV)</option>
            </select>

            <div style={{ position: 'relative' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--muted)',
                }}
              />
              <input
                type="search"
                className="input"
                style={{ paddingLeft: 32 }}
                placeholder="Buscar termo, lei, SQL, LGPD, AFO..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <label
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer',
                flex: '0 0 auto',
              }}
            >
              <input type="checkbox" checked={onlyUnread} onChange={(e) => setOnlyUnread(e.target.checked)} />
              Só não lidos
            </label>
          </div>
        )}
      </div>

      {/* ABA 1: 46 APOSTILAS AGRUPADAS EM ACORDEÃO LIMPO POR DISCIPLINA */}
      {tab === 'apostilas' && (
        <div className="view-stack">
          {groupedArticles.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: 28, color: 'var(--muted)' }}>
              Nenhum capítulo encontrado para esse filtro. Limpe a busca para ver todos os 46 capítulos do edital.
            </div>
          ) : (
            groupedArticles.map((group) => {
              const isOpen =
                subjectFilter !== 'all' || search.trim().length > 0 || expandedGroup === group.subjectId;
              const pct = Math.round((group.readCount / Math.max(1, group.totalCount)) * 100);
              return (
                <section key={group.subjectId} className="card accordion-card">
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setExpandedGroup((prev) => (prev === group.subjectId ? null : group.subjectId))
                    }
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
                      {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                      <div style={{ textAlign: 'left', minWidth: 0 }}>
                        <div style={{ fontWeight: 800, fontSize: '0.96rem', lineHeight: 1.3 }}>{group.label}</div>
                        <div style={{ fontSize: '0.77rem', color: 'var(--muted)' }}>
                          {group.moduleLabel} • {group.items.length}{' '}
                          {group.items.length === 1 ? 'capítulo' : 'capítulos'} detalhados
                        </div>
                      </div>
                    </div>
                    <span className="pill tabular">
                      {group.readCount}/{group.totalCount} ({pct}%)
                    </span>
                  </button>

                  {isOpen && (
                    <div className="accordion-body">
                      <div className="grid-2">
                        {group.items.map((art) => {
                          const isRead = state.readArticles.includes(art.id);
                          const glossaryCount = art.glossary?.length ?? 0;
                          const actCount = art.activities?.length ?? 0;
                          return (
                            <article key={art.id} className="topic-item-card">
                              <div
                                style={{
                                  display: 'flex',
                                  justifyContent: 'space-between',
                                  alignItems: 'center',
                                  gap: 6,
                                  flexWrap: 'wrap',
                                }}
                              >
                                <span className="tag" style={{ color: 'var(--brand)' }}>
                                  {art.editalCode ?? group.shortLabel}
                                </span>
                                {isRead && (
                                  <span
                                    className="tag"
                                    style={{
                                      color: 'var(--success)',
                                      background: 'color-mix(in srgb, var(--success) 12%, transparent)',
                                    }}
                                  >
                                    <CheckCircle2 size={12} /> Lido ✓
                                  </span>
                                )}
                              </div>

                              <h3 style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.35 }}>{art.title}</h3>
                              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                                {art.subtitle}
                              </p>

                              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                                <span className="tag">
                                  <Clock size={11} /> {art.readTimeMin} min
                                </span>
                                {glossaryCount > 0 && <span className="tag">{glossaryCount} termos</span>}
                                {actCount > 0 && <span className="tag">{actCount} atividades</span>}
                              </div>

                              <div className="btn-row" style={{ marginTop: 'auto', paddingTop: 4 }}>
                                <button
                                  type="button"
                                  className="btn btn-primary btn-sm"
                                  onClick={() => openChapter(art)}
                                >
                                  <FileText size={14} /> Estudar Capítulo
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-sm"
                                  onClick={() => onToggleReadArticle(art.id)}
                                >
                                  {isRead ? 'Desmarcar' : 'Concluir'}
                                </button>
                              </div>
                            </article>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </section>
              );
            })
          )}
        </div>
      )}

      {/* ABA 2: LIVROS E LEI SECA */}
      {tab === 'livros' && (
        <div className="grid-2">
          {filteredBooks.map((book) => {
            const isRead = state.readBooks.includes(book.id);
            return (
              <article key={book.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="tag" style={{ color: 'var(--brand)' }}>
                    {getSubjectName(book.subjectId)}
                  </span>
                  {isRead ? (
                    <span
                      className="tag"
                      style={{
                        color: 'var(--success)',
                        background: 'color-mix(in srgb, var(--success) 12%, transparent)',
                      }}
                    >
                      <CheckCircle2 size={12} /> Lido ✓
                    </span>
                  ) : (
                    <span className="tag">
                      {book.type === 'legislacao'
                        ? 'Lei Seca Oficial'
                        : book.type === 'manual_oficial'
                          ? 'Manual Oficial'
                          : 'Livro Gratuito'}
                    </span>
                  )}
                </div>
                <h2 style={{ margin: 0, fontSize: '1.02rem', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <BookMarked size={18} style={{ flexShrink: 0, marginTop: 2 }} color="var(--accent)" />
                  <span>{book.title}</span>
                </h2>
                <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>{book.author}</div>
                <p style={{ margin: 0, fontSize: '0.86rem' }}>{book.description}</p>
                <div className="explanation-box" style={{ marginTop: 2, fontSize: '0.82rem' }}>
                  <strong>Trecho-chave offline:</strong> “{book.offlineExcerpt}”
                </div>
                <div style={{ marginTop: 'auto', paddingTop: 6, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => setOpenBook(book)}>
                    <BookOpen size={14} /> Ler Resumo Offline
                  </button>
                  <a href={book.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                    <ExternalLink size={14} /> Texto Integral
                  </a>
                  <button type="button" className="btn btn-sm" onClick={() => onToggleReadBook(book.id)}>
                    {isRead ? 'Desmarcar' : 'Concluir'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* ABA 3: LABORATÓRIO VISUAL 3D (THREE.JS) */}
      {tab === 'lab3d' && (
        <Suspense
          fallback={
            <div className="card" style={{ textAlign: 'center', padding: 36, color: 'var(--muted)' }}>
              Carregando motor 3D interativo (Three.js)...
            </div>
          }
        >
          <ThreeVisualLab />
        </Suspense>
      )}
    </div>
  );
};
