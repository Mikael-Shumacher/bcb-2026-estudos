import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { handleTablistKeyDown } from './components/tablistKeyboard';
import {
  BookOpen,
  Brain,
  Cloud,
  CloudOff,
  Download,
  HelpCircle,
  LayoutDashboard,
  Menu,
  Monitor,
  Moon,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  Search,
  Settings,
  Sun,
  Timer,
  X,
  Edit3,
} from 'lucide-react';
import {
  AppSettings,
  BookResource,
  CloudBackendConfig,
  ContestProfile,
  ErrorReason,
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
  DEFAULT_SETTINGS,
  effectivePassedCutoffForRecord,
  getOrCreateDeviceInfo,
  getTodayISO,
  loadCloudAuth,
  loadStudyState,
  loadThemePref,
  mergeStudyStates,
  normalizeStudyState,
  recordSyncMeta,
  saveCloudAuth,
  saveStudyState,
  saveThemePref,
  subscribePersistStatus,
} from './services/storage';
// githubSync e publicExamApi entram via dynamic import nos handlers/effects
// que os usam: sync e reparo de imagens só rodam online e fora da primeira
// tela, então não precisam pesar no chunk inicial do Dashboard (Hoje).
import {
  dateISOOf,
  loadPersistedPomodoro,
  resolvePomodoroOnLoad,
  savePersistedPomodoro,
  type PomodoroPendingCredit,
} from './services/pomodoroState';
import { DAY_MS } from './services/shared';
import type { NavigateOptions } from './services/recommendation';
import { buildFlashcardProgress } from './services/spacedRepetition';
import { computeProgression } from './services/xpEngine';
import {
  applyAnswerToReviewQueue,
  applyReviewResult,
  type ReviewResultInput,
} from './services/reviewQueue';
import { resolveQuestionTopicIdForContest } from './data/ibgePortuguesTopicMap';
// Índice de metadados (apostilas/livros/vídeos) via dynamic import nos
// handlers de toggle/kanban: ele só é consultado ao marcar leitura/vídeo ou
// gerar tarefas, nunca para pintar o Dashboard (Hoje). As telas de estudo
// já o importam estaticamente nos seus chunks lazy, então na prática o
// módulo já estará carregado quando um handler rodar. (Hoje ele ainda entra
// no chunk inicial pelo analyticsEngine estático do DashboardView; quando
// esse virar lazy, este lado já está pronto e o índice sai da 1ª tela.)
import { SUBJECT_MAP } from './data/syllabus';
import { BUILTIN_BCB_CONTEST, BUILTIN_IBGE_CONTEST, BUILTIN_IPREV_MA_CONTEST } from './data/contestTemplates';
import { getContestConfig } from './data/contestEngine';
import { getContestTheme } from './data/contestThemes';
import { ContestEmblem } from './components/ContestEmblem';
import { ContestSwitcher } from './components/ContestSwitcher';
import { DashboardView } from './components/DashboardView';
// Loaders nomeados: o mesmo import() alimenta o lazy e o prefetch
// (hover/foco na navegação e idle), então o chunk chega antes do clique
// e a troca de seção não mostra "Carregando módulo...". Prefetch que
// falha (offline) é ignorado: o lazy chama o loader de novo no clique.
const loadQuestionsView = () => import('./components/QuestionsView').then((m) => ({ default: m.QuestionsView }));
const loadSimuladosView = () => import('./components/SimuladosView').then((m) => ({ default: m.SimuladosView }));
const loadStudyLibraryView = () => import('./components/StudyLibraryView').then((m) => ({ default: m.StudyLibraryView }));
const loadVideosView = () => import('./components/VideosView').then((m) => ({ default: m.VideosView }));
const loadReviewView = () => import('./components/ReviewView').then((m) => ({ default: m.ReviewView }));
const loadEditalView = () => import('./components/EditalView').then((m) => ({ default: m.EditalView }));
const loadEssayView = () => import('./components/EssayView').then((m) => ({ default: m.EssayView }));
const loadSyncDialog = () => import('./components/SyncDialog').then((m) => ({ default: m.SyncDialog }));
const loadContestDialog = () => import('./components/ContestDialog').then((m) => ({ default: m.ContestDialog }));
const loadSettingsDialog = () => import('./components/SettingsDialog').then((m) => ({ default: m.SettingsDialog }));
const loadCommandPalette = () => import('./components/CommandPalette').then((m) => ({ default: m.CommandPalette }));
const loadQuestionCharacterizationReview = () => import('./components/QuestionCharacterizationReview').then((m) => ({ default: m.QuestionCharacterizationReview }));
const QuestionsView = lazy(loadQuestionsView);
const SimuladosView = lazy(loadSimuladosView);
const StudyLibraryView = lazy(loadStudyLibraryView);
const VideosView = lazy(loadVideosView);
const ReviewView = lazy(loadReviewView);
const EditalView = lazy(loadEditalView);
const EssayView = lazy(loadEssayView);
const SyncDialog = lazy(loadSyncDialog);
const ContestDialog = lazy(loadContestDialog);
const SettingsDialog = lazy(loadSettingsDialog);
const CommandPalette = lazy(loadCommandPalette);
const QuestionCharacterizationReview = lazy(loadQuestionCharacterizationReview);

/** Prefetch discreto: nunca em economia de dados ou rede 2G. */
function prefetchChunk(load: () => Promise<unknown>): void {
  const conn = (navigator as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || conn?.effectiveType === 'slow-2g' || conn?.effectiveType === '2g') return;
  load().catch(() => {});
}

/** Chunk da aba padrão de cada seção (o que o clique na navegação abre). */
const SECTION_PREFETCH: Partial<Record<MainSection, () => Promise<unknown>>> = {
  estudar: loadStudyLibraryView,
  questoes: loadQuestionsView,
  revisar: loadEditalView,
};
function prefetchSection(sectionId: MainSection): void {
  const load = SECTION_PREFETCH[sectionId];
  if (load) prefetchChunk(load);
}
import { ToastContainer } from './components/Toast';
import { SectionErrorBoundary } from './components/SectionErrorBoundary';
import { useAppToast } from './components/ToastContext';
import { ALL_SUBJECTS } from './data/syllabus';

export interface GlobalPomodoroController {
  subjectId: SubjectId | 'redacao' | 'geral';
  presetMin: number;
  breakMin: number;
  mode: 'focus' | 'break';
  secondsLeft: number;
  running: boolean;
  soundEnabled: boolean;
  cyclesCompleted: number;
  onToggle: () => void;
  onReset: () => void;
  onSelectPreset: (minutes: number) => void;
  onChangeSubject: (subjectId: SubjectId | 'redacao' | 'geral') => void;
  onToggleMode: () => void;
  onToggleSound: () => void;
  onSaveSessionNow: () => void;
}

/** Rolagem suave só para quem não pediu reduced-motion (como no Edital/Leitor). */
function scrollBehavior(): ScrollBehavior {
  return typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ? 'auto'
    : 'smooth';
}

function playSoftChime() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.11);
      gain.gain.setValueAtTime(0.0001, now + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.08, now + i * 0.11 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 0.7);
    });
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1400);
  } catch {
    // ignore audio errors
  }
}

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

const REVIEW_INTERVALS_DAYS = [1, 7, 15, 30];

/**
 * resolvedTopicId a gravar numa (re)resposta: o mapeamento para o
 * concurso ativo. Se a questão não mapeia neste concurso (resolvido =
 * original) mas uma resposta anterior já tinha mapeamento de outro
 * concurso, preserva o anterior — refazer no BCB não apaga o crédito de
 * domínio já conquistado no IBGE/IPREV. Mapeamento novo sempre vence.
 */
function resolvedTopicIdForAnswer(
  question: Question,
  activeContestId: string,
  previous: { resolvedTopicId?: string } | undefined
): string {
  const resolved = resolveQuestionTopicIdForContest(question, activeContestId);
  if (resolved !== question.topicId) return resolved;
  return previous?.resolvedTopicId || resolved;
}


export const App: React.FC = () => {
  const { toasts, dismiss, error: toastError, success: toastSuccess, info: toastInfo } = useAppToast();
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
    autoplayVideo?: boolean;
    nonce: number;
  }>({
    subjectId: 'all',
    nonce: 0,
  });
  // Deep-links (mesmo padrão nonce dos navReq acima): tópico do Edital e
  // modo de simulado recomendado. nonce 0 = nenhum pedido pendente.
  const [editalNavReq, setEditalNavReq] = useState<{
    subjectId?: SubjectId;
    topicId?: string;
    nonce: number;
  }>({ nonce: 0 });
  const [simuladoNavReq, setSimuladoNavReq] = useState<{ questions?: number; nonce: number }>({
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
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [characterizationOpen, setCharacterizationOpen] = useState(false);
  const [theme, setTheme] = useState<'system' | 'light' | 'dark'>(loadThemePref);
  // Falha total de salvamento local (IndexedDB + localStorage): banner
  // honesto sem travar o app; some sozinho quando uma gravação volta a
  // funcionar. Fechar o banner silencia por 10 min (as gravações são
  // frequentes e ele voltaria na hora), mas a falha continua registrada.
  const [saveFailed, setSaveFailed] = useState(false);
  const saveFailedDismissedAtRef = useRef(0);
  useEffect(
    () =>
      subscribePersistStatus(({ failed }) => {
        if (!failed) {
          setSaveFailed(false);
          return;
        }
        if (Date.now() - saveFailedDismissedAtRef.current < 10 * 60 * 1000) return;
        setSaveFailed((was) => {
          if (!was) {
            toastError(
              'Não foi possível salvar neste aparelho',
              'O armazenamento local falhou (espaço cheio ou modo privado). Exporte um backup para não perder o progresso.'
            );
          }
          return true;
        });
      }),
    [toastError]
  );
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  // Pomodoro Global Persistente (funciona em qualquer aba, baseado em relógio
  // real Date.now() e sobrevive a fechar/abrir: fase, fim absoluto e ciclos
  // ficam no localStorage do aparelho — ver services/pomodoroState.ts).
  const [initialPomodoro] = useState(() =>
    resolvePomodoroOnLoad(loadPersistedPomodoro())
  );
  const [pomoSubject, setPomoSubject] = useState<SubjectId | 'redacao' | 'geral'>(initialPomodoro.subjectId);
  const [pomoPresetMin, setPomoPresetMin] = useState(initialPomodoro.presetMin);
  const [pomoBreakMin, setPomoBreakMin] = useState(initialPomodoro.breakMin);
  const [pomoMode, setPomoMode] = useState<'focus' | 'break'>(initialPomodoro.mode);
  const [pomoSecondsLeft, setPomoSecondsLeft] = useState(initialPomodoro.secondsLeft);
  const [pomoRunning, setPomoRunning] = useState(initialPomodoro.running);
  const [pomoSoundEnabled, setPomoSoundEnabled] = useState(initialPomodoro.soundEnabled);
  const [pomoCyclesCompleted, setPomoCyclesCompleted] = useState(initialPomodoro.cyclesCompleted);
  const [pomoPendingCredit, setPomoPendingCredit] = useState<PomodoroPendingCredit | null>(
    initialPomodoro.pendingCredit
  );
  const pomoEndAtRef = useRef<number | null>(initialPomodoro.endAt);

  // Persiste a cada mudança (o tick atualiza secondsLeft; rodando, o que
  // importa é o endAt absoluto, já salvo desde o início da fase).
  useEffect(() => {
    savePersistedPomodoro({
      version: 1,
      subjectId: pomoSubject,
      presetMin: pomoPresetMin,
      breakMin: pomoBreakMin,
      mode: pomoMode,
      running: pomoRunning,
      endAt: pomoRunning ? pomoEndAtRef.current : null,
      secondsLeft: pomoSecondsLeft,
      soundEnabled: pomoSoundEnabled,
      cyclesCompleted: pomoCyclesCompleted,
      pendingCredit: pomoPendingCredit,
      savedAt: Date.now(),
    });
  }, [
    pomoSubject,
    pomoPresetMin,
    pomoBreakMin,
    pomoMode,
    pomoRunning,
    pomoSecondsLeft,
    pomoSoundEnabled,
    pomoCyclesCompleted,
    pomoPendingCredit,
  ]);
  const pomoSoundRef = useRef(pomoSoundEnabled);
  pomoSoundRef.current = pomoSoundEnabled;
  const pomoSecondsLeftRef = useRef(pomoSecondsLeft);
  pomoSecondsLeftRef.current = pomoSecondsLeft;

  const drawerRef = useRef<HTMLDialogElement>(null);
  const characterizationRef = useRef<HTMLDialogElement>(null);
  const syncTimerRef = useRef<number | null>(null);
  useEffect(
    () => () => {
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    },
    []
  );
  const syncSequenceRef = useRef(0);
  const stateMutationRef = useRef(0);
  const stateRef = useRef(state);
  const authRef = useRef(auth);
  // Lazy: useRef(getOrCreateDeviceInfo()) avaliaria a chamada em todo
  // render — e ela grava no localStorage (escrita a cada tick do
  // pomodoro numa sessão longa). Inicializa uma vez só.
  const deviceRef = useRef<ReturnType<typeof getOrCreateDeviceInfo> | null>(null);
  if (deviceRef.current === null) deviceRef.current = getOrCreateDeviceInfo();
  stateRef.current = state;
  authRef.current = auth;

  useEffect(() => {
    const dlg = drawerRef.current;
    if (!dlg) return;
    if (drawerOpen && !dlg.open) dlg.showModal();
    else if (!drawerOpen && dlg.open) dlg.close();
  }, [drawerOpen]);

  useEffect(() => {
    const dlg = characterizationRef.current;
    if (!dlg) return;
    if (characterizationOpen && !dlg.open) dlg.showModal();
    else if (!characterizationOpen && dlg.open) dlg.close();
  }, [characterizationOpen]);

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

  // Deploy com a aba aberta: o SW novo assume (skipWaiting+claim) e o
  // chunk lazy da versão velha pode dar 404 (asset apagado no servidor,
  // cache antigo limpo no activate) — sem isto, tela branca. Recarrega
  // uma vez para pegar index+chunks do mesmo build; a trava em
  // sessionStorage evita loop se continuar quebrando (ex.: offline sem
  // o chunk em cache).
  useEffect(() => {
    const onPreloadError = (event: Event) => {
      try {
        const key = 'bcb-chunk-reload-at';
        const last = Number(sessionStorage.getItem(key) ?? 0);
        if (Date.now() - last < 60_000) return;
        sessionStorage.setItem(key, String(Date.now()));
      } catch {
        return;
      }
      event.preventDefault();
      window.location.reload();
    };
    window.addEventListener('vite:preloadError', onPreloadError);
    return () => window.removeEventListener('vite:preloadError', onPreloadError);
  }, []);

  const performSync = useCallback(async (overrideAuth?: CloudBackendConfig, overrideState?: UserStudyState) => {
    const activeAuth = overrideAuth ?? authRef.current;
    const activeState = overrideState ?? stateRef.current;
    if (!activeAuth || !navigator.onLine) return;
    const requestId = ++syncSequenceRef.current;
    const mutationVersion = stateMutationRef.current;
    setIsSyncing(true);
    setSyncError(null);
    try {
      const { syncWithCloudBackend } = await import('./services/githubSync');
      const { mergedState, updatedAuth } = await syncWithCloudBackend(activeAuth, activeState);
      if (requestId !== syncSequenceRef.current) return;
      setAuth(updatedAuth);
      if (stateMutationRef.current !== mutationVersion) {
        await saveCloudAuth(updatedAuth);
        // Houve edição durante o sync: reagendar para empurrar o estado
        // novo (antes ele ficava pendente até a próxima edição/visibilidade).
        if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
        syncTimerRef.current = window.setTimeout(() => {
          syncTimerRef.current = null;
          void performSync(updatedAuth, stateRef.current);
        }, 2500);
        return;
      }
      stateRef.current = mergedState;
      setState(mergedState);
      await saveStudyState(mergedState);
      if (requestId !== syncSequenceRef.current) return;
      if (stateMutationRef.current !== mutationVersion) {
        await saveStudyState(stateRef.current);
        await saveCloudAuth(updatedAuth);
        return;
      }
      setPendingCount(0);
      await saveCloudAuth(updatedAuth);
    } catch (err) {
      if (requestId === syncSequenceRef.current) {
        setSyncError(err instanceof Error ? err.message : 'Falha ao sincronizar dados.');
      }
    } finally {
      if (requestId === syncSequenceRef.current) setIsSyncing(false);
    }
  }, []);

  // Load initial IndexedDB state + sync on open
  useEffect(() => {
    let mounted = true;
    (async () => {
      const [savedState, savedAuth] = await Promise.all([loadStudyState(), loadCloudAuth()]);
      if (!mounted) return;
      stateRef.current = savedState;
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

  // Feedback de XP: toast discreto ao ganhar XP e toast de sucesso ao subir
  // de patente. Anti-spam: ganhos são agrupados com debounce de 3s e só
  // viram toast se o acumulado da janela for >= 5 XP (ganhos menores são
  // descartados em silêncio). Subida de patente é imediata e absorve o
  // acumulado pendente. Não dispara na carga inicial nem no sync de abertura
  // (janela de graça de 8s após o load só atualiza a linha de base), nem em
  // sync que restaura estado igual (ganho 0) ou reduz o XP (reset/import).
  const xpBaselineRef = useRef<{ totalXp: number; level: number } | null>(null);
  const xpGraceUntilRef = useRef(0);
  const xpPendingRef = useRef(0);
  const xpTimerRef = useRef<number | null>(null);
  useEffect(() => {
    if (!loaded) return;
    const progression = computeProgression(state);
    const prev = xpBaselineRef.current;
    xpBaselineRef.current = { totalXp: progression.totalXp, level: progression.level };
    if (!prev) {
      xpGraceUntilRef.current = Date.now() + 8000;
      return;
    }
    if (Date.now() < xpGraceUntilRef.current) return;
    const gained = progression.totalXp - prev.totalXp;
    if (gained < 0) {
      xpPendingRef.current = 0;
      return;
    }
    if (progression.level > prev.level) {
      if (xpTimerRef.current) window.clearTimeout(xpTimerRef.current);
      xpTimerRef.current = null;
      xpPendingRef.current = 0;
      toastSuccess(
        `Subiu de patente: ${progression.levelName}!`,
        `${progression.totalXp.toLocaleString('pt-BR')} XP no total. Veja a escada em Painel → Progressão.`,
        6000
      );
      return;
    }
    if (gained === 0) return;
    xpPendingRef.current += gained;
    if (xpTimerRef.current) window.clearTimeout(xpTimerRef.current);
    xpTimerRef.current = window.setTimeout(() => {
      xpTimerRef.current = null;
      const pending = xpPendingRef.current;
      xpPendingRef.current = 0;
      if (pending >= 5) {
        toastInfo(`+${pending.toLocaleString('pt-BR')} XP`, undefined, 3500);
      }
    }, 3000);
  }, [loaded, state, toastInfo, toastSuccess]);
  useEffect(
    () => () => {
      if (xpTimerRef.current) window.clearTimeout(xpTimerRef.current);
    },
    []
  );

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
    void import('./services/publicExamApi')
      .then(({ repairExistingEnemImages }) => repairExistingEnemImages(stateRef.current.customQuestions))
      .then(({ updated, fixedCount }) => {
        if (fixedCount > 0) {
          // Via mutateState: carimba a edição p/ o sync (sem carimbo, o
          // reparo revertia ao sincronizar de um aparelho antigo) e
          // aplica sobre o estado atual, não sobre a foto do início.
          const byId = new Map(updated.map((q) => [q.id, q]));
          mutateState((prev) => ({
            ...prev,
            customQuestions: prev.customQuestions.map((q) => byId.get(q.id) ?? q),
          }));
        }
      })
      .catch(() => {
        // Reparo de imagens é best-effort: sem rede/chunk, tenta no próximo boot.
        enemRepairDoneRef.current = false;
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

  // Atalho global Ctrl+K / Cmd+K para Paleta de Comandos
  useEffect(() => {
    const onGlobalKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  // Em idle, pré-carrega os próximos passos mais prováveis a partir do
  // Painel (Questões ~12 kB gzip + mídia, Revisar/Edital ~6 kB gzip):
  // a primeira troca de seção já abre pronta e o SW guarda em cache.
  useEffect(() => {
    const run = () => {
      prefetchSection('questoes');
      prefetchSection('revisar');
    };
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(run, { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(run, 2500);
    return () => window.clearTimeout(id);
  }, []);

  const mutateState = useCallback(
    (
      updater: (prev: UserStudyState) => UserStudyState,
      event?: Omit<StudyEvent, 'id' | 'deviceId' | 'timestamp'>,
      options?: { deferCloudSync?: boolean; skipSyncMeta?: boolean }
    ) => {
      const dev = deviceRef.current!;
      dev.lastSeenAt = Date.now();
      const rawUpdated = updater(stateRef.current);
      // Tombstones de presença + dailyActivity por aparelho: o diff entre
      // antes/depois carimba o que foi marcado/desmarcado e atribui o
      // incremento do dia a este aparelho. Import/reset/merge pulam
      // (skipSyncMeta): o estado já traz os metadados certos e o delta do
      // merge não é atividade deste aparelho.
      const updated =
        rawUpdated === stateRef.current || options?.skipSyncMeta
          ? rawUpdated
          : recordSyncMeta(stateRef.current, rawUpdated, dev.deviceId);
      // Updater que devolve o mesmo estado = nada mudou: não salvar,
      // não contar pendência de sync nem registrar evento fantasma.
      if (updated === stateRef.current) return;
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
      stateMutationRef.current += 1;
      stateRef.current = next;
      setState(next);
      void saveStudyState(next);

      if (authRef.current) {
        setPendingCount((c) => c + 1);
        if (navigator.onLine) {
          if (options?.deferCloudSync) {
            if (!syncTimerRef.current) {
              syncTimerRef.current = window.setTimeout(() => {
                syncTimerRef.current = null;
                void performSync(authRef.current ?? undefined, stateRef.current);
              }, 300_000);
            }
          } else {
            if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
            syncTimerRef.current = window.setTimeout(() => {
              syncTimerRef.current = null;
              void performSync(authRef.current ?? undefined, next);
            }, 2500);
          }
        }
      }
    },
    [performSync]
  );

  // Duas abas abertas: sem escutar o storage, esta aba ficava com o
  // estado velho e a próxima edição dela sobrescrevia (IndexedDB +
  // localStorage) tudo o que a outra aba tinha feito. O evento storage
  // só dispara nas OUTRAS abas; mescla o estado que chegou (mesmo merge
  // do sync) e ignora o eco quando o conteúdo já é o mesmo, para as
  // abas não ficarem se re-salvando em pingue-pongue. Auth idem:
  // conectar/desconectar numa aba vale para a outra.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === 'github_sync_auth_v1') {
        void loadCloudAuth().then((cfg) => setAuth(cfg));
        return;
      }
      if (event.key !== 'user_study_state_v1' || !event.newValue) return;
      let incoming: UserStudyState;
      try {
        incoming = JSON.parse(event.newValue) as UserStudyState;
      } catch {
        return;
      }
      if (!incoming || typeof incoming !== 'object') return;
      mutateState(
        (prev) => {
          const merged = mergeStudyStates(prev, incoming);
          const strip = (s: UserStudyState) => JSON.stringify({ ...s, updatedAt: 0 });
          return strip(merged) === strip(prev) ? prev : merged;
        },
        undefined,
        { skipSyncMeta: true }
      );
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [mutateState]);

  // Captura automática de tempo ativo de estudo (coalesce por dia + matéria e adia sync para 5 min)
  const autoMinuteCtxRef = useRef({ section, studyTab, questionSubjectFilter, pomoRunning, pomoMode });
  autoMinuteCtxRef.current = { section, studyTab, questionSubjectFilter, pomoRunning, pomoMode };
  useEffect(() => {
    if (!loaded) return;
    const interval = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      const ctx = autoMinuteCtxRef.current;
      // Com o Pomodoro em foco rodando, quem registra é o Pomodoro;
      // contar aqui também duplicava os minutos do dia.
      if (ctx.pomoRunning && ctx.pomoMode === 'focus') return;
      const today = getTodayISO();
      const activeSubj: SubjectId | 'redacao' | 'geral' =
        ctx.section === 'estudar' && ctx.studyTab === 'redacao'
          ? 'redacao'
          : ctx.section === 'questoes' && ctx.questionSubjectFilter !== 'all'
            ? ctx.questionSubjectFilter
            : 'geral';
      const sessionId = `AUTO-${today}-${activeSubj}`;
      mutateState(
        (prev) => {
          const prevAct = prev.dailyActivity[today] ?? {
            date: today,
            questionsAnswered: 0,
            questionsCorrect: 0,
            studyMinutes: 0,
          };
          const existing = prev.studySessions.find((s) => s.id === sessionId);
          const nextSessions = existing
            ? [
                { ...existing, minutes: existing.minutes + 1, createdAt: Date.now() },
                ...prev.studySessions.filter((s) => s.id !== sessionId),
              ].slice(0, 500)
            : [
                { id: sessionId, date: today, subjectId: activeSubj, minutes: 1, source: 'auto' as const, createdAt: Date.now() },
                ...prev.studySessions,
              ].slice(0, 500);
          return {
            ...prev,
            studySessions: nextSessions,
            dailyActivity: {
              ...prev.dailyActivity,
              [today]: { ...prevAct, studyMinutes: prevAct.studyMinutes + 1 },
            },
          };
        },
        undefined,
        { deferCloudSync: true }
      );
    }, 60_000);
    return () => window.clearInterval(interval);
  }, [loaded, mutateState]);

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
          return applyAnswerToReviewQueue({
            ...prev,
            answers: {
              ...prev.answers,
              [question.id]: {
                ...prevAns,
                questionId: question.id,
                subjectId: question.subjectId,
                topicId: question.topicId,
                resolvedTopicId: resolvedTopicIdForAnswer(question, prev.activeContestId, prevAns),
                difficulty: question.difficulty,
                selectedIndex,
                isCorrect,
                answeredAt: Date.now(),
                timeSpentSec,
                attempts: (prevAns?.attempts ?? 0) + 1,
                everCorrect: prevAns?.everCorrect || prevAns?.isCorrect || isCorrect || undefined,
                errorReason: isCorrect ? undefined : prevAns?.errorReason,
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
          }, { questionId: question.id, isCorrect });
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
    (record: SimuladoRecord, pairs: { question: Question; selectedIndex: number; timeSpentSec?: number }[]) => {
      const today = getTodayISO();
      const minutes = Math.max(1, Math.round(record.durationSec / 60));
      mutateState(
        (prev) => {
          const nextAnswers = { ...prev.answers };
          let correctAdded = 0;
          for (const { question, selectedIndex, timeSpentSec } of pairs) {
            const isCorrect = selectedIndex === question.correctIndex;
            if (isCorrect) correctAdded++;
            const previousAnswer = nextAnswers[question.id];
            nextAnswers[question.id] = {
              ...previousAnswer,
              questionId: question.id,
              subjectId: question.subjectId,
              topicId: question.topicId,
              resolvedTopicId: resolvedTopicIdForAnswer(question, prev.activeContestId, previousAnswer),
              difficulty: question.difficulty,
              selectedIndex,
              isCorrect,
              answeredAt: Date.now(),
              timeSpentSec: timeSpentSec ?? Math.max(5, Math.round(record.durationSec / Math.max(1, pairs.length))),
              attempts: (previousAnswer?.attempts ?? 0) + 1,
              everCorrect: previousAnswer?.everCorrect || previousAnswer?.isCorrect || isCorrect || undefined,
              errorReason: isCorrect ? undefined : previousAnswer?.errorReason,
            };
          }
          const prevAct = prev.dailyActivity[today] ?? {
            date: today,
            questionsAnswered: 0,
            questionsCorrect: 0,
            studyMinutes: 0,
          };
          let nextState: UserStudyState = {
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
          for (const { question, selectedIndex } of pairs) {
            nextState = applyAnswerToReviewQueue(nextState, {
              questionId: question.id,
              isCorrect: selectedIndex === question.correctIndex,
            });
          }
          return nextState;
        },
        {
          type: 'simulado',
          subjectId: 'geral',
          label: `Concluiu ${record.title} — ${record.score.toFixed(1)}/${record.maxScore.toFixed(1)} pts`,
          value: record.score,
          success: effectivePassedCutoffForRecord(record) ?? undefined,
        }
      );
    },
    [mutateState]
  );

  const handleApplyReviewResult = useCallback(
    (input: ReviewResultInput) => {
      mutateState(
        (prev) =>
          applyReviewResult(
            prev,
            input.kind === 'question'
              ? {
                  ...input,
                  resolvedTopicId: resolvedTopicIdForAnswer(
                    input.question,
                    prev.activeContestId,
                    prev.answers[input.question.id]
                  ),
                }
              : input
          ),
        {
          type: input.kind === 'question' ? 'answer' : 'flashcard',
          subjectId: input.kind === 'question' ? input.question.subjectId : 'geral',
          label:
            input.kind === 'question'
              ? `Revisou questão ${input.question.id}`
              : `Revisou flashcard ${input.cardId}`,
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
        const incomingById = new Map<string, Question>();
        for (const q of questions) {
          incomingById.set(q.id, {
            ...q,
            examInfo: {
              banca: q.examInfo?.banca ?? q.banca,
              orgao: q.examInfo?.orgao ?? '',
              ano: q.examInfo?.ano ?? new Date().getFullYear(),
              cargo: q.examInfo?.cargo ?? 'Banco do concurso selecionado',
              contestId: q.examInfo?.contestId ?? prev.activeContestId,
            },
          });
        }
        const incoming = Array.from(incomingById.values());
        const kept = prev.customQuestions.filter((q) => !incomingById.has(q.id));
        return {
          ...prev,
          customQuestions: [...incoming, ...kept],
        };
      });
    },
    [mutateState]
  );

  const handleSaveCharacterization = useCallback(
    (questionId: string, subjectId: SubjectId, topicId: string) => {
      mutateState((prev) => {
        const topic = prev.customQuestions.find((q) => q.id === questionId);
        if (!topic) return prev;
        return {
          ...prev,
          customQuestions: prev.customQuestions.map((q) =>
            q.id === questionId ? { ...q, subjectId, topicId } : q
          ),
        };
      });
    },
    [mutateState]
  );

  const handleToggleReadArticle = useCallback(
    async (articleId: string) => {
      const { ARTICLE_INDEX } = await import('./data/materialsIndex');
      const art = ARTICLE_INDEX.find((a) => a.id === articleId);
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
    async (bookId: string) => {
      const { BOOK_INDEX } = await import('./data/materialsIndex');
      const builtinBook = BOOK_INDEX.find((item) => item.id === bookId);
      mutateState(
        (prev) => {
          const customBook = (prev.customBooks ?? []).find((item) => item.id === bookId);
          const chapterCount = builtinBook?.chapterCount ?? customBook?.offlineChapters?.length ?? 0;
          const wasRead = prev.readBooks.includes(bookId) ||
            (chapterCount > 0 && (prev.bookReadChapters?.[bookId]?.length ?? 0) >= chapterCount);
          const nextChapters = wasRead ? [] : Array.from({ length: chapterCount }, (_, index) => index);
          return {
            ...prev,
            readBooks: wasRead ? prev.readBooks.filter((id) => id !== bookId) : [...prev.readBooks, bookId],
            bookReadChapters: {
              ...(prev.bookReadChapters ?? {}),
              [bookId]: nextChapters,
            },
          };
        },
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
    async (bookId: string, chapterIdx: number) => {
      const { BOOK_INDEX } = await import('./data/materialsIndex');
      const builtinBook = BOOK_INDEX.find((item) => item.id === bookId);
      mutateState((prev) => {
        const cur = prev.bookReadChapters?.[bookId] ?? [];
        const next = cur.includes(chapterIdx)
          ? cur.filter((i) => i !== chapterIdx)
          : [...cur, chapterIdx].sort((a, b) => a - b);
        const customBook = (prev.customBooks ?? []).find((item) => item.id === bookId);
        const chapterCount = builtinBook?.chapterCount ?? customBook?.offlineChapters?.length ?? 0;
        const allChaptersRead = chapterCount > 0 && next.length === chapterCount;
        const readBooks = chapterCount > 0
          ? allChaptersRead && !prev.readBooks.includes(bookId)
            ? [...prev.readBooks, bookId]
            : !allChaptersRead
              ? prev.readBooks.filter((id) => id !== bookId)
              : prev.readBooks
          : prev.readBooks;
        return {
          ...prev,
          readBooks,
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
          customBooks: [book, ...(prev.customBooks ?? []).filter((b) => b.id !== book.id)],
        }),
        { type: 'book', subjectId: book.subjectId, label: `Adicionou livro pessoal: ${book.title}` }
      );
    },
    [mutateState]
  );

  const handleToggleWatchedVideo = useCallback(
    async (videoId: string) => {
      const { VIDEO_INDEX, FOCUSED_VIDEO_INDEX } = await import('./data/materialsIndex');
      const builtinVideo = [...VIDEO_INDEX, ...FOCUSED_VIDEO_INDEX].find((item) => item.id === videoId);
      mutateState(
        (prev) => {
          const wasWatched = prev.watchedVideos.includes(videoId);
          const video = builtinVideo ?? (prev.customVideos ?? []).find((item) => item.id === videoId);
          const topicId = video?.topicId;
          const currentTopic = topicId ? prev.topicProgress[topicId] : undefined;
          const nextTopic = topicId ? {
            ...(currentTopic ?? { theoryDone: false, reviewDone: false, practiceDone: false, notes: '', reviewCount: 0, updatedAt: 0 }),
            videoDone: !wasWatched,
            updatedAt: Date.now(),
            ...(!wasWatched && !currentTopic?.nextReviewAt ? { nextReviewAt: Date.now() + DAY_MS } : {}),
          } : null;
          return {
            ...prev,
            watchedVideos: wasWatched ? prev.watchedVideos.filter((id) => id !== videoId) : [...prev.watchedVideos, videoId],
            ...(topicId && nextTopic ? { topicProgress: { ...prev.topicProgress, [topicId]: nextTopic } } : {}),
          };
        },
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
        (prev) => {
          const incomingIds = new Set(videos.map((v) => v.id));
          const deduped = videos.filter((v, i) => videos.findIndex((x) => x.id === v.id) === i);
          return {
            ...prev,
            customVideos: [...deduped, ...prev.customVideos.filter((v) => !incomingIds.has(v.id))],
          };
        },
        { type: 'video', subjectId: 'geral', label: `Adicionou ${videos.length} aula(s) à videoteca` }
      );
    },
    [mutateState]
  );

  const handleSelectContest = useCallback(
    (contestId: string) => {
      setQuestionNavReq((r) => ({ subjectId: 'all', nonce: r.nonce + 1 }));
      setLibraryNavReq((r) => ({ subjectId: 'all', nonce: r.nonce + 1 }));
      setEditalNavReq((r) => ({ nonce: r.nonce + 1 }));
      setSimuladoNavReq((r) => ({ nonce: r.nonce + 1 }));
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
      setEditalNavReq((r) => ({ nonce: r.nonce + 1 }));
      setSimuladoNavReq((r) => ({ nonce: r.nonce + 1 }));
      mutateState((prev) => {
        const remaining = (prev.contests ?? [BUILTIN_IPREV_MA_CONTEST, BUILTIN_BCB_CONTEST, BUILTIN_IBGE_CONTEST]).filter(
          (c) => c.id !== contestId || c.isBuiltin
        );
        const wasRemoved = !remaining.some((c) => c.id === contestId);
        return {
          ...prev,
          contests: remaining,
          activeContestId:
            wasRemoved && prev.activeContestId === contestId
              ? BUILTIN_IPREV_MA_CONTEST.id
              : prev.activeContestId,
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
                // createdAt funciona como carimbo de modificação no merge.
                createdAt: Date.now(),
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
                createdAt: Date.now(),
                customTopics: [
                  ...c.customTopics,
                  { id: `ct-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`, subject, title, done: false },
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
              [cardId]: buildFlashcardProgress(cur, cardId, rating),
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

  const handleSetAnswerErrorReason = useCallback(
    (questionId: string, reason: ErrorReason) => {
      mutateState((prev) => {
        const existing = prev.answers[questionId];
        if (!existing) return prev;
        return {
          ...prev,
          answers: {
            ...prev.answers,
            [questionId]: {
              ...existing,
              errorReason: existing.errorReason === reason ? undefined : reason,
            },
          },
        };
      });
    },
    [mutateState]
  );

  const handleCreateFlashcardFromQuestion = useCallback(
    (q: Question) => {
      const cardId = `FC-Q-${q.id}`;
      const letters = ['A', 'B', 'C', 'D', 'E'];
      const correctLetter = letters[q.correctIndex] ?? 'A';
      const correctOpt = q.options[q.correctIndex] ?? '';
      const frontText = `[${q.banca}] ${q.statement.slice(0, 260)}${q.statement.length > 260 ? '...' : ''}`;
      const backParts = [
        `Gabarito: ${correctLetter}) ${correctOpt}`,
        q.explanation ? q.explanation.slice(0, 360) + (q.explanation.length > 360 ? '...' : '') : '',
        q.lawRef ? `Base: ${q.lawRef}` : '',
      ].filter(Boolean);
      const card: Flashcard = {
        id: cardId,
        subjectId: q.subjectId,
        tag: q.topicTitle.slice(0, 36),
        front: frontText,
        back: backParts.join('\n\n'),
        isCustom: true,
      };
      mutateState(
        (prev) => {
          if (prev.customFlashcards.some((f) => f.id === cardId)) return prev;
          return {
            ...prev,
            customFlashcards: [card, ...prev.customFlashcards],
          };
        },
        { type: 'flashcard', subjectId: q.subjectId, label: `Criou flashcard da questão ${q.id}` }
      );
    },
    [mutateState]
  );

  const handleAddFlashcard = useCallback(
    (card: Flashcard) => {
      mutateState((prev) => ({
        ...prev,
        customFlashcards: [card, ...prev.customFlashcards.filter((f) => f.id !== card.id)],
      }));
    },
    [mutateState]
  );

  const handleSaveEssay = useCallback(
    (draft: EssayDraft) => {
      const denom = draft.rubricType === 'enem' ? 1000 : 60;
      mutateState(
        (prev) => ({
          ...prev,
          essays: [draft, ...prev.essays.filter((e) => e.id !== draft.id)],
        }),
        { type: 'essay', subjectId: 'redacao', label: `Salvou redação (${draft.totalScore.toFixed(draft.rubricType === 'enem' ? 0 : 1)}/${denom} pts)`, value: draft.totalScore }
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
    (
      minutes: number,
      subjectId: SubjectId | 'redacao' | 'geral',
      options?: { sessionId?: string; dateISO?: string; createdAt?: number }
    ) => {
      const today = options?.dateISO ?? getTodayISO();
      const sessionId = options?.sessionId ?? `POM-${Date.now()}`;
      mutateState(
        (prev) => {
          // Idempotente: crédito repetido (ex.: foco que terminou com o
          // app fechado, registrado ao reabrir) não duplica minutos.
          if (prev.studySessions.some((s) => s.id === sessionId)) return prev;
          const prevAct = prev.dailyActivity[today] ?? {
            date: today,
            questionsAnswered: 0,
            questionsCorrect: 0,
            studyMinutes: 0,
          };
          return {
            ...prev,
            studySessions: [
              {
                id: sessionId,
                date: today,
                subjectId,
                minutes,
                source: 'pomodoro' as const,
                createdAt: options?.createdAt ?? Date.now(),
              },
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

  // Foco que terminou com o app fechado: registra os minutos uma única vez
  // (sessão POM-<endAt>, no dia em que terminou) assim que o estado carrega.
  useEffect(() => {
    if (!loaded || !pomoPendingCredit) return;
    handleLogStudyMinutes(pomoPendingCredit.minutes, pomoPendingCredit.subjectId, {
      sessionId: pomoPendingCredit.sessionId,
      dateISO: pomoPendingCredit.dateISO,
      createdAt: pomoPendingCredit.endedAt,
    });
    setPomoPendingCredit(null);
  }, [loaded, pomoPendingCredit, handleLogStudyMinutes]);

  // Tick real do Pomodoro Global (sem drift quando a aba fica em segundo plano)
  useEffect(() => {
    if (!pomoRunning) {
      pomoEndAtRef.current = null;
      return;
    }
    if (!pomoEndAtRef.current) {
      pomoEndAtRef.current = Date.now() + pomoSecondsLeftRef.current * 1000;
    }
    const timer = window.setInterval(() => {
      const endAt = pomoEndAtRef.current;
      if (!endAt) return;
      const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      if (left <= 0) {
        pomoEndAtRef.current = null;
        setPomoRunning(false);
        if (pomoSoundRef.current) playSoftChime();
        if (pomoMode === 'focus') {
          // Id determinístico pelo fim absoluto: o mesmo crédito que o
          // resolvePomodoroOnLoad geraria se o app tivesse fechado antes.
          handleLogStudyMinutes(pomoPresetMin, pomoSubject, {
            sessionId: `POM-${endAt}`,
            dateISO: dateISOOf(endAt),
            createdAt: endAt,
          });
          setPomoCyclesCompleted((c) => c + 1);
          setPomoMode('break');
          setPomoSecondsLeft(pomoBreakMin * 60);
        } else {
          setPomoMode('focus');
          setPomoSecondsLeft(pomoPresetMin * 60);
        }
      } else {
        setPomoSecondsLeft(left);
      }
    }, 500);
    return () => window.clearInterval(timer);
    // pomoSecondsLeft fora das deps (via ref): incluído, o intervalo
    // era destruído/recriado a cada tick de 1s durante toda a sessão.
  }, [pomoRunning, pomoMode, pomoPresetMin, pomoBreakMin, pomoSubject, handleLogStudyMinutes]);

  const handleTogglePomodoro = useCallback(() => {
    if (pomoRunning) {
      pomoEndAtRef.current = null;
      setPomoRunning(false);
    } else {
      pomoEndAtRef.current = Date.now() + pomoSecondsLeftRef.current * 1000;
      setPomoRunning(true);
    }
  }, [pomoRunning, pomoSecondsLeft]);

  const handleResetPomodoro = useCallback(() => {
    pomoEndAtRef.current = null;
    setPomoRunning(false);
    setPomoSecondsLeft((pomoMode === 'focus' ? pomoPresetMin : pomoBreakMin) * 60);
  }, [pomoMode, pomoPresetMin, pomoBreakMin]);

  const pomodoro: GlobalPomodoroController = {
    subjectId: pomoSubject,
    presetMin: pomoPresetMin,
    breakMin: pomoBreakMin,
    mode: pomoMode,
    secondsLeft: pomoSecondsLeft,
    running: pomoRunning,
    soundEnabled: pomoSoundEnabled,
    cyclesCompleted: pomoCyclesCompleted,
    onToggle: handleTogglePomodoro,
    onReset: handleResetPomodoro,
    onSelectPreset: (minutes: number) => {
      pomoEndAtRef.current = null;
      setPomoRunning(false);
      setPomoMode('focus');
      setPomoPresetMin(minutes);
      setPomoBreakMin(minutes >= 50 ? 10 : 5);
      setPomoSecondsLeft(minutes * 60);
    },
    onChangeSubject: setPomoSubject,
    onToggleMode: () => {
      pomoEndAtRef.current = null;
      setPomoRunning(false);
      setPomoMode((m) => {
        const next = m === 'focus' ? 'break' : 'focus';
        setPomoSecondsLeft((next === 'focus' ? pomoPresetMin : pomoBreakMin) * 60);
        return next;
      });
    },
    onToggleSound: () => setPomoSoundEnabled((v) => !v),
    onSaveSessionNow: () => {
      const totalSec = (pomoMode === 'focus' ? pomoPresetMin : pomoBreakMin) * 60;
      const elapsedSec = totalSec - pomoSecondsLeft;
      // Sem tempo decorrido não há sessão: antes registrava 1 min fantasma.
      const mins = Math.round(elapsedSec / 60);
      if (pomoMode === 'focus' && mins >= 1) handleLogStudyMinutes(mins, pomoSubject);
      pomoEndAtRef.current = null;
      setPomoRunning(false);
      setPomoSecondsLeft(totalSec);
    },
  };

  const showPomoPill =
    pomoRunning || pomoSecondsLeft < (pomoMode === 'focus' ? pomoPresetMin : pomoBreakMin) * 60;
  const pomoMM = String(Math.floor(pomoSecondsLeft / 60)).padStart(2, '0');
  const pomoSS = String(pomoSecondsLeft % 60).padStart(2, '0');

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

  const handleGenerateWeaknessKanbanTasks = useCallback(async () => {
    const { ARTICLE_INDEX } = await import('./data/materialsIndex');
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
          const unread = ARTICLE_INDEX.filter((a) => a.subjectId === s.id && !readSet.has(a.id));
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
          ...DEFAULT_SETTINGS,
          ...(prev.settings || {}),
          ...patch,
        },
      }));
    },
    [mutateState]
  );

  const handleImportFullState = useCallback(
    (incoming: UserStudyState, mode: 'merge' | 'replace') => {
      if (mode === 'replace') {
        const normalized = normalizeStudyState(incoming);
        mutateState(() => normalized, undefined, { skipSyncMeta: true });
      } else {
        // Merge com o JSON bruto: pré-normalizar inventa padrões e um
        // backup parcial resetaria settings/metas/concurso locais.
        mutateState((prev) => mergeStudyStates(prev, incoming), undefined, {
          skipSyncMeta: true,
        });
      }
    },
    [mutateState]
  );

  const handleResetState = useCallback(() => {
    // Sem skipSyncMeta o diff carimbaria a remoção de tudo e o reset
    // apagaria o progresso dos outros aparelhos no próximo sync.
    mutateState(() => createInitialStudyState(), undefined, { skipSyncMeta: true });
  }, [mutateState]);

  const handleConnectBackend = async (params: {
    mode: SyncBackendMode;
    token: string;
    repoFullName?: string;
    apiBaseUrl?: string;
  }) => {
    const { connectCloudBackend } = await import('./services/githubSync');
    const newAuth = await connectCloudBackend(params);
    setAuth(newAuth);
    await saveCloudAuth(newAuth);
    await performSync(newAuth, stateRef.current);
  };

  const handleDisconnectBackend = () => {
    syncSequenceRef.current += 1;
    if (syncTimerRef.current) {
      window.clearTimeout(syncTimerRef.current);
      syncTimerRef.current = null;
    }
    setAuth(null);
    setSyncError(null);
    setPendingCount(0);
    void saveCloudAuth(null);
  };

  const handleImportBackup = (jsonText: string) => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<UserStudyState>;
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        throw new Error('formato inesperado');
      }
      // Idem: merge com o bruto preserva o que o backup não traz.
      mutateState((prev) => mergeStudyStates(prev, parsed as UserStudyState), undefined, {
        skipSyncMeta: true,
      });
    } catch {
      toastError('Backup inválido', 'O arquivo não é um backup válido deste app. Nada foi alterado.');
    }
  };

  const handleNavigate = (
    targetSection: MainSection,
    subjectFilter?: SubjectId,
    topicId?: string,
    opts?: NavigateOptions
  ) => {
    // Deep-link de tópico: Edital (Revisar → Checklist) já no tópico certo.
    // Sem scrollTo aqui: quem rola/foca/destaca é o EditalView ao receber
    // o navRequest (respeitando prefers-reduced-motion).
    if (opts?.editalTopic && topicId) {
      setEditalNavReq((r) => ({ subjectId: subjectFilter, topicId, nonce: r.nonce + 1 }));
      setSection('revisar');
      setReviewTab('checklist');
      setDrawerOpen(false);
      return;
    }
    // Deep-link de simulado: aba Simulados já no modo recomendado
    // (card destacado/focado no SimuladosView, sem iniciar sozinho).
    if (opts?.simuladoQuestions) {
      setSimuladoNavReq((r) => ({ questions: opts.simuladoQuestions, nonce: r.nonce + 1 }));
      setSection('questoes');
      setQuestionsTab('simulados');
      setDrawerOpen(false);
      return;
    }
    if (subjectFilter) {
      setQuestionNavReq((r) => ({ subjectId: subjectFilter, topicId, nonce: r.nonce + 1 }));
    }
    setSection(targetSection);
    if (targetSection === 'questoes') setQuestionsTab('treino');
    if (targetSection === 'revisar' && opts?.reviewTab) setReviewTab(opts.reviewTab);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  const handleOpenStudyLibrary = (
    subjectId: SubjectId | 'redacao',
    topicId?: string,
    opts?: { autoplayVideo?: boolean }
  ) => {
    setLibraryNavReq((r) => ({
      subjectId,
      topicId,
      tab: 'apostilas',
      vadeLawId: undefined,
      autoplayVideo: opts?.autoplayVideo,
      nonce: r.nonce + 1,
    }));
    setSection('estudar');
    setStudyTab('livros');
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  };

  const handleOpenVadeMecum = (lawId?: string) => {
    setLibraryNavReq((r) => ({ subjectId: 'all', topicId: undefined, tab: 'vademecum', vadeLawId: lawId, nonce: r.nonce + 1 }));
    setSection('estudar');
    setStudyTab('livros');
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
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
  const contestTheme = getContestTheme(activeContest);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-contest', contestTheme.themeKey);
    document.title = `${activeContest.name} • Estudos Pro`;
    const lightMeta = document.querySelector('meta[name="theme-color"][media*="light"]');
    const darkMeta = document.querySelector('meta[name="theme-color"][media*="dark"]');
    if (lightMeta) lightMeta.setAttribute('content', contestTheme.lightThemeColor);
    if (darkMeta) darkMeta.setAttribute('content', contestTheme.darkThemeColor);
  }, [contestTheme.themeKey, contestTheme.lightThemeColor, contestTheme.darkThemeColor, activeContest.name]);

  // Não renderizar a UI interativa antes de carregar o estado salvo:
  // interagir nesse intervalo salvava o estado inicial por cima do
  // progresso guardado no IndexedDB.
  if (!loaded) {
    return (
      <div className="app-shell">
        <main className="page-wrap">
          <div className="card" style={{ padding: 28, textAlign: 'center', color: 'var(--muted)' }} role="status">
            Carregando seu progresso…
          </div>
        </main>
        <ToastContainer toasts={toasts} onDismiss={dismiss} />
      </div>
    );
  }

  return (
    <div
      className="app-shell"
      data-contest={contestTheme.themeKey}
      style={{ '--contest-color': activeContest.color } as React.CSSProperties}
    >
      {/* Desktop & Tablet Sidebar */}
      <aside className="sidebar" aria-label="Navegação principal">
        <div className="brand-box">
          <ContestSwitcher
            contests={contests}
            activeContestId={activeContest.id}
            onSelectContest={handleSelectContest}
            onManageContests={() => setContestDialogOpen(true)}
          />
        </div>


      <nav className="nav-list">
          {MAIN_PILLARS.map((item) => (
            <button
              key={item.id}
              type="button"
              className="nav-btn"
              aria-current={section === item.id ? 'page' : undefined}
              aria-label={item.label}
              onPointerEnter={() => prefetchSection(item.id)}
              onFocus={() => prefetchSection(item.id)}
              onClick={() => handleNavigate(item.id)}
              title={item.label}
            >
              {item.icon}
              <span className="nav-label">{item.shortLabel}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="btn btn-sm"
            onPointerEnter={() => prefetchChunk(loadSyncDialog)}
            onFocus={() => prefetchChunk(loadSyncDialog)}
            onClick={() => setSyncDialogOpen(true)}
            aria-label={
              auth
                ? `Conta sincronizada ${auth.username}${pendingCount > 0 ? `, ${pendingCount} pendência(s) de sync` : ''}`
                : 'Conectar backend na nuvem'
            }
            title={pendingCount > 0 ? `${pendingCount} pendência(s) de sincronização` : undefined}
          >
            {auth ? (
              <>
                {auth.avatarUrl ? <img src={auth.avatarUrl} alt={auth.username} className="avatar" width={24} height={24} decoding="async" /> : <Cloud size={15} />}
                <span className="nav-label" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  @{auth.username}
                  {pendingCount > 0 ? ` (${pendingCount})` : ''}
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
            onPointerEnter={() => prefetchChunk(loadSettingsDialog)}
            onFocus={() => prefetchChunk(loadSettingsDialog)}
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
            <ContestEmblem themeKey={contestTheme.themeKey} size={30} className="mobile-brand-icon" label={activeContest.name} />
            <strong className="topbar-title">
              {MAIN_PILLARS.find((n) => n.id === section)?.shortLabel}
            </strong>
          </div>

          <div className="topbar-actions">
            {showPomoPill && (
              <div
                className={`pomo-topbar-pill ${pomoRunning ? 'is-running' : ''} ${pomoMode === 'break' ? 'is-break' : ''}`}
                role="status"
                aria-label={`Pomodoro ${pomoMode === 'focus' ? 'foco' : 'pausa'} ${pomoMM}:${pomoSS}`}
              >
                <span className="pomo-dot" aria-hidden="true" />
                <Timer size={13} />
                <span className="tabular" style={{ fontWeight: 700, fontSize: '0.8rem' }}>
                  {pomoMM}:{pomoSS}
                </span>
                <button
                  type="button"
                  className="pomo-pill-btn"
                  onClick={handleTogglePomodoro}
                  aria-label={pomoRunning ? 'Pausar Pomodoro' : 'Retomar Pomodoro'}
                  title={pomoRunning ? 'Pausar Pomodoro' : 'Retomar Pomodoro'}
                >
                  {pomoRunning ? <Pause size={12} /> : <Play size={12} />}
                </button>
                <button
                  type="button"
                  className="pomo-pill-btn"
                  onClick={handleResetPomodoro}
                  aria-label="Reiniciar Pomodoro"
                  title="Reiniciar Pomodoro"
                >
                  <RotateCcw size={12} />
                </button>
              </div>
            )}

            <button
              type="button"
              className="btn btn-sm search-trigger-btn"
              onPointerEnter={() => prefetchChunk(loadCommandPalette)}
              onFocus={() => prefetchChunk(loadCommandPalette)}
              onClick={() => setPaletteOpen(true)}
              title="Busca rápida e comandos (Ctrl+K)"
              aria-label="Buscar (Ctrl+K)"
              aria-keyshortcuts="Control+k Meta+k"
            >
              <Search size={14} />
              <span className="hide-xs">Buscar</span>
              <kbd className="kbd-hint hide-xs">Ctrl K</kbd>
            </button>

            <span
              className={`pill topbar-online-pill ${isOnline ? 'online' : 'offline'}`}
              role="status"
              aria-label={isOnline ? 'Online' : 'Offline'}
              title={isOnline ? 'Conectado' : 'Modo Offline Ativo'}
            >
              {isOnline ? <Cloud size={13} /> : <CloudOff size={13} />}
              <span className="hide-xs">{isOnline ? 'Online' : 'Offline'}</span>
            </span>

            <button
              type="button"
              className="btn btn-sm topbar-sync-btn"
              onClick={() => setSyncDialogOpen(true)}
              title="Backend e sincronização multiplataforma"
              aria-label="Sincronizar dados na nuvem"
            >
              {isSyncing ? (
                <RefreshCw size={14} className="spin-icon" aria-hidden="true" />
              ) : auth?.avatarUrl ? (
                <img src={auth.avatarUrl} alt={auth.username} className="avatar" width={18} height={18} decoding="async" style={{ width: 18, height: 18 }} />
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
              className="btn btn-sm topbar-theme-btn"
              onClick={cycleTheme}
              aria-label={`Alternar tema. Atual: ${theme === 'dark' ? 'escuro' : theme === 'light' ? 'claro' : 'sistema'}`}
              title={`Tema: ${theme === 'dark' ? 'escuro' : theme === 'light' ? 'claro' : 'sistema'} (toque para trocar)`}
            >
              {theme === 'dark' ? <Moon size={15} /> : theme === 'light' ? <Sun size={15} /> : <Monitor size={15} />}
            </button>
          </div>
        </header>

        <main className="page-wrap">
          {saveFailed && (
            <div
              className="error-banner"
              role="alert"
              style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 12 }}
            >
              <span style={{ flex: '1 1 260px' }}>
                <strong>Seu progresso não está sendo salvo neste aparelho</strong> (armazenamento
                local cheio ou modo privado). Você pode continuar estudando, mas feche o app só
                depois de exportar um backup — ou libere espaço e faça uma nova ação para o
                salvamento voltar.
              </span>
              <button type="button" className="btn btn-sm" onClick={() => setSettingsDialogOpen(true)}>
                <Download size={14} /> Exportar backup
              </button>
              <button
                type="button"
                className="btn btn-sm"
                aria-label="Entendi, fechar aviso de salvamento"
                onClick={() => {
                  saveFailedDismissedAtRef.current = Date.now();
                  setSaveFailed(false);
                }}
              >
                <X size={14} /> Entendi
              </button>
            </div>
          )}
          <SectionErrorBoundary
            label={
              section === 'painel'
                ? 'o Painel'
                : section === 'estudar'
                  ? 'a área de estudos'
                  : section === 'questoes'
                    ? 'Questões & Simulados'
                    : 'Revisão & Checklist'
            }
            resetKey={`${section}|${studyTab}|${questionsTab}|${reviewTab}|${activeContest.id}`}
          >
          <Suspense fallback={<div className="card" role="status" aria-busy="true" style={{ padding: 28, textAlign: 'center', color: 'var(--muted)' }}>Carregando módulo...</div>}>
          {/* 1. PAINEL & EVOLUÇÃO */}
          {section === 'painel' && (
            <DashboardView
              state={state}
              activeContest={activeContest}
              contestConfig={contestConfig}
              pomodoro={pomodoro}
              onOpenContests={() => setContestDialogOpen(true)}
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
                <div className="tablist-row tabs-3" role="tablist" aria-label="Área de estudos" onKeyDown={handleTablistKeyDown}>
                  <button type="button" role="tab" className="tab-item" aria-selected={studyTab === 'livros'} tabIndex={studyTab === 'livros' ? 0 : -1} onClick={() => setStudyTab('livros')}>
                    Livros &amp; Textos
                  </button>
                  <button type="button" role="tab" className="tab-item" aria-selected={studyTab === 'videos'} tabIndex={studyTab === 'videos' ? 0 : -1} onClick={() => setStudyTab('videos')}>
                    Videoaulas
                  </button>
                  <button type="button" role="tab" className="tab-item" aria-selected={studyTab === 'redacao'} tabIndex={studyTab === 'redacao' ? 0 : -1} onClick={() => setStudyTab('redacao')}>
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
                  onGoToQuestions={(subj, topicId) => handleNavigate('questoes', subj, topicId)}
                  onToggleWatchedVideo={handleToggleWatchedVideo}
                />
              )}

              {studyTab === 'videos' && (
                <VideosView
                  state={state}
                  contests={contests}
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
                <div className="tablist-row" role="tablist" aria-label="Modo de questões" onKeyDown={handleTablistKeyDown}>
                  <button type="button" role="tab" className="tab-item" aria-selected={questionsTab === 'treino'} tabIndex={questionsTab === 'treino' ? 0 : -1} onClick={() => setQuestionsTab('treino')}>
                    Treino
                  </button>
                  <button type="button" role="tab" className="tab-item" aria-selected={questionsTab === 'simulados'} tabIndex={questionsTab === 'simulados' ? 0 : -1} onClick={() => setQuestionsTab('simulados')}>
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
                  onSetErrorReason={handleSetAnswerErrorReason}
                  onCreateFlashcardFromQuestion={handleCreateFlashcardFromQuestion}
                  onAddCustomQuestions={handleAddCustomQuestions}
                  onOpenStudyLibrary={handleOpenStudyLibrary}
                />
              ) : (
                <SimuladosView
                  key={activeContest.id}
                  state={state}
                  contestConfig={contestConfig}
                  navRequest={simuladoNavReq}
                  onFinishSimulado={handleFinishSimulado}
                  onCreateFlashcardFromQuestion={handleCreateFlashcardFromQuestion}
                />
              )}
            </div>
          )}

          {/* 4. REVISÃO & CHECKLIST */}
          {section === 'revisar' && (
            <div className="view-stack">
              <div className="card compact-subnav">
                <div className="tablist-row" role="tablist" aria-label="Ferramentas de revisão" onKeyDown={handleTablistKeyDown}>
                  <button type="button" role="tab" className="tab-item" aria-selected={reviewTab === 'checklist'} tabIndex={reviewTab === 'checklist' ? 0 : -1} onClick={() => setReviewTab('checklist')}>
                    Checklist
                  </button>
                  <button type="button" role="tab" className="tab-item" aria-selected={reviewTab === 'flashcards'} tabIndex={reviewTab === 'flashcards' ? 0 : -1} onClick={() => setReviewTab('flashcards')}>
                    Flashcards &amp; Agenda
                  </button>
                </div>
              </div>

              {reviewTab === 'checklist' ? (
                <EditalView
                  state={state}
                  contestConfig={contestConfig}
                  navRequest={editalNavReq}
                  onUpdateTopic={handleUpdateTopic}
                  onMarkTopicReviewedToday={handleMarkTopicReviewedToday}
                  onGoToQuestions={(subj, topicId) => handleNavigate('questoes', subj, topicId)}
                  onOpenStudyLibrary={(subj, topicId, opts) => handleOpenStudyLibrary(subj, topicId, opts)}
                  onOpenVadeMecum={handleOpenVadeMecum}
                />
              ) : (
                <ReviewView
                  state={state}
                  contestConfig={contestConfig}
                  onRateFlashcard={handleRateFlashcard}
                  onApplyReviewResult={handleApplyReviewResult}
                  onAddFlashcard={handleAddFlashcard}
                  onMarkTopicReviewedToday={handleMarkTopicReviewedToday}
                  onGoToQuestions={(subj, topicId) => handleNavigate('questoes', subj, topicId)}
                  onOpenStudyLibrary={(subj, topicId) => handleOpenStudyLibrary(subj, topicId)}
                />
              )}
            </div>
          )}
          </Suspense>
          </SectionErrorBoundary>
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
            onPointerDown={() => prefetchSection(item.id)}
            onClick={() => handleNavigate(item.id)}
          >
            {item.icon}
            <span>{item.shortLabel}</span>
          </button>
        ))}
        <button
          type="button"
          className="mobile-nav-btn"
          aria-haspopup="dialog"
          aria-expanded={drawerOpen}
          aria-label="Mais opções"
          onClick={() => setDrawerOpen(true)}
        >
          <Menu size={20} />
          <span>Mais</span>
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
            <ContestEmblem themeKey={contestTheme.themeKey} size={32} label={activeContest.name} />
            <h1 id="drawer-title">{activeContest.name.split('—')[0].trim()} Estudos</h1>
          </div>
          <button type="button" className="btn btn-sm" onClick={() => setDrawerOpen(false)} aria-label="Fechar menu">
            <X size={16} />
          </button>
        </div>

        <div className="dialog-body" style={{ padding: 14, paddingLeft: 'max(14px, env(safe-area-inset-left, 0px))', gap: 6 }}>
          {/* Seletor rápido de concurso (mobile drawer) */}
          <ContestSwitcher
            contests={contests}
            activeContestId={activeContest.id}
            onSelectContest={handleSelectContest}
            onManageContests={() => { setDrawerOpen(false); setContestDialogOpen(true); }}
            compact
          />

          <button type="button" className="nav-btn" onPointerEnter={() => prefetchChunk(loadStudyLibraryView)} aria-current={section === 'estudar' && studyTab === 'livros' ? 'page' : undefined} onClick={() => { setStudyTab('livros'); handleNavigate('estudar'); }}>
            <BookOpen size={18} /> Livros &amp; Apostilas (Sem Áudio)
          </button>
          <button type="button" className="nav-btn" onPointerEnter={() => prefetchChunk(loadVideosView)} aria-current={section === 'estudar' && studyTab === 'videos' ? 'page' : undefined} onClick={() => { setStudyTab('videos'); handleNavigate('estudar'); }}>
            <BookOpen size={18} /> Videoaulas YouTube
          </button>
          <button type="button" className="nav-btn" onPointerEnter={() => prefetchChunk(loadEssayView)} aria-current={section === 'estudar' && studyTab === 'redacao' ? 'page' : undefined} onClick={() => { setStudyTab('redacao'); handleNavigate('estudar'); }}>
            <BookOpen size={18} /> Oficina de Redação ({contestConfig.banca})
          </button>
          <button type="button" className="nav-btn" onPointerEnter={() => prefetchChunk(loadQuestionsView)} aria-current={section === 'questoes' && questionsTab === 'treino' ? 'page' : undefined} onClick={() => { setQuestionsTab('treino'); handleNavigate('questoes'); }}>
            <HelpCircle size={18} /> Questões &amp; Simulados
          </button>
          <button type="button" className="nav-btn" onPointerEnter={() => prefetchChunk(loadSimuladosView)} aria-current={section === 'questoes' && questionsTab === 'simulados' ? 'page' : undefined} onClick={() => { handleNavigate('questoes'); setQuestionsTab('simulados'); }}>
            <HelpCircle size={18} /> Simulados Oficiais
          </button>
          <button type="button" className="nav-btn" onPointerEnter={() => prefetchChunk(loadEditalView)} aria-current={section === 'revisar' && reviewTab === 'checklist' ? 'page' : undefined} onClick={() => { setReviewTab('checklist'); handleNavigate('revisar'); }}>
            <Brain size={18} /> Checklist Já Vistos
          </button>
          <button type="button" className="nav-btn" onPointerEnter={() => prefetchChunk(loadReviewView)} aria-current={section === 'revisar' && reviewTab === 'flashcards' ? 'page' : undefined} onClick={() => { setReviewTab('flashcards'); handleNavigate('revisar'); }}>
            <Brain size={18} /> Flashcards &amp; Agenda
          </button>

          <button type="button" className="nav-btn" onClick={() => {
            setDrawerOpen(false);
            setCharacterizationOpen(true);
          }}>
            <Edit3 size={18} /> Classificar Questões
          </button>

          <hr style={{ border: 0, borderTop: '1px solid var(--border)', width: '100%', margin: '8px 0' }} />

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

          {installPrompt && (
            <button type="button" className="btn" style={{ width: '100%' }} onClick={handleInstallPWA}>
              <Download size={16} /> Instalar App Offline
            </button>
          )}
        </div>
      </dialog>

      {/* Multi-Concursos Dialog */}
      <SectionErrorBoundary
        label="esta janela"
        resetKey={`${contestDialogOpen}|${syncDialogOpen}|${settingsDialogOpen}|${paletteOpen}|${characterizationOpen}`}
      >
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

        {/* Global Command Palette (Ctrl+K) */}
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          contests={contests}
          activeContestId={activeContest.id}
          contestConfig={contestConfig}
          pomoRunning={pomoRunning}
          onNavigate={handleNavigate}
          onOpenSimulados={() =>
            handleNavigate('questoes', undefined, undefined, {
              simuladoQuestions: contestConfig.totalQuestions,
            })
          }
          onOpenFlashcards={() => {
            setReviewTab('flashcards');
            setSection('revisar');
            window.scrollTo({ top: 0, behavior: scrollBehavior() });
          }}
          onOpenStudyLibrary={handleOpenStudyLibrary}
          onOpenVadeMecum={handleOpenVadeMecum}
          onSelectContest={handleSelectContest}
          onTogglePomodoro={handleTogglePomodoro}
          onCycleTheme={cycleTheme}
          onOpenSync={() => setSyncDialogOpen(true)}
          onOpenSettings={() => setSettingsDialogOpen(true)}
        />

        {/* Question Characterization Review */}
        <dialog
          ref={characterizationRef}
          aria-labelledby="characterization-dialog-title"
          onClose={() => setCharacterizationOpen(false)}
          onCancel={(e) => {
            e.preventDefault();
            setCharacterizationOpen(false);
          }}
          className="nav-drawer"
          style={{ maxWidth: 'min(700px, 92vw)' }}
        >
          <div className="dialog-head">
            <h1 id="characterization-dialog-title">Classificar Questões Não Caracterizadas</h1>
            <button type="button" className="btn btn-sm" onClick={() => setCharacterizationOpen(false)} aria-label="Fechar">
              <X size={16} />
            </button>
          </div>
          <div className="dialog-body" style={{ padding: 0, gap: 0 }}>
            <QuestionCharacterizationReview
              questions={state.customQuestions}
              validTopicIds={new Set(contestConfig.subjects.flatMap((s) => s.topics.map((t) => t.id)))}
              allSubjects={ALL_SUBJECTS}
              onSaveCharacterization={handleSaveCharacterization}
            />
          </div>
        </dialog>
      </Suspense>
      </SectionErrorBoundary>

      {/* Sistema Global de Notificações (Toast) */}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />

    </div>
  );
};

export default App;
