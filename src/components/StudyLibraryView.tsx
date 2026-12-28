import React, { useMemo, useState } from 'react';
import { BookMarked, BookOpen, CheckCircle2, Clock, ExternalLink, FileText, Search } from 'lucide-react';
import { StudyArticle, SubjectId, UserStudyState } from '../types';
import { BOOK_RESOURCES, STUDY_ARTICLES } from '../data/studyLibrary';
import { SUBJECTS, SUBJECT_MAP } from '../data/syllabus';

interface StudyLibraryViewProps {
  state: UserStudyState;
  onToggleReadArticle: (articleId: string) => void;
  onGoToQuestions: (subjectId: SubjectId) => void;
}

export const StudyLibraryView: React.FC<StudyLibraryViewProps> = ({
  state,
  onToggleReadArticle,
  onGoToQuestions,
}) => {
  const [tab, setTab] = useState<'apostilas' | 'livros'>('apostilas');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'redacao' | 'all'>('all');
  const [search, setSearch] = useState('');
  const [openArticle, setOpenArticle] = useState<StudyArticle | null>(null);

  const filteredArticles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STUDY_ARTICLES.filter((a) => {
      if (subjectFilter !== 'all' && a.subjectId !== subjectFilter) return false;
      if (!q) return true;
      return `${a.title} ${a.subtitle} ${a.tags.join(' ')}`.toLowerCase().includes(q);
    });
  }, [subjectFilter, search]);

  const filteredBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return BOOK_RESOURCES.filter((b) => {
      if (subjectFilter !== 'all' && b.subjectId !== subjectFilter) return false;
      if (!q) return true;
      return `${b.title} ${b.author} ${b.description} ${b.offlineExcerpt}`.toLowerCase().includes(q);
    });
  }, [subjectFilter, search]);

  const getSubjectName = (id: SubjectId | 'redacao') =>
    id === 'redacao' ? 'Prova Discursiva (Redação)' : SUBJECT_MAP[id].name;

  // Modo leitura de apostila offline
  if (openArticle) {
    const isRead = state.readArticles.includes(openArticle.id);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <button type="button" className="btn btn-sm" onClick={() => setOpenArticle(null)}>
            ← Voltar à Biblioteca
          </button>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {openArticle.subjectId !== 'redacao' && (
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => onGoToQuestions(openArticle.subjectId as SubjectId)}
              >
                Praticar Questões desta Matéria
              </button>
            )}
            <button
              type="button"
              className={`btn btn-sm ${isRead ? 'btn-success' : 'btn-primary'}`}
              onClick={() => onToggleReadArticle(openArticle.id)}
            >
              <CheckCircle2 size={15} /> {isRead ? 'Apostila Concluída' : 'Marcar como Lida'}
            </button>
          </div>
        </div>

        <article className="card" style={{ display: 'flex', flexDirection: 'column', gap: 18, padding: '26px 28px' }}>
          <div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
              <span className="tag" style={{ color: 'var(--brand)' }}>{getSubjectName(openArticle.subjectId)}</span>
              <span className="tag"><Clock size={12} /> {openArticle.readTimeMin} min de leitura</span>
              <span className="tag">Disponível 100% Offline</span>
            </div>
            <h1 style={{ margin: '0 0 6px', fontSize: '1.5rem' }}>{openArticle.title}</h1>
            <p style={{ margin: 0, color: 'var(--muted)', fontSize: '0.95rem' }}>{openArticle.subtitle}</p>
          </div>

          {openArticle.sections.map((sec, idx) => (
            <section key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 12, borderTop: '1px solid var(--border)' }}>
              <h2 style={{ margin: 0, fontSize: '1.12rem', color: 'var(--brand)' }}>{sec.heading}</h2>
              <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.7 }}>{sec.body}</p>
              {sec.keyPoints && (
                <ul style={{ margin: '4px 0', paddingLeft: 20, display: 'grid', gap: 8 }}>
                  {sec.keyPoints.map((kp, kIdx) => (
                    <li key={kIdx} style={{ fontSize: '0.93rem', lineHeight: 1.6 }}>{kp}</li>
                  ))}
                </ul>
              )}
              {sec.callout && <div className="callout-box">{sec.callout}</div>}
            </section>
          ))}
        </article>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <h1 style={{ margin: '0 0 4px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={20} color="var(--brand)" /> Biblioteca de Estudos: Apostilas, Textos &amp; Livros Oficiais
          </h1>
          <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted)' }}>
            Todos os textos didáticos e trechos-chave das leis cobradas no Edital 02/2026 ficam armazenados para leitura <strong>100% offline</strong>.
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
            Apostilas &amp; Textos Offline ({STUDY_ARTICLES.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={tab === 'livros'}
            onClick={() => setTab('livros')}
          >
            Livros, Manuais Oficiais &amp; Lei Seca ({BOOK_RESOURCES.length})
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
                      <CheckCircle2 size={12} /> Lida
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
                <div style={{ marginTop: 'auto', paddingTop: 6, display: 'flex', gap: 8 }}>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => setOpenArticle(art)}>
                    <FileText size={14} /> Ler Apostila Offline
                  </button>
                  <button type="button" className="btn btn-sm" onClick={() => onToggleReadArticle(art.id)}>
                    {isRead ? 'Desmarcar' : 'Concluir'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="grid-2">
          {filteredBooks.map((book) => (
            <article key={book.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="tag" style={{ color: 'var(--brand)' }}>{getSubjectName(book.subjectId)}</span>
                <span className="tag">
                  {book.type === 'legislacao' ? 'Lei Seca Oficial' : book.type === 'manual_oficial' ? 'Manual Oficial Gratuito' : 'Referência Gratuita'}
                </span>
              </div>
              <h2 style={{ margin: 0, fontSize: '1.02rem', display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <BookMarked size={18} style={{ flexShrink: 0, marginTop: 2 }} color="var(--accent)" />
                <span>{book.title}</span>
              </h2>
              <div style={{ fontSize: '0.8rem', color: 'var(--muted)', fontWeight: 600 }}>{book.author}</div>
              <p style={{ margin: 0, fontSize: '0.86rem' }}>{book.description}</p>
              <div className="explanation-box" style={{ marginTop: 2, fontSize: '0.82rem' }}>
                <strong>Artigo / Trecho-chave offline:</strong> “{book.offlineExcerpt}”
              </div>
              <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                <a href={book.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                  <ExternalLink size={14} /> Abrir Texto Oficial Completo
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
