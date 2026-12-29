import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Brain,
  Cloud,
  CloudOff,
  Download,
  HelpCircle,
  LayoutDashboard,
  Menu,
  Moon,
  RefreshCw,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import {
  AppSettings,
  BookResource,
  CloudBackendConfig,
  ContestProfile,
  EssayDraft,
  Flashcard,
  KanbanTaskItem,
  KanbanTaskStage,
  MainSection,
  Question,
  QuestionsSubTab,
  ReviewSubTab,
  SimuladoRecord,
  StudyEvent,
  StudySubTab,
  SubjectId,
  SyncBackendMode,
  TopicProgress,
  UserStudyState,
  VideoLesson,
} from './types';
import {
  createInitialStudyState,
  getOrCreateDeviceInfo,
  getTodayISO,
  loadCloudAuth,
  loadStudyState,
  loadThemePref,
  mergeStudyStates,
  saveCloudAuth,
  saveStudyState,
  saveThemePref,
} from './services/storage';
import { connectCloudBackend, syncWithCloudBackend } from './services/githubSync';
import { repairExistingEnemImages } from './services/publicExamApi';
import { getTotalBankSize } from './data/questionEngine';
import { STUDY_ARTICLES } from './data/studyLibrary';
import { SUBJECT_MAP } from './data/syllabus';
import { BUILTIN_BCB_CONTEST, BUILTIN_IBGE_CONTEST, BUILTIN_IPREV_MA_CONTEST } from './data/contestTemplates';
import { getContestConfig } from './data/contestEngine';
import { DashboardView } from './components/DashboardView';
const QuestionsView = lazy(() => import('./components/QuestionsView').then((m) => ({ default: m.QuestionsView })));
const SimuladosView = lazy(() => import('./components/SimuladosView').then((m) => ({ default: m.SimuladosView })));
const StudyLibraryView = lazy(() => import('./components/StudyLibraryView').then((m) => ({ default: m.StudyLibraryView })));
const VideosView = lazy(() => import('./components/VideosView').then((m) => ({ default: m.VideosView })));
const ReviewView = lazy(() => import('./components/ReviewView').then((m) => ({ default: m.ReviewView })));
const EditalView = lazy(() => import('./components/EditalView').then((m) => ({ default: m.EditalView })));
const EssayView = lazy(() => import('./components/EssayView').then((m) => ({ default: m.EssayView })));
const SyncDialog = lazy(() => import('./components/SyncDialog').then((m) => ({ default: m.SyncDialog })));
const ContestDialog = lazy(() => import('./components/ContestDialog').then((m) => ({ default: m.ContestDialog })));
const SettingsDialog = lazy(() => import('./components/SettingsDialog').then((m) => ({ default: m.SettingsDialog })));

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const MAIN_PILLARS: { id: MainSection; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'painel', label: 'Painel & Evolução', shortLabel: 'Início', icon: <LayoutDashboard size={20} /> },
  { id: 'estudar', label: 'Estudar (Livros/Aulas)', shortLabel: 'Estudar', icon: <BookOpen size={20} /> },
  { id: 'questoes', label: 'Questões & Simulados', shortLabel: 'Questões', icon: <HelpCircle size={20} /> },
  { id: 'revisar', label: 'Revisão & Checklist', shortLabel: 'Revisar', icon: <Brain size={20} /> },
];

const DAY_MS = 24 * 60 * 60 * 1000;
const REVIEW_INTERVALS_DAYS = [1, 7, 15, 30];

export const App: React.FC = () => {
  const [section, setSection] = useState<MainSection>('painel');
  const [studyTab, setStudyTab] = useState<StudySubTab>('livros');
  const [questionsTab, setQuestionsTab] = useState<QuestionsSubTab>('treino');
  const [reviewTab, setReviewTab] = useState<ReviewSubTab>('checklist');

  const [questionNavReq, setQuestionNavReq] = useState<{ subjectId: SubjectId | 'all'; topicId?: string; nonce: number }>({
    subjectId: 'all',
    nonce: 0,
  });
  const [libraryNavReq, setLibraryNavReq] = useState<{
    subjectId: SubjectId | 'redacao' | 'all';
    topicId?: string;
    tab?: 'apostilas' | 'vademecum' | 'drive';
    vadeLawId?: string;
    nonce: number;
  }>({
    subjectId: 'all',
    nonce: 0,
  });
  const questionSubjectFilter = questionNavReq.subjectId;

  const [state, setState] = useState<UserStudyState>(createInitialStudyState);
  const [loaded, setLoaded] = useState(false);

  const [auth, setAuth] = useState<CloudBackendConfig | null>(null);
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [isSyncing, setIsSyncing] = useState(false);
  const [pendingCount, setPendingCount] = useState(0);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncDialogOpen, setSyncDialogOpen] = useState(false);
  const [contestDialogOpen, setContestDialogOpen] = useState(false);
  const [settingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [theme, setTheme] = useState<'system' | 'light' | 'dark'>(loadThemePref);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const drawerRef = useRef<HTMLDialogElement>(null);
  const syncTimerRef = useRef<number | null>(null);
  const stateRef = useRef(state);
  const authRef = useRef(auth);
  const deviceRef = useRef(getOrCreateDeviceInfo());
  stateRef.current = state;
  authRef.current = auth;

  useEffect(() => {
    const dlg = drawerRef.current;
    if (!dlg) return;
    if (drawerOpen && !dlg.open) dlg.showModal();
    else if (!drawerOpen && dlg.open) dlg.close();
  }, [drawerOpen]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'system') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', theme);
    saveThemePref(theme);
  }, [theme]);

  useEffect(() => {
    const sz = state.settings?.fontSize ?? 'md';
    const px = sz === 'sm' ? '14.5px' : sz === 'lg' ? '17.5px' : sz === 'xl' ? '19.5px' : '16px';
    document.documentElement.style.fontSize = px;
  }, [state.settings?.fontSize]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    const onInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('beforeinstallprompt', onInstallPrompt);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onInstallPrompt);
    };
  }, []);

  const performSync = useCallback(async (overrideAuth?: CloudBackendConfig, overrideState?: UserStudyState) => {
    const activeAuth = overrideAuth ?? authRef.current;
    const activeState = overrideState ?? stateRef.current;
    if (!activeAuth || !navigator.onLine) return;
    setIsSyncing(true);
    setSyncError(null);
    try {
      const { mergedState, updatedAuth } = await syncWithCloudBackend(activeAuth, activeState);
      setState(mergedState);
      setAuth(updatedAuth);
      setPendingCount(0);
      await saveStudyState(mergedState);
      await saveCloudAuth(updatedAuth);
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Falha ao sincronizar dados.');
    } finally {
      setIsSyncing(false);
    }
  }, []);

  // Load initial IndexedDB state + sync on open
  useEffect(() => {
    let mounted = true;
    (async () => {
      const [savedState, savedAuth] = await Promise.all([loadStudyState(), loadCloudAuth()]);
      if (!mounted) return;
      setState(savedState);
      setAuth(savedAuth);
      setPendingCount(savedAuth?.pendingChanges ?? 0);
      setLoaded(true);
      if (savedAuth && navigator.onLine) {
        performSync(savedAuth, savedState);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [performSync]);

  // Sync automatically when coming back online
  useEffect(() => {
    if (isOnline && loaded && authRef.current) {
      performSync();
    }
  }, [isOnline, loaded, performSync]);

  // Auto-repair missing images on previously imported ENEM questions once when online
  const enemRepairDoneRef = useRef(false);
  useEffect(() => {
    if (!loaded || !isOnline || enemRepairDoneRef.current) return;
    const hasMissing = stateRef.current.customQuestions.some(
      (q) =>
        /^ENEM-\d{4}-Q\d+$/.test(q.id) &&
        !(q.images && q.images.length > 0) &&
        !(q.optionImages && q.optionImages.some(Boolean))
    );
    if (!hasMissing) return;
    enemRepairDoneRef.current = true;
    void repairExistingEnemImages(stateRef.current.customQuestions).then(({ updated, fixedCount }) => {
      if (fixedCount > 0) {
        setState((prev) => {
          const next = { ...prev, customQuestions: updated, updatedAt: Date.now() };
          void saveStudyState(next);
          return next;
        });
      }
    });
  }, [loaded, isOnline]);

  // Flush sync when user switches tab / closes app on mobile
  useEffect(() => {
    const onVisChange = () => {
      if (document.visibilityState === 'hidden' && authRef.current && navigator.onLine) {
        void performSync();
      }
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, [performSync]);

  const mutateState = useCallback(
    (updater: (prev: UserStudyState) => UserStudyState, event?: Omit<StudyEvent, 'id' | 'deviceId' | 'timestamp'>) => {
      const dev = deviceRef.current;
      dev.lastSeenAt = Date.now();
      setState((prev) => {
        const updated = updater(prev);
        const nextEventLog = event
          ? [
              {
                ...event,
                id: `ev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                deviceId: dev.deviceId,
                timestamp: Date.now(),
              },
              ...(updated.eventLog ?? []),
            ].slice(0, 300)
          : updated.eventLog ?? [];

        const next: UserStudyState = {
          ...updated,
          updatedAt: Date.now(),
          eventLog: nextEventLog,
          devices: { ...(updated.devices ?? {}), [dev.deviceId]: { ...dev } },
        };
        void saveStudyState(next);

        if (authRef.current) {
          setPendingCount((c) => c + 1);
          if (navigator.onLine) {
            if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
            syncTimerRef.current = window.setTimeout(() => {
              void performSync(authRef.current ?? undefined, next);
            }, 2500);
          }
        }
        return next;
      });
    },
    [performSync]
  );

  // Captura automática de tempo ativo de estudo (1 minuto ativo = +1 min salvo automaticamente!)
  useEffect(() => {
    if (!loaded) return;
    const interval = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const today = getTodayISO();
      const activeSubj: SubjectId | 'redacao' | 'geral' =
        section === 'estudar' && studyTab === 'redacao'
          ? 'redacao'
          : section === 'questoes' && questionSubjectFilter !== 'all'
            ? questionSubjectFilter
            : 'geral';
      mutateState((prev) => {
        const prevAct = prev.dailyActivity[today] ?? {
          date: today,
          questionsAnswered: 0,
          questionsCorrect: 0,
          studyMinutes: 0,
        };
        return {
          ...prev,
          studySessions: [
            { id: `AUTO-${Date.now()}`, date: today, subjectId: activeSubj, minutes: 1, source: 'auto', createdAt: Date.now() },
            ...prev.studySessions.slice(0, 499),
          ],
          dailyActivity: {
            ...prev.dailyActivity,
            [today]: { ...prevAct, studyMinutes: prevAct.studyMinutes + 1 },
          },
        };
      });
    }, 60_000);
    return () => window.clearInterval(interval);
  }, [loaded, section, studyTab, questionSubjectFilter, mutateState]);

  const handleAnswer = useCallback(
    (question: Question, selectedIndex: number, timeSpentSec: number) => {
      const isCorrect = selectedIndex === question.correctIndex;
      const today = getTodayISO();
      const subjName = SUBJECT_MAP[question.subjectId]?.shortName ?? question.subjectId;
      mutateState(
        (prev) => {
          const prevAct = prev.dailyActivity[today] ?? {
            date: today,
            questionsAnswered: 0,
            questionsCorrect: 0,
            studyMinutes: 0,
          };
          const prevAns = prev.answers[question.id];
          return {
            ...prev,
            answers: {
              ...prev.answers,
              [question.id]: {
                questionId: question.id,
                subjectId: question.subjectId,
                topicId: question.topicId,
                difficulty: question.difficulty,
                selectedIndex,
                isCorrect,
                answeredAt: Date.now(),
                timeSpentSec,
                attempts: (prevAns?.attempts ?? 0) + 1,
              },
            },
            dailyActivity: {
              ...prev.dailyActivity,
              [today]: {
                ...prevAct,
                questionsAnswered: prevAct.questionsAnswered + 1,
                questionsCorrect: prevAct.questionsCorrect + (isCorrect ? 1 : 0),
              },
            },
          };
        },
        {
          type: 'answer',
          subjectId: question.subjectId,
          label: `${isCorrect ? 'Acertou' : 'Errou'} ${question.id} (${subjName}) em ${timeSpentSec}s`,
          value: timeSpentSec,
          success: isCorrect,
        }
      );
    },
    [mutateState]
  );

  const handleFinishSimulado = useCallback(
    (record: SimuladoRecord, pairs: { question: Question; selectedIndex: number }[]) => {
      const today = getTodayISO();
      const minutes = Math.max(1, Math.round(record.durationSec / 60));
      mutateState(
        (prev) => {
          const nextAnswers = { ...prev.answers };
          let correctAdded = 0;
          for (const { question, selectedIndex } of pairs) {
            const isCorrect = selectedIndex === question.correctIndex;
            if (isCorrect) correctAdded++;
            nextAnswers[question.id] = {
              questionId: question.id,
              subjectId: question.subjectId,
              topicId: question.topicId,
              difficulty: question.difficulty,
              selectedIndex,
              isCorrect,
              answeredAt: Date.now(),
              timeSpentSec: Math.max(5, Math.round(record.durationSec / Math.max(1, pairs.length))),
            };
          }
          const prevAct = prev.dailyActivity[today] ?? {
            date: today,
            questionsAnswered: 0,
            questionsCorrect: 0,
            studyMinutes: 0,
          };
          return {
            ...prev,
            answers: nextAnswers,
            simulados: [record, ...prev.simulados],
            studySessions: [
              { id: `SIM-${Date.now()}`, date: today, subjectId: 'geral', minutes, source: 'simulado', createdAt: Date.now() },
              ...prev.studySessions,
            ],
            dailyActivity: {
              ...prev.dailyActivity,
              [today]: {
                ...prevAct,
                questionsAnswered: prevAct.questionsAnswered + pairs.length,
                questionsCorrect: prevAct.questionsCorrect + correctAdded,
                studyMinutes: prevAct.studyMinutes + minutes,
              },
            },
          };
        },
        {
          type: 'simulado',
          subjectId: 'geral',
          label: `Concluiu ${record.title} — ${record.score.toFixed(1)}/${record.maxScore.toFixed(1)} pts`,
          value: record.score,
          success: record.passedCutoff,
        }
      );
    },
    [mutateState]
  );

  const handleToggleFavorite = useCallback(
    (questionId: string) => {
      mutateState((prev) => ({
        ...prev,
        favorites: prev.favorites.includes(questionId)
          ? prev.favorites.filter((id) => id !== questionId)
          : [questionId, ...prev.favorites],
      }));
    },
    [mutateState]
  );

  const handleAddCustomQuestions = useCallback(
    (questions: Question[]) => {
      mutateState((prev) => {
        const incomingById = new Map(questions.map((q) => [q.id, q]));
        const kept = prev.customQuestions.filter((q) => !incomingById.has(q.id));
        return {
          ...prev,
          customQuestions: [...questions, ...kept],
        };
      });
    },
    [mutateState]
  );

  const handleToggleReadArticle = useCallback(
    (articleId: string) => {
      const art = STUDY_ARTICLES.find((a) => a.id === articleId);
      mutateState(
        (prev) => {
          const alreadyRead = prev.readArticles.includes(articleId);
          const nextReadArticles = alreadyRead
            ? prev.readArticles.filter((id) => id !== articleId)
            : [...prev.readArticles, articleId];
          let nextTopicProgress = prev.topicProgress;
          if (!alreadyRead && art?.topicId) {
            const cur: TopicProgress = prev.topicProgress[art.topicId] ?? {
              theoryDone: false,
              videoDone: false,
              reviewDone: false,
              practiceDone: false,
              notes: '',
              reviewCount: 0,
              updatedAt: 0,
            };
            const now = Date.now();
            nextTopicProgress = {
              ...prev.topicProgress,
              [art.topicId]: {
                ...cur,
                theoryDone: true,
                nextReviewAt: cur.nextReviewAt ?? now + DAY_MS,
                updatedAt: now,
              },
            };
          }
          return {
            ...prev,
            readArticles: nextReadArticles,
            topicProgress: nextTopicProgress,
          };
        },
        { type: 'article', subjectId: art?.subjectId ?? 'geral', label: `Atualizou leitura da apostila ${articleId}` }
      );
    },
    [mutateState]
  );

  const handleSaveArticleNote = useCallback(
    (articleId: string, note: string) => {
      mutateState((prev) => ({
        ...prev,
        articleNotes: { ...prev.articleNotes, [articleId]: note },
      }));
    },
    [mutateState]
  );

  const handleSaveQuestionNote = useCallback(
    (questionId: string, note: string) => {
      mutateState((prev) => {
        const next = { ...(prev.questionNotes ?? {}) };
        if (note.trim()) next[questionId] = note;
        else delete next[questionId];
        return { ...prev, questionNotes: next };
      });
    },
    [mutateState]
  );

  const handleToggleReadBook = useCallback(
    (bookId: string) => {
      mutateState(
        (prev) => ({
          ...prev,
          readBooks: prev.readBooks.includes(bookId)
            ? prev.readBooks.filter((id) => id !== bookId)
            : [...prev.readBooks, bookId],
        }),
        { type: 'book', subjectId: 'geral', label: `Atualizou leitura do livro/lei ${bookId}` }
      );
    },
    [mutateState]
  );

  const handleToggleFavoriteBook = useCallback(
    (bookId: string) => {
      mutateState((prev) => ({
        ...prev,
        favoriteBooks: (prev.favoriteBooks ?? []).includes(bookId)
          ? (prev.favoriteBooks ?? []).filter((id) => id !== bookId)
          : [...(prev.favoriteBooks ?? []), bookId],
      }));
    },
    [mutateState]
  );

  const handleToggleBookChapter = useCallback(
    (bookId: string, chapterIdx: number) => {
      mutateState((prev) => {
        const cur = prev.bookReadChapters?.[bookId] ?? [];
        const next = cur.includes(chapterIdx)
          ? cur.filter((i) => i !== chapterIdx)
          : [...cur, chapterIdx].sort((a, b) => a - b);
        return {
          ...prev,
          bookReadChapters: { ...(prev.bookReadChapters ?? {}), [bookId]: next },
        };
      });
    },
    [mutateState]
  );

  const handleToggleVadeHighlight = useCallback(
    (articleId: string, color: 'yellow' | 'green' | 'blue') => {
      mutateState((prev) => {
        const cur = { ...(prev.vadeHighlights ?? {}) };
        if (cur[articleId] === color) delete cur[articleId];
        else cur[articleId] = color;
        return { ...prev, vadeHighlights: cur };
      });
    },
    [mutateState]
  );

  const handleAddCustomBook = useCallback(
    (book: BookResource) => {
      mutateState(
        (prev) => ({
          ...prev,
          customBooks: [book, ...(prev.customBooks ?? [])],
        }),
        { type: 'book', subjectId: book.subjectId, label: `Adicionou livro pessoal: ${book.title}` }
      );
    },
    [mutateState]
  );

  const handleToggleWatchedVideo = useCallback(
    (videoId: string) => {
      mutateState(
        (prev) => ({
          ...prev,
          watchedVideos: prev.watchedVideos.includes(videoId)
            ? prev.watchedVideos.filter((id) => id !== videoId)
            : [...prev.watchedVideos, videoId],
        }),
        { type: 'video', subjectId: 'geral', label: `Atualizou aula em vídeo ${videoId}` }
      );
    },
    [mutateState]
  );

  const handleToggleFavoriteVideo = useCallback(
    (videoId: string) => {
      mutateState((prev) => ({
        ...prev,
        favoriteVideos: (prev.favoriteVideos ?? []).includes(videoId)
          ? (prev.favoriteVideos ?? []).filter((id) => id !== videoId)
          : [...(prev.favoriteVideos ?? []), videoId],
      }));
    },
    [mutateState]
  );

  const handleSaveVideoNote = useCallback(
    (videoId: string, note: string) => {
      mutateState((prev) => ({
        ...prev,
        videoNotes: { ...prev.videoNotes, [videoId]: note },
      }));
    },
    [mutateState]
  );

  const handleAddCustomVideos = useCallback(
    (videos: VideoLesson[]) => {
      mutateState(
        (prev) => ({
          ...prev,
          customVideos: [...videos, ...prev.customVideos],
        }),
        { type: 'video', subjectId: 'geral', label: `Adicionou ${videos.length} aula(s) à videoteca` }
      );
    },
    [mutateState]
  );

  const handleSelectContest = useCallback(
    (contestId: string) => {
      setQuestionNavReq((r) => ({ subjectId: 'all', nonce: r.nonce + 1 }));
      setLibraryNavReq((r) => ({ subjectId: 'all', nonce: r.nonce + 1 }));
      mutateState((prev) => ({ ...prev, activeContestId: contestId }));
    },
    [mutateState]
  );

  const handleAddContest = useCallback(
    (contest: ContestProfile) => {
      mutateState(
        (prev) => ({
          ...prev,
          contests: [...(prev.contests ?? [BUILTIN_IPREV_MA_CONTEST, BUILTIN_BCB_CONTEST, BUILTIN_IBGE_CONTEST]), contest],
        }),
        { type: 'contest', subjectId: 'geral', label: `Criou perfil de concurso: ${contest.name}` }
      );
    },
    [mutateState]
  );

  const handleDeleteContest = useCallback(
    (contestId: string) => {
      setQuestionNavReq((r) => ({ subjectId: 'all', nonce: r.nonce + 1 }));
      setLibraryNavReq((r) => ({ subjectId: 'all', nonce: r.nonce + 1 }));
      mutateState((prev) => {
        const remaining = (prev.contests ?? [BUILTIN_IPREV_MA_CONTEST, BUILTIN_BCB_CONTEST, BUILTIN_IBGE_CONTEST]).filter(
          (c) => c.id !== contestId || c.isBuiltin
        );
        return {
          ...prev,
          contests: remaining,
          activeContestId:
            prev.activeContestId === contestId ? BUILTIN_IPREV_MA_CONTEST.id : prev.activeContestId,
        };
      });
    },
    [mutateState]
  );

  const handleToggleContestTopic = useCallback(
    (contestId: string, topicId: string) => {
      mutateState((prev) => ({
        ...prev,
        contests: (prev.contests ?? [BUILTIN_IPREV_MA_CONTEST, BUILTIN_BCB_CONTEST, BUILTIN_IBGE_CONTEST]).map((c) =>
          c.id !== contestId
            ? c
            : {
                ...c,
                customTopics: c.customTopics.map((t) =>
                  t.id === topicId ? { ...t, done: !t.done } : t
                ),
              }
        ),
      }));
    },
    [mutateState]
  );

  const handleAddContestTopic = useCallback(
    (contestId: string, subject: string, title: string) => {
      mutateState((prev) => ({
        ...prev,
        contests: (prev.contests ?? [BUILTIN_IPREV_MA_CONTEST, BUILTIN_BCB_CONTEST, BUILTIN_IBGE_CONTEST]).map((c) =>
          c.id !== contestId
            ? c
            : {
                ...c,
                customTopics: [
                  ...c.customTopics,
                  { id: `ct-${Date.now().toString(36)}`, subject, title, done: false },
                ],
              }
        ),
      }));
    },
    [mutateState]
  );

  const handleUpdateTopic = useCallback(
    (topicId: string, patch: Partial<TopicProgress>) => {
      mutateState(
        (prev) => {
          const cur: TopicProgress = prev.topicProgress[topicId] ?? {
            theoryDone: false,
            videoDone: false,
            reviewDone: false,
            practiceDone: false,
            notes: '',
            reviewCount: 0,
            updatedAt: 0,
          };
          const merged = { ...cur, ...patch, updatedAt: Date.now() };
          const hasActivity = merged.theoryDone || merged.videoDone || merged.practiceDone;
          if (hasActivity && !merged.nextReviewAt) {
            merged.nextReviewAt = Date.now() + DAY_MS;
          }
          return {
            ...prev,
            topicProgress: { ...prev.topicProgress, [topicId]: merged },
          };
        },
        { type: 'topic', subjectId: 'geral', label: `Atualizou tópico ${topicId} no checklist` }
      );
    },
    [mutateState]
  );

  const handleMarkTopicReviewedToday = useCallback(
    (topicId: string) => {
      mutateState(
        (prev) => {
          const cur: TopicProgress = prev.topicProgress[topicId] ?? {
            theoryDone: true,
            videoDone: false,
            reviewDone: false,
            practiceDone: false,
            notes: '',
            reviewCount: 0,
            updatedAt: 0,
          };
          const nextCount = (cur.reviewCount ?? 0) + 1;
          const intervalDays =
            REVIEW_INTERVALS_DAYS[Math.min(nextCount - 1, REVIEW_INTERVALS_DAYS.length - 1)];
          const now = Date.now();
          return {
            ...prev,
            topicProgress: {
              ...prev.topicProgress,
              [topicId]: {
                ...cur,
                reviewDone: true,
                reviewCount: nextCount,
                lastReviewedAt: now,
                nextReviewAt: now + intervalDays * DAY_MS,
                updatedAt: now,
              },
            },
          };
        },
        { type: 'topic', subjectId: 'geral', label: `Revisão espaçada registrada para ${topicId}` }
      );
    },
    [mutateState]
  );

  const handleRateFlashcard = useCallback(
    (cardId: string, rating: 'again' | 'hard' | 'good' | 'easy') => {
      const today = getTodayISO();
      mutateState(
        (prev) => {
          const cur = prev.flashcardProgress[cardId];
          const now = Date.now();
          let nextLevel = 0;
          let days = 0;
          if (rating === 'again') {
            nextLevel = 0;
            days = 0;
          } else if (rating === 'hard') {
            nextLevel = 1;
            days = 1;
          } else if (rating === 'good') {
            nextLevel = Math.min(3, (cur?.level ?? 1) + 1);
            days = 7;
          } else {
            nextLevel = 4;
            days = (cur?.level ?? 0) >= 3 ? 30 : 15;
          }
          const prevAct = prev.dailyActivity[today] ?? {
            date: today,
            questionsAnswered: 0,
            questionsCorrect: 0,
            studyMinutes: 0,
            flashcardsReviewed: 0,
          };
          return {
            ...prev,
            flashcardProgress: {
              ...prev.flashcardProgress,
              [cardId]: {
                cardId,
                level: nextLevel,
                lastReviewedAt: now,
                nextReviewAt: days === 0 ? now : now + days * DAY_MS,
                reviewsCount: (cur?.reviewsCount ?? 0) + 1,
              },
            },
            dailyActivity: {
              ...prev.dailyActivity,
              [today]: {
                ...prevAct,
                flashcardsReviewed: (prevAct.flashcardsReviewed ?? 0) + 1,
              },
            },
          };
        },
        { type: 'flashcard', subjectId: 'geral', label: `Revisou flashcard ${cardId} (${rating})` }
      );
    },
    [mutateState]
  );

  const handleAddFlashcard = useCallback(
    (card: Flashcard) => {
      mutateState((prev) => ({
        ...prev,
        customFlashcards: [card, ...prev.customFlashcards],
      }));
    },
    [mutateState]
  );

  const handleSaveEssay = useCallback(
    (draft: EssayDraft) => {
      mutateState(
        (prev) => ({
          ...prev,
          essays: [draft, ...prev.essays.filter((e) => e.id !== draft.id)],
        }),
        { type: 'essay', subjectId: 'redacao', label: `Salvou redação (${draft.totalScore.toFixed(1)}/60 pts)`, value: draft.totalScore }
      );
    },
    [mutateState]
  );

  const handleDeleteEssay = useCallback(
    (id: string) => {
      mutateState((prev) => ({
        ...prev,
        essays: prev.essays.filter((e) => e.id !== id),
      }));
    },
    [mutateState]
  );

  const handleLogStudyMinutes = useCallback(
    (minutes: number, subjectId: SubjectId | 'redacao' | 'geral') => {
      const today = getTodayISO();
      mutateState(
        (prev) => {
          const prevAct = prev.dailyActivity[today] ?? {
            date: today,
            questionsAnswered: 0,
            questionsCorrect: 0,
            studyMinutes: 0,
          };
          return {
            ...prev,
            studySessions: [
              { id: `POM-${Date.now()}`, date: today, subjectId, minutes, source: 'pomodoro', createdAt: Date.now() },
              ...prev.studySessions,
            ],
            dailyActivity: {
              ...prev.dailyActivity,
              [today]: { ...prevAct, studyMinutes: prevAct.studyMinutes + minutes },
            },
          };
        },
        { type: 'session', subjectId, label: `Sessão Pomodoro de ${minutes} min registrada`, value: minutes }
      );
    },
    [mutateState]
  );

  const handleUpdateGoals = useCallback(
    (dailyGoalQuestions: number, dailyGoalMinutes: number) => {
      mutateState((prev) => ({ ...prev, dailyGoalQuestions, dailyGoalMinutes }));
    },
    [mutateState]
  );

  const handleToggleReadVadeArticle = useCallback(
    (articleId: string) => {
      mutateState((prev) => {
        const list = prev.readVadeArticles ?? [];
        const exists = list.includes(articleId);
        return {
          ...prev,
          readVadeArticles: exists ? list.filter((id) => id !== articleId) : [...list, articleId],
        };
      });
    },
    [mutateState]
  );

  const handleToggleFavoriteVadeArticle = useCallback(
    (articleId: string) => {
      mutateState((prev) => {
        const list = prev.favoriteVadeArticles ?? [];
        const exists = list.includes(articleId);
        return {
          ...prev,
          favoriteVadeArticles: exists ? list.filter((id) => id !== articleId) : [...list, articleId],
        };
      });
    },
    [mutateState]
  );

  const handleToggleCompletedDriveId = useCallback(
    (id: string) => {
      mutateState((prev) => {
        const list = prev.completedDriveIds ?? [];
        const exists = list.includes(id);
        return {
          ...prev,
          completedDriveIds: exists ? list.filter((x) => x !== id) : [...list, id],
        };
      });
    },
    [mutateState]
  );

  const handleToggleEnemUnitItem = useCallback(
    (id: string) => {
      mutateState((prev) => {
        const list = prev.completedEnemUnitItems ?? [];
        const exists = list.includes(id);
        return {
          ...prev,
          completedEnemUnitItems: exists ? list.filter((x) => x !== id) : [...list, id],
        };
      });
    },
    [mutateState]
  );

  const handleUpsertKanbanTask = useCallback(
    (task: KanbanTaskItem) => {
      mutateState((prev) => {
        const list = prev.kanbanTasks ?? [];
        const idx = list.findIndex((t) => t.id === task.id);
        const next = idx >= 0 ? list.map((t) => (t.id === task.id ? { ...task, updatedAt: Date.now() } : t)) : [{ ...task, updatedAt: Date.now() }, ...list];
        return { ...prev, kanbanTasks: next };
      });
    },
    [mutateState]
  );

  const handleMoveKanbanTask = useCallback(
    (taskId: string, stage: KanbanTaskStage) => {
      mutateState((prev) => ({
        ...prev,
        kanbanTasks: (prev.kanbanTasks ?? []).map((t) =>
          t.id === taskId ? { ...t, stage, updatedAt: Date.now() } : t
        ),
      }));
    },
    [mutateState]
  );

  const handleDeleteKanbanTask = useCallback(
    (taskId: string) => {
      mutateState((prev) => ({
        ...prev,
        kanbanTasks: (prev.kanbanTasks ?? []).filter((t) => t.id !== taskId),
      }));
    },
    [mutateState]
  );

  const handleGenerateWeaknessKanbanTasks = useCallback(() => {
    mutateState((prev) => {
      const contestList = prev.contests?.length ? prev.contests : [BUILTIN_IPREV_MA_CONTEST, BUILTIN_BCB_CONTEST, BUILTIN_IBGE_CONTEST];
      const active = contestList.find((c) => c.id === prev.activeContestId) ?? contestList[0];
      const cfg = getContestConfig(active);
      const existing = prev.kanbanTasks ?? [];
      const existingTitles = new Set(existing.filter((t) => t.stage !== 'done').map((t) => t.title.toLowerCase()));
      const allAnswers = Object.values(prev.answers);
      const readSet = new Set(prev.readArticles);

      const ranked = cfg.subjects
        .map((s) => {
          const ans = allAnswers.filter((a) => a.subjectId === s.id);
          const correct = ans.filter((a) => a.isCorrect).length;
          const wrong = ans.length - correct;
          const acc = ans.length > 0 ? correct / ans.length : -1;
          const unread = STUDY_ARTICLES.filter((a) => a.subjectId === s.id && !readSet.has(a.id));
          return { s, answered: ans.length, wrong, acc, unread, importance: s.examQuestions * s.weight };
        })
        .sort((a, b) => {
          if (a.wrong > 0 && b.wrong === 0) return -1;
          if (b.wrong > 0 && a.wrong === 0) return 1;
          if (a.acc >= 0 && b.acc >= 0 && a.acc !== b.acc) return a.acc - b.acc;
          return b.importance - a.importance;
        });

      const created: KanbanTaskItem[] = [];
      const now = Date.now();
      for (const item of ranked.slice(0, 4)) {
        const title =
          item.wrong > 0
            ? `Refazer ${Math.min(item.wrong, 10)} erro(s) e 10 novas de ${item.s.shortName}`
            : item.unread.length > 0
              ? `Ler apostila: ${item.unread[0].title.slice(0, 62)}`
              : `Simular bloco de 15 questões de ${item.s.shortName}`;
        if (existingTitles.has(title.toLowerCase())) continue;
        existingTitles.add(title.toLowerCase());
        created.push({
          id: `kb-auto-${item.s.id}-${now}-${created.length}`,
          title,
          priority: item.wrong >= 2 ? 'high' : item.acc >= 0 && item.acc < 0.7 ? 'high' : 'medium',
          stage: 'todo',
          subjectId: item.s.id,
          contestId: active.id,
          updatedAt: now + created.length,
        });
      }

      if (created.length === 0) {
        return prev;
      }
      return { ...prev, kanbanTasks: [...created, ...existing] };
    });
  }, [mutateState]);

  const handleUpdateSettings = useCallback(
    (patch: Partial<AppSettings>, goals?: { dailyGoalQuestions?: number; dailyGoalMinutes?: number }) => {
      mutateState((prev) => ({
        ...prev,
        dailyGoalQuestions: goals?.dailyGoalQuestions ?? prev.dailyGoalQuestions,
        dailyGoalMinutes: goals?.dailyGoalMinutes ?? prev.dailyGoalMinutes,
        settings: {
          fontSize: 'md',
          onlyRealAndLawQuestions: false,
          autoShowExplanation: true,
          speechRate: 1.0,
          enable3DEffects: true,
          simuladoMinutesPerQuestion: 3,
          ...(prev.settings || {}),
          ...patch,
        },
      }));
    },
    [mutateState]
  );

  const handleImportFullState = useCallback(
    (incoming: UserStudyState, mode: 'merge' | 'replace') => {
      const normalized = { ...createInitialStudyState(), ...incoming };
      if (mode === 'replace') {
        mutateState(() => normalized);
      } else {
        mutateState((prev) => mergeStudyStates(prev, normalized));
      }
    },
    [mutateState]
  );

  const handleResetState = useCallback(() => {
    mutateState(() => createInitialStudyState());
  }, [mutateState]);

  const handleConnectBackend = async (params: {
    mode: SyncBackendMode;
    token: string;
    repoFullName?: string;
    apiBaseUrl?: string;
  }) => {
    const newAuth = await connectCloudBackend(params);
    setAuth(newAuth);
    await saveCloudAuth(newAuth);
    await performSync(newAuth, stateRef.current);
  };

  const handleDisconnectBackend = () => {
    setAuth(null);
    setSyncError(null);
    setPendingCount(0);
    void saveCloudAuth(null);
  };

  const handleImportBackup = (jsonText: string) => {
    const parsed = JSON.parse(jsonText) as Partial<UserStudyState>;
    const imported = { ...createInitialStudyState(), ...parsed };
    mutateState((prev) => mergeStudyStates(prev, imported));
  };

  const handleNavigate = (targetSection: MainSection, subjectFilter?: SubjectId, topicId?: string) => {
    if (subjectFilter) {
      setQuestionNavReq((r) => ({ subjectId: subjectFilter, topicId, nonce: r.nonce + 1 }));
    }
    setSection(targetSection);
    if (targetSection === 'questoes') setQuestionsTab('treino');
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStudyLibrary = (subjectId: SubjectId | 'redacao', topicId?: string) => {
    setLibraryNavReq((r) => ({ subjectId, topicId, tab: 'apostilas', vadeLawId: undefined, nonce: r.nonce + 1 }));
    setSection('estudar');
    setStudyTab('livros');
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenVadeMecum = (lawId?: string) => {
    setLibraryNavReq((r) => ({ subjectId: 'all', topicId: undefined, tab: 'vademecum', vadeLawId: lawId, nonce: r.nonce + 1 }));
    setSection('estudar');
    setStudyTab('livros');
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInstallPWA = async () => {
    if (!installPrompt) return;
    await installPrompt.prompt();
    setInstallPrompt(null);
  };

  const cycleTheme = () => {
    setTheme((t) => (t === 'system' ? 'dark' : t === 'dark' ? 'light' : 'system'));
  };

  const contests = state.contests?.length ? state.contests : [BUILTIN_IPREV_MA_CONTEST, BUILTIN_BCB_CONTEST, BUILTIN_IBGE_CONTEST];
  const activeContest =
    contests.find((c) => c.id === state.activeContestId) ?? contests[0] ?? BUILTIN_IPREV_MA_CONTEST;
  const contestConfig = getContestConfig(activeContest);
  const bankTotal = getTotalBankSize(state.customQuestions, contestConfig.subjects);

  return (
    <div className="app-shell">
      {/* Desktop & Tablet Sidebar */}
      <aside className="sidebar" aria-label="Navegação principal">
        <div className="brand-box">
          <img src="./icon.svg" alt={activeContest.name} className="brand-logo" />
          <div className="brand-copy">
            <div className="brand-title" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {activeContest.name}
            </div>
            <div className="brand-sub">Banca {activeContest.banca} • Multi-Concursos</div>
          </div>
        </div>

        <nav className="nav-list">
          {MAIN_PILLARS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-btn"
              aria-current={section === item.id ? 'page' : undefined}
              onClick={() => handleNavigate(item.id)}
              title={item.label}
            >
              {item.icon}
              <span className="nav-label">{item.label}</span>
              {item.id === 'questoes' && (
                <span className="nav-badge tabular">{Math.floor(bankTotal / 1000)}k+</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setContestDialogOpen(true)}
            aria-label="Gerenciar e trocar concursos"
            title="Meus Concursos (adicionar ou trocar edital)"
          >
            <Award size={15} /> <span className="nav-label">Concursos ({contests.length})</span>
          </button>

          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setSyncDialogOpen(true)}
            aria-label={auth ? `Conta sincronizada ${auth.username}` : 'Conectar backend na nuvem'}
          >
            {auth ? (
              <>
                {auth.avatarUrl ? <img src={auth.avatarUrl} alt={auth.username} className="avatar" /> : <Cloud size={15} />}
                <span className="nav-label" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  @{auth.username}
                </span>
              </>
            ) : (
              <>
                <Cloud size={15} /> <span className="nav-label">Backend / Sync</span>
              </>
            )}
          </button>

          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setSettingsDialogOpen(true)}
            aria-label="Configurações do aplicativo e backup"
            title="Configurações Gerais e Exportar/Importar Dados"
          >
            <Settings size={15} /> <span className="nav-label">Configurações</span>
          </button>

          {installPrompt && (
            <button type="button" className="btn btn-primary btn-sm" onClick={handleInstallPWA} aria-label="Instalar aplicativo offline">
              <Download size={14} /> <span className="nav-label">Instalar App</span>
            </button>
          )}
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <img src="./icon.svg" alt="" className="mobile-brand-icon" />
            <strong className="topbar-title">
              {MAIN_PILLARS.find((n) => n.id === section)?.shortLabel}
            </strong>
          </div>

          <div className="topbar-actions">
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setContestDialogOpen(true)}
              title="Trocar ou adicionar novos concursos"
              aria-label="Meus Concursos"
            >
              <Award size={14} />
              <span className="hide-xs">{activeContest.name.split('—')[0].trim()}</span>
            </button>

            <span className={`pill ${isOnline ? 'online' : 'offline'}`} title={isOnline ? 'Conectado' : 'Modo Offline Ativo'}>
              {isOnline ? <Cloud size={13} /> : <CloudOff size={13} />}
              <span className="hide-xs">{isOnline ? 'Online' : 'Offline'}</span>
            </span>

            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setSyncDialogOpen(true)}
              title="Backend e sincronização multiplataforma"
              aria-label="Sincronizar dados na nuvem"
            >
              {isSyncing ? (
                <RefreshCw size={14} />
              ) : auth?.avatarUrl ? (
                <img src={auth.avatarUrl} alt={auth.username} className="avatar" style={{ width: 18, height: 18 }} />
              ) : (
                <Cloud size={14} />
              )}
              <span className="hide-xs">
                {isSyncing
                  ? 'Salvando...'
                  : auth
                    ? pendingCount > 0
                      ? `Sync (${pendingCount})`
                      : 'Sincronizado'
                    : 'Nuvem'}
              </span>
            </button>

            <button
              type="button"
              className="btn btn-sm"
              onClick={cycleTheme}
              aria-label="Alternar tema"
              title={`Tema: ${theme}`}
            >
              {theme === 'dark' ? <Moon size={15} /> : <Sun size={15} />}
            </button>
          </div>
        </header>

        <main className="page-wrap">
          <Suspense fallback={<div className="card" style={{ padding: 28, textAlign: 'center', color: 'var(--muted)' }}>Carregando módulo...</div>}>
          {/* 1. PAINEL & EVOLUÇÃO */}
          {section === 'painel' && (
            <DashboardView
              state={state}
              activeContest={activeContest}
              contestConfig={contestConfig}
              onOpenContests={() => setContestDialogOpen(true)}
              onSelectContest={handleSelectContest}
              onNavigate={handleNavigate}
              onLogStudyMinutes={handleLogStudyMinutes}
              onUpdateGoals={handleUpdateGoals}
              onUpsertKanbanTask={handleUpsertKanbanTask}
              onMoveKanbanTask={handleMoveKanbanTask}
              onDeleteKanbanTask={handleDeleteKanbanTask}
              onGenerateWeaknessKanbanTasks={handleGenerateWeaknessKanbanTasks}
            />
          )}

          {/* 2. ESTUDAR (Livros & Apostilas | Videoaulas/Sem Áudio | Redação) */}
          {section === 'estudar' && (
            <div className="view-stack">
              <div className="card compact-subnav">
                <div className="tablist-row" role="tablist" aria-label="Área de estudos">
                  <button type="button" role="tab" className="tab-item" aria-selected={studyTab === 'livros'} onClick={() => setStudyTab('livros')}>
                    Livros &amp; Textos
                  </button>
                  <button type="button" role="tab" className="tab-item" aria-selected={studyTab === 'videos'} onClick={() => setStudyTab('videos')}>
                    Videoaulas
                  </button>
                  <button type="button" role="tab" className="tab-item" aria-selected={studyTab === 'redacao'} onClick={() => setStudyTab('redacao')}>
                    {contestConfig.hasDiscursiva ? 'Redação / Discursiva' : 'Redação (Treino)'}
                  </button>
                </div>
              </div>

              {studyTab === 'livros' && (
                <StudyLibraryView
                  state={state}
                  activeContestId={activeContest.id}
                  contestConfig={contestConfig}
                  navRequest={libraryNavReq}
                  onToggleReadArticle={handleToggleReadArticle}
                  onSaveArticleNote={handleSaveArticleNote}
                  onToggleReadBook={handleToggleReadBook}
                  onToggleFavoriteBook={handleToggleFavoriteBook}
                  onToggleBookChapter={handleToggleBookChapter}
                  onAddCustomBook={handleAddCustomBook}
                  onToggleVadeHighlight={handleToggleVadeHighlight}
                  onToggleReadVadeArticle={handleToggleReadVadeArticle}
                  onToggleFavoriteVadeArticle={handleToggleFavoriteVadeArticle}
                  onToggleCompletedDriveId={handleToggleCompletedDriveId}
                  onToggleEnemUnitItem={handleToggleEnemUnitItem}
                  onLogStudyMinutes={(m, subj) => handleLogStudyMinutes(m, subj ?? 'geral')}
                  onGoToQuestions={(subj, topicId) => handleNavigate('questoes', subj, topicId)}
                />
              )}

              {studyTab === 'videos' && (
                <VideosView
                  state={state}
                  activeContestId={activeContest.id}
                  contestConfig={contestConfig}
                  isOnline={isOnline}
                  onToggleWatched={handleToggleWatchedVideo}
                  onToggleFavoriteVideo={handleToggleFavoriteVideo}
                  onSaveVideoNote={handleSaveVideoNote}
                  onAddCustomVideos={handleAddCustomVideos}
                  onOpenStudyLibrary={handleOpenStudyLibrary}
                />
              )}

              {studyTab === 'redacao' && (
                <EssayView
                  state={state}
                  contestConfig={contestConfig}
                  onSaveEssay={handleSaveEssay}
                  onDeleteEssay={handleDeleteEssay}
                />
              )}
            </div>
          )}

          {/* 3. QUESTÕES & SIMULADOS */}
          {section === 'questoes' && (
            <div className="view-stack">
              <div className="card compact-subnav">
                <div className="tablist-row" role="tablist" aria-label="Modo de questões">
                  <button type="button" role="tab" className="tab-item" aria-selected={questionsTab === 'treino'} onClick={() => setQuestionsTab('treino')}>
                    Treino ({Math.floor(bankTotal / 1000)}k+)
                  </button>
                  <button type="button" role="tab" className="tab-item" aria-selected={questionsTab === 'simulados'} onClick={() => setQuestionsTab('simulados')}>
                    Simulados Oficiais
                  </button>
                </div>
              </div>

              {questionsTab === 'treino' ? (
                <QuestionsView
                  state={state}
                  contestConfig={contestConfig}
                  navRequest={questionNavReq}
                  onAnswer={handleAnswer}
                  onToggleFavorite={handleToggleFavorite}
                  onSaveQuestionNote={handleSaveQuestionNote}
                  onAddCustomQuestions={handleAddCustomQuestions}
                  onOpenStudyLibrary={handleOpenStudyLibrary}
                />
              ) : (
                <SimuladosView state={state} contestConfig={contestConfig} onFinishSimulado={handleFinishSimulado} />
              )}
            </div>
          )}

          {/* 4. REVISÃO & CHECKLIST */}
          {section === 'revisar' && (
            <div className="view-stack">
              <div className="card compact-subnav">
                <div className="tablist-row" role="tablist" aria-label="Ferramentas de revisão">
                  <button type="button" role="tab" className="tab-item" aria-selected={reviewTab === 'checklist'} onClick={() => setReviewTab('checklist')}>
                    Checklist
                  </button>
                  <button type="button" role="tab" className="tab-item" aria-selected={reviewTab === 'flashcards'} onClick={() => setReviewTab('flashcards')}>
                    Flashcards &amp; Agenda
                  </button>
                </div>
              </div>

              {reviewTab === 'checklist' ? (
                <EditalView
                  state={state}
                  contestConfig={contestConfig}
                  onUpdateTopic={handleUpdateTopic}
                  onMarkTopicReviewedToday={handleMarkTopicReviewedToday}
                  onGoToQuestions={(subj, topicId) => handleNavigate('questoes', subj, topicId)}
                  onOpenStudyLibrary={(subj, topicId) => handleOpenStudyLibrary(subj, topicId)}
                  onOpenVadeMecum={handleOpenVadeMecum}
                />
              ) : (
                <ReviewView
                  state={state}
                  contestConfig={contestConfig}
                  onRateFlashcard={handleRateFlashcard}
                  onAddFlashcard={handleAddFlashcard}
                  onMarkTopicReviewedToday={handleMarkTopicReviewedToday}
                  onGoToQuestions={(subj, topicId) => handleNavigate('questoes', subj, topicId)}
                  onOpenStudyLibrary={(subj, topicId) => handleOpenStudyLibrary(subj, topicId)}
                />
              )}
            </div>
          )}
          </Suspense>
        </main>
      </div>

      {/* Spacious 5-Item Mobile Bottom Navigation */}
      <nav className="mobile-nav" aria-label="Navegação inferior">
        {MAIN_PILLARS.map((item) => (
          <button
            key={item.id}
            type="button"
            className="mobile-nav-btn"
            aria-current={section === item.id ? 'page' : undefined}
            onClick={() => handleNavigate(item.id)}
          >
            {item.icon}
            <span>{item.shortLabel}</span>
          </button>
        ))}
        <button
          type="button"
          className="mobile-nav-btn"
          onClick={() => setDrawerOpen(true)}
        >
          <Menu size={20} />
          <span>Menu</span>
        </button>
      </nav>

      {/* Slide-Over Mobile Drawer */}
      <dialog
        ref={drawerRef}
        className="nav-drawer"
        aria-labelledby="drawer-title"
        onClose={() => setDrawerOpen(false)}
        onCancel={(e) => {
          e.preventDefault();
          setDrawerOpen(false);
        }}
      >
        <div className="dialog-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <img src="./icon.svg" alt="" style={{ width: 30, height: 30, borderRadius: 8 }} />
            <h1 id="drawer-title">{activeContest.name.split('—')[0].trim()} Estudos</h1>
          </div>
          <button type="button" className="btn btn-sm" onClick={() => setDrawerOpen(false)} aria-label="Fechar menu">
            <X size={16} />
          </button>
        </div>

        <div className="dialog-body" style={{ padding: 14, gap: 6 }}>
          <button type="button" className="nav-btn" onClick={() => handleNavigate('painel')}>
            <LayoutDashboard size={18} /> Painel &amp; Evolução
          </button>
          <button type="button" className="nav-btn" onClick={() => { setStudyTab('livros'); handleNavigate('estudar'); }}>
            <BookOpen size={18} /> Livros &amp; Apostilas (Sem Áudio)
          </button>
          <button type="button" className="nav-btn" onClick={() => { setStudyTab('videos'); handleNavigate('estudar'); }}>
            <BookOpen size={18} /> Videoaulas YouTube
          </button>
          <button type="button" className="nav-btn" onClick={() => { setStudyTab('redacao'); handleNavigate('estudar'); }}>
            <BookOpen size={18} /> Oficina de Redação ({contestConfig.banca})
          </button>
          <button type="button" className="nav-btn" onClick={() => { setQuestionsTab('treino'); handleNavigate('questoes'); }}>
            <HelpCircle size={18} /> Questões ({bankTotal.toLocaleString('pt-BR')})
          </button>
          <button type="button" className="nav-btn" onClick={() => { setQuestionsTab('simulados'); handleNavigate('questoes'); }}>
            <HelpCircle size={18} /> Simulados Oficiais
          </button>
          <button type="button" className="nav-btn" onClick={() => { setReviewTab('checklist'); handleNavigate('revisar'); }}>
            <Brain size={18} /> Checklist Já Vistos
          </button>
          <button type="button" className="nav-btn" onClick={() => { setReviewTab('flashcards'); handleNavigate('revisar'); }}>
            <Brain size={18} /> Flashcards &amp; Agenda
          </button>

          <hr style={{ border: 0, borderTop: '1px solid var(--border)', width: '100%', margin: '8px 0' }} />

          <button
            type="button"
            className="btn"
            style={{ width: '100%' }}
            onClick={() => {
              setDrawerOpen(false);
              setContestDialogOpen(true);
            }}
          >
            <Award size={16} /> Meus Concursos ({contests.length})
          </button>

          <button
            type="button"
            className="btn"
            style={{ width: '100%' }}
            onClick={() => {
              setDrawerOpen(false);
              setSettingsDialogOpen(true);
            }}
          >
            <Settings size={16} /> Configurações &amp; Backup (.json)
          </button>

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={() => {
              setDrawerOpen(false);
              setSyncDialogOpen(true);
            }}
          >
            <Cloud size={16} /> {auth ? `Nuvem Conectada (@${auth.username})` : 'Conectar Backend na Nuvem'}
          </button>

          {installPrompt && (
            <button type="button" className="btn" style={{ width: '100%' }} onClick={handleInstallPWA}>
              <Download size={16} /> Instalar App Offline
            </button>
          )}
        </div>
      </dialog>

      {/* Multi-Concursos Dialog */}
      <Suspense fallback={null}>
        <ContestDialog
          open={contestDialogOpen}
          onClose={() => setContestDialogOpen(false)}
          contests={contests}
          activeContestId={activeContest.id}
          onSelectContest={handleSelectContest}
          onAddContest={handleAddContest}
          onDeleteContest={handleDeleteContest}
          onToggleContestTopic={handleToggleContestTopic}
          onAddContestTopic={handleAddContestTopic}
        />

        {/* Multi-Backend Cloud Sync Dialog */}
        <SyncDialog
          open={syncDialogOpen}
          onClose={() => setSyncDialogOpen(false)}
          auth={auth}
          isOnline={isOnline}
          isSyncing={isSyncing}
          syncError={syncError}
          pendingCount={pendingCount}
          state={state}
          onConnect={handleConnectBackend}
          onSyncNow={() => performSync()}
          onDisconnect={handleDisconnectBackend}
          onImportBackup={handleImportBackup}
        />

        {/* App Settings & Export/Import Dialog */}
        <SettingsDialog
          open={settingsDialogOpen}
          onClose={() => setSettingsDialogOpen(false)}
          state={state}
          theme={theme}
          onChangeTheme={setTheme}
          onUpdateSettings={handleUpdateSettings}
          onImportState={handleImportFullState}
          onResetState={handleResetState}
        />
      </Suspense>
    </div>
  );
};

export default App;
