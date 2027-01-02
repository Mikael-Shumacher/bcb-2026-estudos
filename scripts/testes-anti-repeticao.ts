/**
 * Motor anti-repetição da aba Questões (questionSelection +
 * queryQuestionPage). Números "antes" medidos em simulação de
 * sessões seguidas com a ordenação antiga (relevância + seed novo a
 * cada montagem, status padrão "Todas"):
 * - IBGE 10×20: 22 repetições em 200 (16 já acertadas), 1ª na 69ª.
 * - IBGE "Pendentes" 10×20: 18 repetições (todas erradas, 3 na mesma
 *   sessão) — errada voltava na hora, fora da fila espaçada.
 * - BCB 10×20: 88 repetições em 200 (63 já acertadas), 1ª na 23ª.
 * - Tópico IBGE (pool 14) 5×20: 56 repetições em 70 apresentações.
 * Depois: 0 repetições enquanto houver não-vista no filtro; esgotou,
 * a lista acaba (aviso honesto na UI) em vez de repetir em silêncio.
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { BUILTIN_CONTEST_CONFIGS } from '../src/data/contestEngine';
import {
  queryQuestionPage,
  questionModelKey,
  questionSourceLabel,
  type QuestionFilter,
} from '../src/data/questionEngine';
import {
  buildHistoryIndex,
  classifyAnswer,
  orderForTraining,
  seededRank,
  spaceModels,
  type ClassifiedEntry,
} from '../src/services/questionSelection';
import { createInitialStudyState, mergeStudyStates } from '../src/services/storage';
import type { AnswerRecord, Question } from '../src/types';

const ibge = BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'];
const bcb = BUILTIN_CONTEST_CONFIGS['bcb-2026'];
const NOW = new Date(2027, 0, 15, 12, 0, 0).getTime();
const DAY = 24 * 60 * 60 * 1000;

const filter = (partial: Partial<QuestionFilter>): QuestionFilter => ({
  subjectId: 'all',
  topicId: 'all',
  difficulty: 'all',
  source: 'all',
  status: 'unanswered',
  search: '',
  page: 0,
  pageSize: 1,
  contestId: ibge.id,
  contestName: ibge.name,
  contestBanca: ibge.banca,
  onlyTargetedForContest: true,
  now: NOW,
  ...partial,
});

function fakeQuestion(id: string, partial: Partial<Question> = {}): Question {
  return {
    id,
    subjectId: 'portugues',
    topicId: 'pt-1',
    topicTitle: 'Tópico',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Treino autoral — estilo Cesgranrio',
    statement: `Enunciado ${id}`,
    options: ['a', 'b', 'c', 'd', 'e'],
    correctIndex: 0,
    explanation: 'Explicação.',
    ...partial,
  };
}

/**
 * Simula o uso real da aba: monta (seed novo), responde N seguidas com
 * cursor sequencial (Próxima), sai e volta. 70% de acerto por id.
 */
function simulate(
  cfg: typeof ibge,
  status: QuestionFilter['status'],
  sessions: number,
  per: number,
  extra: Partial<QuestionFilter> = {}
) {
  let answers: Record<string, AnswerRecord> = {};
  let presented = 0;
  let repeats = 0;
  let repeatCorrect = 0;
  const distinct = new Set<string>();
  for (let s = 0; s < sessions; s++) {
    const seed = 1000 + s * 7919;
    let cursor = 0;
    for (let i = 0; i < per; i++) {
      const base = filter({
        contestId: cfg.id,
        contestName: cfg.name,
        contestBanca: cfg.banca,
        status,
        shuffleSeed: seed,
        page: cursor,
        ...extra,
      });
      const res = queryQuestionPage(base, answers, [], [], cfg.subjects);
      const q = res.items[0];
      if (!q) break;
      presented++;
      distinct.add(q.id);
      const prev = answers[q.id];
      if (prev) {
        repeats++;
        if (prev.isCorrect) repeatCorrect++;
      }
      const correct = [...q.id].reduce((a, c) => a + c.charCodeAt(0), 0) % 10 < 7;
      answers = {
        ...answers,
        [q.id]: {
          questionId: q.id,
          subjectId: q.subjectId,
          topicId: q.topicId,
          selectedIndex: correct ? q.correctIndex : (q.correctIndex + 1) % q.options.length,
          isCorrect: correct,
          answeredAt: NOW,
          timeSpentSec: 30,
          attempts: (prev?.attempts ?? 0) + 1,
        },
      };
      const after = queryQuestionPage(base, answers, [], [], cfg.subjects);
      if (after.items[0]?.id === q.id) cursor++;
    }
  }
  return { presented, distinct: distinct.size, repeats, repeatCorrect };
}

describe('anti-repetição: simulação de sessões (antes → depois)', () => {
  test('IBGE padrão (só não respondidas) 10×20: 22 repetições → 0', () => {
    const r = simulate(ibge, 'unanswered', 10, 20);
    assert.equal(r.presented, 200);
    assert.equal(r.distinct, 200);
    assert.equal(r.repeats, 0);
  });

  test('BCB padrão 10×20: 88 repetições → 0', () => {
    const r = simulate(bcb, 'unanswered', 10, 20);
    assert.equal(r.presented, 200);
    assert.equal(r.repeats, 0);
    assert.equal(r.repeatCorrect, 0);
  });

  test('modo Todas: respondida nunca fura não-vista (0 repetições em 200)', () => {
    for (const cfg of [ibge, bcb]) {
      const r = simulate(cfg, 'all', 10, 20);
      assert.equal(r.presented, 200, cfg.id);
      assert.equal(r.repeats, 0, cfg.id);
    }
  });

  test('tópico pequeno esgota sem repetir: pool acaba, não recicla em silêncio', () => {
    const subject = ibge.subjects[0];
    const topic = subject.topics[0];
    const extra = { subjectId: subject.id, topicId: topic.id };
    const pool = queryQuestionPage(filter({ ...extra, pageSize: 1000 }), {}, [], [], ibge.subjects);
    assert.ok(pool.stats.pool > 0 && pool.stats.pool < 100, `pool=${pool.stats.pool}`);
    const r = simulate(ibge, 'unanswered', 5, 20, extra);
    assert.equal(r.repeats, 0);
    assert.equal(r.presented, pool.stats.pool, 'apresenta o pool inteiro e para');
    assert.equal(r.distinct, pool.stats.pool);
  });

  test('embaralhar com snapshot da sessão não traz já vista p/ frente', () => {
    const first = queryQuestionPage(
      filter({ shuffleSeed: 42, pageSize: 20 }),
      {},
      [],
      [],
      ibge.subjects
    );
    const seenIds = first.items.map((q) => q.id);
    const reshuffled = queryQuestionPage(
      filter({ shuffleSeed: 999, pageSize: 20, sessionSeenIds: seenIds }),
      {},
      [],
      [],
      ibge.subjects
    );
    assert.equal(reshuffled.items.filter((q) => seenIds.includes(q.id)).length, 0);
  });
});

describe('anti-repetição: classes, fila espaçada e contadores', () => {
  test('classifyAnswer: errada aguarda 1/3/7/15, vencida libera, acertada domina', () => {
    assert.equal(classifyAnswer(undefined, undefined, NOW), 'unseen');
    assert.equal(classifyAnswer({ isCorrect: true, answeredAt: NOW }, undefined, NOW), 'correct');
    // Errou hoje: não volta hoje.
    assert.equal(classifyAnswer({ isCorrect: false, answeredAt: NOW }, undefined, NOW), 'wrongPending');
    // Errou há 2 dias sem registro de revisão: vencida (legado = +1 dia).
    assert.equal(
      classifyAnswer({ isCorrect: false, answeredAt: NOW - 2 * DAY }, undefined, NOW),
      'wrongDue'
    );
    // Registro da fila manda: estágio de 7 dias ainda não venceu.
    assert.equal(
      classifyAnswer(
        { isCorrect: false, answeredAt: NOW - 2 * DAY },
        { nextReviewAt: NOW + 5 * DAY },
        NOW
      ),
      'wrongPending'
    );
    assert.equal(
      classifyAnswer(
        { isCorrect: false, answeredAt: NOW - 9 * DAY },
        { nextReviewAt: NOW - DAY },
        NOW
      ),
      'wrongDue'
    );
  });

  test('stats honestos e status novo: errada fora de "não respondidas"', () => {
    const all = queryQuestionPage(filter({ pageSize: 5 }), {}, [], [], ibge.subjects);
    const [a, b, c] = all.items;
    const answers: Record<string, AnswerRecord> = {
      [a.id]: { questionId: a.id, subjectId: a.subjectId, topicId: a.topicId, selectedIndex: a.correctIndex, isCorrect: true, answeredAt: NOW, timeSpentSec: 10 },
      [b.id]: { questionId: b.id, subjectId: b.subjectId, topicId: b.topicId, selectedIndex: 0, isCorrect: false, answeredAt: NOW, timeSpentSec: 10 },
      [c.id]: { questionId: c.id, subjectId: c.subjectId, topicId: c.topicId, selectedIndex: 0, isCorrect: false, answeredAt: NOW - 3 * DAY, timeSpentSec: 10 },
    };
    const res = queryQuestionPage(filter({ pageSize: 1000 }), answers, [], [], ibge.subjects, {
      reviewProgress: {
        [b.id]: { questionId: b.id, stage: 0, nextReviewAt: NOW + DAY, lastReviewedAt: NOW, reviewsCount: 0, lapses: 0, updatedAt: NOW },
        [c.id]: { questionId: c.id, stage: 1, nextReviewAt: NOW - DAY, lastReviewedAt: NOW - 3 * DAY, reviewsCount: 1, lapses: 0, updatedAt: NOW },
      },
    });
    assert.equal(res.stats.correct, 1);
    assert.equal(res.stats.wrongPending, 1);
    assert.equal(res.stats.wrongDue, 1);
    assert.equal(res.stats.unseen, res.stats.pool - 3);
    assert.ok(!res.items.some((q) => [a.id, b.id, c.id].includes(q.id)), 'nenhuma respondida na lista');
    assert.equal(res.totalMatched, res.stats.unseen);
    // Breakdowns somam o pool.
    const diffSum = Object.values(res.breakdowns.difficulty).reduce((x, y) => x + y, 0);
    assert.equal(diffSum, res.stats.pool);
  });

  test('caderno de erros: vencida primeiro, aguardando depois (explícito)', () => {
    const all = queryQuestionPage(filter({ pageSize: 2 }), {}, [], [], ibge.subjects);
    const [pending, due] = all.items;
    const answers: Record<string, AnswerRecord> = {
      [pending.id]: { questionId: pending.id, subjectId: pending.subjectId, topicId: pending.topicId, selectedIndex: 0, isCorrect: false, answeredAt: NOW, timeSpentSec: 10 },
      [due.id]: { questionId: due.id, subjectId: due.subjectId, topicId: due.topicId, selectedIndex: 0, isCorrect: false, answeredAt: NOW - 5 * DAY, timeSpentSec: 10 },
    };
    const res = queryQuestionPage(filter({ status: 'wrong', pageSize: 10 }), answers, [], [], ibge.subjects, {
      reviewProgress: {
        [pending.id]: { questionId: pending.id, stage: 0, nextReviewAt: NOW + DAY, lastReviewedAt: NOW, reviewsCount: 0, lapses: 0, updatedAt: NOW },
        [due.id]: { questionId: due.id, stage: 1, nextReviewAt: NOW - 2 * DAY, lastReviewedAt: NOW - 5 * DAY, reviewsCount: 1, lapses: 0, updatedAt: NOW },
      },
    });
    assert.deepEqual(res.items.map((q) => q.id), [due.id, pending.id]);
  });

  test('gêmea de conteúdo sob outro id/tópico conta como respondida', () => {
    const base = queryQuestionPage(filter({ pageSize: 1 }), {}, [], [], ibge.subjects).items[0];
    const twin: Question = {
      ...base,
      id: 'CUSTOM-GEMEA-1',
      topicId: 'outro-topico',
      source: 'propria',
      banca: 'Questão Própria',
    };
    const answers: Record<string, AnswerRecord> = {
      [base.id]: { questionId: base.id, subjectId: base.subjectId, topicId: base.topicId, selectedIndex: base.correctIndex, isCorrect: true, answeredAt: NOW, timeSpentSec: 10 },
    };
    const res = queryQuestionPage(
      filter({ pageSize: 1000, onlyTargetedForContest: false }),
      answers,
      [],
      [twin],
      ibge.subjects
    );
    assert.ok(!res.items.some((q) => q.id === twin.id), 'gêmea não reaparece como não-vista');
    assert.ok(!res.items.some((q) => q.id === base.id));
  });
});

describe('anti-repetição: modelo, adaptativo e ordem estável', () => {
  const entry = (id: string, model: string, cls: ClassifiedEntry['historyClass'], partial: Partial<Question> = {}): ClassifiedEntry => ({
    question: fakeQuestion(id, partial),
    contentKey: `c-${id}`,
    modelKey: model,
    relevance: 0,
    topicKey: partial.topicId ?? 'pt-1',
    historyClass: cls,
    dueAt: null,
  });
  const emptyHistory = buildHistoryIndex({}, undefined, () => null);

  test('tiers: não-vista > cooldown > vista na sessão > errada vencida > aguardando > acertada', () => {
    const entries = [
      entry('certa', 'm1', 'correct'),
      entry('aguardando', 'm2', 'wrongPending'),
      entry('vencida', 'm3', 'wrongDue'),
      entry('vista', 'm4', 'unseen'),
      entry('cooldown', 'm-cool', 'unseen'),
      entry('nova', 'm5', 'unseen'),
    ];
    const ordered = orderForTraining(entries, {
      seed: 7,
      history: emptyHistory,
      sessionSeenIds: new Set(['vista']),
      cooldownModelKeys: new Set(['m-cool']),
    });
    assert.deepEqual(
      ordered.map((e) => e.question.id),
      ['nova', 'cooldown', 'vista', 'vencida', 'aguardando', 'certa']
    );
  });

  test('variantes do mesmo modelo nunca vizinhas quando há alternativa', () => {
    const entries = [
      entry('v1', 'modelo-a', 'unseen'),
      entry('v2', 'modelo-a', 'unseen'),
      entry('v3', 'modelo-a', 'unseen'),
      entry('x1', 'modelo-b', 'unseen'),
      entry('x2', 'modelo-c', 'unseen'),
      entry('x3', 'modelo-d', 'unseen'),
      entry('x4', 'modelo-e', 'unseen'),
      entry('x5', 'modelo-f', 'unseen'),
      entry('x6', 'modelo-g', 'unseen'),
      entry('x7', 'modelo-h', 'unseen'),
      entry('x8', 'modelo-i', 'unseen'),
    ];
    const ordered = orderForTraining(entries, { seed: 3, history: emptyHistory });
    for (let i = 1; i < ordered.length; i++) {
      assert.notEqual(ordered[i].modelKey, ordered[i - 1].modelKey, `vizinhos em ${i}`);
    }
    const spaced = spaceModels(entries.map((e) => ({ modelKey: e.modelKey })));
    assert.equal(spaced.length, entries.length);
  });

  test('hash estável: remover respondida não reordena as restantes', () => {
    const ids = Array.from({ length: 30 }, (_, i) => `Q-${i}`);
    const before = [...ids].sort((a, b) => seededRank(42, a) - seededRank(42, b));
    const after = before.filter((id) => id !== before[0]);
    const resort = ids.filter((id) => id !== before[0]).sort((a, b) => seededRank(42, a) - seededRank(42, b));
    assert.deepEqual(after, resort);
    assert.notDeepEqual(
      [...ids].sort((a, b) => seededRank(1, a) - seededRank(1, b)),
      [...ids].sort((a, b) => seededRank(2, a) - seededRank(2, b)),
      'semente nova muda a ordem'
    );
  });

  test('adaptativo: tópico fraco antes; dificuldade sobe com acertos recentes', () => {
    const answers: Record<string, AnswerRecord> = {};
    // Tópico fraco: 1/5. Últimas respostas boas no geral (recentes).
    for (let i = 0; i < 5; i++) {
      answers[`fraco-${i}`] = {
        questionId: `fraco-${i}`, subjectId: 'portugues', topicId: 'topico-fraco',
        selectedIndex: 0, isCorrect: i === 0, answeredAt: NOW - 10 * DAY + i, timeSpentSec: 10,
      };
    }
    for (let i = 0; i < 15; i++) {
      answers[`boa-${i}`] = {
        questionId: `boa-${i}`, subjectId: 'portugues', topicId: 'topico-bom',
        selectedIndex: 0, isCorrect: true, answeredAt: NOW - DAY + i, timeSpentSec: 10,
      };
    }
    const history = buildHistoryIndex(answers, undefined, () => null);
    assert.ok((history.recentAccuracy ?? 0) >= 0.8);
    const entries = [
      entry('facil-bom', 'm1', 'unseen', { topicId: 'topico-bom', difficulty: 'facil' }),
      entry('dificil-fraco', 'm2', 'unseen', { topicId: 'topico-fraco', difficulty: 'dificil' }),
      entry('medio-bom', 'm3', 'unseen', { topicId: 'topico-bom', difficulty: 'medio' }),
    ];
    const ordered = orderForTraining(entries, { seed: 5, history });
    assert.equal(ordered[0].question.id, 'dificil-fraco');
    assert.equal(ordered[ordered.length - 1].question.id, 'facil-bom');
  });

  test('modelo real do banco: cooldown empurra variante p/ depois das demais', () => {
    // Acha duas questões do mesmo modelo no pool BCB (motor paramétrico).
    const pool = queryQuestionPage(
      filter({ contestId: bcb.id, contestName: bcb.name, contestBanca: bcb.banca, onlyTargetedForContest: false, pageSize: 100000 }),
      {},
      [],
      [],
      bcb.subjects
    ).items;
    const byModel = new Map<string, Question[]>();
    for (const q of pool) {
      const key = questionModelKey(q);
      byModel.set(key, [...(byModel.get(key) ?? []), q]);
    }
    const group = [...byModel.values()].find((g) => g.length >= 2);
    assert.ok(group, 'banco BCB tem variantes do mesmo modelo');
    const [answeredVariant, unseenVariant] = group;
    const answers: Record<string, AnswerRecord> = {
      [answeredVariant.id]: {
        questionId: answeredVariant.id, subjectId: answeredVariant.subjectId,
        topicId: answeredVariant.topicId, selectedIndex: answeredVariant.correctIndex,
        isCorrect: true, answeredAt: NOW, timeSpentSec: 10,
      },
    };
    const res = queryQuestionPage(
      filter({ contestId: bcb.id, contestName: bcb.name, contestBanca: bcb.banca, onlyTargetedForContest: false, pageSize: 100000 }),
      answers,
      [],
      [],
      bcb.subjects
    );
    const pos = res.items.findIndex((q) => q.id === unseenVariant.id);
    assert.ok(pos > 50, `variante em cooldown longe do topo (pos=${pos})`);
    assert.ok(!res.items.some((q) => q.id === answeredVariant.id));
  });
});

describe('anti-repetição: fonte honesta, sync e escala', () => {
  test('rótulo de fonte segue source, nunca examInfo', () => {
    assert.match(
      questionSourceLabel(fakeQuestion('1', { source: 'prova_real', banca: 'Cesgranrio' })),
      /^Prova real · Cesgranrio/
    );
    // Autoral com examInfo (etiqueta de concurso) continua autoral.
    const autoral = fakeQuestion('2', {
      source: 'curada',
      banca: 'Treino autoral — Edital IBGE 03/2026',
      examInfo: { banca: 'Fundação Cesgranrio', orgao: 'IBGE', ano: 2026, cargo: 'Recenseador' },
    });
    assert.match(questionSourceLabel(autoral), /^Autoral ·/);
    assert.match(
      questionSourceLabel(fakeQuestion('3', { source: 'gerada', banca: 'Motor FGV • BCB 2026' })),
      /^Gerada \(motor\)/
    );
    assert.match(
      questionSourceLabel(fakeQuestion('4', { source: 'curada', banca: 'Apostila PRF' })),
      /^Curada · Apostila PRF/
    );
  });

  test('merge de sync preserva histórico dos dois lados (anti-repetição não ressuscita)', () => {
    const local = createInitialStudyState();
    const remote = createInitialStudyState();
    const mk = (id: string, correct: boolean, at: number): AnswerRecord => ({
      questionId: id, subjectId: 'portugues', topicId: 'pt-1',
      selectedIndex: 0, isCorrect: correct, answeredAt: at, timeSpentSec: 10, attempts: 1,
      everCorrect: correct || undefined,
    });
    local.answers = { 'q-local': mk('q-local', true, NOW), 'q-ambos': mk('q-ambos', false, NOW) };
    remote.answers = { 'q-remoto': mk('q-remoto', false, NOW), 'q-ambos': mk('q-ambos', true, NOW - DAY) };
    const merged = mergeStudyStates(local, remote);
    assert.ok(merged.answers['q-local']);
    assert.ok(merged.answers['q-remoto']);
    assert.equal(merged.answers['q-ambos'].everCorrect, true, 'everCorrect sobrevive ao merge');
  });

  test('histórico de 50 mil respostas: consulta continua rápida e correta', () => {
    const answers: Record<string, AnswerRecord> = {};
    for (let i = 0; i < 50000; i++) {
      answers[`FAKE-${i}`] = {
        questionId: `FAKE-${i}`, subjectId: 'portugues', topicId: 'pt-1',
        selectedIndex: 0, isCorrect: i % 2 === 0, answeredAt: NOW - i * 1000, timeSpentSec: 10,
      };
    }
    const t0 = Date.now();
    const res = queryQuestionPage(filter({ pageSize: 20 }), answers, [], [], ibge.subjects);
    const elapsed = Date.now() - t0;
    assert.equal(res.items.length, 20);
    assert.equal(res.stats.unseen, res.stats.pool, 'ids fora do banco não escondem questão');
    assert.ok(elapsed < 3000, `consulta com 50k respostas levou ${elapsed}ms`);
  });
});
