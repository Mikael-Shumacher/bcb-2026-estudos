/**
 * QA adversarial — Dashboard/recomendação/trilhas/offline/SW.
 * Rodar: esbuild /tmp/qa-dashboard-testes.ts --bundle --platform=node
 *        --outfile=/tmp/qa-dashboard-testes.cjs && TZ=America/Fortaleza node /tmp/qa-dashboard-testes.cjs
 */
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';
import vm from 'node:vm';

import { BUILTIN_CONTEST_CONFIGS } from '../src/data/contestEngine';
import { recommendNextStep, type TimeBudgetMin } from '../src/services/recommendation';
import {
  buildGoogleCalendarUrl,
  diffDaysISO,
  formatDateBR,
  syncOnlineCalendar,
} from '../src/services/calendarService';
import {
  downloadContestForOffline,
  formatOfflineSize,
  getOfflineStatus,
} from '../src/services/offlineCache';
import type { TopicProgress } from '../src/types';

const ibge = BUILTIN_CONTEST_CONFIGS['ibge-apm-2026'];
const bcb = BUILTIN_CONTEST_CONFIGS['bcb-2026'];
const iprev = BUILTIN_CONTEST_CONFIGS['iprev-ma-2026'];
const enem = BUILTIN_CONTEST_CONFIGS['enem-2026'];
const ita = BUILTIN_CONTEST_CONFIGS['ita-2027'];

const ans = (topicId: string, n: number, correct: number) =>
  Array.from({ length: n }, (_, i) => ({ topicId, isCorrect: i < correct }));
const all = (r: ReturnType<typeof recommendNextStep>) => [r.principal, ...r.alternativas];

describe('datas, véspera, prova e prova vencida', () => {
  test('véspera 23h59, dia da prova 00h01 e dia seguinte (IBGE 31/01/2027)', () => {
    const vespera = recommendNextStep({ contest: ibge, topicProgress: {}, answers: {}, today: new Date(2027, 0, 30, 23, 59), timeBudgetMin: 180 });
    assert.equal(vespera.daysToExam, 1);
    assert.equal(vespera.principal.regra, 'vespera');
    assert.ok(vespera.principal.minutosEstimados <= 50);
    assert.ok(all(vespera).every((r) => r.regra !== 'topico-novo-pesado'));

    const dia = recommendNextStep({ contest: ibge, topicProgress: {}, answers: {}, today: new Date(2027, 0, 31, 0, 1), timeBudgetMin: 180 });
    assert.equal(dia.daysToExam, 0);
    assert.equal(dia.principal.regra, 'prova-hoje');
    assert.equal(dia.alternativas.length, 0);

    const depois = recommendNextStep({ contest: ibge, topicProgress: {}, answers: ans('ibge-rec-ct-01', 40, 36), today: new Date(2027, 1, 1, 0, 1), timeBudgetMin: 60, dueReviews: { count: 0 } });
    assert.equal(depois.daysToExam, -1);
    assert.ok(all(depois).some((r) => r.id === 'aguardando-edital'));
    assert.ok(all(depois).every((r) => !/faltam -\d/.test(r.porque)));
  });

  test('ENEM/ITA vencidas: aguardando edital sem countdown negativo e estudo não trava', () => {
    for (const contest of [enem, ita]) {
      const r = recommendNextStep({ contest, topicProgress: {}, answers: ans(contest.subjects[0].topics[0].id, 40, 36), today: new Date(2027, 0, 1, 12), timeBudgetMin: 60, dueReviews: { count: 0 } });
      assert.ok(r.daysToExam < 0, contest.id);
      assert.ok(all(r).some((x) => x.id === 'aguardando-edital'), contest.id);
      assert.ok(all(r).every((x) => !/faltam -\d/.test(x.porque)), contest.id);
    }
  });

  test('virada de mês/ano e ano bissexto no calendário', () => {
    assert.equal(diffDaysISO('2027-01-31', '2027-02-01'), 1);
    assert.equal(diffDaysISO('2027-12-31', '2028-01-01'), 1);
    assert.equal(diffDaysISO('2028-02-28', '2028-03-01'), 2); // 2028 bissexto
    assert.equal(diffDaysISO('2027-02-28', '2027-03-01'), 1);
    assert.equal(formatDateBR('2028-02-29'), '29/02/2028');
    assert.ok(buildGoogleCalendarUrl({ title: 'Prova', dateISO: '2028-02-29', details: '' }).includes('20280229%2F20280301'));
    assert.ok(buildGoogleCalendarUrl({ title: 'Prova', dateISO: '2027-12-31', details: '' }).includes('20271231%2F20280101'));
  });

  test('data inválida não rola de mês, não inventa countdown e não quebra o Google Agenda', () => {
    assert.ok(Number.isNaN(diffDaysISO('2027-01-01', '2027-02-31')));
    assert.equal(formatDateBR('lixo'), 'lixo');
    assert.doesNotThrow(() => buildGoogleCalendarUrl({ title: 'Prova', dateISO: 'lixo', details: '' }));
    const r = recommendNextStep({ contest: ibge, topicProgress: {}, answers: {}, today: new Date(2027, 0, 5, 12), examDate: '2027-02-31', timeBudgetMin: 60, trail: null });
    assert.ok(all(r).every((x) => !/faltam \d+ dias|31\/02/.test(x.porque)));
    assert.ok(all(r).every((x) => Number.isFinite(x.score)));
  });

  test('data da prova editada no perfil desliga a trilha de rótulo fixo (BCB)', () => {
    const r = recommendNextStep({ contest: bcb, topicProgress: {}, answers: ans(bcb.subjects[0].topics[0].id, 40, 36), today: new Date(2027, 1, 10, 12), examDate: '2027-03-01', timeBudgetMin: 60, dueReviews: { count: 0 } });
    assert.equal(r.daysToExam, 19);
    assert.ok(all(r).every((x) => !x.porque.includes('faltam 60')));
  });
});

describe('trilhas por data', () => {
  test('IBGE: dia de revisão, dia de simulado (meio=30 em 1h) e reta final', () => {
    const base = { contest: ibge, topicProgress: {}, answers: ans('ibge-rec-ct-01', 60, 54), dueReviews: { count: 0 } };
    const revisao = recommendNextStep({ ...base, today: new Date(2027, 0, 9, 12), timeBudgetMin: 60 });
    assert.ok(all(revisao).some((r) => r.id === 'trilha-revisao'));
    const simulado = recommendNextStep({ ...base, today: new Date(2027, 0, 10, 12), timeBudgetMin: 60 });
    const trilhaSim = all(simulado).find((r) => r.id === 'trilha-simulado');
    assert.equal(trilhaSim?.destino.simuladoQuestions, 30);
    const vespera = recommendNextStep({ ...base, today: new Date(2027, 0, 30, 12), timeBudgetMin: 60 });
    assert.equal(vespera.principal.regra, 'vespera');
  });

  test('BCB: antes da trilha, reta final, véspera, prova e depois', () => {
    const base = { contest: bcb, topicProgress: {}, answers: ans(bcb.subjects[0].topics[0].id, 60, 54), dueReviews: { count: 0 }, timeBudgetMin: 60 as TimeBudgetMin };
    const antes = recommendNextStep({ ...base, today: new Date(2027, 0, 15, 12) });
    assert.ok(all(antes).every((r) => r.regra !== 'trilha-hoje'));
    const reta = recommendNextStep({ ...base, today: new Date(2027, 3, 7, 12) });
    assert.ok(all(reta).some((r) => r.id === 'trilha-simulado'));
    assert.equal(recommendNextStep({ ...base, today: new Date(2027, 3, 10, 12) }).principal.regra, 'vespera');
    assert.equal(recommendNextStep({ ...base, today: new Date(2027, 3, 11, 12) }).principal.regra, 'prova-hoje');
    const depois = recommendNextStep({ ...base, today: new Date(2027, 3, 12, 12) });
    assert.ok(all(depois).some((r) => r.id === 'aguardando-edital'));
  });

  test('deep-link de trilha ignora tópico inexistente, de outro concurso e duplicado', () => {
    const topic = ibge.subjects[0].topics[0];
    const r = recommendNextStep({ contest: ibge, topicProgress: {}, answers: ans('ibge-rec-ct-01', 40, 36), today: new Date(2027, 0, 5, 12), timeBudgetMin: 180, dueReviews: { count: 0 },
      trail: { label: 'teste', topicIds: ['nao-existe', bcb.subjects[0].topics[0].id, topic.id, topic.id], phase: 'estudo' } });
    const trilha = all(r).find((x) => x.regra === 'trilha-hoje');
    assert.equal(trilha?.topicId, topic.id);
    assert.ok(!trilha?.titulo.includes('+ 1'));
    assert.ok(all(r).every((x) => !x.topicId || ibge.subjects.some((s) => s.topics.some((t) => t.id === x.topicId))));
  });
});

describe('seletor de tempo e dados extremos', () => {
  test('usuário novo: diagnóstico escala 25min/1h/3h', () => {
    const expected: [TimeBudgetMin, number][] = [[25, 15], [60, 30], [180, 60]];
    for (const [budget, questions] of expected) {
      const r = recommendNextStep({ contest: ibge, topicProgress: {}, answers: {}, today: new Date(2027, 0, 1, 12), timeBudgetMin: budget });
      assert.equal(r.principal.regra, 'diagnostico');
      assert.equal(r.principal.questoesSugeridas, questions);
      assert.equal(r.principal.minutosEstimados, budget);
    }
  });

  test('simulado recomendado = modo real do deep-link (20/meio/total)', () => {
    const cases: [typeof ibge, TimeBudgetMin, number][] = [
      [ibge, 60, 30], [ibge, 180, 60], [bcb, 60, 40], [bcb, 180, 80],
      [iprev, 60, 25], [iprev, 180, 50], [enem, 60, 20], [enem, 180, 90],
    ];
    for (const [contest, budget, questions] of cases) {
      const r = recommendNextStep({ contest, topicProgress: {}, answers: ans(contest.subjects[0].topics[0].id, 60, 54),
        today: new Date(2027, 0, 10, 12), examDate: '2027-02-01', timeBudgetMin: budget, trail: null,
        dueReviews: { count: 0 }, lastSimuladoAt: new Date(2026, 11, 20, 12).getTime() });
      const sim = all(r).find((x) => x.regra === 'simulado');
      assert.equal(sim?.destino.simuladoQuestions, questions, `${contest.id} ${budget}min`);
      assert.equal(sim?.questoesSugeridas, questions, `${contest.id} ${budget}min`);
    }
  });

  test('tudo dominado: sem tópico novo/fraco, cai em manutenção', () => {
    const progress: Record<string, TopicProgress> = {};
    const answers: { topicId: string; isCorrect: boolean }[] = [];
    for (const subject of ibge.subjects) {
      for (const topic of subject.topics) {
        progress[topic.id] = { theoryDone: true, videoDone: true, practiceDone: true, reviewDone: true, reviewCount: 3, notes: '', updatedAt: 0 };
        answers.push(...ans(topic.id, 6, 6));
      }
    }
    const r = recommendNextStep({ contest: ibge, topicProgress: progress, answers, today: new Date(2027, 0, 5, 12), timeBudgetMin: 60, dueReviews: { count: 0 }, lastSimuladoAt: new Date(2027, 0, 4, 12).getTime() });
    assert.ok(all(r).every((x) => x.regra !== 'topico-novo-pesado' && x.regra !== 'topico-fraco' && x.regra !== 'trilha-hoje'));
    assert.equal(r.principal.regra, 'manutencao');
  });

  test('tudo vencido: primeira leva cabe no orçamento; NaN não envenena score', () => {
    const r = recommendNextStep({ contest: ibge, topicProgress: {}, answers: ans('ibge-rec-ct-01', 40, 36), today: new Date(2027, 0, 15, 12), timeBudgetMin: 25, trail: null, dueReviews: { count: 500, overdue: 500 } });
    assert.equal(r.principal.regra, 'revisoes-vencidas');
    assert.ok(r.principal.minutosEstimados <= 25);
    const nan = recommendNextStep({ contest: ibge, topicProgress: {}, answers: ans('ibge-rec-ct-01', 40, 10), today: new Date(2027, 0, 5, 12), timeBudgetMin: 60, trail: null, dueReviews: { count: 5, overdue: Number.NaN }, todayQuestions: Number.NaN, dailyGoalQuestions: 30 });
    assert.ok(all(nan).every((x) => Number.isFinite(x.score) && Number.isFinite(x.minutosEstimados)));
  });

  test('meta batida some; meta gigante é limitada à sessão; falta 1 sugere 1', () => {
    const base = { contest: ibge, topicProgress: {}, answers: ans('ibge-rec-ct-01', 40, 36), today: new Date(2027, 0, 5, 12), trail: null, dueReviews: { count: 0 } };
    const batida = recommendNextStep({ ...base, timeBudgetMin: 25, todayQuestions: 30, dailyGoalQuestions: 30 });
    assert.ok(all(batida).every((r) => r.regra !== 'meta-diaria'));
    const gigante = recommendNextStep({ ...base, timeBudgetMin: 25, todayQuestions: 0, dailyGoalQuestions: 300 });
    const meta = all(gigante).find((r) => r.regra === 'meta-diaria');
    assert.equal(meta?.questoesSugeridas, 15);
    assert.ok((meta?.minutosEstimados ?? 99) <= 25);
    const uma = recommendNextStep({ ...base, timeBudgetMin: 25, todayQuestions: 29, dailyGoalQuestions: 30 });
    assert.equal(all(uma).find((r) => r.regra === 'meta-diaria')?.questoesSugeridas, 1);
  });

  test('veterano com tópico fraco pesado recebe reforço, nunca tópico dominado', () => {
    const r = recommendNextStep({ contest: ibge, topicProgress: {}, answers: ans('ibge-rec-ct-01', 20, 6), today: new Date(2027, 0, 5, 12), timeBudgetMin: 60, trail: null, dueReviews: { count: 0 } });
    assert.equal(r.principal.regra, 'topico-fraco');
    assert.equal(r.principal.topicId, 'ibge-rec-ct-01');
  });
});

describe('calendário online/offline', () => {
  test('cache do ano anterior serve na virada de ano (contém o ano atual)', async () => {
    const year = new Date().getFullYear();
    const store = new Map([['concursos_holidays_cache_v1', JSON.stringify({ year: year - 1, holidays: [
      { date: `${year - 1}-12-25`, name: 'Natal', type: 'national' },
      { date: `${year}-12-25`, name: 'Natal', type: 'national' },
    ] })]]);
    (globalThis as any).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) };
    Object.defineProperty(globalThis, 'navigator', { value: { onLine: false }, configurable: true });
    const snap = await syncOnlineCalendar();
    assert.ok(snap.holidays.some((h) => h.date === `${year}-12-25`));
    assert.equal(snap.syncedOnline, false);
  });
});

// --- Offline: mocks de Cache Storage/fetch/localStorage -------------------
const BASE = 'https://exemplo.test/app/';
function setupOffline(options: {
  cacheSeed?: Record<string, string>;
  meta?: unknown;
  manifest?: unknown;
  failPutWithQuota?: boolean;
}) {
  const manifest = options.manifest ?? {
    buildId: 'build2',
    assets: [
      { file: 'assets/index-NEW.js', size: 100, imports: [], dynamicImports: [], isEntry: true },
      { file: 'assets/index-NEW.css', size: 10, imports: [], dynamicImports: [], isEntry: false },
      { file: 'assets/QuestionsView-NEW.js', size: 50, imports: [], dynamicImports: [], isEntry: false },
      { file: 'assets/data-questions-ibge-NEW.js', size: 200, imports: [], dynamicImports: [], isEntry: false },
      { file: 'assets/ibgeCes3Questions-NEW.js', size: 90, imports: [], dynamicImports: [], isEntry: false },
    ],
    publicFiles: [
      { file: 'index.html', size: 20 }, { file: 'icon.svg', size: 5 }, { file: 'offline-manifest.json', size: 30 },
    ],
  };
  const cacheStore = new Map(Object.entries(options.cacheSeed ?? {}));
  const fetched: string[] = [];
  const store = new Map<string, string>();
  if (options.meta !== undefined) store.set('bcb-offline-download-v1', JSON.stringify(options.meta));
  const cachesMock = {
    open: async () => ({
      match: async (url: any) => { const v = cacheStore.get(String(url)); return v ? new Response(v) : undefined; },
      put: async (url: any, res: Response) => {
        if (options.failPutWithQuota) { const e = new Error('Quota exceeded'); e.name = 'QuotaExceededError'; throw e; }
        cacheStore.set(String(url), await res.text());
      },
      delete: async (url: any) => cacheStore.delete(String(url)),
    }),
  };
  (globalThis as any).window = { location: { href: BASE }, caches: cachesMock };
  (globalThis as any).caches = cachesMock;
  Object.defineProperty(globalThis, 'navigator', {
    value: { onLine: true, serviceWorker: { getRegistration: async () => ({ scope: BASE }) } },
    configurable: true,
  });
  (globalThis as any).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => store.set(k, v) };
  (globalThis as any).document = { querySelector: () => null };
  (globalThis as any).fetch = async (url: any, opts?: any) => {
    const u = String(url);
    fetched.push(u);
    if (u.endsWith('offline-manifest.json') && opts?.cache === 'no-cache') return Response.json(manifest);
    return new Response(`NOVO ${u}`);
  };
  return { cacheStore, fetched, store };
}

describe('offline Essencial/Completo', () => {
  test('plano IBGE inclui o chunk ibgeCes3Questions e refaz arquivos de nome fixo', async () => {
    const { cacheStore, fetched } = setupOffline({
      cacheSeed: {
        [`${BASE}index.html`]: 'HTML VELHO',
        [`${BASE}icon.svg`]: 'ICONE VELHO',
        [`${BASE}assets/index-OLD.js`]: 'ENTRY VELHO',
      },
      meta: {
        'ibge-apm-2026': { buildId: 'build1', bytes: 999, downloadedAt: 1, kind: 'essencial', files: ['index.html', 'icon.svg', 'assets/index-OLD.js'] },
        'bcb-2026': { buildId: 'build1', bytes: 10, downloadedAt: 1, kind: 'essencial', files: ['index.html', 'assets/index-OLD.js'] },
      },
    });
    const status = await downloadContestForOffline('ibge-apm-2026', 'essencial');
    assert.equal(status.state, 'downloaded');
    assert.ok(fetched.some((u) => u.includes('ibgeCes3Questions')), 'chunk Ces3 no plano');
    assert.match(cacheStore.get(`${BASE}index.html`) ?? '', /NOVO/, 'index.html refeito');
    assert.ok(cacheStore.has(`${BASE}assets/index-OLD.js`), 'limpeza preserva arquivo de outro concurso');
    // index.html é baixado depois dos assets com hash (quota no meio não quebra o HTML velho)
    assert.ok(fetched.indexOf(`${BASE}index.html`) > fetched.indexOf(`${BASE}assets/index-NEW.js`));
  });

  test('status: update-available, baixado e troca de pacote', async () => {
    setupOffline({
      cacheSeed: { [`${BASE}assets/index-NEW.js`]: 'x' },
      meta: { 'ibge-apm-2026': { buildId: 'build1', bytes: 999, downloadedAt: 1, kind: 'essencial', files: ['index.html'] } },
    });
    assert.equal((await getOfflineStatus('ibge-apm-2026', 'essencial')).state, 'update-available');
    const switching = await getOfflineStatus('ibge-apm-2026', 'completo');
    assert.equal(switching.downloadedKind, 'essencial');
    assert.equal(switching.state, 'not-downloaded');
    assert.ok((switching.sizes?.completo ?? 0) >= (switching.sizes?.essencial ?? 0));
  });

  test('registro corrompido não derruba status nem download', async () => {
    setupOffline({ meta: { 'ibge-apm-2026': { buildId: 42, files: 'index.html' }, 'bcb-2026': null } });
    assert.equal((await getOfflineStatus('ibge-apm-2026', 'essencial')).state, 'not-downloaded');
    assert.equal((await downloadContestForOffline('ibge-apm-2026', 'essencial')).state, 'downloaded');
  });

  test('quota estourada: mensagem pt-BR e HTML velho intacto', async () => {
    const { cacheStore } = setupOffline({
      cacheSeed: { [`${BASE}index.html`]: 'HTML VELHO' },
      meta: { 'ibge-apm-2026': { buildId: 'build1', bytes: 1, downloadedAt: 1, kind: 'essencial', files: ['index.html'] } },
      failPutWithQuota: true,
    });
    await assert.rejects(downloadContestForOffline('ibge-apm-2026', 'essencial'), /espaço de armazenamento/);
    assert.equal(cacheStore.get(`${BASE}index.html`), 'HTML VELHO');
  });

  test('formatOfflineSize nas bordas', () => {
    assert.equal(formatOfflineSize(undefined), '');
    assert.equal(formatOfflineSize(0), '');
    assert.equal(formatOfflineSize(-5), '');
    assert.equal(formatOfflineSize(512), '1 KB');
    assert.equal(formatOfflineSize(4.2 * 1024 * 1024), '4,2 MB');
  });
});

// --- Service worker simulado ----------------------------------------------
function loadSw(overrides: { fetchImpl?: (req: any) => Promise<Response>; cacheMatch?: (req: any) => Promise<Response | undefined> } = {}) {
  const handlers: Record<string, Function> = {};
  const deleted: string[] = [];
  const sandbox: any = {
    console, setTimeout, URL, Response, Promise,
    fetch: overrides.fetchImpl ?? (async () => new Response('rede')),
    caches: {
      open: async () => ({ add: async () => {}, put: async () => {}, match: async () => undefined }),
      match: overrides.cacheMatch ?? (async () => undefined),
      keys: async () => ['bcb-2026-pwa-v25', 'bcb-2026-pwa-v26', 'bcb-2026-offline-v1', 'outro-app-cache'],
      delete: async (key: string) => { deleted.push(key); return true; },
    },
  };
  sandbox.self = {
    addEventListener: (name: string, fn: Function) => { handlers[name] = fn; },
    location: { origin: 'https://exemplo.test' },
    skipWaiting: async () => {}, clients: { claim: async () => {} },
  };
  vm.createContext(sandbox);
  vm.runInContext(readFileSync(`${process.cwd()}/public/sw.js`, 'utf8'), sandbox);
  const dispatchFetch = (request: any) => {
    let responded: Promise<Response> | undefined;
    handlers.fetch({ request: { method: 'GET', mode: 'cors', headers: { has: () => false }, ...request }, respondWith: (p: Promise<Response>) => { responded = p; } });
    return responded;
  };
  return { handlers, deleted, dispatchFetch };
}

describe('service worker (handlers simulados)', () => {
  test('activate apaga só versões antigas deste app e preserva offline/alheios', async () => {
    const { handlers, deleted } = loadSw();
    let waited: Promise<unknown> | undefined;
    handlers.activate({ waitUntil: (p: Promise<unknown>) => { waited = p; } });
    await waited;
    assert.deepEqual(deleted, ['bcb-2026-pwa-v25']);
  });

  test('navegação com HTTP 500 serve o index cacheado; offline idem', async () => {
    const cached = () => new Response('APP CACHEADO');
    const sw500 = loadSw({
      fetchImpl: async () => new Response('erro', { status: 500 }),
      cacheMatch: async (req: any) => (String(req?.url ?? req).includes('index.html') ? cached() : undefined),
    });
    const res500 = await sw500.dispatchFetch({ url: 'https://exemplo.test/app/', mode: 'navigate' })!;
    assert.equal(res500.status, 200);
    assert.equal(await res500.text(), 'APP CACHEADO');

    const swOffline = loadSw({
      fetchImpl: async () => { throw new Error('offline'); },
      cacheMatch: async (req: any) => (String(req?.url ?? req).includes('index.html') ? cached() : undefined),
    });
    const resOffline = await swOffline.dispatchFetch({ url: 'https://exemplo.test/app/', mode: 'navigate' })!;
    assert.equal(await resOffline.text(), 'APP CACHEADO');
  });

  test('asset com hash é cache-first; POST e Range passam direto', async () => {
    let networkCalls = 0;
    const sw = loadSw({
      fetchImpl: async () => { networkCalls += 1; return new Response('rede'); },
      cacheMatch: async () => new Response('cache'),
    });
    const asset = await sw.dispatchFetch({ url: 'https://exemplo.test/app/assets/index-ABC.js' })!;
    assert.equal(await asset.text(), 'cache');
    assert.equal(networkCalls, 0);
    assert.equal(sw.dispatchFetch({ url: 'https://exemplo.test/app/', method: 'POST' }), undefined);
    assert.equal(sw.dispatchFetch({ url: 'https://exemplo.test/app/assets/x.js', headers: { has: (h: string) => h === 'range' } }), undefined);
  });
});
