import React, { useEffect, useMemo, useRef, useState } from 'react';
import { handleTablistKeyDown } from './tablistKeyboard';
import {
  AlertTriangle,
  Award,
  Bookmark,
  Brain,
  CheckCircle2,
  Clock,
  ExternalLink,
  Flag,
  Play,
  RotateCcw,
  Trash2,
  XCircle,
} from 'lucide-react';
import { ContestConfig, Question, SimuladoRecord, SubjectId, UserStudyState } from '../types';
import { SUBJECT_MAP } from '../data/syllabus';
import {
  exclusiveExamWasSeen,
  buildSimuladoQuestions,
  getExclusiveSimuladosForContest,
  getPastExamPapers,
  getQuestionById,
  getRealExamQuestions,
  isQuestionCompatibleWithContest,
  isQuestionDirectlyTargeted,
  isQuestionQuarantined,
  pickExclusiveExam,
  reshuffleQuestionOptions,
  resolveQuestionTopicIdForContest,
} from '../data/questionEngine';
import { BUILTIN_CONTEST_CONFIGS } from '../data/contestEngine';
import {
  analyzeSimulado,
  buildQuestionDetails,
  evaluateCutoff,
  type SimuladoRecordWithDetail,
} from '../services/simuladoAnalysis';
import { SimuladoAnalysis } from './SimuladoAnalysis';
import { effectivePassedCutoffForRecord } from '../services/storage';
import { QuestionBankLoading, useQuestionBank } from './QuestionBankGate';
import { QuestionImagesBlock, QuestionOptionMedia } from './QuestionMedia';
import { FormattedText, QuestionText } from './FormattedText';
import { LETTERS } from '../services/shared';

interface SimuladosViewProps {
  state: UserStudyState;
  contestConfig: ContestConfig;
  /**
   * Deep-link do simulado recomendado: nº de questões sugerido; a tela
   * abre já no modo certo (total=completo, metade=meio, 20=rápido) com
   * o card destacado e o botão de iniciar focado — sem iniciar sozinho
   * (rascunho em andamento nunca é descartado por navegação).
   */
  navRequest?: { questions?: number; nonce: number };
  onFinishSimulado: (
    record: SimuladoRecord,
    // timeSpentSec: tempo medido por questão (coordenador pode gravar no
    // AnswerRecord em vez da média duração÷respostas de hoje).
    answers: { question: Question; selectedIndex: number; timeSpentSec?: number }[]
  ) => void;
  onCreateFlashcardFromQuestion?: (question: Question) => void;
}

interface SavedSimuladoDraft {
  contestId: string;
  simMode: SimuladoRecord['mode'];
  simTitle: string;
  questionIds: string[];
  selections: Record<string, number>;
  markedForReview: Record<string, boolean>;
  optionSeeds?: Record<string, number>;
  /** Tempo de exposição acumulado por questão (segundos) e exibições. */
  questionTimesSec?: Record<string, number>;
  questionVisits?: Record<string, number>;
  elapsedSec: number;
  currentIdx: number;
  savedAt: number;
}

const DRAFT_KEY = 'concursos_active_simulado_v1';

function draftKey(contestId: string): string {
  return `${DRAFT_KEY}:${contestId}`;
}

function loadDraft(contestId: string): SavedSimuladoDraft | null {
  try {
    const raw = localStorage.getItem(draftKey(contestId)) ?? localStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedSimuladoDraft;
    if (!parsed || parsed.contestId !== contestId || !Array.isArray(parsed.questionIds) || parsed.questionIds.length === 0) return null;
    const questionIds = Array.from(
      new Set(parsed.questionIds.filter((id): id is string => typeof id === 'string' && id.length > 0))
    );
    if (questionIds.length === 0) return null;
    const cleanSelections: Record<string, number> = {};
    for (const [id, sel] of Object.entries(parsed.selections ?? {})) {
      if (Number.isInteger(sel) && sel >= 0 && sel <= 4) cleanSelections[id] = sel;
    }
    const cleanTimes = (raw: unknown): Record<string, number> => {
      const out: Record<string, number> = {};
      if (raw && typeof raw === 'object') {
        for (const [id, value] of Object.entries(raw as Record<string, unknown>)) {
          if (typeof value === 'number' && Number.isFinite(value) && value > 0) out[id] = value;
        }
      }
      return out;
    };
    return {
      ...parsed,
      questionIds,
      selections: cleanSelections,
      questionTimesSec: cleanTimes(parsed.questionTimesSec),
      questionVisits: cleanTimes(parsed.questionVisits),
      markedForReview: parsed.markedForReview ?? {},
      elapsedSec:
        typeof parsed.elapsedSec === 'number' && Number.isFinite(parsed.elapsedSec)
          ? Math.max(0, Math.floor(parsed.elapsedSec))
          : 0,
      currentIdx:
        typeof parsed.currentIdx === 'number' && Number.isFinite(parsed.currentIdx)
          ? Math.max(0, Math.floor(parsed.currentIdx))
          : 0,
      savedAt: typeof parsed.savedAt === 'number' && Number.isFinite(parsed.savedAt) ? parsed.savedAt : Date.now(),
      simTitle: typeof parsed.simTitle === 'string' ? parsed.simTitle : 'Simulado em andamento',
    };
  } catch {
    return null;
  }
}

function saveDraft(draft: SavedSimuladoDraft | null, contestId: string) {
  try {
    if (draft) {
      localStorage.setItem(draftKey(contestId), JSON.stringify(draft));
      return;
    }
    localStorage.removeItem(draftKey(contestId));
    const legacy = localStorage.getItem(DRAFT_KEY);
    if (legacy) {
      try {
        if ((JSON.parse(legacy) as SavedSimuladoDraft).contestId === contestId) localStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore malformed legacy data.
      }
    }
  } catch {
    // ignore quota errors
  }
}


// Nonce já consumido (módulo, não ref): voltar manualmente à aba
// não re-rola/re-foca o destino de um deep-link antigo.
let lastHandledSimNavNonce = 0;

export const SimuladosView: React.FC<SimuladosViewProps> = ({
  state,
  contestConfig,
  navRequest,
  onFinishSimulado,
  onCreateFlashcardFromQuestion,
}) => {
  // Banco do concurso via dynamic import por grupo (questionBankGroups).
  const bankReady = useQuestionBank(contestConfig.id);
  const [activeQuestions, setActiveQuestions] = useState<Question[] | null>(null);
  const [simMode, setSimMode] = useState<SimuladoRecord['mode']>('completo_80');
  const [simTitle, setSimTitle] = useState('');
  const [focusSubject, setFocusSubject] = useState<SubjectId>(contestConfig.subjects[0]?.id ?? 'direito');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selections, setSelections] = useState<Record<string, number>>({});
  const [markedForReview, setMarkedForReview] = useState<Record<string, boolean>>({});
  const [activeOptionSeeds, setActiveOptionSeeds] = useState<Record<string, number>>({});
  const [elapsedSec, setElapsedSec] = useState(0);
  const [finishedResult, setFinishedResult] = useState<SimuladoRecordWithDetail | null>(null);
  const [historyAnalysisId, setHistoryAnalysisId] = useState<string | null>(null);
  const [pendingDraft, setPendingDraft] = useState<SavedSimuladoDraft | null>(() => loadDraft(contestConfig.id));
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);
  const [answerSheetOpen, setAnswerSheetOpen] = useState(
    () => typeof window === 'undefined' || window.innerWidth > 768
  );
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'blank' | 'marked' | 'correct'>('all');
  const [reviewSubjectFilter, setReviewSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [outrosModosOpen, setOutrosModosOpen] = useState(false);
  const [highlightSimMode, setHighlightSimMode] = useState<SimuladoRecord['mode'] | null>(null);
  const simSelectionRef = useRef<HTMLDivElement>(null);

  // Deep-link: mapeia o nº recomendado p/ o modo, expande "Outros modos"
  // quando preciso e foca o botão de iniciar daquele card (destaque
  // temporário; reduced-motion = salto direto). Só na tela de seleção:
  // simulado em andamento/resultado não é sequestrado pela navegação.
  useEffect(() => {
    const questions = navRequest?.questions;
    if (!questions || !navRequest || navRequest.nonce === lastHandledSimNavNonce) return;
    if (activeQuestions || finishedResult || historyAnalysisId) return;
    if (!bankReady) return;
    lastHandledSimNavNonce = navRequest.nonce;
    const mode: SimuladoRecord['mode'] =
      questions >= contestConfig.totalQuestions
        ? 'completo_80'
        : questions >= Math.round(contestConfig.totalQuestions / 2)
          ? 'meio_40'
          : 'rapido_20';
    if (mode !== 'completo_80') setOutrosModosOpen(true);
    setHighlightSimMode(mode);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const raf = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const btn = simSelectionRef.current?.querySelector<HTMLButtonElement>(
          `[data-refino-sim-start="${mode}"]`
        );
        if (!btn) return;
        btn.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
        btn.focus({ preventScroll: true });
      });
    });
    const timer = window.setTimeout(() => setHighlightSimMode(null), 2800);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [navRequest, activeQuestions, finishedResult, historyAnalysisId, bankReady, contestConfig.totalQuestions]);
  const draftRef = useRef<SavedSimuladoDraft | null>(pendingDraft);
  const lastDraftContentRef = useRef('');
  draftRef.current = pendingDraft;

  useEffect(() => {
    if (!contestConfig.subjects.some((s) => s.id === focusSubject)) {
      setFocusSubject(contestConfig.subjects[0]?.id ?? 'direito');
    }
  }, [contestConfig, focusSubject]);

  useEffect(() => {
    setPendingDraft(loadDraft(contestConfig.id));
  }, [contestConfig.id]);

  // Cronômetro de parede: setInterval +1 sofria throttling com a aba em
  // segundo plano e o simulado ganhava tempo que não existe na prova.
  const startedAtRef = useRef<number | null>(null);
  useEffect(() => {
    if (!activeQuestions || finishedResult) return;
    if (startedAtRef.current === null) {
      startedAtRef.current = Date.now() - elapsedSec * 1000;
    }
    const tick = () => {
      if (startedAtRef.current !== null) {
        setElapsedSec(Math.max(0, Math.floor((Date.now() - startedAtRef.current) / 1000)));
      }
    };
    tick();
    const id = window.setInterval(tick, 500);
    document.addEventListener('visibilitychange', tick);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', tick);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuestions, finishedResult]);


  // Tempo por questão: exposição acumulada enquanto a questão está na tela.
  // Não mexe no cronômetro oficial nem no foco: só carimba ao exibir e
  // acumula ao trocar de questão/finalizar; aba oculta pausa a contagem.
  const [questionTimes, setQuestionTimes] = useState<Record<string, number>>({});
  const [questionVisits, setQuestionVisits] = useState<Record<string, number>>({});
  const questionTimesRef = useRef<Record<string, number>>({});
  const questionVisitsRef = useRef<Record<string, number>>({});
  const shownQuestionRef = useRef<{ id: string; since: number } | null>(null);
  const runStateRef = useRef({ activeQuestions, currentIdx, finishedResult });
  runStateRef.current = { activeQuestions, currentIdx, finishedResult };

  const applyQuestionTimes = (next: Record<string, number>) => {
    questionTimesRef.current = next;
    setQuestionTimes(next);
  };
  const applyQuestionVisits = (next: Record<string, number>) => {
    questionVisitsRef.current = next;
    setQuestionVisits(next);
  };
  /** Fecha o segmento da questão exibida e devolve o mapa atualizado. */
  const flushQuestionTime = (): Record<string, number> => {
    const shown = shownQuestionRef.current;
    if (!shown) return questionTimesRef.current;
    shownQuestionRef.current = null;
    const sec = (Date.now() - shown.since) / 1000;
    if (sec < 0.5) return questionTimesRef.current;
    const next = {
      ...questionTimesRef.current,
      [shown.id]: (questionTimesRef.current[shown.id] ?? 0) + sec,
    };
    applyQuestionTimes(next);
    return next;
  };

  useEffect(() => {
    if (!activeQuestions || finishedResult) {
      flushQuestionTime();
      return;
    }
    const question = activeQuestions[Math.min(currentIdx, activeQuestions.length - 1)];
    if (!question) return;
    if (shownQuestionRef.current?.id !== question.id) {
      flushQuestionTime();
      shownQuestionRef.current = { id: question.id, since: Date.now() };
      applyQuestionVisits({
        ...questionVisitsRef.current,
        [question.id]: (questionVisitsRef.current[question.id] ?? 0) + 1,
      });
    }
    // flush/apply são estáveis o bastante (refs + setState); deps reais abaixo.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeQuestions, currentIdx, finishedResult]);

  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        flushQuestionTime();
        return;
      }
      const run = runStateRef.current;
      if (run.activeQuestions && !run.finishedResult && !shownQuestionRef.current) {
        const question = run.activeQuestions[Math.min(run.currentIdx, run.activeQuestions.length - 1)];
        if (question) shownQuestionRef.current = { id: question.id, since: Date.now() };
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Save meaningful changes immediately and the timer at most every five seconds.
  useEffect(() => {
    if (!activeQuestions || finishedResult) return;
    const activeIds = new Set(activeQuestions.map((q) => q.id));
    const content = JSON.stringify([
      contestConfig.id,
      simMode,
      simTitle,
      activeQuestions.map((q) => q.id),
      selections,
      markedForReview,
      activeOptionSeeds,
      currentIdx,
      questionTimes,
      questionVisits,
    ]);
    const timerDue = elapsedSec === 0 || elapsedSec % 5 === 0;
    if (content === lastDraftContentRef.current && !timerDue) return;
    lastDraftContentRef.current = content;
    const draft: SavedSimuladoDraft = {
      contestId: contestConfig.id,
      simMode,
      simTitle,
      questionIds: activeQuestions.map((q) => q.id),
      selections: Object.fromEntries(Object.entries(selections).filter(([id]) => activeIds.has(id))),
      markedForReview: Object.fromEntries(Object.entries(markedForReview).filter(([id]) => activeIds.has(id))),
      optionSeeds: Object.fromEntries(Object.entries(activeOptionSeeds).filter(([id]) => activeIds.has(id))),
      questionTimesSec: Object.fromEntries(Object.entries(questionTimes).filter(([id]) => activeIds.has(id))),
      questionVisits: Object.fromEntries(Object.entries(questionVisits).filter(([id]) => activeIds.has(id))),
      elapsedSec,
      currentIdx,
      savedAt: Date.now(),
    };
    draftRef.current = draft;
    saveDraft(draft, contestConfig.id);
    setPendingDraft(draft);
  }, [activeQuestions, finishedResult, contestConfig.id, simMode, simTitle, selections, markedForReview, activeOptionSeeds, elapsedSec, currentIdx, questionTimes, questionVisits]);

  useEffect(() => {
    const flushDraft = () => {
      const draft = draftRef.current;
      if (draft) saveDraft(draft, draft.contestId);
    };
    window.addEventListener('pagehide', flushDraft);
    return () => {
      window.removeEventListener('pagehide', flushDraft);
      flushDraft();
    };
  }, []);

  const contestSubjMap = useMemo(
    () => Object.fromEntries(contestConfig.subjects.map((s) => [s.id, s])),
    [contestConfig.subjects]
  );
  const activeSubjectIds = useMemo(
    () => new Set<string>(contestConfig.subjects.map((s) => s.id)),
    [contestConfig.subjects]
  );
  const contestRealQuestions = useMemo(() => {
    const compatible = getRealExamQuestions().filter(
      (q) => q.source === 'prova_real' && activeSubjectIds.has(q.subjectId) && isQuestionCompatibleWithContest(q, contestConfig.id)
    );
    const direct = compatible.filter((q) => isQuestionDirectlyTargeted(q, contestConfig.id));
    const others = compatible.filter((q) => !isQuestionDirectlyTargeted(q, contestConfig.id));
    return [...direct, ...others];
  }, [bankReady, activeSubjectIds, contestConfig.id]);

  const wrongQuestionPool = Object.entries(state.answers)
    .filter(([, rec]) => !rec.isCorrect)
    .map(([qid]) => getQuestionById(qid, state.customQuestions))
    .filter((q): q is Question => Boolean(q))
    // Quarentenada não volta nem no simulado só de erros.
    .filter((q) => !isQuestionQuarantined(q.id))
    .filter((q) => activeSubjectIds.has(q.subjectId) && isQuestionCompatibleWithContest(q, contestConfig.id));

  // IBGE/BCB/IPREV têm pool de cadernos inéditos: o simulado completo usa
  // só questões fora do banco de treino, em rotação pelo histórico.
  const exclusiveExams = getExclusiveSimuladosForContest(contestConfig.id);
  const hasExclusive = exclusiveExams.length > 0;
  // state.simulados é prependido no App (mais recente primeiro); ordenar por
  // createdAt desc garante a ordem que a rotação dos cadernos inéditos espera.
  const seenSimuladoTitles = useMemo(
    () => [...state.simulados].sort((a, b) => b.createdAt - a.createdAt).map((s) => s.title),
    [state.simulados]
  );
  const exclusivePick = hasExclusive ? pickExclusiveExam(exclusiveExams, seenSimuladoTitles) : null;
  const exclusiveRemaining = hasExclusive
    ? exclusiveExams.filter(
        (exam) => !seenSimuladoTitles.some((title) => exclusiveExamWasSeen(exam, title))
      ).length
    : 0;

  const flashcardIdSet = useMemo(
    () => new Set(state.customFlashcards.map((f) => f.id)),
    [state.customFlashcards]
  );

  const getTargetDurationSec = (mode: SimuladoRecord['mode'], count: number) => {
    if (mode === 'completo_80') return contestConfig.durationMin * 60;
    if (mode === 'meio_40') return Math.round((contestConfig.durationMin / 2) * 60);
    const minPerQ = state.settings?.simuladoMinutesPerQuestion ?? 3;
    return Math.round(count * minPerQ * 60);
  };

  const finalizedRef = useRef(false);
  const resetActiveRun = (rawQuestions: Question[], mode: SimuladoRecord['mode'], title: string, optionSeeds: Record<string, number> = {}) => {
    // IDs repetidos colapsam nas seleções (chave por id) e contam 2x.
    const questions = rawQuestions.filter((q, i) => rawQuestions.findIndex((x) => x.id === q.id) === i);
    if (questions.length === 0) return;
    if (
      pendingDraft &&
      !window.confirm(
        `Há um simulado em andamento ("${pendingDraft.simTitle}"). Iniciar outro descarta esse progresso. Continuar?`
      )
    ) {
      return;
    }
    finalizedRef.current = false;
    startedAtRef.current = Date.now();
    draftRef.current = null;
    lastDraftContentRef.current = '';
    saveDraft(null, contestConfig.id);
    setPendingDraft(null);
    setSimMode(mode);
    setSimTitle(title);
    setActiveQuestions(questions);
    setActiveOptionSeeds(optionSeeds);
    setCurrentIdx(0);
    setSelections({});
    setMarkedForReview({});
    shownQuestionRef.current = null;
    applyQuestionTimes({});
    applyQuestionVisits({});
    setHistoryAnalysisId(null);
    setElapsedSec(0);
    setFinishedResult(null);
    setConfirmFinishOpen(false);
    setReviewFilter('all');
    setReviewSubjectFilter('all');
  };

  const startErrorsSimulado = () => {
    if (wrongQuestionPool.length === 0) return;
    const seed = Date.now() % 100000;
    const shuffled = [...wrongQuestionPool]
      .sort(() => Math.random() - 0.5)
      .slice(0, 30)
      .map((q, idx) => reshuffleQuestionOptions(q, seed + idx * 97));
    const optionSeeds = Object.fromEntries(shuffled.map((q, idx) => [q.id, seed + idx * 97]));
    resetActiveRun(shuffled, 'rapido_20', `Simulado Só de Erros (${shuffled.length} Questões)`, optionSeeds);
  };

  const startRealExamSimulado = () => {
    if (contestRealQuestions.length === 0) return;
    resetActiveRun(contestRealQuestions, 'rapido_20', `Caderno de Provas Reais — ${contestConfig.name} (${contestRealQuestions.length} Questões)`);
  };

  const startSimulado = (mode: SimuladoRecord['mode']) => {
    // Completo com pool inédito: caderno reservado (fora do banco de
    // treino), em rotação pelo histórico — nunca sorteia do banco.
    if (hasExclusive && mode === 'completo_80') {
      startExclusiveSimulado(pickExclusiveExam(exclusiveExams, seenSimuladoTitles).exam.id);
      return;
    }
    const qs = buildSimuladoQuestions(
      mode,
      state.customQuestions,
      mode === 'materia' ? focusSubject : undefined,
      contestConfig.subjects,
      {
        id: contestConfig.id,
        name: contestConfig.name,
        banca: contestConfig.banca,
        totalQuestions: contestConfig.totalQuestions,
        generalQuestions: contestConfig.generalQuestions,
        specificQuestions: contestConfig.specificQuestions,
      },
      undefined,
      Object.keys(state.answers)
    );
    const title =
      mode === 'completo_80'
        ? `Simulado Oficial ${contestConfig.name} (${qs.length} Questões)`
        : mode === 'meio_40'
          ? `Meio Simulado ${contestConfig.name} (${qs.length} Questões)`
          : mode === 'rapido_20'
            ? `Simulado Rápido Geral (${qs.length} Questões)`
            : `Simulado Focado — ${(contestSubjMap[focusSubject] ?? SUBJECT_MAP[focusSubject]).shortName}`;
    resetActiveRun(qs, mode, title);
  };

  const startExclusiveSimulado = (examId: string) => {
    const exam = exclusiveExams.find((item) => item.id === examId);
    if (!exam) return;
    const seed = Date.now() % 100000;
    const questions = exam.questions.map((question, index) => reshuffleQuestionOptions(question, seed + index * 131));
    const optionSeeds = Object.fromEntries(questions.map((question, index) => [question.id, seed + index * 131]));
    resetActiveRun(questions, 'completo_80', `${exam.title} (${questions.length} questões)`, optionSeeds);
  };

  const resumeDraft = () => {
    if (!pendingDraft) return;
    if (pendingDraft.contestId !== contestConfig.id) {
      setPendingDraft(loadDraft(contestConfig.id));
      return;
    }
    const rebuilt = pendingDraft.questionIds
      .map((id) => {
        const original = getQuestionById(id, state.customQuestions);
        if (!original || !isQuestionCompatibleWithContest(original, contestConfig.id)) return null;
        if (!contestConfig.subjects.some((subject) => subject.id === original.subjectId)) return null;
        const optionSeed = pendingDraft.optionSeeds?.[id];
        return optionSeed === undefined ? original : reshuffleQuestionOptions(original, optionSeed);
      })
      .filter((q): q is Question => Boolean(q));
    if (rebuilt.length === 0) {
      draftRef.current = null;
      saveDraft(null, contestConfig.id);
      setPendingDraft(null);
      return;
    }
    const rebuiltIds = new Set(rebuilt.map((q) => q.id));
    const hasLegacyShuffledDraft = !pendingDraft.optionSeeds
      && (pendingDraft.simTitle.includes('Só de Erros') || pendingDraft.simTitle.includes('Caderno Inédito'));
    const restoredSelections = hasLegacyShuffledDraft ? {} : pendingDraft.selections ?? {};
    setSimMode(pendingDraft.simMode);
    setSimTitle(pendingDraft.simTitle);
    setActiveQuestions(rebuilt);
    setActiveOptionSeeds(Object.fromEntries(
      Object.entries(pendingDraft.optionSeeds ?? {}).filter(([id]) => rebuiltIds.has(id))
    ));
    setSelections(Object.fromEntries(Object.entries(restoredSelections).filter(([id]) => rebuiltIds.has(id))));
    setMarkedForReview(Object.fromEntries(
      Object.entries(pendingDraft.markedForReview ?? {}).filter(([id]) => rebuiltIds.has(id))
    ));
    shownQuestionRef.current = null;
    applyQuestionTimes(
      Object.fromEntries(
        Object.entries(pendingDraft.questionTimesSec ?? {}).filter(([id]) => rebuiltIds.has(id))
      )
    );
    applyQuestionVisits(
      Object.fromEntries(
        Object.entries(pendingDraft.questionVisits ?? {}).filter(([id]) => rebuiltIds.has(id))
      )
    );
    finalizedRef.current = false;
    startedAtRef.current = Date.now() - (pendingDraft.elapsedSec ?? 0) * 1000;
    setElapsedSec(pendingDraft.elapsedSec ?? 0);
    setCurrentIdx(Math.min(Math.max(0, pendingDraft.currentIdx ?? 0), rebuilt.length - 1));
    setFinishedResult(null);
    setConfirmFinishOpen(false);
  };

  const discardDraft = () => {
    draftRef.current = null;
    saveDraft(null, contestConfig.id);
    setPendingDraft(null);
  };

  const finalizeNow = () => {
    if (!activeQuestions || finalizedRef.current) return;
    finalizedRef.current = true;
    let geraisCorrect = 0;
    let geraisTotal = 0;
    let espCorrect = 0;
    let espTotal = 0;
    let score = 0;
    let maxScore = 0;
    const bySubject: SimuladoRecord['bySubject'] = {};
    const answerPairs: { question: Question; selectedIndex: number; timeSpentSec?: number }[] = [];

    for (const q of activeQuestions) {
      const subj = contestSubjMap[q.subjectId] ?? SUBJECT_MAP[q.subjectId] ?? {
        id: q.subjectId, name: q.subjectId, shortName: q.subjectId, module: 'gerais' as const,
        weight: 1, examQuestions: 0, maxPoints: 0, color: '#888', topics: [],
      };
      const sel = selections[q.id];
      const ok = sel === q.correctIndex;
      maxScore += subj.weight;
      if (!bySubject[q.subjectId]) bySubject[q.subjectId] = { correct: 0, total: 0 };
      bySubject[q.subjectId]!.total += 1;

      if (subj.module === 'gerais') {
        geraisTotal += 1;
        if (ok) {
          geraisCorrect += 1;
          score += subj.weight;
        }
      } else {
        espTotal += 1;
        if (ok) {
          espCorrect += 1;
          score += subj.weight;
        }
      }
      if (ok) bySubject[q.subjectId]!.correct += 1;
      if (sel !== undefined) answerPairs.push({ question: q, selectedIndex: sel });
    }

    // Corte oficial centralizado em simuladoAnalysis (IBGE ≥18 e ≥1 por
    // disciplina; BCB 15/25; IPREV média ponderada ≥6,00; demais pelos
    // percentuais do config). Antes o IBGE, com mínimos 0/0 no config,
    // aprovava sempre.
    const cutoff = evaluateCutoff({
      contest: contestConfig,
      mode: simMode,
      totalQuestions: activeQuestions.length,
      geraisCorrect,
      geraisTotal,
      especificosCorrect: espCorrect,
      especificosTotal: espTotal,
      bySubjectCorrect: bySubject,
    });
    const questionDetails = buildQuestionDetails({
      questions: activeQuestions,
      selections,
      markedForReview,
      timeByQuestionId: flushQuestionTime(),
      visitsByQuestionId: questionVisitsRef.current,
      subjects: contestConfig.subjects,
      resolveTopicId: (q) => resolveQuestionTopicIdForContest(q, contestConfig.id),
    });

    const timeById = new Map(questionDetails.map((d) => [d.questionId, d.timeSpentSec]));
    for (const pair of answerPairs) pair.timeSpentSec = timeById.get(pair.question.id);

    const record: SimuladoRecordWithDetail = {
      id: `SIM-${Date.now()}`,
      title: simTitle,
      mode: simMode,
      createdAt: Date.now(),
      durationSec: elapsedSec,
      totalQuestions: activeQuestions.length,
      geraisCorrect,
      geraisTotal,
      especificosCorrect: espCorrect,
      especificosTotal: espTotal,
      score: Math.round(score * 100) / 100,
      maxScore: Math.round(maxScore * 100) / 100,
      // Sem corte aplicável (treino de um bloco só): grava false e a
      // exibição tri-state mostra "sem corte oficial" (true inflava conquista).
      passedCutoff: cutoff.passed ?? false,
      bySubject,
      contestId: contestConfig.id,
      questionDetails,
    };

    draftRef.current = null;
    saveDraft(null, contestConfig.id);
    setPendingDraft(null);
    setConfirmFinishOpen(false);
    setFinishedResult(record);
    onFinishSimulado(record, answerPairs);
  };

  const requestFinish = () => {
    if (!activeQuestions) return;
    const blankCount = activeQuestions.filter((item) => selections[item.id] === undefined).length;
    const markedCount = activeQuestions.filter((item) => Boolean(markedForReview[item.id])).length;
    if (blankCount > 0 || markedCount > 0) {
      setConfirmFinishOpen(true);
    } else {
      finalizeNow();
    }
  };

  const jumpToNextBlank = () => {
    if (!activeQuestions) return;
    for (let offset = 1; offset <= activeQuestions.length; offset++) {
      const idx = (currentIdx + offset) % activeQuestions.length;
      if (selections[activeQuestions[idx].id] === undefined) {
        setCurrentIdx(idx);
        setConfirmFinishOpen(false);
        return;
      }
    }
  };

  const jumpToNextMarked = () => {
    if (!activeQuestions) return;
    for (let offset = 1; offset <= activeQuestions.length; offset++) {
      const idx = (currentIdx + offset) % activeQuestions.length;
      if (markedForReview[activeQuestions[idx].id]) {
        setCurrentIdx(idx);
        setConfirmFinishOpen(false);
        return;
      }
    }
  };

  // Keyboard shortcuts during active simulado (stable ref)
  const keyStateRef = useRef<{
    active: boolean;
    q: Question | null;
    total: number;
    currentIdx: number;
    jumpToNextBlank: () => void;
    confirmFinishOpen: boolean;
  }>({
    active: false,
    q: null,
    total: 0,
    currentIdx: 0,
    jumpToNextBlank,
    confirmFinishOpen: false,
  });
  keyStateRef.current = {
    active: Boolean(activeQuestions && !finishedResult),
    q: activeQuestions ? activeQuestions[currentIdx] ?? null : null,
    total: activeQuestions?.length ?? 0,
    currentIdx,
    jumpToNextBlank,
    confirmFinishOpen,
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const st = keyStateRef.current;
      if (!st.active || !st.q) return;
      // Zoom de figura aberto ou confirmação de finalizar na tela:
      // atalho não marca/navega atrás (Escape só fecha a confirmação).
      if (document.querySelector('dialog[open]')) return;
      if (st.confirmFinishOpen) {
        if (e.key === 'Escape') setConfirmFinishOpen(false);
        return;
      }
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const key = e.key.toUpperCase();
      const letterIdx = ['A', 'B', 'C', 'D', 'E'].indexOf(key);
      const numIdx = ['1', '2', '3', '4', '5'].indexOf(key);
      const optIdx = letterIdx >= 0 ? letterIdx : numIdx;
      const qId = st.q.id;

      if (optIdx >= 0 && optIdx < st.q.options.length) {
        e.preventDefault();
        setSelections((prev) => ({ ...prev, [qId]: optIdx }));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIdx((i) => Math.min(st.total - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIdx((i) => Math.max(0, i - 1));
      } else if (key === 'M') {
        e.preventDefault();
        setMarkedForReview((prev) => ({ ...prev, [qId]: !prev[qId] }));
      } else if (key === 'U') {
        e.preventDefault();
        st.jumpToNextBlank();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const formatDuration = (sec: number) => {
    const safe = Math.max(0, Math.abs(sec));
    const h = Math.floor(safe / 3600);
    const m = Math.floor((safe % 3600) / 60);
    const s = safe % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const reviewSectionRef = useRef<HTMLDivElement | null>(null);

  // Análise de um registro (recém-finalizado ou do histórico). Comparativo
  // prefere simulados do mesmo concurso; sem nenhum, cai para os antigos
  // sem contestId com aviso na tela (usedLegacyRecords).
  const analysisFor = (record: SimuladoRecordWithDetail) => {
    const contest =
      (record.contestId ? BUILTIN_CONTEST_CONFIGS[record.contestId] : undefined) ?? contestConfig;
    const history = state.simulados as SimuladoRecordWithDetail[];
    const analysis = analyzeSimulado(record, contest, history);
    if (
      analysis.comparison &&
      analysis.comparison.previousCount === 0 &&
      history.some((item) => item.id !== record.id && !item.contestId && item.createdAt < record.createdAt)
    ) {
      return analyzeSimulado(record, contest, history, { includeLegacyInComparison: true });
    }
    return analysis;
  };

  if (!bankReady && !activeQuestions) {
    return <QuestionBankLoading contestName={contestConfig.name} />;
  }


  // Análise de simulado passado (histórico)
  if (!activeQuestions && historyAnalysisId) {
    const record = (state.simulados as SimuladoRecordWithDetail[]).find(
      (item) => item.id === historyAnalysisId
    );
    if (record) {
      const analysis = analysisFor(record);
      const missed = analysis.wrong + analysis.blank;
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card hero-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
              <div>
                <span className="tag" style={{ background: 'rgb(255 255 255 / 0.16)', color: '#fff' }}>
                  Análise do histórico • {new Date(record.createdAt).toLocaleString('pt-BR')}
                </span>
                <h1 style={{ margin: '8px 0 4px', fontSize: '1.4rem', overflowWrap: 'anywhere' }}>{record.title}</h1>
                <div className="muted-on-hero u-fs-90 tabular">
                  Tempo total: {formatDuration(record.durationSec)} • Gerais: {record.geraisCorrect}/
                  {record.geraisTotal} • Específicos: {record.especificosCorrect}/{record.especificosTotal}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="stat-value tabular" style={{ color: '#f7d16c' }}>
                  {record.score.toFixed(1).replace('.', ',')} / {record.maxScore.toFixed(1).replace('.', ',')} pts
                </div>
                {(() => {
                  const passed = effectivePassedCutoffForRecord(record, state.contests);
                  return (
                    <div style={{ fontWeight: 700, marginTop: 4, color: passed === null ? '#e5e7eb' : passed ? '#6ee7b7' : '#fca5a5' }}>
                      {passed === null
                        ? 'SEM LEITURA DE CORTE (REGISTRO ANTIGO)'
                        : passed
                          ? 'APROVADO NO CRITÉRIO DE CORTE DO EDITAL'
                          : 'ABAIXO DO MÍNIMO ELIMINATÓRIO'}
                    </div>
                  );
                })()}
              </div>
            </div>
            <div style={{ marginTop: 14 }}>
              <button type="button" className="btn hero-ghost" onClick={() => setHistoryAnalysisId(null)}>
                <RotateCcw size={15} /> Voltar aos Simulados
              </button>
            </div>
          </div>
          <SimuladoAnalysis
            analysis={analysis}
            primaryAction={
              missed > 0 &&
              wrongQuestionPool.length > 0 &&
              (!record.contestId || record.contestId === contestConfig.id)
                ? {
                    label: `Treinar questões erradas (${Math.min(30, wrongQuestionPool.length)}q)`,
                    onClick: startErrorsSimulado,
                  }
                : {
                    label: `Fazer novo simulado completo (${contestConfig.totalQuestions}q)`,
                    onClick: () => startSimulado('completo_80'),
                  }
            }
          />
        </div>
      );
    }
  }

  // Tela inicial de seleção de simulado
  if (!activeQuestions) {
    const geraisCount = contestConfig.generalQuestions ?? contestConfig.subjects
      .filter((s) => s.module === 'gerais').reduce((a, s) => a + s.examQuestions, 0);
    const espCount = contestConfig.specificQuestions ?? contestConfig.subjects
      .filter((s) => s.module === 'especificos').reduce((a, s) => a + s.examQuestions, 0);
    const halfCount = Math.round(contestConfig.totalQuestions / 2);
    const hasIndividualDistribution = contestConfig.subjects.every((s) => s.examQuestions > 0);
    const distSummary = hasIndividualDistribution
      ? contestConfig.subjects.map((s) => `${s.examQuestions} ${s.shortName}`).join(', ')
      : 'Distribuição por disciplina não informada no edital; o simulado distribui internamente dentro dos blocos Gerais e Específicos.';
    const relatedPapers = getPastExamPapers().filter((p) => p.contestIds.includes(contestConfig.id));
    const displayPapers = relatedPapers.length > 0 ? relatedPapers : getPastExamPapers().slice(0, 4);

    return (
      <div ref={simSelectionRef} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {pendingDraft && (
          <div
            className="card"
            style={{
              borderLeft: '4px solid var(--accent)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <div>
              <span className="tag" style={{ color: 'var(--accent-ink)', marginBottom: 4 }}>
                Simulado em andamento detectado
              </span>
              <div style={{ fontWeight: 800, fontSize: '0.98rem' }}>{pendingDraft.simTitle}</div>
              <div className="u-note-80 tabular">
                Respondidas: <strong>{Object.keys(pendingDraft.selections ?? {}).length}/{pendingDraft.questionIds.length}</strong> •
                Tempo decorrido: <strong>{formatDuration(pendingDraft.elapsedSec ?? 0)}</strong> •
                Salvo em {new Date(pendingDraft.savedAt).toLocaleString('pt-BR')}
              </div>
            </div>
            <div className="btn-row">
              <button type="button" className="btn btn-primary btn-sm" onClick={resumeDraft}>
                <Play size={14} /> Retomar de onde parei
              </button>
              <button type="button" className="btn btn-sm btn-danger" onClick={discardDraft}>
                <Trash2 size={14} /> Descartar
              </button>
            </div>
          </div>
        )}

        <div className="card">
          <h1 style={{ margin: '0 0 6px', fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={20} color="var(--brand)" /> Simulados Oficiais &amp; Provas Reais — {contestConfig.name}
          </h1>
          <p className="u-p-90">
            Distribuição oficial: <strong>{geraisCount} Gerais</strong> + <strong>{espCount} Específicos</strong> ={' '}
            <strong>{contestConfig.totalQuestions} questões</strong>
            {contestConfig.id === 'ibge-apm-2026' ? (
              <> • Habilitação: <strong>mínimo de 18 acertos</strong> e <strong>pelo menos 1 por disciplina</strong></>
            ) : contestConfig.minGeraisPct === 0 && contestConfig.minEspecificosPct === 0 ? (
              <> • Habilitação: <strong>média ponderada ≥ 6,00</strong>, sem mínimo por bloco</>
            ) : (
              <>
                {' '}• Mínimos: <strong>{contestConfig.minGeraisPct}% nos Gerais</strong> e{' '}
                <strong>{contestConfig.minEspecificosPct}% nos Específicos</strong>
              </>
            )}{' '}
            • Duração:{' '}
            <strong>{Math.floor(contestConfig.durationMin / 60)}h{String(contestConfig.durationMin % 60).padStart(2, '0')}</strong>.
          </p>
        </div>

        <div className="grid-2">
          {hasExclusive && exclusiveExams.map((exam) => {
            const alreadyDone = seenSimuladoTitles.some((title) => exclusiveExamWasSeen(exam, title));
            return (
            <div key={exam.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10, borderColor: 'var(--accent)' }}>
              <span className="tag u-tag-accent">
                Banco reservado • não aparece no treino{alreadyDone ? ' • Já feito' : ''}
              </span>
              <h2 className="u-h-110">{exam.title} ({exam.questions.length} questões)</h2>
              <p className="u-p-86">
                Caderno autoral separado do banco normal, na distribuição oficial do edital ({distSummary}).
              </p>
              <button type="button" className="btn btn-outline u-mt-auto" onClick={() => startExclusiveSimulado(exam.id)}>
                <Play size={16} /> {alreadyDone ? 'Refazer caderno' : 'Iniciar caderno inédito'}
              </button>
            </div>
            );
          })}
          <div className={`card u-stack-10 sim-primary-card${highlightSimMode === 'completo_80' ? ' refino-sim-highlight' : ''}`}>
            <span className="tag u-tag-brand">
              {hasExclusive ? 'Questões inéditas • fora do banco de treino' : 'Padrão Completo do Edital'}
            </span>
            <h2 className="u-h-110">
              Prova Completa {contestConfig.name.split('—')[0].trim()} ({contestConfig.totalQuestions} Questões)
            </h2>
            <p className="u-p-86">
              {distSummary}.
            </p>
            {hasExclusive && exclusivePick && (
              <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--accent-ink)' }}>
                Só questões inéditas, fora do banco de treino — quem treinou no banco não reconhece nenhuma.{' '}
                {exclusivePick.reused
                  ? `Você já fez todos os ${exclusiveExams.length} cadernos inéditos; o próximo refaz o mais antigo (${exclusivePick.exam.title}).`
                  : `Restam ${exclusiveRemaining} de ${exclusiveExams.length} cadernos inéditos sem fazer; o próximo é o ${exclusivePick.exam.title}.`}
              </p>
            )}
            <button type="button" data-refino-sim-start="completo_80" className="btn btn-primary btn-lg u-mt-auto" onClick={() => startSimulado('completo_80')}>
              <Play size={16} /> Iniciar Simulado Completo{hasExclusive ? ' inédito' : ''} ({contestConfig.totalQuestions}q)
            </button>
          </div>
        </div>

        {/* Modos secundários recolhidos: a tela abre no caminho principal
            (caderno inédito / prova completa); o resto fica a 1 toque. */}
        <details
          className="card u-stack-10"
          open={outrosModosOpen}
          onToggle={(e) => setOutrosModosOpen(e.currentTarget.open)}
        >
          <summary className="sim-details-summary" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8, minHeight: 44, cursor: 'pointer' }}>
            <strong className="u-h-105">Outros modos de treino</strong>
            <span className="u-note-78">
              Provas reais • meio simulado • focado por disciplina
              {wrongQuestionPool.length > 0
                ? ` • ${wrongQuestionPool.length} erro(s) para treinar`
                : ' • simulado de erros'}
            </span>
          </summary>
          <div className="grid-2">
          <div className="card u-stack-10">
            <span className="tag u-tag-accent">★ Questões Oficiais Anteriores</span>
            <h2 className="u-h-110">
              Caderno de Provas Reais ({contestRealQuestions.length} Questões Reais)
            </h2>
            <p className="u-p-86">
              Questões reais cobradas em provas anteriores da <strong>FGV, FCC, Cebraspe, Cesgranrio e IBFC</strong> com gabarito comentado.
              {hasExclusive && <> Treino — questões do banco, não é caderno inédito.</>}
            </p>
            <button type="button" className="btn btn-outline u-mt-auto" onClick={startRealExamSimulado} disabled={contestRealQuestions.length === 0}>
              <Play size={16} /> {contestRealQuestions.length === 0 ? 'Sem Provas Reais Compatíveis' : 'Resolver Provas Reais'}
            </button>
          </div>

          <div className={`card u-stack-10${highlightSimMode === 'meio_40' ? ' refino-sim-highlight' : ''}`}>
            <span className="tag u-self-start">Treino Intermediário</span>
            <h2 className="u-h-110">Meio Simulado Proporcional ({halfCount} Questões)</h2>
            <p className="u-p-86">
              Metade proporcional das {contestConfig.subjects.length} matérias com os pesos exatos do edital ({contestConfig.banca}).
              {hasExclusive && <> Treino — questões do banco, não é caderno inédito.</>}
            </p>
            <button type="button" data-refino-sim-start="meio_40" className="btn u-mt-auto" onClick={() => startSimulado('meio_40')}>
              <Play size={16} /> Iniciar Meio Simulado ({halfCount}q)
            </button>
          </div>

          <div className={`card u-stack-10${highlightSimMode === 'rapido_20' ? ' refino-sim-highlight' : ''}`}>
            <span className="tag u-self-start">Sessão Curta</span>
            <h2 className="u-h-110">Simulado Rápido Geral (20 Questões)</h2>
            <p className="u-p-86">
              Vinte questões mistas do edital em ritmo de prova — o formato da sessão de 25 minutos.
              {hasExclusive && <> Treino — questões do banco, não é caderno inédito.</>}
            </p>
            <button type="button" data-refino-sim-start="rapido_20" className="btn u-mt-auto" onClick={() => startSimulado('rapido_20')}>
              <Play size={16} /> Iniciar Simulado Rápido (20q)
            </button>
          </div>

          <div className="card u-stack-10">
            <span className="tag u-self-start">Ataque a Pontos Fracos</span>
            <h2 className="u-h-110">Simulado Focado por Disciplina (20 Questões)</h2>
            <select
              className="select"
              value={focusSubject}
              onChange={(e) => setFocusSubject(e.target.value as SubjectId)}
              aria-label="Escolher disciplina do simulado focado"
            >
              {contestConfig.subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            {hasExclusive && (
              <p className="u-p-86">Treino — questões do banco, não é caderno inédito.</p>
            )}
            <button type="button" className="btn u-mt-auto"  onClick={() => startSimulado('materia')}>
              <Play size={16} /> Iniciar Simulado da Matéria (20q)
            </button>
          </div>

          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10, borderColor: wrongQuestionPool.length > 0 ? 'var(--danger)' : undefined }}>
            <span className="tag" style={{ alignSelf: 'flex-start', color: 'var(--danger)' }}>Revisão Direcionada</span>
            <h2 className="u-h-110">Simulado Só de Erros ({wrongQuestionPool.length} Disponíveis)</h2>
            <p className="u-p-86">
              Gera uma prova cronometrada apenas com as questões que você errou, já com alternativas reembaralhadas para treinar sem vício de gabarito.
              {hasExclusive && <> Treino — questões do banco, não é caderno inédito.</>}
            </p>
            <button
              type="button"
              className="btn btn-outline u-mt-auto"
              disabled={wrongQuestionPool.length === 0}
              onClick={startErrorsSimulado}
            >
              <Play size={16} /> {wrongQuestionPool.length > 0 ? `Treinar Erros (${Math.min(30, wrongQuestionPool.length)}q)` : 'Nenhum erro pendente ainda'}
            </button>
          </div>
          </div>
        </details>

        {/* Cadernos Oficiais de Provas Reais (PDF + Gabarito) — recolhido:
            é material de apoio/download, não o caminho de começar a prova. */}
        <details className="card u-stack-10">
          <summary className="sim-details-summary" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8, minHeight: 44, cursor: 'pointer' }}>
            <strong className="u-h-105">Provas Reais Anteriores em PDF (Bancas Oficiais)</strong>
            <span className="u-note-78">{displayPapers.length} caderno(s) para baixar</span>
          </summary>
          {relatedPapers.length === 0 && (
            <p className="u-p-82">
              Ainda não há caderno oficial deste concurso; abaixo, provas de concursos próximos para treinar o formato.
            </p>
          )}
          <p className="u-p-82">
            Baixe os cadernos originais e gabaritos oficiais e, se quiser, importe o PDF na aba <strong>Estudar → PDFs Offline</strong> para ler sem internet.
          </p>
          <div className="grid-2">
            {displayPapers.map((p) => (
              <div key={p.id} className="subject-row-card">
                <div className="header-top-row">
                  <strong className="u-fs-88">{p.title}</strong>
                  <span className="tag">{p.banca} • {p.ano}</span>
                </div>
                <div className="u-note-78">
                  {p.orgao} • {p.cargo} ({p.escolaridade})
                </div>
                <a href={p.provaUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm" style={{ alignSelf: 'flex-start', marginTop: 4 }}>
                  <ExternalLink size={13} /> Baixar Prova &amp; Gabarito
                </a>
              </div>
            ))}
          </div>
        </details>

        {state.simulados.length > 0 && (
          <details className="card u-stack-10">
            <summary className="sim-details-summary" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 8, minHeight: 44, cursor: 'pointer' }}>
              <strong className="u-h-105">Seus Simulados Anteriores ({state.simulados.length})</strong>
              <span className="u-note-78">toque para ver notas e análises</span>
            </summary>
            {state.simulados.length > 10 && (
              <p className="u-note-82" style={{ margin: 0 }}>
                Mostrando os 10 mais recentes de {state.simulados.length}.
              </p>
            )}
            <div className="u-grid-8">
              {[...state.simulados].sort((a, b) => b.createdAt - a.createdAt).slice(0, 10).map((s) => (
                <div
                  key={s.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: '1px solid var(--border)',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', overflowWrap: 'anywhere' }}>{s.title}</div>
                    <div className="u-note-78 tabular">
                      {new Date(s.createdAt).toLocaleString('pt-BR')} • Duração: {formatDuration(s.durationSec)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <strong className="tabular">{s.score.toFixed(1).replace('.', ',')} / {s.maxScore.toFixed(1).replace('.', ',')} pts</strong>
                    <button
                      type="button"
                      className="btn btn-sm btn-outline"
                      onClick={() => {
                        setHistoryAnalysisId(s.id);
                        window.scrollTo({ top: 0 });
                      }}
                      aria-label={`Ver análise de ${s.title}`}
                    >
                      Ver análise
                    </button>
                    {(() => {
                      const passed = effectivePassedCutoffForRecord(s, state.contests);
                      return (
                        <span
                          className="tag"
                          style={{
                            color: passed === null ? 'var(--muted)' : passed ? 'var(--success)' : 'var(--danger)',
                            background:
                              passed === null
                                ? 'color-mix(in srgb, var(--muted) 12%, transparent)'
                                : passed
                                  ? 'color-mix(in srgb, var(--success) 12%, transparent)'
                                  : 'color-mix(in srgb, var(--danger) 12%, transparent)',
                          }}
                        >
                          {passed === null ? 'Sem leitura de corte' : passed ? 'Aprovado no Corte' : 'Abaixo do Corte'}
                        </span>
                      );
                    })()}
                  </div>
                </div>
              ))}
            </div>
          </details>
        )}
      </div>
    );
  }

  // Resultado pós-simulado com gráfico por disciplina, filtros e gabarito comentado
  if (finishedResult) {
    const presentSubjects = Object.keys(finishedResult.bySubject) as SubjectId[];
    const finishedAnalysis = analysisFor(finishedResult);
    const finishedMissed = finishedAnalysis.wrong + finishedAnalysis.blank;
    const filteredReview = activeQuestions
      .map((q, idx) => ({ q, idx, sel: selections[q.id], isMarked: Boolean(markedForReview[q.id]) }))
      .filter((item) => {
        if (reviewSubjectFilter !== 'all' && item.q.subjectId !== reviewSubjectFilter) return false;
        if (reviewFilter === 'wrong') return item.sel !== undefined && item.sel !== item.q.correctIndex;
        if (reviewFilter === 'blank') return item.sel === undefined;
        if (reviewFilter === 'marked') return item.isMarked;
        if (reviewFilter === 'correct') return item.sel === item.q.correctIndex;
        return true;
      });

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div className="card hero-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
            <div>
              <span className="tag" style={{ background: 'rgb(255 255 255 / 0.16)', color: '#fff' }}>
                Resultado Salvo na Conta
              </span>
              <h1 style={{ margin: '8px 0 4px', fontSize: '1.4rem', overflowWrap: 'anywhere' }}>{finishedResult.title}</h1>
              <div className="muted-on-hero u-fs-90 tabular">
                Tempo total: {formatDuration(finishedResult.durationSec)} •{' '}
                Gerais: {finishedResult.geraisCorrect}/{finishedResult.geraisTotal} •{' '}
                Específicos: {finishedResult.especificosCorrect}/{finishedResult.especificosTotal}
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="stat-value tabular" style={{ color: '#f7d16c' }}>
                {finishedResult.score.toFixed(1).replace('.', ',')} / {finishedResult.maxScore.toFixed(1).replace('.', ',')} pts
              </div>
              <div
                style={{
                  fontWeight: 700,
                  marginTop: 4,
                  color:
                    finishedAnalysis.cutoff.passed === null
                      ? '#e5e7eb'
                      : finishedAnalysis.cutoff.passed
                        ? '#6ee7b7'
                        : '#fca5a5',
                }}
              >
                {finishedAnalysis.cutoff.passed === null
                  ? 'TREINO FOCADO — SEM CORTE OFICIAL'
                  : finishedAnalysis.cutoff.passed
                    ? 'APROVADO NO CRITÉRIO DE CORTE DO EDITAL'
                    : 'ABAIXO DO MÍNIMO ELIMINATÓRIO'}
              </div>
            </div>
          </div>

          <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
            <button type="button" className="btn hero-ghost" onClick={() => setActiveQuestions(null)}>
              <RotateCcw size={15} /> Voltar aos Simulados
            </button>
          </div>
        </div>

        {/* Relatório de análise: corte, perdas, tópicos, tempo, evolução */}
        <SimuladoAnalysis
          analysis={finishedAnalysis}
          primaryAction={
            finishedMissed > 0
              ? {
                  label: finishedAnalysis.nextStep.label,
                  onClick: () => {
                    setReviewFilter(finishedAnalysis.wrong > 0 ? 'wrong' : 'blank');
                    setReviewSubjectFilter('all');
                    reviewSectionRef.current?.scrollIntoView({
                      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
                      block: 'start',
                    });
                  },
                }
              : {
                  label: 'Voltar aos simulados',
                  onClick: () => setActiveQuestions(null),
                }
          }
        />

        <div className="card u-stack-12" ref={reviewSectionRef}>
          <div className="header-top-row">
            <h2 className="u-h-105">
              Revisão Comentada ({filteredReview.length} / {activeQuestions.length})
            </h2>
            <select
              className="select"
              style={{ width: 'auto', minWidth: 160, maxWidth: '100%' }}
              value={reviewSubjectFilter}
              onChange={(e) => setReviewSubjectFilter(e.target.value as SubjectId | 'all')}
              aria-label="Filtrar revisão por disciplina"
            >
              <option value="all">Todas as matérias</option>
              {presentSubjects.map((sid) => (
                <option key={sid} value={sid}>
                  {(contestSubjMap[sid] ?? SUBJECT_MAP[sid]).shortName}
                </option>
              ))}
            </select>
          </div>

          <div className="tablist-row" role="tablist" aria-label="Filtrar revisão do simulado" onKeyDown={handleTablistKeyDown}>
            {(
              [
                ['all', 'Todas'],
                ['wrong', 'Erradas'],
                ['blank', 'Em Branco'],
                ['marked', 'Marcadas ⚑'],
                ['correct', 'Acertadas'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                className="tab-item"
                aria-selected={reviewFilter === key}
                tabIndex={reviewFilter === key ? 0 : -1}
                onClick={() => setReviewFilter(key)}
              >
                {label}
              </button>
            ))}
          </div>

          {filteredReview.length === 0 ? (
            <div style={{ padding: 20, textAlign: 'center', color: 'var(--muted)', fontSize: '0.88rem' }} role="status">
              Nenhuma questão neste filtro. Troque a matéria ou o filtro acima para ver a revisão completa.
            </div>
          ) : (
            <div className="u-stack-14">
              {filteredReview.map(({ q, idx, sel, isMarked }) => {
                const ok = sel === q.correctIndex;
                const s = contestSubjMap[q.subjectId] ?? SUBJECT_MAP[q.subjectId] ?? { shortName: q.subjectId, weight: 1, color: '#888' };
                const hasFlashcard = flashcardIdSet.has(`FC-Q-${q.id}`);
                return (
                  <div key={q.id} style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 14 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                        <span className="tag tabular" style={{ overflowWrap: 'anywhere' }}>
                          #{idx + 1} • {s.shortName} • {q.id}
                        </span>
                        {isMarked && <span className="tag" style={{ color: 'var(--accent-ink)' }}>⚑ Marcada</span>}
                      </div>
                      <div className="u-row-wrap-8">
                        {ok ? (
                          <span style={{ color: 'var(--success)', fontWeight: 700, fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <CheckCircle2 size={15} /> Correta ({LETTERS[q.correctIndex]})
                          </span>
                        ) : (
                          <span style={{ color: 'var(--danger)', fontWeight: 700, fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <XCircle size={15} /> Marcada: {sel !== undefined ? LETTERS[sel] : 'Branco'} • Gabarito: {LETTERS[q.correctIndex]}
                          </span>
                        )}
                        {onCreateFlashcardFromQuestion && (
                          <button
                            type="button"
                            className={`btn btn-sm ${hasFlashcard ? '' : 'btn-outline'}`}
                            disabled={hasFlashcard}
                            onClick={() => onCreateFlashcardFromQuestion(q)}
                          >
                            <Brain size={13} /> {hasFlashcard ? '✓ No baralho' : '+ Flashcard'}
                          </button>
                        )}
                      </div>
                    </div>
                    <div className="question-statement" style={{ margin: '0 0 8px', fontSize: '0.92rem' }}><QuestionText text={q.statement} /></div>
                    <QuestionImagesBlock images={q.images} label={q.id} lazy />
                    <div className="explanation-box" style={{ marginTop: 6 }}>
                      <strong>Comentário:</strong>
                      <QuestionText text={q.explanation} variant="explanation" />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Execução ativa do simulado
  const q = activeQuestions[Math.min(currentIdx, activeQuestions.length - 1)];
  const subj = contestSubjMap[q.subjectId] ?? SUBJECT_MAP[q.subjectId] ?? {
    id: q.subjectId, name: q.subjectId, shortName: q.subjectId, module: 'gerais' as const,
    weight: 1, examQuestions: 0, maxScore: 0, maxPoints: 0, color: '#888', topics: [],
  };
  const answeredCount = Object.keys(selections).length;
  const blankCount = activeQuestions.length - answeredCount;
  const markedCount = Object.values(markedForReview).filter(Boolean).length;
  const totalLimitSec = getTargetDurationSec(simMode, activeQuestions.length);
  const diffSec = totalLimitSec - elapsedSec;
  const isOvertime = diffSec < 0;
  const isLow = !isOvertime && diffSec <= Math.min(900, Math.round(totalLimitSec * 0.15));
  const avgSecPerAnswered = answeredCount > 0 ? Math.round(elapsedSec / answeredCount) : 0;
  const progressPct = Math.round((answeredCount / Math.max(1, activeQuestions.length)) * 100);

  return (
    // simulado-focus: sinal de foco p/ o CSS esconder distrações (ex.: bottom-nav via :has)
    <div className="u-stack-14 simulado-focus" role="region" aria-label="Simulado em andamento">
      {/* Barra compacta sticky: questão, timer e finalizar sempre à vista */}
      <div className="simulado-sticky">
        <div className="simulado-sticky-bar">
          <span className="simulado-sticky-q tabular">
            Questão {currentIdx + 1}/{activeQuestions.length}
          </span>
          <span className="simulado-sticky-meta tabular">
            {answeredCount} respondidas{markedCount > 0 ? ` • ${markedCount} marcada(s) ⚑` : ''}
          </span>
          <span
            className={`pill tabular ${isOvertime ? 'simulado-timer-over' : isLow ? 'simulado-timer-warn' : ''}`}
            title={isOvertime ? 'Tempo regulamentar esgotado' : 'Tempo restante estimado'}
            aria-label={isOvertime ? `Tempo regulamentar esgotado há ${formatDuration(Math.abs(diffSec))}` : `Tempo restante ${formatDuration(diffSec)}`}
          >
            <Clock size={14} /> {isOvertime ? `+${formatDuration(Math.abs(diffSec))}` : formatDuration(diffSec)}
          </span>
          <button type="button" className="btn btn-success btn-sm" onClick={requestFinish}>
            <Flag size={14} /> Finalizar
          </button>
        </div>
        {confirmFinishOpen && (
          <div className="callout-box u-stack-8" role="alert">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
              <AlertTriangle size={16} color="var(--warning)" />
              Antes de finalizar: {blankCount > 0 ? `${blankCount} em branco` : ''}
              {blankCount > 0 && markedCount > 0 ? ' e ' : ''}
              {markedCount > 0 ? `${markedCount} marcada(s) para revisão` : ''}.
            </div>
            <div className="btn-row u-wrap">
              {blankCount > 0 && (
                <button type="button" className="btn btn-sm" onClick={jumpToNextBlank} title="Atalho: U">
                  Ir para próxima em branco
                </button>
              )}
              {markedCount > 0 && (
                <button type="button" className="btn btn-sm" onClick={jumpToNextMarked}>
                  Ir para próxima marcada ⚑
                </button>
              )}
              <button type="button" className="btn btn-success btn-sm" onClick={finalizeNow}>
                <Flag size={13} /> Confirmar e Corrigir Agora
              </button>
              <button type="button" className="btn btn-sm" autoFocus onClick={() => setConfirmFinishOpen(false)}>
                Continuar Prova
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="card u-stack-10">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <div style={{ fontWeight: 800 }}>{simTitle}</div>
            <div className="u-note-82 tabular">
              Questão {currentIdx + 1} de {activeQuestions.length} • Respondidas: {answeredCount}/{activeQuestions.length}
              {avgSecPerAnswered > 0 ? ` • Ritmo: ${avgSecPerAnswered}s/q` : ''}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span
              className={`pill tabular ${isOvertime ? 'simulado-timer-over' : isLow ? 'simulado-timer-warn' : ''}`}
              title={
                isOvertime
                  ? 'Tempo regulamentar esgotado — finalize quando estiver pronto'
                  : simMode === 'completo_80'
                    ? 'Cronômetro oficial regressivo do edital'
                    : 'Tempo regressivo estimado para este simulado'
              }
            >
              <Clock size={14} />{' '}
              {isOvertime ? `+${formatDuration(Math.abs(diffSec))}` : `Restante: ${formatDuration(diffSec)}`}
            </span>
            <button type="button" className="btn btn-success btn-sm" onClick={requestFinish}>
              <Flag size={14} /> Finalizar e Corrigir
            </button>
          </div>
        </div>

        <div
          className="simulado-progress-bar"
          role="progressbar"
          aria-label={`Progresso do simulado: ${answeredCount} de ${activeQuestions.length} respondidas`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPct}
        >
          <div className="simulado-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

      </div>

      {/* Cartão-Resposta Rápido recolhível (fechado por padrão no mobile) */}
      <details
        className="card answer-sheet"
        style={{ padding: '12px 14px' }}
        open={answerSheetOpen}
        onToggle={(e) => setAnswerSheetOpen(e.currentTarget.open)}
      >
        <summary>
          <span className="tabular">Cartão-Resposta ({answeredCount}/{activeQuestions.length} respondidas • auto-salvo)</span>
        </summary>
        <div>
          <div className="btn-row">
            {blankCount > 0 && (
              <button type="button" className="btn btn-sm" onClick={jumpToNextBlank} title="Atalho: U">
                Próxima em branco ({blankCount})
              </button>
            )}
            <button
              type="button"
              className={`btn btn-sm ${markedForReview[q.id] ? 'btn-outline' : ''}`}
              aria-pressed={Boolean(markedForReview[q.id])}
              onClick={() => setMarkedForReview((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
              title="Atalho: M"
            >
              <Bookmark size={13} /> {markedForReview[q.id] ? 'Marcada p/ Revisar' : 'Marcar p/ Revisar'}
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {activeQuestions.map((item, idx) => {
            const isAns = selections[item.id] !== undefined;
            const isCur = idx === currentIdx;
            const isRev = Boolean(markedForReview[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                className="btn btn-sm tabular"
                style={{
                  minWidth: 40,
                  padding: '4px 6px',
                  background: isCur
                    ? 'var(--brand)'
                    : isRev
                      ? 'color-mix(in srgb, var(--accent) 22%, transparent)'
                      : isAns
                        ? 'color-mix(in srgb, var(--success) 18%, transparent)'
                        : 'var(--surface)',
                  color: isCur ? 'var(--brand-contrast)' : 'var(--text)',
                  borderColor: isCur ? 'var(--brand)' : isRev ? 'var(--accent)' : isAns ? 'var(--success)' : 'var(--border)',
                }}
                aria-current={isCur ? 'true' : undefined}
                aria-label={`Questão ${idx + 1}${isCur ? ', atual' : ''}${isAns ? ', respondida' : ', em branco'}${isRev ? ', marcada para revisão' : ''}`}
                onClick={() => setCurrentIdx(idx)}
              >
                {idx + 1}{isRev ? '⚑' : ''}
              </button>
            );
          })}
        </div>
      </details>

      {/* Questão atual */}
      <div className="card u-stack-12">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="tag" style={{ background: `color-mix(in srgb, ${subj.color} 15%, transparent)`, color: `color-mix(in srgb, ${subj.color} 55%, var(--text))` }}>
            {subj.name} (peso {subj.weight.toFixed(1).replace('.', ',')})
          </span>
          <span className="tag">{q.topicTitle}</span>
        </div>

        <div className="question-statement qt-numbered" style={{ fontSize: '1rem' }}>
          <strong className="qt-number">{currentIdx + 1}.</strong>
          <QuestionText text={q.statement} />
        </div>

        <QuestionImagesBlock images={q.images} label={q.id} />

        <div className="u-stack-8">
          {q.options.map((opt, idx) => {
            const optImg = q.optionImages?.[idx];
            return (
              <div key={idx} className="u-stack-8">
                <button
                  type="button"
                  className={`option-btn ${selections[q.id] === idx ? 'selected' : ''}`}
                  aria-pressed={selections[q.id] === idx}
                  onClick={() => setSelections((prev) => ({ ...prev, [q.id]: idx }))}
                >
                  <span className="option-letter">{LETTERS[idx]}</span>
                  <span className="u-flex1-minw0"><FormattedText text={opt} /></span>
                </button>
                {optImg && (
                  <QuestionOptionMedia src={optImg} alt={`Figura da alternativa ${LETTERS[idx]} da questão ${q.id}`} />
                )}
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          <button
            type="button"
            className="btn btn-ghost"
            aria-label="Questão anterior do simulado"
            aria-keyshortcuts="ArrowLeft"
            title="Atalho: ←"
            disabled={currentIdx === 0}
            onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
          >
            Anterior
          </button>
          {currentIdx + 1 < activeQuestions.length ? (
            <button
              type="button"
              className="btn btn-primary"
              style={{ marginLeft: 'auto' }}
              aria-keyshortcuts="ArrowRight"
              title="Atalho: →"
              onClick={() => setCurrentIdx((i) => Math.min(activeQuestions.length - 1, i + 1))}
            >
              Próxima Questão
            </button>
          ) : (
            <button type="button" className="btn btn-success" style={{ marginLeft: 'auto' }} onClick={requestFinish}>
              <Flag size={15} /> Encerrar e Ver Resultado
            </button>
          )}
        </div>
      </div>

      <div style={{ fontSize: '0.76rem', color: 'var(--muted)', textAlign: 'center' }}>
        Atalhos: <code>A–E</code>/<code>1–5</code> marcar • <code>←</code>/<code>→</code> navegar • <code>M</code> marcar p/ revisar • <code>U</code> próxima em branco
      </div>
      <div style={{ fontSize: '0.78rem', color: 'var(--muted)', textAlign: 'center' }} className="tabular">
        Referência do concurso ativo: {contestConfig.name} • Banca {contestConfig.banca} ({contestConfig.totalQuestions} questões • {contestConfig.maxScore} pontos).
      </div>
    </div>
  );
};
