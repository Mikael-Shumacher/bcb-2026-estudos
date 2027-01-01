/**
 * Testes de QA adversarial — persistência, normalização e merge de sync.
 * Escritos em /tmp para o coordenador integrar em scripts/testes.ts
 * (ajustar os imports absolutos para relativos na integração).
 * Rodar: esbuild /tmp/qa-persistencia-testes.ts --bundle --platform=node
 *        --format=esm --outfile=/tmp/qa-persistencia-testes.mjs &&
 *        node --test /tmp/qa-persistencia-testes.mjs
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

const store = new Map<string, string>();
(globalThis as any).localStorage = {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
};

import {
  createInitialStudyState,
  loadCloudAuth,
  mergeStudyStates,
  normalizeStudyState,
  pruneSyncPresenceAt,
  recordSyncMeta,
} from '../src/services/storage';
import {
  extractYouTubeId,
  parseImportedQuestions,
  syncWithCloudBackend,
} from '../src/services/githubSync';
import {
  getLocalPdfUrl,
  listLocalPdfs,
} from '../src/services/idbStorage';
import type { UserStudyState } from '../src/types';

const NOW = Date.now();
const DAY = 86_400_000;
const base = (updatedAt: number): UserStudyState => {
  const s = createInitialStudyState();
  s.updatedAt = updatedAt;
  return s;
};
const answer = (partial: Record<string, unknown> = {}): any => ({
  questionId: 'q1',
  subjectId: 'portugues',
  topicId: 'pt-1',
  selectedIndex: 0,
  isCorrect: true,
  answeredAt: NOW - 1000,
  timeSpentSec: 10,
  attempts: 1,
  ...partial,
});

describe('normalização de estado corrompido/parcial/antigo', () => {
  test('sem updatedAt válido o estado é antigo (0), não "agora"', () => {
    assert.equal(normalizeStudyState({} as any).updatedAt, 0);
    assert.equal(normalizeStudyState({ updatedAt: 'ontem' } as any).updatedAt, 0);
    assert.equal(normalizeStudyState(null).updatedAt, 0);
    assert.equal(normalizeStudyState([] as any).updatedAt, 0);
  });

  test('carimbos passados futuros são limitados ao presente; vencimento futuro fica', () => {
    const n = normalizeStudyState({
      updatedAt: NOW + 365 * DAY,
      answers: { q1: answer({ answeredAt: NOW + 365 * DAY }) },
      syncPresenceAt: { 'favorites:q1': NOW + 365 * DAY },
      flashcardProgress: {
        c1: { cardId: 'c1', level: 1, nextReviewAt: NOW + 30 * DAY, lastReviewedAt: NOW + 365 * DAY, reviewsCount: 1 },
      },
    } as any);
    assert.ok(n.updatedAt <= NOW + 60_000);
    assert.ok(n.answers.q1.answeredAt <= NOW + 60_000);
    assert.ok((n.syncPresenceAt?.['favorites:q1'] ?? 0) <= NOW + 60_000);
    assert.ok(n.flashcardProgress.c1.lastReviewedAt <= NOW + 60_000);
    assert.equal(n.flashcardProgress.c1.nextReviewAt, NOW + 30 * DAY);
  });

  test('arrays de ids sem duplicados, vazios ou tipos errados', () => {
    const n = normalizeStudyState({ favorites: ['q1', 'q1', null, 42, ''] } as any);
    assert.deepEqual(n.favorites, ['q1']);
  });

  test('arrays de objetos: null/sem-id fora, duplicado mantém o mais novo', () => {
    const n = normalizeStudyState({
      essays: [null, { id: 'e1', updatedAt: NOW - 2000, text: 'velha' }, { id: 'e1', updatedAt: NOW - 1000, text: 'nova' }, 'x', { semId: true }],
      customBooks: [null, { id: 'b1' }, { id: 'b1' }],
      kanbanTasks: [null, { id: 'k1', updatedAt: null }],
      studySessions: [null, { id: 's1', createdAt: 'x' }],
      eventLog: [null, { id: 'ev1', timestamp: 'x' }],
      simulados: [{ id: 'sim1', createdAt: NOW - 2000 }, { id: 'sim1', createdAt: NOW - 1000 }, null],
    } as any);
    assert.equal(n.essays.length, 1);
    assert.equal((n.essays[0] as any).text, 'nova');
    assert.equal(n.customBooks.length, 1);
    assert.equal(n.kanbanTasks?.length, 1);
    assert.equal(n.studySessions.length, 1);
    assert.equal(n.eventLog.length, 1);
    assert.equal(n.simulados.length, 1);
  });

  test('concurso custom duplicado removido e customTopics saneado', () => {
    const n = normalizeStudyState({
      contests: [
        { id: 'custom-1', customTopics: [null, { id: 't1', done: 'false' }, { id: 't1', done: true }] },
        { id: 'custom-1', customTopics: [] },
      ],
    } as any);
    const customs = n.contests.filter((c) => c.id === 'custom-1');
    assert.equal(customs.length, 1);
    assert.deepEqual(customs[0].customTopics.map((t) => t.done), [false]);
  });

  test('answer com tipos errados não conta acerto nem gera NaN', () => {
    const n = normalizeStudyState({
      answers: {
        q1: { questionId: 'q1', isCorrect: 'false', answeredAt: 'ontem', attempts: 'muitas', selectedIndex: -3, timeSpentSec: NaN },
        q2: [],
        q3: null,
      },
    } as any);
    assert.equal(n.answers.q1.isCorrect, false);
    assert.ok(Number.isFinite(n.answers.q1.answeredAt));
    assert.equal(n.answers.q1.attempts, undefined);
    assert.ok(n.answers.q1.selectedIndex >= 0);
    assert.ok(!('q2' in n.answers) && !('q3' in n.answers));
  });

  test('topicProgress/flashcardProgress saneados, sem NaN no merge', () => {
    const corrupt = normalizeStudyState({
      topicProgress: { t1: { theoryDone: 'false', notes: 42, reviewCount: 'abc', updatedAt: 'x' }, t2: [] },
      flashcardProgress: { c1: { cardId: 'c1', level: 99, lastReviewedAt: 'x', reviewsCount: 'abc' } },
    } as any);
    assert.equal(corrupt.topicProgress.t1.theoryDone, false);
    assert.ok(!('t2' in corrupt.topicProgress));
    assert.ok(corrupt.flashcardProgress.c1.level <= 4);
    const other = base(NOW - 500);
    other.topicProgress = { t1: { theoryDone: true, reviewDone: false, practiceDone: false, notes: '', reviewCount: 3, updatedAt: NOW - 500 } };
    other.flashcardProgress = { c1: { cardId: 'c1', level: 2, nextReviewAt: NOW, lastReviewedAt: NOW - 500, reviewsCount: 5 } };
    const merged = mergeStudyStates(corrupt, other);
    assert.ok(Number.isFinite(merged.topicProgress.t1.reviewCount ?? 0));
    assert.ok(Number.isFinite(merged.flashcardProgress.c1.reviewsCount));
  });

  test('bookReadChapters só inteiros >= 0 sem duplicado; entrada inválida cai', () => {
    const n = normalizeStudyState({
      bookReadChapters: { livro1: [0, 0, -1, 1.5, '2', null, NaN, 2], livro2: { 0: true } },
    } as any);
    assert.deepEqual(n.bookReadChapters.livro1, [0, 2]);
    assert.equal(n.bookReadChapters.livro2, undefined);
  });

  test('settings e metas saneadas (enum, booleanos, faixas)', () => {
    const n = normalizeStudyState({
      settings: { fontSize: 'gigante', speechRate: 'rapido', simuladoMinutesPerQuestion: 0, onlyRealAndLawQuestions: 'false' },
      dailyGoalQuestions: 'oitenta',
      dailyGoalMinutes: -50,
    } as any);
    assert.equal(n.settings?.fontSize, 'md');
    assert.equal(n.settings?.speechRate, 1);
    assert.ok((n.settings?.simuladoMinutesPerQuestion ?? 0) >= 1);
    assert.equal(n.settings?.onlyRealAndLawQuestions, false);
    assert.equal(n.dailyGoalQuestions, 25);
    assert.ok(n.dailyGoalMinutes >= 1);
  });

  test('chave __proto__ em notas e byDevice não some', () => {
    const raw = JSON.parse(
      `{"updatedAt":${NOW - 1000},"questionNotes":{"__proto__":"nota"},"dailyActivity":{"2026-12-31":{"date":"2026-12-31","questionsAnswered":5,"questionsCorrect":5,"studyMinutes":0,"flashcardsReviewed":0,"byDevice":{"__proto__":{"questionsAnswered":5,"questionsCorrect":5,"studyMinutes":0,"flashcardsReviewed":0}}}}}`
    );
    const n = normalizeStudyState(raw);
    assert.equal((n.questionNotes as any)?.['__proto__'], 'nota');
    assert.equal(n.dailyActivity['2026-12-31']?.questionsAnswered, 5);
    assert.ok(JSON.stringify(n).includes('"__proto__"'));
  });

  test('dailyActivity: data inválida cai, data futura válida fica, contador gigante tem teto', () => {
    const counters = { questionsAnswered: 1e308, questionsCorrect: 0, studyMinutes: 0, flashcardsReviewed: 0 };
    const n = normalizeStudyState({
      dailyActivity: {
        '2027-13-40': { date: '2027-13-40', ...counters },
        lixo: { date: 'lixo', ...counters },
        '2027-01-15': { date: '2027-01-15', ...counters },
      },
    } as any);
    assert.deepEqual(Object.keys(n.dailyActivity), ['2027-01-15']);
    assert.ok(Number.isFinite(n.dailyActivity['2027-01-15'].questionsAnswered));
  });

  test('campo desconhecido aninhado atravessa a normalização', () => {
    const n = normalizeStudyState({ campoFuturo: { aninhado: [1, { x: 'y' }] } } as any) as any;
    assert.deepEqual(n.campoFuturo, { aninhado: [1, { x: 'y' }] });
  });
});

describe('merge: estado parcial e relógios dessincronizados', () => {
  const localWithPrefs = () => {
    const local = base(NOW - 1000);
    local.settings = { fontSize: 'xl', onlyRealAndLawQuestions: true, autoShowExplanation: false, speechRate: 1.75, simuladoMinutesPerQuestion: 5 };
    local.dailyGoalQuestions = 80;
    local.dailyGoalMinutes = 200;
    local.activeContestId = 'ibge-apm-2026';
    return local;
  };

  test('remoto parcial sem updatedAt/settings não reseta preferências locais', () => {
    const merged = mergeStudyStates(localWithPrefs(), { answers: {} } as any);
    assert.equal(merged.settings?.fontSize, 'xl');
    assert.equal(merged.dailyGoalQuestions, 80);
    assert.equal(merged.activeContestId, 'ibge-apm-2026');
  });

  test('remoto parcial novo sem settings/metas não reseta preferências locais', () => {
    const merged = mergeStudyStates(localWithPrefs(), { updatedAt: NOW, answers: {} } as any);
    assert.equal(merged.settings?.fontSize, 'xl');
    assert.equal(merged.settings?.speechRate, 1.75);
    assert.equal(merged.dailyGoalQuestions, 80);
  });

  test('settings parcial novo sobrescreve só a chave presente', () => {
    const merged = mergeStudyStates(
      localWithPrefs(),
      { updatedAt: NOW, settings: { fontSize: 'sm' } } as any
    );
    assert.equal(merged.settings?.fontSize, 'sm');
    assert.equal(merged.settings?.speechRate, 1.75);
  });

  test('tombstone de relógio adiantado não bloqueia re-marcar depois do sync', () => {
    const skewed = base(NOW + 365 * DAY);
    skewed.favorites = [];
    skewed.syncPresenceAt = { 'favorites:q1': NOW + 365 * DAY };
    const m1 = mergeStudyStates(base(NOW), skewed);
    const readd = base(NOW + 60_000);
    readd.favorites = ['q1'];
    readd.syncPresenceAt = { 'favorites:q1': NOW + 60_000 };
    assert.deepEqual(mergeStudyStates(readd, m1).favorites, ['q1']);
  });

  test('settings de relógio adiantado não vence edição posterior real', () => {
    const skewed = base(NOW + 365 * DAY);
    skewed.settings = { ...skewed.settings!, fontSize: 'sm' };
    const m1 = mergeStudyStates(base(NOW), skewed);
    const later = base(NOW + 2 * DAY);
    later.settings = { ...later.settings!, fontSize: 'xl' };
    assert.equal(mergeStudyStates(later, m1).settings?.fontSize, 'xl');
  });

  test('empate exato de relógio converge nos dois sentidos', () => {
    const a = base(NOW - 1000);
    a.settings = { ...a.settings!, fontSize: 'sm' };
    a.answers = { q1: answer({ selectedIndex: 0, isCorrect: true }) };
    a.questionNotes = { q1: 'nota A' };
    const b = base(NOW - 1000);
    b.settings = { ...b.settings!, fontSize: 'xl' };
    b.answers = { q1: answer({ selectedIndex: 1, isCorrect: false }) };
    b.questionNotes = { q1: 'nota B' };
    const ab = mergeStudyStates(a, b);
    const ba = mergeStudyStates(b, a);
    assert.equal(ab.settings?.fontSize, ba.settings?.fontSize);
    assert.equal(ab.answers.q1.selectedIndex, ba.answers.q1.selectedIndex);
    assert.equal(ab.questionNotes?.q1, ba.questionNotes?.q1);
    assert.equal(ab.answers.q1.everCorrect, true);
  });

  test('nota legada sem carimbo: vale o estado mais novo, não o local', () => {
    const stale = base(NOW - 5000);
    stale.articleNotes = { a1: 'velha' };
    const fresh = base(NOW - 1000);
    fresh.articleNotes = { a1: 'nova' };
    assert.equal(mergeStudyStates(stale, fresh).articleNotes?.a1, 'nova');
    assert.equal(mergeStudyStates(fresh, stale).articleNotes?.a1, 'nova');
  });
});

describe('merge: edição de item sem carimbo interno', () => {
  const mkQ = (topicId: string): any => ({
    id: 'CQ1', subjectId: 'portugues', topicId, topicTitle: 't', difficulty: 'medio',
    source: 'importada', banca: 'x', statement: 's', options: ['a', 'b', 'c', 'd', 'e'],
    correctIndex: 0, explanation: 'e',
  });

  test('recordSyncMeta carimba edição e ela não reverte no aparelho velho', () => {
    const before = base(NOW - 10_000);
    before.customQuestions = [mkQ('pt-1')];
    const after = base(NOW - 5000);
    after.customQuestions = [mkQ('pt-9')];
    after.syncPresenceAt = { ...(before.syncPresenceAt ?? {}) };
    const stamped = recordSyncMeta(before, after, 'devA', NOW - 5000);
    assert.equal(stamped.syncPresenceAt?.['customQuestions:CQ1'], NOW - 5000);
    const stale = base(NOW - 9000);
    stale.customQuestions = [mkQ('pt-1')];
    assert.equal(mergeStudyStates(stale, stamped).customQuestions[0]?.topicId, 'pt-9');
    assert.equal(mergeStudyStates(stamped, stale).customQuestions[0]?.topicId, 'pt-9');
  });

  test('recordSyncMeta sem mudança de conteúdo não carimba', () => {
    const before = base(NOW - 10_000);
    before.customQuestions = [mkQ('pt-1')];
    const after = base(NOW - 5000);
    after.customQuestions = [mkQ('pt-1')]; // objeto novo, mesmo conteúdo
    after.syncPresenceAt = {};
    const stamped = recordSyncMeta(before, after, 'devA', NOW - 5000);
    assert.equal(stamped.syncPresenceAt?.['customQuestions:CQ1'], undefined);
  });

  test('tombstone vs edição simultânea de redação', () => {
    const essay = (updatedAt: number): any => ({
      id: 'e1', promptId: 'p1', promptTitle: 't', text: 'x', lineCount: 1,
      scores: { abordagem: 1, progressao: 1, vocabulario: 1, normaCulta: 1 },
      totalScore: 4, updatedAt,
    });
    const deleted = base(NOW - 1000);
    deleted.essays = [];
    deleted.syncPresenceAt = { 'essays:e1': NOW - 1000 };
    const editedBefore = base(NOW - 2000);
    editedBefore.essays = [essay(NOW - 2000)];
    assert.equal(mergeStudyStates(editedBefore, deleted).essays.length, 0);
    const editedAfter = base(NOW - 500);
    editedAfter.essays = [essay(NOW - 500)];
    assert.equal(mergeStudyStates(editedAfter, deleted).essays.length, 1);
  });
});

describe('merge: idempotência, absorção e contadores', () => {
  test('merge repetido não infla dailyActivity, lapses nem attempts', () => {
    const a = base(NOW - 2000);
    a.answers = { q1: answer({ isCorrect: false, selectedIndex: 1, answeredAt: NOW - 2000, attempts: 2 }) };
    a.dailyActivity = {
      '2026-12-31': {
        date: '2026-12-31', questionsAnswered: 10, questionsCorrect: 5, studyMinutes: 30,
        flashcardsReviewed: 2,
        byDevice: { devA: { questionsAnswered: 10, questionsCorrect: 5, studyMinutes: 30, flashcardsReviewed: 2 } },
      },
    };
    const b = base(NOW - 1000);
    b.questionReview = {
      q1: { questionId: 'q1', stage: 3, nextReviewAt: NOW + DAY, lastReviewedAt: NOW - 3000, reviewsCount: 4, lapses: 1, masteredAt: NOW - 3000, updatedAt: NOW - 3000 },
    };
    const snap = (s: UserStudyState) =>
      JSON.stringify({ d: s.dailyActivity, r: s.questionReview, at: s.answers.q1?.attempts });
    const m1 = mergeStudyStates(a, b);
    assert.equal(snap(mergeStudyStates(m1, b)), snap(m1));
    assert.equal(snap(mergeStudyStates(mergeStudyStates(m1, b), a)), snap(m1));
    assert.equal(snap(mergeStudyStates(m1, m1)), snap(m1));
  });

  test('everCorrect monotônico nos dois sentidos', () => {
    const correct = base(NOW - 5000);
    correct.answers = { q1: answer({ isCorrect: true, answeredAt: NOW - 5000 }) };
    const wrongLater = base(NOW - 1000);
    wrongLater.answers = { q1: answer({ isCorrect: false, selectedIndex: 2, answeredAt: NOW - 1000, attempts: 2 }) };
    for (const merged of [mergeStudyStates(correct, wrongLater), mergeStudyStates(wrongLater, correct)]) {
      assert.equal(merged.answers.q1.isCorrect, false);
      assert.equal(merged.answers.q1.everCorrect, true);
      assert.equal(merged.answers.q1.attempts, 2);
    }
  });

  test('dailyActivity legado + por aparelho não duplica ao ressincronizar', () => {
    const legacyOnly = base(NOW - 5000);
    legacyOnly.dailyActivity = {
      '2026-12-30': { date: '2026-12-30', questionsAnswered: 10, questionsCorrect: 5, studyMinutes: 0 },
    };
    const withDevice = mergeStudyStates(base(NOW - 4000), legacyOnly);
    assert.equal(withDevice.dailyActivity['2026-12-30'].questionsAnswered, 10);
    const again = mergeStudyStates(withDevice, legacyOnly);
    assert.equal(again.dailyActivity['2026-12-30'].questionsAnswered, 10);
  });

  test('merge com 30k favoritos não é quadrático', () => {
    const big = base(NOW);
    big.favorites = Array.from({ length: 30_000 }, (_, i) => `q${i}`);
    const t0 = Date.now();
    const merged = mergeStudyStates(big, base(NOW - 1000));
    assert.equal(merged.favorites.length, 30_000);
    assert.ok(Date.now() - t0 < 1500, `${Date.now() - t0}ms`);
  });

  test('poda de presença mantém os mais recentes com desempate determinístico', () => {
    const map: Record<string, number> = {};
    for (let i = 0; i < 3000; i++) map[`favorites:q${i}`] = NOW - i;
    const pruned = pruneSyncPresenceAt(map, 2500);
    assert.equal(Object.keys(pruned).length, 2500);
    assert.ok('favorites:q0' in pruned);
    assert.ok(!('favorites:q2999' in pruned));
  });
});

describe('githubSync: não sobrescrever remoto ilegível', () => {
  const auth: any = {
    mode: 'github_gist', token: 'tok', username: 'u', avatarUrl: '', name: 'u',
    gistId: 'g1', lastSyncedAt: null, pendingChanges: 0,
  };

  test('gist sem content mas com raw_url/size baixa o remoto', async () => {
    const calls: string[] = [];
    const remoteBody = (() => { const r = base(NOW - 1000); r.favorites = ['do-outro-aparelho']; return JSON.stringify(r); })();
    (globalThis as any).fetch = async (url: string, init?: any) => {
      calls.push(`${init?.method ?? 'GET'} ${url}`);
      if (url.includes('/gists/g1') && !init?.method) {
        return { ok: true, status: 200, json: async () => ({ id: 'g1', files: { 'bcb-2026-estudos-sync.json': { filename: 'bcb-2026-estudos-sync.json', size: 5000, raw_url: 'https://raw.example/x' } } }) };
      }
      if (url.includes('raw.example')) {
        return { ok: true, status: 200, text: async () => remoteBody };
      }
      return { ok: true, status: 200, json: async () => ({}) };
    };
    const { mergedState } = await syncWithCloudBackend(auth, base(NOW));
    assert.ok(mergedState.favorites.includes('do-outro-aparelho'));
    assert.ok(calls.some((c) => c.includes('raw.example')));
  });

  test('gist com JSON truncado interrompe sem PATCH', async () => {
    const calls: string[] = [];
    (globalThis as any).fetch = async (url: string, init?: any) => {
      calls.push(init?.method ?? 'GET');
      return {
        ok: true, status: 200,
        json: async () => ({ id: 'g1', files: { 'bcb-2026-estudos-sync.json': { filename: 'bcb-2026-estudos-sync.json', content: '{"answers":{"q1":', size: 20 } } }),
      };
    };
    await assert.rejects(() => syncWithCloudBackend(auth, base(NOW)), /corrompidos/);
    assert.ok(!calls.includes('PATCH'));
  });

  test('remoto parcial novo via gist não reseta settings locais', async () => {
    (globalThis as any).fetch = async (url: string, init?: any) => {
      if (!init?.method) {
        return {
          ok: true, status: 200,
          json: async () => ({
            id: 'g1',
            files: {
              'bcb-2026-estudos-sync.json': {
                filename: 'bcb-2026-estudos-sync.json',
                content: JSON.stringify({ updatedAt: NOW, answers: {} }),
                size: 40,
              },
            },
          }),
        };
      }
      return { ok: true, status: 200, json: async () => ({}) };
    };
    const local = base(NOW - 1000);
    local.settings = { ...local.settings!, fontSize: 'xl' };
    const { mergedState } = await syncWithCloudBackend(auth, local);
    assert.equal(mergedState.settings?.fontSize, 'xl');
  });

  test('repo com size>0 sem content/download interrompe sem PUT', async () => {
    const calls: string[] = [];
    (globalThis as any).fetch = async (url: string, init?: any) => {
      calls.push(init?.method ?? 'GET');
      return { ok: true, status: 200, json: async () => ({ sha: 'abc', size: 5000 }) };
    };
    const repoAuth = { ...auth, mode: 'github_repo', gistId: null, repoFullName: 'u/dados' };
    await assert.rejects(() => syncWithCloudBackend(repoAuth, base(NOW)), /não sobrescrevê-los/);
    assert.ok(!calls.includes('PUT'));
  });

  test('custom_api com state parcial preserva settings; state inválido interrompe', async () => {
    const apiAuth = { ...auth, mode: 'custom_api', gistId: null, apiBaseUrl: 'https://api.example' };
    const local = base(NOW - 1000);
    local.settings = { ...local.settings!, fontSize: 'xl' };
    (globalThis as any).fetch = async () => ({
      ok: true, status: 200, json: async () => ({ state: { updatedAt: NOW, answers: {} } }),
    });
    const { mergedState } = await syncWithCloudBackend(apiAuth, local);
    assert.equal(mergedState.settings?.fontSize, 'xl');
    (globalThis as any).fetch = async () => ({
      ok: true, status: 200, json: async () => ({ state: 'lixo' }),
    });
    await assert.rejects(() => syncWithCloudBackend(apiAuth, local), /inválida/);
  });
});

describe('importação de questões e YouTube', () => {
  test('ids importados são strings únicas e enunciado vazio é descartado', () => {
    const qs = parseImportedQuestions(JSON.stringify([
      { id: 123, statement: 'A?', options: ['a', 'b', 'c', 'd'], correctIndex: 0 },
      { id: 'DUP', statement: 'B?', options: ['a', 'b', 'c', 'd'], correctIndex: 1 },
      { id: 'DUP', statement: 'C?', options: ['a', 'b', 'c', 'd'], correctIndex: 0 },
      { statement: '   ', options: ['a', 'b', 'c', 'd'], correctIndex: 0 },
    ]));
    assert.equal(qs.length, 3);
    assert.ok(qs.every((q) => typeof q.id === 'string'));
    assert.equal(new Set(qs.map((q) => q.id)).size, 3);
  });

  test('gabarito fora das opções reais descarta o item (sem clamp inventado)', () => {
    const qs = parseImportedQuestions(JSON.stringify([
      { statement: 'A?', options: ['a', 'b', 'c', 'd'], correctIndex: 4 },
    ]));
    assert.equal(qs.length, 0);
  });

  test('extractYouTubeId rejeita host parecido e aceita nocookie', () => {
    assert.equal(extractYouTubeId('https://youtube.com.evil.com/watch?v=abcdefghijk'), null);
    assert.equal(extractYouTubeId('https://www.youtube-nocookie.com/embed/abcdefghijk'), 'abcdefghijk');
    assert.equal(extractYouTubeId('https://youtu.be/abcdefghijk?t=3'), 'abcdefghijk');
  });
});

describe('auth e PDFs offline corrompidos', () => {
  test('loadCloudAuth rejeita token não-string e preserva config válida', async () => {
    store.set('github_sync_auth_v1', JSON.stringify({ mode: 'github_gist', token: 12345, gistId: 'g1' }));
    assert.equal(await loadCloudAuth(), null);
    store.set('github_sync_auth_v1', JSON.stringify({ mode: 'modo-invalido', token: 'tok', gistId: 42, pendingChanges: -3 }));
    const cfg = await loadCloudAuth();
    assert.equal(cfg?.mode, 'github_gist');
    assert.equal(cfg?.gistId, null);
    assert.equal(cfg?.pendingChanges, 0);
    store.delete('github_sync_auth_v1');
  });

  test('listLocalPdfs pula registro corrompido e getLocalPdfUrl devolve null p/ blob inválido', async () => {
    const records: any[] = [
      null,
      { id: 'pdf1', name: 'a.pdf', sizeBytes: 10, contestId: 'c1', addedAt: NOW },
      { id: 42 },
    ];
    const fakeDb = {
      objectStoreNames: { contains: () => true },
      close: () => {},
      transaction: () => ({
        objectStore: () => ({
          openCursor: () => {
            const req: any = {};
            let i = 0;
            const step = () => {
              req.result = i < records.length
                ? { value: records[i++], continue: () => queueMicrotask(step) }
                : null;
              req.onsuccess?.();
            };
            queueMicrotask(step);
            return req;
          },
          get: () => {
            const req: any = {};
            queueMicrotask(() => {
              req.result = { blob: 'nao-e-blob' };
              req.onsuccess?.();
            });
            return req;
          },
        }),
      }),
    };
    (globalThis as any).indexedDB = {
      open: () => {
        const req: any = {};
        queueMicrotask(() => {
          req.result = fakeDb;
          req.onsuccess?.();
        });
        return req;
      },
    };
    try {
      const metas = await listLocalPdfs();
      assert.deepEqual(metas.map((m) => m.id), ['pdf1']);
      assert.equal(await getLocalPdfUrl('pdf1'), null);
    } finally {
      delete (globalThis as any).indexedDB;
    }
  });
});
