import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Headphones,
  Play,
  Plus,
  Search,
  Subtitles,
  Video,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import { SubjectId, UserStudyState, VideoLesson } from '../types';
import { INITIAL_VIDEOS, STUDY_ARTICLES } from '../data/studyLibrary';
import { SUBJECTS, SUBJECT_MAP } from '../data/syllabus';
import { extractYouTubeId } from '../services/githubSync';

interface VideosViewProps {
  state: UserStudyState;
  isOnline: boolean;
  onToggleWatched: (videoId: string) => void;
  onSaveVideoNote: (videoId: string, note: string) => void;
  onAddCustomVideo: (video: VideoLesson) => void;
  onOpenStudyLibrary: (subjectId: SubjectId | 'redacao') => void;
}

export const VideosView: React.FC<VideosViewProps> = ({
  state,
  isOnline,
  onToggleWatched,
  onSaveVideoNote,
  onAddCustomVideo,
  onOpenStudyLibrary,
}) => {
  const allVideos = useMemo(
    () => [...state.customVideos, ...INITIAL_VIDEOS],
    [state.customVideos]
  );

  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'redacao' | 'all'>('all');
  const [onlyUnwatched, setOnlyUnwatched] = useState(false);
  const [search, setSearch] = useState('');
  const [activeVideo, setActiveVideo] = useState<VideoLesson>(allVideos[0]);
  const [studyMode, setStudyMode] = useState<'video' | 'silent_read'>('video');
  const [captionsOn, setCaptionsOn] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newUrl, setNewUrl] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newSubj, setNewSubj] = useState<SubjectId | 'redacao'>('portugues');
  const [formErr, setFormErr] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allVideos.filter((v) => {
      if (subjectFilter !== 'all' && v.subjectId !== subjectFilter) return false;
      if (onlyUnwatched && state.watchedVideos.includes(v.id)) return false;
      if (!q) return true;
      return `${v.title} ${v.channel} ${v.topicTag}`.toLowerCase().includes(q);
    });
  }, [allVideos, subjectFilter, onlyUnwatched, search, state.watchedVideos]);

  const companionArticles = useMemo(
    () => STUDY_ARTICLES.filter((a) => a.subjectId === activeVideo.subjectId),
    [activeVideo.subjectId]
  );
  const [silentChapterIdx, setSilentChapterIdx] = useState(0);
  const companionArticle = companionArticles[silentChapterIdx] ?? companionArticles[0] ?? null;

  const handleAddVideo = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr(null);
    const ytId = extractYouTubeId(newUrl);
    if (!ytId) {
      setFormErr('Link ou ID do YouTube inválido. Ex.: https://www.youtube.com/watch?v=...');
      return;
    }
    const created: VideoLesson = {
      id: `vid-usr-${Date.now()}`,
      youtubeId: ytId,
      subjectId: newSubj,
      title: newTitle.trim() || 'Videoaula Personalizada do YouTube',
      channel: 'Adicionado por você',
      topicTag: 'Personalizado',
      durationHint: 'YouTube',
      isCustom: true,
    };
    onAddCustomVideo(created);
    setActiveVideo(created);
    setNewUrl('');
    setNewTitle('');
    setShowAddForm(false);
  };

  const getSubjName = (id: SubjectId | 'redacao') =>
    id === 'redacao' ? 'Prova Discursiva (Redação)' : SUBJECT_MAP[id].shortName;

  const isWatched = state.watchedVideos.includes(activeVideo.id);
  const watchedPct = Math.round((state.watchedVideos.length / Math.max(1, allVideos.length)) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h1 style={{ margin: '0 0 4px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Video size={20} color="var(--brand)" /> Aulas em Vídeo &amp; Modo Sem Áudio (Leitura)
            </h1>
            <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
              {allVideos.length} videoaulas gratuitas ({state.watchedVideos.length} já assistidas • {watchedPct}%).{' '}
              <strong>Está sem fone?</strong> Alterne para <em>Modo Leitura Silenciosa</em> ou ligue as legendas (CC).
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => setShowAddForm((s) => !s)}>
            <Plus size={15} /> {showAddForm ? 'Fechar Formulário' : 'Adicionar Vídeo do YouTube'}
          </button>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${watchedPct}%`, background: 'var(--success)' }} />
        </div>
      </div>

      {showAddForm && (
        <form onSubmit={handleAddVideo} className="card" style={{ display: 'grid', gap: 10 }}>
          <div style={{ fontWeight: 700 }}>Adicionar aula do YouTube à sua conta (sincronizada no GitHub)</div>
          <div className="filter-bar">
            <input
              className="input"
              placeholder="Cole a URL do YouTube (ex.: https://www.youtube.com/watch?v=...)"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              required
            />
            <input
              className="input"
              placeholder="Título da aula"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
            />
            <select
              className="select"
              value={newSubj}
              onChange={(e) => setNewSubj(e.target.value as SubjectId | 'redacao')}
            >
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
              <option value="redacao">Prova Discursiva (Redação FGV)</option>
            </select>
          </div>
          {formErr && <div style={{ color: 'var(--danger)', fontSize: '0.84rem', fontWeight: 600 }}>{formErr}</div>}
          <div>
            <button type="submit" className="btn btn-primary btn-sm">Salvar Vídeo na Biblioteca</button>
          </div>
        </form>
      )}

      {/* Player + Modo Sem Som + Lista */}
      <div className="video-layout">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 }}>
          {/* Alternador Assistir vs Ler Sem Áudio */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div className="tablist-row" role="tablist" aria-label="Modo de estudo da aula" style={{ borderBottom: 0 }}>
              <button
                type="button"
                role="tab"
                className="tab-item"
                aria-selected={studyMode === 'video'}
                onClick={() => setStudyMode('video')}
              >
                <Headphones size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Assistir Vídeo
              </button>
              <button
                type="button"
                role="tab"
                className="tab-item"
                aria-selected={studyMode === 'silent_read'}
                onClick={() => setStudyMode('silent_read')}
              >
                <VolumeX size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
                Sem Fone (Ler Resumo Offline)
              </button>
            </div>

            {studyMode === 'video' && (
              <button
                type="button"
                className={`btn btn-sm ${captionsOn ? 'btn-primary' : ''}`}
                onClick={() => setCaptionsOn((c) => !c)}
                title="Ativar legendas automáticas no YouTube quando disponíveis"
              >
                <Subtitles size={14} /> Legendas CC: {captionsOn ? 'ON' : 'OFF'}
              </button>
            )}
          </div>

          {studyMode === 'video' ? (
            isOnline ? (
              <div className="video-frame-wrap">
                <iframe
                  key={`${activeVideo.youtubeId}-${captionsOn}`}
                  src={`https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0&cc_load_policy=${captionsOn ? 1 : 0}&hl=pt`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div
                className="video-frame-wrap"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 24,
                  textAlign: 'center',
                  background: 'var(--surface-2)',
                  color: 'var(--muted)',
                  gap: 10,
                }}
              >
                <WifiOff size={28} />
                <strong>Sem internet no momento</strong>
                <span style={{ fontSize: '0.84rem', maxWidth: 380 }}>
                  Troque para o modo <strong>Sem Fone (Ler Resumo Offline)</strong> acima para estudar esta mesma matéria em texto agora mesmo!
                </span>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setStudyMode('silent_read')}>
                  <BookOpen size={14} /> Abrir Resumo Offline
                </button>
              </div>
            )
          ) : (
            <div
              style={{
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '16px 18px',
                background: 'var(--surface-2)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                maxHeight: 460,
                overflowY: 'auto',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span className="tag" style={{ color: 'var(--brand)' }}>
                  <VolumeX size={12} /> Modo Leitura Silenciosa • 100% Offline
                </span>
                <button
                  type="button"
                  className="btn btn-sm btn-primary"
                  onClick={() => onOpenStudyLibrary(activeVideo.subjectId)}
                >
                  <BookOpen size={14} /> Abrir Apostila Completa
                </button>
              </div>
              {companionArticles.length > 1 && (
                <select
                  className="select"
                  value={Math.min(silentChapterIdx, companionArticles.length - 1)}
                  onChange={(e) => setSilentChapterIdx(Number(e.target.value))}
                  aria-label="Escolher capítulo da apostila para leitura silenciosa"
                >
                  {companionArticles.map((art, i) => (
                    <option key={art.id} value={i}>
                      {art.editalCode ? `[${art.editalCode}] ` : ''}
                      {art.title}
                    </option>
                  ))}
                </select>
              )}
              {companionArticle ? (
                <>
                  <h3 style={{ margin: 0, fontSize: '1.06rem' }}>{companionArticle.title}</h3>
                  {companionArticle.sections.map((sec, idx) => (
                    <div key={idx} style={{ display: 'grid', gap: 6, paddingTop: 8, borderTop: '1px solid var(--border)' }}>
                      <strong style={{ color: 'var(--brand)', fontSize: '0.94rem' }}>{sec.heading}</strong>
                      <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.65 }}>{sec.body}</p>
                      {sec.keyPoints && (
                        <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 5 }}>
                          {sec.keyPoints.map((kp, ki) => (
                            <li key={ki} style={{ fontSize: '0.85rem' }}>{kp}</li>
                          ))}
                        </ul>
                      )}
                      {sec.codeBlock && (
                        <pre className="code-block">
                          <code>{sec.codeBlock}</code>
                        </pre>
                      )}
                    </div>
                  ))}
                </>
              ) : (
                <p style={{ margin: 0, fontSize: '0.9rem' }}>
                  Abra a biblioteca de Livros &amp; Apostilas para consultar o material completo desta disciplina.
                </p>
              )}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ minWidth: 0, flex: '1 1 240px' }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                <span className="tag" style={{ color: 'var(--brand)' }}>{getSubjName(activeVideo.subjectId)}</span>
                <span className="tag">{activeVideo.topicTag}</span>
                <span className="tag">{activeVideo.channel}</span>
              </div>
              <h2 style={{ margin: 0, fontSize: '1.06rem' }}>{activeVideo.title}</h2>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn btn-sm ${isWatched ? 'btn-success' : 'btn-primary'}`}
                onClick={() => onToggleWatched(activeVideo.id)}
              >
                <CheckCircle2 size={14} /> {isWatched ? 'Já Assistida ✓' : 'Marcar como Vista'}
              </button>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
              >
                <ExternalLink size={14} /> YouTube
              </a>
            </div>
          </div>

          <label style={{ display: 'grid', gap: 6, fontSize: '0.84rem', fontWeight: 600 }}>
            Suas Anotações desta Aula (salvas offline e sincronizadas na conta)
            <textarea
              className="textarea"
              rows={3}
              placeholder="Anote resumos, fórmulas, artigos ou timestamps importantes..."
              value={state.videoNotes[activeVideo.id] || ''}
              onChange={(e) => onSaveVideoNote(activeVideo.id, e.target.value)}
            />
          </label>
        </div>

        {/* Playlist Filtrável */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
          <div className="filter-bar">
            <select
              className="select"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value as typeof subjectFilter)}
              aria-label="Filtrar videoaulas por disciplina"
            >
              <option value="all">Todas as Matérias ({allVideos.length})</option>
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
                placeholder="Filtrar aula..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={onlyUnwatched}
              onChange={(e) => setOnlyUnwatched(e.target.checked)}
            />
            Mostrar somente aulas ainda não vistas
          </label>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 540, overflowY: 'auto', paddingRight: 4 }}>
            {filtered.map((vid) => {
              const watched = state.watchedVideos.includes(vid.id);
              const isCurrent = vid.id === activeVideo.id;
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: `1.5px solid ${isCurrent ? 'var(--brand)' : 'var(--border)'}`,
                    background: isCurrent ? 'color-mix(in srgb, var(--brand) 10%, transparent)' : 'var(--surface)',
                    cursor: 'pointer',
                    minHeight: 52,
                  }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: watched ? 'color-mix(in srgb, var(--success) 16%, transparent)' : 'var(--surface-2)',
                      color: watched ? 'var(--success)' : 'var(--brand)',
                      flexShrink: 0,
                    }}
                  >
                    {watched ? <CheckCircle2 size={16} /> : <Play size={15} />}
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.86rem', lineHeight: 1.3 }}>{vid.title}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--muted)', marginTop: 3 }}>
                      {getSubjName(vid.subjectId)} • {vid.topicTag}
                    </div>
                  </div>
                </button>
              );
            })}
            {filtered.length === 0 && (
              <div style={{ padding: 20, textAlign: 'center', color: 'var(--muted)', fontSize: '0.86rem' }}>
                Nenhuma aula encontrada com esse filtro.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
