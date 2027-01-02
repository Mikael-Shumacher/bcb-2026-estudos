/**
 * Testes automatizados leves (node:test, sem dependência nova).
 *
 * Rodar: `npm run testar` (esbuild empacota como o `verificar` e o Node
 * executa). Cobrem as peças puras mais sensíveis a regressão silenciosa:
 * engine de XP, rotação dos cadernos inéditos, merge de sincronização e
 * seleção de simulado dos concursos sem caderno exclusivo (ENEM/ITA/OAB…).
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { BUILTIN_CONTEST_CONFIGS } from '../src/data/contestEngine';
import {
  buildSimuladoQuestions,
  getExclusiveSimuladosForContest,
  getQuestionById,
  getSubjectQuestionCounts,
  pickExclusiveExam,
  queryQuestionPage,
  questionModelKey,
  reshuffleQuestionOptions,
  type ExclusiveExam,
  type QuestionFilter,
} from '../src/data/questionEngine';
import {
  __setQuarantineForTests,
  quarantineReason,
  quarantinedQuestionIds,
} from '../src/data/questionQuarantine';
import {
  explanationLetterDivergence,
  hasEquivalentOptions,
  loteBiases,
  missingBaseTextSuspect,
  similarPairs,
  vocabularyIssues,
} from './bancoQualidade';
import type { Question } from '../src/types';
import { createInitialStudyState, effectivePassedCutoffForRecord, mergeStudyStates, normalizeStudyState } from '../src/services/storage';
import { computeProgression, formatXpNumber, getPatenteLadder, legacyXpOf, patenteFamilyForContest, patenteForXp, questionXpOf, XP_LEVELS } from '../src/services/xpEngine';
import {
  applyAnswerToReviewQueue,
  getDueReviews,
  QUESTION_REVIEW_INTERVALS_DAYS,
} from '../src/services/reviewQueue';
import { recommendNextStep } from '../src/services/recommendation';
import { analyzeSimulado } from '../src/services/simuladoAnalysis';
import type { AnswerRecord, SimuladoRecord, UserStudyState } from '../src/types';
import { parseInline, parseQuestionText } from '../src/components/FormattedText';

const NOW = new Date(2027, 0, 15, 12, 0, 0).getTime();

function answer(partial: Partial<AnswerRecord>): AnswerRecord {
  return {
    questionId: 'q',
    subjectId: 'portugues',
    topicId: 'pt-1',
    selectedIndex: 0,
    isCorrect: true,
    answeredAt: NOW,
    timeSpentSec: 30,
    attempts: 1,
    ...partial,
  };
}

function breakdownXp(state: UserStudyState, id: string): number {
  return computeProgression(state, NOW).breakdown.find((item) => item.id === id)?.xp ?? 0;
}

describe('engine de XP', () => {
  test('estado vazio: nível 1, 0 XP, próxima patente a 300', () => {
    const progression = computeProgression(createInitialStudyState(), NOW);
    assert.equal(progression.totalXp, 0);
    assert.equal(progression.level, 1);
    assert.equal(progression.xpRemaining, XP_LEVELS[1].minXp);
    assert.equal(progression.progressPct, 0);
    assert.equal(progression.streakDays, 0);
  });

  test('XP por questão: dificuldade, erro e anti-farm nas tentativas', () => {
    const state = createInitialStudyState();
    state.answers = {
      facil: answer({ questionId: 'facil', difficulty: 'facil' }),
      medio: answer({ questionId: 'medio', difficulty: 'medio' }),
      dificil: answer({ questionId: 'dificil', difficulty: 'dificil' }),
      errada: answer({ questionId: 'errada', isCorrect: false }),
      // Acertar depois de errar completa o valor cheio; repetir nunca subtrai.
      revisada2: answer({ questionId: 'revisada2', difficulty: 'dificil', attempts: 2 }),
      revisada3: answer({ questionId: 'revisada3', difficulty: 'dificil', attempts: 3 }),
    };
    // 5 + 8 + 12 + 2 + 12 + 12 (revisão completa o valor; repetir nunca subtrai)
    assert.equal(breakdownXp(state, 'questoes'), 51);
    // Nunca regride: a fórmula antiga pagaria 5*15 + 4 = 79 neste histórico.
    const progression = computeProgression(state, NOW);
    assert.equal(progression.legacyXp, 79);
    assert.equal(legacyXpOf(state), 79);
    assert.equal(progression.totalXp, 79);
    assert.equal(breakdownXp(state, 'legado-preservado'), 28);
  });

  test('tópicos, vídeo, artigo, livro e Vade somam uma vez por registro', () => {
    const state = createInitialStudyState();
    state.topicProgress = {
      'pt-1': {
        theoryDone: true,
        practiceDone: true,
        reviewDone: true,
        notes: '',
        updatedAt: NOW,
      },
    };
    state.watchedVideos = ['v1', 'v1']; // duplicado não paga duas vezes
    state.readArticles = ['a1'];
    state.readBooks = ['b1'];
    state.readVadeArticles = ['lei-1'];
    const progression = computeProgression(state, NOW);
    assert.equal(progression.derivedXp, 90 + 25 + 15 + 50 + 5);
    assert.equal(progression.totalXp, progression.derivedXp);
  });

  test('redação conta só o melhor rascunho por tema (FGV e ENEM)', () => {
    const state = createInitialStudyState();
    const essay = (id: string, promptId: string, totalScore: number, rubricType: 'fgv' | 'enem') => ({
      id,
      promptId,
      promptTitle: promptId,
      text: 'texto',
      lineCount: 25,
      scores: { abordagem: 0, progressao: 0, vocabulario: 0, normaCulta: 0 },
      rubricType,
      totalScore,
      updatedAt: NOW,
    });
    state.essays = [
      essay('e1', 'tema-fgv', 30, 'fgv'),
      essay('e2', 'tema-fgv', 60, 'fgv'),
      essay('e3', 'tema-enem', 1000, 'enem'),
    ];
    assert.equal(breakdownXp(state, 'redacoes'), 100 + 100);
  });

  test('simulado: base + nota proporcional + bônus do completo', () => {
    const state = createInitialStudyState();
    const sim = (id: string, mode: SimuladoRecord['mode'], score: number, maxScore: number) =>
      ({
        id,
        title: id,
        mode,
        createdAt: NOW,
        durationSec: 3600,
        totalQuestions: 80,
        geraisCorrect: 0,
        geraisTotal: 0,
        especificosCorrect: 0,
        especificosTotal: 0,
        score,
        maxScore,
        passedCutoff: false,
        bySubject: {},
      }) satisfies SimuladoRecord;
    state.simulados = [sim('s1', 'completo_80', 90, 90), sim('s2', 'rapido_20', 0, 20)];
    assert.equal(breakdownXp(state, 'simulados'), 240 + 80);
  });

  test('flashcard: nível é limitado a 4 e card sem revisão não paga', () => {
    const state = createInitialStudyState();
    state.flashcardProgress = {
      c1: { cardId: 'c1', level: 99, nextReviewAt: NOW, lastReviewedAt: NOW, reviewsCount: 3 },
      c2: { cardId: 'c2', level: 4, nextReviewAt: NOW, lastReviewedAt: NOW, reviewsCount: 0 },
    };
    assert.equal(breakdownXp(state, 'flashcards'), 11);
  });

  test('streak, dias ativos e meta diária', () => {
    const state = createInitialStudyState();
    state.dailyGoalQuestions = 10;
    state.dailyGoalMinutes = 0;
    const day = (offset: number) => {
      const d = new Date(NOW);
      d.setDate(d.getDate() - offset);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
        d.getDate()
      ).padStart(2, '0')}`;
      return iso;
    };
    const activity = (offset: number, questionsAnswered: number) => ({
      date: day(offset),
      questionsAnswered,
      questionsCorrect: questionsAnswered,
      studyMinutes: 0,
    });
    state.dailyActivity = {
      [day(0)]: activity(0, 10), // hoje, meta cumprida
      [day(1)]: activity(1, 3),
      [day(2)]: activity(2, 3),
      [day(4)]: activity(4, 3), // buraco no dia 3 quebra a sequência
    };
    const progression = computeProgression(state, NOW);
    assert.equal(progression.streakDays, 3);
    assert.equal(progression.longestStreak, 3);
    assert.equal(progression.activeDays, 4);
    assert.equal(breakdownXp(state, 'dias-ativos'), 80);
    assert.equal(breakdownXp(state, 'meta-diaria'), 30);
    assert.equal(progression.todayXp, 50);
  });

  test('limiar de nível e formatação pt-BR', () => {
    const state = createInitialStudyState();
    state.watchedVideos = Array.from({ length: 12 }, (_, i) => `v${i}`); // 300 XP
    const progression = computeProgression(state, NOW);
    assert.equal(progression.totalXp, 300);
    assert.equal(progression.level, 2);
    assert.equal(progression.xpIntoLevel, 0);
    assert.equal(formatXpNumber(1234.6), '1.235');
  });
});

describe('rotação dos cadernos inéditos', () => {
  const exams: ExclusiveExam[] = ['A', 'B', 'C'].map((letter) => ({
    id: `caderno-${letter.toLowerCase()}`,
    title: `Simulado Inédito — Caderno ${letter}`,
    questions: [],
  }));

  test('primeiro caderno nunca feito, na ordem', () => {
    assert.deepEqual(pickExclusiveExam(exams, []), { exam: exams[0], reused: false });
    assert.equal(
      pickExclusiveExam(exams, ['Simulado Inédito — Caderno A (60 questões)']).exam.id,
      'caderno-b'
    );
    assert.equal(
      pickExclusiveExam(exams, [
        'Simulado Inédito — Caderno B (60 questões)',
        'Simulado Inédito — Caderno A (60 questões)',
      ]).exam.id,
      'caderno-c'
    );
  });

  test('todos feitos: reutiliza o de uso mais antigo', () => {
    // Histórico do mais recente para o mais antigo: C, B, A -> A é o mais antigo.
    const picked = pickExclusiveExam(exams, [
      'Simulado Inédito — Caderno C (60 questões)',
      'Simulado Inédito — Caderno B (60 questões)',
      'Simulado Inédito — Caderno A (60 questões)',
    ]);
    assert.equal(picked.exam.id, 'caderno-a');
    assert.equal(picked.reused, true);
  });

  test('pool vazio não quebra', () => {
    const picked = pickExclusiveExam([], []);
    assert.equal(picked.exam.questions.length, 0);
    assert.equal(picked.reused, false);
  });
});

describe('merge de sincronização', () => {
  const stateAt = (updatedAt: number): UserStudyState => {
    const state = createInitialStudyState();
    state.updatedAt = updatedAt;
    return state;
  };

  test('resposta: vence o carimbo mais novo, attempts é sempre o maior', () => {
    const local = stateAt(2000);
    local.answers = { q1: answer({ questionId: 'q1', answeredAt: 2000, attempts: 1 }) };
    const remote = stateAt(1000);
    remote.answers = {
      q1: answer({ questionId: 'q1', answeredAt: 1000, attempts: 3, isCorrect: false }),
      q2: answer({ questionId: 'q2', answeredAt: 1000 }),
    };
    const merged = mergeStudyStates(local, remote);
    assert.equal(merged.answers.q1.isCorrect, true);
    assert.equal(merged.answers.q1.attempts, 3);
    assert.ok(merged.answers.q2);
  });

  test('tombstone: desfavoritar num aparelho não ressuscita do outro', () => {
    const local = stateAt(2000);
    local.favorites = [];
    local.syncPresenceAt = { 'favorites:q1': 2000 };
    const remote = stateAt(1000);
    remote.favorites = ['q1'];
    remote.syncPresenceAt = { 'favorites:q1': 1000 };
    assert.deepEqual(mergeStudyStates(local, remote).favorites, []);
    // E o caminho inverso: favoritar de novo (carimbo mais novo) vence.
    const relocal = stateAt(3000);
    relocal.favorites = ['q1'];
    relocal.syncPresenceAt = { 'favorites:q1': 3000 };
    assert.deepEqual(mergeStudyStates(relocal, mergeStudyStates(local, remote)).favorites, ['q1']);
  });

  test('simulados dos dois aparelhos unem por id, mais recentes primeiro', () => {
    const sim = (id: string, createdAt: number): SimuladoRecord => ({
      id,
      title: id,
      mode: 'rapido_20',
      createdAt,
      durationSec: 60,
      totalQuestions: 20,
      geraisCorrect: 0,
      geraisTotal: 0,
      especificosCorrect: 0,
      especificosTotal: 0,
      score: 10,
      maxScore: 20,
      passedCutoff: false,
      bySubject: {},
    });
    const local = stateAt(2000);
    local.simulados = [sim('s-local', 2000)];
    const remote = stateAt(1000);
    remote.simulados = [sim('s-remoto', 1000)];
    assert.deepEqual(
      mergeStudyStates(local, remote).simulados.map((item) => item.id),
      ['s-local', 's-remoto']
    );
  });

  test('atividade diária: aparelhos somam, mesmo aparelho entra pelo max (idempotente)', () => {
    const counters = (questionsAnswered: number) => ({
      questionsAnswered,
      questionsCorrect: questionsAnswered,
      studyMinutes: 0,
      flashcardsReviewed: 0,
    });
    const local = stateAt(2000);
    local.dailyActivity = {
      '2027-01-15': {
        date: '2027-01-15',
        questionsAnswered: 10,
        questionsCorrect: 10,
        studyMinutes: 0,
        byDevice: { devA: counters(10) },
      },
    };
    const remote = stateAt(1000);
    remote.dailyActivity = {
      '2027-01-15': {
        date: '2027-01-15',
        questionsAnswered: 13,
        questionsCorrect: 13,
        studyMinutes: 0,
        byDevice: { devA: counters(8), devB: counters(5) },
      },
    };
    const merged = mergeStudyStates(local, remote);
    assert.equal(merged.dailyActivity['2027-01-15'].questionsAnswered, 15);
    // Sincronizar de novo com o mesmo remoto não duplica.
    const again = mergeStudyStates(merged, remote);
    assert.equal(again.dailyActivity['2027-01-15'].questionsAnswered, 15);
  });

  test('nota: com os dois lados presentes vence o carimbo mais novo', () => {
    const local = stateAt(2000);
    local.questionNotes = { q1: 'nota nova' };
    local.syncPresenceAt = { 'questionNotes:q1': 2000 };
    const remote = stateAt(1000);
    remote.questionNotes = { q1: 'nota velha' };
    remote.syncPresenceAt = { 'questionNotes:q1': 1000 };
    assert.equal(mergeStudyStates(local, remote).questionNotes?.q1, 'nota nova');
  });

  test('concursos embutidos são restaurados e activeContestId inválido cai no padrão', () => {
    const local = stateAt(2000);
    local.contests = [];
    local.activeContestId = 'concurso-que-nao-existe';
    const merged = mergeStudyStates(local, stateAt(1000));
    assert.ok(merged.contests.some((contest) => contest.id === 'iprev-ma-2026'));
    assert.ok(merged.contests.some((contest) => contest.id === 'enem-2026'));
    assert.equal(merged.activeContestId, 'iprev-ma-2026');
  });
});

describe('seleção de simulado (concursos sem caderno exclusivo)', () => {
  const metaOf = (id: string) => {
    const config = BUILTIN_CONTEST_CONFIGS[id];
    return {
      config,
      meta: {
        id: config.id,
        name: config.name,
        banca: config.banca,
        totalQuestions: config.totalQuestions,
        generalQuestions: config.generalQuestions,
        specificQuestions: config.specificQuestions,
      },
    };
  };
  const modelStats = (questions: ReturnType<typeof buildSimuladoQuestions>) => {
    const keys = questions.map(questionModelKey);
    const freq = new Map<string, number>();
    keys.forEach((key) => freq.set(key, (freq.get(key) ?? 0) + 1));
    let adjacent = 0;
    for (let i = 1; i < keys.length; i++) if (keys[i] === keys[i - 1]) adjacent++;
    return { distinct: freq.size, maxMultiplicity: Math.max(...freq.values()), adjacent };
  };

  test('todos os outros concursos entregam o total oficial sem IDs duplicados', () => {
    for (const id of [
      'enem-2026',
      'ita-2027',
      'oab-exame-ordem',
      'tj-ma-tecnico',
      'mp-ma-tecnico',
      'tce-ma-tecnico',
      'detran-ma-assistente',
      'inss-tecnico',
      'bb-escriturario',
    ]) {
      const { config, meta } = metaOf(id);
      const questions = buildSimuladoQuestions('completo_80', [], undefined, config.subjects, meta);
      assert.equal(questions.length, config.totalQuestions, id);
      assert.equal(new Set(questions.map((q) => q.id)).size, questions.length, id);
      assert.equal(modelStats(questions).adjacent, 0, `${id}: modelo repetido vizinho`);
    }
  });

  test('ENEM 180: repetição de modelo é só a forçada pelo pool (15) e espaçada', () => {
    const { config, meta } = metaOf('enem-2026');
    for (let run = 0; run < 3; run++) {
      const questions = buildSimuladoQuestions('completo_80', [], undefined, config.subjects, meta);
      const stats = modelStats(questions);
      assert.equal(questions.length, 180);
      assert.ok(stats.distinct >= 165, `modelos distintos: ${stats.distinct}`);
      assert.equal(stats.adjacent, 0);
    }
  });

  test('ITA: multiplicidade máxima por modelo limitada a 2', () => {
    const { config, meta } = metaOf('ita-2027');
    for (let run = 0; run < 3; run++) {
      const questions = buildSimuladoQuestions('completo_80', [], undefined, config.subjects, meta);
      assert.equal(questions.length, 60);
      assert.ok(modelStats(questions).maxMultiplicity <= 2);
    }
  });

  test('preferência por não-vistas quando o histórico é informado', () => {
    const { config, meta } = metaOf('tj-ma-tecnico');
    const first = buildSimuladoQuestions('materia', [], 'portugues', config.subjects, meta);
    const seen = new Set(first.map((q) => q.id));
    const second = buildSimuladoQuestions(
      'materia',
      [],
      'portugues',
      config.subjects,
      meta,
      undefined,
      seen
    );
    assert.equal(second.length, 20);
    assert.equal(second.filter((q) => seen.has(q.id)).length, 0);
  });
});


describe('fila de revisão espaçada unificada', () => {
  const DAY = 24 * 60 * 60 * 1000;
  const t0 = new Date(2027, 0, 1, 12, 0, 0).getTime();

  test('erro entra vencendo amanhã e escada 1→3→7→15 termina dominada', () => {
    assert.deepEqual([...QUESTION_REVIEW_INTERVALS_DAYS], [1, 3, 7, 15]);
    let state = createInitialStudyState();
    state.answers = {
      q1: answer({ questionId: 'q1', isCorrect: false, answeredAt: t0 }),
    };
    state = applyAnswerToReviewQueue(state, { questionId: 'q1', isCorrect: false }, t0);
    assert.equal(getDueReviews(state, t0).total, 0, 'não vence no mesmo dia');
    let now = t0 + DAY;
    assert.equal(getDueReviews(state, now).questionCount, 1);
    for (const interval of [3, 7, 15]) {
      state = applyAnswerToReviewQueue(state, { questionId: 'q1', isCorrect: true }, now);
      now += interval * DAY;
      assert.equal(getDueReviews(state, now).questionCount, 1, `degrau ${interval}d`);
    }
    state = applyAnswerToReviewQueue(state, { questionId: 'q1', isCorrect: true }, now);
    const due = getDueReviews(state, now + 30 * DAY);
    assert.equal(due.questionCount, 0, 'dominada sai da fila');
    assert.equal(due.masteredQuestionCount, 1);
  });

  test('acerto antecipado não avança e erro na revisão reseta', () => {
    let state = createInitialStudyState();
    state.answers = { q1: answer({ questionId: 'q1', isCorrect: false, answeredAt: t0 }) };
    state = applyAnswerToReviewQueue(state, { questionId: 'q1', isCorrect: false }, t0);
    const early = applyAnswerToReviewQueue(state, { questionId: 'q1', isCorrect: true }, t0 + 1000);
    assert.equal(getDueReviews(early, t0 + DAY).questionCount, 1, 'antecipado não sai nem avança');
    const reset = applyAnswerToReviewQueue(state, { questionId: 'q1', isCorrect: false }, t0 + DAY);
    assert.equal(reset.questionReview?.q1.stage, 0);
    assert.equal(getDueReviews(reset, t0 + 2 * DAY).questionCount, 1, 'reset vence no dia seguinte');
  });
});

describe('recomendação próximo melhor passo', () => {
  const ibge = BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'];

  test('usuário novo IBGE recebe diagnóstico na disciplina mais pesada', () => {
    const result = recommendNextStep({
      contest: ibge,
      topicProgress: {},
      answers: {},
      today: new Date(2027, 0, 1, 12),
      timeBudgetMin: 60,
    });
    assert.equal(result.principal.regra, 'diagnostico');
    assert.equal(result.principal.subjectId, 'ibge_tecnicos');
    assert.ok(result.alternativas.length <= 2);
  });

  test('revisões vencidas em atraso viram principal no modo 25min', () => {
    const answers: Record<string, AnswerRecord> = {};
    for (let i = 0; i < 40; i++) {
      answers[`q${i}`] = answer({ questionId: `q${i}`, subjectId: 'ibge_tecnicos', topicId: 'ibge-rec-ct-01' });
    }
    const result = recommendNextStep({
      contest: ibge,
      topicProgress: {},
      answers,
      today: new Date(2027, 0, 15, 12),
      timeBudgetMin: 25,
      dueReviews: { count: 12, overdue: 3 },
    });
    assert.equal(result.principal.regra, 'revisoes-vencidas');
    assert.ok(result.principal.minutosEstimados <= 25);
  });

  test('véspera tem teto de 50min mesmo no modo 3h e sem tópico novo', () => {
    const result = recommendNextStep({
      contest: ibge,
      topicProgress: {},
      answers: {},
      today: new Date(2027, 0, 30, 12),
      timeBudgetMin: 180,
      dueReviews: { count: 20, overdue: 5 },
    });
    assert.equal(result.principal.regra, 'vespera');
    assert.ok(result.principal.minutosEstimados <= 50);
    assert.ok(result.alternativas.every((alt) => alt.regra !== 'topico-novo-pesado'));
  });
});

describe('análise pós-simulado', () => {
  const ibge = BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'];
  const record = (partial: Partial<SimuladoRecord>): SimuladoRecord => ({
    id: 'sim-1',
    title: 'Simulado IBGE',
    mode: 'completo_80',
    createdAt: NOW,
    durationSec: 7200,
    totalQuestions: 60,
    geraisCorrect: 15,
    geraisTotal: 30,
    especificosCorrect: 12,
    especificosTotal: 30,
    score: 27,
    maxScore: 60,
    passedCutoff: true,
    bySubject: {},
    contestId: ibge.id,
    ...partial,
  });

  test('IBGE zerado numa disciplina reprova mesmo acima de 18', () => {
    const analysis = analyzeSimulado(
      record({
        geraisCorrect: 20,
        bySubject: {
          portugues: { correct: 15, total: 15 },
          rlm: { correct: 0, total: 15 },
          ibge_tecnicos: { correct: 12, total: 30 },
        },
      }),
      ibge
    );
    assert.equal(analysis.cutoff.passed, false);
    assert.equal(analysis.hasDetail, false, 'registro legado sem detalhe');
  });

  test('com detalhe: perda ponderada e fila de revisão ordenada', () => {
    const detail = (
      questionId: string,
      subjectId: SimuladoRecord['bySubject'] extends never ? never : 'portugues' | 'ibge_tecnicos',
      topicId: string,
      isCorrect: boolean
    ) => ({
      questionId,
      subjectId,
      topicId,
      module: subjectId === 'ibge_tecnicos' ? ('especificos' as const) : ('gerais' as const),
      weight: 1,
      selectedIndex: isCorrect ? 0 : 1,
      correctIndex: 0,
      isCorrect,
      timeSpentSec: 120,
    });
    const analysis = analyzeSimulado(
      record({
        questionDetails: [
          detail('a', 'ibge_tecnicos', 'ibge-rec-ct-01', false),
          detail('b', 'ibge_tecnicos', 'ibge-rec-ct-01', false),
          detail('c', 'portugues', 'ibge-rec-pt-01', false),
          detail('d', 'portugues', 'ibge-rec-pt-01', true),
        ],
      }),
      ibge
    );
    assert.equal(analysis.hasDetail, true);
    assert.ok(analysis.reviewNext.length > 0);
    const priorities = analysis.reviewNext.map((item) => item.priority);
    assert.deepEqual(priorities, [...priorities].sort((x, y) => y - x));
    assert.equal(analysis.time.source, 'por-questao');
  });
});

describe('refino: patentes por concurso e XP monotônico', () => {
  test('XP monotônico: re-acertar vale +0 e nunca subtrai (4a)', () => {
    for (const [difficulty, base] of [['facil', 5], ['medio', 8], ['dificil', 12]] as const) {
      assert.equal(questionXpOf({ isCorrect: true, difficulty, attempts: 1 }), base);
      assert.equal(questionXpOf({ isCorrect: true, difficulty, attempts: 2 }), base);
      assert.equal(questionXpOf({ isCorrect: true, difficulty, attempts: 9 }), base);
      assert.equal(questionXpOf({ isCorrect: false, difficulty, attempts: 1 }), 2);
      assert.equal(questionXpOf({ isCorrect: false, difficulty, attempts: 2, everCorrect: true }), base);
    }
  });

  test('patentes: mesmos limiares, nomes por família, trocar não perde XP', () => {
    assert.equal(patenteFamilyForContest('bcb-2026'), 'bancario');
    assert.equal(patenteFamilyForContest('bb-escriturario'), 'bancario');
    assert.equal(patenteFamilyForContest('iprev-ma-2026'), 'previdencia');
    assert.equal(patenteFamilyForContest('inss-tecnico'), 'previdencia');
    assert.equal(patenteFamilyForContest('enem-2026'), 'enem');
    assert.equal(patenteFamilyForContest('ita-2027'), 'ita');
    assert.equal(patenteFamilyForContest('oab-exame-ordem'), 'juridico');
    assert.equal(patenteFamilyForContest('tj-ma-tecnico'), 'juridico');
    assert.equal(patenteFamilyForContest('tce-ma-tecnico'), 'fiscalizacao');
    assert.equal(patenteFamilyForContest('detran-ma-assistente'), 'transito');
    assert.equal(patenteFamilyForContest('contest-custom-xyz'), 'generica');
    assert.equal(patenteFamilyForContest(undefined), 'ibge');
    for (const id of ['ibge-apm-2026', 'bcb-2026', 'iprev-ma-2026', 'enem-2026', 'oab-exame-ordem']) {
      const ladder = getPatenteLadder(id);
      assert.equal(ladder.length, 18);
      assert.deepEqual(ladder.map((e) => e.minXp), XP_LEVELS.map((e) => e.minXp));
    }
    assert.equal(patenteForXp(5000, 'bcb-2026').name, 'Analista de Regulação');
    assert.equal(patenteForXp(5000, 'ibge-apm-2026').name, 'Analista de Setor');
    const state = createInitialStudyState();
    state.watchedVideos = Array.from({ length: 200 }, (_, i) => `v${i}`);
    const ibge = computeProgression({ ...state, activeContestId: 'ibge-apm-2026' }, NOW);
    const bcb = computeProgression({ ...state, activeContestId: 'bcb-2026' }, NOW);
    assert.equal(bcb.totalXp, ibge.totalXp);
    assert.equal(bcb.level, ibge.level);
    assert.notEqual(bcb.levelName, ibge.levelName);
  });
});

describe('refino: selo de corte antigo (4b) e sync com aparelho antigo (4c)', () => {
  const ibgeSim = (partial: Partial<SimuladoRecord>): SimuladoRecord => ({
    id: 'SIM-1', title: 'Simulado', mode: 'completo_80', createdAt: NOW,
    durationSec: 7200, totalQuestions: 60, geraisCorrect: 0, geraisTotal: 30,
    especificosCorrect: 0, especificosTotal: 30, score: 0, maxScore: 60,
    passedCutoff: true, bySubject: {}, contestId: 'ibge-apm-2026', ...partial,
  });
  const bySubject = (pt: number, rlm: number, tec: number) => ({
    portugues: { correct: pt, total: 15 },
    rlm: { correct: rlm, total: 15 },
    ibge_tecnicos: { correct: tec, total: 30 },
  });
  const normalizedSim = (record: SimuladoRecord) => {
    const state = createInitialStudyState();
    state.simulados = [record];
    return normalizeStudyState(state).simulados[0];
  };

  test('IBGE: selo antigo true com 12/60 vira false e preserva o original', () => {
    const out = normalizedSim(ibgeSim({ geraisCorrect: 7, especificosCorrect: 5, bySubject: bySubject(4, 3, 5) }));
    assert.equal(out.passedCutoff, false);
    assert.equal(out.passedCutoffAsRecorded, true);
  });

  test('IBGE: zerado numa disciplina reprova; legado sem contestId é inferido', () => {
    assert.equal(normalizedSim(ibgeSim({ geraisCorrect: 15, especificosCorrect: 17, bySubject: bySubject(15, 0, 17) })).passedCutoff, false);
    const legacy = ibgeSim({ geraisCorrect: 5, especificosCorrect: 5, bySubject: bySubject(3, 2, 5) });
    delete legacy.contestId;
    const out = normalizedSim(legacy);
    assert.equal(out.contestId, 'ibge-apm-2026');
    assert.equal(out.passedCutoff, false);
  });

  test('indeterminável não inventa: IBGE oficial sem bySubject acima de 18 é null', () => {
    const rec = ibgeSim({ geraisCorrect: 15, especificosCorrect: 10, bySubject: {} });
    assert.equal(effectivePassedCutoffForRecord(rec), null);
    assert.equal(normalizedSim(rec).passedCutoff, true, 'gravado mantido');
  });

  test('BCB 15+25 e IPREV média 6,00 recalculam dos agregados', () => {
    assert.equal(normalizedSim(ibgeSim({
      contestId: 'bcb-2026', totalQuestions: 80, geraisCorrect: 14,
      especificosCorrect: 30, especificosTotal: 50,
    })).passedCutoff, false);
    assert.equal(normalizedSim(ibgeSim({
      contestId: 'iprev-ma-2026', totalQuestions: 50, geraisCorrect: 12, geraisTotal: 20,
      especificosCorrect: 18, especificosTotal: 30, passedCutoff: false,
    })).passedCutoff, true);
  });

  test('aparelho antigo sem questionReview não apaga a fila (nos dois sentidos)', () => {
    const DAY = 24 * 60 * 60 * 1000;
    const t0 = new Date(2027, 0, 1, 12).getTime();
    const novo = createInitialStudyState();
    novo.updatedAt = t0 + 10 * DAY;
    novo.answers = { q1: answer({ questionId: 'q1', isCorrect: false, answeredAt: t0 }) };
    novo.questionReview = {
      q1: { questionId: 'q1', stage: 2, nextReviewAt: t0 + 11 * DAY,
            lastReviewedAt: t0 + 4 * DAY, reviewsCount: 2, lapses: 0, updatedAt: t0 + 4 * DAY },
    };
    const antigo = createInitialStudyState();
    antigo.updatedAt = t0 + 10 * DAY + 1000;
    antigo.answers = { q1: answer({ questionId: 'q1', isCorrect: false, answeredAt: t0 }) };
    delete antigo.questionReview;
    assert.equal(mergeStudyStates(novo, antigo).questionReview?.q1.stage, 2);
    assert.equal(mergeStudyStates(antigo, novo).questionReview?.q1.stage, 2);
    const merged = mergeStudyStates(novo, antigo);
    assert.deepEqual(mergeStudyStates(merged, antigo).questionReview, merged.questionReview);
  });

  test('campo de topo desconhecido atravessa o merge (ausente não apaga)', () => {
    const local = createInitialStudyState();
    local.updatedAt = 2000;
    const remote = createInitialStudyState() as UserStudyState & Record<string, unknown>;
    remote.updatedAt = 1000;
    remote.campoFuturo = { aninhado: [1, 2, 3] };
    const merged = mergeStudyStates(local, remote) as UserStudyState & Record<string, unknown>;
    assert.deepEqual(merged.campoFuturo, { aninhado: [1, 2, 3] });
  });
});

describe('renderizador de questão (parser puro, sem DOM)', () => {
  test('incisos romanos corridos viram itens com marcador; comando sai do último', () => {
    const blocks = parseQuestionText(
      'Analise estas afirmativas: I. A criação de cargo depende de lei. II. As atribuições podem ser cometidas. III. Os cargos isolados não integram classes. A partir dessa análise, pode-se afirmar que',
    );
    assert.deepEqual(blocks.map((b) => b.kind), ['paragraph', 'items', 'paragraph']);
    const items = blocks[1];
    assert.equal(items.kind, 'items');
    if (items.kind === 'items') {
      assert.deepEqual(items.items.map((i) => i.marker), ['I.', 'II.', 'III.']);
      assert.equal(items.items[2].text, 'Os cargos isolados não integram classes.');
    }
    const last = blocks[2];
    assert.equal(last.kind === 'paragraph' && last.command, true);
  });

  test('incisos em linhas próprias agrupam; intro não vira comando', () => {
    const blocks = parseQuestionText('Avalie as afirmativas:\nI. Primeira.\nII. Segunda.\nIII. Terceira.');
    assert.deepEqual(blocks.map((b) => b.kind), ['paragraph', 'items']);
    assert.equal(blocks[0].kind === 'paragraph' && blocks[0].command, undefined);
  });

  test('itens a)/b) e 1./2. corridos; item embutido na frase não quebra', () => {
    const letras = parseQuestionText('Julgue os itens: a) o primeiro trata do tema; b) o segundo trata de outro; c) o terceiro fecha.');
    assert.equal(letras[1].kind, 'items');
    const numeros = parseQuestionText('Analise a divisão abaixo. 1. convicção – con-vic-ção. 2. abstrato – ab-stra-to. 3. transparência – trans-pa-rên-cia. Está correta apenas a');
    assert.deepEqual(numeros.map((b) => b.kind), ['paragraph', 'items', 'paragraph']);
    const embutido = parseQuestionText('Deve-se rejeitar o argumento de que a) uma das causas seja b) o alto custo do crédito no país inteiro.');
    assert.deepEqual(embutido.map((b) => b.kind), ['paragraph']);
  });

  test('decimal, milhar, artigo e capítulo não viram inciso', () => {
    const blocks = parseQuestionText(
      'Conforme o art. 5º da Lei nº 8.069/90 e o capítulo I. Das disposições, o valor de 2,5 mil, 1.000 unidades e 3.75% do total foi apurado pela equipe de coleta.',
    );
    assert.deepEqual(blocks.map((b) => b.kind), ['paragraph']);
  });

  test('texto-base entre aspas vira bloco de citação e comando destaca', () => {
    const blocks = parseQuestionText(
      'Considere o período: "Embora o orçamento administrativo tenha sido reduzido, a unidade manteve o padrão de atendimento ao cidadão." Assinale a reescrita correta.',
    );
    assert.deepEqual(blocks.map((b) => b.kind), ['paragraph', 'quote', 'paragraph']);
    assert.equal(blocks[2].kind === 'paragraph' && blocks[2].command, true);
    const apoio = parseQuestionText('É CORRETO afirmar que a resposta é uma\n\n[Texto de apoio: "Era uma vez uma cidade."]');
    assert.equal(apoio[1].kind, 'quote');
    assert.equal(apoio[1].kind === 'quote' && apoio[1].label, 'Texto de apoio');
    assert.equal(apoio[0].kind === 'paragraph' && apoio[0].command, true);
  });

  test('parágrafos \\n\\n e comando colado em parágrafo longo separam', () => {
    const dois = parseQuestionText('Contexto da situação apresentada ao candidato.\n\nAssinale a alternativa correta.');
    assert.equal(dois.length, 2);
    assert.equal(dois[1].kind === 'paragraph' && dois[1].command, true);
    const colado = parseQuestionText(
      'Um recenseador percorreu um setor com muitos domicílios ocupados e vagos durante a coleta do censo no município inteiro. Considerando os dados apresentados, assinale a alternativa que indica corretamente o total de domicílios ocupados.',
    );
    assert.equal(colado.length, 2);
    assert.equal(colado[1].kind === 'paragraph' && colado[1].command, true);
    // Enunciado curto único não ganha destaque (não é "comando solto").
    const curto = parseQuestionText('Assinale a alternativa correta.');
    assert.equal(curto[0].kind === 'paragraph' && curto[0].command, undefined);
  });

  test('markdown e HTML legado viram estilo; HTML arbitrário fica texto (XSS)', () => {
    assert.deepEqual(parseInline('Use **negrito**, *itálico*, <u>sublinhado</u> e <b>forte</b>.'), [
      { text: 'Use ' },
      { text: 'negrito', bold: true },
      { text: ', ' },
      { text: 'itálico', italic: true },
      { text: ', ' },
      { text: 'sublinhado', underline: true },
      { text: ' e ' },
      { text: 'forte', bold: true },
      { text: '.' },
    ]);
    const xss = parseInline('<script>alert(1)</script> e <img src=x onerror=alert(1)>');
    assert.deepEqual(xss, [{ text: '<script>alert(1)</script> e <img src=x onerror=alert(1)>' }]);
    // Lacuna e multiplicação não são markdown.
    assert.deepEqual(parseInline('A lacuna ____ vale 2 * 3 * 4.'), [{ text: 'A lacuna ____ vale 2 * 3 * 4.' }]);
  });

  test('normalização de espaços/pontuação colada e caixa alta da banca', () => {
    assert.deepEqual(parseInline('palavra.Outra frase,então  segue .'), [
      { text: 'palavra. Outra frase, então segue.' },
    ]);
    const caps = parseInline('Assinale a INCORRETA, EXCETO uma.', { highlightCaps: true });
    assert.deepEqual(caps.filter((s) => s.bold).map((s) => s.text), ['INCORRETA', 'EXCETO']);
  });

  test('explicação: gabarito em negrito, parágrafos e itens (A)/(B)', () => {
    const longa = parseQuestionText(
      'A. A única palavra paroxítona é gratuito. As demais são polissílabas. Esta questão é aparentemente fácil, mas a brincadeira está em suscitar dúvida no candidato a respeito da pronúncia adequada da palavra em questão. Se fosse a segunda opção, teríamos um hiato e a palavra seria proparoxítona, mudando a classificação pedida. Portanto, atenção redobrada com esse tipo de pegadinha clássica que a banca examinadora costuma repetir em provas de língua portuguesa.',
      'explanation',
    );
    assert.ok(longa.length >= 2);
    assert.ok(longa[0].kind === 'paragraph' && longa[0].text.startsWith('**A.**'));
    const itens = parseQuestionText(
      'Em (A), "visar" no sentido de almejar é transitivo indireto e exige preposição. Em (B), "assistir" no sentido de presenciar também pede preposição adequada. Em (C), a regência está correta conforme a norma culta.',
      'explanation',
    );
    assert.equal(itens[0].kind, 'items');
    if (itens[0].kind === 'items') assert.deepEqual(itens[0].items.map((i) => i.marker), ['(A)', '(B)', '(C)']);
  });
});

// ---------------------------------------------------------------------------
// Rodada qualidade do banco: quarentena, motor e travas.
// ---------------------------------------------------------------------------
describe('quarentena de questão quebrada', () => {
  const ibge = BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'];
  const filter = (overrides: Partial<QuestionFilter> = {}): QuestionFilter => ({
    subjectId: 'all',
    topicId: 'all',
    difficulty: 'all',
    source: 'all',
    status: 'all',
    contestId: ibge.id,
    contestName: ibge.name,
    contestBanca: ibge.banca,
    search: '',
    page: 0,
    pageSize: 100000,
    ...overrides,
  });
  const withQuarantine = (ids: string[], run: () => void) => {
    // Soma ao registro real (que pode ter entradas das frentes de dados):
    // substituir ressuscitaria as quarentenadas reais durante o teste.
    const merged: Record<string, { reason: string; since: string }> = {};
    for (const id of quarantinedQuestionIds()) {
      const entry = quarantineReason(id);
      if (entry) merged[id] = entry;
    }
    for (const id of ids) merged[id] = { reason: 'teste', since: '2027-01-02' };
    __setQuarantineForTests(merged);
    try {
      run();
    } finally {
      __setQuarantineForTests(null);
    }
  };

  test('sai do treino em todo status, dos contadores e do gêmeo de conteúdo', () => {
    const bank = queryQuestionPage(filter(), {}, [], [], ibge.subjects);
    const target = bank.items.find((q) => q.source === 'curada') as Question;
    const twin: Question = { ...target, id: 'COPIA-GEMEA-TESTE', source: 'propria' };
    const answers = {
      [target.id]: answer({ questionId: target.id, isCorrect: false, answeredAt: NOW - 3 * 86400000 }),
    };
    withQuarantine([target.id], () => {
      for (const status of ['all', 'unanswered', 'wrong', 'correct', 'favorites'] as const) {
        const page = queryQuestionPage(
          filter({ status }),
          answers,
          [target.id],
          [twin],
          ibge.subjects
        );
        assert.ok(!page.items.some((q) => q.id === target.id), `status ${status} vazou a quarentenada`);
        assert.ok(!page.items.some((q) => q.id === twin.id), `status ${status} vazou o gêmeo`);
      }
      const page = queryQuestionPage(filter(), answers, [], [twin], ibge.subjects);
      assert.equal(page.totalInBank, bank.totalInBank - 1);
      assert.ok(page.stats.quarantined >= 1, 'contador de quarentenadas deveria ser honesto');
      const counts = getSubjectQuestionCounts([], ibge.subjects, ibge.id);
      assert.equal(
        Object.values(counts).reduce((sum, n) => sum + n, 0),
        page.totalInBank
      );
      // Histórico continua resolvível: passado não é reescrito.
      assert.equal(getQuestionById(target.id)?.id, target.id);
    });
    // Fora da quarentena, volta normalmente (o registro real pode ter
    // outras entradas; o contador volta ao valor de antes do teste).
    const restored = queryQuestionPage(filter(), {}, [], [], ibge.subjects);
    assert.ok(restored.items.some((q) => q.id === target.id));
    assert.equal(restored.stats.quarantined, bank.stats.quarantined);
    assert.equal(restored.totalInBank, bank.totalInBank);
  });

  test('sai do caderno inédito e do simulado do banco', () => {
    const examA = getExclusiveSimuladosForContest(ibge.id)[0];
    const target = examA.questions[0];
    withQuarantine([target.id], () => {
      const exams = getExclusiveSimuladosForContest(ibge.id);
      assert.equal(exams[0].questions.length, examA.questions.length - 1);
      const completo = buildSimuladoQuestions('completo_80', [], undefined, ibge.subjects, {
        id: ibge.id, name: ibge.name, banca: ibge.banca,
        totalQuestions: ibge.totalQuestions,
        generalQuestions: ibge.generalQuestions,
        specificQuestions: ibge.specificQuestions,
      }, []);
      assert.ok(!completo.some((q) => q.id === target.id));
      assert.equal(completo.length, examA.questions.length - 1);
    });
    const custom: Question = {
      id: 'CUSTOM-QUARENTENA-TESTE',
      subjectId: 'portugues',
      topicId: 'pt-1',
      topicTitle: 'Teste',
      difficulty: 'medio',
      source: 'propria',
      banca: 'Teste',
      statement: 'Questão própria de teste para quarentena no simulado por matéria?',
      options: ['um.', 'dois.', 'três.', 'quatro.', 'cinco.'],
      correctIndex: 0,
      explanation: 'Explicação de teste suficientemente longa para a questão sintética.',
    };
    const bcb = BUILTIN_CONTEST_CONFIGS['bcb-2026'];
    withQuarantine([custom.id], () => {
      const materia = buildSimuladoQuestions('materia', [custom], 'portugues', bcb.subjects, {
        id: bcb.id, name: bcb.name, banca: bcb.banca, totalQuestions: bcb.totalQuestions,
      });
      assert.ok(!materia.some((q) => q.id === custom.id));
    });
  });

  test('sai da fila Revisar hoje sem tocar histórico nem XP', () => {
    const state = createInitialStudyState();
    state.answers = {
      'quebrada-1': answer({ questionId: 'quebrada-1', isCorrect: false, answeredAt: NOW - 3 * 86400000 }),
      'saudavel-1': answer({ questionId: 'saudavel-1', isCorrect: false, answeredAt: NOW - 3 * 86400000 }),
    };
    const xpBefore = computeProgression(state, NOW).totalXp;
    withQuarantine(['quebrada-1'], () => {
      const due = getDueReviews(state, NOW);
      assert.ok(!due.items.some((item) => item.id === 'quebrada-1'));
      assert.ok(due.items.some((item) => item.id === 'saudavel-1'));
      assert.equal(due.quarantinedCount, 1);
      assert.equal(computeProgression(state, NOW).totalXp, xpBefore);
      assert.ok(state.answers['quebrada-1'], 'resposta antiga não pode ser apagada');
    });
    const dueAfter = getDueReviews(state, NOW);
    assert.ok(dueAfter.items.some((item) => item.id === 'quebrada-1'));
    assert.equal(dueAfter.quarantinedCount, 0);
  });
});

describe('motor do banco: reshuffle, busca e filtros combinados', () => {
  const synthetic = (overrides: Partial<Question> = {}): Question => ({
    id: 'SINTETICA-1',
    subjectId: 'portugues',
    topicId: 'pt-1',
    topicTitle: 'Teste',
    difficulty: 'medio',
    source: 'curada',
    banca: 'Teste',
    statement: 'Enunciado sintético de teste do motor de questões?',
    options: ['alfa.', 'beta.', 'gama.', 'delta.', 'épsilon.'],
    correctIndex: 4,
    explanation: 'Explicação sintética sem citar letra de alternativa alguma aqui.',
    ...overrides,
  });

  test('reshuffle não embaralha questão cuja explicação cita a letra', () => {
    const cited = synthetic({ explanation: 'E. O pois pode ser conjunção explicativa ou causal.' });
    for (const seed of [1, 7, 42, 999]) {
      const shuffled = reshuffleQuestionOptions(cited, seed);
      assert.equal(shuffled.correctIndex, 4);
      assert.deepEqual(shuffled.options, cited.options);
    }
    const plain = synthetic();
    const moved = [1, 7, 42, 999].some(
      (seed) => reshuffleQuestionOptions(plain, seed).correctIndex !== 4
    );
    assert.ok(moved, 'questão sem citação continua embaralhando');
    const shuffled = reshuffleQuestionOptions(plain, 42);
    assert.equal(shuffled.options[shuffled.correctIndex], 'épsilon.');
  });

  test('busca encontra termo que só aparece numa alternativa', () => {
    const ibge = BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'];
    const custom = synthetic({
      id: 'CUSTOM-BUSCA-TESTE',
      source: 'propria',
      options: ['subsistência familiar.', 'beta.', 'gama.', 'delta.', 'épsilon.'],
      correctIndex: 0,
    });
    const page = queryQuestionPage(
      {
        subjectId: 'all', topicId: 'all', difficulty: 'all', source: 'all', status: 'all',
        contestId: ibge.id, contestName: ibge.name, contestBanca: ibge.banca,
        search: 'subsistencia', page: 0, pageSize: 100000,
      },
      {}, [], [custom], ibge.subjects
    );
    assert.ok(page.items.some((q) => q.id === custom.id));
  });

  test('filtros combinados: contadores coerentes e esgotamento honesto', () => {
    const ibge = BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'];
    const base: QuestionFilter = {
      subjectId: 'all', topicId: 'all', difficulty: 'all', source: 'all', status: 'all',
      contestId: ibge.id, contestName: ibge.name, contestBanca: ibge.banca,
      search: '', page: 0, pageSize: 100000,
    };
    const combo = queryQuestionPage(
      { ...base, difficulty: 'dificil', source: 'curada', banca: 'Cesgranrio' },
      {}, [], [], ibge.subjects
    );
    assert.equal(combo.totalMatched, combo.stats.pool);
    assert.equal(combo.stats.unseen, combo.stats.pool);
    assert.ok(combo.items.every((q) => q.difficulty === 'dificil' && q.source === 'curada'));
    // Responder o banco inteiro esgota "Só não respondidas" sem mentir
    // nos contadores de erradas/acertadas.
    const bank = queryQuestionPage(base, {}, [], [], ibge.subjects);
    const answers: Record<string, ReturnType<typeof answer>> = {};
    bank.items.forEach((q, i) => {
      answers[q.id] = answer({
        questionId: q.id, subjectId: q.subjectId, topicId: q.topicId,
        isCorrect: i % 2 === 0, answeredAt: NOW - 86400000,
      });
    });
    const exhausted = queryQuestionPage({ ...base, status: 'unanswered' }, answers, [], [], ibge.subjects);
    assert.equal(exhausted.totalMatched, 0);
    assert.equal(exhausted.stats.unseen, 0);
    assert.equal(exhausted.stats.wrong + exhausted.stats.correct, exhausted.stats.pool);
    const wrong = queryQuestionPage({ ...base, status: 'wrong' }, answers, [], [], ibge.subjects);
    assert.equal(wrong.totalMatched, wrong.stats.wrong);
  });
});

describe('travas de qualidade do banco (predicados)', () => {
  const synthetic = (overrides: Partial<Question> = {}): Question => ({
    id: 'SINTETICA-1',
    subjectId: 'portugues',
    topicId: 'pt-1',
    topicTitle: 'Teste',
    difficulty: 'medio',
    source: 'curada',
    banca: 'FGV',
    statement: 'Enunciado sintético de teste das travas de qualidade?',
    options: ['alfa.', 'beta.', 'gama.', 'delta.', 'épsilon.'],
    correctIndex: 0,
    explanation: 'Explicação sintética suficientemente longa para o teste das travas.',
    ...overrides,
  });

  test('alternativas equivalentes: número formatado sim, crase não', () => {
    assert.ok(hasEquivalentOptions(synthetic({ options: ['1.000', '1000', '2', '3', '4'] })));
    assert.ok(hasEquivalentOptions(synthetic({ options: ['R$ 10,00', '10', '2', '3', '4'] })));
    assert.ok(!hasEquivalentOptions(synthetic({
      options: ['obedeceu às diretrizes.', 'obedeceu as diretrizes.', 'obedeceu à diretrizes.', 'x.', 'y.'],
    })));
  });

  test('explicação afirmando outra letra é detectada; discutir alternativas não', () => {
    assert.equal(
      explanationLetterDivergence(synthetic({
        correctIndex: 2,
        explanation: 'C. O gabarito oficial foi a letra E. Eu discordo da banca neste item.',
      })),
      'E'
    );
    assert.equal(
      explanationLetterDivergence(synthetic({
        correctIndex: 2,
        explanation: 'D. A alternativa errada é a primeira, pelo motivo explicado aqui.',
      })),
      'D'
    );
    assert.equal(
      explanationLetterDivergence(synthetic({
        correctIndex: 0,
        explanation: 'Na letra B, o verbo pede preposição; na letra C, falta crase. A correta é a primeira.',
      })),
      null
    );
  });

  test('texto-base ausente, vocabulário, viés de lote e similaridade', () => {
    assert.ok(missingBaseTextSuspect(synthetic({ statement: 'Tomando o trecho acima como período composto, há:' })));
    assert.ok(!missingBaseTextSuspect(synthetic({
      statement: '“A equipe percorreu todas as vias previstas no roteiro.” No trecho acima, o verbo indica:',
    })));
    assert.ok(vocabularyIssues(synthetic({ banca: 'Desconhecida' }), new Set()).length > 0);
    assert.ok(vocabularyIssues(
      synthetic({ examInfo: { banca: 'FGV', orgao: 'X', ano: 1800, cargo: 'Y', contestId: 'nada' } }),
      new Set(['bcb-2026'])
    ).length >= 2);
    assert.equal(vocabularyIssues(synthetic(), new Set()).length, 0);
    const biased = Array.from({ length: 50 }, (_, i) =>
      synthetic({ id: `LOTE-X-${i}`, correctIndex: 0 })
    );
    assert.equal(loteBiases(biased).length, 1);
    const balanced = Array.from({ length: 50 }, (_, i) =>
      synthetic({ id: `LOTE-Y-${i}`, correctIndex: i % 5 })
    );
    assert.equal(loteBiases(balanced).length, 0);
    const dup = [
      synthetic({ id: 'DUP-1' }),
      synthetic({ id: 'DUP-2' }),
      synthetic({ id: 'DUP-3', statement: 'Outro enunciado completamente diferente do primeiro?' }),
    ];
    assert.equal(similarPairs(dup).count, 1);
  });
});

// QA adversarial (rodada pós-PR #21): persistência/sync, questões/XP,
// dashboard/offline e extras — módulos próprios p/ não colidir nomes.
import './testes-qa-persistencia';
import './testes-qa-questoes';
import './testes-qa-dashboard';
import './testes-qa-extras';
import './testes-refinos';
// QA profunda 2 (ângulos novos): concorrência/PWA, escala/consistência,
// fuzzing/acessibilidade e redundâncias.
import { registrarTestesQa2Concorrencia } from './testes-qa2-concorrencia';
registrarTestesQa2Concorrencia();
import './testes-qa2-escala';
import './testes-qa2-fuzz';
import './testes-qa2-redundancia';
// QA+Design (foco design): dashboard/diálogos, questões/simulado,
// estudos e CSS/tokens.
import './testes-qa-design-dashboard';
import './testes-qa-design-questoes';
import './testes-qa-design-estudos';
import './testes-qa-design-css';
// Estudo profundo — bugs visuais (Dashboard/nav, Questões/Simulado/Revisão,
// Estudos, Redação/Kanban/Lab/diálogos): só regressões de bug claro.
import './testes-qa-visual-dashboard-nav';
import './testes-qa-visual-questoes';
import './testes-qa-visual-estudos2';
import './testes-visual-restante';
// QA 3 — pendências e sistemas (vídeos, diálogos/offline, kanban/lab, sistemas).
import './testes-qa3-videos';
import './testes-qa3-dialogos';
import './testes-qa3-kanban-lab';
import './testes-qa3-sistemas';
import './testes-anti-repeticao';
import './testes-qualidade-banco';
