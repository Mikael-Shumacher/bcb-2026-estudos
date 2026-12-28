import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Brain,
  CheckSquare,
  Cloud,
  CloudOff,
  Download,
  FileEdit,
  HelpCircle,
  LayoutDashboard,
  Menu,
  Moon,
  RefreshCw,
  Sun,
  Video,
  X,
} from 'lucide-react';
import {
  ActiveTab,
  EssayDraft,
  Flashcard,
  GitHubAuthConfig,
  Question,
  SimuladoRecord,
  SubjectId,
  TopicProgress,
  UserStudyState,
  VideoLesson,
} from './types';
import {
  createInitialStudyState,
  getTodayISO,
  loadGitHubAuth,
  loadStudyState,
  loadThemePref,
  mergeStudyStates,
  saveGitHubAuth,
  saveStudyState,
  saveThemePref,
} from './services/storage';
import { connectGitHubAccount, syncWithGitHub } from './services/githubSync';
import { getTotalBankSize } from './data/questionEngine';
import { DashboardView } from './components/DashboardView';
import { QuestionsView } from './components/QuestionsView';
import { SimuladosView } from './components/SimuladosView';
import { StudyLibraryView } from './components/StudyLibraryView';
import { VideosView } from './components/VideosView';
import { ReviewView } from './components/ReviewView';
import { EditalView } from './components/EditalView';
import { EssayView } from './components/EssayView';
import { SyncDialog } from './components/SyncDialog';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const NAV_ITEMS: { id: ActiveTab; label: string; shortLabel: string; icon: React.ReactNode }[] = [
  { id: 'dashboard', label: 'Evolução & Painel', shortLabel: 'Painel', icon: <LayoutDashboard size={19} /> },
  { id: 'estudos', label: 'Livros & Apostilas', shortLabel: 'Livros', icon: <BookOpen size={19} /> },
  { id: 'videos', label: 'Videoaulas YouTube', shortLabel: 'Aulas', icon: <Video size={19} /> },
  { id: 'revisao', label: 'Revisão & Flashcards', shortLabel: 'Revisão', icon: <Brain size={19} /> },
  { id: 'questoes', label: 'Questões (+12.000)', shortLabel: 'Questões', icon: <HelpCircle size={19} /> },
  { id: 'simulados', label: 'Simulados FGV', shortLabel: 'Simulados', icon: <Award size={19} /> },
  { id: 'edital', label: 'Checklist do Edital', shortLabel: 'Checklist', icon: <CheckSquare size={19} /> },
  { id: 'redacao', label: 'Redação (60 pts)', shortLabel: 'Redação', icon: <FileEdit size={19} /> },
];

// 5 itens principais confortáveis na barra inferior do celular + botão Menu para todas as 8 abas
const MOBILE_PRIMARY_TABS: ActiveTab[] = ['dashboard', 'estudos', 'videos', 'revisao', 'questoes'];

const DAY_MS = 24 * 60 * 60 * 1000;
const REVIEW_INTERVALS_DAYS = [1, 7, 15, 30];

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [questionSubjectFilter, setQuestionSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [librarySubjectFilter, setLibrarySubjectFilter] = useState<SubjectId | 'redacao' | 'all'>('all');
  const [state, setState] = useState<UserStudyState>(createInitialStudyState);
  const [loaded, setLoaded] = useState(false);

  const [auth, setAuth] = useState<GitHubAuthConfig | null>(null);
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncDialogOpen, setSyncDialogOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [theme, setTheme] = useState<'system' | 'light' | 'dark'>(loadThemePref);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const drawerRef = useRef<HTMLDialogElement>(null);
  const syncTimerRef = useRef<number | null>(null);
  const stateRef = useRef(state);
  const authRef = useRef(auth);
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

  const performSync = useCallback(async (overrideAuth?: GitHubAuthConfig, overrideState?: UserStudyState) => {
    const activeAuth = overrideAuth ?? authRef.current;
    const activeState = overrideState ?? stateRef.current;
    if (!activeAuth || !navigator.onLine) return;
    setIsSyncing(true);
    setSyncError(null);
    try {
      const { mergedState, updatedAuth } = await syncWithGitHub(activeAuth, activeState);
      setState(mergedState);
      setAuth(updatedAuth);
      await saveStudyState(mergedState);
      await saveGitHubAuth(updatedAuth);
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Falha na sincronização com o GitHub.');
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const [savedState, savedAuth] = await Promise.all([loadStudyState(), loadGitHubAuth()]);
      if (!mounted) return;
      setState(savedState);
      setAuth(savedAuth);
      setLoaded(true);
      if (savedAuth && navigator.onLine) {
        performSync(savedAuth, savedState);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [performSync]);

  useEffect(() => {
    if (isOnline && loaded && authRef.current) {
      performSync();
    }
  }, [isOnline, loaded, performSync]);

  const mutateState = useCallback(
    (updater: (prev: UserStudyState) => UserStudyState) => {
      setState((prev) => {
        const next = { ...updater(prev), updatedAt: Date.now() };
        void saveStudyState(next);
        if (authRef.current && navigator.onLine) {
          if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
          syncTimerRef.current = window.setTimeout(() => {
            void performSync(authRef.current ?? undefined, next);
          }, 3000);
        }
        return next;
      });
    },
    [performSync]
  );

  const handleAnswer = useCallback(
    (question: Question, selectedIndex: number, timeSpentSec: number) => {
      const isCorrect = selectedIndex === question.correctIndex;
      const today = getTodayISO();
      mutateState((prev) => {
        const prevAct = prev.dailyActivity[today] ?? {
          date: today,
          questionsAnswered: 0,
          questionsCorrect: 0,
          studyMinutes: 0,
        };
        return {
          ...prev,
          answers: {
            ...prev.answers,
            [question.id]: {
              questionId: question.id,
              subjectId: question.subjectId,
              topicId: question.topicId,
              selectedIndex,
              isCorrect,
              answeredAt: Date.now(),
              timeSpentSec,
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
      });
    },
    [mutateState]
  );

  const handleFinishSimulado = useCallback(
    (record: SimuladoRecord, pairs: { question: Question; selectedIndex: number }[]) => {
      const today = getTodayISO();
      const minutes = Math.max(1, Math.round(record.durationSec / 60));
      mutateState((prev) => {
        const nextAnswers = { ...prev.answers };
        let correctAdded = 0;
        for (const { question, selectedIndex } of pairs) {
          const isCorrect = selectedIndex === question.correctIndex;
          if (isCorrect) correctAdded++;
          nextAnswers[question.id] = {
            questionId: question.id,
            subjectId: question.subjectId,
            topicId: question.topicId,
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
            {
              id: `SES-${Date.now()}`,
              date: today,
              subjectId: 'geral',
              minutes,
              createdAt: Date.now(),
            },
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
      });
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
      mutateState((prev) => ({
        ...prev,
        customQuestions: [...questions, ...prev.customQuestions],
      }));
    },
    [mutateState]
  );

  const handleToggleReadArticle = useCallback(
    (articleId: string) => {
      mutateState((prev) => ({
        ...prev,
        readArticles: prev.readArticles.includes(articleId)
          ? prev.readArticles.filter((id) => id !== articleId)
          : [...prev.readArticles, articleId],
      }));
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

  const handleToggleReadBook = useCallback(
    (bookId: string) => {
      mutateState((prev) => ({
        ...prev,
        readBooks: prev.readBooks.includes(bookId)
          ? prev.readBooks.filter((id) => id !== bookId)
          : [...prev.readBooks, bookId],
      }));
    },
    [mutateState]
  );

  const handleToggleWatchedVideo = useCallback(
    (videoId: string) => {
      mutateState((prev) => ({
        ...prev,
        watchedVideos: prev.watchedVideos.includes(videoId)
          ? prev.watchedVideos.filter((id) => id !== videoId)
          : [...prev.watchedVideos, videoId],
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

  const handleAddCustomVideo = useCallback(
    (video: VideoLesson) => {
      mutateState((prev) => ({
        ...prev,
        customVideos: [video, ...prev.customVideos],
      }));
    },
    [mutateState]
  );

  const handleUpdateTopic = useCallback(
    (topicId: string, patch: Partial<TopicProgress>) => {
      mutateState((prev) => {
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
        // Agenda automaticamente a 1ª revisão (+1 dia) assim que o tópico é iniciado
        const hasActivity = merged.theoryDone || merged.videoDone || merged.practiceDone;
        if (hasActivity && !merged.nextReviewAt) {
          merged.nextReviewAt = Date.now() + DAY_MS;
        }
        return {
          ...prev,
          topicProgress: {
            ...prev.topicProgress,
            [topicId]: merged,
          },
        };
      });
    },
    [mutateState]
  );

  const handleMarkTopicReviewedToday = useCallback(
    (topicId: string) => {
      mutateState((prev) => {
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
      });
    },
    [mutateState]
  );

  const handleRateFlashcard = useCallback(
    (cardId: string, rating: 'again' | 'hard' | 'good' | 'easy') => {
      mutateState((prev) => {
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
        };
      });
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
      mutateState((prev) => ({
        ...prev,
        essays: [draft, ...prev.essays.filter((e) => e.id !== draft.id)],
      }));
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
            { id: `SES-${Date.now()}`, date: today, subjectId, minutes, createdAt: Date.now() },
            ...prev.studySessions,
          ],
          dailyActivity: {
            ...prev.dailyActivity,
            [today]: { ...prevAct, studyMinutes: prevAct.studyMinutes + minutes },
          },
        };
      });
    },
    [mutateState]
  );

  const handleUpdateGoals = useCallback(
    (dailyGoalQuestions: number, dailyGoalMinutes: number) => {
      mutateState((prev) => ({ ...prev, dailyGoalQuestions, dailyGoalMinutes }));
    },
    [mutateState]
  );

  const handleConnectGitHub = async (token: string) => {
    const newAuth = await connectGitHubAccount(token);
    setAuth(newAuth);
    await saveGitHubAuth(newAuth);
    await performSync(newAuth, stateRef.current);
  };

  const handleDisconnectGitHub = () => {
    setAuth(null);
    setSyncError(null);
    void saveGitHubAuth(null);
  };

  const handleImportBackup = (jsonText: string) => {
    const parsed = JSON.parse(jsonText) as Partial<UserStudyState>;
    const imported = { ...createInitialStudyState(), ...parsed };
    mutateState((prev) => mergeStudyStates(prev, imported));
  };

  const handleNavigate = (tab: ActiveTab, subjectFilter?: SubjectId) => {
    if (subjectFilter) setQuestionSubjectFilter(subjectFilter);
    setActiveTab(tab);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenStudyLibrary = (subjectId: SubjectId | 'redacao') => {
    setLibrarySubjectFilter(subjectId);
    setActiveTab('estudos');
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

  const bankTotal = getTotalBankSize(state.customQuestions);

  return (
    <div className="app-shell">
      {/* Desktop & Tablet Sidebar */}
      <aside className="sidebar" aria-label="Navegação principal">
        <div className="brand-box">
          <img src="./icon.svg" alt="BCB 2026" className="brand-logo" />
          <div className="brand-copy">
            <div className="brand-title">BCB 2026 Estudos</div>
            <div className="brand-sub">Edital nº 02/2026 • FGV</div>
          </div>
        </div>

        <nav className="nav-list">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-btn"
              aria-current={activeTab === item.id ? 'page' : undefined}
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
          <button type="button" className="btn btn-sm" onClick={() => setSyncDialogOpen(true)}>
            {auth ? (
              <>
                <img src={auth.avatarUrl} alt={auth.username} className="avatar" />
                <span className="nav-label" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  @{auth.username}
                </span>
              </>
            ) : (
              <>
                <Cloud size={15} /> <span className="nav-label">Nuvem GitHub</span>
              </>
            )}
          </button>

          {installPrompt && (
            <button type="button" className="btn btn-primary btn-sm" onClick={handleInstallPWA}>
              <Download size={14} /> <span className="nav-label">Instalar App</span>
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="btn btn-sm mobile-menu-btn"
              onClick={() => setDrawerOpen(true)}
              aria-label="Abrir menu completo"
            >
              <Menu size={18} />
            </button>
            <strong className="topbar-title">
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </strong>
            <span className={`pill ${isOnline ? 'online' : 'offline'}`}>
              {isOnline ? <Cloud size={13} /> : <CloudOff size={13} />}
              <span className="hide-xs">{isOnline ? 'Online' : 'Offline'}</span>
            </span>
          </div>

          <div className="topbar-actions">
            {installPrompt && (
              <button type="button" className="btn btn-sm btn-primary hide-sm" onClick={handleInstallPWA}>
                <Download size={14} /> Instalar App
              </button>
            )}

            <button
              type="button"
              className="btn btn-sm"
              onClick={() => setSyncDialogOpen(true)}
              title="Sincronização em nuvem multiplataforma via GitHub Gist"
            >
              {isSyncing ? (
                <RefreshCw size={14} />
              ) : auth ? (
                <img src={auth.avatarUrl} alt={auth.username} className="avatar" style={{ width: 18, height: 18 }} />
              ) : (
                <Cloud size={14} />
              )}
              <span className="hide-xs">
                {isSyncing ? 'Sincronizando...' : auth ? `@${auth.username}` : 'Nuvem GitHub'}
              </span>
            </button>

            <button
              type="button"
              className="btn btn-sm"
              onClick={cycleTheme}
              aria-label="Alternar tema claro ou escuro"
              title={`Tema: ${theme}`}
            >
              {theme === 'dark' ? <Moon size={15} /> : <Sun size={15} />}
            </button>
          </div>
        </header>

        <main className="page-wrap">
          {activeTab === 'dashboard' && (
            <DashboardView
              state={state}
              onNavigate={handleNavigate}
              onLogStudyMinutes={handleLogStudyMinutes}
              onUpdateGoals={handleUpdateGoals}
            />
          )}

          {activeTab === 'questoes' && (
            <QuestionsView
              state={state}
              initialSubject={questionSubjectFilter}
              onAnswer={handleAnswer}
              onToggleFavorite={handleToggleFavorite}
              onAddCustomQuestions={handleAddCustomQuestions}
            />
          )}

          {activeTab === 'simulados' && (
            <SimuladosView state={state} onFinishSimulado={handleFinishSimulado} />
          )}

          {activeTab === 'estudos' && (
            <StudyLibraryView
              state={state}
              initialSubject={librarySubjectFilter}
              onToggleReadArticle={handleToggleReadArticle}
              onSaveArticleNote={handleSaveArticleNote}
              onToggleReadBook={handleToggleReadBook}
              onGoToQuestions={(subj) => handleNavigate('questoes', subj)}
            />
          )}

          {activeTab === 'videos' && (
            <VideosView
              state={state}
              isOnline={isOnline}
              onToggleWatched={handleToggleWatchedVideo}
              onSaveVideoNote={handleSaveVideoNote}
              onAddCustomVideo={handleAddCustomVideo}
              onOpenStudyLibrary={handleOpenStudyLibrary}
            />
          )}

          {activeTab === 'revisao' && (
            <ReviewView
              state={state}
              onRateFlashcard={handleRateFlashcard}
              onAddFlashcard={handleAddFlashcard}
              onMarkTopicReviewedToday={handleMarkTopicReviewedToday}
              onGoToQuestions={(subj) => handleNavigate('questoes', subj)}
            />
          )}

          {activeTab === 'edital' && (
            <EditalView
              state={state}
              onUpdateTopic={handleUpdateTopic}
              onMarkTopicReviewedToday={handleMarkTopicReviewedToday}
              onGoToQuestions={(subj) => handleNavigate('questoes', subj)}
            />
          )}

          {activeTab === 'redacao' && (
            <EssayView
              state={state}
              onSaveEssay={handleSaveEssay}
              onDeleteEssay={handleDeleteEssay}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation (5 spacious tabs + Menu Drawer) */}
      <nav className="mobile-nav" aria-label="Navegação móvel">
        {MOBILE_PRIMARY_TABS.map((tabId) => {
          const item = NAV_ITEMS.find((n) => n.id === tabId)!;
          return (
            <button
              key={item.id}
              type="button"
              className="mobile-nav-btn"
              aria-current={activeTab === item.id ? 'page' : undefined}
              onClick={() => handleNavigate(item.id)}
            >
              {item.icon}
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
        <button
          type="button"
          className="mobile-nav-btn"
          aria-current={!MOBILE_PRIMARY_TABS.includes(activeTab) ? 'page' : undefined}
          onClick={() => setDrawerOpen(true)}
        >
          <Menu size={19} />
          <span>Mais</span>
        </button>
      </nav>

      {/* Mobile / Tablet Slide-Over Navigation Drawer */}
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
            <img src="./icon.svg" alt="BCB 2026" style={{ width: 32, height: 32, borderRadius: 8 }} />
            <h1 id="drawer-title" style={{ fontSize: '1rem' }}>BCB 2026 Estudos</h1>
          </div>
          <button type="button" className="btn btn-sm" onClick={() => setDrawerOpen(false)} aria-label="Fechar menu">
            <X size={16} />
          </button>
        </div>

        <div className="dialog-body" style={{ padding: 14, gap: 6 }}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-btn"
              style={{ minHeight: 46 }}
              aria-current={activeTab === item.id ? 'page' : undefined}
              onClick={() => handleNavigate(item.id)}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}

          <hr style={{ border: 0, borderTop: '1px solid var(--border)', width: '100%', margin: '8px 0' }} />

          <button
            type="button"
            className="btn"
            style={{ width: '100%' }}
            onClick={() => {
              setDrawerOpen(false);
              setSyncDialogOpen(true);
            }}
          >
            <Cloud size={16} /> {auth ? `Conta GitHub (@${auth.username})` : 'Conectar Sincronização GitHub'}
          </button>

          {installPrompt && (
            <button type="button" className="btn btn-primary" style={{ width: '100%' }} onClick={handleInstallPWA}>
              <Download size={16} /> Instalar App Offline
            </button>
          )}
        </div>
      </dialog>

      {/* Native Dialog for GitHub Cloud Sync */}
      <SyncDialog
        open={syncDialogOpen}
        onClose={() => setSyncDialogOpen(false)}
        auth={auth}
        isOnline={isOnline}
        isSyncing={isSyncing}
        syncError={syncError}
        state={state}
        onConnect={handleConnectGitHub}
        onSyncNow={() => performSync()}
        onDisconnect={handleDisconnectGitHub}
        onImportBackup={handleImportBackup}
      />
    </div>
  );
};

export default App;
