import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Headphones,
  Play,
  Plus,
  Search,
  SkipBack,
  SkipForward,
  Star,
  Subtitles,
  Video,
  VolumeX,
  WifiOff,
} from 'lucide-react';
import { ContestConfig, ContestProfile, SubjectId, UserStudyState, VideoLesson } from '../types';
import { INITIAL_VIDEOS, STUDY_ARTICLES } from '../data/studyLibrary';
import { FOCUSED_VIDEO_LESSONS } from '../data/focusedStudyAdditions';
import { ALL_SUBJECTS, SUBJECT_MAP } from '../data/syllabus';
import { BUILTIN_CONTEST_CONFIGS, getContestConfig } from '../data/contestEngine';
import { getCuratedVideoIds } from '../data/videoCuration';
import { videoAssignedToContest, videoHasTopic, videoTopicIds } from '../data/videoTopicMap';
import { extractYouTubeId } from '../services/githubSync';
import { normalizeSearch } from '../services/shared';

type VideoSubjectId = SubjectId | 'redacao';

function groupVideosBySubject(videos: VideoLesson[], subjectOrder: VideoSubjectId[]) {
  const groups = new Map<VideoSubjectId, VideoLesson[]>();
  for (const video of videos) {
    groups.set(video.subjectId, [...(groups.get(video.subjectId) ?? []), video]);
  }
  return Array.from(groups.entries())
    .sort(([a], [b]) => {
      const aIndex = subjectOrder.indexOf(a);
      const bIndex = subjectOrder.indexOf(b);
      return (aIndex < 0 ? subjectOrder.length : aIndex) - (bIndex < 0 ? subjectOrder.length : bIndex);
    })
    .map(([subjectId, items]) => ({ subjectId, videos: items }));
}

function uniqueVideos(videos: VideoLesson[]): VideoLesson[] {
  return Array.from(new Map(videos.map((video) => [video.id, video])).values());
}

interface VideosViewProps {
  state: UserStudyState;
  contests: ContestProfile[];
  activeContestId: string;
  contestConfig: ContestConfig;
  isOnline: boolean;
  onToggleWatched: (videoId: string) => void;
  onToggleFavoriteVideo: (videoId: string) => void;
  onSaveVideoNote: (videoId: string, note: string) => void;
  onAddCustomVideos: (videos: VideoLesson[]) => void;
  onOpenStudyLibrary: (subjectId: SubjectId | 'redacao') => void;
}

export const VideosView: React.FC<VideosViewProps> = ({
  state,
  contests,
  activeContestId,
  contestConfig,
  isOnline,
  onToggleWatched,
  onToggleFavoriteVideo,
  onSaveVideoNote,
  onAddCustomVideos,
  onOpenStudyLibrary,
}) => {
  const [showAllVideos, setShowAllVideos] = useState(false);
  const [contestFilter, setContestFilter] = useState('active');

  const contestOptions = useMemo(() => {
    const options = new Map<string, ContestConfig>();
    Object.values(BUILTIN_CONTEST_CONFIGS).forEach((contest) => options.set(contest.id, contest));
    contests.map((contest) => getContestConfig(contest)).forEach((contest) => options.set(contest.id, contest));
    return Array.from(options.values());
  }, [contests]);
  const selectedContest = contestFilter === 'active'
    ? contestConfig
    : contestFilter === 'all'
      ? null
      : contestOptions.find((contest) => contest.id === contestFilter) ?? contestConfig;
  const selectedContestId = selectedContest?.id ?? activeContestId;
  const videoContestLabel = selectedContest?.id === 'iprev-ma-2026'
    ? 'IPREV-MA • Técnico Previdenciário'
    : selectedContest?.id === 'ibge-apm-2026'
      ? 'IBGE • Recenseador'
      : selectedContest?.name ?? contestConfig.name;
  const curatedVideoIds = useMemo(() => getCuratedVideoIds(selectedContestId), [selectedContestId]);
  const selectedSubjectIds = useMemo(
    () => new Set<string>((selectedContest?.subjects ?? []).map((subject) => subject.id)),
    [selectedContest]
  );

  const allVideos = useMemo(() => {
    if (contestFilter === 'all') {
      return uniqueVideos([...FOCUSED_VIDEO_LESSONS, ...INITIAL_VIDEOS, ...state.customVideos]);
    }

    const contestSpecific = [
      ...FOCUSED_VIDEO_LESSONS.filter((v) => v.contestId === selectedContestId || videoAssignedToContest(v, selectedContestId)),
      ...INITIAL_VIDEOS.filter((v) => v.contestId === selectedContestId || videoAssignedToContest(v, selectedContestId)),
      ...state.customVideos.filter((v) => v.contestId === selectedContestId),
    ];
    const generalVideos = showAllVideos
      ? [
          ...INITIAL_VIDEOS.filter((v) => !v.contestId),
          ...state.customVideos.filter((v) => !v.contestId),
        ]
      : [
          ...INITIAL_VIDEOS.filter((v) => !v.contestId && (
            curatedVideoIds.has(v.id) ||
            v.recommendedContestIds?.includes(selectedContestId) ||
            (curatedVideoIds.size === 0 && selectedSubjectIds.has(v.subjectId))
          )),
          ...state.customVideos.filter((v) => !v.contestId && v.recommendedContestIds?.includes(selectedContestId)),
        ];

    return uniqueVideos(
      [...contestSpecific, ...generalVideos].filter((video) => {
        if (video.excludeContestIds?.includes(selectedContestId)) return false;
        if (video.contestId === selectedContestId) return true;
        return selectedSubjectIds.has(video.subjectId) ||
          (selectedContest?.hasDiscursiva && video.subjectId === 'redacao');
      })
    );
  }, [state.customVideos, contestFilter, selectedContestId, showAllVideos, selectedSubjectIds, selectedContest, curatedVideoIds]);

  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'redacao' | 'all'>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [onlyUnwatched, setOnlyUnwatched] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [search, setSearch] = useState('');
  const [activeVideo, setActiveVideo] = useState<VideoLesson | null>(allVideos[0] ?? null);
  const [studyMode, setStudyMode] = useState<'video' | 'silent_read'>('video');
  const [captionsOn, setCaptionsOn] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  const [newUrlsText, setNewUrlsText] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newSubj, setNewSubj] = useState<SubjectId | 'redacao'>(contestConfig.subjects[0]?.id ?? 'portugues');
  const [newScope, setNewScope] = useState<'global' | 'contest'>(contestFilter === 'all' ? 'global' : 'contest');
  const [newScopeContestId, setNewScopeContestId] = useState<string>(activeContestId);
  const [formErr, setFormErr] = useState<string | null>(null);

  useEffect(() => {
    setContestFilter('active');
    setSubjectFilter('all');
  }, [activeContestId]);

  useEffect(() => {
    setNewScopeContestId(selectedContestId);
  }, [selectedContestId]);

  useEffect(() => {
    if (contestFilter !== 'all' && subjectFilter !== 'all' && subjectFilter !== 'redacao' && !selectedSubjectIds.has(subjectFilter)) {
      setSubjectFilter('all');
    }
    if (contestFilter !== 'all' && newSubj !== 'redacao' && !selectedSubjectIds.has(newSubj)) {
      setNewSubj(selectedContest?.subjects[0]?.id ?? 'portugues');
    }
  }, [contestFilter, selectedContest, selectedSubjectIds, subjectFilter, newSubj]);

  const filtered = useMemo(() => {
    const q = normalizeSearch(search.trim());
    return allVideos.filter((v) => {
      if (subjectFilter !== 'all' && v.subjectId !== subjectFilter) return false;
      if (topicFilter !== 'all' && !videoHasTopic(v, topicFilter)) return false;
      if (onlyUnwatched && state.watchedVideos.includes(v.id)) return false;
      if (onlyFavorites && !state.favoriteVideos.includes(v.id)) return false;
      if (!q) return true;
      return normalizeSearch(`${v.title} ${v.channel} ${v.topicTag}`).includes(q);
    });
  }, [allVideos, subjectFilter, topicFilter, onlyUnwatched, onlyFavorites, search, state.watchedVideos, state.favoriteVideos]);

  useEffect(() => {
    if (filtered.length > 0 && !filtered.some((video) => video.id === activeVideo?.id)) {
      setActiveVideo(filtered[0]);
    } else if (filtered.length === 0) {
      setActiveVideo(null);
    }
  }, [filtered, activeVideo?.id]);

  const videoGroups = useMemo(() => {
    const contestMap = new Map<string, VideoLesson[]>();
    for (const video of filtered) {
      const key = contestFilter === 'all' ? video.contestId ?? 'general' : 'selected';
      contestMap.set(key, [...(contestMap.get(key) ?? []), video]);
    }
    const subjectOrder: VideoSubjectId[] = contestFilter === 'all'
      ? [...ALL_SUBJECTS.map((subject) => subject.id), 'redacao']
      : [...(selectedContest?.subjects ?? contestConfig.subjects).map((subject) => subject.id), 'redacao'];
    return Array.from(contestMap.entries())
      .map(([contestId, videos]) => ({
        id: contestId,
        label: contestFilter === 'all'
          ? contestId === 'general'
            ? 'Aulas gerais / multi-concurso'
            : contestOptions.find((contest) => contest.id === contestId)?.name ?? contestId
          : '',
        videos,
        subjects: groupVideosBySubject(
          videos,
          contestFilter === 'all' && contestId !== 'general'
            ? [...(contestOptions.find((contest) => contest.id === contestId)?.subjects ?? []).map((subject) => subject.id), 'redacao']
            : subjectOrder
        ),
      }))
      .sort((a, b) => a.id === 'general' ? 1 : b.id === 'general' ? -1 : 0);
  }, [filtered, contestFilter, selectedContest, contestConfig.subjects, contestOptions]);

  const companionArticles = useMemo(
    () => !activeVideo ? [] : activeVideo.topicId
      ? STUDY_ARTICLES.filter((a) => a.topicId === activeVideo.topicId)
      : STUDY_ARTICLES.filter((a) => a.subjectId === activeVideo.subjectId),
    [activeVideo]
  );
  const [silentChapterIdx, setSilentChapterIdx] = useState(0);
  const companionArticle = companionArticles[silentChapterIdx] ?? companionArticles[0] ?? null;

  // Flatten videoGroups into visual playlist order for next/previous navigation
  const visualPlaylist = useMemo(() => {
    return videoGroups.flatMap((group) =>
      group.subjects.flatMap((s) => s.videos)
    );
  }, [videoGroups]);

  const currentIdxInVisual = activeVideo
    ? visualPlaylist.findIndex((v) => v.id === activeVideo.id)
    : -1;
  const nextVideo =
    currentIdxInVisual >= 0 && currentIdxInVisual < visualPlaylist.length - 1
      ? visualPlaylist[currentIdxInVisual + 1]
      : null;
  const previousVideo =
    currentIdxInVisual > 0
      ? visualPlaylist[currentIdxInVisual - 1]
      : null;

  const handleAddVideos = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErr(null);
    const lines = newUrlsText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const created: VideoLesson[] = [];
    const scopeContestId = newScope === 'contest' ? newScopeContestId : undefined;
    const seenYouTubeIds = new Set(
      [...FOCUSED_VIDEO_LESSONS, ...INITIAL_VIDEOS, ...state.customVideos].map((video) => video.youtubeId)
    );
    let duplicateCount = 0;

    lines.forEach((line, idx) => {
      const [rawUrl, inlineTitle] = line.split('|').map((s) => s.trim());
      const ytId = extractYouTubeId(rawUrl);
      if (!ytId) return;
      if (seenYouTubeIds.has(ytId)) {
        duplicateCount += 1;
        return;
      }
      seenYouTubeIds.add(ytId);
      created.push({
        id: `vid-usr-${Date.now()}-${idx}`,
        youtubeId: ytId,
        subjectId: newSubj,
        contestId: scopeContestId,
        title:
          inlineTitle ||
          (lines.length === 1 && newTitle.trim()
            ? newTitle.trim()
            : `${newTitle.trim() || 'Aula Personalizada'} #${idx + 1}`),
        channel: 'Minha Biblioteca',
        topicTag: 'Personalizado',
        durationHint: 'YouTube',
        isCustom: true,
      });
    });

    if (duplicateCount > 0) {
      setFormErr(`${duplicateCount} link(s) já estão na videoteca ou foram repetidos no lote. Remova-os antes de salvar.`);
      return;
    }
    if (created.length === 0) {
      setFormErr('Nenhum link ou ID do YouTube válido encontrado. Ex.: https://www.youtube.com/watch?v=...');
      return;
    }

    onAddCustomVideos(created);
    setActiveVideo(created[0]);
    setNewUrlsText('');
    setNewTitle('');
    setShowAddForm(false);
  };

  const getSubjName = (id: SubjectId | 'redacao') =>
    id === 'redacao' ? 'Prova Discursiva (Redação)' : SUBJECT_MAP[id].shortName;

  const isWatched = activeVideo ? state.watchedVideos.includes(activeVideo.id) : false;
  const isFav = activeVideo ? state.favoriteVideos.includes(activeVideo.id) : false;
  const watchedInScope = allVideos.filter((v) => state.watchedVideos.includes(v.id)).length;
  const watchedPct = allVideos.length > 0
    ? Math.min(100, Math.max(0, Math.round((watchedInScope / allVideos.length) * 100)))
    : 0;
  const filteredWatched = filtered.filter((v) => state.watchedVideos.includes(v.id)).length;
  const essentialVideos = contestFilter === 'all'
    ? []
    : allVideos.filter((video) =>
        video.contestId === selectedContestId ||
        videoAssignedToContest(video, selectedContestId) ||
        curatedVideoIds.has(video.id) ||
        video.recommendedContestIds?.includes(selectedContestId) ||
        (curatedVideoIds.size === 0 && !video.contestId)
      );
  const essentialWatched = essentialVideos.filter((video) => state.watchedVideos.includes(video.id)).length;
  const nextRecommendedVideo = essentialVideos.find((video) => !state.watchedVideos.includes(video.id)) ?? essentialVideos[0] ?? null;
  const subjectSummary = (selectedContest?.subjects ?? contestConfig.subjects)
    .map((subject) => {
      const videos = essentialVideos.filter((video) => video.subjectId === subject.id);
      return {
        id: subject.id,
        name: subject.shortName,
        total: videos.length,
        watched: videos.filter((video) => state.watchedVideos.includes(video.id)).length,
      };
    })
    .filter((item) => item.total > 0);
  const hasActiveFilters = subjectFilter !== 'all' || topicFilter !== 'all' || onlyUnwatched || onlyFavorites || Boolean(search.trim());

  const topicOptions = useMemo(() => {
    if (contestFilter === 'all' || !selectedContest) return [];
    const withVideo = new Set(allVideos.flatMap((v) => videoTopicIds(v)));
    return selectedContest.subjects.flatMap((subj) =>
      subj.topics.filter((t) => withVideo.has(t.id)).map((t) => ({ id: t.id, label: `[${t.code}] ${t.title}` }))
    );
  }, [allVideos, contestFilter, selectedContest]);

  const clearFilters = () => {
    setSubjectFilter('all');
    setTopicFilter('all');
    setOnlyUnwatched(false);
    setOnlyFavorites(false);
    setSearch('');
  };

  return (
    <div className="view-stack">
      <div className="card video-header-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="header-top-row">
          <div>
            <h1 className="page-h1 video-page-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Video size={20} color="var(--brand)" /> Videoaulas por concurso e disciplina
            </h1>
            <p className="page-sub">
              <strong>{allVideos.length} aulas</strong> · {allVideos.filter((video) => state.watchedVideos.includes(video.id)).length} vistas ·{' '}
              {allVideos.filter((video) => state.favoriteVideos.includes(video.id)).length} favoritas
            </p>
            <p className="video-scope-note">
              {contestFilter === 'all'
                ? 'Acervo completo organizado por concurso e disciplina; aulas sem vínculo aparecem como gerais.'
                : showAllVideos
                  ? `Trilha de ${videoContestLabel} + acervo geral complementar.`
                  : `Trilha priorizada de ${videoContestLabel}, organizada pela ordem das disciplinas do edital.`}
            </p>
          </div>
          <button type="button" className="btn btn-primary btn-sm video-add-button" onClick={() => setShowAddForm((s) => !s)}>
            <Plus size={15} /> {showAddForm ? 'Fechar' : 'Adicionar aula'}
          </button>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${watchedPct}%`, background: 'var(--success)' }} />
        </div>
        {contestFilter !== 'all' && (
          <div className="video-progress-meta">
            <span><strong>{essentialWatched}/{essentialVideos.length}</strong> aulas prioritárias concluídas</span>
            {nextRecommendedVideo && (
              <button type="button" className="btn btn-sm btn-success" onClick={() => setActiveVideo(nextRecommendedVideo)}>
                <Play size={14} /> {essentialWatched ? 'Continuar trilha' : 'Começar trilha'}
              </button>
            )}
          </div>
        )}
      </div>

      {showAddForm && (
        <form onSubmit={handleAddVideos} className="card" style={{ display: 'grid', gap: 10 }}>
          <div style={{ fontWeight: 700 }}>
            Adicionar 1 ou várias aulas do YouTube
          </div>
          <div className="filter-bar">
            <select
              className="select"
              value={newScope}
              onChange={(e) => setNewScope(e.target.value as 'global' | 'contest')}
              aria-label="Escopo da aula"
            >
              <option value="global">Global (visível em todos os concursos)</option>
              <option value="contest">Específica de concurso</option>
            </select>
            {newScope === 'contest' && (
              <select
                className="select"
                value={newScopeContestId}
                onChange={(e) => setNewScopeContestId(e.target.value)}
                aria-label="Concurso da aula"
              >
                {contestOptions.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            )}
          </div>
          <div className="filter-bar">
            <input
              className="input"
              placeholder="Título da aula ou prefixo do lote"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <select
              className="select"
              value={newSubj}
              onChange={(e) => setNewSubj(e.target.value as SubjectId | 'redacao')}
            >
              {(contestFilter === 'all' ? ALL_SUBJECTS : selectedContest?.subjects ?? contestConfig.subjects).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
              <option value="redacao">Prova Discursiva (Redação)</option>
            </select>
          </div>
          <textarea
            className="textarea"
            rows={3}
            placeholder={'Cole 1 link do YouTube por linha (opcional: link | Título personalizado)\nEx.: https://www.youtube.com/watch?v=... | Aula 01 — Bancários'}
            value={newUrlsText}
            onChange={(e) => setNewUrlsText(e.target.value)}
            required
          />
          <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
            {newScope === 'global'
              ? 'A aula será salva sem vínculo com concurso e aparecerá como "geral" (visível quando "Incluir aulas gerais" está ligado).'
              : `A aula será salva para o concurso selecionado e só aparecerá na trilha desse concurso.`}
          </div>
          {formErr && <div className="error-banner">{formErr}</div>}
          <div>
            <button type="submit" className="btn btn-primary btn-sm">
              Salvar na Minha Videoteca
            </button>
          </div>
        </form>
      )}

      {/* Player + Modo Sem Som + Playlist Filtrável */}
      <div className="video-layout">
        <div className="card video-player-card" style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 }}>
          {!activeVideo ? (
            <div style={{ padding: 40, textAlign: 'center', color: 'var(--muted)' }}>
              <Video size={32} style={{ margin: '0 auto 12px', opacity: 0.5 }} />
              <p style={{ margin: '0 0 8px' }}>Nenhuma aula encontrada com esse filtro.</p>
              <p style={{ margin: 0, fontSize: '0.84rem' }}>Ajuste os filtros ou adicione uma nova aula.</p>
            </div>
          ) : (
          <>
          <div className="header-top-row video-player-toolbar">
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
                Sem Fone (Ler Offline)
              </button>
            </div>

            {studyMode === 'video' && (
              <button
                type="button"
                className={`btn btn-sm ${captionsOn ? 'btn-primary' : ''}`}
                onClick={() => setCaptionsOn((c) => !c)}
                title="Ativar legendas automáticas no YouTube quando disponíveis"
              >
                <Subtitles size={14} /> CC: {captionsOn ? 'ON' : 'OFF'}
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
                  Troque para <strong>Sem Fone (Ler Offline)</strong> acima para estudar esta matéria em texto agora!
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
              <div className="header-top-row">
                <span className="tag" style={{ color: 'var(--brand)' }}>
                  <VolumeX size={12} /> Leitura Silenciosa • 100% Offline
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
                            <li key={ki} style={{ fontSize: '0.85rem' }}>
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
                    </div>
                  ))}
                </>
              ) : (
                <p style={{ margin: 0, fontSize: '0.9rem' }}>
                  Abra a biblioteca de Apostilas para consultar o material completo desta disciplina.
                </p>
              )}
            </div>
          )}

          <div className="video-info-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
            <div className="video-info-copy" style={{ minWidth: 0, flex: '1 1 240px' }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                <span className="tag" style={{ color: 'var(--brand)' }}>
                  {getSubjName(activeVideo.subjectId)}
                </span>
                <span className="tag">{activeVideo.topicTag}</span>
                <span className="tag">{activeVideo.channel}</span>
              </div>
              <h2 style={{ margin: 0, fontSize: '1.06rem' }}>{activeVideo.title}</h2>
            </div>
            <div className="btn-row">
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => onToggleFavoriteVideo(activeVideo.id)}
                aria-label={isFav ? 'Remover aula dos favoritos' : 'Favoritar aula'}
                title="Favoritar aula"
              >
                <Star size={14} fill={isFav ? 'currentColor' : 'none'} color={isFav ? 'var(--accent)' : 'currentColor'} />
              </button>
              <button
                type="button"
                className={`btn btn-sm ${isWatched ? 'btn-success' : 'btn-primary'}`}
                onClick={() => onToggleWatched(activeVideo.id)}
              >
                <CheckCircle2 size={14} /> {isWatched ? 'Vista ✓' : 'Marcar Vista'}
              </button>
              {previousVideo && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setActiveVideo(previousVideo)}
                  title="Voltar para aula anterior da fila"
                >
                  <SkipBack size={14} /> Anterior
                </button>
              )}
              {nextVideo && nextVideo.id !== activeVideo.id && (
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => setActiveVideo(nextVideo)}
                  title="Avançar para próxima aula da fila"
                >
                  <SkipForward size={14} /> Próxima
                </button>
              )}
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
              placeholder="Anote resumos, fórmulas, artigos ou minutos importantes (ex.: 14:20 — Regra de Crase)..."
              value={state.videoNotes[activeVideo.id] || ''}
              onChange={(e) => onSaveVideoNote(activeVideo.id, e.target.value)}
            />
          </label>
          </>
          )}
        </div>

        {/* Playlist Filtrável por Trilha */}
         <div className="card video-playlist-card" style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
          <div className="header-top-row">
             <div>
               <strong style={{ fontSize: '0.9rem' }}>{contestFilter === 'all' ? 'Acervo de aulas' : 'Trilha de aulas'}</strong>
               {contestFilter !== 'all' && <div className="playlist-caption">As aulas selecionadas entram automaticamente na sequência.</div>}
             </div>
            <span className="tag tabular">
              {filteredWatched}/{filtered.length} vistas
            </span>
          </div>

           {contestFilter !== 'all' && subjectSummary.length > 0 && (
             <div className="video-subject-summary" aria-label="Progresso por disciplina">
               {subjectSummary.map((item) => (
                 <button
                   type="button"
                   className="video-summary-chip"
                   key={item.id}
                   onClick={() => setSubjectFilter(item.id as SubjectId)}
                   title={`Filtrar ${item.name}`}
                 >
                   <span>{item.name}</span>
                   <strong>{item.watched}/{item.total}</strong>
                 </button>
               ))}
             </div>
           )}

          <div className="filter-bar">
            <select
              className="select"
              value={contestFilter}
              onChange={(e) => {
                setContestFilter(e.target.value);
                setSubjectFilter('all');
              }}
              aria-label="Filtrar videoaulas por concurso"
            >
              <option value="active">Concurso ativo: {contestConfig.name}</option>
              <option value="all">Todos os concursos e aulas gerais</option>
              {contestOptions
                .filter((contest) => contest.id !== contestConfig.id)
                .map((contest) => {
                  const dedicated = FOCUSED_VIDEO_LESSONS.filter((video) => video.contestId === contest.id).length;
                  return (
                    <option key={contest.id} value={contest.id}>
                      {contest.name.split('—')[0].trim()}{dedicated > 0 ? ` (${dedicated} dedicadas)` : ''}
                    </option>
                  );
                })}
            </select>
            <select
              className="select"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value as typeof subjectFilter)}
              aria-label="Filtrar videoaulas por disciplina"
            >
              <option value="all">Todas do Concurso ({allVideos.length})</option>
              {(contestFilter === 'all' ? ALL_SUBJECTS : selectedContest?.subjects ?? contestConfig.subjects).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({allVideos.filter((v) => v.subjectId === s.id).length})
                </option>
              ))}
              <option value="redacao">
                Prova Discursiva / Redação ({allVideos.filter((v) => v.subjectId === 'redacao').length})
              </option>
            </select>
            {topicOptions.length > 0 && (
              <select
                className="select"
                value={topicFilter}
                onChange={(e) => setTopicFilter(e.target.value)}
                aria-label="Filtrar videoaulas por tópico do edital"
              >
                <option value="all">Todos os tópicos com vídeo ({topicOptions.length})</option>
                {topicOptions.map((t) => (
                  <option key={t.id} value={t.id}>{t.label}</option>
                ))}
              </select>
            )}
             {contestFilter !== 'all' && (
              <button
                type="button"
                className={`btn btn-sm ${showAllVideos ? 'btn-primary' : ''}`}
                onClick={() => setShowAllVideos((v) => !v)}
                 title="Mostrar também todas as aulas gerais relacionadas às disciplinas deste concurso"
              >
                 {showAllVideos ? 'Acervo completo: ligado' : 'Abrir acervo geral'}
              </button>
            )}
             <div className="video-search-field" style={{ position: 'relative' }}>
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
                placeholder="Filtrar aula, professor, assunto..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

           <div className="video-checks" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={onlyUnwatched}
                onChange={(e) => setOnlyUnwatched(e.target.checked)}
              />
              Não vistas
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={onlyFavorites}
                onChange={(e) => setOnlyFavorites(e.target.checked)}
              />
              Só favoritas ★
            </label>
            {hasActiveFilters && (
              <button type="button" className="btn btn-sm btn-ghost" onClick={clearFilters}>
                Limpar filtros
              </button>
            )}
          </div>

          <div className="video-playlist-items" style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingRight: 4 }}>
            {videoGroups.map((group) => (
              <React.Fragment key={group.id}>
                {contestFilter === 'all' && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, padding: '10px 4px 4px', borderBottom: '1px solid var(--border)' }}>
                    <strong style={{ fontSize: '0.86rem', color: 'var(--brand)' }}>{group.label}</strong>
                    <span className="tag tabular">{group.videos.length} aulas</span>
                  </div>
                )}
                {group.subjects.map(({ subjectId, videos }) => (
                  <React.Fragment key={subjectId}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, padding: '6px 4px 2px' }}>
                      <strong style={{ fontSize: '0.8rem' }}>{getSubjName(subjectId)}</strong>
                      <span className="tag tabular">{videos.filter((video) => state.watchedVideos.includes(video.id)).length}/{videos.length} vistas</span>
                    </div>
                    {videos.map((vid) => {
              const watched = state.watchedVideos.includes(vid.id);
              const fav = state.favoriteVideos.includes(vid.id);
              const isCurrent = activeVideo !== null && vid.id === activeVideo.id;
              const isEssential = contestFilter !== 'all' && vid.contestId === selectedContestId;
              const isCuratedSupport = contestFilter !== 'all' && !isEssential && curatedVideoIds.has(vid.id);
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className={`video-playlist-item ${isCurrent ? 'is-current' : ''}`}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 10,
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: `1.5px solid ${isCurrent ? 'var(--brand)' : 'var(--border)'}`,
                    background: isCurrent
                      ? 'color-mix(in srgb, var(--brand) 10%, transparent)'
                      : 'var(--surface)',
                    cursor: 'pointer',
                    minHeight: 52,
                  }}
                >
                  <div
                    className="video-playlist-icon"
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: watched
                        ? 'color-mix(in srgb, var(--success) 16%, transparent)'
                        : 'var(--surface-2)',
                      color: watched ? 'var(--success)' : 'var(--brand)',
                      flexShrink: 0,
                    }}
                  >
                    {watched ? <CheckCircle2 size={16} /> : <Play size={15} />}
                  </div>
                  <div className="video-item-copy" style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: '0.85rem', lineHeight: 1.3 }}>
                      {fav ? '★ ' : ''}
                      {vid.title}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: 'var(--muted)', marginTop: 3 }}>
                      {getSubjName(vid.subjectId)} • {vid.topicTag}
                    </div>
                  </div>
                  {(isEssential || isCuratedSupport) && (
                    <span className={`video-item-badge ${isEssential ? 'is-essential' : ''}`}>
                      {isEssential ? 'Edital' : 'Apoio'}
                    </span>
                  )}
                </button>
              );
                    })}
                  </React.Fragment>
                ))}
              </React.Fragment>
            ))}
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
