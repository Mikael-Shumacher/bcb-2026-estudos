/**
 * QA profunda 2 (filho B) — volume/escala + consistência de números.
 * Rodar: esbuild scripts/testes-qa2-escala.ts --bundle --platform=node
 *        --outfile=/tmp/qa2-escala.cjs && TZ=America/Fortaleza node /tmp/qa2-escala.cjs
 *
 * Não repete os cenários de testes-qa-*.ts: aqui é estado sintético de
 * anos de uso (50 mil respostas, 10 mil favoritos/flashcards, 500
 * simulados) com equivalência contra referência ingênua, e o mesmo
 * número calculado por telas/motores diferentes (streak, edital visto,
 * escopo de respostas, revisões devidas, prontidão projetada).
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { BUILTIN_CONTEST_CONFIGS } from '../src/data/contestEngine';
import { computeStudyAnalytics } from '../src/services/analyticsEngine';
import { computeProgression, computeStreakDays } from '../src/services/xpEngine';
import { recommendNextStep } from '../src/services/recommendation';
import { getDueReviews } from '../src/services/reviewQueue';
import {
  aggregateAnswersByTopic,
  isTopicSeen,
} from '../src/services/topicMastery';
import {
  createInitialStudyState,
  mergeStudyStates,
  normalizeStudyState,
  recordSyncMeta,
} from '../src/services/storage';
import type { UserStudyState } from '../src/types';

const ibge = BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'];
const DAY = 86_400_000;
const isoDaysAgo = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
};
const activity = (offset: number, patch: Record<string, number>) =>
  ({
    date: isoDaysAgo(offset),
    questionsAnswered: 0,
    questionsCorrect: 0,
    studyMinutes: 0,
    flashcardsReviewed: 0,
    ...patch,
  }) as UserStudyState['dailyActivity'][string];
const endOfToday = () => {
  const d = new Date();
  d.setHours(23, 59, 0, 0);
  return d.getTime();
};

// ---------------------------------------------------------------------------
// Consistência: mesmo número, fontes diferentes
// ---------------------------------------------------------------------------

describe('consistência streak/dia ativo (Dashboard × Progressão)', () => {
  test('dia só de flashcards conta nos dois e paga o dia ativo', () => {
    const state = createInitialStudyState();
    state.dailyActivity = {
      [isoDaysAgo(0)]: activity(0, { flashcardsReviewed: 5 }),
      [isoDaysAgo(1)]: activity(1, { questionsAnswered: 3 }),
      [isoDaysAgo(2)]: activity(2, { flashcardsReviewed: 2 }),
    };
    const analytics = computeStudyAnalytics(state, ibge);
    const progression = computeProgression(state);
    assert.equal(analytics.streak, 3);
    assert.equal(progression.streakDays, 3);
    assert.equal(progression.activeDays, 3);
    assert.equal(
      progression.breakdown.find((b) => b.id === 'dias-ativos')?.xp,
      60,
      '3 dias ativos × 20 XP (tabela intocada, fonte unificada)'
    );
    assert.equal(computeStreakDays(state.dailyActivity), 3);
  });

  test('streak acima de 365 não é cortado no analytics', () => {
    const state = createInitialStudyState();
    state.dailyActivity = {};
    for (let d = 0; d < 400; d++) {
      state.dailyActivity[isoDaysAgo(d)] = activity(d, { questionsAnswered: 1 });
    }
    assert.equal(computeStudyAnalytics(state, ibge).streak, 400);
    assert.equal(computeProgression(state).streakDays, 400);
  });
});

describe('consistência edital visto (Dashboard × Edital × recomendação)', () => {
  test('tópico só com Revisão marcada é visto em todas as fontes', () => {
    const topic = ibge.subjects[0].topics[0];
    const progress = {
      theoryDone: false,
      videoDone: false,
      reviewDone: true,
      practiceDone: false,
      notes: '',
      nextReviewAt: Date.now() - DAY,
      updatedAt: Date.now() - 2 * DAY,
    };
    assert.equal(isTopicSeen(progress), true);
    const state = createInitialStudyState();
    state.topicProgress = { [topic.id]: progress };
    const analytics = computeStudyAnalytics(state, ibge);
    assert.equal(analytics.editalSeenTopics, 1);
    assert.equal(analytics.bySubject[0].topicsSeen, 1);
    // Fallback derivado da recomendação enxerga o mesmo tópico vencido.
    const rec = recommendNextStep({
      contest: ibge,
      topicProgress: state.topicProgress,
      answers: {},
      trail: null,
    });
    assert.equal(rec.dueReviews.count, 1);
    assert.equal(rec.dueReviews.overdue, 1);
  });
});

describe('consistência escopo de respostas (Painel × recomendação)', () => {
  const answer = (patch: Record<string, unknown>) =>
    ({
      questionId: 'q',
      subjectId: 'portugues',
      topicId: 'pt-3',
      selectedIndex: 0,
      isCorrect: true,
      answeredAt: Date.now() - DAY,
      timeSpentSec: 60,
      ...patch,
    }) as UserStudyState['answers'][string];

  test('100 genéricas antigas (disciplina dentro, tópico fora): mesmo total, sem diagnóstico falso', () => {
    const state = createInitialStudyState();
    state.answers = {};
    for (let i = 0; i < 100; i++) {
      state.answers[`q${i}`] = answer({ questionId: `q${i}`, isCorrect: i < 80 });
    }
    const analytics = computeStudyAnalytics(state, ibge);
    const rec = recommendNextStep({
      contest: ibge,
      topicProgress: {},
      answers: state.answers,
      dueReviews: { count: 0 },
      trail: null,
    });
    assert.equal(analytics.totalAnswered, 100);
    assert.equal(rec.answeredInContest, 100);
    assert.notEqual(rec.principal.regra, 'diagnostico');
  });

  test('disciplina fora, tópico dentro: mesmo total nos dois sentidos', () => {
    const topic = ibge.subjects[0].topics[0];
    const state = createInitialStudyState();
    state.answers = {};
    for (let i = 0; i < 100; i++) {
      state.answers[`q${i}`] = answer({
        questionId: `q${i}`,
        subjectId: 'direito',
        topicId: topic.id,
      });
    }
    assert.equal(computeStudyAnalytics(state, ibge).totalAnswered, 100);
    const rec = recommendNextStep({
      contest: ibge,
      topicProgress: {},
      answers: state.answers,
      dueReviews: { count: 0 },
      trail: null,
    });
    assert.equal(rec.answeredInContest, 100);
    // Atribuída à disciplina dona do tópico no breakdown.
    assert.equal(computeStudyAnalytics(state, ibge).bySubject[0].answered, 100);
  });

  test('resposta com resolvedTopicId de outro concurso conta pelo original (mastery/plano da semana)', () => {
    const topic = ibge.subjects[0].topics[0];
    const agg = aggregateAnswersByTopic(
      {
        q1: {
          topicId: topic.id,
          resolvedTopicId: 'iprev-pt-base-01',
          isCorrect: false,
        },
      },
      new Set(ibge.subjects.flatMap((s) => s.topics.map((t) => t.id)))
    );
    assert.deepEqual(agg.get(topic.id), { total: 1, correct: 0 });
  });
});

describe('consistência revisões devidas (fila × analytics × recomendação)', () => {
  test('flashcard e tópico que vencem hoje mais tarde contam o dia todo', () => {
    const topic = ibge.subjects[0].topics[0];
    const state = createInitialStudyState();
    state.customFlashcards = [
      { id: 'fc1', subjectId: 'portugues', tag: 'x', front: 'f', back: 'b' },
    ];
    state.flashcardProgress = {
      fc1: {
        cardId: 'fc1',
        level: 1,
        nextReviewAt: endOfToday(),
        lastReviewedAt: Date.now() - DAY,
        reviewsCount: 1,
      },
    };
    state.topicProgress = {
      [topic.id]: {
        theoryDone: true,
        videoDone: false,
        reviewDone: false,
        practiceDone: false,
        notes: '',
        nextReviewAt: endOfToday(),
        updatedAt: Date.now() - DAY,
      },
    };
    const queue = getDueReviews(state, Date.now(), {
      subjectIds: ibge.subjects.map((s) => s.id),
    });
    const analytics = computeStudyAnalytics(state, ibge);
    assert.equal(queue.flashcardCount, 1);
    assert.equal(analytics.dueFlashcardsCount, queue.flashcardCount);
    assert.equal(analytics.dueReviewsCount, 1, 'tópico devido hoje (dia local)');
    const rec = recommendNextStep({
      contest: ibge,
      topicProgress: state.topicProgress,
      answers: {},
      trail: null,
    });
    assert.equal(rec.dueReviews.count, 1);
    assert.equal(rec.dueReviews.overdue, 0);
  });
});

describe('consistência prontidão projetada', () => {
  test('projeção usa taxa exata, não o % arredondado da exibição (2/3)', () => {
    const topic = ibge.subjects[0].topics[0];
    const state = createInitialStudyState();
    state.answers = {};
    for (let i = 0; i < 3; i++) {
      state.answers[`q${i}`] = {
        questionId: `q${i}`,
        subjectId: 'portugues',
        topicId: topic.id,
        selectedIndex: 0,
        isCorrect: i < 2,
        answeredAt: Date.now(),
        timeSpentSec: 10,
      };
    }
    const subject = computeStudyAnalytics(state, ibge).bySubject[0];
    assert.equal(subject.accuracy, 67, 'exibição arredonda');
    assert.equal(
      subject.projectedPoints,
      Math.round(subject.examQuestions * (2 / 3) * subject.weight * 10) / 10,
      'projeção não infla com 67%'
    );
  });
});

describe('XP hoje/semana nas fronteiras do dia local', () => {
  test('00h00 de hoje entra; ontem 23h59 só na semana; 7 dias atrás fora', () => {
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);
    const at = (offsetDays: number, hour: number) => {
      const d = new Date(startOfToday);
      d.setDate(d.getDate() - offsetDays);
      d.setHours(hour, 0, 0, 0);
      return d.getTime();
    };
    const state = createInitialStudyState();
    const mk = (id: string, answeredAt: number) => ({
      questionId: id,
      subjectId: 'portugues' as const,
      topicId: 'pt-1',
      difficulty: 'medio' as const,
      selectedIndex: 0,
      isCorrect: true,
      answeredAt,
      timeSpentSec: 10,
    });
    state.answers = {
      hoje: mk('hoje', at(0, 0)),
      ontem: mk('ontem', at(1, 23)),
      seis: mk('seis', at(6, 12)),
      sete: mk('sete', at(7, 12)),
    };
    const progression = computeProgression(state, at(0, 12));
    // medio acertada = 8 XP por questão (tabela intocada).
    assert.equal(progression.todayXp, 8);
    assert.equal(progression.weekXp, 24);
  });
});

// ---------------------------------------------------------------------------
// Equivalência das otimizações (resultado igual, caminho mais barato)
// ---------------------------------------------------------------------------

describe('equivalência analytics passada única × referência ingênua', () => {
  test('fixture pseudo-aleatória determinística confere em todos os agregados', () => {
    let seed = 42;
    const rand = () => {
      seed = (seed * 1103515245 + 12345) % 2147483648;
      return seed / 2147483648;
    };
    const subjects = ibge.subjects;
    const topics = subjects.flatMap((s) => s.topics.map((t) => ({ s, t })));
    const state = createInitialStudyState();
    state.answers = {};
    for (let i = 0; i < 3000; i++) {
      const { s, t } = topics[Math.floor(rand() * topics.length)];
      const wrong = rand() < 0.4;
      state.answers[`q${i}`] = {
        questionId: `q${i}`,
        // 10% com disciplina fora do concurso (conta pelo tópico),
        // 10% com tópico genérico (conta pela disciplina).
        subjectId: rand() < 0.1 ? ('direito' as never) : s.id,
        topicId: rand() < 0.1 ? 'pt-generico' : t.id,
        difficulty: (['facil', 'medio', 'dificil'] as const)[Math.floor(rand() * 3)],
        selectedIndex: 0,
        isCorrect: !wrong,
        answeredAt: Date.now() - Math.floor(rand() * 90) * DAY,
        timeSpentSec: Math.floor(rand() * 180),
        ...(wrong ? { errorReason: 'teoria' as const } : {}),
      };
    }
    const analytics = computeStudyAnalytics(state, ibge);
    // Referência ingênua com a mesma semântica de escopo.
    const subjectIds = new Set(subjects.map((s) => s.id));
    const topicOwner = new Map(topics.map(({ s, t }) => [t.id, s.id]));
    const inScope = Object.values(state.answers).filter(
      (a) => subjectIds.has(a.subjectId) || topicOwner.has(a.topicId)
    );
    assert.equal(analytics.totalAnswered, inScope.length);
    assert.equal(analytics.totalCorrect, inScope.filter((a) => a.isCorrect).length);
    for (const row of analytics.bySubject) {
      const mine = inScope.filter(
        (a) =>
          (subjectIds.has(a.subjectId) ? a.subjectId : topicOwner.get(a.topicId)) ===
          row.subjectId
      );
      assert.equal(row.answered, mine.length, row.subjectId);
      assert.equal(row.correct, mine.filter((a) => a.isCorrect).length, row.subjectId);
      const timed = mine.filter((a) => a.timeSpentSec > 0);
      assert.equal(
        row.avgTimeSec,
        timed.length
          ? Math.round(timed.reduce((acc, a) => acc + a.timeSpentSec, 0) / timed.length)
          : 0,
        row.subjectId
      );
    }
    for (const row of analytics.accuracyByDifficulty) {
      const subset = inScope.filter((a) => (a.difficulty ?? 'medio') === row.difficulty);
      assert.equal(row.answered, subset.length, row.difficulty);
      assert.equal(row.correct, subset.filter((a) => a.isCorrect).length, row.difficulty);
    }
    const wrongWithReason = inScope.filter((a) => !a.isCorrect && a.errorReason);
    assert.equal(
      analytics.errorReasonStats.find((r) => r.reason === 'teoria')?.count,
      wrongWithReason.length
    );
  });

  test('memo da agregação por tópico: cópia isolada, referência nova recalcula', () => {
    const topicIds = new Set(ibge.subjects.flatMap((s) => s.topics.map((t) => t.id)));
    const topic = ibge.subjects[0].topics[0];
    const answers = {
      q1: { topicId: topic.id, isCorrect: true },
    };
    const first = aggregateAnswersByTopic(answers, topicIds);
    first.get(topic.id)!.total = 999;
    const second = aggregateAnswersByTopic(answers, topicIds);
    assert.equal(second.get(topic.id)?.total, 1, 'mutar o retorno não envenena o cache');
    const changed = { ...answers, q2: { topicId: topic.id, isCorrect: false } };
    assert.equal(aggregateAnswersByTopic(changed, topicIds).get(topic.id)?.total, 2);
  });

  test('fila: ordem e contagens iguais à referência (ordenação ingênua)', () => {
    const state = createInitialStudyState();
    const now = Date.now();
    state.answers = {};
    state.questionReview = {};
    for (let i = 0; i < 200; i++) {
      const id = `q-${String(i).padStart(3, '0')}`;
      state.answers[id] = {
        questionId: id,
        subjectId: 'portugues',
        topicId: 'pt-1',
        selectedIndex: 1,
        isCorrect: false,
        answeredAt: now - 20 * DAY,
        timeSpentSec: 30,
      };
      state.questionReview[id] = {
        questionId: id,
        stage: i % 4,
        nextReviewAt: now - (i % 10) * DAY,
        lastReviewedAt: now - 20 * DAY,
        reviewsCount: 1,
        lapses: 0,
        updatedAt: now - 20 * DAY,
      };
    }
    const due = getDueReviews(state, now, { subjectIds: ['portugues'], limit: 30 });
    assert.equal(due.total, 200);
    assert.equal(due.questionCount, 200);
    assert.equal(due.items.length, 30);
    const sorted = [...due.items].sort(
      (a, b) =>
        b.overdueDays - a.overdueDays ||
        a.dueAt - b.dueAt ||
        (a.id < b.id ? -1 : 1)
    );
    assert.deepEqual(
      due.items.map((i) => i.id),
      sorted.map((i) => i.id)
    );
    assert.equal(due.overdueCount + due.dueTodayCount, due.total);
  });
});

describe('equivalência normalização/merge/recordSyncMeta', () => {
  test('registro já saneado é reusado; corrompido é saneado sem mutar a entrada', () => {
    const sane = {
      questionId: 'q1',
      subjectId: 'portugues',
      topicId: 'pt-1',
      selectedIndex: 0,
      isCorrect: true,
      answeredAt: Date.now() - DAY,
      timeSpentSec: 30,
      attempts: 2,
      everCorrect: true,
    };
    const futureReview = {
      questionId: 'q2',
      stage: 0,
      nextReviewAt: Date.now() + DAY,
      lastReviewedAt: Date.now() + 365 * DAY,
      reviewsCount: 1,
      lapses: 0,
      updatedAt: Date.now() + 365 * DAY,
    };
    const normalized = normalizeStudyState({
      answers: { q1: sane },
      questionReview: { q2: futureReview },
    } as never);
    assert.equal(normalized.answers.q1, sane, 'reuso por referência');
    assert.ok(normalized.questionReview!.q2.updatedAt <= Date.now() + 60_000);
    assert.equal(
      futureReview.updatedAt > Date.now() + 300 * DAY,
      true,
      'entrada não mutada pelo clamp'
    );
    const corrupt = normalizeStudyState({
      answers: {
        q1: { ...sane, isCorrect: 'false', attempts: 'muitas' },
      },
    } as never);
    assert.equal(corrupt.answers.q1.isCorrect, false);
    assert.equal(corrupt.answers.q1.attempts, undefined);
  });

  test('recordSyncMeta: coleções intocadas não custam nem carimbam; mudança carimba só o item', () => {
    const prev = createInitialStudyState();
    prev.favorites = ['q1', 'q2'];
    const untouched = { ...prev, updatedAt: Date.now() };
    assert.equal(recordSyncMeta(prev, untouched, 'dev1'), untouched);
    const toggled = { ...prev, favorites: ['q1', 'q2', 'q3'] };
    const stamped = recordSyncMeta(prev, toggled, 'dev1', 123456);
    assert.equal(stamped.syncPresenceAt?.['favorites:q3'], 123456);
    assert.equal(stamped.syncPresenceAt?.['favorites:q1'], undefined);
  });
});

// ---------------------------------------------------------------------------
// Escala: anos de uso
// ---------------------------------------------------------------------------

function bigState(): UserStudyState {
  const subjects = ibge.subjects;
  const topics = subjects.flatMap((s) => s.topics.map((t) => ({ s, t })));
  const now = Date.now();
  const state = createInitialStudyState();
  state.activeContestId = ibge.id;
  state.updatedAt = now;
  state.answers = {};
  for (let i = 0; i < 50_000; i++) {
    const { s, t } = topics[i % topics.length];
    const wrong = i % 3 === 0;
    state.answers[`q-${i}`] = {
      questionId: `q-${i}`,
      subjectId: s.id,
      topicId: t.id,
      resolvedTopicId: t.id,
      difficulty: (['facil', 'medio', 'dificil'] as const)[i % 3],
      selectedIndex: 0,
      isCorrect: !wrong,
      answeredAt: now - ((i % 1500) + 1) * DAY,
      timeSpentSec: 60,
      attempts: 1 + (i % 3),
      ...(wrong ? { errorReason: 'teoria' as const } : { everCorrect: true }),
    };
  }
  state.favorites = Array.from({ length: 10_000 }, (_, i) => `q-${i}`);
  state.customFlashcards = Array.from({ length: 10_000 }, (_, i) => ({
    id: `fc-${i}`,
    subjectId: subjects[i % subjects.length].id,
    tag: 'x',
    front: `f${i}`,
    back: `b${i}`,
    isCustom: true,
  }));
  state.flashcardProgress = {};
  for (let i = 0; i < 10_000; i++) {
    state.flashcardProgress[`fc-${i}`] = {
      cardId: `fc-${i}`,
      level: i % 5,
      nextReviewAt: now - ((i % 30) - 5) * DAY,
      lastReviewedAt: now - (i % 60) * DAY,
      reviewsCount: 1 + (i % 10),
      easeFactor: 2.5,
      intervalDays: 3,
    };
  }
  state.questionReview = {};
  for (let i = 0; i < 50_000; i += 3) {
    state.questionReview[`q-${i}`] = {
      questionId: `q-${i}`,
      stage: i % 4,
      nextReviewAt: now - ((i % 20) - 2) * DAY,
      lastReviewedAt: now - 10 * DAY,
      reviewsCount: 1,
      lapses: 0,
      updatedAt: now - 10 * DAY,
    };
  }
  state.simulados = Array.from({ length: 500 }, (_, i) => ({
    id: `sim-${i}`,
    title: `S${i}`,
    mode: 'completo_80' as const,
    contestId: ibge.id,
    createdAt: now - i * 2 * DAY,
    durationSec: 3600,
    totalQuestions: 60,
    geraisCorrect: 20,
    geraisTotal: 30,
    especificosCorrect: 20,
    especificosTotal: 30,
    score: 40,
    maxScore: 60,
    passedCutoff: true,
    bySubject: {
      portugues: { correct: 10, total: 15 },
      rlm: { correct: 10, total: 15 },
      ibge_tecnicos: { correct: 20, total: 30 },
    },
  })) as UserStudyState['simulados'];
  state.topicProgress = {};
  for (const { t } of topics) {
    state.topicProgress[t.id] = {
      theoryDone: true,
      videoDone: true,
      reviewDone: true,
      practiceDone: true,
      notes: '',
      reviewCount: 2,
      nextReviewAt: now - DAY,
      updatedAt: now - 2 * DAY,
    };
  }
  state.dailyActivity = {};
  for (let d = 0; d < 1825; d++) {
    state.dailyActivity[isoDaysAgo(d)] = activity(d, {
      questionsAnswered: 30,
      questionsCorrect: 20,
      studyMinutes: 90,
      flashcardsReviewed: 10,
    });
  }
  state.customQuestions = Array.from({ length: 10_000 }, (_, i) => ({
    id: `cq-${i}`,
    subjectId: subjects[i % subjects.length].id,
    topicId: topics[i % topics.length].t.id,
    statement: `Enunciado ${i}`,
    options: ['a', 'b', 'c', 'd'],
    correctIndex: 0,
    explanation: 'exp',
    difficulty: 'medio' as const,
  })) as UserStudyState['customQuestions'];
  state.questionNotes = {};
  for (let i = 0; i < 10_000; i++) state.questionNotes[`q-${i}`] = `nota ${i}`;
  return state;
}

describe('escala: 50 mil respostas, 10 mil favoritos/flashcards, 500 simulados', () => {
  test('caminhos de abertura/render e merge sem explosão quadrática', () => {
    const state = bigState();
    const clone = JSON.parse(JSON.stringify(state)) as UserStudyState;
    // Teto generoso anti-quadrático (VM compartilhada varia muito);
    // os tempos medidos vão para o log p/ acompanhamento.
    const BUDGET_MS = 5_000;
    const timed = <T,>(label: string, fn: () => T): T => {
      const start = performance.now();
      const out = fn();
      const elapsed = performance.now() - start;
      console.log(`[escala] ${label}: ${elapsed.toFixed(0)}ms`);
      assert.ok(elapsed < BUDGET_MS, `${label} estourou ${BUDGET_MS}ms: ${elapsed}ms`);
      return out;
    };

    const normalized = timed('normalizeStudyState', () => normalizeStudyState(state));
    assert.equal(Object.keys(normalized.answers).length, 50_000);

    const merged = timed('mergeStudyStates (mesmo estado)', () =>
      mergeStudyStates(state, clone)
    );
    assert.equal(Object.keys(merged.answers).length, 50_000);
    assert.equal(merged.favorites.length, 10_000);
    assert.equal(merged.simulados.length, 500);
    // Merge do mesmo estado não inventa nem perde resposta.
    assert.deepEqual(merged.answers['q-123'], state.answers['q-123']);

    const analytics = timed('computeStudyAnalytics', () =>
      computeStudyAnalytics(normalized, ibge)
    );
    assert.equal(analytics.totalAnswered, 50_000);
    assert.equal(analytics.streak, 1825);

    const progression = timed('computeProgression', () => computeProgression(normalized));
    assert.equal(progression.streakDays, analytics.streak);
    assert.ok(progression.totalXp > 0);

    const due = timed('getDueReviews (limit 30)', () =>
      getDueReviews(normalized, Date.now(), {
        subjectIds: ibge.subjects.map((s) => s.id),
        limit: 30,
      })
    );
    assert.ok(due.total > 10_000);
    assert.equal(due.items.length, 30);
    assert.equal(due.questionCount + due.flashcardCount, due.total);

    const rec = timed('recommendNextStep', () =>
      recommendNextStep({
        contest: ibge,
        topicProgress: normalized.topicProgress,
        answers: normalized.answers,
        dueReviews: { count: due.total, overdue: due.overdueCount },
        todayQuestions: analytics.todayQuestions,
        dailyGoalQuestions: normalized.dailyGoalQuestions,
      })
    );
    assert.equal(rec.answeredInContest, 50_000);

    const meta = timed('recordSyncMeta (1 resposta nova)', () =>
      recordSyncMeta(
        normalized,
        {
          ...normalized,
          answers: {
            ...normalized.answers,
            'q-0': { ...normalized.answers['q-0'], answeredAt: Date.now() },
          },
        },
        'dev1'
      )
    );
    assert.ok(meta);
  });
});
