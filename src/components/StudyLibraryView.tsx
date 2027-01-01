import React, { Suspense, lazy, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { handleTablistKeyDown } from './tablistKeyboard';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Cloud,
  ExternalLink,
  FlaskConical,
  FileText,
  GraduationCap,
  HelpCircle,
  Lightbulb,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Star,
  Type,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { BookResource, ContestConfig, StudyArticle, SubjectId, UserStudyState } from '../types';
import { BOOK_RESOURCES, INITIAL_VIDEOS, STUDY_ARTICLES } from '../data/studyLibrary';
import { FOCUSED_VIDEO_LESSONS } from '../data/focusedStudyAdditions';
import { videoHasTopic } from '../data/videoTopicMap';
import { ALL_SUBJECTS, SUBJECT_MAP, TOPIC_TO_SUBJECT } from '../data/syllabus';
import { VADE_MECUM_LAWS, VADE_MECUM_PDF_LINKS } from '../data/vadeMecum';
import { deleteLocalPdf, getLocalPdfUrl, listLocalPdfs, saveLocalPdf, StoredPdfMeta } from '../services/idbStorage';
import { DriveCatalogSection } from './DriveCatalogSection';
import { ProgressBar } from './ProgressBar';
import { SearchInput } from './SearchInput';
import { LETTERS, matchesSearchTokens, normalizeSearch, searchTokens } from '../services/shared';

const VisualLab = lazy(() =>
  import('./VisualLab').then((m) => ({ default: m.VisualLab }))
);

/**
 * Texto de busca normalizado dos artigos, montado preguiçosamente na
 * primeira busca com termo e reaproveitado depois: normalizar o corpo
 * inteiro dos 233 artigos a cada tecla custava ~22 ms/tecla em desktop
 * (bem mais no celular); com o cache, ~1 ms. Quem nunca busca não paga
 * a montagem (~60 ms, uma vez). O `details` do tópico varia por
 * concurso e continua fora do cache (anexado na hora, é texto curto).
 */
let articleSearchCache: Map<string, { header: string; full: string }> | null = null;
function articleSearchText(a: StudyArticle): { header: string; full: string } {
  if (!articleSearchCache) {
    articleSearchCache = new Map(
      STUDY_ARTICLES.map((art) => {
        const header = normalizeSearch(`${art.title} ${art.subtitle} ${art.editalCode ?? ''}`);
        const glossaryText = (art.glossary ?? []).map((g) => `${g.term} ${g.definition}`).join(' ');
        const sectionsText = art.sections
          .map((sec) => `${sec.heading} ${sec.body} ${(sec.keyPoints ?? []).join(' ')} ${sec.codeBlock ?? ''} ${sec.callout ?? ''}`)
          .join(' ');
        const exText = art.concreteExample
          ? `${art.concreteExample.title} ${art.concreteExample.scenario} ${art.concreteExample.resolution}`
          : '';
        const body = normalizeSearch(`${art.tags.join(' ')} ${glossaryText} ${sectionsText} ${art.fgvTrap ?? ''} ${exText}`);
        return [art.id, { header, full: `${header} ${body}` }] as const;
      })
    );
  }
  return articleSearchCache.get(a.id) ?? { header: '', full: '' };
}

function readChapterCount(book: BookResource, state: UserStudyState): number {
  const totalChapters = book.offlineChapters?.length ?? 0;
  // Índices duplicados/fora da faixa (sync/import) inflavam a contagem:
  // "5/3 caps" e livro "completo" sem ter lido capítulo nenhum válido.
  const valid = new Set(
    (state.bookReadChapters?.[book.id] ?? []).filter(
      (idx) => Number.isInteger(idx) && idx >= 0 && idx < totalChapters
    )
  );
  return valid.size;
}

function isBookComplete(book: BookResource, state: UserStudyState): boolean {
  const totalChapters = book.offlineChapters?.length ?? 0;
  return (
    state.readBooks.includes(book.id) ||
    (totalChapters > 0 && readChapterCount(book, state) >= totalChapters)
  );
}

interface StudyLibraryViewProps {
  state: UserStudyState;
  activeContestId: string;
  contestConfig: ContestConfig;
  navRequest?: {
    subjectId: SubjectId | 'redacao' | 'all';
    topicId?: string;
    tab?: 'apostilas' | 'vademecum' | 'drive';
    vadeLawId?: string;
    autoplayVideo?: boolean;
    nonce: number;
  };
  onToggleReadArticle: (articleId: string) => void;
  onSaveArticleNote: (articleId: string, note: string) => void;
  onToggleReadBook: (bookId: string) => void;
  onToggleFavoriteBook: (bookId: string) => void;
  onToggleBookChapter: (bookId: string, chapterIdx: number) => void;
  onAddCustomBook: (book: BookResource) => void;
  onToggleVadeHighlight?: (articleId: string, color: 'yellow' | 'green' | 'blue') => void;
  onToggleReadVadeArticle?: (articleId: string) => void;
  onToggleFavoriteVadeArticle?: (articleId: string) => void;
  onToggleCompletedDriveId?: (id: string) => void;
  onToggleEnemUnitItem?: (id: string) => void;
  onGoToQuestions: (subjectId: SubjectId, topicId?: string) => void;
  onToggleWatchedVideo?: (videoId: string) => void;
}

type ReaderTheme = 'default' | 'sepia' | 'oled';

/** Rolagem suave só para quem não pediu reduced-motion (como no Edital). */
function scrollBehavior(): ScrollBehavior {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';
}

export const StudyLibraryView: React.FC<StudyLibraryViewProps> = ({
  state,
  activeContestId,
  contestConfig,
  navRequest,
  onToggleReadArticle,
  onSaveArticleNote,
  onToggleReadBook,
  onToggleFavoriteBook,
  onToggleBookChapter,
  onAddCustomBook,
  onToggleVadeHighlight,
  onToggleReadVadeArticle,
  onToggleFavoriteVadeArticle,
  onToggleCompletedDriveId,
  onToggleEnemUnitItem,
  onGoToQuestions,
  onToggleWatchedVideo,
}) => {
  const [tab, setTab] = useState<'apostilas' | 'livros' | 'vademecum' | 'pdfs' | 'drive' | 'labvisual'>('apostilas');
  const [vadeLawId, setVadeLawId] = useState<string>(VADE_MECUM_LAWS[0].id);
  const [vadeQuery, setVadeQuery] = useState('');
  const deferredVadeQuery = useDeferredValue(vadeQuery);
  const [vadeOnlyHighYield, setVadeOnlyHighYield] = useState(false);
  const [vadeOnlyFav, setVadeOnlyFav] = useState(false);
  const [vadeSearchAllLaws, setVadeSearchAllLaws] = useState(false);
  const [vadeFlashMode, setVadeFlashMode] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [localPdfs, setLocalPdfs] = useState<StoredPdfMeta[]>([]);
  const [pdfsLoaded, setPdfsLoaded] = useState(false);
  const [activePdfUrl, setActivePdfUrl] = useState<string | null>(null);
  const [activePdfName, setActivePdfName] = useState<string>('');
  const [activePdfId, setActivePdfId] = useState<string | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'redacao' | 'all'>(navRequest?.subjectId ?? 'all');
  const [showAllCatalog, setShowAllCatalog] = useState(false);
  const [onlyUnread, setOnlyUnread] = useState(false);
  const [onlyFavBooks, setOnlyFavBooks] = useState(false);
  const [search, setSearch] = useState('');
  // A lista filtra pelo valor diferido: digitar nunca espera a filtragem.
  const deferredSearch = useDeferredValue(search);
  const [expandedGroup, setExpandedGroup] = useState<SubjectId | 'redacao' | null>(
    contestConfig.subjects[0]?.id ?? 'tecnologia'
  );
  // Grupo recolhido manualmente enquanto filtro/busca força todos
  // abertos (trigger era botão morto nesse estado). Limpa sem força.
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [openArticle, setOpenArticle] = useState<StudyArticle | null>(null);
  const [openBook, setOpenBook] = useState<BookResource | null>(null);
  const [fontScale, setFontScale] = useState<number>(100);
  const [readerTheme, setReaderTheme] = useState<ReaderTheme>('default');
  const [activityAnswers, setActivityAnswers] = useState<Record<string, number>>({});
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  // Formulário para adicionar livro / apostila pessoal (para concurso ativo ou futuros concursos)
  const [showAddBook, setShowAddBook] = useState(false);
  const [bkTitle, setBkTitle] = useState('');
  const [bkAuthor, setBkAuthor] = useState('');
  const [bkSubj, setBkSubj] = useState<SubjectId | 'redacao'>(contestConfig.subjects[0]?.id ?? 'direito');
  const [bkUrl, setBkUrl] = useState('');
  const [bkContent, setBkContent] = useState('');

  const stopSpeechGlobal = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  };

  const speakText = (id: string, text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speakingId === id) {
      stopSpeechGlobal();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'pt-BR';
    const rate = state.settings?.speechRate;
    utter.rate = typeof rate === 'number' && Number.isFinite(rate) ? Math.min(2, Math.max(0.5, rate)) : 1.0;
    // onend/onerror da fala anterior (cancelada) não pode apagar o id da nova.
    utter.onend = () => setSpeakingId((cur) => (cur === id ? null : cur));
    utter.onerror = () => setSpeakingId((cur) => (cur === id ? null : cur));
    setSpeakingId(id);
    window.speechSynthesis.speak(utter);
  };

  useEffect(() => {
    listLocalPdfs().then(setLocalPdfs).catch(() => {}).finally(() => setPdfsLoaded(true));
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    return () => {
      if (activePdfUrl && activePdfUrl.startsWith('blob:')) {
        URL.revokeObjectURL(activePdfUrl);
      }
    };
  }, [activePdfUrl]);

  useEffect(() => {
    stopSpeechGlobal();
  }, [tab, openArticle?.id, openBook?.id]);

  useEffect(() => {
    if (subjectFilter === 'all' && !search.trim()) {
      setCollapsedGroups((prev) => (Object.keys(prev).length ? {} : prev));
    }
  }, [subjectFilter, search]);

  const visibleSubjects = showAllCatalog ? ALL_SUBJECTS : contestConfig.subjects;
  const visibleSubjectIds = useMemo(
    () => new Set<string>(visibleSubjects.map((s) => s.id)),
    [visibleSubjects]
  );
  const contestEffectiveTopicIds = useMemo(
    () => new Set<string>(contestConfig.subjects.flatMap((s) => s.topics.map((t) => t.id))),
    [contestConfig.subjects]
  );
  const contestSubjMap = useMemo(
    () => Object.fromEntries(contestConfig.subjects.map((s) => [s.id, s])),
    [contestConfig.subjects]
  );
  const disciplineOrder: (SubjectId | 'redacao')[] = useMemo(
    () => [...visibleSubjects.map((s) => s.id), 'redacao'],
    [visibleSubjects]
  );

  const contestScopedArticles = useMemo(
    () =>
      STUDY_ARTICLES.filter((a) => {
        if (a.subjectId === 'redacao') return contestConfig.hasDiscursiva;
        if (!contestSubjMap[a.subjectId]) return false;
        return !a.topicId || contestEffectiveTopicIds.has(a.topicId);
      }),
    [contestConfig.hasDiscursiva, contestSubjMap, contestEffectiveTopicIds]
  );
  const contestReadArticleCount = useMemo(
    () => contestScopedArticles.filter((a) => state.readArticles.includes(a.id)).length,
    [contestScopedArticles, state.readArticles]
  );

  const lastNavNonceRef = useRef(0);
  useEffect(() => {
    if (!navRequest || navRequest.nonce === 0) return;
    // contestEffectiveTopicIds muda ao trocar de concurso: sem a guarda de
    // nonce, o deep-link antigo reabria a apostila e roubava a aba atual.
    if (lastNavNonceRef.current === navRequest.nonce) return;
    lastNavNonceRef.current = navRequest.nonce;
    if (navRequest.tab === 'vademecum') {
      setTab('vademecum');
      setOpenArticle(null);
      setOpenBook(null);
      if (navRequest.vadeLawId && VADE_MECUM_LAWS.some((l) => l.id === navRequest.vadeLawId)) {
        setVadeLawId(navRequest.vadeLawId);
      }
      return;
    }
    if (navRequest.tab === 'drive') {
      setTab('drive');
      setOpenArticle(null);
      setOpenBook(null);
      return;
    }
    setTab('apostilas');
    setSubjectFilter(navRequest.subjectId);
    if (navRequest.subjectId !== 'all') {
      setExpandedGroup(navRequest.subjectId);
      const exactMatch = navRequest.topicId
        ? STUDY_ARTICLES.find((a) => a.topicId === navRequest.topicId)
        : undefined;
      const fallbackMatch = STUDY_ARTICLES.find((a) => a.subjectId === navRequest.subjectId);
      const target = exactMatch ?? fallbackMatch ?? null;
      if (target) {
        if (target.topicId && !contestEffectiveTopicIds.has(target.topicId)) {
          setShowAllCatalog(true);
        }
        setOpenArticle(target);
        // Deep-link do botão Vídeo do edital: já abre tocando a 1ª videoaula
        // do tópico (embed nocookie com autoplay=1). Offline, mantém a
        // thumbnail e só rola até o vídeo com foco no botão Assistir —
        // o leitor continua utilizável sem rede.
        const firstVideo = target.topicId
          ? [...FOCUSED_VIDEO_LESSONS, ...INITIAL_VIDEOS].find((v) => videoHasTopic(v, target.topicId!))
          : undefined;
        if (navRequest.autoplayVideo && firstVideo && navigator.onLine) {
          setPlayingVideoId(firstVideo.id);
        } else {
          setPlayingVideoId(null);
        }
        if (navRequest.autoplayVideo && firstVideo) {
          window.setTimeout(() => {
            const section = document.querySelector('.reader-video');
            section?.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
            if (!navigator.onLine) {
              section?.querySelector<HTMLButtonElement>('.reader-video-thumb')?.focus({ preventScroll: true });
            }
          }, 450);
        }
      } else {
        setPlayingVideoId(null);
      }
    } else {
      setOpenArticle(null);
    }
  }, [navRequest?.nonce, navRequest?.subjectId, navRequest?.topicId, navRequest?.tab, navRequest?.vadeLawId, navRequest?.autoplayVideo, contestEffectiveTopicIds]);

  useEffect(() => {
    if (subjectFilter !== 'all' && subjectFilter !== 'redacao' && !visibleSubjectIds.has(subjectFilter)) {
      setSubjectFilter('all');
      setExpandedGroup(contestConfig.subjects[0]?.id ?? null);
    }
    // Com o acervo aberto o formulário oferece ALL_SUBJECTS: validar só
    // contra o concurso resetava a disciplina escolhida na hora.
    if (bkSubj !== 'redacao' && !visibleSubjectIds.has(bkSubj)) {
      setBkSubj(contestConfig.subjects[0]?.id ?? 'direito');
    }
  }, [contestConfig, visibleSubjectIds, subjectFilter, bkSubj]);

  const allBooks = useMemo(
    () => [...(state.customBooks ?? []), ...BOOK_RESOURCES],
    [state.customBooks]
  );

  const { filteredArticles, bodyOnlyMatches } = useMemo(() => {
    const tokens = searchTokens(deferredSearch);
    const matchedBodyOnly = new Set<string>();
    const list = STUDY_ARTICLES.filter((a) => {
      if (!showAllCatalog) {
        if (a.subjectId === 'redacao') {
          if (!contestConfig.hasDiscursiva && subjectFilter !== 'redacao') return false;
        } else {
          if (!visibleSubjectIds.has(a.subjectId)) return false;
          if (a.topicId && !contestEffectiveTopicIds.has(a.topicId)) return false;
        }
      }
      if (subjectFilter !== 'all' && a.subjectId !== subjectFilter) return false;
      if (onlyUnread && state.readArticles.includes(a.id)) return false;
      if (tokens.length === 0) return true;
      const searchText = articleSearchText(a);
      if (matchesSearchTokens(searchText.header, tokens)) return true;

      const topicDetails =
        a.subjectId !== 'redacao' && a.topicId
          ? (contestSubjMap[a.subjectId]?.topics ?? SUBJECT_MAP[a.subjectId].topics).find((t) => t.id === a.topicId)
              ?.details ?? ''
          : '';
      const fullText = topicDetails
        ? `${searchText.full} ${normalizeSearch(topicDetails)}`
        : searchText.full;
      if (matchesSearchTokens(fullText, tokens)) {
        matchedBodyOnly.add(a.id);
        return true;
      }
      return false;
    });
    return { filteredArticles: list, bodyOnlyMatches: matchedBodyOnly };
  }, [
    subjectFilter,
    onlyUnread,
    deferredSearch,
    state.readArticles,
    showAllCatalog,
    visibleSubjectIds,
    contestEffectiveTopicIds,
    contestConfig.hasDiscursiva,
    contestSubjMap,
  ]);

  const groupedArticles = useMemo(() => {
    return disciplineOrder.map((subjId) => {
      const items = filteredArticles.filter((a) => a.subjectId === subjId);
      const totalForSubj = STUDY_ARTICLES.filter((a) => {
        if (a.subjectId !== subjId) return false;
        if (!showAllCatalog && subjId !== 'redacao' && a.topicId && !contestEffectiveTopicIds.has(a.topicId)) {
          return false;
        }
        return true;
      });
      const readCount = totalForSubj.filter((a) => state.readArticles.includes(a.id)).length;
      const info = subjId === 'redacao' ? null : (contestSubjMap[subjId] ?? SUBJECT_MAP[subjId]);
      return {
        subjectId: subjId,
        label: subjId === 'redacao' ? 'Prova Discursiva (Redação)' : (info?.name ?? subjId),
        shortLabel: subjId === 'redacao' ? 'Redação' : (info?.shortName ?? subjId),
        moduleLabel:
          subjId === 'redacao'
            ? 'Discursiva'
            : info?.module === 'gerais'
              ? `Gerais • Peso ${info.weight}`
              : `Específicos • Peso ${info?.weight ?? 1}`,
        items,
        readCount,
        totalCount: totalForSubj.length,
      };
    }).filter((g) => g.items.length > 0);
  }, [disciplineOrder, filteredArticles, state.readArticles, contestSubjMap, showAllCatalog, contestEffectiveTopicIds]);

  const scopedBooks = useMemo(
    () => allBooks.filter((book) => {
      if (!showAllCatalog && book.contestId && book.contestId !== activeContestId) return false;
      if (!showAllCatalog && book.excludeContestIds?.includes(activeContestId)) return false;
      if (!showAllCatalog && book.subjectId !== 'redacao' && !visibleSubjectIds.has(book.subjectId)) return false;
      return true;
    }),
    [allBooks, activeContestId, showAllCatalog, visibleSubjectIds]
  );

  const filteredBooks = useMemo(() => {
    const tokens = searchTokens(deferredSearch);
    return scopedBooks.filter((book) => {
      if (subjectFilter !== 'all' && book.subjectId !== subjectFilter) return false;
      // Livro concluído por capítulos também é "lido" no filtro.
      if (onlyUnread && isBookComplete(book, state)) return false;
      if (onlyFavBooks && !(state.favoriteBooks ?? []).includes(book.id)) return false;
      if (tokens.length === 0) return true;
      return matchesSearchTokens(
        normalizeSearch(`${book.title} ${book.author} ${book.description} ${book.offlineExcerpt}`),
        tokens
      );
    });
  }, [scopedBooks, subjectFilter, onlyUnread, onlyFavBooks, deferredSearch, state]);

  const getSubjectName = (id: SubjectId | 'redacao') =>
    id === 'redacao' ? 'Prova Discursiva (Redação)' : SUBJECT_MAP[id]?.name ?? id;

  const openChapter = (art: StudyArticle) => {
    // Sem reset, voltar e abrir outro capítulo com a mesma videoaula
    // já abria o iframe tocando (autoplay) sem o usuário pedir.
    setPlayingVideoId(null);
    setOpenArticle(art);
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  const handleCreateBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bkTitle.trim()) return;
    const rawBlocks = bkContent
      .split(/\n\s*\n/)
      .map((s) => s.trim())
      .filter(Boolean);
    const chapters = rawBlocks.map((blk, i) => {
      const lines = blk.split('\n');
      if (lines.length > 1 && lines[0].startsWith('#')) {
        return { title: lines[0].replace(/^#+\s*/, ''), content: lines.slice(1).join('\n').trim() };
      }
      return { title: `Seção ${i + 1}`, content: blk };
    });

    const created: BookResource = {
      id: `book-usr-${Date.now()}`,
      subjectId: bkSubj,
      contestId: activeContestId,
      title: bkTitle.trim(),
      author: bkAuthor.trim() || 'Minha Biblioteca Pessoal',
      type: 'apostila',
      description: chapters[0]?.content.slice(0, 180) || 'Material pessoal salvo offline e sincronizado no GitHub.',
      // Só http(s): javascript:/data: colado no formulário viraria link
      // clicável na biblioteca (e sincronizaria para outros aparelhos).
      url: /^https?:\/\//i.test(bkUrl.trim()) ? bkUrl.trim() : '#',
      offlineExcerpt: chapters[0]?.content.slice(0, 220) || bkTitle.trim(),
      offlineChapters: chapters.length > 0 ? chapters : [{ title: 'Conteúdo Principal', content: bkTitle.trim() }],
      isCustom: true,
    };
    onAddCustomBook(created);
    setBkTitle('');
    setBkAuthor('');
    setBkUrl('');
    setBkContent('');
    setShowAddBook(false);
    setOpenBook(created);
  };

  const readerThemeClass =
    readerTheme === 'sepia' ? 'reader-theme-sepia' : readerTheme === 'oled' ? 'reader-theme-oled' : '';

  const renderReaderThemeControls = () => (
    <div className="btn-row" role="group" aria-label="Tema de leitura">
      <button
        type="button"
        aria-pressed={readerTheme === 'default'}
        className={`btn btn-sm ${readerTheme === 'default' ? 'btn-primary' : ''}`}
        onClick={() => setReaderTheme('default')}
      >
        Padrão
      </button>
      <button
        type="button"
        aria-pressed={readerTheme === 'sepia'}
        className={`btn btn-sm ${readerTheme === 'sepia' ? 'btn-primary' : ''}`}
        onClick={() => setReaderTheme('sepia')}
      >
        Sépia
      </button>
      <button
        type="button"
        aria-pressed={readerTheme === 'oled'}
        className={`btn btn-sm ${readerTheme === 'oled' ? 'btn-primary' : ''}`}
        onClick={() => setReaderTheme('oled')}
      >
        OLED
      </button>
    </div>
  );

  // ==================== LEITOR INTERATIVO DE APOSTILA DETALHADA ====================
  if (openArticle) {
    const isRead = state.readArticles.includes(openArticle.id);
    const sameSubjectChapters = STUDY_ARTICLES.filter((a) => {
      if (a.subjectId !== openArticle.subjectId) return false;
      if (!showAllCatalog && a.subjectId !== 'redacao' && a.topicId && !contestEffectiveTopicIds.has(a.topicId)) {
        return false;
      }
      return true;
    });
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
    const activeTopicMeta =
      openArticle.subjectId !== 'redacao' && openArticle.topicId
        ? (contestSubjMap[openArticle.subjectId]?.topics ?? SUBJECT_MAP[openArticle.subjectId].topics).find(
            (t) => t.id === openArticle.topicId
          )
        : undefined;
    const isChapterSpeaking = speakingId === `art-${openArticle.id}`;
    const toggleChapterAudio = () => {
      const fullText = [
        openArticle.title,
        openArticle.subtitle,
        ...openArticle.sections.map((s) => `${s.heading}. ${s.body} ${(s.keyPoints ?? []).join('. ')}`),
      ].join('. ');
      speakText(`art-${openArticle.id}`, fullText);
    };
    const scrollToSec = (elId: string) => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
      // Foco acompanha o salto: sem isso o teclado continua no chip do
      // sumário e o próximo Tab volta para o topo do capítulo.
      el.focus({ preventScroll: true });
    };

    return (
      <div className="view-stack">
        <div
          className="card u-between-10"
        >
          <button type="button" className="btn btn-sm" onClick={() => setOpenArticle(null)}>
            <ArrowLeft size={14} /> Voltar às Apostilas
          </button>
          <div className="btn-row">
            <button
              type="button"
              className={`btn btn-sm ${isChapterSpeaking ? 'btn-danger' : ''}`}
              aria-pressed={isChapterSpeaking}
              onClick={toggleChapterAudio}
              title="Ouvir este capítulo em áudio offline"
            >
              {isChapterSpeaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
              {isChapterSpeaking ? 'Parar Áudio' : `Ouvir (${state.settings?.speechRate ?? 1}x)`}
            </button>
            {renderReaderThemeControls()}
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setFontScale((s) => Math.max(85, s - 10))}
              disabled={fontScale <= 85}
              aria-label="Diminuir fonte"
              title={`Fonte em ${fontScale}%`}
            >
              <Type size={13} /> A-
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setFontScale((s) => Math.min(135, s + 10))}
              disabled={fontScale >= 135}
              aria-label="Aumentar fonte"
              title={`Fonte em ${fontScale}%`}
            >
              <Type size={15} /> A+
            </button>
            {openArticle.subjectId !== 'redacao' && (
              <button
                type="button"
                className="btn btn-sm"
                onClick={() => onGoToQuestions(openArticle.subjectId as SubjectId, openArticle.topicId)}
              >
                <HelpCircle size={14} /> Questões do Tópico
              </button>
            )}
            <button
              type="button"
              className={`btn btn-sm ${isRead ? 'btn-success' : 'btn-primary'}`}
              aria-pressed={isRead}
              onClick={() => onToggleReadArticle(openArticle.id)}
            >
              <CheckCircle2 size={15} /> {isRead ? 'Lido ✓' : 'Concluir'}
            </button>
          </div>
        </div>

        <article className={`card reader-article ${readerThemeClass}`} style={{ fontSize: `${fontScale}%` }}>
          <div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
              {openArticle.editalCode && (
                <span className="tag" style={{ background: 'var(--brand)', color: 'var(--brand-contrast)' }}>
                  Edital {openArticle.editalCode}
                </span>
              )}
              <span className="tag u-ink-brand">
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

          {activeTopicMeta && (
            <div className="callout-box" style={{ display: 'grid', gap: 6, fontSize: '0.85em' }}>
              <strong className="u-ink-brand">
                Cobertura Literal deste Item no Edital ([{activeTopicMeta.code}] {activeTopicMeta.title}):
              </strong>
              <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 3 }}>
                {activeTopicMeta.details
                  .split(/[;.]/)
                  .map((p) => p.trim())
                  .filter((p) => p.length > 3)
                  .map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
              </ul>
            </div>
          )}


          {openArticle.topicId && (() => {
            const topicVideos = [...FOCUSED_VIDEO_LESSONS, ...INITIAL_VIDEOS].filter(
              (v) => videoHasTopic(v, openArticle.topicId!)
            );
            if (topicVideos.length === 0) return null;
            return (
              <section aria-label="Videoaula deste tópico" className="reader-video">
                <h2 className="reader-video-heading">
                  <Play size={16} /> Videoaula deste tópico
                </h2>
                {topicVideos.map((video) => {
                  const watched = state.watchedVideos.includes(video.id);
                  return (
                    <div key={video.id} className="reader-video-card">
                      {playingVideoId === video.id ? (
                        <div className="video-frame-wrap">
                          <iframe
                            title={video.title}
                            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&autoplay=1&hl=pt`}
                            allow="accelerometer; autoplay; encrypted-media; picture-in-picture"
                            allowFullScreen
                          />
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPlayingVideoId(video.id)}
                          aria-label={`Assistir: ${video.title}`}
                          className="reader-video-thumb"
                        >
                          <img
                            src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
                            alt=""
                            width={480}
                            height={360}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="reader-video-play">
                            <span>
                              <Play size={18} /> Assistir aqui
                            </span>
                          </span>
                        </button>
                      )}
                      <div className="reader-video-meta">
                        <div className="reader-video-meta-copy">
                          <strong>{video.title}</strong>
                          <div>{video.channel} • {video.topicTag}</div>
                        </div>
                        {onToggleWatchedVideo && (
                          <button
                            type="button"
                            className={`btn btn-sm ${watched ? 'btn-success' : ''}`}
                            onClick={() => onToggleWatchedVideo(video.id)}
                          >
                            <CheckCircle2 size={14} /> {watched ? 'Assistido ✓' : 'Marcar assistido'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </section>
            );
          })()}

          {/* Sumário Rápido Clicável */}
          <nav aria-label="Sumário rápido do capítulo" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', padding: '10px 12px', borderRadius: 10, background: 'var(--surface-2)' }}>
            <span style={{ fontSize: '0.78em', fontWeight: 700, color: 'var(--muted)', alignSelf: 'center', marginRight: 4 }}>
              Sumário:
            </span>
            {openArticle.sections.map((sec, idx) => (
              <button
                key={idx}
                type="button"
                className="tag"
                style={{ cursor: 'pointer', border: '1px solid var(--border)' }}
                title={sec.heading}
                aria-label={`Ir para a seção: ${sec.heading}`}
                onClick={() => scrollToSec(`reader-sec-${idx}`)}
              >
                {sec.heading.length > 28
                  ? `${sec.heading.slice(0, 28).replace(/\s+\S*$/, '')}…`
                  : sec.heading}
              </button>
            ))}
            {openArticle.glossary && openArticle.glossary.length > 0 && (
              <button type="button" className="tag u-cursor" onClick={() => scrollToSec('reader-glossary')}>
                Glossário ({openArticle.glossary.length})
              </button>
            )}
            {openArticle.concreteExample && (
              <button type="button" className="tag u-cursor" onClick={() => scrollToSec('reader-example')}>
                Exemplo Prático
              </button>
            )}
            {activities.length > 0 && (
              <button type="button" className="tag u-cursor" onClick={() => scrollToSec('reader-activities')}>
                Atividades ({activities.length})
              </button>
            )}
          </nav>

          {openArticle.sections.map((sec, idx) => (
            <section
              key={idx}
              id={`reader-sec-${idx}`}
              tabIndex={-1}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                paddingTop: 14,
                borderTop: '1px solid var(--border)',
                scrollMarginTop: 76,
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
                <pre className="code-block" tabIndex={0} aria-label="Tabela ou código rolável horizontalmente">
                  <code>{sec.codeBlock}</code>
                </pre>
              )}
              {sec.callout && <div className="callout-box">{sec.callout}</div>}
            </section>
          ))}

          {openArticle.glossary && openArticle.glossary.length > 0 && (
            <section id="reader-glossary" tabIndex={-1} style={{ paddingTop: 16, borderTop: '1px solid var(--border)', display: 'grid', gap: 10, scrollMarginTop: 76 }}>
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

          {openArticle.concreteExample && (
            <section id="reader-example" tabIndex={-1} className="concrete-example-box" style={{ scrollMarginTop: 76 }}>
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

          {openArticle.fgvTrap && (
            <section className="fgv-trap-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 800, marginBottom: 4 }}>
                <AlertTriangle size={16} /> Pegadinha Clássica de Banca ({contestConfig.banca})
              </div>
              <p style={{ margin: 0, fontSize: '0.92em', lineHeight: 1.6 }}>{openArticle.fgvTrap}</p>
            </section>
          )}

          {activities.length > 0 && (
            <section id="reader-activities" tabIndex={-1} style={{ paddingTop: 16, borderTop: '1px solid var(--border)', display: 'grid', gap: 12, scrollMarginTop: 76 }}>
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
                    <div className="u-row-wrap-6">
                      <span className="tag u-ink-brand">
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
                            aria-disabled={isAnswered || undefined}
                            onClick={() => {
                              if (isAnswered) return;
                              setActivityAnswers((prev) => ({ ...prev, [act.id]: optIdx }));
                            }}
                          >
                            <span className="option-letter">{LETTERS[optIdx]}</span>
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
                <div className="u-flex-end">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onGoToQuestions(openArticle.subjectId as SubjectId, openArticle.topicId)}
                  >
                    Treinar Questões deste Tópico <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </section>
          )}

          <div style={{ paddingTop: 14, borderTop: '1px solid var(--border)' }}>
            <label style={{ display: 'grid', gap: 6, fontSize: '0.88rem', fontWeight: 700 }}>
              Minhas Anotações deste Capítulo (salvas offline e sincronizadas na conta)
              <textarea
                className="textarea"
                rows={4}
                placeholder="Escreva seus pontos-chave, macetes ou dúvidas sobre este capítulo..."
                lang="pt-BR"
                spellCheck
                autoCapitalize="sentences"
                value={state.articleNotes[openArticle.id] || ''}
                onChange={(e) => onSaveArticleNote(openArticle.id, e.target.value)}
              />
            </label>
          </div>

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
              <button type="button" className="btn btn-sm" onClick={() => openChapter(prevChapter)} aria-label={`Capítulo anterior: ${prevChapter.title}`} title={prevChapter.title}>
                <ArrowLeft size={14} /> {prevChapter.editalCode ?? 'Anterior'}
              </button>
            ) : (
              <span />
            )}

            <button
              type="button"
              className={`btn btn-sm ${isRead ? 'btn-success' : 'btn-outline'}`}
              aria-pressed={isRead}
              onClick={() => onToggleReadArticle(openArticle.id)}
            >
              <CheckCircle2 size={14} /> {isRead ? 'Lido ✓' : 'Marcar Capítulo como Lido'}
            </button>

            {nextChapter ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => openChapter(nextChapter)} aria-label={`Próximo capítulo: ${nextChapter.title}`} title={nextChapter.title}>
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

  // ==================== LEITOR DE LIVRO / LEI SECA OFFLINE COM PROGRESSO POR CAPÍTULO ====================
  if (openBook) {
    const readChs = state.bookReadChapters?.[openBook.id] ?? [];
    const totalChs = openBook.offlineChapters?.length ?? 0;
    const readChCount = readChapterCount(openBook, state);
    const isBookRead = isBookComplete(openBook, state);
    const isFav = (state.favoriteBooks ?? []).includes(openBook.id);
    const chPct = totalChs > 0 ? Math.round((readChCount / totalChs) * 100) : isBookRead ? 100 : 0;

    return (
      <div className="view-stack">
        <div
          className="card u-between-10"
        >
          <button type="button" className="btn btn-sm" onClick={() => setOpenBook(null)}>
            <ArrowLeft size={14} /> Voltar aos Livros &amp; Leis
          </button>
          <div className="btn-row">
            {renderReaderThemeControls()}
            <button type="button" className="btn btn-sm" onClick={() => setFontScale((s) => Math.max(85, s - 10))} disabled={fontScale <= 85} aria-label="Diminuir fonte" title={`Fonte em ${fontScale}%`}>
              A-
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setFontScale((s) => Math.min(135, s + 10))} disabled={fontScale >= 135} aria-label="Aumentar fonte" title={`Fonte em ${fontScale}%`}>
              A+
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => onToggleFavoriteBook(openBook.id)}
              aria-pressed={isFav}
              aria-label={isFav ? `Desfavoritar livro: ${openBook.title}` : `Favoritar livro: ${openBook.title}`}
            >
              <Star size={14} fill={isFav ? 'currentColor' : 'none'} color={isFav ? 'var(--accent)' : 'currentColor'} />
            </button>
            {openBook.url && openBook.url !== '#' && (
              <a href={openBook.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                <ExternalLink size={14} /> Texto Integral
              </a>
            )}
            <button
              type="button"
              className={`btn btn-sm ${isBookRead ? 'btn-success' : 'btn-primary'}`}
              aria-pressed={isBookRead}
              onClick={() => onToggleReadBook(openBook.id)}
            >
              <CheckCircle2 size={15} /> {isBookRead ? 'Livro Lido ✓' : 'Concluir Livro'}
            </button>
          </div>
        </div>

        <article className={`card reader-article ${readerThemeClass}`} style={{ fontSize: `${fontScale}%` }}>
          <div>
            <div className="u-row-wrap-8">
              <span className="tag u-ink-brand">
                {getSubjectName(openBook.subjectId)}
              </span>
              {totalChs > 0 && (
                <span className="tag tabular">
                  Capítulos lidos: {readChCount}/{totalChs} ({chPct}%)
                </span>
              )}
            </div>
            <h1 style={{ margin: '8px 0 4px', fontSize: '1.4em' }}>{openBook.title}</h1>
            <div style={{ fontSize: '0.86em', color: 'var(--muted)', fontWeight: 600 }}>{openBook.author}</div>
          </div>

          {totalChs > 0 && (
            <ProgressBar value={chPct} label="Capítulos lidos deste livro" />
          )}

          <p style={{ margin: 0, lineHeight: 1.7 }}>{openBook.description}</p>

          <div className="explanation-box">
            <strong>Trecho Essencial (Literal):</strong> “{openBook.offlineExcerpt}”
          </div>

          {openBook.offlineChapters && openBook.offlineChapters.length > 0 && (
            <div className="u-stack-14">
              {openBook.offlineChapters.map((ch, idx) => {
                const doneCh = readChs.includes(idx);
                return (
                  <section
                    key={idx}
                    style={{ paddingTop: 14, borderTop: '1px solid var(--border)', display: 'grid', gap: 8 }}
                  >
                    <div className="header-top-row">
                      <h2 style={{ margin: 0, fontSize: '1.08em', color: 'var(--brand)' }}>{ch.title}</h2>
                      <button
                        type="button"
                        aria-pressed={doneCh}
                        className={`btn btn-sm ${doneCh ? 'btn-success' : ''}`}
                        onClick={() => onToggleBookChapter(openBook.id, idx)}
                      >
                        <CheckCircle2 size={14} /> {doneCh ? 'Capítulo Lido ✓' : 'Marcar Capítulo'}
                      </button>
                    </div>
                    <p style={{ margin: 0, lineHeight: 1.78, whiteSpace: 'pre-line' }}>{ch.content}</p>
                  </section>
                );
              })}
            </div>
          )}
        </article>
      </div>
    );
  }

  // ==================== BIBLIOTECA ORGANIZADA ====================
  return (
    <div className="view-stack">
      <div className="card compact-header">
        <div>
          <h1 className="page-h1 u-row-8">
            <BookOpen size={20} color="var(--brand)" /> Biblioteca Completa (100% Offline)
          </h1>
          <p className="page-sub">
            <strong>
              {showAllCatalog
                ? `${STUDY_ARTICLES.filter((a) => state.readArticles.includes(a.id)).length}/${STUDY_ARTICLES.length}`
                : `${contestReadArticleCount}/${contestScopedArticles.length}`}{' '}
              apostilas
            </strong>{' '}
            detalhadas ({showAllCatalog ? 'acervo total' : '100% do edital ativo'}) •{' '}
            <strong>{scopedBooks.filter((book) => isBookComplete(book, state)).length}/{scopedBooks.length} livros/leis</strong> •{' '}
            <strong>11 cenas no Laboratório Visual</strong>.
          </p>
        </div>

        <div className="tablist-row" role="tablist" aria-label="Tipo de material de estudo" onKeyDown={handleTablistKeyDown}>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={tab === 'apostilas'} tabIndex={tab === 'apostilas' ? 0 : -1}
            onClick={() => setTab('apostilas')}
          >
            Apostilas ({showAllCatalog ? STUDY_ARTICLES.length : contestScopedArticles.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={tab === 'livros'} tabIndex={tab === 'livros' ? 0 : -1}
            onClick={() => setTab('livros')}
          >
            Leis &amp; Livros ({scopedBooks.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={tab === 'vademecum'} tabIndex={tab === 'vademecum' ? 0 : -1}
            onClick={() => setTab('vademecum')}
          >
            Vade Mecum ({VADE_MECUM_LAWS.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={tab === 'pdfs'} tabIndex={tab === 'pdfs' ? 0 : -1}
            onClick={() => {
              setTab('pdfs');
              listLocalPdfs().then(setLocalPdfs).catch(() => {}).finally(() => setPdfsLoaded(true));
            }}
          >
            PDFs Offline ({localPdfs.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item u-inline-row-5"
            aria-selected={tab === 'drive'} tabIndex={tab === 'drive' ? 0 : -1}
            onClick={() => setTab('drive')}
          >
            <Cloud size={14} /> Drive &amp; Cursos
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item u-inline-row-5"
            aria-selected={tab === 'labvisual'} tabIndex={tab === 'labvisual' ? 0 : -1}
            onClick={() => setTab('labvisual')}
          >
            <FlaskConical size={14} /> Lab Visual (11)
          </button>
        </div>

        {(tab === 'apostilas' || tab === 'livros') && (
          <div className="filter-bar lib-filter-bar">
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
              <option value="all">Todas ({visibleSubjects.length} matérias)</option>
              {visibleSubjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
              <option value="redacao">Prova Discursiva (Redação)</option>
            </select>

            <button
              type="button"
              className={`btn btn-sm ${showAllCatalog ? 'btn-primary' : ''}`}
              aria-pressed={showAllCatalog}
              onClick={() => setShowAllCatalog((v) => !v)}
              title="Mostrar também apostilas e livros de outros concursos"
            >
              {showAllCatalog ? 'Acervo: Todos Editais' : `Só ${contestConfig.name.split('—')[0].trim()}`}
            </button>

            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Buscar termo, lei, SQL, LGPD, AFO..."
              ariaLabel="Buscar na biblioteca de estudos"
            />

            <label className="check-label u-flex-none"
            >
              <input type="checkbox" checked={onlyUnread} onChange={(e) => setOnlyUnread(e.target.checked)} />
              Não lidos
            </label>

            {tab === 'livros' && (
              <>
                <label className="check-label u-flex-none"
                >
                  <input type="checkbox" checked={onlyFavBooks} onChange={(e) => setOnlyFavBooks(e.target.checked)} />
                  Favoritos ★
                </label>
                <button
                  type="button"
                  className="btn btn-primary btn-sm u-flex-none"
                  onClick={() => setShowAddBook((v) => !v)}
                >
                  <Plus size={14} /> {showAddBook ? 'Fechar' : 'Adicionar Livro/Texto'}
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* FORMULÁRIO NOVO LIVRO / APOSTILA PESSOAL */}
      {tab === 'livros' && showAddBook && (
        <form onSubmit={handleCreateBook} className="card u-grid-10">
          <div className="u-fw-700">
            Adicionar Livro, Lei ou Apostila Pessoal (salvo offline e sincronizado para futuros concursos!)
          </div>
          <div className="grid-2">
            <input
              className="input"
              aria-label="Título do livro, lei ou apostila"
              placeholder="Título do livro, lei ou apostila *"
              value={bkTitle}
              onChange={(e) => setBkTitle(e.target.value)}
              required
            />
            <input
              className="input"
              aria-label="Autor ou fonte (opcional)"
              placeholder="Autor / Fonte (opcional)"
              value={bkAuthor}
              onChange={(e) => setBkAuthor(e.target.value)}
            />
          </div>
          <div className="grid-2">
            <select
              className="select"
              aria-label="Disciplina do novo livro"
              value={bkSubj}
              onChange={(e) => setBkSubj(e.target.value as SubjectId | 'redacao')}
            >
              {visibleSubjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
              <option value="redacao">Prova Discursiva (Redação)</option>
            </select>
            <input
              type="url"
              inputMode="url"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="done"
              className="input"
              aria-label="Link externo do PDF ou lei (opcional)"
              placeholder="Link externo do PDF/Lei (opcional)"
              value={bkUrl}
              onChange={(e) => setBkUrl(e.target.value)}
            />
          </div>
          <textarea
            className="textarea"
            aria-label="Texto ou resumo do livro para ler offline"
            rows={5}
            placeholder={'Cole o texto/resumo para ler offline. Separe capítulos com linha em branco (use # Título do Capítulo na primeira linha se quiser).'}
            value={bkContent}
            onChange={(e) => setBkContent(e.target.value)}
          />
          <div>
            <button type="submit" className="btn btn-primary btn-sm">
              Salvar na Biblioteca Offline
            </button>
          </div>
        </form>
      )}

      {/* ABA 1: 46 APOSTILAS AGRUPADAS */}
      {tab === 'apostilas' && (
        <div className="view-stack">
          {groupedArticles.length === 0 ? (
            <div className="card empty-state">
              <span>Nenhum capítulo encontrado para esse filtro. Limpe a busca para ver todas as apostilas de novo.</span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setSearch('');
                  setSubjectFilter('all');
                  setOnlyUnread(false);
                }}
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            groupedArticles.map((group) => {
              const forcedOpen = subjectFilter !== 'all' || search.trim().length > 0;
              const isOpen =
                (forcedOpen || expandedGroup === group.subjectId) && !collapsedGroups[group.subjectId];
              const pct = Math.round((group.readCount / Math.max(1, group.totalCount)) * 100);
              return (
                <section key={group.subjectId} className="card accordion-card">
                  <button
                    type="button"
                    className="accordion-trigger"
                    aria-expanded={isOpen}
                    onClick={() => {
                      if (isOpen && forcedOpen) {
                        setCollapsedGroups((prev) => ({ ...prev, [group.subjectId]: true }));
                      } else if (isOpen) {
                        setExpandedGroup(null);
                      } else {
                        setCollapsedGroups((prev) => ({ ...prev, [group.subjectId]: false }));
                        setExpandedGroup(group.subjectId);
                      }
                    }}
                  >
                    <div className="u-row-10-flex1">
                      {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                      <div className="u-left-minw0">
                        <div className="u-fw800-96">{group.label}</div>
                        <div className="u-note-77">
                          {group.moduleLabel} • {group.items.length}{' '}
                          {group.items.length === 1 ? 'capítulo detalhado' : 'capítulos detalhados'}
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
                                <span className="tag u-ink-brand">
                                  {art.editalCode ?? group.shortLabel}
                                </span>
                                {bodyOnlyMatches.has(art.id) && (
                                  <span
                                    className="tag tag-accent-soft"
                                  >
                                    Encontrado no capítulo
                                  </span>
                                )}
                                {isRead && (
                                  <span
                                    className="tag tag-success"
                                  >
                                    <CheckCircle2 size={12} /> Lido ✓
                                  </span>
                                )}
                              </div>

                              <h3 className="u-h-96">{art.title}</h3>
                              <p className="u-p-82-lh">
                                {art.subtitle}
                              </p>

                              <div className="u-flex-wrap-5">
                                <span className="tag">
                                  <Clock size={11} /> {art.readTimeMin} min
                                </span>
                                {glossaryCount > 0 && <span className="tag">{glossaryCount} termos</span>}
                                {actCount > 0 && <span className="tag">{actCount} atividades</span>}
                              </div>

                              <div className="btn-row u-mt-auto u-pt-4">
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

      {/* ABA 2: 22+ LIVROS, LEIS E MANUAIS OFICIAIS */}
      {tab === 'livros' && filteredBooks.length === 0 && (
        <div className="card empty-state">
          <span>Nenhum livro encontrado para esse filtro. Limpe a busca para ver todos os livros e leis de novo.</span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => {
              setSearch('');
              setSubjectFilter('all');
              setOnlyUnread(false);
              setOnlyFavBooks(false);
            }}
          >
            Limpar filtros
          </button>
        </div>
      )}
      {tab === 'livros' && (
        <div className="grid-2">
          {filteredBooks.map((book) => {
            const chTotal = book.offlineChapters?.length ?? 0;
            const chRead = readChapterCount(book, state);
            const isRead = isBookComplete(book, state);
            const isFav = (state.favoriteBooks ?? []).includes(book.id);
            return (
              <article key={book.id} className="card u-stack-10 book-card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    flexWrap: 'wrap',
                  }}
                >
                  <span className="tag u-ink-brand">
                    {getSubjectName(book.subjectId)}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    {chTotal > 0 && (
                      <span className="tag tabular">
                        {chRead}/{chTotal} caps
                      </span>
                    )}
                    {isRead ? (
                      <span
                        className="tag tag-success"
                      >
                        <CheckCircle2 size={12} /> Lido ✓
                      </span>
                    ) : (
                      <span className="tag">
                        {book.isCustom
                          ? 'Meu Livro'
                          : book.type === 'legislacao'
                            ? 'Lei Seca Oficial'
                            : book.type === 'manual_oficial'
                              ? 'Manual Oficial'
                              : 'Livro Gratuito'}
                      </span>
                    )}
                  </div>
                </div>
                <h2 className="u-h-102-flex-start">
                  <BookMarked size={18} className="u-shrink0-mt2" color="var(--accent)" />
                  <span>{book.title}</span>
                </h2>
                <div className="u-note-80-600">{book.author}</div>
                <p className="u-p-85">{book.description}</p>
                <div className="explanation-box u-mt-2 u-fs-82">
                  <strong>Trecho-chave offline:</strong> “{book.offlineExcerpt}”
                </div>
                <div className="book-card-actions">
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => setOpenBook(book)}>
                    <BookOpen size={14} /> Ler Offline
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => onToggleFavoriteBook(book.id)}
                    aria-pressed={isFav}
                    aria-label={`${isFav ? 'Desfavoritar' : 'Favoritar'} livro: ${book.title}`}
                  >
                    <Star size={14} fill={isFav ? 'currentColor' : 'none'} color={isFav ? 'var(--accent)' : 'currentColor'} />
                  </button>
                  {book.url && book.url !== '#' && (
                    <a href={book.url} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                      <ExternalLink size={14} /> Integral
                    </a>
                  )}
                  <button type="button" className="btn btn-sm" onClick={() => onToggleReadBook(book.id)}>
                    {isRead ? 'Desmarcar' : 'Concluir'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* ABA 3: VADE MECUM INTERATIVO (LEI SECA + ÁUDIO-AULA + MARCA-TEXTO) */}
      {tab === 'vademecum' && (() => {
        const currentLaw = VADE_MECUM_LAWS.find((l) => l.id === vadeLawId) ?? VADE_MECUM_LAWS[0];
        const vadeTokens = searchTokens(deferredVadeQuery);
        const readSet = new Set(state.readVadeArticles ?? []);
        const favSet = new Set(state.favoriteVadeArticles ?? []);
        // Sem o piso de 2 caracteres: com "Todas" marcado e termo de
        // 1 caractere (ex.: "5"), a busca caía só na lei atual em silêncio.
        const useGlobalSearch = vadeSearchAllLaws && vadeTokens.length > 0;
        const sourceEntries = useGlobalSearch
          ? VADE_MECUM_LAWS.flatMap((law) =>
              law.articles.map((art) => ({ art, lawShort: law.shortTitle, lawSubjectId: law.subjectId }))
            )
          : currentLaw.articles.map((art) => ({
              art,
              lawShort: currentLaw.shortTitle,
              lawSubjectId: currentLaw.subjectId,
            }));

        const filteredEntries = sourceEntries.filter(({ art, lawShort }) => {
          if (vadeOnlyHighYield && !art.highYield) return false;
          if (vadeOnlyFav && !favSet.has(art.id)) return false;
          if (vadeTokens.length === 0) return true;
          return matchesSearchTokens(
            normalizeSearch(`${lawShort} ${art.number} ${art.title} ${art.text} ${art.examTip ?? ''}`),
            vadeTokens
          );
        });
        const filteredArts = filteredEntries.map((e) => e.art);
        const readInLaw = currentLaw.articles.filter((a) => readSet.has(a.id)).length;
        const readPct = currentLaw.articles.length ? Math.round((readInLaw / currentLaw.articles.length) * 100) : 0;
        const highlights = state.vadeHighlights ?? {};
        const hlBg: Record<'yellow' | 'green' | 'blue', string> = {
          yellow: 'rgba(250, 204, 21, 0.18)',
          green: 'rgba(34, 197, 94, 0.16)',
          blue: 'rgba(56, 189, 248, 0.18)',
        };
        const stopSpeech = stopSpeechGlobal;
        return (
          <div className="view-stack">
            <div className="card u-grid-10">
              <div className="filter-bar">
                <select
                  className="select"
                  value={vadeLawId}
                  onChange={(e) => {
                    stopSpeech();
                    setVadeLawId(e.target.value);
                  }}
                  aria-label="Selecionar lei do Vade Mecum"
                >
                  {VADE_MECUM_LAWS.map((law) => (
                    <option key={law.id} value={law.id}>
                      {law.shortTitle} — {law.contests}
                    </option>
                  ))}
                </select>
                <SearchInput
                  value={vadeQuery}
                  onChange={setVadeQuery}
                  placeholder="Buscar artigo ou palavra-chave (ex.: art. 37, posse, dolo, 5 anos)..."
                  ariaLabel="Buscar artigo ou palavra-chave no Vade Mecum"
                />
                <label className="check-label-84">
                  <input
                    type="checkbox"
                    checked={vadeSearchAllLaws}
                    onChange={(e) => setVadeSearchAllLaws(e.target.checked)}
                  />
                  Todas as {VADE_MECUM_LAWS.length} normas/súmulas
                </label>
                <label className="check-label-84">
                  <input
                    type="checkbox"
                    checked={vadeOnlyHighYield}
                    onChange={(e) => setVadeOnlyHighYield(e.target.checked)}
                  />
                  Só mais cobrados
                </label>
                <label className="check-label-84">
                  <input
                    type="checkbox"
                    checked={vadeOnlyFav}
                    onChange={(e) => setVadeOnlyFav(e.target.checked)}
                  />
                  Favoritos ({favSet.size})
                </label>
                <label className="check-label-84">
                  <input
                    type="checkbox"
                    checked={vadeFlashMode}
                    onChange={(e) => setVadeFlashMode(e.target.checked)}
                  />
                  ⚡ Modo Pegadinhas
                </label>
              </div>
              <div className="u-between-8">
                <div className="u-note-82">
                  <strong>{useGlobalSearch ? `Busca Global (${VADE_MECUM_LAWS.length} leis)` : currentLaw.title}</strong> • {filteredArts.length} {filteredArts.length === 1 ? 'artigo' : 'artigos'} •{' '}
                  <strong className="u-ink-success">{readInLaw}/{currentLaw.articles.length} lidos em {currentLaw.shortTitle} ({readPct}%)</strong>
                </div>
                <div className="btn-row">
                  <button
                    type="button"
                    className={`btn btn-sm ${speakingId === `law-${currentLaw.id}` ? 'btn-danger' : 'btn-outline'}`}
                    onClick={() =>
                      speakText(
                        `law-${currentLaw.id}`,
                        `${currentLaw.title}. ` +
                          filteredArts.map((a) => `${a.number}, ${a.title}. ${a.text}`).join(' ')
                      )
                    }
                  >
                    {speakingId === `law-${currentLaw.id}` ? <VolumeX size={13} /> : <Volume2 size={13} />}
                    {speakingId === `law-${currentLaw.id}`
                      ? 'Parar Áudio'
                      : useGlobalSearch
                        ? `Ouvir Resultados (${state.settings?.speechRate ?? 1}x)`
                        : `Ouvir Lei (${state.settings?.speechRate ?? 1}x)`}
                  </button>
                  <a href={currentLaw.pdfUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm">
                    <ExternalLink size={13} /> PDF / Texto Oficial
                  </a>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onGoToQuestions(currentLaw.subjectId)}
                  >
                    Treinar Questões desta Lei
                  </button>
                </div>
              </div>
              <ProgressBar value={readPct} label="Artigos lidos desta lei" size="sm" />
              <div className="vade-pdf-links">
                <span className="u-note76-self-center">PDFs Oficiais (Senado/Planalto):</span>
                {VADE_MECUM_PDF_LINKS.map((pdf) => (
                  <a key={pdf.id} href={pdf.url} target="_blank" rel="noopener noreferrer" className="tag u-no-underline">
                    {pdf.title.split('(')[0].trim()} ↗
                  </a>
                ))}
              </div>
            </div>

            {filteredEntries.length === 0 && (
              <div className="card empty-state">
                <span>Nenhum artigo encontrado para esse filtro. Limpe a busca para ver todos os artigos de novo.</span>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setVadeQuery('');
                    setVadeOnlyHighYield(false);
                    setVadeOnlyFav(false);
                    setVadeSearchAllLaws(false);
                  }}
                >
                  Limpar filtros
                </button>
              </div>
            )}
            {filteredEntries.map(({ art, lawShort, lawSubjectId }) => {
              const hl = highlights[art.id];
              const isRead = readSet.has(art.id);
              const isFav = favSet.has(art.id);
              const isSpeaking = speakingId === art.id;
              return (
                <article
                  key={art.id}
                  className="card"
                  style={{
                    display: 'grid',
                    gap: 8,
                    background: hl ? hlBg[hl] : undefined,
                    borderLeft: isRead ? '4px solid var(--success)' : art.highYield ? '4px solid var(--brand)' : undefined,
                  }}
                >
                  <div className="header-top-row">
                    <div className="u-row-wrap-8">
                      {useGlobalSearch && <span className="tag">{lawShort}</span>}
                      <span className="tag u-ink-brand">{art.number}</span>
                      <strong>{art.title}</strong>
                      {art.highYield && <span className="tag u-ink-accent">★ Mais Cobrado</span>}
                      {isRead && <span className="tag u-ink-success">✓ Estudado</span>}
                    </div>
                    <div className="btn-row u-wrap">
                      <button
                        type="button"
                        aria-pressed={isSpeaking}
                        className={`btn btn-sm ${isSpeaking ? 'btn-danger' : ''}`}
                        onClick={() => speakText(art.id, `${art.number}, ${art.title}. ${art.text}`)}
                        title="Ouvir artigo em áudio-aula offline"
                      >
                        {isSpeaking ? <VolumeX size={13} /> : <Volume2 size={13} />}
                        {isSpeaking ? 'Parar' : 'Ouvir'}
                      </button>
                      {onToggleReadVadeArticle && (
                        <button
                          type="button"
                          className={`btn btn-sm ${isRead ? 'btn-primary' : ''}`}
                          aria-pressed={isRead}
                          onClick={() => onToggleReadVadeArticle(art.id)}
                          title="Marcar artigo como estudado"
                        >
                          <CheckCircle2 size={13} /> {isRead ? 'Lido' : 'Marcar Lido'}
                        </button>
                      )}
                      {onToggleFavoriteVadeArticle && (
                        <button
                          type="button"
                          className={`btn btn-sm ${isFav ? 'btn-primary' : ''}`}
                          aria-pressed={isFav}
                          aria-label={`${isFav ? 'Desfavoritar' : 'Favoritar'} artigo ${art.number}`}
                          onClick={() => onToggleFavoriteVadeArticle(art.id)}
                          title="Favoritar artigo"
                        >
                          <Star size={13} />
                        </button>
                      )}
                      {onToggleVadeHighlight && (
                        <>
                          {(['yellow', 'green', 'blue'] as const).map((c) => (
                            <button
                              key={c}
                              type="button"
                              className={`btn btn-sm ${hl === c ? 'btn-primary' : ''}`}
                              aria-pressed={hl === c}
                              aria-label={`Grifar artigo ${art.number} em ${c === 'yellow' ? 'amarelo' : c === 'green' ? 'verde' : 'azul'}`}
                              onClick={() => onToggleVadeHighlight(art.id, c)}
                              title={`Grifar em ${c === 'yellow' ? 'Amarelo' : c === 'green' ? 'Verde' : 'Azul'}`}
                            >
                              {c === 'yellow' ? '🟡' : c === 'green' ? '🟢' : '🔵'}
                            </button>
                          ))}
                        </>
                      )}
                    </div>
                  </div>
                  {!vadeFlashMode && (
                    <p className="vade-article-text">{art.text}</p>
                  )}
                  {art.examTip && (
                    <div className="callout-box" style={{ fontSize: '0.82rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                      <span><strong>Dica / Pegadinha de Banca:</strong> {art.examTip}</span>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline"
                        onClick={() =>
                          onGoToQuestions(
                            art.quizFact ? (TOPIC_TO_SUBJECT[art.quizFact.topicId] ?? lawSubjectId) : lawSubjectId,
                            art.quizFact?.topicId
                          )
                        }
                      >
                        Treinar Questão
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        );
      })()}

      {/* ABA 4: MEUS PDFs OFFLINE (INDEXEDDB) */}
      {tab === 'pdfs' && (
        <div className="view-stack">
          <div className="card u-grid-10">
            <div className="header-top-row">
              <div>
                <h2 className="section-h2">Leitor de Editais &amp; Apostilas em PDF (Offline)</h2>
                <p className="page-sub">
                  Importe qualquer PDF de edital, prova anterior ou apostila. Os arquivos ficam salvos no IndexedDB do seu dispositivo (100% gratuito e offline).
                </p>
              </div>
              <label className="btn btn-primary btn-sm u-cursor">
                + Importar PDF
                <input
                  type="file"
                  accept="application/pdf"
                  className="file-input-hidden" aria-label="Importar PDF offline"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    e.target.value = '';
                    if (!f) return;
                    setPdfError(null);
                    try {
                      await saveLocalPdf(f, activeContestId);
                      setLocalPdfs(await listLocalPdfs());
                    } catch {
                      setPdfError(
                        'Não foi possível salvar o PDF (armazenamento cheio ou arquivo inválido).'
                      );
                    }
                  }}
                />
              </label>
            </div>

            {pdfError && <div className="error-banner" role="alert">{pdfError}</div>}
            {!pdfsLoaded ? (
              <p className="u-p-86" role="status">
                Carregando PDFs salvos neste aparelho…
              </p>
            ) : localPdfs.length === 0 ? (
              <p className="u-p-86">
                Nenhum PDF importado ainda. Clique em <strong>+ Importar PDF</strong> para guardar editais e provas reais no seu aparelho.
              </p>
            ) : (
              <div className="u-grid-8">
                {localPdfs.map((pdf) => (
                  <div key={pdf.id} className="subject-row-card">
                    <div className="header-top-row">
                      <div>
                        <strong>{pdf.name}</strong>
                        <div className="u-note-76">
                          {(pdf.sizeBytes / 1024 / 1024).toFixed(2)} MB • Salvo offline
                        </div>
                      </div>
                      <div className="btn-row">
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={async () => {
                            setPdfError(null);
                            try {
                              const url = await getLocalPdfUrl(pdf.id);
                              if (url) {
                                setActivePdfUrl(url);
                                setActivePdfName(pdf.name);
                                setActivePdfId(pdf.id);
                              } else {
                                setPdfError('PDF não encontrado neste aparelho. Importe de novo.');
                              }
                            } catch {
                              setPdfError('Não foi possível abrir o PDF salvo.');
                            }
                          }}
                        >
                          Abrir PDF
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={async () => {
                            setPdfError(null);
                            try {
                              await deleteLocalPdf(pdf.id);
                              // Por id, não por nome: dois PDFs com o mesmo
                              // nome fechavam o leitor do outro.
                              if (activePdfId === pdf.id) {
                                setActivePdfUrl(null);
                                setActivePdfId(null);
                              }
                              setLocalPdfs(await listLocalPdfs());
                            } catch {
                              setPdfError('Não foi possível excluir o PDF.');
                            }
                          }}
                        >
                          Excluir
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {activePdfUrl && (
            <div className="card u-grid-8">
              <div className="header-top-row">
                <strong>Visualizando: {activePdfName}</strong>
                <div className="btn-row">
                  <a
                    href={activePdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <ExternalLink size={13} /> Abrir em Nova Aba
                  </a>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => {
                      setActivePdfUrl(null);
                      setActivePdfId(null);
                    }}
                  >
                    Fechar Leitor
                  </button>
                </div>
              </div>
              <iframe
                src={activePdfUrl}
                title={activePdfName} className="pdf-frame"
              />
            </div>
          )}
        </div>
      )}

      {/* ABA 5: GOOGLE DRIVE, CURSOS GDC & CRONOGRAMA ENEM */}
      {tab === 'drive' && (
        <DriveCatalogSection
          state={state}
          activeContestId={activeContestId}
          onAddCustomBook={onAddCustomBook}
          onToggleCompletedDriveId={onToggleCompletedDriveId}
          onToggleEnemUnitItem={onToggleEnemUnitItem}
          onGoToQuestions={onGoToQuestions}
        />
      )}

      {/* ABA 6: LABORATÓRIO VISUAL */}
      {tab === 'labvisual' && (
        <Suspense
          fallback={
            <div className="card empty-state-pad36" role="status">
              Carregando Laboratório Visual...
            </div>
          }
        >
          <VisualLab
            state={state}
            contestConfig={contestConfig}
            onGoToQuestions={onGoToQuestions}
          />
        </Suspense>
      )}
    </div>
  );
};
