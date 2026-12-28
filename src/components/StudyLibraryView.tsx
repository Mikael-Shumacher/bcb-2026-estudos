import React, { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileText,
  Search,
  Type,
  VolumeX,
} from 'lucide-react';
import { BookResource, StudyArticle, SubjectId, UserStudyState } from '../types';
import { BOOK_RESOURCES, STUDY_ARTICLES } from '../data/studyLibrary';
import { SUBJECTS, SUBJECT_MAP } from '../data/syllabus';

interface StudyLibraryViewProps {
  state: UserStudyState;
  initialSubject?: SubjectId | 'redacao' | 'all';
  onToggleReadArticle: (articleId: string) => void;
  onSaveArticleNote: (articleId: string, note: string) => void;
  onToggleReadBook: (bookId: string) => void;
  onGoToQuestions: (subjectId: SubjectId) => void;
}

export const StudyLibraryView: React.FC<StudyLibraryViewProps> = ({
  state,
  initialSubject = 'all',
  onToggleReadArticle,
  onSaveArticleNote,
  onToggleReadBook,
  onGoToQuestions,
}) => {
  const [tab, setTab] = useState<'apostilas' | 'livros'>('apostilas');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'redacao' | 'all'>(initialSubject);
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [search, setSearch] = useState('');
  const [openArticle, setOpenArticle] = useState<StudyArticle | null>(null);
  const [openBook, setOpenBook] = useState<BookResource | null>(null);
  const [fontScale, setFontScale] = useState<number>(100);

  useEffect(() => {
    setSubjectFilter(initialSubject);
    if (initialSubject !== 'all') {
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
      return `${a.title} ${a.subtitle} ${a.tags.join(' ')}`.toLowerCase().includes(q);
    });
  }, [subjectFilter, onlyUnread, search, state.readArticles]);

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

  // Modo leitura de Apostila Offline com ajuste de fonte (A- / A+) e anotações pessoais
  if (openArticle) {
    const isRead = state.readArticles.includes(openArticle.id);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn btn-sm" onClick={() => setOpenArticle(null)}>
            ← Voltar à Biblioteca
          </button>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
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
                Praticar Questões
              </button>
            )}
            <button
              type="button"
              className={`btn btn-sm ${isRead ? 'btn-success' : 'btn-primary'}`}
              onClick={() => onToggleReadArticle(openArticle.id)}
            >
              <CheckCircle2 size={15} /> {isRead ? 'Já Lida ✓' : 'Marcar como Lida'}
            </button>
          </div>
        </div>

        <article className="card reader-article" style={{ fontSize: `${fontScale}%` }}>
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              <span className="tag" style={{ color: 'var(--brand)' }}>{getSubjectName(openArticle.subjectId)}</span>
              <span className="tag"><Clock size={12} /> {openArticle.readTimeMin} min</span>
              <span className="tag"><VolumeX size={12} /> Leitura Silenciosa 100% Offline</span>
            </div>
            <h1 style={{ margin: '0 0 6px', fontSize: '1.45em', lineHeight: 1.25 }}>{openArticle.title}</h1>
            <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.95em' }}>{openArticle.subtitle}</p>
          </div>

          {openArticle.sections.map((sec, idx) => (
            <section key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 14, borderTop: '1px solid var(--border)' }}>
              <h2 style={{ margin: 0, fontSize: '1.14em', color: 'var(--brand)' }}>{sec.heading}</h2>
              <p style={{ margin: 0, fontSize: '0.98em', lineHeight: 1.75 }}>{sec.body}</p>
              {sec.keyPoints && (
                <ul style={{ margin: '4px 0', paddingLeft: 20, display: 'grid', gap: 8 }}>
                  {sec.keyPoints.map((kp, kIdx) => (
                    <li key={kIdx} style={{ fontSize: '0.95em', lineHeight: 1.65 }}>{kp}</li>
                  ))}
                </ul>
              )}
              {sec.callout && <div className="callout-box">{sec.callout}</div>}
            </section>
          ))}

          <div style={{ paddingTop: 14, borderTop: '1px solid var(--border)' }}>
            <label style={{ display: 'grid', gap: 6, fontSize: '0.88rem', fontWeight: 700 }}>
              Minhas Anotações e Resumo desta Apostila (sincronizado na conta)
              <textarea
                className="textarea"
                rows={4}
                placeholder="Escreva seus pontos-chave, dúvidas ou macetes sobre esta apostila..."
                value={state.articleNotes[openArticle.id] || ''}
                onChange={(e) => onSaveArticleNote(openArticle.id, e.target.value)}
              />
            </label>
          </div>
        </article>
      </div>
    );
  }

  // Modo leitura de Livro / Lei Seca Offline
  if (openBook) {
    const isBookRead = state.readBooks.includes(openBook.id);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn btn-sm" onClick={() => setOpenBook(null)}>
            ← Voltar aos Livros &amp; Leis
          </button>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-sm" onClick={() => setFontScale((s) => Math.max(85, s - 10))}>A-</button>
            <button type="button" className="btn btn-sm" onClick={() => setFontScale((s) => Math.min(135, s + 10))}>A+</button>
            <a href={openBook.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
              <ExternalLink size={14} /> Abrir Texto Oficial Integral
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
            <span className="tag" style={{ color: 'var(--brand)' }}>{getSubjectName(openBook.subjectId)}</span>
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
                <section key={idx} style={{ paddingTop: 12, borderTop: '1px solid var(--border)', display: 'grid', gap: 6 }}>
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={20} color="var(--brand)" /> Biblioteca de Leitura Silenciosa: Apostilas, Livros &amp; Lei Seca
          </h1>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
            Estude sem precisar de fone nem internet: <strong>{state.readArticles.length}/{STUDY_ARTICLES.length} apostilas</strong> e{' '}
            <strong>{state.readBooks.length}/{BOOK_RESOURCES.length} livros/leis</strong> marcados como lidos.
          </p>
        </div>

        <div className="tablist-row" role="tablist" aria-label="Tipo de material de leitura">
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={tab === 'apostilas'}
            onClick={() => setTab('apostilas')}
          >
            Apostilas &amp; Resumos Offline ({STUDY_ARTICLES.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={tab === 'livros'}
            onClick={() => setTab('livros')}
          >
            Livros, Manuais &amp; Lei Seca ({BOOK_RESOURCES.length})
          </button>
        </div>

        <div className="filter-bar">
          <select
            className="select"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value as typeof subjectFilter)}
            aria-label="Filtrar biblioteca por disciplina"
          >
            <option value="all">Todas as Disciplinas</option>
            {SUBJECTS.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
            <option value="redacao">Prova Discursiva (Redação FGV)</option>
          </select>

          <div style={{ position: 'relative' }}>
            <Search size={15} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted)' }} />
            <input
              type="search"
              className="input"
              style={{ paddingLeft: 32 }}
              placeholder="Buscar apostila, lei, manual ou assunto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.84rem', fontWeight: 600, cursor: 'pointer', flex: '0 0 auto' }}>
            <input type="checkbox" checked={onlyUnread} onChange={(e) => setOnlyUnread(e.target.checked)} />
            Somente não lidos
          </label>
        </div>
      </div>

      {tab === 'apostilas' ? (
        <div className="grid-2">
          {filteredArticles.map((art) => {
            const isRead = state.readArticles.includes(art.id);
            return (
              <article key={art.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <span className="tag" style={{ color: 'var(--brand)' }}>{getSubjectName(art.subjectId)}</span>
                  {isRead && (
                    <span className="tag" style={{ color: 'var(--success)', background: 'color-mix(in srgb, var(--success) 12%, transparent)' }}>
                      <CheckCircle2 size={12} /> Lida ✓
                    </span>
                  )}
                </div>
                <h2 style={{ margin: 0, fontSize: '1.05rem' }}>{art.title}</h2>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>{art.subtitle}</p>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {art.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                  <span className="tag"><Clock size={11} /> {art.readTimeMin} min</span>
                </div>
                <div style={{ marginTop: 'auto', paddingTop: 6, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => setOpenArticle(art)}>
                    <FileText size={14} /> Ler Apostila Offline
                  </button>
                  <button type="button" className="btn btn-sm" onClick={() => onToggleReadArticle(art.id)}>
                    {isRead ? 'Desmarcar' : 'Marcar Lida'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="grid-2">
          {filteredBooks.map((book) => {
            const isRead = state.readBooks.includes(book.id);
            return (
              <article key={book.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="tag" style={{ color: 'var(--brand)' }}>{getSubjectName(book.subjectId)}</span>
                  {isRead ? (
                    <span className="tag" style={{ color: 'var(--success)', background: 'color-mix(in srgb, var(--success) 12%, transparent)' }}>
                      <CheckCircle2 size={12} /> Lido ✓
                    </span>
                  ) : (
                    <span className="tag">
                      {book.type === 'legislacao' ? 'Lei Seca Oficial' : book.type === 'manual_oficial' ? 'Manual Oficial' : 'Livro Gratuito'}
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
    </div>
  );
};
