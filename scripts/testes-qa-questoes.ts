/**
 * QA adversarial (rodada PR#21) — seleção/inéditas, análise/corte,
 * fila espaçada, mastery, XP e caderno de erros.
 * Rodar: esbuild /tmp/qa-questoes-testes.ts --bundle --platform=node
 *        --outfile=/tmp/qa-questoes-testes.cjs && TZ=America/New_York node /tmp/qa-questoes-testes.cjs
 * (TZ com horário de verão exercita a virada de dia da fila.)
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { BUILTIN_CONTEST_CONFIGS } from '../src/data/contestEngine';
import {
  buildSimuladoQuestions,
  getExclusiveSimuladosForContest,
  pickExclusiveExam,
  queryQuestionPage,
  questionModelKey,
  type ExclusiveExam,
  type QuestionFilter,
} from '../src/data/questionEngine';
import { createInitialStudyState } from '../src/services/storage';
import {
  computeProgression,
  formatXpNumber,
  getPatenteLadder,
  patenteForXp,
  questionXpOf,
} from '../src/services/xpEngine';
import {
  applyAnswerToReviewQueue,
  applyReviewResult,
  getDueReviews,
  localDayDiff,
  normalizeQuestionReview,
  previewQuestionReviewOutcome,
} from '../src/services/reviewQueue';
import { evaluateCutoff, readStoredCutoff } from '../src/services/cutoff';
import { analyzeSimulado, buildReviewNext } from '../src/services/simuladoAnalysis';
import { computeStudyAnalytics } from '../src/services/analyticsEngine';
import {
  aggregateAnswersByTopic,
  computeTopicMastery,
} from '../src/services/topicMastery';
import type { AnswerRecord, Question, SimuladoRecord, UserStudyState } from '../src/types';

const ibge = BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'];
const bcb = BUILTIN_CONTEST_CONFIGS['bcb-2026'];
const iprev = BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'];
const NOW = new Date(2027, 0, 15, 12, 0, 0).getTime();
const DAY = 24 * 60 * 60 * 1000;

const metaOf = (cfg: typeof ibge) => ({
  id: cfg.id,
  name: cfg.name,
  banca: cfg.banca,
  totalQuestions: cfg.totalQuestions,
  generalQuestions: cfg.generalQuestions,
  specificQuestions: cfg.specificQuestions,
});

function answer(partial: Partial<AnswerRecord>): AnswerRecord {
  return {
    questionId: 'q1',
    subjectId: 'portugues',
    topicId: 'pt-1',
    selectedIndex: 1,
    isCorrect: false,
    answeredAt: NOW - DAY,
    timeSpentSec: 30,
    attempts: 1,
    ...partial,
  };
}

describe('seleção por concurso e filtros combinados', () => {
  const filter = (partial: Partial<QuestionFilter>): QuestionFilter => ({
    subjectId: 'all',
    topicId: 'all',
    difficulty: 'all',
    source: 'all',
    status: 'all',
    search: '',
    page: 0,
    pageSize: 10,
    contestId: bcb.id,
    ...partial,
  });

  test('filtro de fonte enxerga o banco inteiro (prova_real/gerada nas folhas curadas)', () => {
    const all = queryQuestionPage(filter({ pageSize: 100000 }), {}, [], [], bcb.subjects);
    const bySource = new Map<string, number>();
    all.items.forEach((q) => bySource.set(q.source, (bySource.get(q.source) ?? 0) + 1));
    for (const source of ['curada', 'gerada', 'prova_real'] as const) {
      const page = queryQuestionPage(filter({ source }), {}, [], [], bcb.subjects);
      assert.equal(page.totalMatched, bySource.get(source), source);
      assert.ok(page.items.every((q) => q.source === source));
    }
    const ibgeGerada = queryQuestionPage(
      filter({ contestId: ibge.id, source: 'gerada' }),
      {},
      [],
      [],
      ibge.subjects
    );
    assert.equal(ibgeGerada.totalMatched, 28);
  });

  test('busca sem acento, página negativa e filtros combinados', () => {
    const sem = queryQuestionPage(filter({ contestId: ibge.id, search: 'funcao' }), {}, [], [], ibge.subjects);
    const com = queryQuestionPage(filter({ contestId: ibge.id, search: 'função' }), {}, [], [], ibge.subjects);
    assert.ok(sem.totalMatched > 0);
    assert.equal(sem.totalMatched, com.totalMatched);
    const neg = queryQuestionPage(filter({ contestId: ibge.id, page: -1 }), {}, [], [], ibge.subjects);
    assert.equal(neg.items.length, 10);
    assert.equal(neg.totalMatched, neg.totalInBank); // banco visível (quarentena fora)
    const combo = queryQuestionPage(
      filter({ source: 'prova_real', difficulty: 'dificil', banca: 'fgv' }),
      {},
      [],
      [],
      bcb.subjects
    );
    assert.ok(combo.items.every((q) => q.source === 'prova_real' && q.difficulty === 'dificil'));
  });

  test('caderno de erros inclui inédita errada; banco de treino não', () => {
    const exam = getExclusiveSimuladosForContest(ibge.id)[0];
    const q = exam.questions[0];
    const answered = { [q.id]: { isCorrect: false } };
    const wrong = queryQuestionPage(
      filter({ contestId: ibge.id, status: 'wrong' }),
      answered,
      [],
      [],
      ibge.subjects
    );
    assert.deepEqual(wrong.items.map((item) => item.id), [q.id]);
    const all = queryQuestionPage(
      filter({ contestId: ibge.id, search: q.id }),
      answered,
      [],
      [],
      ibge.subjects
    );
    assert.equal(all.totalMatched, 0, 'inédita fora do treino');
  });

  test('distribuição oficial meio/rápido IBGE/BCB/IPREV, 5 alternativas, sem duplicar', () => {
    const expected: Record<string, Record<string, number>> = {
      'ibge-apm-2026:meio_40': { portugues: 8, rlm: 7, ibge_tecnicos: 15 },
      'ibge-apm-2026:rapido_20': { portugues: 4, rlm: 4, ibge_tecnicos: 7 },
      'iprev-ma-2026:meio_40': {
        portugues: 3, rlm: 3, historia_geo_ma: 2, tecnologia: 2,
        direito: 4, previdenciario: 4, orcamentaria_financeira: 4, gestao_pessoas: 3,
      },
    };
    for (const cfg of [ibge, bcb, iprev]) {
      for (const mode of ['meio_40', 'rapido_20'] as const) {
        const qs = buildSimuladoQuestions(mode, [], undefined, cfg.subjects, metaOf(cfg), undefined, []);
        const by: Record<string, number> = {};
        qs.forEach((q) => (by[q.subjectId] = (by[q.subjectId] ?? 0) + 1));
        const want = expected[`${cfg.id}:${mode}`];
        if (want) assert.deepEqual(by, want, `${cfg.id} ${mode}`);
        assert.ok(qs.every((q) => q.options.length === 5), `${cfg.id} ${mode} opções`);
        assert.equal(new Set(qs.map((q) => q.id)).size, qs.length, 'ids únicos');
        const keys = qs.map(questionModelKey);
        for (let i = 1; i < keys.length; i++) assert.notEqual(keys[i], keys[i - 1], 'modelo vizinho');
      }
    }
    // BCB meio: blocos oficiais escalados exatos (15 gerais + 25 específicos)
    const bcbMeio = buildSimuladoQuestions('meio_40', [], undefined, bcb.subjects, metaOf(bcb), undefined, []);
    const gerais = new Set(bcb.subjects.filter((s) => s.module === 'gerais').map((s) => s.id));
    assert.equal(bcbMeio.filter((q) => gerais.has(q.subjectId)).length, 15);
    assert.equal(bcbMeio.length, 40);
  });

  test('mesma questão sob dois tópicos entra uma vez só no simulado', () => {
    const cfg = BUILTIN_CONTEST_CONFIGS['tj-ma-tecnico'];
    const base = {
      subjectId: 'portugues',
      statement: 'Enunciado idêntico de teste QA?',
      options: ['a', 'b', 'c', 'd', 'e'],
      correctIndex: 0,
      explanation: 'x',
      difficulty: 'medio',
      source: 'propria',
      banca: 'Própria',
      topicTitle: 'T',
    } as unknown as Question;
    const customs = [
      { ...base, id: 'c1', topicId: 'pt-1' },
      { ...base, id: 'c2', topicId: 'pt-2', correctIndex: 1 },
    ];
    const qs = buildSimuladoQuestions('materia', customs, 'portugues', cfg.subjects, metaOf(cfg), undefined, []);
    assert.deepEqual(qs.filter((q) => q.id.startsWith('c')).map((q) => q.id), ['c1']);
    assert.equal(qs.length, 20);
  });

  test('pool fino entrega o que tem sem duplicar; empréstimo fecha o total', () => {
    const subject = (id: string, n: number) =>
      ({ id, name: id, shortName: id, module: 'gerais', weight: 1, examQuestions: n, maxPoints: n, color: '#000', topics: [] }) as never;
    const thin = buildSimuladoQuestions(
      'completo_80', [], undefined, [subject('fisica', 10)],
      { id: 'custom-x', name: 'X', banca: 'B', totalQuestions: 200, generalQuestions: 200, specificQuestions: 0 },
      undefined, []
    );
    assert.ok(thin.length > 0 && thin.length < 200);
    assert.equal(new Set(thin.map((q) => q.id)).size, thin.length);
    const borrowed = buildSimuladoQuestions(
      'completo_80', [], undefined, [subject('ingles', 10), subject('fisica', 10)],
      { id: 'custom-y', name: 'Y', banca: 'B', totalQuestions: 20, generalQuestions: 20, specificQuestions: 0 },
      undefined, []
    );
    assert.equal(borrowed.length, 20, 'empréstimo da outra disciplina fecha 20');
  });
});

describe('inéditas: rotação e histórico parcial/corrompido', () => {
  const exams: ExclusiveExam[] = ['A', 'B'].map((letter) => ({
    id: `caderno-${letter.toLowerCase()}`,
    title: `Caderno Inédito — Versão ${letter}`,
    questions: [],
  }));

  test('prefixo não marca caderno errado; histórico corrompido não quebra', () => {
    assert.equal(
      pickExclusiveExam(exams, ['Caderno Inédito — Versão AA (60 questões)']).exam.id,
      'caderno-a'
    );
    assert.equal(
      pickExclusiveExam(exams, [null, undefined, 42] as never).exam.id,
      'caderno-a'
    );
    assert.equal(
      pickExclusiveExam([{ id: 'vazio', title: '', questions: [] }, ...exams], ['qualquer']).exam.id,
      'vazio'
    );
  });

  test('esgotar reutiliza o mais antigo; parcial pula os feitos', () => {
    const seen = [
      'Caderno Inédito — Versão B (60 questões)',
      'Caderno Inédito — Versão A (60 questões)',
      'Caderno Inédito — Versão B (60 questões)',
    ];
    const picked = pickExclusiveExam(exams, seen);
    assert.equal(picked.exam.id, 'caderno-a');
    assert.equal(picked.reused, true);
    for (const cfg of [ibge, bcb, iprev]) {
      const pool = getExclusiveSimuladosForContest(cfg.id);
      assert.ok(pool.length >= 2, cfg.id);
      for (const exam of pool) {
        assert.equal(exam.questions.length, cfg.totalQuestions, exam.title);
        for (const subj of cfg.subjects) {
          // IPREV: edital só divulga o bloco (examQuestions = 0); a
          // distribuição do caderno é escolha do app, conferida à parte.
          if (subj.examQuestions > 0) {
            assert.equal(
              exam.questions.filter((q) => q.subjectId === subj.id).length,
              subj.examQuestions,
              `${exam.title} ${subj.id}`
            );
          }
        }
      }
      const completo = buildSimuladoQuestions('completo_80', [], undefined, cfg.subjects, metaOf(cfg), [], []);
      assert.equal(completo.length, cfg.totalQuestions);
      assert.ok(completo.every((q) => q.simuladoOnly), 'completo é inédito');
    }
  });
});

describe('análise e corte nas bordas exatas', () => {
  test('IBGE 18 + 1/disciplina; BCB 15/25; IPREV média 6,00', () => {
    const ibgeAt = (pt: number, rlm: number, tec: number) =>
      evaluateCutoff({
        contest: ibge, mode: 'completo_80', totalQuestions: 60,
        geraisCorrect: pt + rlm, geraisTotal: 30, especificosCorrect: tec, especificosTotal: 30,
        bySubjectCorrect: {
          portugues: { correct: pt, total: 15 },
          rlm: { correct: rlm, total: 15 },
          ibge_tecnicos: { correct: tec, total: 30 },
        },
      }).passed;
    assert.equal(ibgeAt(1, 1, 16), true, '18 exatos com 1 por disciplina');
    assert.equal(ibgeAt(1, 1, 15), false, '17 no total');
    assert.equal(ibgeAt(0, 2, 16), false, '18 mas zerado numa disciplina');
    const bcbAt = (g: number, e: number) =>
      evaluateCutoff({
        contest: bcb, mode: 'completo_80', totalQuestions: 80,
        geraisCorrect: g, geraisTotal: 30, especificosCorrect: e, especificosTotal: 50,
      }).passed;
    assert.equal(bcbAt(15, 25), true);
    assert.equal(bcbAt(14, 25), false);
    assert.equal(bcbAt(15, 24), false);
    const iprevAt = (g: number, e: number) =>
      evaluateCutoff({
        contest: iprev, mode: 'completo_80', totalQuestions: 50,
        geraisCorrect: g, geraisTotal: 20, especificosCorrect: e, especificosTotal: 30,
      });
    assert.equal(iprevAt(12, 18).grade10, 6);
    assert.equal(iprevAt(12, 18).passed, true, '6,00 exatos');
    assert.equal(iprevAt(0, 27).passed, true, 'sem mínimo por bloco');
    assert.equal(iprevAt(12, 17).passed, false);
    assert.equal(iprevAt(12, 17).missingQuestionsBestCase, 1);
  });

  test('NaN e acerto acima do total não vazam p/ a leitura', () => {
    const nan = evaluateCutoff({
      contest: iprev, mode: 'completo_80', totalQuestions: 50,
      geraisCorrect: NaN, geraisTotal: 20, especificosCorrect: 0, especificosTotal: 30,
    });
    assert.equal(nan.grade10, 0);
    assert.ok(!nan.summary.includes('NaN'));
    const over = evaluateCutoff({
      contest: bcb, mode: 'completo_80', totalQuestions: 80,
      geraisCorrect: 99, geraisTotal: 30, especificosCorrect: 25, especificosTotal: 50,
    });
    assert.equal(over.checks[0].achieved, 30);
  });

  const record = (partial: Partial<SimuladoRecord>): SimuladoRecord => ({
    id: 'sim-1', title: 'Simulado IBGE', mode: 'completo_80', createdAt: NOW,
    durationSec: 0, totalQuestions: 60, geraisCorrect: 15, geraisTotal: 30,
    especificosCorrect: 3, especificosTotal: 30, score: 18, maxScore: 60,
    passedCutoff: false, contestId: ibge.id,
    bySubject: {
      portugues: { correct: 15, total: 15 },
      rlm: { correct: 0, total: 15 },
      ibge_tecnicos: { correct: 3, total: 30 },
    },
    ...partial,
  });

  test('detalhe parcial não decide corte; completo manda nos agregados', () => {
    const partial = analyzeSimulado(
      record({
        questionDetails: [{
          questionId: 'a', subjectId: 'portugues', topicId: 't1', topicTitle: 'T1',
          module: 'gerais', weight: 1, selectedIndex: 0, correctIndex: 0, isCorrect: true,
        }],
      }),
      ibge
    );
    assert.equal(partial.totalQuestions, 60);
    assert.equal(partial.correct, 18);
    assert.equal(partial.cutoff.passed, false, 'rlm zerado nos agregados');
    assert.equal(partial.time.source, 'ausente', 'tempo zero/ausente honesto');
    assert.equal(partial.time.avgPerQuestionSec, null);

    const full = analyzeSimulado(
      record({
        geraisCorrect: 0, especificosCorrect: 0, score: 0, bySubject: {},
        questionDetails: Array.from({ length: 60 }, (_, i) => ({
          questionId: `q${i}`,
          subjectId: (i < 15 ? 'portugues' : i < 30 ? 'rlm' : 'ibge_tecnicos') as never,
          topicId: `t${i}`, topicTitle: `T${i}`,
          module: (i < 30 ? 'gerais' : 'especificos') as never,
          weight: 1, selectedIndex: 0, correctIndex: 0, isCorrect: true,
        })),
      }),
      ibge
    );
    assert.equal(full.correct, 60);
    assert.equal(full.cutoff.passed, true);
  });

  test('isCorrect inconsistente com a seleção é derivado; bySubject inventado é null', () => {
    const blank = analyzeSimulado(
      record({
        totalQuestions: 1, geraisCorrect: 0, geraisTotal: 1, especificosCorrect: 0, especificosTotal: 0,
        bySubject: {},
        questionDetails: [{
          questionId: 'a', subjectId: 'portugues', topicId: 't1', topicTitle: 'T1',
          module: 'gerais', weight: 1, selectedIndex: null, correctIndex: 0, isCorrect: true,
        }],
      }),
      ibge
    );
    assert.equal(blank.correct, 0);
    assert.equal(blank.blank, 1);
    const invented = readStoredCutoff(
      record({
        geraisCorrect: 9, especificosCorrect: 9,
        bySubject: {
          portugues: { correct: 1, total: 15 },
          rlm: { correct: 1, total: 15 },
          ibge_tecnicos: { correct: 1, total: 30 },
        },
      }),
      ibge
    );
    assert.equal(invented.passed, null);
    assert.equal(invented.reason, 'dados-inconsistentes');
    assert.deepEqual(buildReviewNext(blank, null, { maxReviewTopics: -1 }), []);
  });

  test('analytics: projeção pelo corte oficial, tendência do concurso, tempo zero', () => {
    for (const cfg of [ibge, iprev]) {
      const state = createInitialStudyState();
      state.contests = [cfg] as never;
      state.answers = {};
      cfg.subjects.forEach((subj) => {
        for (let k = 0; k < 10; k++) {
          state.answers[`${subj.id}-${k}`] = answer({
            questionId: `${subj.id}-${k}`, subjectId: subj.id,
            topicId: subj.topics[0]?.id ?? 't', timeSpentSec: 0,
          });
        }
      });
      state.simulados = [{
        id: 'other', title: 'BCB', mode: 'completo_80', createdAt: NOW, durationSec: 1,
        totalQuestions: 80, geraisCorrect: 30, geraisTotal: 30,
        especificosCorrect: 50, especificosTotal: 50, score: 90, maxScore: 90,
        passedCutoff: true, bySubject: {}, contestId: 'bcb-2026',
      }];
      const analytics = computeStudyAnalytics(state, cfg);
      assert.equal(analytics.accuracy, 0);
      assert.equal(analytics.projectedCutoffPass, false, `${cfg.id} 0% não está acima do corte`);
      assert.equal(analytics.avgTimeSec, 0, 'sem medição, sem média fabricada');
      assert.equal(analytics.dueFlashcardsCount, 0, 'cartão nunca visto não está vencido');
      assert.deepEqual(analytics.simuladoTrend, [], 'tendência só do concurso ativo');
    }
    // IPREV sem questões/disciplina no edital: projeção distribui o
    // bloco e 100% de acerto projeta 20+30, acima do corte.
    const state = createInitialStudyState();
    state.contests = [iprev] as never;
    state.answers = {};
    iprev.subjects.forEach((subj) => {
      for (let k = 0; k < 10; k++) {
        state.answers[`${subj.id}-${k}`] = answer({
          questionId: `${subj.id}-${k}`, subjectId: subj.id,
          topicId: subj.topics[0]?.id ?? 't', isCorrect: true,
        });
      }
    });
    const analytics = computeStudyAnalytics(state, iprev);
    assert.equal(analytics.projectedGeraisHits, 20);
    assert.equal(analytics.projectedEspecificosHits, 30);
    assert.equal(analytics.projectedCutoffPass, true);
  });
});

describe('fila espaçada 1/3/7/15', () => {
  test('virada de dia com horário de verão vence no dia seguinte', () => {
    // America/New_York: 2027-03-14 spring-forward, 2027-11-07 fall-back.
    for (const t of [new Date(2027, 2, 13, 23, 30).getTime(), new Date(2027, 10, 7, 0, 30).getTime()]) {
      const state = createInitialStudyState();
      state.answers = { q1: answer({ answeredAt: t }) };
      const out = applyAnswerToReviewQueue(state, { questionId: 'q1', isCorrect: false }, t);
      const rec = out.questionReview?.q1;
      assert.ok(rec, 'entrada materializada mesmo sem questionReview prévio');
      assert.equal(localDayDiff(rec.nextReviewAt, t), 1, new Date(t).toString());
      assert.equal(getDueReviews(out, t).total, 0, 'nunca vence no dia do erro');
    }
  });

  test('escada, acerto antecipado, erro no degrau final e dominada reaberta', () => {
    const state = createInitialStudyState();
    state.answers = { q1: answer({ isCorrect: true, answeredAt: NOW - 15 * DAY }) };
    state.questionReview = {
      q1: { questionId: 'q1', stage: 3, nextReviewAt: NOW, lastReviewedAt: NOW - 15 * DAY, reviewsCount: 3, lapses: 0, updatedAt: NOW - 15 * DAY },
    };
    const question = { id: 'q1', subjectId: 'portugues', topicId: 'pt-1', difficulty: 'medio', correctIndex: 0, options: ['a', 'b'] } as unknown as Question;
    // Erro no degrau de 15 dias reseta p/ 1 dia com lapse.
    const reset = applyReviewResult(state, { kind: 'question', question, selectedIndex: 1 }, NOW);
    assert.equal(reset.questionReview?.q1.stage, 0);
    assert.equal(reset.questionReview?.q1.lapses, 1);
    assert.equal(localDayDiff(reset.questionReview!.q1.nextReviewAt, NOW), 1);
    // Repetir o erro no mesmo dia é no-op (não infla attempts/atividade).
    const repeated = applyReviewResult(reset, { kind: 'question', question, selectedIndex: 1 }, NOW + 3600e3);
    assert.equal(repeated, reset);
    // Acerto no degrau final domina; erro posterior reabre.
    const mastered = applyReviewResult(state, { kind: 'question', question, selectedIndex: 0 }, NOW);
    assert.ok(mastered.questionReview?.q1.masteredAt);
    assert.equal(getDueReviews(mastered, NOW + 30 * DAY).masteredQuestionCount, 1);
    const reopened = applyAnswerToReviewQueue(mastered, { questionId: 'q1', isCorrect: false }, NOW + DAY);
    assert.equal(reopened.questionReview?.q1.stage, 0);
    assert.equal(reopened.questionReview?.q1.masteredAt, undefined);
    assert.equal(reopened.questionReview?.q1.lapses, 1);
    // Acerto antecipado não avança.
    const early = previewQuestionReviewOutcome(reset, 'q1', true, NOW);
    assert.equal(early.advanced, false);
    assert.equal(early.stage, 0);
  });

  test('registro corrompido na fila e questionId divergente na normalização', () => {
    const state = createInitialStudyState();
    state.answers = { q1: answer({}) };
    state.questionReview = {
      q1: { questionId: 'q1', stage: 99, nextReviewAt: NaN, lastReviewedAt: 0, reviewsCount: 0, lapses: 0, updatedAt: NOW },
    } as never;
    state.customFlashcards = [{ id: 'fc-x', subjectId: 'portugues', front: 'f', back: 'b' }] as never;
    state.flashcardProgress = {
      'fc-x': { cardId: 'fc-x', level: 0, nextReviewAt: NaN, lastReviewedAt: 0, reviewsCount: 1 },
    } as never;
    const due = getDueReviews(state, NOW);
    assert.equal(due.flashcardCount, 0);
    assert.ok(due.items.every((item) => item.stage <= 3 && Number.isFinite(item.dueAt)));
    const normalized = normalizeQuestionReview(
      { chave: answer({ questionId: 'outra' }) },
      undefined
    );
    assert.equal(normalized.chave.questionId, 'chave');
  });
});

describe('mastery original × resolvido', () => {
  test('conta uma vez e não perde crédito ao trocar de concurso', () => {
    const answers = [{ topicId: 'pt-1', resolvedTopicId: 'ibge-rec-pt-01', isCorrect: true }];
    const both = aggregateAnswersByTopic(answers, new Set(['pt-1', 'ibge-rec-pt-01']));
    assert.deepEqual([...both.values()], [{ total: 1, correct: 1 }]);
    const bcbSide = aggregateAnswersByTopic(answers, new Set(['pt-1']));
    assert.deepEqual([...bcbSide.entries()], [['pt-1', { total: 1, correct: 1 }]]);
    const mastery = computeTopicMastery(
      { theoryDone: true, reviewCount: NaN } as never,
      { total: NaN, correct: NaN } as never
    );
    assert.equal(mastery.answered, 0);
    assert.equal(mastery.accuracy, null);
    assert.ok(Number.isFinite(mastery.scorePct));
  });
});

describe('XP, patentes e anti-farm', () => {
  test('monotonicidade nas combinações e limiares exatos por família', () => {
    assert.equal(questionXpOf({ isCorrect: false, difficulty: 'dificil' }), 2);
    assert.equal(questionXpOf({ isCorrect: true, difficulty: 'dificil', attempts: 9 }), 12);
    assert.equal(questionXpOf({ isCorrect: false, everCorrect: true, difficulty: 'dificil' }), 12);
    for (const contestId of ['ibge-apm-2026', 'bcb-2026', 'iprev-ma-2026', 'enem-2026']) {
      const ladder = getPatenteLadder(contestId);
      assert.equal(ladder.length, 18);
      ladder.forEach((level, i) => {
        assert.equal(patenteForXp(level.minXp, contestId).level, i + 1, `${contestId} ${level.minXp}`);
        if (i > 0) assert.equal(patenteForXp(level.minXp - 1, contestId).level, i);
      });
    }
    assert.equal(formatXpNumber(NaN), '0');
  });

  test('duplicados e inválidos não farmam XP', () => {
    const state: UserStudyState = createInitialStudyState();
    state.readVadeArticles = Array(100).fill('lei-1');
    state.watchedVideos = [null, '', 123, 'v1'] as never;
    state.answers = {
      a: answer({ questionId: 'q1', isCorrect: true, difficulty: 'dificil', answeredAt: NOW }),
      b: answer({ questionId: 'q1', isCorrect: true, difficulty: 'dificil', answeredAt: NOW }),
    };
    state.dailyGoalQuestions = 1;
    state.dailyActivity = {
      '2027-02-30': { date: '2027-02-30', questionsAnswered: 5, questionsCorrect: 5, studyMinutes: 0 },
      lixo: { date: 'lixo', questionsAnswered: 5, questionsCorrect: 5, studyMinutes: 0 },
    } as never;
    const progression = computeProgression(state, NOW);
    // derivado: vade 5 + vídeo 25 + questão 12; legado: 15 + 10 = 25
    assert.equal(progression.derivedXp, 42);
    assert.equal(progression.legacyXp, 25);
    assert.equal(progression.totalXp, 42);
    assert.equal(progression.activeDays, 0);
  });
});

describe('cache de consulta independente de página (fluidez)', () => {
  const filter = (partial: Partial<QuestionFilter>): QuestionFilter => ({
    subjectId: 'all', topicId: 'all', difficulty: 'all', source: 'all',
    status: 'all', search: '', page: 0, pageSize: 1, contestId: bcb.id, ...partial,
  });

  test('trocar só a página devolve fatias consistentes do mesmo total', () => {
    const answers = {}; const favs: string[] = []; const custom: Question[] = [];
    const all = queryQuestionPage(filter({ pageSize: 100000 }), answers, favs, custom, bcb.subjects);
    const p1 = queryQuestionPage(filter({ page: 1 }), answers, favs, custom, bcb.subjects);
    const p2 = queryQuestionPage(filter({ page: 2 }), answers, favs, custom, bcb.subjects);
    assert.equal(p1.totalMatched, all.totalMatched);
    assert.equal(p1.items[0]?.id, all.items[1]?.id);
    assert.equal(p2.items[0]?.id, all.items[2]?.id);
    assert.equal(p1.targetedCount, all.targetedCount);
  });

  test('answers novo (referência nova) fura o cache: status reflete na hora', () => {
    const favs: string[] = []; const custom: Question[] = [];
    const all = queryQuestionPage(filter({ pageSize: 100000 }), {}, favs, custom, bcb.subjects);
    const firstId = all.items[0].id;
    const wrong = queryQuestionPage(
      filter({ status: 'wrong' }), { [firstId]: { isCorrect: false } }, favs, custom, bcb.subjects
    );
    assert.equal(wrong.totalMatched, 1);
    assert.equal(wrong.items[0]?.id, firstId);
    const none = queryQuestionPage(filter({ status: 'wrong' }), {}, favs, custom, bcb.subjects);
    assert.equal(none.totalMatched, 0);
  });

  test('busca diferente não reaproveita resultado da anterior', () => {
    const answers = {}; const favs: string[] = []; const custom: Question[] = [];
    const sem = queryQuestionPage(filter({}), answers, favs, custom, bcb.subjects);
    const com = queryQuestionPage(filter({ search: 'funcao' }), answers, favs, custom, bcb.subjects);
    assert.ok(com.totalMatched > 0 && com.totalMatched < sem.totalMatched);
    const semDeNovo = queryQuestionPage(filter({}), answers, favs, custom, bcb.subjects);
    assert.equal(semDeNovo.totalMatched, sem.totalMatched);
  });
});
