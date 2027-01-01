import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { handleTablistKeyDown } from './tablistKeyboard';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Headphones,
  Play,
  Plus,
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
import { matchesSearchTokens, normalizeSearch, searchTokens } from '../services/shared';
import { ProgressBar } from './ProgressBar';
import { SearchInput } from './SearchInput';
import {
  buildYouTubeEmbedUrl,
  captionsCommands,
  companionNote,
  displayDurationHint,
  isYouTubeMessageOrigin,
  listeningMessage,
  parsePlayerEvent,
  playerCommand,
  resolveActiveOnFilter,
  selectCompanionArticles,
  YOUTUBE_EMBED_ORIGIN,
} from './videoPlayer';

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

  const watchedSet = useMemo(() => new Set(state.watchedVideos), [state.watchedVideos]);
  const favoriteSet = useMemo(() => new Set(state.favoriteVideos), [state.favoriteVideos]);
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'redacao' | 'all'>('all');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [onlyUnwatched, setOnlyUnwatched] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [search, setSearch] = useState('');
  const deferredSearch = useDeferredValue(search);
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
    setTopicFilter('all');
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
    const tokens = searchTokens(deferredSearch);
    return allVideos.filter((v) => {
      if (subjectFilter !== 'all' && v.subjectId !== subjectFilter) return false;
      if (topicFilter !== 'all' && !videoHasTopic(v, topicFilter)) return false;
      if (onlyUnwatched && watchedSet.has(v.id)) return false;
      if (onlyFavorites && !favoriteSet.has(v.id)) return false;
      if (tokens.length === 0) return true;
      return matchesSearchTokens(
        normalizeSearch(`${v.title} ${v.channel} ${v.topicTag} ${v.durationHint ?? ''}`),
        tokens
      );
    });
  }, [allVideos, subjectFilter, topicFilter, onlyUnwatched, onlyFavorites, deferredSearch, watchedSet, favoriteSet]);

  // Filtrar/buscar NUNCA troca nem para o player: digitar na busca com um
  // vídeo tocando substituía a aula ativa pela 1ª do resultado (ou anulava
  // com resultado vazio), reiniciando a reprodução. Só preenche quando
  // ainda não há aula ativa; troca é sempre seleção explícita.
  useEffect(() => {
    setActiveVideo((current) => resolveActiveOnFilter(current, filtered));
  }, [filtered]);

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

  // Leitura silenciosa mostra capítulo da APOSTILA (mesmo tópico do edital
  // ou genérico da disciplina), nunca resumo/transcrição do vídeo — o
  // vínculo real (`kind`) alimenta o rótulo honesto da tela.
  const companion = useMemo(
    () => !activeVideo
      ? { articles: [], kind: 'none' as const }
      : selectCompanionArticles(activeVideo, STUDY_ARTICLES),
    [activeVideo]
  );
  const companionArticles = companion.articles;
  const [silentChapterIdx, setSilentChapterIdx] = useState(0);
  useEffect(() => {
    setSilentChapterIdx(0);
  }, [activeVideo?.id]);
  const companionArticle =
    companionArticles[Math.min(silentChapterIdx, Math.max(0, companionArticles.length - 1))] ?? null;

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
    let invalidCount = 0;

    lines.forEach((line, idx) => {
      const [rawUrl, ...titleParts] = line.split('|').map((s) => s.trim());
      const inlineTitle = titleParts.join(' | ');
      const ytId = extractYouTubeId(rawUrl);
      if (!ytId) {
        invalidCount += 1;
        return;
      }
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
    if (invalidCount > 0) {
      // Linha inválida no meio do lote era ignorada em silêncio e a aula
      // "sumia" sem o usuário saber qual link falhou.
      setFormErr(`${invalidCount} linha(s) sem link/ID do YouTube válido. Corrija ou remova antes de salvar.`);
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
    id === 'redacao' ? 'Prova Discursiva (Redação)' : SUBJECT_MAP[id]?.shortName ?? id;

  const isWatched = activeVideo ? watchedSet.has(activeVideo.id) : false;
  const isFav = activeVideo ? favoriteSet.has(activeVideo.id) : false;
  const watchedInScope = allVideos.filter((v) => watchedSet.has(v.id)).length;
  const watchedPct = allVideos.length > 0
    ? Math.min(100, Math.max(0, Math.round((watchedInScope / allVideos.length) * 100)))
    : 0;
  const filteredWatched = filtered.filter((v) => watchedSet.has(v.id)).length;
  const essentialVideos = contestFilter === 'all'
    ? []
    : allVideos.filter((video) =>
        video.contestId === selectedContestId ||
        videoAssignedToContest(video, selectedContestId) ||
        curatedVideoIds.has(video.id) ||
        video.recommendedContestIds?.includes(selectedContestId) ||
        (curatedVideoIds.size === 0 && !video.contestId)
      );
  const essentialWatched = essentialVideos.filter((video) => watchedSet.has(video.id)).length;
  const nextRecommendedVideo = essentialVideos.find((video) => !watchedSet.has(video.id)) ?? essentialVideos[0] ?? null;
  const subjectSummary = (selectedContest?.subjects ?? contestConfig.subjects)
    .map((subject) => {
      const videos = essentialVideos.filter((video) => video.subjectId === subject.id);
      return {
        id: subject.id,
        name: subject.shortName,
        total: videos.length,
        watched: videos.filter((video) => watchedSet.has(video.id)).length,
      };
    })
    .filter((item) => item.total > 0);
  const videoCountBySubject = useMemo(() => {
    const counts = new Map<string, number>();
    for (const v of allVideos) counts.set(v.subjectId, (counts.get(v.subjectId) ?? 0) + 1);
    return counts;
  }, [allVideos]);
  const hasActiveFilters = subjectFilter !== 'all' || topicFilter !== 'all' || onlyUnwatched || onlyFavorites || Boolean(search.trim());

  const topicOptions = useMemo(() => {
    if (contestFilter === 'all' || !selectedContest) return [];
    const withVideo = new Set(allVideos.flatMap((v) => videoTopicIds(v)));
    return selectedContest.subjects.flatMap((subj) =>
      subj.topics.filter((t) => withVideo.has(t.id)).map((t) => ({ id: t.id, label: `[${t.code}] ${t.title}` }))
    );
  }, [allVideos, contestFilter, selectedContest]);

  useEffect(() => {
    if (topicFilter !== 'all' && !topicOptions.some((t) => t.id === topicFilter)) {
      setTopicFilter('all');
    }
  }, [topicFilter, topicOptions]);

  const clearFilters = () => {
    setSubjectFilter('all');
    setTopicFilter('all');
    setOnlyUnwatched(false);
    setOnlyFavorites(false);
    setSearch('');
  };

  // Player vivo via YouTube IFrame API (postMessage, sem script externo):
  // alternar CC ou entrar no modo sem fone NÃO remonta o iframe, então o
  // vídeo não reinicia nem perde a posição. `readyVideoId` só vale para o
  // vídeo que avisou onReady; comando antes disso seria perdido, por isso
  // legenda/pausa são (re)aplicadas quando o player fica pronto.
  const playerFrameRef = useRef<HTMLIFrameElement>(null);
  const [readyVideoId, setReadyVideoId] = useState<string | null>(null);
  const playerReady = readyVideoId !== null && readyVideoId === activeVideo?.youtubeId;
  const sendPlayerCommand = (command: object) => {
    playerFrameRef.current?.contentWindow?.postMessage(
      JSON.stringify(command),
      YOUTUBE_EMBED_ORIGIN
    );
  };
  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!isYouTubeMessageOrigin(event.origin)) return;
      if (event.source !== playerFrameRef.current?.contentWindow) return;
      // Qualquer evento do player prova que a API responde (onReady pode
      // ter passado antes do handshake em conexões rápidas).
      if (parsePlayerEvent(event.data) !== null) {
        setReadyVideoId(activeVideo?.youtubeId ?? null);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [activeVideo?.youtubeId]);
  // Legenda: aplica no player vivo (toggle e troca de vídeo). Sem onReady
  // (ex.: embed bloqueado), nada é forçado — o vídeo segue tocando e o
  // cc_load_policy inicial cobre o padrão ligado.
  useEffect(() => {
    if (!playerReady) {
      // Re-pede o handshake: quando o player responder, este efeito roda
      // de novo e aplica a preferência — sem remontar o iframe.
      if (activeVideo) sendPlayerCommand(listeningMessage(activeVideo.youtubeId));
      return;
    }
    captionsCommands(captionsOn).forEach(sendPlayerCommand);
    // sendPlayerCommand é estável o bastante (ref); fora das deps de propósito.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerReady, captionsOn, activeVideo?.youtubeId]);
  // Sem fone com player pronto: pausa e mantém o iframe montado (oculto),
  // preservando a posição ao voltar. Sem onReady, o iframe desmonta como
  // antes — nunca deixar áudio tocando escondido sem poder pausar.
  useEffect(() => {
    if (playerReady && studyMode === 'silent_read') {
      sendPlayerCommand(playerCommand('pauseVideo'));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerReady, studyMode]);

  const playerCardRef = useRef<HTMLDivElement>(null);
  // No layout de 1 coluna (<=1080px) o player fica ACIMA da playlist:
  // tocar numa aula lá embaixo trocava o vídeo fora da tela e parecia
  // que nada aconteceu. Rola até o player (salto direto se longe ou
  // reduced-motion; suave só em distância curta).
  const selectVideo = (video: VideoLesson) => {
    setActiveVideo(video);
    const el = playerCardRef.current;
    if (!el || !window.matchMedia('(max-width: 1080px)').matches) return;
    const distance = Math.abs(el.getBoundingClientRect().top);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduced || distance > 1200 ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div className="view-stack">
      <div className="card video-header-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="header-top-row">
          <div>
            <h1 className="page-h1 video-page-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Video size={20} color="var(--brand)" /> Videoaulas por concurso e disciplina
            </h1>
            <p className="page-sub tabular">
              <strong>{allVideos.length} {allVideos.length === 1 ? 'aula' : 'aulas'}</strong> · {allVideos.filter((video) => watchedSet.has(video.id)).length} vistas ·{' '}
              {allVideos.filter((video) => favoriteSet.has(video.id)).length} favoritas
            </p>
            <p className="video-scope-note">
              {contestFilter === 'all'
                ? 'Acervo completo organizado por concurso e disciplina; aulas sem vínculo aparecem como gerais.'
                : showAllVideos
                  ? `Trilha de ${videoContestLabel} + acervo geral complementar.`
                  : `Trilha priorizada de ${videoContestLabel}, organizada pela ordem das disciplinas do edital.`}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm video-add-button"
            aria-expanded={showAddForm}
            onClick={() => setShowAddForm((s) => !s)}
          >
            <Plus size={15} /> {showAddForm ? 'Fechar' : 'Adicionar aula'}
          </button>
        </div>

        <ProgressBar value={watchedPct} label="Aulas assistidas" />
        {contestFilter !== 'all' && (
          <div className="video-progress-meta">
            <span><strong>{essentialWatched}/{essentialVideos.length}</strong> aulas prioritárias concluídas</span>
            {nextRecommendedVideo && (
              <button type="button" className="btn btn-sm btn-success" onClick={() => selectVideo(nextRecommendedVideo)}>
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
              aria-label="Título da aula ou prefixo do lote"
              placeholder="Título da aula ou prefixo do lote"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <select
              className="select"
              aria-label="Disciplina da nova aula"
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
            inputMode="url"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            aria-label="Links do YouTube, um por linha"
            rows={3}
            placeholder={'Cole 1 link do YouTube por linha (opcional: link | Título personalizado)\nEx.: https://www.youtube.com/watch?v=... | Aula 01 — Bancários'}
            value={newUrlsText}
            onChange={(e) => setNewUrlsText(e.target.value)}
            required
          />
          <div style={{ fontSize: '0.84rem', color: 'var(--muted)' }}>
            {newScope === 'global'
              ? 'A aula será salva sem vínculo com concurso e aparecerá como "geral" (visível com "Abrir acervo geral" ligado na playlist).'
              : `A aula será salva para o concurso selecionado e só aparecerá na trilha desse concurso.`}
          </div>
          {formErr && <div className="error-banner" role="alert">{formErr}</div>}
          <div>
            <button type="submit" className="btn btn-primary btn-sm">
              Salvar na Minha Videoteca
            </button>
          </div>
        </form>
      )}

      {/* Player + Modo Sem Som + Playlist Filtrável */}
      <div className="video-layout">
        <div ref={playerCardRef} className="card video-player-card" style={{ display: 'flex', flexDirection: 'column', gap: 12, minWidth: 0 }}>
          {!activeVideo ? (
            <div className="empty-state">
              <Video size={32} style={{ opacity: 0.5 }} aria-hidden="true" />
              <span>Nenhuma aula encontrada com esse filtro.</span>
              <span style={{ fontSize: '0.84rem' }}>Ajuste os filtros ou adicione uma nova aula.</span>
              {hasActiveFilters && (
                <button type="button" className="btn btn-primary btn-sm" onClick={clearFilters}>
                  Limpar filtros
                </button>
              )}
            </div>
          ) : (
          <>
          <div className="header-top-row video-player-toolbar">
            <div className="tablist-row" role="tablist" aria-label="Modo de estudo da aula" style={{ borderBottom: 0 }} onKeyDown={handleTablistKeyDown}>
              <button
                type="button"
                role="tab"
                className="tab-item"
                aria-selected={studyMode === 'video'} tabIndex={studyMode === 'video' ? 0 : -1}
                onClick={() => setStudyMode('video')}
              >
                <Headphones size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
                Assistir Vídeo
              </button>
              <button
                type="button"
                role="tab"
                className="tab-item"
                aria-selected={studyMode === 'silent_read'} tabIndex={studyMode === 'silent_read' ? 0 : -1}
                onClick={() => setStudyMode('silent_read')}
              >
                <VolumeX size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} aria-hidden="true" />
                Sem fone (ler apostila)
              </button>
            </div>

            {studyMode === 'video' && (
              <button
                type="button"
                className={`btn btn-sm ${captionsOn ? 'btn-primary' : ''}`}
                aria-pressed={captionsOn}
                onClick={() => setCaptionsOn((c) => !c)}
                title={captionsOn
                  ? 'Desativar legendas (sem reiniciar o vídeo)'
                  : 'Ativar legendas quando disponíveis (sem reiniciar o vídeo)'}
              >
                <Subtitles size={14} /> CC: {captionsOn ? 'ON' : 'OFF'}
              </button>
            )}
          </div>

          {/* Iframe montado uma vez por vídeo: CC e modo sem fone agem no
              player vivo via API, sem remontar/reiniciar. No sem fone ele
              só continua montado (oculto e pausado) se já avisou onReady. */}
          {((studyMode === 'video' && isOnline) || (studyMode === 'silent_read' && playerReady)) && (
            <div className="video-frame-wrap" hidden={studyMode !== 'video'} aria-hidden={studyMode !== 'video' || undefined}>
              <iframe
                ref={playerFrameRef}
                key={activeVideo.youtubeId}
                src={buildYouTubeEmbedUrl(activeVideo.youtubeId, window.location.origin)}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                onLoad={() => sendPlayerCommand(listeningMessage(activeVideo.youtubeId))}
              />
            </div>
          )}
          {studyMode === 'video' && !isOnline && (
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
                  Troque para <strong>Sem fone (ler apostila)</strong> acima para ler o capítulo da apostila
                  desta disciplina agora — não é resumo nem transcrição do vídeo.
                </span>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setStudyMode('silent_read')}>
                  <BookOpen size={14} /> Abrir leitura da apostila
                </button>
              </div>
          )}
          {studyMode === 'silent_read' && (
            <div
              tabIndex={0}
              role="region"
              aria-label="Leitura da apostila da disciplina, sem resumo do vídeo (rolável)"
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
                overscrollBehavior: 'contain',
              }}
            >
              <div className="header-top-row">
                <span className="tag" style={{ color: 'var(--brand)' }}>
                  <VolumeX size={12} /> Leitura silenciosa •{' '}
                  {companion.kind === 'topic'
                    ? 'apostila do mesmo tópico'
                    : companion.kind === 'subject'
                      ? 'apostila da disciplina'
                      : 'sem capítulo vinculado'}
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
              <p className="video-silent-note">{companionNote(companion.kind)}</p>
              {companionArticle ? (
                <>
                  <h3 style={{ margin: 0, fontSize: '1.06rem' }}>{companionArticle.title}</h3>
                  {(companionArticle.subtitle || companionArticle.readTimeMin > 0) && (
                    <div className="video-silent-meta">
                      {companionArticle.subtitle}
                      {companionArticle.subtitle && companionArticle.readTimeMin > 0 ? ' • ' : ''}
                      {companionArticle.readTimeMin > 0 ? `leitura de ~${companionArticle.readTimeMin} min` : ''}
                    </div>
                  )}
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
                        <pre className="code-block" tabIndex={0} aria-label="Tabela ou código rolável horizontalmente">
                          <code>{sec.codeBlock}</code>
                        </pre>
                      )}
                    </div>
                  ))}
                </>
              ) : (
                <p style={{ margin: 0, fontSize: '0.9rem' }}>
                  Esta aula não tem capítulo da apostila vinculado. Abra a biblioteca de Apostilas para
                  consultar o material completo desta disciplina.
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
                {displayDurationHint(activeVideo.durationHint) && (
                  <span className="tag">{displayDurationHint(activeVideo.durationHint)}</span>
                )}
              </div>
              <h2 style={{ margin: 0, fontSize: '1.06rem', overflowWrap: 'break-word', textWrap: 'balance' }}>{activeVideo.title}</h2>
            </div>
            <div className="btn-row">
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => onToggleFavoriteVideo(activeVideo.id)}
                aria-pressed={isFav}
                aria-label={isFav ? 'Remover aula dos favoritos' : 'Favoritar aula'}
                title="Favoritar aula"
              >
                <Star size={14} fill={isFav ? 'currentColor' : 'none'} color={isFav ? 'var(--accent)' : 'currentColor'} />
              </button>
              <button
                type="button"
                className={`btn btn-sm ${isWatched ? 'btn-success' : 'btn-primary'}`}
                aria-pressed={isWatched}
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
              lang="pt-BR"
              spellCheck
              autoCapitalize="sentences"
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
                   aria-pressed={subjectFilter === item.id}
                   onClick={() =>
                     setSubjectFilter((prev) => (prev === item.id ? 'all' : (item.id as SubjectId)))
                   }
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
                // Tópico do concurso anterior não existe neste: sem reset,
                // a lista esvaziava com o select parecendo estar em "todos".
                setTopicFilter('all');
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
              <option value="all">{contestFilter === 'all' ? 'Todas as disciplinas' : 'Todas do Concurso'} ({allVideos.length})</option>
              {(contestFilter === 'all' ? ALL_SUBJECTS : selectedContest?.subjects ?? contestConfig.subjects).map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({videoCountBySubject.get(s.id) ?? 0})
                </option>
              ))}
              <option value="redacao">
                Prova Discursiva / Redação ({videoCountBySubject.get('redacao') ?? 0})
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
                aria-pressed={showAllVideos}
                onClick={() => setShowAllVideos((v) => !v)}
                 title="Mostrar também todas as aulas gerais relacionadas às disciplinas deste concurso"
              >
                 {showAllVideos ? 'Acervo completo: ligado' : 'Abrir acervo geral'}
              </button>
            )}
             <SearchInput
              className="video-search-field"
              value={search}
              onChange={setSearch}
              placeholder="Filtrar aula, professor, assunto..."
              ariaLabel="Filtrar videoaulas por título, professor ou assunto"
            />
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
            {filtered.length === 0 && (
              <div className="video-playlist-empty">
                <span>Nenhuma aula neste filtro. A aula em reprodução não foi interrompida.</span>
                {hasActiveFilters && (
                  <button type="button" className="btn btn-sm" onClick={clearFilters}>
                    Limpar filtros
                  </button>
                )}
              </div>
            )}
            {videoGroups.map((group) => (
              <React.Fragment key={group.id}>
                {contestFilter === 'all' && (
                  <div className="video-group-head">
                    <strong>{group.label}</strong>
                    <span className="tag tabular">{group.videos.length} {group.videos.length === 1 ? 'aula' : 'aulas'}</span>
                  </div>
                )}
                {group.subjects.map(({ subjectId, videos }) => (
                  <React.Fragment key={subjectId}>
                    <div className="video-subject-head">
                      <strong>{getSubjName(subjectId)}</strong>
                      <span className="tag tabular">{videos.filter((video) => watchedSet.has(video.id)).length}/{videos.length} vistas</span>
                    </div>
                    {videos.map((vid) => {
              const watched = watchedSet.has(vid.id);
              const fav = favoriteSet.has(vid.id);
              const isCurrent = activeVideo !== null && vid.id === activeVideo.id;
              const isEssential = contestFilter !== 'all' && vid.contestId === selectedContestId;
              const isCuratedSupport = contestFilter !== 'all' && !isEssential && curatedVideoIds.has(vid.id);
              const durationHint = displayDurationHint(vid.durationHint);
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => selectVideo(vid)}
                  className={`video-playlist-item ${isCurrent ? 'is-current' : ''}`}
                  aria-current={isCurrent ? 'true' : undefined}
                  aria-label={`${vid.title} — ${getSubjName(vid.subjectId)}${durationHint ? `, ${durationHint}` : ''}, ${watched ? 'vista' : 'não vista'}${fav ? ', favorita' : ''}${isCurrent ? ', aula atual' : ''}`}
                >
                  <div className={`video-playlist-icon ${watched ? 'is-watched' : ''}`} aria-hidden="true">
                    {watched ? <CheckCircle2 size={16} /> : <Play size={15} />}
                  </div>
                  <div className="video-item-copy" style={{ minWidth: 0, flex: 1 }}>
                    <div className="video-item-title">
                      {fav ? '★ ' : ''}
                      {vid.title}
                    </div>
                    <div className="video-item-meta">
                      {getSubjName(vid.subjectId)} • {vid.topicTag}
                      {durationHint && <span className="video-item-duration"> • {durationHint}</span>}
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
          </div>
        </div>
      </div>
    </div>
  );
};
