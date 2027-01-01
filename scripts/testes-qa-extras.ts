import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { computeNextSm2, buildFlashcardProgress, formatIntervalLabel } from '../src/services/spacedRepetition';
import { DEFAULT_POMODORO, normalizePersistedPomodoro, resolvePomodoroOnLoad } from '../src/services/pomodoroState';
import { classifyQuestion, getUncharacterizedQuestions, isQuestionCharacterized } from '../src/services/questionClassifier';
import { fetchEnemPublicQuestions, fetchExternalQuestionsApi, repairExistingEnemImages } from '../src/services/publicExamApi';
import { parseGabaritoMap, parseQuestionsFromPdfText } from '../src/services/pdfExamImporter';
import { matchesSearchTokens, normalizeSearch, searchTokens } from '../src/services/shared';

describe('SM-2 bordas', () => {
  test('cartão novo: again=0, hard/good=1, easy=4', () => {
    assert.equal(computeNextSm2(undefined, 'again').intervalDays, 0);
    assert.equal(computeNextSm2(undefined, 'hard').intervalDays, 1);
    assert.equal(computeNextSm2(undefined, 'good').intervalDays, 1);
    assert.equal(computeNextSm2(undefined, 'easy').intervalDays, 4);
  });
  test('again repetido respeita ease mínimo 1.3 e vence agora', () => {
    let cur = buildFlashcardProgress(undefined, 'x', 'again', 1000);
    for (let i = 0; i < 20; i++) cur = buildFlashcardProgress(cur, 'x', 'again', 1000 + i);
    assert.equal(cur.easeFactor, 1.3);
    assert.equal(cur.nextReviewAt, 1019);
    assert.equal(cur.reviewsCount, 21);
  });
  test('registro corrompido: ease/level/reviews/intervalo saneados', () => {
    const bad = { cardId: 'x', level: NaN, lastReviewedAt: 0, nextReviewAt: 0, reviewsCount: NaN, easeFactor: 100, intervalDays: 1e9 } as never;
    const r = computeNextSm2(bad, 'easy');
    assert.ok(r.easeFactor <= 3 && r.intervalDays <= 3650 && Number.isFinite(r.level));
    assert.equal(computeNextSm2({ ...(bad as object), easeFactor: 0.5 } as never, 'good').easeFactor, 1.3);
    assert.equal(buildFlashcardProgress(bad, 'x', 'good', 5000).reviewsCount, 1);
    assert.ok(Number.isFinite(buildFlashcardProgress(bad, 'x', 'easy', NaN).nextReviewAt));
  });
  test('formatIntervalLabel não gera NaNm/Infinitym/1.5d', () => {
    assert.equal(formatIntervalLabel(NaN), 'Agora');
    assert.equal(formatIntervalLabel(Infinity), 'Agora');
    assert.equal(formatIntervalLabel(1.5), '2d');
    assert.equal(formatIntervalLabel(30), '1 mês');
  });
});

describe('Pomodoro bordas', () => {
  const now = new Date(2027, 0, 2, 12).getTime();
  test('foco expirado offline avança 1 fase, pausa e gera crédito do dia do fim', () => {
    const ended = new Date(2027, 0, 1, 23, 50).getTime();
    const r = resolvePomodoroOnLoad({ ...DEFAULT_POMODORO, running: true, endAt: ended }, now);
    assert.equal(r.mode, 'break');
    assert.equal(r.running, false);
    assert.equal(r.pendingCredit?.dateISO, '2027-01-01');
    assert.equal(r.pendingCredit?.sessionId, `POM-${ended}`);
    assert.equal(r.cyclesCompleted, 1);
  });
  test('pausa longa expirada volta para foco sem crédito fantasma', () => {
    const r = resolvePomodoroOnLoad({ ...DEFAULT_POMODORO, mode: 'break', running: true, endAt: now - 86400000 }, now);
    assert.equal(r.mode, 'focus');
    assert.equal(r.pendingCredit, null);
    assert.equal(r.secondsLeft, 25 * 60);
  });
  test('relógio para trás: restante limitado à duração da fase', () => {
    const r = resolvePomodoroOnLoad({ ...DEFAULT_POMODORO, running: true, endAt: now + 3600000 }, now);
    assert.equal(r.running, true);
    assert.equal(r.secondsLeft, 1500);
  });
  test('pendingCredit corrompido é descartado (Infinity, 0.4min, data fantasma)', () => {
    for (const minutes of [Infinity, 0.4, NaN, -5]) {
      const r = normalizePersistedPomodoro({ ...DEFAULT_POMODORO, pendingCredit: { sessionId: 'POM-1', minutes, subjectId: 'geral', dateISO: '2027-01-01', endedAt: now } });
      assert.equal(r.pendingCredit, null, `minutes=${minutes}`);
    }
    const r = normalizePersistedPomodoro({ ...DEFAULT_POMODORO, pendingCredit: { sessionId: 'POM-1', minutes: 25, subjectId: 'geral', dateISO: '2027-99-99', endedAt: now } });
    assert.equal(r.pendingCredit?.dateISO, '2027-01-02');
  });
  test('entrada lixo vira padrão; pausado volta pausado', () => {
    assert.deepEqual(normalizePersistedPomodoro('lixo'), DEFAULT_POMODORO);
    const r = resolvePomodoroOnLoad({ ...DEFAULT_POMODORO, running: false, secondsLeft: 600 }, now);
    assert.equal(r.secondsLeft, 600);
    assert.equal(r.running, false);
  });
});

describe('classificador', () => {
  test('substring dentro de palavra não classifica (IA em Maria, RE em alternativa)', () => {
    assert.equal(classifyQuestion('Maria foi à praia com a família.'), null);
    assert.equal(classifyQuestion('Assinale a alternativa correta sobre o tema.'), null);
  });
  test('sem acento casa com termo acentuado e vice-versa', () => {
    assert.equal(classifyQuestion('Questão de concordancia verbal')?.subjectId, 'portugues');
    assert.equal(classifyQuestion('Explique a negação da proposição')?.subjectId, 'rlm');
  });
  test('subjectName vem de allSubjects; entrada vazia/nula → null', () => {
    const r = classifyQuestion('ortografia e acentuação', undefined, [
      { id: 'portugues', name: 'Língua Portuguesa', topics: [{ id: 'pt-9', title: 'Ortografia' }] },
    ] as never);
    assert.equal(r?.subjectName, 'Língua Portuguesa');
    assert.equal(r?.topicId, 'pt-9');
    assert.equal(classifyQuestion(''), null);
    assert.equal(classifyQuestion(null as never), null);
  });
  test('getUncharacterized tolera lixo', () => {
    assert.deepEqual(getUncharacterizedQuestions(null as never, new Set()), []);
    assert.equal(isQuestionCharacterized(null as never, null as never), false);
  });
});

describe('shared busca', () => {
  test('acentos e tokens em qualquer ordem', () => {
    assert.equal(normalizeSearch('Português ÇÃ'), 'portugues ca');
    assert.equal(normalizeSearch(null as never), '');
    assert.ok(matchesSearchTokens(normalizeSearch('Crase — Língua Portuguesa'), searchTokens('portugues crase')));
    assert.ok(matchesSearchTokens('qualquer', searchTokens('   ')));
  });
});

const alt = (letter: string, text: string, isCorrect = false) => ({ letter, text, file: null, isCorrect });
const baseQ = {
  title: 'Q1', index: 1, discipline: 'linguagens', language: 'portugues', year: 2024,
  context: 'Texto base suficientemente longo para a questão de interpretação textual proposta.',
  files: [], alternativesIntroduction: 'Assinale a correta.', correctAlternative: 'B',
  alternatives: [alt('A', 'um'), alt('B', 'dois', true), alt('C', 'tres'), alt('D', 'quatro'), alt('E', 'cinco')],
};
function mockFetch(payload: unknown) {
  (globalThis as { fetch: unknown }).fetch = async () => ({ ok: true, status: 200, json: async () => payload });
}

describe('API ENEM resposta inesperada', () => {
  test('payloads malformados retornam [] sem lançar', async () => {
    for (const payload of [null, { questions: { a: 1 } }, { questions: 'abc' }, { questions: [{ ...baseQ, alternatives: 'abcde' }] },
      { questions: [{ ...baseQ, alternatives: [null, ...baseQ.alternatives.slice(1)] }] },
      { questions: [{ ...baseQ, context: 42 }] },
      { questions: [{ ...baseQ, alternatives: [...baseQ.alternatives, alt('F', 'seis')] }] },
      { questions: [{ ...baseQ, year: undefined, index: undefined }] }]) {
      mockFetch(payload);
      assert.deepEqual(await fetchEnemPublicQuestions({ year: 2024, discipline: 'all', limit: 5 }), []);
    }
  });
  test('gabarito minúsculo e divergência isCorrect×letra: letra oficial manda', async () => {
    mockFetch({ questions: [{ ...baseQ, correctAlternative: 'b', alternatives: baseQ.alternatives.map((a) => ({ ...a, isCorrect: false })) }] });
    assert.equal((await fetchEnemPublicQuestions({ year: 2024, discipline: 'all', limit: 5 }))[0].correctIndex, 1);
    mockFetch({ questions: [{ ...baseQ, correctAlternative: 'E', alternatives: baseQ.alternatives.map((a, i) => ({ ...a, isCorrect: i === 0 })) }] });
    assert.equal((await fetchEnemPublicQuestions({ year: 2024, discipline: 'all', limit: 5 }))[0].correctIndex, 4);
  });
  test('repair não sobrescreve com outra questão', async () => {
    mockFetch({ ...baseQ, index: 99, files: ['https://img.example/x.png'] });
    const q = { id: 'ENEM-2024-Q1', options: ['a', 'b', 'c', 'd', 'e'], correctIndex: 0 } as never;
    const r = await repairExistingEnemImages([q]);
    assert.equal(r.fixedCount, 0);
    assert.equal(r.updated[0].correctIndex, 0);
  });
});

describe('API externa', () => {
  const call = () => fetchExternalQuestionsApi({ endpointUrl: 'https://x.example', targetSubjectId: 'portugues' });
  test('opção vazia/ausente descarta item (gabarito não desloca)', async () => {
    mockFetch([{ statement: 'Pergunta válida aqui?', options: ['', 'x', 'y', 'z', 'w'], gabarito: 'B' }]);
    assert.deepEqual(await call(), []);
    mockFetch([{ statement: 'Pergunta válida aqui?', options: { a: 'x', c: 'y', d: 'z', e: 'w' }, gabarito: 'C' }]);
    assert.deepEqual(await call(), []);
  });
  test('ids duplicados/vazios regenerados; statement não-string descartado', async () => {
    mockFetch([
      { id: 'dup', statement: 'Um?', options: ['a', 'b', 'c', 'd'], gabarito: 'A' },
      { id: 'dup', statement: 'Dois?', options: ['a', 'b', 'c', 'd'], gabarito: 'B' },
      { id: '', statement: 'Tres?', options: ['a', 'b', 'c', 'd'], gabarito: 'A' },
      { statement: { foo: 1 }, options: ['a', 'b', 'c', 'd'] },
    ]);
    const ids = (await call()).map((q) => q.id);
    assert.equal(new Set(ids).size, 3);
    assert.ok(ids.every(Boolean));
  });
  test('json null/string → []', async () => {
    mockFetch(null); assert.deepEqual(await call(), []);
    mockFetch('texto'); assert.deepEqual(await call(), []);
  });
});

describe('importador PDF (parser puro)', () => {
  const exam = [
    'Questão 1 Enunciado suficientemente longo da primeira pergunta aqui? A) primeira B) segunda C) terceira D) quarta',
    'Questão 2 Enunciado suficientemente longo da segunda pergunta aqui? A) um B) dois C) tres D) quatro E) cinco',
    'Questão 3 Enunciado suficientemente longo da terceira pergunta aqui? A) alfa B) beta A) repetida C) gama D) delta',
  ].join(' ');
  test('gabarito E em questão de 4 alternativas descarta, não marca A', () => {
    const qs = parseQuestionsFromPdfText(exam, 'Gabarito 1 - E 2 - C 3 - B', { subjectId: 'portugues', bancaName: 'Teste' });
    assert.equal(qs.length, 1);
    assert.equal(qs[0].correctIndex, 2);
    assert.equal(qs[0].options.length, 5);
  });
  test('sem gabarito importa A-D e A-E válidas; letra repetida descarta', () => {
    const qs = parseQuestionsFromPdfText(exam, '', { subjectId: 'portugues', bancaName: 'Teste' });
    assert.deepEqual(qs.map((q) => q.options.length), [4, 5]);
  });
  test('gabarito: formatos comuns e ano não vira questão 26', () => {
    assert.deepEqual(parseGabaritoMap('1 A 2 B 10 C'), { 1: 'A', 2: 'B', 10: 'C' });
    assert.deepEqual(parseGabaritoMap('Questão 1 - E, Questao 2: C'), { 1: 'E', 2: 'C' });
    assert.deepEqual(parseGabaritoMap('prova de 2026 A turma'), {});
    assert.deepEqual(parseGabaritoMap(null as never), {});
  });
  test('texto vazio/lixo → []', () => {
    assert.deepEqual(parseQuestionsFromPdfText('', '', { subjectId: 'portugues', bancaName: '' }), []);
    assert.deepEqual(parseQuestionsFromPdfText(null as never, null as never, { subjectId: 'portugues', bancaName: '' }), []);
  });
});
