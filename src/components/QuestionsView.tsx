import React, { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { handleTablistKeyDown } from './tablistKeyboard';
import {
  Bookmark,
  Brain,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Filter,
  Plus,
  Shuffle,
  Upload,
  X,
  XCircle,
} from 'lucide-react';
import { ContestConfig, Difficulty, ErrorReason, Question, SubjectId, UserStudyState } from '../types';
import { SUBJECT_MAP } from '../data/syllabus';
import { FormattedText, QuestionText } from './FormattedText';
import {
  getContestTargetedQuestionCount,
  getSubjectQuestionCounts,
  isQuestionDirectlyTargeted,
  queryQuestionPage,
  questionSourceLabel,
  reshuffleQuestionOptions,
} from '../data/questionEngine';
import { getShortContestLabel } from '../data/contestThemes';
import { resolveQuestionTopicIdForContest } from '../data/ibgePortuguesTopicMap';
import {
  QuestionBankErrorBanner,
  QuestionBankLoading,
  useQuestionBankState,
} from './QuestionBankGate';
import { EnemDisciplineFilter, fetchEnemPublicQuestions, fetchExternalQuestionsApi, repairExistingEnemImages } from '../services/publicExamApi';
import { parseImportedQuestions } from '../services/githubSync';
import { QuestionImagesBlock, QuestionOptionMedia } from './QuestionMedia';
import { ERROR_REASONS, LETTERS } from '../services/shared';
import { SearchInput } from './SearchInput';
import { ProgressBar } from './ProgressBar';

interface QuestionsViewProps {
  state: UserStudyState;
  contestConfig: ContestConfig;
  navRequest?: { subjectId: SubjectId | 'all'; topicId?: string; nonce: number };
  onAnswer: (question: Question, selectedIndex: number, timeSpentSec: number) => void;
  onToggleFavorite: (questionId: string) => void;
  onSaveQuestionNote?: (questionId: string, note: string) => void;
  onSetErrorReason?: (questionId: string, reason: ErrorReason) => void;
  onCreateFlashcardFromQuestion?: (question: Question) => void;
  onAddCustomQuestions: (questions: Question[]) => void;
  onOpenStudyLibrary?: (subjectId: SubjectId, topicId?: string) => void;
}

/**
 * Anotação com rascunho local: salva ao sair do campo (e ao desmontar),
 * não a cada tecla — antes cada caractere gravava o estado inteiro no
 * IndexedDB/localStorage e contava como pendência de sync.
 */
const QuestionNoteBox: React.FC<{
  questionId: string;
  initial: string;
  onSave?: (questionId: string, note: string) => void;
}> = ({ questionId, initial, onSave }) => {
  const [draft, setDraft] = useState(initial);
  const draftRef = useRef(draft);
  draftRef.current = draft;
  const savedRef = useRef(initial);
  useEffect(() => {
    return () => {
      if (draftRef.current !== savedRef.current) onSave?.(questionId, draftRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionId]);
  return (
    <textarea
      id="q-note-textarea"
      className="textarea"
      rows={2}
      aria-label="Minha anotação nesta questão"
      placeholder="Ex.: Pegadinha da banca — lembrar do prazo de 5 dias úteis nos Embargos..."
      value={draft}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={() => {
        if (draft !== savedRef.current) {
          savedRef.current = draft;
          onSave?.(questionId, draft);
        }
      }}
    />
  );
};

export const QuestionsView: React.FC<QuestionsViewProps> = ({
  state,
  contestConfig,
  navRequest,
  onAnswer,
  onToggleFavorite,
  onSaveQuestionNote,
  onSetErrorReason,
  onCreateFlashcardFromQuestion,
  onAddCustomQuestions,
  onOpenStudyLibrary,
}) => {
  // Banco do concurso via dynamic import por grupo (questionBankGroups):
  // enquanto baixa, contadores/consulta ficam vazios e a tela mostra skeleton.
  // QA3: erro de carga é estado próprio (banner + retry), não "pronto vazio"
  // culpando os filtros; o que já está no aparelho continua acessível.
  const bank = useQuestionBankState(contestConfig.id);
  const bankReady = bank.status !== 'loading';
  const bankError = bank.status === 'error';
  const [subjectId, setSubjectId] = useState<SubjectId | 'all'>(navRequest?.subjectId ?? 'all');
  const [topicId, setTopicId] = useState<string>(navRequest?.topicId ?? 'all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [source, setSource] = useState<'all' | 'curada' | 'gerada' | 'propria' | 'importada' | 'prova_real'>('all');
  const [bancaFilter, setBancaFilter] = useState<string>('all');
  // Padrão anti-repetição: só questões nunca respondidas. Errada volta
  // pela fila espaçada/Caderno de Erros; acertada, só no modo explícito.
  const [status, setStatus] = useState<'all' | 'unanswered' | 'wrong' | 'correct' | 'favorites'>('unanswered');
  const [search, setSearch] = useState('');
  // Consulta ao banco pelo valor diferido: a tecla nunca espera a varredura.
  const deferredSearch = useDeferredValue(search);
  const [showFilters, setShowFilters] = useState(false);

  // Modo Foco: 1 questão por vez!
  const [cursor, setCursor] = useState(0);
  const [draftSelection, setDraftSelection] = useState<number | null>(null);
  // Questão congelada após confirmar: com filtro de status (pendentes/erros),
  // responder tira a questão da lista e ela sumia antes de ver o gabarito.
  const [frozenQuestion, setFrozenQuestion] = useState<Question | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [manualShowExplanation, setManualShowExplanation] = useState(false);
  const [questionSec, setQuestionSec] = useState(0);
  const [sessionScore, setSessionScore] = useState<{ correct: number; wrong: number }>({ correct: 0, wrong: 0 });
  const [eliminatedOpts, setEliminatedOpts] = useState<Record<number, boolean>>({});
  const [showNoteBox, setShowNoteBox] = useState(false);
  const qNotes = state.questionNotes ?? {};

  const [onlyRealAndLaw, setOnlyRealAndLaw] = useState<boolean>(Boolean(state.settings?.onlyRealAndLawQuestions));
  const [onlyWithImages, setOnlyWithImages] = useState<boolean>(false);
  const [onlyTargetedForContest, setOnlyTargetedForContest] = useState<boolean>(true);
  // Modal de importação / criação / gerador por lei / API Pública / PDF
  const importDialogRef = useRef<HTMLDialogElement>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [importTab, setImportTab] = useState<'law' | 'api' | 'pdf' | 'create' | 'bulk'>('law');
  const [bulkText, setBulkText] = useState('');
  const [lawTitleInput, setLawTitleInput] = useState('Lei Estadual nº 6.107/1994 (MA)');
  const [lawRawText, setLawRawText] = useState('');
  const [pdfExamFile, setPdfExamFile] = useState<File | null>(null);
  const [pdfGabFile, setPdfGabFile] = useState<File | null>(null);
  const [pdfBancaName, setPdfBancaName] = useState('FGV / FCC');
  const [pdfLoading, setPdfLoading] = useState(false);
  const [enemYear, setEnemYear] = useState<number>(2023);
  const [enemDiscipline, setEnemDiscipline] = useState<EnemDisciplineFilter>('linguagens');
  const [enemLimit, setEnemLimit] = useState<number>(15);
  const [enemLoading, setEnemLoading] = useState(false);
  const [enemRepairing, setEnemRepairing] = useState(false);
  const [extApiUrl, setExtApiUrl] = useState('');
  const [extApiKey, setExtApiKey] = useState('');
  const [extApiLoading, setExtApiLoading] = useState(false);
  const [importFeedback, setImportFeedbackState] = useState<{
    text: string;
    kind: 'success' | 'error' | 'info';
  } | null>(null);
  // QA3: erro e sucesso tinham a mesma cor (marca); kind decide cor/role.
  const setImportFeedback = (
    text: string | null,
    kind: 'success' | 'error' | 'info' = 'success'
  ) => setImportFeedbackState(text ? { text, kind } : null);
  const [newSubj, setNewSubj] = useState<SubjectId>(contestConfig.subjects[0]?.id ?? 'portugues');
  const [newStmt, setNewStmt] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newOpts, setNewOpts] = useState<[string, string, string, string, string]>(['', '', '', '', '']);
  const [newCorrect, setNewCorrect] = useState(0);
  const [newExp, setNewExp] = useState('');

  useEffect(() => {
    setOnlyRealAndLaw(Boolean(state.settings?.onlyRealAndLawQuestions));
  }, [state.settings?.onlyRealAndLawQuestions]);

  useEffect(() => {
    if (!navRequest) return;
    setSubjectId(navRequest.subjectId);
    setTopicId(navRequest.topicId ?? 'all');
    setFrozenQuestion(null);
    setCursor(0);
    if (navRequest.topicId && window.matchMedia('(min-width: 769px)').matches) {
      setShowFilters(true);
    }
  }, [navRequest?.nonce, navRequest?.subjectId, navRequest?.topicId]);

  useEffect(() => {
    if (subjectId !== 'all' && !contestConfig.subjects.some((s) => s.id === subjectId)) {
      setSubjectId('all');
      setTopicId('all');
      setCursor(0);
    }
    if (!contestConfig.subjects.some((s) => s.id === newSubj)) {
      setNewSubj(contestConfig.subjects[0]?.id ?? 'portugues');
    }
  }, [contestConfig, subjectId, newSubj]);

  useEffect(() => {
    const dlg = importDialogRef.current;
    if (!dlg) return;
    if (importOpen && !dlg.open) dlg.showModal();
    else if (!importOpen && dlg.open) dlg.close();
  }, [importOpen]);

  const subjectCounts = useMemo(
    () =>
      bankReady
        ? getSubjectQuestionCounts(state.customQuestions, contestConfig.subjects, contestConfig.id)
        : ({} as Record<SubjectId, number>),
    [bankReady, bank.status, state.customQuestions, contestConfig.subjects, contestConfig.id]
  );
  const contestTargetedCount = useMemo(
    () =>
      bankReady
        ? getContestTargetedQuestionCount(state.customQuestions, contestConfig.subjects, contestConfig.id)
        : 0,
    [bankReady, bank.status, state.customQuestions, contestConfig.subjects, contestConfig.id]
  );

  const [shuffleSeed, setShuffleSeed] = useState<number>(() => Math.floor(Math.random() * 1e9) + 1);
  // Já apresentadas nesta sessão: o snapshot entra na consulta ao
  // embaralhar (não a cada questão, p/ não trocar a questão na tela) e
  // empurra as já vistas p/ depois das não vistas na nova ordem.
  const presentedRef = useRef<Set<string>>(new Set());
  const [sessionSeenIds, setSessionSeenIds] = useState<string[]>([]);
  const [wrongRetrySeeds, setWrongRetrySeeds] = useState<Record<string, number>>({});
  const lastWrongInSessionRef = useRef<string | null>(null);

  // Carrega exatamente a questão atual (pageSize = 1) priorizando questões direcionadas ao concurso ativo!
  const queryRes = useMemo(
    () =>
      !bankReady
        ? {
            items: [] as Question[],
            totalMatched: 0,
            totalInBank: 0,
            targetedCount: 0,
            stats: { pool: 0, unseen: 0, wrongDue: 0, wrongPending: 0, wrong: 0, correct: 0, favorites: 0, quarantined: 0 },
            breakdowns: {
              difficulty: { facil: 0, medio: 0, dificil: 0 },
              source: { curada: 0, gerada: 0, importada: 0, propria: 0, prova_real: 0 },
              banca: {} as Record<string, number>,
            },
            adaptive: { active: false, recentAccuracy: null },
          }
        : queryQuestionPage(
        {
          subjectId,
          topicId,
          difficulty,
          source,
          status,
          banca: bancaFilter,
          contestId: contestConfig.id,
          contestName: contestConfig.name,
          contestBanca: contestConfig.banca,
          onlyTargetedForContest,
          onlyRealAndLaw,
          onlyWithImages,
          shuffleSeed,
          sessionSeenIds,
          search: deferredSearch,
          page: cursor,
          pageSize: 1,
        },
        state.answers,
        state.favorites,
        state.customQuestions,
        contestConfig.subjects,
        { reviewProgress: state.questionReview }
      ),
    [bankReady, bank.status, subjectId, topicId, difficulty, source, status, bancaFilter, contestConfig.id, contestConfig.name, contestConfig.banca, onlyTargetedForContest, onlyRealAndLaw, onlyWithImages, shuffleSeed, sessionSeenIds, deferredSearch, cursor, state.answers, state.favorites, state.customQuestions, contestConfig.subjects, state.questionReview]
  );

  // Só ao trocar de concurso: antes, importar questões mudava a contagem
  // e resetava o cursor no meio do treino.
  useEffect(() => {
    setCursor(0);
    setFrozenQuestion(null);
    setOnlyTargetedForContest(contestTargetedCount > 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contestConfig.id, bank.status]);

  const rawQuestion = queryRes.items[0] ?? null;

  // Congela a semente de embaralhamento da questão atual ao entrar nela,
  // evitando que as alternativas mudem de lugar no momento do clique em "Confirmar Resposta"!
  const activeOptionSeed = useMemo(() => {
    if (!rawQuestion) return 0;
    const prev = state.answers[rawQuestion.id];
    if (prev?.isCorrect) return 0;
    const retryCount = wrongRetrySeeds[rawQuestion.id] ?? (prev && !prev.isCorrect ? 1 : 0);
    return retryCount > 0 ? retryCount * 7919 + shuffleSeed : 0;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rawQuestion?.id, wrongRetrySeeds[rawQuestion?.id ?? ''], shuffleSeed]);

  const liveQuestion = useMemo(() => {
    if (!rawQuestion) return null;
    if (activeOptionSeed > 0) {
      return reshuffleQuestionOptions(rawQuestion, activeOptionSeed);
    }
    return rawQuestion;
  }, [rawQuestion, activeOptionSeed]);
  const currentQuestion = frozenQuestion ?? liveQuestion;
  useEffect(() => {
    if (currentQuestion) presentedRef.current.add(currentQuestion.id);
  }, [currentQuestion?.id]);
  const canGoNext = frozenQuestion
    ? Boolean(
        liveQuestion &&
          (liveQuestion.id !== frozenQuestion.id || cursor + 1 < queryRes.totalMatched)
      )
    : cursor + 1 < queryRes.totalMatched;

  // Cursor fora do fim após a lista encolher (ex.: última pendente respondida)
  useEffect(() => {
    if (!frozenQuestion && queryRes.totalMatched > 0 && cursor >= queryRes.totalMatched) {
      setCursor(queryRes.totalMatched - 1);
    }
  }, [frozenQuestion, queryRes.totalMatched, cursor]);

  // Reset seleção e cronômetro quando muda de questão:
  // APENAS questões acertadas ficam marcadas como já feitas! Erradas ficam livres para refazer sem revelar o gabarito.
  useEffect(() => {
    if (!currentQuestion) return;
    const prev = state.answers[currentQuestion.id];
    if (prev && prev.isCorrect) {
      setDraftSelection(currentQuestion.correctIndex);
      setRevealed(true);
    } else {
      setDraftSelection(null);
      setRevealed(false);
    }
    setEliminatedOpts({});
    setShowNoteBox(false);
    setManualShowExplanation(false);
  }, [currentQuestion?.id, activeOptionSeed]);

  // Cronômetro por questão (telemetria): relógio de parede contando só o
  // tempo com a aba visível — setInterval puro sofria throttling em
  // segundo plano e subcontava; tempo fora da aba não é tempo de questão.
  const timerBaseRef = useRef(0);
  const timerStartRef = useRef<number | null>(null);
  useEffect(() => {
    timerBaseRef.current = 0;
    timerStartRef.current = null;
    setQuestionSec(0);
  }, [currentQuestion?.id]);
  useEffect(() => {
    if (!currentQuestion || revealed) {
      if (timerStartRef.current !== null) {
        timerBaseRef.current += Math.floor((Date.now() - timerStartRef.current) / 1000);
        timerStartRef.current = null;
        setQuestionSec(timerBaseRef.current);
      }
      return;
    }
    if (document.visibilityState === 'visible' && timerStartRef.current === null) {
      timerStartRef.current = Date.now();
    }
    const tick = () => {
      if (timerStartRef.current !== null) {
        setQuestionSec(timerBaseRef.current + Math.floor((Date.now() - timerStartRef.current) / 1000));
      }
    };
    const onVisibility = () => {
      if (document.visibilityState === 'hidden' && timerStartRef.current !== null) {
        timerBaseRef.current += Math.floor((Date.now() - timerStartRef.current) / 1000);
        timerStartRef.current = null;
        setQuestionSec(timerBaseRef.current);
      } else if (document.visibilityState === 'visible' && timerStartRef.current === null) {
        timerStartRef.current = Date.now();
      }
    };
    const id = window.setInterval(tick, 500);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [currentQuestion?.id, revealed]);

  const filterBtnRef = useRef<HTMLButtonElement>(null);
  const filterPanelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!showFilters) return;
    const isMobileSheet = window.matchMedia('(max-width: 768px)').matches;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowFilters(false);
      if (e.key === 'Tab' && isMobileSheet && filterPanelRef.current) {
        const focusables = Array.from(
          filterPanelRef.current.querySelectorAll<HTMLElement>(
            'button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => !el.hasAttribute('disabled'));
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    if (isMobileSheet) {
      document.body.style.overflow = 'hidden';
      filterPanelRef.current
        ?.querySelector<HTMLElement>('.filter-sheet-head .btn')
        ?.focus({ preventScroll: true });
    }
    return () => {
      window.removeEventListener('keydown', onKey);
      if (isMobileSheet) {
        document.body.style.overflow = prevOverflow;
        filterBtnRef.current?.focus({ preventScroll: true });
      }
    };
  }, [showFilters]);

  const topicsForSubject =
    subjectId === 'all'
      ? []
      : (contestConfig.subjects.find((s) => s.id === subjectId) ?? SUBJECT_MAP[subjectId]).topics;

  const activeFilterCount =
    (subjectId !== 'all' ? 1 : 0) +
    (topicId !== 'all' ? 1 : 0) +
    (difficulty !== 'all' ? 1 : 0) +
    (source !== 'all' ? 1 : 0) +
    (bancaFilter !== 'all' ? 1 : 0) +
    (onlyRealAndLaw ? 1 : 0) +
    (onlyTargetedForContest ? 1 : 0) +
    (onlyWithImages ? 1 : 0) +
    (status !== 'unanswered' ? 1 : 0) +
    (search.trim() ? 1 : 0);

  const STATUS_LABELS: Record<typeof status, string> = {
    all: 'Todas (inclui já respondidas)',
    unanswered: 'Só não respondidas',
    wrong: 'Caderno de Erros',
    correct: 'Já acertadas (refazer)',
    favorites: 'Favoritas',
  };
  const DIFFICULTY_LABELS: Record<Difficulty, string> = {
    facil: 'Fácil',
    medio: 'Médio',
    dificil: 'Difícil',
  };
  const SOURCE_LABELS: Record<typeof source, string> = {
    all: 'Todo o acervo',
    prova_real: 'Provas reais',
    curada: 'Curadas & Vade Mecum',
    gerada: 'Motor paramétrico',
    propria: 'Minhas questões',
    importada: 'Importadas',
  };
  const activeTopic = topicsForSubject.find((t) => t.id === topicId);
  // Contador da opção de banca: soma das bancas do pool que casam com o
  // termo do filtro (mesma regra de substring sem acento da consulta).
  const bancaCount = (term: string): number => {
    const fold = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const needle = fold(term);
    return Object.entries(queryRes.breakdowns.banca)
      .filter(([banca]) => fold(banca).includes(needle))
      .reduce((sum, [, count]) => sum + count, 0);
  };
  const filterChips: { key: string; label: string; clear: () => void }[] = [
    ...(subjectId !== 'all'
      ? [{
          key: 'subject',
          label: contestConfig.subjects.find((subj) => subj.id === subjectId)?.shortName ?? subjectId,
          clear: () => { setSubjectId('all'); setTopicId('all'); setCursor(0); },
        }]
      : []),
    ...(topicId !== 'all'
      ? [{
          key: 'topic',
          label: activeTopic ? `${activeTopic.code} — ${activeTopic.title}` : topicId,
          clear: () => { setTopicId('all'); setCursor(0); },
        }]
      : []),
    ...(status !== 'unanswered'
      ? [{ key: 'status', label: STATUS_LABELS[status], clear: () => { setStatus('unanswered'); setCursor(0); } }]
      : []),
    ...(difficulty !== 'all'
      ? [{ key: 'difficulty', label: DIFFICULTY_LABELS[difficulty], clear: () => { setDifficulty('all'); setCursor(0); } }]
      : []),
    ...(source !== 'all'
      ? [{ key: 'source', label: SOURCE_LABELS[source], clear: () => { setSource('all'); setCursor(0); } }]
      : []),
    ...(bancaFilter !== 'all'
      ? [{ key: 'banca', label: `Banca: ${bancaFilter}`, clear: () => { setBancaFilter('all'); setCursor(0); } }]
      : []),
    ...(search.trim()
      ? [{ key: 'search', label: `Busca: “${search.trim()}”`, clear: () => { setSearch(''); setCursor(0); } }]
      : []),
    ...(onlyRealAndLaw
      ? [{ key: 'realLaw', label: 'Provas reais + lei seca', clear: () => { setOnlyRealAndLaw(false); setCursor(0); } }]
      : []),
    ...(onlyTargetedForContest
      ? [{
          key: 'targeted',
          label: `Só ${getShortContestLabel(contestConfig.name)}`,
          clear: () => { setOnlyTargetedForContest(false); setCursor(0); },
        }]
      : []),
    ...(onlyWithImages
      ? [{ key: 'images', label: 'Com imagem', clear: () => { setOnlyWithImages(false); setCursor(0); } }]
      : []),
  ];

  const bumpRetryIfWrongOnLeave = () => {
    const wrongId = lastWrongInSessionRef.current;
    if (wrongId) {
      setWrongRetrySeeds((prev) => ({ ...prev, [wrongId]: (prev[wrongId] ?? 1) + 1 }));
      lastWrongInSessionRef.current = null;
    }
  };

  const handleConfirmAnswer = () => {
    if (!currentQuestion || draftSelection === null || revealed) return;
    setFrozenQuestion(currentQuestion);
    const isCorrect = draftSelection === currentQuestion.correctIndex;
    if (!isCorrect) {
      lastWrongInSessionRef.current = currentQuestion.id;
    } else if (lastWrongInSessionRef.current === currentQuestion.id) {
      lastWrongInSessionRef.current = null;
    }
    setSessionScore((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      wrong: prev.wrong + (isCorrect ? 0 : 1),
    }));
    onAnswer(currentQuestion, draftSelection, Math.max(2, questionSec));
    setRevealed(true);
  };

  const goNext = () => {
    bumpRetryIfWrongOnLeave();
    if (frozenQuestion) {
      setFrozenQuestion(null);
      // Se a questão respondida saiu da lista filtrada, o cursor já aponta
      // para a próxima; avançar de novo pularia uma questão.
      if (liveQuestion && liveQuestion.id === frozenQuestion.id && cursor + 1 < queryRes.totalMatched) {
        setCursor((c) => c + 1);
      }
      return;
    }
    if (cursor + 1 < queryRes.totalMatched) setCursor((c) => c + 1);
  };

  const goPrev = () => {
    bumpRetryIfWrongOnLeave();
    setFrozenQuestion(null);
    if (cursor > 0) setCursor((c) => c - 1);
  };

  // Atalhos de teclado profissionais com ref estável (sem re-registrar a cada 1s)
  const keyHandlerRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyHandlerRef.current = (e: KeyboardEvent) => {
    if (importOpen || showFilters) return;
    // Dialog modal aberto (zoom de figura): atalho não marca atrás dele.
    if (document.querySelector('dialog[open]')) return;
    // Não roubar Ctrl/Cmd/Alt+tecla do navegador (Ctrl+F, Ctrl+A etc.)
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    // Enter/Espaço com botão focado é clique nativo, não atalho global.
    if (tag === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
    if (!currentQuestion) return;

    const key = e.key.toUpperCase();
    const letterIdx = ['A', 'B', 'C', 'D', 'E'].indexOf(key);
    const numIdx = ['1', '2', '3', '4', '5'].indexOf(key);
    const optIdx = letterIdx >= 0 ? letterIdx : numIdx;
    if (optIdx >= 0 && optIdx < currentQuestion.options.length && !revealed) {
      e.preventDefault();
      setDraftSelection(optIdx);
    } else if (e.key === 'Enter') {
      if (!revealed && draftSelection !== null) {
        e.preventDefault();
        handleConfirmAnswer();
      } else if (revealed) {
        e.preventDefault();
        goNext();
      }
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (key === 'F') {
      e.preventDefault();
      onToggleFavorite(currentQuestion.id);
    }
  };
  useEffect(() => {
    const listener = (e: KeyboardEvent) => keyHandlerRef.current(e);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);

  const handleCreateQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStmt.trim() || newOpts.some((o) => !o.trim())) {
      setImportFeedback('Preencha o enunciado e todas as 5 alternativas.', 'error');
      return;
    }
    const subj = SUBJECT_MAP[newSubj];
    const cleanImg = newImageUrl.trim();
    const q: Question = {
      id: `USR-${Date.now()}`,
      subjectId: newSubj,
      topicId: subj.topics[0].id,
      topicTitle: subj.topics[0].title,
      difficulty: 'medio',
      source: 'propria',
      banca: 'Questão Própria',
      statement: newStmt.trim(),
      options: [newOpts[0].trim(), newOpts[1].trim(), newOpts[2].trim(), newOpts[3].trim(), newOpts[4].trim()],
      ...(cleanImg ? { images: [cleanImg] } : {}),
      correctIndex: newCorrect,
      explanation: newExp.trim() || 'Questão adicionada pelo estudante.',
    };
    onAddCustomQuestions([q]);
    setNewStmt('');
    setNewImageUrl('');
    setNewOpts(['', '', '', '', '']);
    setNewExp('');
    setImportFeedback('Questão criada e salva na sua conta!');
  };

  const handleBulkImport = () => {
    try {
      const parsed = parseImportedQuestions(bulkText);
      if (parsed.length === 0) {
        setImportFeedback('Nenhuma questão válida encontrada. Verifique o formato JSON ou CSV.', 'error');
        return;
      }
      onAddCustomQuestions(parsed);
      setBulkText('');
      setImportFeedback(`${parsed.length} questão(ões) importada(s) com sucesso!`);
    } catch {
      setImportFeedback('Formato inválido. Confira o JSON ou CSV com ponto e vírgula.', 'error');
    }
  };

  const clearQuestionFilters = () => {
    setFrozenQuestion(null);
    setSubjectId('all');
    setTopicId('all');
    setDifficulty('all');
    setSource('all');
    setBancaFilter('all');
    setOnlyRealAndLaw(false);
    setOnlyTargetedForContest(contestTargetedCount > 0);
    setOnlyWithImages(false);
    setStatus('unanswered');
    setSearch('');
    setCursor(0);
  };

  if (!bankReady) return <QuestionBankLoading contestName={contestConfig.name} />;

  return (
    <div className="view-stack">
      {bankError && (
        <QuestionBankErrorBanner
          contestName={contestConfig.name}
          retrying={bank.retrying}
          onRetry={bank.retry}
        />
      )}
      {!bankError && (
        <>
          <div className="contest-question-summary">{getShortContestLabel(contestConfig.name)} · {queryRes.targetedCount} questões identificadas para este concurso</div>
          <div className="question-bank-note">Cada questão declara a origem no cartão: prova real, autoral no padrão da banca ou gerada. O treino mostra primeiro as que você nunca respondeu.</div>
        </>
      )}
      {/* Barra Compacta de Controle (sem sobrecarregar a tela) */}
      <div className="card u-stack-10">
        <div className="question-toolbar">
          <select
            className="select"
            value={subjectId}
            onChange={(e) => {
              setSubjectId(e.target.value as SubjectId | 'all');
              setTopicId('all');
              setCursor(0);
            }}
            aria-label="Selecionar disciplina"
          >
            <option value="all">Todas do Concurso ({queryRes.totalInBank.toLocaleString('pt-BR')}q)</option>
            {contestConfig.subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortName} ({(subjectCounts[s.id] ?? 0).toLocaleString('pt-BR')}q)
              </option>
            ))}
          </select>

          <div className="btn-row">
            {(sessionScore.correct + sessionScore.wrong > 0) && (
              <span className="tag tabular" title="Desempenho nesta sessão de treino">
                Sessão: <strong className="u-ink-success u-ml-4">{sessionScore.correct}✓</strong>{' '}
                <strong className="u-ink-danger u-ml-4">{sessionScore.wrong}✗</strong>{' '}
                ({Math.round((sessionScore.correct / (sessionScore.correct + sessionScore.wrong)) * 100)}%)
              </span>
            )}
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                bumpRetryIfWrongOnLeave();
                setFrozenQuestion(null);
                setSessionSeenIds([...presentedRef.current]);
                setShuffleSeed(Math.floor(Math.random() * 1e9) + 1);
                setCursor(0);
              }}
              title="Sortear nova ordem entre as não respondidas (já vistas não voltam na frente)"
            >
              <Shuffle size={14} /> Embaralhar
            </button>
            <button
              type="button"
              ref={filterBtnRef}
              className={`btn btn-sm ${showFilters || activeFilterCount > 0 ? 'btn-outline' : ''}`}
              aria-expanded={showFilters}
              aria-controls="q-filter-panel"
              onClick={() => setShowFilters((s) => !s)}
            >
              <Filter size={14} /> Filtros{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}
            </button>
            <button type="button" className="btn btn-sm" onClick={() => setImportOpen(true)}>
              <Plus size={14} /> Criar / Importar
            </button>
          </div>
        </div>

        {queryRes.stats.pool > 0 && (
          <div className="u-stack-8" role="status" aria-label="Progresso neste filtro">
            <div className="u-row-wrap-6 tabular">
              <strong>
                {queryRes.stats.unseen.toLocaleString('pt-BR')} não respondidas de{' '}
                {queryRes.stats.pool.toLocaleString('pt-BR')} neste filtro
              </strong>
              <span>
                · {queryRes.stats.correct.toLocaleString('pt-BR')} acertadas ·{' '}
                {queryRes.stats.wrongDue.toLocaleString('pt-BR')} erradas p/ revisar ·{' '}
                {queryRes.stats.wrongPending.toLocaleString('pt-BR')} aguardando a fila espaçada
                {queryRes.stats.quarantined > 0 && (
                  <>
                    {' '}· {queryRes.stats.quarantined.toLocaleString('pt-BR')} em quarentena
                    (fora da seleção até a correção)
                  </>
                )}
              </span>
            </div>
            <ProgressBar
              value={((queryRes.stats.pool - queryRes.stats.unseen) / queryRes.stats.pool) * 100}
              label="Questões já respondidas neste filtro"
              size="xs"
            />
            {queryRes.adaptive.active && (status === 'unanswered' || status === 'all') && (
              <span className="u-note-72">
                Ordem adaptativa entre as não respondidas: tópicos com menor aproveitamento
                aparecem um pouco antes e a dificuldade acompanha seus últimos acertos.
                Questão já respondida nunca volta na frente de uma não vista.
              </span>
            )}
          </div>
        )}

        {filterChips.length > 0 && (
          <div className="filter-chips" aria-label="Filtros ativos">
            {filterChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                className="filter-chip"
                onClick={chip.clear}
                aria-label={`Remover filtro ${chip.label}`}
                title={`Remover filtro ${chip.label}`}
              >
                <span className="filter-chip-label">{chip.label}</span>
                <X size={13} aria-hidden="true" />
              </button>
            ))}
            <span className="filter-chips-count tabular" role="status">
              {queryRes.totalMatched.toLocaleString('pt-BR')}{' '}
              {queryRes.totalMatched === 1 ? 'questão' : 'questões'}
            </span>
          </div>
        )}

        {/* Filtros avançados: painel inline no desktop, folha inferior
            (bottom sheet) no mobile — mesmo estado e mesmos controles. */}
        {showFilters && (
          <>
          <button
            type="button"
            className="filter-sheet-backdrop"
            aria-label="Fechar filtros"
            onClick={() => setShowFilters(false)}
          />
          <div className="filter-panel" id="q-filter-panel" role="group" aria-label="Filtros de questões" ref={filterPanelRef}>
            <div className="filter-sheet-head">
              <span className="filter-sheet-handle" aria-hidden="true" />
              <div className="filter-sheet-title-row">
                <strong>Filtros</strong>
                <span className="tabular" role="status">
                  {queryRes.totalMatched.toLocaleString('pt-BR')}{' '}
                  {queryRes.totalMatched === 1 ? 'questão' : 'questões'}
                </span>
                <button
                  type="button"
                  className="btn btn-sm question-icon-btn"
                  aria-label="Fechar filtros"
                  onClick={() => setShowFilters(false)}
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="filter-bar q-filter-bar">
              {topicsForSubject.length > 0 && (
                <select
                  className="select"
                  value={topicId}
                aria-label="Filtrar por tópico"
                  onChange={(e) => {
                    setTopicId(e.target.value);
                    setCursor(0);
                  }}
                >
                  <option value="all">Todos os tópicos</option>
                  {topicsForSubject.map((t) => (
                    <option key={t.id} value={t.id}>{t.code} — {t.title}</option>
                  ))}
                </select>
              )}

              <select
                className="select"
                value={status}
                aria-label="Filtrar por status (pendentes, caderno de erros, acertadas, favoritas)"
                onChange={(e) => {
                  setStatus(e.target.value as typeof status);
                  setCursor(0);
                }}
              >
                <option value="unanswered">Só não respondidas ({queryRes.stats.unseen.toLocaleString('pt-BR')})</option>
                <option value="all">Todas, incl. já respondidas ({queryRes.stats.pool.toLocaleString('pt-BR')})</option>
                <option value="wrong">Caderno de Erros ({queryRes.stats.wrong.toLocaleString('pt-BR')})</option>
                <option value="correct">Já acertadas — refazer ({queryRes.stats.correct.toLocaleString('pt-BR')})</option>
                <option value="favorites">Favoritas ({queryRes.stats.favorites.toLocaleString('pt-BR')} neste filtro)</option>
              </select>

              <select
                className="select"
                value={difficulty}
                aria-label="Filtrar por dificuldade"
                onChange={(e) => {
                  setDifficulty(e.target.value as Difficulty | 'all');
                  setCursor(0);
                }}
              >
                <option value="all">Dificuldade: Todas</option>
                <option value="facil">Fácil ({queryRes.breakdowns.difficulty.facil.toLocaleString('pt-BR')})</option>
                <option value="medio">Médio ({queryRes.breakdowns.difficulty.medio.toLocaleString('pt-BR')})</option>
                <option value="dificil">Difícil ({queryRes.breakdowns.difficulty.dificil.toLocaleString('pt-BR')})</option>
              </select>

              <select
                className="select"
                value={source}
                aria-label="Filtrar por origem da questão"
                onChange={(e) => {
                  setSource(e.target.value as typeof source);
                  setCursor(0);
                }}
              >
                <option value="all">Origem: Todo o acervo</option>
                <option value="prova_real">★ Prova real ({queryRes.breakdowns.source.prova_real.toLocaleString('pt-BR')})</option>
                <option value="curada">Autoral / curada — padrão da banca ({queryRes.breakdowns.source.curada.toLocaleString('pt-BR')})</option>
                <option value="gerada">Gerada (motor) ({queryRes.breakdowns.source.gerada.toLocaleString('pt-BR')})</option>
                <option value="propria">Minhas Questões ({queryRes.breakdowns.source.propria.toLocaleString('pt-BR')})</option>
                <option value="importada">Importadas ({queryRes.breakdowns.source.importada.toLocaleString('pt-BR')})</option>
              </select>

              <select
                className="select"
                value={bancaFilter}
                onChange={(e) => {
                  setBancaFilter(e.target.value);
                  setCursor(0);
                }}
                aria-label="Filtrar por banca examinadora"
              >
                <option value="all">Banca: Todas</option>
                <option value="INEP">INEP / ENEM (Oficial) ({bancaCount('INEP').toLocaleString('pt-BR')})</option>
                <option value="ITA">ITA / DCTA (Exatas) ({bancaCount('ITA').toLocaleString('pt-BR')})</option>
                <option value="OAB">OAB / FGV (Exame de Ordem) ({bancaCount('OAB').toLocaleString('pt-BR')})</option>
                <option value="FCC">FCC (Maranhão / IPREV-MA) ({bancaCount('FCC').toLocaleString('pt-BR')})</option>
                <option value="FGV">FGV (BCB / OAB) ({bancaCount('FGV').toLocaleString('pt-BR')})</option>
                <option value="Cebraspe">Cebraspe (INSS / BCB) ({bancaCount('Cebraspe').toLocaleString('pt-BR')})</option>
                <option value="Cesgranrio">Cesgranrio (IBGE / Banco do Brasil) ({bancaCount('Cesgranrio').toLocaleString('pt-BR')})</option>
                <option value="IBFC">IBFC (IBGE) ({bancaCount('IBFC').toLocaleString('pt-BR')})</option>
                <option value="EJEF">EJEF / TJ-MG (Técnico Judiciário) ({bancaCount('EJEF').toLocaleString('pt-BR')})</option>
                <option value="Consulplan">Consulplan (Provas Gerais / História) ({bancaCount('Consulplan').toLocaleString('pt-BR')})</option>
                <option value="Vade Mecum">Lei Seca • Vade Mecum ({bancaCount('Vade Mecum').toLocaleString('pt-BR')})</option>
              </select>

              <SearchInput
                value={search}
                onChange={(v) => {
                  setSearch(v);
                  setCursor(0);
                }}
                placeholder="Buscar palavra, lei ou ID..."
                ariaLabel="Buscar questões"
              />

              <label className="check-label">
                <input
                  type="checkbox"
                  checked={onlyRealAndLaw}
                  onChange={(e) => {
                    setOnlyRealAndLaw(e.target.checked);
                    setCursor(0);
                  }}
                />
                Somente Provas Reais + Lei Seca
              </label>

              <label className="check-label">
                <input
                  type="checkbox"
                  checked={onlyTargetedForContest}
                  onChange={(e) => {
                    setOnlyTargetedForContest(e.target.checked);
                    setCursor(0);
                  }}
                />
                Só deste concurso ({queryRes.targetedCount})
              </label>

              <label className="check-label">
                <input
                  type="checkbox"
                  checked={onlyWithImages}
                  onChange={(e) => {
                    setOnlyWithImages(e.target.checked);
                    setCursor(0);
                  }}
                />
                🖼️ Com Imagem / Figura
              </label>
            </div>

            {activeFilterCount > 0 && (
              <div className="filter-panel-clear">
                <button type="button" className="btn btn-sm" onClick={clearQuestionFilters}>
                  Limpar filtros
                </button>
              </div>
            )}

            <div className="filter-sheet-foot">
              {activeFilterCount > 0 && (
                <button type="button" className="btn" onClick={clearQuestionFilters}>
                  Limpar
                </button>
              )}
              <button
                type="button"
                className="btn btn-primary filter-sheet-apply"
                onClick={() => setShowFilters(false)}
              >
                Ver {queryRes.totalMatched.toLocaleString('pt-BR')}{' '}
                {queryRes.totalMatched === 1 ? 'questão' : 'questões'}
              </button>
            </div>
          </div>
          </>
        )}
      </div>

      {/* Card Único em Modo Foco (1 questão por vez — limpo e confortável em qualquer tela) */}
      {!currentQuestion ? (
        bankError ? (
          <div className="card empty-state empty-state-pad32" role="alert">
            <span>O banco de questões não foi baixado, então não há o que listar ainda.</span>
            <span>
              Isso não é efeito dos filtros: reconecte e tente de novo, ou baixe o pacote
              offline no painel quando estiver com internet.
            </span>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={bank.retry}
              disabled={bank.retrying}
              aria-busy={bank.retrying}
            >
              {bank.retrying ? 'Tentando…' : 'Tentar baixar de novo'}
            </button>
          </div>
        ) : (
          <div className="card empty-state empty-state-pad32">
            {status === 'unanswered' && queryRes.stats.pool > 0 ? (
              <>
                <span>
                  Você já respondeu todas as {queryRes.stats.pool.toLocaleString('pt-BR')}{' '}
                  questões deste filtro — nada de repetir em silêncio.
                </span>
                <span>
                  {queryRes.stats.wrongDue > 0
                    ? `${queryRes.stats.wrongDue.toLocaleString('pt-BR')} errada(s) já venceram na fila espaçada.`
                    : queryRes.stats.wrongPending > 0
                      ? `${queryRes.stats.wrongPending.toLocaleString('pt-BR')} errada(s) ainda aguardam o prazo da fila espaçada (1/3/7/15 dias).`
                      : 'Sem erradas aguardando: o próximo passo é refazer as dominadas ou ampliar o filtro.'}
                </span>
                <div className="btn-row u-wrap">
                  {queryRes.stats.wrong > 0 && (
                    <button type="button" className="btn btn-primary btn-sm" onClick={() => { setStatus('wrong'); setCursor(0); }}>
                      Revisar erradas ({queryRes.stats.wrong.toLocaleString('pt-BR')})
                    </button>
                  )}
                  {queryRes.stats.correct > 0 && (
                    <button type="button" className="btn btn-sm" onClick={() => { setStatus('correct'); setCursor(0); }}>
                      Refazer acertadas ({queryRes.stats.correct.toLocaleString('pt-BR')})
                    </button>
                  )}
                  <button type="button" className="btn btn-sm" onClick={clearQuestionFilters}>
                    Ampliar o filtro
                  </button>
                </div>
              </>
            ) : status === 'wrong' && queryRes.stats.pool > 0 && queryRes.stats.wrong === 0 ? (
              <>
                <span>Nenhuma errada neste filtro. 🎉</span>
                <span>
                  {queryRes.stats.unseen > 0
                    ? `Ainda há ${queryRes.stats.unseen.toLocaleString('pt-BR')} não respondidas aqui.`
                    : 'E todas as questões deste filtro já foram respondidas.'}
                </span>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => { setStatus('unanswered'); setCursor(0); }}>
                  Só não respondidas
                </button>
              </>
            ) : (
              <>
                <span>Nenhuma questão encontrada para esses filtros.</span>
                <span>Ajuste disciplina, tópico ou status — ou limpe tudo para voltar ao banco completo.</span>
                <button type="button" className="btn btn-primary btn-sm" onClick={clearQuestionFilters}>
                  Limpar filtros
                </button>
              </>
            )}
          </div>
        )
      ) : (
        <article className="card focus-question-card">
          <div className="header-top-row">
            <div className="u-row-wrap-6">
              <span
                className="tag"
                style={{
                  background: `color-mix(in srgb, ${SUBJECT_MAP[currentQuestion.subjectId]?.color ?? '#888'} 15%, transparent)`,
                  color: `color-mix(in srgb, ${SUBJECT_MAP[currentQuestion.subjectId]?.color ?? '#888'} 55%, var(--text))`,
                }}
              >
                {SUBJECT_MAP[currentQuestion.subjectId]?.shortName ?? currentQuestion.subjectId}
              </span>
              <span className="tag tabular">
                {cursor + 1} / {queryRes.totalMatched.toLocaleString('pt-BR')}
              </span>
              <span className="tag">{{ facil: 'FÁCIL', medio: 'MÉDIO', dificil: 'DIFÍCIL' }[currentQuestion.difficulty]}</span>
              <span className="tag" title="Origem da questão: prova real × autoral no padrão da banca × gerada">
                {questionSourceLabel(currentQuestion)}
              </span>
              {!frozenQuestion && state.answers[currentQuestion.id] && (
                <span className="tag" title="Você já respondeu esta questão antes (treino, simulado ou revisão)">
                  {state.answers[currentQuestion.id].isCorrect
                    ? 'Já acertada antes'
                    : state.questionReview?.[currentQuestion.id] &&
                        state.questionReview[currentQuestion.id].nextReviewAt > Date.now()
                      ? `Errada antes · revisão em ${new Date(state.questionReview[currentQuestion.id].nextReviewAt).toLocaleDateString('pt-BR')}`
                      : 'Errada antes · revisão vencida'}
                </span>
              )}
              {isQuestionDirectlyTargeted(currentQuestion, contestConfig.id) && (
                <span className="tag tag-targeted">
                  🎯 Direcionada • {getShortContestLabel(contestConfig.name)}
                </span>
              )}
            </div>

            <div className="btn-row">
              <span className="tag tabular" aria-label={`Tempo nesta questão: ${Math.floor(questionSec / 60)}min ${String(questionSec % 60).padStart(2, '0')}s`}>
                <Clock size={12} aria-hidden /> {Math.floor(questionSec / 60)}:{String(questionSec % 60).padStart(2, '0')}
              </span>
              <button
                type="button"
                className={`btn btn-sm ${showNoteBox || qNotes[currentQuestion.id] ? 'btn-outline' : ''}`}
                aria-expanded={showNoteBox}
                aria-label="Anotação pessoal desta questão"
                onClick={() => setShowNoteBox((s) => !s)}
                title="Anotação pessoal / macete desta questão (sincronizada na nuvem e backup)"
              >
                📝 {qNotes[currentQuestion.id] ? 'Nota' : 'Anotar'}
              </button>
              <button
                type="button"
                className="btn btn-sm question-icon-btn"
                onClick={() => onToggleFavorite(currentQuestion.id)}
                aria-pressed={state.favorites.includes(currentQuestion.id)}
                aria-label={state.favorites.includes(currentQuestion.id) ? 'Desfavoritar questão' : 'Favoritar questão'}
              >
                <Bookmark size={14} fill={state.favorites.includes(currentQuestion.id) ? 'currentColor' : 'none'} />
              </button>
            </div>
          </div>

          <div className="u-note-78-600" style={{ overflowWrap: 'anywhere' }}>
            {currentQuestion.topicTitle}{' '}
            <span className="tabular" style={{ fontWeight: 400, opacity: 0.75 }} title="Código da questão (para reporte)">
              • {currentQuestion.id}
            </span>
          </div>

          <div className="question-statement"><QuestionText text={currentQuestion.statement} /></div>

          <QuestionImagesBlock images={currentQuestion.images} label={currentQuestion.id} />

          {showNoteBox && (
            <div className="question-note-box">
              <label className="field-label u-mb-4" htmlFor="q-note-textarea">Minha Anotação / Macete nesta Questão (salvo offline e sincronizado):</label>
              <QuestionNoteBox
                key={currentQuestion.id}
                questionId={currentQuestion.id}
                initial={qNotes[currentQuestion.id] ?? ''}
                onSave={onSaveQuestionNote}
              />
            </div>
          )}

          <div className="options-stack" role="group" aria-label="Alternativas da questão">
            {currentQuestion.options.map((opt, idx) => {
              let cls = 'option-btn';
              if (revealed) {
                if (idx === currentQuestion.correctIndex) cls += ' correct';
                else if (idx === draftSelection && idx !== currentQuestion.correctIndex) cls += ' wrong';
              } else if (draftSelection === idx) {
                cls += ' selected';
              }
              const isEliminated = Boolean(eliminatedOpts[idx]) && !revealed;
              const optImg = currentQuestion.optionImages?.[idx];
              return (
                <div key={idx} className="option-row">
                  <div className="option-flex u-stack-8">
                  <button
                    type="button"
                    className={`${cls}${isEliminated ? ' is-eliminated' : ''}`}
                    aria-pressed={!revealed ? draftSelection === idx : undefined}
                    aria-disabled={revealed || undefined}
                    onClick={() => {
                      // Gabarito revelado: alternativas travadas. Antes,
                      // clicar desrevelava e permitia refazer/farmar a
                      // mesma questão já sabendo a resposta.
                      if (revealed) return;
                      if (isEliminated) {
                        setEliminatedOpts((prev) => ({ ...prev, [idx]: false }));
                      }
                      setDraftSelection(idx);
                    }}
                  >
                    <span className="option-letter">{LETTERS[idx]}</span>
                    <span className="u-flex1-minw0 u-fs-92"><FormattedText text={opt} /></span>
                  </button>
                  {optImg && (
                    <QuestionOptionMedia
                      src={optImg}
                      alt={`Figura da alternativa ${LETTERS[idx]} da questão ${currentQuestion.id}`}
                    />
                  )}
                  </div>
                  {!revealed && (
                    <button
                      type="button"
                      className={`btn btn-sm question-icon-btn ${isEliminated ? 'btn-danger' : ''} option-eliminate-btn`}
                      onClick={() => setEliminatedOpts((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                      title={isEliminated ? 'Restaurar alternativa' : 'Riscar / eliminar alternativa'}
                      aria-pressed={isEliminated}
                      aria-label={`${isEliminated ? 'Restaurar' : 'Riscar'} alternativa ${LETTERS[idx]}`}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Ação principal */}
          <div className="question-footer-actions">
            {!revealed ? (
              <button
                type="button"
                className="btn btn-primary btn-lg u-flex-200"
                disabled={draftSelection === null}
                onClick={handleConfirmAnswer}
              >
                Confirmar Resposta
              </button>
            ) : (
              <div className="verdict-row">
                {draftSelection === currentQuestion.correctIndex ? (
                  <span className="verdict-success" role="status">
                    <CheckCircle2 size={18} /> Acertou! Gabarito: {LETTERS[currentQuestion.correctIndex]}
                  </span>
                ) : (
                  <span className="verdict-danger" role="status">
                    <XCircle size={18} /> Não foi dessa vez — gabarito: {LETTERS[currentQuestion.correctIndex]}
                  </span>
                )}
                {!frozenQuestion && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm u-ml-auto"
                    aria-label="Refazer esta questão"
                    onClick={() => {
                      setDraftSelection(null);
                      setRevealed(false);
                    }}
                  >
                    Refazer
                  </button>
                )}
                <button
                  type="button"
                  className={`btn btn-primary btn-lg${frozenQuestion ? ' u-ml-auto' : ''}`}
                  autoFocus
                  disabled={!canGoNext}
                  onClick={goNext}
                >
                  Próxima Questão <ChevronRight size={16} />
                </button>
              </div>
            )}
          </div>

          {revealed && draftSelection !== currentQuestion.correctIndex && onSetErrorReason && (
            <div className="reason-chip-box">
              <span className="u-note-78-600">
                Por que errei? (opcional — aparece no seu diagnóstico):
              </span>
              <div className="btn-row u-wrap">
                {ERROR_REASONS.map((r) => {
                  const isActive = state.answers[currentQuestion.id]?.errorReason === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      className={`reason-chip ${isActive ? 'active' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => onSetErrorReason(currentQuestion.id, r.id)}
                    >
                      {r.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {revealed && ((state.settings?.autoShowExplanation ?? true) || manualShowExplanation ? (
            <div className="explanation-box">
              <strong>Resolução Comentada:</strong>
              <QuestionText text={currentQuestion.explanation} variant="explanation" />
              <div className="explanation-actions">
                {currentQuestion.lawRef ? (
                  <span className="u-note-78-600">
                    Base legal: {currentQuestion.lawRef}
                  </span>
                ) : <span />}
                <div className="btn-row u-wrap">
                  {onCreateFlashcardFromQuestion && (() => {
                    const exists = state.customFlashcards.some((f) => f.id === `FC-Q-${currentQuestion.id}`);
                    return (
                      <button
                        type="button"
                        className={`btn btn-sm ${exists ? '' : 'btn-outline'}`}
                        disabled={exists}
                        onClick={() => onCreateFlashcardFromQuestion(currentQuestion)}
                      >
                        <Brain size={14} /> {exists ? '✓ Nos Flashcards' : 'Virar Flashcard'}
                      </button>
                    );
                  })()}
                  {onOpenStudyLibrary && (
                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      onClick={() => onOpenStudyLibrary(currentQuestion.subjectId, resolveQuestionTopicIdForContest(currentQuestion, contestConfig.id))}
                    >
                      📖 Estudo Reverso: Ver Teoria do Tópico
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="u-between-8">
              <button type="button" className="btn btn-sm" onClick={() => setManualShowExplanation(true)}>
                Ver Resolução Comentada e Base Legal
              </button>
              <div className="btn-row u-wrap">
                {onCreateFlashcardFromQuestion && (() => {
                  const exists = state.customFlashcards.some((f) => f.id === `FC-Q-${currentQuestion.id}`);
                  return (
                    <button
                      type="button"
                      className={`btn btn-sm ${exists ? '' : 'btn-outline'}`}
                      disabled={exists}
                      onClick={() => onCreateFlashcardFromQuestion(currentQuestion)}
                    >
                      <Brain size={14} /> {exists ? '✓ Nos Flashcards' : 'Virar Flashcard'}
                    </button>
                  );
                })()}
                {onOpenStudyLibrary && (
                  <button
                    type="button"
                    className="btn btn-sm btn-outline"
                    onClick={() => onOpenStudyLibrary(currentQuestion.subjectId, resolveQuestionTopicIdForContest(currentQuestion, contestConfig.id))}
                  >
                    📖 Estudo Reverso
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Navegação rápida entre questões */}
          <div className="header-top-row question-nav-row">
            <button type="button" className="btn btn-sm" disabled={cursor === 0} onClick={goPrev}>
              <ChevronLeft size={15} /> Anterior
            </button>
            <div className="u-row-note80">
              <span>Ir para #</span>
              <input
                key={cursor}
                type="number"
                inputMode="numeric"
                enterKeyHint="go"
                min={1}
                max={queryRes.totalMatched}
                className="input tabular question-goto-input"
                defaultValue={cursor + 1}
                aria-label="Ir para a questão número"
                onBlur={(e) => {
                  const n = Math.max(1, Math.min(queryRes.totalMatched, Number(e.target.value) || cursor + 1));
                  setFrozenQuestion(null);
                  setCursor(n - 1);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') e.currentTarget.blur();
                }}
              />
            </div>
            <button type="button" className="btn btn-sm" disabled={!canGoNext} onClick={goNext}>
              Próxima <ChevronRight size={15} />
            </button>
          </div>
          <div className="u-note-72-center">
            Atalhos: <code>A–E</code> / <code>1–5</code> marcar • <code>Enter</code> confirmar / próxima • <code>←</code> <code>→</code> navegar • <code>F</code> favoritar
          </div>
        </article>
      )}

      {/* Modal Criar / Importar */}
      <dialog
        ref={importDialogRef}
        aria-labelledby="import-q-title"
        onClose={() => setImportOpen(false)}
        onCancel={(e) => {
          e.preventDefault();
          setImportOpen(false);
        }}
      >
        <div className="dialog-head">
          <h1 id="import-q-title">Expandir Banco de Questões</h1>
          <button type="button" className="btn btn-sm" onClick={() => setImportOpen(false)} aria-label="Fechar">
            <X size={16} />
          </button>
        </div>

        <div className="dialog-body">
          <div className="tablist-row" role="tablist" aria-label="Formas de expandir o banco de questões" onKeyDown={handleTablistKeyDown}>
            <button type="button" role="tab" className="tab-item" aria-selected={importTab === 'law'} tabIndex={importTab === 'law' ? 0 : -1} onClick={() => { setImportTab('law'); setImportFeedback(null); }}>
              Gerar da Lei (Vade Mecum)
            </button>
            <button type="button" role="tab" className="tab-item" aria-selected={importTab === 'api'} tabIndex={importTab === 'api' ? 0 : -1} onClick={() => { setImportTab('api'); setImportFeedback(null); }}>
              API Pública (ENEM Real)
            </button>
            <button type="button" role="tab" className="tab-item" aria-selected={importTab === 'pdf'} tabIndex={importTab === 'pdf' ? 0 : -1} onClick={() => { setImportTab('pdf'); setImportFeedback(null); }}>
              Extrair de PDF (Offline)
            </button>
            <button type="button" role="tab" className="tab-item" aria-selected={importTab === 'create'} tabIndex={importTab === 'create' ? 0 : -1} onClick={() => { setImportTab('create'); setImportFeedback(null); }}>
              Criar Questão
            </button>
            <button type="button" role="tab" className="tab-item" aria-selected={importTab === 'bulk'} tabIndex={importTab === 'bulk' ? 0 : -1} onClick={() => { setImportTab('bulk'); setImportFeedback(null); }}>
              Importar JSON / CSV
            </button>
          </div>

          {importTab === 'pdf' ? (
            <div className="u-grid-10">
              <div className="u-note-82">
                Envie qualquer <strong>PDF de prova</strong> (e opcionalmente o <strong>PDF do gabarito</strong>) para extrair questões diretamente no navegador, 100% offline:
              </div>
              <div className="grid-2 u-gap-10">
                <div>
                  <label className="field-label" htmlFor="import-pdf-subj">Disciplina destino</label>
                  <select id="import-pdf-subj" className="select" value={newSubj} onChange={(e) => setNewSubj(e.target.value as SubjectId)}>
                    {contestConfig.subjects.map((s) => (
                      <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="field-label" htmlFor="import-pdf-banca">Nome da Banca / Prova</label>
                  <input id="import-pdf-banca" className="input" value={pdfBancaName} onChange={(e) => setPdfBancaName(e.target.value)} placeholder="Ex.: FGV / FCC / TJ-MA" />
                </div>
              </div>
              <div className="grid-2 u-gap-10">
                <label className="card file-drop-card">
                  <strong>1. PDF da Prova *</strong>
                  <div className="muted u-mt-4" style={{ overflowWrap: 'anywhere' }}>{pdfExamFile ? pdfExamFile.name : 'Selecionar arquivo .pdf'}</div>
                  <input type="file" accept="application/pdf" className="file-input-hidden" onChange={(e) => setPdfExamFile(e.target.files?.[0] ?? null)} />
                </label>
                <label className="card file-drop-card">
                  <strong>2. PDF do Gabarito (opcional)</strong>
                  <div className="muted u-mt-4" style={{ overflowWrap: 'anywhere' }}>{pdfGabFile ? pdfGabFile.name : 'Selecionar arquivo .pdf'}</div>
                  <input type="file" accept="application/pdf" className="file-input-hidden" onChange={(e) => setPdfGabFile(e.target.files?.[0] ?? null)} />
                </label>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!pdfExamFile || pdfLoading}
                onClick={async () => {
                  if (!pdfExamFile) return;
                  setPdfLoading(true);
                  setImportFeedback(null);
                  try {
                    const examBuf = await pdfExamFile.arrayBuffer();
                    const gabBuf = pdfGabFile ? await pdfGabFile.arrayBuffer() : null;
                    const { importQuestionsFromPdfFiles } = await import('../services/pdfExamImporter');
                    const extracted = await importQuestionsFromPdfFiles({
                      examBuffer: examBuf,
                      gabaritoBuffer: gabBuf,
                      subjectId: newSubj,
                      bancaName: pdfBancaName.trim() || 'PDF Importado',
                    });
                    if (extracted.length === 0) {
                      setImportFeedback('Nenhuma questão numerada (ex.: 01) ... A) ... E)) foi detectada nesse PDF.', 'error');
                    } else {
                      onAddCustomQuestions(extracted);
                      setPdfExamFile(null);
                      setPdfGabFile(null);
                      setImportFeedback(`${extracted.length} questão(ões) extraída(s) do PDF e salva(s) offline!`);
                    }
                  } catch (err) {
                    setImportFeedback(`Erro ao processar PDF: ${err instanceof Error ? err.message : 'arquivo inválido'}`, 'error');
                  } finally {
                    setPdfLoading(false);
                  }
                }}
              >
                <Upload size={15} /> {pdfLoading ? 'Extraindo questões do PDF...' : 'Extrair e Salvar Questões do PDF'}
              </button>
            </div>
          ) : importTab === 'api' ? (
            <div className="u-grid-10">
              <div className="u-note-82">
                Conecte-se gratuitamente à API pública oficial do ENEM (<code>api.enem.dev</code>) para baixar questões reais de provas anteriores (Português, Matemática/RLM e Humanas) e salvá-las offline no seu banco:
              </div>
              <div className="grid-3 u-gap-10">
                <div>
                  <label className="field-label" htmlFor="import-enem-year">Ano da Prova</label>
                  <select id="import-enem-year" className="select" value={enemYear} onChange={(e) => setEnemYear(Number(e.target.value))}>
                    {[2023, 2022, 2021, 2020, 2019, 2018].map((y) => (
                      <option key={y} value={y}>ENEM {y}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="field-label" htmlFor="import-enem-area">Área / Disciplina</label>
                  <select
                    id="import-enem-area"
                    className="select"
                    value={enemDiscipline}
                    onChange={(e) => setEnemDiscipline(e.target.value as EnemDisciplineFilter)}
                  >
                    <option value="linguagens">Linguagens / Português</option>
                    <option value="ingles">Língua Inglesa (ENEM / Base ITA)</option>
                    <option value="ciencias-humanas">Ciências Humanas (Hist./Geo./Filo.)</option>
                    <option value="ciencias-natureza">Ciências da Natureza (Fís./Quím./Bio.)</option>
                    <option value="matematica">Matemática / RLM</option>
                    <option value="all">Todas as Áreas</option>
                  </select>
                </div>
                <div>
                  <label className="field-label" htmlFor="import-enem-limit">Quantidade</label>
                  <select id="import-enem-limit" className="select" value={enemLimit} onChange={(e) => setEnemLimit(Number(e.target.value))}>
                    <option value={10}>10 questões</option>
                    <option value={15}>15 questões</option>
                    <option value={25}>25 questões</option>
                  </select>
                </div>
              </div>
              <div className="u-flex-wrap-8">
                <button
                  type="button"
                  className="btn btn-primary u-flex-220"
                  disabled={enemLoading}
                  onClick={async () => {
                    setEnemLoading(true);
                    setImportFeedback(null);
                    try {
                      const existingIds = new Set(state.customQuestions.map((q) => q.id));
                      const offset =
                        enemDiscipline === 'ciencias-humanas'
                          ? 45
                          : enemDiscipline === 'ciencias-natureza'
                            ? 90
                            : enemDiscipline === 'matematica'
                              ? 135
                              : 0;
                      const fetched = await fetchEnemPublicQuestions({
                        year: enemYear,
                        discipline: enemDiscipline,
                        limit: enemLimit,
                        offset,
                      });
                      const fresh = fetched.filter((q) => !existingIds.has(q.id));
                      if (fresh.length === 0) {
                        setImportFeedback('Nenhuma questão nova encontrada (ou todas deste bloco já foram importadas).', 'error');
                      } else {
                        onAddCustomQuestions(fresh);
                        const imgCount = fresh.filter(
                          (q) => (q.images && q.images.length > 0) || (q.optionImages && q.optionImages.some(Boolean))
                        ).length;
                        setImportFeedback(
                          `${fresh.length} questão(ões) do ENEM ${enemYear} salva(s) offline (${imgCount} com figura/alternativa visual)!`
                        );
                      }
                    } catch (err) {
                      setImportFeedback(`Erro ao consultar API pública: ${err instanceof Error ? err.message : 'verifique sua conexão'}`, 'error');
                    } finally {
                      setEnemLoading(false);
                    }
                  }}
                >
                  <Upload size={15} /> {enemLoading ? 'Buscando da API ENEM...' : `Baixar Questões Reais (ENEM ${enemYear})`}
                </button>
                {state.customQuestions.some((q) => /^ENEM-\d{4}-Q\d+$/.test(q.id)) && (
                  <button
                    type="button"
                    className="btn btn-outline"
                    disabled={enemRepairing}
                    onClick={async () => {
                      setEnemRepairing(true);
                      setImportFeedback(null);
                      try {
                        const { updated, fixedCount } = await repairExistingEnemImages(state.customQuestions);
                        if (fixedCount > 0) {
                          onAddCustomQuestions(updated);
                          setImportFeedback(`${fixedCount} questão(ões) ENEM salva(s) receberam as figuras oficiais!`);
                        } else {
                          setImportFeedback('Todas as questões ENEM salvas verificadas já estão atualizadas ou sem figuras externas.', 'info');
                        }
                      } catch {
                        setImportFeedback('Não foi possível reparar as imagens agora. Verifique sua conexão.', 'error');
                      } finally {
                        setEnemRepairing(false);
                      }
                    }}
                  >
                    {enemRepairing ? 'Reparando...' : '🔄 Reparar Imagens ENEM'}
                  </button>
                )}
              </div>

              <hr className="u-hr" />

              <div className="u-grid-8">
                <strong className="u-fs-86">Conector Opcional: Quest API / API das Questões / JSON (Traga Sua Chave)</strong>
                <div className="u-note-78">
                  Quer conectar provas jurídicas/concursos via <strong>Quest API</strong> (teste grátis 7 dias / 3.000 créditos em{' '}
                  <a href="https://www.quest.api.br/" target="_blank" rel="noopener noreferrer">quest.api.br ↗</a>),{' '}
                  <a href="https://www.apidasquestoes.com.br/questoes" target="_blank" rel="noopener noreferrer">API das Questões ↗</a>{' '}
                  ou qualquer URL JSON? Cole o endpoint e sua chave (opcional):
                </div>
                <div className="grid-2 u-gap-8">
                  <input
                    className="input"
                    type="url" inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false}
                    aria-label="URL do endpoint JSON" placeholder="URL do endpoint JSON (ex.: https://api.exemplo/questoes?banca=FCC)"
                    value={extApiUrl}
                    onChange={(e) => setExtApiUrl(e.target.value)}
                  />
                  <input
                    type="password"
                    className="input"
                    aria-label="API Key ou token Bearer (opcional)" placeholder="API Key / Bearer Token (opcional)"
                    value={extApiKey}
                    onChange={(e) => setExtApiKey(e.target.value)}
                  />
                </div>
                <div className="grid-2 u-gap-8">
                  <select className="select" aria-label="Disciplina destino" value={newSubj} onChange={(e) => setNewSubj(e.target.value as SubjectId)}>
                    {contestConfig.subjects.map((s) => (
                      <option key={s.id} value={s.id}>Destino: {s.shortName}</option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    disabled={!extApiUrl.trim() || extApiLoading}
                    onClick={async () => {
                      setExtApiLoading(true);
                      setImportFeedback(null);
                      try {
                        const imported = await fetchExternalQuestionsApi({
                          endpointUrl: extApiUrl,
                          apiKey: extApiKey,
                          targetSubjectId: newSubj,
                          defaultBanca: contestConfig.banca,
                        });
                        if (imported.length === 0) {
                          setImportFeedback('O endpoint respondeu, mas nenhuma questão no formato padrão foi encontrada.', 'error');
                        } else {
                          onAddCustomQuestions(imported);
                          setImportFeedback(`${imported.length} questão(ões) importada(s) da API externa e salva(s) offline!`);
                        }
                      } catch (err) {
                        setImportFeedback(`Erro na API externa: ${err instanceof Error ? err.message : 'verifique URL/CORS/chave'}`, 'error');
                      } finally {
                        setExtApiLoading(false);
                      }
                    }}
                  >
                    <Upload size={14} /> {extApiLoading ? 'Importando...' : 'Importar de Endpoint / Quest API'}
                  </button>
                </div>
              </div>
            </div>
          ) : importTab === 'law' ? (
            <div className="u-grid-10">
              <div className="u-note-82">
                Cole artigos de qualquer lei ou trecho de PDF do Vade Mecum (ex.: <code>Art. 17. A posse ocorrerá...</code>) e gere questões inéditas e únicas automaticamente:
              </div>
              <div className="grid-2">
                <input
                  className="input"
                  aria-label="Nome da lei" placeholder="Nome da Lei (ex.: Lei 6.107/94 MA ou CF/88)"
                  value={lawTitleInput}
                  onChange={(e) => setLawTitleInput(e.target.value)}
                />
                <select className="select" aria-label="Disciplina destino" value={newSubj} onChange={(e) => setNewSubj(e.target.value as SubjectId)}>
                  {contestConfig.subjects.map((s) => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>
              <textarea
                className="textarea"
                rows={6}
                aria-label="Texto da lei" placeholder={'Cole aqui os artigos da lei...\nEx.: Art. 17. A posse ocorrerá no prazo de trinta dias contados da publicação do ato de provimento, prorrogável por igual período.'}
                value={lawRawText}
                onChange={(e) => setLawRawText(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-primary"
                onClick={async () => {
                  const { generateQuestionsFromLawText } = await import('../data/lawQuestionGenerator');
                  const generated = generateQuestionsFromLawText(
                    lawTitleInput.trim() || 'Lei do Vade Mecum',
                    lawRawText,
                    newSubj,
                    contestConfig.banca
                  );
                  if (generated.length === 0) {
                    setImportFeedback('Cole pelo menos um artigo ou parágrafo com 35+ caracteres.', 'error');
                    return;
                  }
                  onAddCustomQuestions(generated);
                  setLawRawText('');
                  setImportFeedback(`${generated.length} questão(ões) única(s) gerada(s) da lei e salva(s) no seu banco!`);
                }}
              >
                <Plus size={15} /> Gerar Questões Únicas desta Lei
              </button>
            </div>
          ) : importTab === 'create' ? (
            <form onSubmit={handleCreateQuestion} className="u-grid-10">
              <select className="select" aria-label="Disciplina destino" value={newSubj} onChange={(e) => setNewSubj(e.target.value as SubjectId)}>
                {contestConfig.subjects.map((s) => (
                  <option key={s.id} value={s.id}>{s.name}</option>
                ))}
              </select>
              <textarea className="textarea" rows={3} aria-label="Enunciado da questão" placeholder="Enunciado da questão..." value={newStmt} onChange={(e) => setNewStmt(e.target.value)} required />
              <div className="u-grid-6">
                <input
                  className="input"
                  type={newImageUrl.startsWith('data:') ? 'text' : 'url'} inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false}
                  aria-label="URL da imagem do enunciado (opcional)" placeholder="URL da imagem/figura do enunciado (opcional — ex.: https://...)"
                  value={newImageUrl.startsWith('data:') ? 'Imagem offline anexada ✓' : newImageUrl}
                  readOnly={newImageUrl.startsWith('data:')}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                />
                {newImageUrl.startsWith('data:') && (
                  <button
                    type="button"
                    className="btn btn-sm btn-ghost u-self-start u-ink-danger"
                    onClick={() => setNewImageUrl('')}
                  >
                    Remover imagem anexada
                  </button>
                )}
                <label className="btn btn-sm btn-outline u-self-start u-cursor">
                  🖼️ Ou enviar imagem offline (PNG/JPG/SVG/WebP até 800KB)
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/svg+xml,image/webp"
                    className="file-input-hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      if (file.size > 800 * 1024) {
                        setImportFeedback('Imagem muito grande. Use um arquivo de até 800 KB.', 'error');
                        return;
                      }
                      const reader = new FileReader();
                      reader.onload = () => {
                        if (typeof reader.result === 'string') {
                          setNewImageUrl(reader.result);
                          setImportFeedback(`Imagem "${file.name}" anexada offline!`);
                        }
                      };
                      reader.readAsDataURL(file);
                    }}
                  />
                </label>
              </div>
              {LETTERS.map((letter, idx) => (
                <input
                  key={letter}
                  className="input"
                  aria-label={`Alternativa ${letter}`} placeholder={`Alternativa ${letter}`}
                  value={newOpts[idx]}
                  onChange={(e) => {
                    const copy = [...newOpts] as [string, string, string, string, string];
                    copy[idx] = e.target.value;
                    setNewOpts(copy);
                  }}
                  required
                />
              ))}
              <select className="select" value={newCorrect} onChange={(e) => setNewCorrect(Number(e.target.value))}>
                {LETTERS.map((l, i) => (
                  <option key={l} value={i}>Gabarito: {l}</option>
                ))}
              </select>
              <textarea className="textarea" rows={2} aria-label="Explicação ou comentário" placeholder="Explicação / Comentário..." value={newExp} onChange={(e) => setNewExp(e.target.value)} />
              <button type="submit" className="btn btn-primary">Salvar na Conta</button>
            </form>
          ) : (
            <div className="u-grid-10">
              <div className="u-note-80">
                Cole JSON ou CSV (<code>subjectId;Enunciado;A;B;C;D;E;Gabarito;Explicacao</code>):
              </div>
              <textarea className="textarea" rows={6} aria-label="Questões em JSON ou CSV para importar" value={bulkText} onChange={(e) => setBulkText(e.target.value)} />
              <button type="button" className="btn btn-primary" onClick={handleBulkImport}>
                <Upload size={15} /> Importar Questões
              </button>
            </div>
          )}

          {importFeedback && (
            <div
              role={importFeedback.kind === 'error' ? 'alert' : 'status'}
              className={`import-feedback is-${importFeedback.kind}`}
            >
              {importFeedback.kind === 'error' ? (
                <XCircle size={16} aria-hidden="true" />
              ) : importFeedback.kind === 'success' ? (
                <CheckCircle2 size={16} aria-hidden="true" />
              ) : null}
              <span>{importFeedback.text}</span>
            </div>
          )}
        </div>
      </dialog>
    </div>
  );
};
