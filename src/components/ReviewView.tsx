import React, { useEffect, useMemo, useRef, useState } from 'react';
import { handleTablistKeyDown } from './tablistKeyboard';
import {
  Brain,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Eye,
  Layers,
  ListChecks,
  Plus,
  RotateCcw,
  SkipForward,
  Sparkles,
  TableProperties,
  XCircle,
} from 'lucide-react';
import { ContestConfig, Flashcard, Question, SubjectId, UserStudyState } from '../types';
import { CHEAT_SHEETS, INITIAL_FLASHCARDS } from '../data/reviewContent';
import { SUBJECT_MAP } from '../data/syllabus';
import { getQuestionById, reshuffleQuestionOptions } from '../data/questionEngine';
import { computeNextSm2, formatIntervalLabel, type Sm2Rating } from '../services/spacedRepetition';
import {
  getDueReviews,
  previewQuestionReviewOutcome,
  REVIEW_SESSION_LIMIT,
  type DueReviews,
  type QuestionReviewOutcome,
  type ReviewQueueItem,
  type ReviewResultInput,
} from '../services/reviewQueue';
import { DAY_MS, LETTERS } from '../services/shared';
import { FormattedText, QuestionText } from './FormattedText';
import { ProgressBar } from './ProgressBar';
import { QuestionImagesBlock, QuestionOptionMedia } from './QuestionMedia';
import { useQuestionBank } from './QuestionBankGate';

interface ReviewViewProps {
  state: UserStudyState;
  contestConfig: ContestConfig;
  onRateFlashcard: (cardId: string, rating: 'again' | 'hard' | 'good' | 'easy') => void;
  onAddFlashcard: (card: Flashcard) => void;
  onMarkTopicReviewedToday: (topicId: string) => void;
  onGoToQuestions: (subjectId: SubjectId, topicId?: string) => void;
  onOpenStudyLibrary?: (subjectId: SubjectId, topicId?: string) => void;
  /**
   * Aplica o resultado de um item da fila "Revisar hoje" (questão ou
   * flashcard) via applyReviewResult (reviewQueue.ts) dentro do
   * mutateState do App. Sem ele, flashcard cai no onRateFlashcard e
   * questão da fila não é salva (integração pendente no App).
   */
  onApplyReviewResult?: (input: ReviewResultInput) => void;
}

const ERROR_REASON_LABELS: Record<string, string> = {
  teoria: 'Falta de teoria',
  pegadinha: 'Pegadinha da banca',
  desatencao: 'Desatenção',
  lei_formula: 'Esqueci lei/fórmula',
};

function formatDueDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });
}

interface SessionItem {
  item: ReviewQueueItem;
  /** Questão como apresentada (alternativas embaralhadas p/ a sessão). */
  question?: Question;
  card?: Flashcard;
}

/**
 * Sessão focada da fila unificada: snapshot dos vencidos ao começar
 * (até REVIEW_SESSION_LIMIT), um item por vez — questão errada com
 * alternativas e banner de veredito, flashcard vencido com
 * virar/avaliar (SM-2). Cada resultado é aplicado na hora pelo
 * onApplyReviewResult; pular não registra nada e o item continua
 * vencido para a próxima sessão.
 */
const ReviewTodaySession: React.FC<{
  state: UserStudyState;
  contestConfig: ContestConfig;
  due: DueReviews;
  allCards: Flashcard[];
  onApplyReviewResult?: (input: ReviewResultInput) => void;
  onRateFlashcard: ReviewViewProps['onRateFlashcard'];
}> = ({ state, contestConfig, due, allCards, onApplyReviewResult, onRateFlashcard }) => {
  const bankReady = useQuestionBank(contestConfig.id);
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [queue, setQueue] = useState<SessionItem[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [outcome, setOutcome] = useState<QuestionReviewOutcome | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [unresolved, setUnresolved] = useState(0);
  const [tally, setTally] = useState({ correct: 0, wrong: 0, cards: 0, mastered: 0 });
  const requeuedRef = useRef<Set<string>>(new Set());
  const itemStartedAtRef = useRef(0);

  const current = phase === 'running' ? queue[index] : undefined;

  const startSession = () => {
    const startedAt = Date.now();
    const sessionItems: SessionItem[] = [];
    let missing = 0;
    for (const item of due.items.slice(0, REVIEW_SESSION_LIMIT)) {
      if (item.kind === 'flashcard') {
        const card = allCards.find((c) => c.id === item.id);
        if (card) sessionItems.push({ item, card });
        else missing += 1;
      } else {
        const question = getQuestionById(item.id, state.customQuestions);
        if (!question) {
          missing += 1;
          continue;
        }
        // Embaralha as alternativas com semente da sessão: revisar não
        // pode virar decorar a letra do gabarito.
        let seed = startedAt % 2147483647;
        for (const ch of item.id) seed = (seed * 31 + ch.charCodeAt(0)) % 2147483647;
        sessionItems.push({ item, question: reshuffleQuestionOptions(question, seed) });
      }
    }
    setQueue(sessionItems);
    setUnresolved(missing);
    setIndex(0);
    setSelected(null);
    setRevealed(false);
    setOutcome(null);
    setFlipped(false);
    setTally({ correct: 0, wrong: 0, cards: 0, mastered: 0 });
    requeuedRef.current = new Set();
    itemStartedAtRef.current = startedAt;
    setPhase(sessionItems.length > 0 ? 'running' : 'done');
  };

  const advance = (total: number) => {
    setSelected(null);
    setRevealed(false);
    setOutcome(null);
    setFlipped(false);
    itemStartedAtRef.current = Date.now();
    if (index + 1 >= total) setPhase('done');
    else setIndex(index + 1);
  };

  const confirmQuestion = () => {
    if (!current?.question || selected === null || revealed) return;
    const isCorrect = selected === current.question.correctIndex;
    const result = previewQuestionReviewOutcome(state, current.item.id, isCorrect);
    setOutcome(result);
    setTally((t) => ({
      ...t,
      correct: t.correct + (isCorrect ? 1 : 0),
      wrong: t.wrong + (isCorrect ? 0 : 1),
      mastered: t.mastered + (result.mastered ? 1 : 0),
    }));
    onApplyReviewResult?.({
      kind: 'question',
      question: current.question,
      selectedIndex: selected,
      timeSpentSec: Math.max(1, Math.round((Date.now() - itemStartedAtRef.current) / 1000)),
    });
    setRevealed(true);
  };

  const rateCard = (rating: Sm2Rating) => {
    if (!current?.card) return;
    if (onApplyReviewResult) {
      onApplyReviewResult({ kind: 'flashcard', cardId: current.card.id, rating });
    } else {
      onRateFlashcard(current.card.id, rating);
    }
    setTally((t) => ({ ...t, cards: t.cards + 1 }));
    // 'Errei' reaprende na mesma sessão: volta uma vez ao fim da fila.
    const requeue = rating === 'again' && !requeuedRef.current.has(current.card.id);
    if (requeue) {
      requeuedRef.current.add(current.card.id);
      setQueue((q) => [...q, current]);
    }
    advance(queue.length + (requeue ? 1 : 0));
  };

  // Atalhos: questão 1-5 seleciona, Enter confirma/avança; flashcard
  // Espaço/Enter vira, 1-4 avalia (mesmo padrão da aba Flashcards).
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyRef.current = (e: KeyboardEvent) => {
    if (phase !== 'running' || !current) return;
    if (document.querySelector('dialog[open]')) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (tag === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;
    if (current.question) {
      if (!revealed && /^[1-9]$/.test(e.key)) {
        const optionIndex = Number(e.key) - 1;
        if (optionIndex < current.question.options.length) {
          e.preventDefault();
          setSelected(optionIndex);
        }
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (revealed) advance(queue.length);
        else confirmQuestion();
      }
    } else if (current.card) {
      if (!flipped && (e.key === ' ' || e.key === 'Enter')) {
        e.preventDefault();
        setFlipped(true);
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        rateCard((['again', 'hard', 'good', 'easy'] as Sm2Rating[])[Number(e.key) - 1]);
      }
    }
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyRef.current(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (phase === 'idle') {
    if (due.total === 0) {
      return (
        <div className="card empty-state-pad32 u-center">
          <CheckCircle2 size={34} color="var(--success)" />
          <h2 className="u-m-10-6">Nada vencido por hoje</h2>
          <p className="u-mb14-muted">
            {due.nextDueAt
              ? `Próxima revisão vence ${formatDueDate(due.nextDueAt)} (${due.upcomingCount} item(ns) agendado(s)). Questões erradas voltam em 1 → 3 → 7 → 15 dias até dominar.`
              : 'Quando você errar uma questão, ela entra aqui vencendo no dia seguinte (1 → 3 → 7 → 15 dias até dominar). Flashcards já iniciados entram quando vencem.'}
          </p>
          {due.masteredQuestionCount > 0 && (
            <span className="tag">{due.masteredQuestionCount} questão(ões) já dominada(s)</span>
          )}
        </div>
      );
    }
    const sessionSize = Math.min(due.total, REVIEW_SESSION_LIMIT);
    return (
      <div className="card u-stack-12">
        <div className="u-between-10">
          <div>
            <h2 className="u-h-105">
              <ListChecks size={18} color="var(--brand)" /> Revisar hoje: {due.total} item(ns)
            </h2>
            <p className="u-p-86">
              {due.questionCount} questão(ões) errada(s) e {due.flashcardCount} flashcard(s)
              vencido(s)
              {due.overdueCount > 0
                ? ` — ${due.overdueCount} atrasado(s), ${due.dueTodayCount} vencendo hoje`
                : ' — todos vencendo hoje'}
              . Um por vez, mais atrasados primeiro.
            </p>
          </div>
        </div>
        {due.total > REVIEW_SESSION_LIMIT && (
          <p className="u-note-82">
            Sessão focada de {sessionSize} itens; o restante continua na fila para a próxima
            sessão, sem perder o vencimento.
          </p>
        )}
        {!onApplyReviewResult && due.questionCount > 0 && (
          <div className="callout-box">
            Integração pendente no App: sem <code>onApplyReviewResult</code>, o resultado das
            questões desta sessão ainda não é salvo (flashcards já salvam).
          </div>
        )}
        <div>
          <button
            type="button"
            className="btn btn-primary btn-lg"
            disabled={due.questionCount > 0 && !bankReady}
            onClick={startSession}
          >
            {due.questionCount > 0 && !bankReady
              ? 'Carregando banco de questões…'
              : `Começar revisão (${sessionSize})`}
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'done' || !current) {
    return (
      <div className="card u-stack-12">
        <div className="u-center">
          <CheckCircle2 size={34} color="var(--success)" />
          <h2 className="u-m-10-6">Sessão concluída</h2>
          <p className="u-mb14-muted">
            {tally.correct} acerto(s), {tally.wrong} erro(s) e {tally.cards} flashcard(s)
            revisado(s).
            {tally.mastered > 0 && ` ${tally.mastered} questão(ões) dominada(s) nesta sessão.`}
            {due.total > 0
              ? ` Ainda há ${due.total} item(ns) vencido(s) na fila.`
              : due.nextDueAt
                ? ` Próxima revisão vence ${formatDueDate(due.nextDueAt)}.`
                : ' Fila zerada.'}
          </p>
          {unresolved > 0 && (
            <p className="u-note-82">
              {unresolved} item(ns) vencido(s) não foi(ram) encontrado(s) no banco atual e
              continua(m) na fila.
            </p>
          )}
          {due.total > 0 && (
            <button type="button" className="btn btn-primary" onClick={startSession}>
              Revisar mais {Math.min(due.total, REVIEW_SESSION_LIMIT)}
            </button>
          )}
        </div>
      </div>
    );
  }

  const { item } = current;
  const subject = item.subjectId ? SUBJECT_MAP[item.subjectId] : undefined;

  return (
    <div className="u-stack-14">
      <div className="card u-stack-10">
        <div className="u-between-8">
          <span className="tag tabular" aria-live="polite">
            Item {index + 1} de {queue.length}
          </span>
          <span className="u-note-82 tabular">
            {tally.correct} acerto(s) · {tally.wrong} erro(s) · {tally.cards} flashcard(s)
          </span>
          <button type="button" className="btn btn-sm" onClick={() => advance(queue.length)}>
            <SkipForward size={14} /> Pular
          </button>
        </div>
        <ProgressBar
          value={(index / queue.length) * 100}
          label={`Progresso da sessão de revisão: item ${index + 1} de ${queue.length}`}
        />
      </div>

      {current.question ? (
        <div className="card u-stack-12">
          <div className="u-flex-wrap-6">
            {subject && <span className="tag">{subject.shortName}</span>}
            <span className="tag">
              Revisão · degrau {item.stage + 1} de 4 ({item.intervalDays}d)
            </span>
            {item.overdueDays > 0 ? (
              <span className="tag u-ink-danger">Atrasada há {item.overdueDays}d</span>
            ) : (
              <span className="tag">Vence hoje</span>
            )}
            {item.errorReason && (
              <span className="tag">{ERROR_REASON_LABELS[item.errorReason] ?? item.errorReason}</span>
            )}
          </div>
          <div className="u-note-78-600">{current.question.topicTitle}</div>
          <div className="question-statement">
            <QuestionText text={current.question.statement} />
          </div>
          <QuestionImagesBlock images={current.question.images} label={current.question.id} />

          <div className="options-stack" role="group" aria-label="Alternativas da questão em revisão">
            {current.question.options.map((opt, optionIndex) => {
              let cls = 'option-btn';
              if (revealed) {
                if (optionIndex === current.question!.correctIndex) cls += ' correct';
                else if (optionIndex === selected) cls += ' wrong';
              } else if (selected === optionIndex) {
                cls += ' selected';
              }
              const optImg = current.question!.optionImages?.[optionIndex];
              return (
                <div key={optionIndex} className="option-row">
                  <div className="option-flex u-stack-8">
                  <button
                    type="button"
                    className={cls}
                    aria-pressed={!revealed ? selected === optionIndex : undefined}
                    aria-disabled={revealed || undefined}
                    onClick={() => {
                      if (!revealed) setSelected(optionIndex);
                    }}
                  >
                    <span className="option-letter">{LETTERS[optionIndex]}</span>
                    <span className="u-flex1-minw0 u-fs-92">
                      <FormattedText text={opt} />
                    </span>
                  </button>
                  {optImg && (
                    <QuestionOptionMedia
                      src={optImg}
                      alt={`Figura da alternativa ${LETTERS[optionIndex]}`}
                    />
                  )}
                  </div>
                </div>
              );
            })}
          </div>

          {!revealed ? (
            <div className="question-footer-actions">
              <button
                type="button"
                className="btn btn-primary btn-lg u-flex-200"
                disabled={selected === null}
                onClick={confirmQuestion}
              >
                Confirmar Resposta
              </button>
            </div>
          ) : (
            <>
              <div className="verdict-row">
                {selected === current.question.correctIndex ? (
                  <span className="verdict-success" role="status">
                    <CheckCircle2 size={18} />
                    {outcome?.mastered
                      ? 'Acertou — questão dominada, saiu da fila!'
                      : `Acertou! Volta em ${outcome?.intervalDays ?? ''} dia(s)`}
                  </span>
                ) : (
                  <span className="verdict-danger" role="status">
                    <XCircle size={18} />
                    Não foi dessa vez — gabarito {LETTERS[current.question.correctIndex]}. Volta
                    amanhã (1 dia)
                  </span>
                )}
                <button
                  type="button"
                  className="btn btn-primary btn-lg u-ml-auto"
                  autoFocus
                  onClick={() => advance(queue.length)}
                >
                  {index + 1 >= queue.length ? 'Concluir sessão' : 'Próxima'}
                  <ChevronRight size={16} />
                </button>
              </div>
              {current.question.explanation && (
                <div className="explanation-box">
                  <QuestionText text={current.question.explanation} variant="explanation" />
                  {current.question.lawRef && (
                    <div className="u-note-82">Base: {current.question.lawRef}</div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      ) : current.card ? (
        <div className="card flashcard-stage">
          <div className="u-flex-wrap-6">
            {subject && <span className="tag">{subject.shortName}</span>}
            <span className="tag">{current.card.tag}</span>
            {item.overdueDays > 0 ? (
              <span className="tag u-ink-danger">Atrasado há {item.overdueDays}d</span>
            ) : (
              <span className="tag">Vence hoje</span>
            )}
          </div>
          <button
            type="button"
            className={`flashcard-box ${flipped ? 'is-flipped' : ''}`}
            aria-pressed={flipped}
            onClick={() => setFlipped((f) => !f)}
          >
            <span className="tag u-self-center">
              {flipped ? `RESPOSTA / REGRA — ${contestConfig.banca}` : 'PERGUNTA — TOQUE PARA VIRAR'}
            </span>
            <span className="flashcard-text"><FormattedText text={flipped ? current.card.back : current.card.front} /></span>
            {!flipped && (
              <span className="u-note82-inline">
                <Eye size={14} /> Toque no cartão para revelar a resposta
              </span>
            )}
          </button>
          {flipped ? (
            <div className="u-grid-8">
              <div className="flashcard-actions">
                <button type="button" className="btn btn-danger" onClick={() => rateCard('again')}>
                  <RotateCcw size={14} /> Errei (
                  {formatIntervalLabel(
                    computeNextSm2(state.flashcardProgress[current.card.id], 'again').intervalDays
                  )}
                  )
                </button>
                <button type="button" className="btn" onClick={() => rateCard('hard')}>
                  Difícil (
                  {formatIntervalLabel(
                    computeNextSm2(state.flashcardProgress[current.card.id], 'hard').intervalDays
                  )}
                  )
                </button>
                <button type="button" className="btn btn-primary" onClick={() => rateCard('good')}>
                  Bom (
                  {formatIntervalLabel(
                    computeNextSm2(state.flashcardProgress[current.card.id], 'good').intervalDays
                  )}
                  )
                </button>
                <button type="button" className="btn btn-success" onClick={() => rateCard('easy')}>
                  <Sparkles size={14} /> Fácil (
                  {formatIntervalLabel(
                    computeNextSm2(state.flashcardProgress[current.card.id], 'easy').intervalDays
                  )}
                  )
                </button>
              </div>
              <div className="u-note-73-center">
                Atalhos: <code>1</code> Errei • <code>2</code> Difícil • <code>3</code> Bom •{' '}
                <code>4</code> Fácil
              </div>
            </div>
          ) : (
            <div className="u-grid-6-center">
              <button type="button" className="btn btn-primary" onClick={() => setFlipped(true)}>
                <Eye size={16} /> Mostrar Resposta
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
};

export const ReviewView: React.FC<ReviewViewProps> = ({
  state,
  contestConfig,
  onRateFlashcard,
  onAddFlashcard,
  onMarkTopicReviewedToday,
  onGoToQuestions,
  onOpenStudyLibrary,
  onApplyReviewResult,
}) => {
  const [subTab, setSubTab] = useState<'hoje' | 'flashcards' | 'agenda' | 'decorebas'>('hoje');
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [onlyDue, setOnlyDue] = useState(false);
  const [showAllCheatSheets, setShowAllCheatSheets] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Criar novo flashcard
  const [showCreate, setShowCreate] = useState(false);
  const [newSubj, setNewSubj] = useState<SubjectId>(contestConfig.subjects[0]?.id ?? 'direito');
  const [newTag, setNewTag] = useState('');
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');

  useEffect(() => {
    if (subjectFilter !== 'all' && !contestConfig.subjects.some((s) => s.id === subjectFilter)) {
      setSubjectFilter('all');
      setCardIndex(0);
      setFlipped(false);
    }
    if (!contestConfig.subjects.some((s) => s.id === newSubj)) {
      setNewSubj(contestConfig.subjects[0]?.id ?? 'direito');
    }
  }, [contestConfig, subjectFilter, newSubj]);

  const cheatSheetSubjectCount = useMemo(
    () => new Set(CHEAT_SHEETS.map((cs) => cs.subjectId)).size,
    []
  );

  const activeSubjectIds = useMemo(
    () => new Set(contestConfig.subjects.map((s) => s.id)),
    [contestConfig.subjects]
  );

  const allCards = useMemo(() => {
    const seen = new Set<string>();
    return [...state.customFlashcards, ...INITIAL_FLASHCARDS].filter((c) => {
      if (!activeSubjectIds.has(c.subjectId) || seen.has(c.id)) return false;
      seen.add(c.id);
      return true;
    });
  }, [state.customFlashcards, activeSubjectIds]);

  const now = Date.now();

  // Fila unificada "Revisar hoje" (questões erradas + flashcards
  // vencidos), restrita às matérias do concurso ativo.
  const due = useMemo(
    () => getDueReviews(state, now, { subjectIds: activeSubjectIds }),
    [state, now, activeSubjectIds]
  );

  const filteredCards = useMemo(() => {
    return allCards.filter((c) => {
      if (subjectFilter !== 'all' && c.subjectId !== subjectFilter) return false;
      if (onlyDue) {
        const p = state.flashcardProgress[c.id];
        return !p || p.nextReviewAt <= now;
      }
      return true;
    });
  }, [allCards, subjectFilter, onlyDue, state.flashcardProgress, now]);

  const safeIdx = filteredCards.length > 0 ? cardIndex % filteredCards.length : 0;
  const subjectHasCards =
    subjectFilter === 'all' || allCards.some((c) => c.subjectId === subjectFilter);
  const activeCard = filteredCards[safeIdx] ?? null;

  const stats = useMemo(() => {
    let masteredCount = 0;
    for (const c of allCards) {
      const p = state.flashcardProgress[c.id];
      if (p && p.level >= 3) masteredCount++;
    }

    // Agenda de revisão espaçada dos tópicos do Edital (1 → 7 → 15 → 30 dias)
    const dueTopics: {
      subjectId: SubjectId;
      subjectName: string;
      topicId: string;
      code: string;
      title: string;
      reviewCount: number;
      nextReviewAt: number;
      overdueDays: number;
    }[] = [];
    const upcomingTopics: typeof dueTopics = [];

    for (const subj of contestConfig.subjects) {
      for (const topic of subj.topics) {
        const tp = state.topicProgress[topic.id];
        if (!tp || (!tp.theoryDone && !tp.videoDone && !tp.practiceDone && !tp.reviewDone)) continue;
        const nextAt = tp.nextReviewAt ?? (tp.updatedAt + DAY_MS);
        const item = {
          subjectId: subj.id,
          subjectName: subj.shortName,
          topicId: topic.id,
          code: topic.code,
          title: topic.title,
          reviewCount: tp.reviewCount ?? (tp.reviewDone ? 1 : 0),
          nextReviewAt: nextAt,
          overdueDays: Math.min(365, Math.max(0, Math.floor((now - nextAt) / DAY_MS))), // teto: relógio anos fora não vira "atrasada há 2921d"
        };
        if (nextAt <= now) dueTopics.push(item);
        else upcomingTopics.push(item);
      }
    }

    dueTopics.sort((a, b) => a.nextReviewAt - b.nextReviewAt);
    upcomingTopics.sort((a, b) => a.nextReviewAt - b.nextReviewAt);

    return { masteredCount, dueTopics, upcomingTopics };
  }, [allCards, state.flashcardProgress, state.topicProgress, now]);

  const handleRate = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!activeCard) return;
    onRateFlashcard(activeCard.id, rating);
    setFlipped(false);
    if (!onlyDue) {
      setCardIndex((i) => i + 1);
    } else if (rating === 'again') {
      setCardIndex((i) => (filteredCards.length > 1 ? (i + 1) % filteredCards.length : 0));
    }
  };

  // Atalhos de teclado na aba Flashcards (Espaço/Enter virar, 1-4 avaliar)
  const keyRef = useRef<(e: KeyboardEvent) => void>(() => {});
  keyRef.current = (e: KeyboardEvent) => {
    if (subTab !== 'flashcards' || showCreate || !activeCard) return;
    if (document.querySelector('dialog[open]')) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (tag === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return;

    if (!flipped && (e.key === ' ' || e.key === 'Enter')) {
      e.preventDefault();
      setFlipped(true);
    } else if (flipped) {
      if (e.key === '1') { e.preventDefault(); handleRate('again'); }
      else if (e.key === '2') { e.preventDefault(); handleRate('hard'); }
      else if (e.key === '3') { e.preventDefault(); handleRate('good'); }
      else if (e.key === '4') { e.preventDefault(); handleRate('easy'); }
    }
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => keyRef.current(e);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleCreateCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFront.trim() || !newBack.trim()) return;
    const card: Flashcard = {
      id: `fc-usr-${Date.now()}`,
      subjectId: newSubj,
      tag: newTag.trim() || 'Pessoal',
      front: newFront.trim(),
      back: newBack.trim(),
      isCustom: true,
    };
    onAddFlashcard(card);
    setNewFront('');
    setNewBack('');
    setNewTag('');
    setShowCreate(false);
    setCardIndex(0);
    setFlipped(false);
  };

  return (
    <div className="u-stack-16">
      {/* Header + Resumo */}
      <div className="card u-stack-12">
        <div className="u-between-10">
          <div>
            <h1 className="page-title-130b">
              <Brain size={20} color="var(--brand)" /> Central de Revisão, Flashcards &amp; Memorização (Sem Áudio)
            </h1>
            <p className="u-p-86">
              <strong>Revisar hoje</strong> junta questões erradas (voltam em <strong>1 → 3 → 7 → 15 dias</strong> até dominar) e flashcards vencidos (SM-2) numa sessão só. Agenda do edital e decorebas continuam nas outras abas, 100% offline.
            </p>
          </div>
          <button type="button" className="btn btn-primary btn-sm" aria-expanded={showCreate} onClick={() => setShowCreate((s) => !s)}>
            <Plus size={15} /> {showCreate ? 'Fechar' : 'Criar Flashcard'}
          </button>
        </div>

        <div className="grid-3 review-stats">
          <div className="u-surface-box">
            <div className="stat-label">Revisar Hoje (fila)</div>
            <div style={{ fontWeight: 800, fontSize: '1.25rem', color: due.total > 0 ? 'var(--warning)' : 'var(--success)' }} className="tabular">{due.total}</div>
            <div className="u-note-78 tabular">
              {due.overdueCount} atrasado(s) · {due.dueTodayCount} hoje
            </div>
          </div>
          <div className="u-surface-box">
            <div className="stat-label">Flashcards Dominados</div>
            <div className="u-stat-125 u-ink-success tabular">
              {stats.masteredCount}
            </div>
          </div>
          <div className="u-surface-box">
            <div className="stat-label">Tópicos Pendentes Hoje</div>
            <div style={{ fontWeight: 800, fontSize: '1.25rem', color: stats.dueTopics.length > 0 ? 'var(--warning)' : 'var(--success)' }} className="tabular">
              {stats.dueTopics.length}
            </div>
          </div>
        </div>

        <div className="tablist-row" role="tablist" aria-label="Modos de revisão" onKeyDown={handleTablistKeyDown}>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subTab === 'hoje'} tabIndex={subTab === 'hoje' ? 0 : -1}
            onClick={() => setSubTab('hoje')}
          >
            <ListChecks size={14} className="u-tab-icon" />
            Revisar hoje ({due.total})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subTab === 'flashcards'} tabIndex={subTab === 'flashcards' ? 0 : -1}
            onClick={() => setSubTab('flashcards')}
          >
            <Layers size={14} className="u-tab-icon" />
            Flashcards ({allCards.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subTab === 'agenda'} tabIndex={subTab === 'agenda' ? 0 : -1}
            onClick={() => setSubTab('agenda')}
          >
            <CalendarClock size={14} className="u-tab-icon" />
            Agenda ({stats.dueTopics.length})
          </button>
          <button
            type="button"
            role="tab"
            className="tab-item"
            aria-selected={subTab === 'decorebas'} tabIndex={subTab === 'decorebas' ? 0 : -1}
            onClick={() => setSubTab('decorebas')}
          >
            <TableProperties size={14} className="u-tab-icon" />
            Decorebas ({showAllCheatSheets ? CHEAT_SHEETS.length : CHEAT_SHEETS.filter((cs) => activeSubjectIds.has(cs.subjectId)).length})
          </button>
        </div>
      </div>

      {showCreate && (
        <form onSubmit={handleCreateCard} className="card u-grid-10">
          <div className="u-fw-700">Criar Novo Flashcard Pessoal (salvo na sua conta)</div>
          <div className="filter-bar">
            <select className="select" aria-label="Matéria do novo flashcard" value={newSubj} onChange={(e) => setNewSubj(e.target.value as SubjectId)}>
              {contestConfig.subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
            <input
              className="input"
              aria-label="Etiqueta do novo flashcard"
              placeholder="Etiqueta (ex.: RPPS, Lei 6.107, Crase)"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
            />
          </div>
          <textarea
            className="textarea"
            rows={2}
            aria-label="Frente do cartão (pergunta ou conceito)"
            placeholder="Frente do cartão (Pergunta / Conceito)..."
            value={newFront}
            onChange={(e) => setNewFront(e.target.value)}
            required
          />
          <textarea
            className="textarea"
            rows={3}
            aria-label="Verso do cartão (resposta, regra ou macete)"
            placeholder="Verso do cartão (Resposta / Regra / Macete)..."
            value={newBack}
            onChange={(e) => setNewBack(e.target.value)}
            required
          />
          <div>
            <button type="submit" className="btn btn-primary btn-sm">Salvar Flashcard</button>
          </div>
        </form>
      )}

      {/* ABA 0: REVISAR HOJE (fila unificada) */}
      {subTab === 'hoje' && (
        <ReviewTodaySession
          state={state}
          contestConfig={contestConfig}
          due={due}
          allCards={allCards}
          onApplyReviewResult={onApplyReviewResult}
          onRateFlashcard={onRateFlashcard}
        />
      )}

      {/* ABA 1: FLASHCARDS */}
      {subTab === 'flashcards' && (
        <div className="u-stack-14">
          <div className="card filter-bar review-filter-bar">
            <select
              className="select"
              value={subjectFilter}
              onChange={(e) => {
                setSubjectFilter(e.target.value as SubjectId | 'all');
                setCardIndex(0);
                setFlipped(false);
              }}
              aria-label="Filtrar flashcards por matéria"
            >
              <option value="all">Todas do Concurso ({allCards.length})</option>
              {contestConfig.subjects.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>

            <label className="check-label-88 u-flex-none">
              <input
                type="checkbox"
                checked={onlyDue}
                onChange={(e) => {
                  setOnlyDue(e.target.checked);
                  setCardIndex(0);
                  setFlipped(false);
                }}
              />
              Apenas pendentes de revisão hoje
            </label>
          </div>

          {!activeCard ? (
            <div className="card empty-state-pad32 u-center">
              <CheckCircle2 size={34} color="var(--success)" />
              <h2 className="u-m-10-6">
                {allCards.length === 0
                  ? 'Nenhum flashcard neste concurso ainda'
                  : onlyDue && subjectHasCards
                    ? 'Tudo revisado por hoje!'
                    : 'Nenhum flashcard nesta matéria'}
              </h2>
              <p className="u-mb14-muted">
                {allCards.length === 0
                  ? 'Crie um flashcard pessoal ou vire uma questão errada em flashcard para começar.'
                  : onlyDue && subjectHasCards
                    ? 'Você zerou os cartões pendentes nesse filtro. Desmarque \u201cApenas pendentes\u201d para revisar livremente.'
                    : 'Esta matéria ainda não tem cartões neste concurso. Volte para \u201cTodas do Concurso\u201d ou crie um flashcard dela.'}
              </p>
              {allCards.length > 0 ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setOnlyDue(false);
                    setSubjectFilter('all');
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                >
                  Revisar Todos os Cartões
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={() => setShowCreate(true)}>
                  <Plus size={15} /> Criar Meu Primeiro Flashcard
                </button>
              )}
            </div>
          ) : (
            <div className="card flashcard-stage">
              <div className="u-between-8">
                <div className="u-flex-wrap-6">
                  <span
                    className="tag"
                    style={{
                      background: `color-mix(in srgb, ${(SUBJECT_MAP[activeCard.subjectId]?.color ?? '#888')} 15%, transparent)`,
                      color: `color-mix(in srgb, ${(SUBJECT_MAP[activeCard.subjectId]?.color ?? '#888')} 55%, var(--text))`,
                    }}
                  >
                    {SUBJECT_MAP[activeCard.subjectId]?.shortName ?? activeCard.subjectId}
                  </span>
                  <span className="tag">{activeCard.tag}</span>
                  <span className="tag tabular">
                    Cartão {safeIdx + 1} de {filteredCards.length}
                  </span>
                </div>
                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    setFlipped(false);
                    setCardIndex((i) => i + 1);
                  }}
                >
                  Pular →
                </button>
              </div>

              <button
                type="button"
                className={`flashcard-box ${flipped ? 'is-flipped' : ''}`}
                aria-pressed={flipped}
                onClick={() => setFlipped((f) => !f)}
              >
                <span className="tag u-self-center">
                  {flipped ? `RESPOSTA / REGRA — ${contestConfig.banca}` : 'PERGUNTA — TOQUE PARA VIRAR'}
                </span>
                <span className="flashcard-text">
                  <FormattedText text={flipped ? activeCard.back : activeCard.front} />
                </span>
                {!flipped && (
                  <span className="u-note82-inline">
                    <Eye size={14} /> Toque no cartão para revelar a resposta
                  </span>
                )}
              </button>

              {flipped ? (() => {
                const prog = state.flashcardProgress[activeCard.id];
                const againLbl = formatIntervalLabel(computeNextSm2(prog, 'again').intervalDays);
                const hardLbl = formatIntervalLabel(computeNextSm2(prog, 'hard').intervalDays);
                const goodLbl = formatIntervalLabel(computeNextSm2(prog, 'good').intervalDays);
                const easyLbl = formatIntervalLabel(computeNextSm2(prog, 'easy').intervalDays);
                return (
                  <div className="u-grid-8">
                    <div className="flashcard-actions">
                      <button type="button" className="btn btn-danger" onClick={() => handleRate('again')}>
                        <RotateCcw size={14} /> Errei ({againLbl})
                      </button>
                      <button type="button" className="btn" onClick={() => handleRate('hard')}>
                        Difícil ({hardLbl})
                      </button>
                      <button type="button" className="btn btn-primary" onClick={() => handleRate('good')}>
                        Bom ({goodLbl})
                      </button>
                      <button type="button" className="btn btn-success" onClick={() => handleRate('easy')}>
                        <Sparkles size={14} /> Fácil ({easyLbl})
                      </button>
                    </div>
                    <div className="u-note-73-center">
                      Atalhos: <code>1</code> Errei • <code>2</code> Difícil • <code>3</code> Bom • <code>4</code> Fácil
                    </div>
                  </div>
                );
              })() : (
                <div className="u-grid-6-center">
                  <button type="button" className="btn btn-primary" onClick={() => setFlipped(true)}>
                    <Eye size={16} /> Mostrar Resposta
                  </button>
                  <span className="u-note-73">
                    Atalho: <code>Espaço</code> ou <code>Enter</code> para virar
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ABA 2: AGENDA DE REVISÃO ESPAÇADA (1-7-15-30 DIAS) */}
      {subTab === 'agenda' && (
        <div className="u-stack-16">
          <div className="card u-stack-12">
            <h2 className="u-h-105">
              Revisões Pendentes Hoje ({stats.dueTopics.length})
            </h2>
            {stats.dueTopics.length === 0 ? (
              <div className="callout-box">
                Nenhum tópico atrasado! Conforme você marca conteúdos como vistos no <strong>Edital Verticalizado</strong>,
                esta agenda programa automaticamente suas revisões em ciclos de <strong>1 → 7 → 15 → 30 dias</strong>.
              </div>
            ) : (
              <div className="u-grid-10">
                {stats.dueTopics.map((item) => (
                  <div
                    key={item.topicId} className="review-agenda-item"
                  >
                    <div>
                      <div className="u-flex-wrap-6 u-mb-4">
                        <span className="tag u-ink-brand">{item.subjectName}</span>
                        <span className="tag">Revisões feitas: {item.reviewCount}</span>
                        {item.overdueDays > 0 && (
                          <span className="tag u-ink-danger">
                            Atrasado há {item.overdueDays}d
                          </span>
                        )}
                      </div>
                      <div className="u-fw700-92">
                        [{item.code}] {item.title}
                      </div>
                    </div>
                    <div className="u-flex-wrap-8">
                      {onOpenStudyLibrary && (
                        <button
                          type="button"
                          className="btn btn-sm"
                          onClick={() => onOpenStudyLibrary(item.subjectId, item.topicId)}
                        >
                          Ver Teoria
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-sm"
                        onClick={() => onGoToQuestions(item.subjectId, item.topicId)}
                      >
                        Fazer Questões
                      </button>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => onMarkTopicReviewedToday(item.topicId)}
                      >
                        <CheckCircle2 size={14} /> Revisado Hoje
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {stats.upcomingTopics.length > 0 && (
            <div className="card u-stack-10">
              <h2 className="u-h-102">
                Próximas Revisões Agendadas ({stats.upcomingTopics.length})
              </h2>
              {stats.upcomingTopics.length > 12 && (
                <p className="u-note-82" style={{ margin: 0 }}>
                  Mostrando as 12 próximas de {stats.upcomingTopics.length} agendadas.
                </p>
              )}
              <div className="u-grid-8">
                {stats.upcomingTopics.slice(0, 12).map((item) => (
                  <div
                    key={item.topicId} className="review-upcoming-item"
                  >
                    <div>
                      <strong>{item.subjectName}</strong> — [{item.code}] {item.title}
                    </div>
                    <span className="tag tabular">
                      Próxima: {new Date(item.nextReviewAt).toLocaleDateString('pt-BR')} (ciclo #{item.reviewCount + 1})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ABA 3: TABELAS DE DECOREBA & FÓRMULAS */}
      {subTab === 'decorebas' && (() => {
        const visibleSheets = showAllCheatSheets
          ? CHEAT_SHEETS
          : CHEAT_SHEETS.filter((cs) => activeSubjectIds.has(cs.subjectId));
        return (
          <div className="u-stack-14">
            <div className="card review-decoreba-bar">
              <span className="u-note-84">
                Mostrando <strong>{visibleSheets.length}</strong> tabela(s) de ouro{' '}
                {showAllCheatSheets ? `(todas as ${cheatSheetSubjectCount} matérias)` : `do concurso ativo (${contestConfig.name.split('—')[0].trim()})`}
              </span>
              <button
                type="button"
                className={`btn btn-sm ${showAllCheatSheets ? 'btn-primary' : ''}`}
                onClick={() => setShowAllCheatSheets((v) => !v)}
              >
                {showAllCheatSheets ? `Só ${contestConfig.name.split('—')[0].trim()}` : `Ver todas as ${cheatSheetSubjectCount} matérias (${CHEAT_SHEETS.length})`}
              </button>
            </div>
            <div className="grid-2">
              {visibleSheets.map((sheet) => (
                <article key={sheet.id} className="card u-stack-10">
                  <span className="tag" style={{ alignSelf: 'flex-start', color: `color-mix(in srgb, ${(SUBJECT_MAP[sheet.subjectId]?.color ?? '#888')} 55%, var(--text))` }}>
                    {SUBJECT_MAP[sheet.subjectId]?.name ?? sheet.subjectId}
                  </span>
                  <h2 className="u-h-105">{sheet.title}</h2>
                  <div className="u-note-82">{sheet.subtitle}</div>
                  <div className="u-grid-8">
                    {sheet.rows.map((r, i) => (
                      <div
                        key={i} className="cheat-row"
                      >
                        <div className="u-between-baseline">
                          <strong className="u-fs-86">{r.label}</strong>
                          <span className="u-brand-800-88 tabular" style={{ overflowWrap: 'anywhere' }}>{r.value}</span>
                        </div>
                        {r.tip && <div className="u-note-78">{r.tip}</div>}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
};
