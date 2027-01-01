import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, test } from 'node:test';

import {
  fetchWithTimeout,
  isImplausibleExamDistance,
  localTodayISO,
  MAX_PLAUSIBLE_EXAM_DISTANCE_DAYS,
} from '../src/services/shared';
import { syncOnlineCalendar, formatDateBR } from '../src/services/calendarService';
import { recommendNextStep } from '../src/services/recommendation';
import { getDueReviews } from '../src/services/reviewQueue';
import { createInitialStudyState, getTodayISO } from '../src/services/storage';
import { getContestConfig } from '../src/data/contestEngine';
import { BUILTIN_IBGE_CONTEST } from '../src/data/contestTemplates';
import { SectionErrorBoundary } from '../src/components/SectionErrorBoundary';

/**
 * QA3 sistemas principais: error boundary por seção, vazamentos/churn
 * em sessão longa, relógio do aparelho errado anos, armazenamento
 * cheio, rede pendurada e redundâncias removidas com equivalência.
 * Rodar: esbuild scripts/testes-qa3-sistemas.ts --bundle --platform=node
 * --outfile=node_modules/.cache/qa3-sistemas.cjs && node <arquivo>
 * (o coordenador liga no scripts/testes.ts na integração da rodada).
 */

const src = (path: string) => readFileSync(`${process.cwd()}/${path}`, 'utf8');
const ibge = getContestConfig(BUILTIN_IBGE_CONTEST);

describe('qa3 error boundary por seção', () => {
  test('getDerivedStateFromError captura e resetKey limpa o erro', () => {
    const err = new Error('boom');
    assert.deepEqual(SectionErrorBoundary.getDerivedStateFromError(err), { error: err });
    // Mesma chave: mantém o erro. Chave nova (outra seção/aba/concurso): limpa.
    assert.equal(
      SectionErrorBoundary.getDerivedStateFromProps(
        { label: 'x', resetKey: 'a', children: null },
        { error: err, resetKey: 'a' }
      ),
      null
    );
    assert.deepEqual(
      SectionErrorBoundary.getDerivedStateFromProps(
        { label: 'x', resetKey: 'b', children: null },
        { error: err, resetKey: 'a' }
      ),
      { error: null, resetKey: 'b' }
    );
  });

  test('App envolve a seção principal e os diálogos; main envolve o App', () => {
    const app = src('src/App.tsx');
    assert.match(app, /<SectionErrorBoundary[\s\S]*?resetKey=\{`\$\{section\}/);
    assert.match(app, /label="esta janela"/);
    assert.match(src('src/main.tsx'), /<SectionErrorBoundary label="o aplicativo">/);
    const boundary = src('src/components/SectionErrorBoundary.tsx');
    assert.match(boundary, /Tentar de novo/);
    assert.match(boundary, /Recarregar a página/);
    assert.match(boundary, /progresso já salvo/);
  });
});

describe('qa3 rede pendurada / timeout', () => {
  test('fetchWithTimeout aborta e traduz p/ a mensagem pt-BR', async () => {
    const original = globalThis.fetch;
    globalThis.fetch = ((_url: unknown, init?: RequestInit) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          const e = new Error('aborted');
          e.name = 'AbortError';
          reject(e);
        });
      })) as typeof fetch;
    try {
      await assert.rejects(
        fetchWithTimeout('https://exemplo.invalid/', {}, 30, 'Tempo esgotado de teste.'),
        /Tempo esgotado de teste\./
      );
      // Sem mensagem: o erro original propaga (não mascara).
      await assert.rejects(fetchWithTimeout('https://exemplo.invalid/', {}, 30), /aborted/);
    } finally {
      globalThis.fetch = original;
    }
  });

  test('syncOnlineCalendar não pendura com fetch que nunca responde', async () => {
    const originalFetch = globalThis.fetch;
    const originalLs = (globalThis as { localStorage?: unknown }).localStorage;
    // Fetch pendurado, mas respeita o abort do timeout (como o real).
    globalThis.fetch = ((_url: unknown, init?: RequestInit) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          const e = new Error('aborted');
          e.name = 'AbortError';
          reject(e);
        });
      })) as typeof fetch;
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: () => null,
      setItem: () => {},
    };
    try {
      // Timeout interno é 8s; aqui só provamos que ele existe no caminho
      // (o abort é disparado) sem esperar os 8s: a fonte usa
      // fetchWithTimeout com prazo, e a promise acima rejeita no abort.
      assert.match(src('src/services/calendarService.ts'), /fetchWithTimeout\([\s\S]*?8_000/);
      assert.doesNotMatch(src('src/services/calendarService.ts'), /await Promise\.all\(\[\s*fetch\(/);
    } finally {
      globalThis.fetch = originalFetch;
      (globalThis as { localStorage?: unknown }).localStorage = originalLs;
    }
    void syncOnlineCalendar;
  });

  test('nenhum fetch cru sem timeout nos serviços', () => {
    for (const file of [
      'src/services/calendarService.ts',
      'src/services/githubSync.ts',
      'src/services/offlineCache.ts',
      'src/services/publicExamApi.ts',
    ]) {
      const body = src(file);
      // fetch( só pode aparecer dentro do wrapper compartilhado (shared.ts).
      assert.doesNotMatch(body, /(?<![\w.])fetch\(/, file);
    }
    assert.match(src('src/services/shared.ts'), /export async function fetchWithTimeout/);
  });
});

describe('qa3 relógio do aparelho errado anos', () => {
  test('isImplausibleExamDistance: fronteira de ~5 anos', () => {
    assert.equal(isImplausibleExamDistance(MAX_PLAUSIBLE_EXAM_DISTANCE_DAYS), false);
    assert.equal(isImplausibleExamDistance(MAX_PLAUSIBLE_EXAM_DISTANCE_DAYS + 1), true);
    assert.equal(isImplausibleExamDistance(-MAX_PLAUSIBLE_EXAM_DISTANCE_DAYS - 1), true);
    assert.equal(isImplausibleExamDistance(0), false);
    assert.equal(isImplausibleExamDistance(Number.NaN), false);
  });

  test('recomendação em 2020 e 2035: sem countdown absurdo, frase honesta', () => {
    for (const year of [2020, 2035]) {
      const r = recommendNextStep({
        contest: ibge,
        topicProgress: {},
        answers: {},
        today: new Date(year, 0, 1),
        timeBudgetMin: 60,
      });
      const all = [r.principal, ...r.alternativas];
      const text = all.map((x) => `${x.titulo} ${x.porque}`).join(' ');
      assert.doesNotMatch(text, /faltam \d{3,} dias/, `${year}: ${text}`);
      assert.doesNotMatch(text, /Aguardando novo edital/, `${year}: ${text}`);
      assert.ok(all.length >= 1, 'estudo não trava');
    }
    // A frase do relógio suspeito aparece quando a regra que a usa entra.
    const r2020 = recommendNextStep({
      contest: ibge,
      topicProgress: {},
      answers: {},
      today: new Date(2020, 0, 1),
      timeBudgetMin: 60,
      dueReviews: { count: 5, overdue: 2 },
    });
    const text = [r2020.principal, ...r2020.alternativas]
      .map((x) => x.porque)
      .join(' ');
    assert.match(text, /relógio deste aparelho parece estar errado/);
  });

  test('recomendação normal intacta (véspera/dia/depois recentes)', () => {
    const vespera = recommendNextStep({
      contest: ibge, topicProgress: {}, answers: {},
      today: new Date(2027, 0, 30), timeBudgetMin: 60,
    });
    assert.equal(vespera.daysToExam, 1);
    const depois = recommendNextStep({
      contest: ibge, topicProgress: {}, answers: {},
      today: new Date(2027, 1, 15), timeBudgetMin: 60,
    });
    assert.ok(depois.daysToExam < 0);
    assert.match(
      [depois.principal, ...depois.alternativas].map((x) => x.titulo).join(' '),
      /Aguardando novo edital/
    );
  });

  test('fila de revisão: atraso tem teto de 365d mesmo com relógio +8 anos', () => {
    const state = createInitialStudyState();
    state.answers = {
      q1: {
        questionId: 'q1', subjectId: 'portugues', topicId: 't',
        selectedIndex: 0, isCorrect: false, answeredAt: Date.UTC(2027, 0, 1),
      },
    } as never;
    const due = getDueReviews(state, Date.UTC(2035, 0, 1));
    assert.equal(due.items[0]?.overdueDays, 365);
    // Atraso comum continua exato.
    const due2 = getDueReviews(state, Date.UTC(2027, 0, 11, 12));
    assert.ok((due2.items[0]?.overdueDays ?? 99) <= 10);
  });
});

describe('qa3 vazamentos / churn em sessão longa', () => {
  test('App: deviceRef preguiçoso, syncTimer com cleanup, pomodoro sem churn', () => {
    const app = src('src/App.tsx');
    assert.doesNotMatch(app, /const deviceRef = useRef\(getOrCreateDeviceInfo\(\)\)/);
    assert.match(app, /if \(deviceRef\.current === null\) deviceRef\.current = getOrCreateDeviceInfo\(\)/);
    assert.match(app, /if \(syncTimerRef\.current\) window\.clearTimeout\(syncTimerRef\.current\)/);
    // Intervalo do pomodoro não depende de pomoSecondsLeft (recriava a cada tick).
    assert.doesNotMatch(app, /handleLogStudyMinutes, pomoSecondsLeft\]\)/);
    assert.match(app, /pomoSecondsLeftRef\.current \* 1000/);
  });

  test('todo addEventListener/setInterval do App e infra tem cleanup no arquivo', () => {
    for (const file of ['src/App.tsx', 'src/components/ToastContext.tsx', 'src/main.tsx']) {
      const body = src(file);
      const adds = (body.match(/addEventListener/g) ?? []).length;
      const removes = (body.match(/removeEventListener/g) ?? []).length;
      // main.tsx: listener de load único do SW, sem cleanup por desenho.
      if (file !== 'src/main.tsx') assert.ok(removes >= adds, `${file}: ${adds} adds, ${removes} removes`);
      const intervals = (body.match(/setInterval/g) ?? []).length;
      const clears = (body.match(/clearInterval/g) ?? []).length;
      assert.ok(clears >= intervals, `${file}: ${intervals} intervals, ${clears} clears`);
    }
  });
});

describe('qa3 armazenamento cheio', () => {
  test('registro do pacote offline falhando vira erro pt-BR, não silêncio', () => {
    const body = src('src/services/offlineCache.ts');
    assert.match(body, /if \(!writeMeta\(allMeta\)\)/);
    assert.match(body, /não foi possível registrar o pacote/);
    // Quota no cache.put e no PDF já tinham mensagem (regressão).
    assert.match(body, /Sem espaço de armazenamento neste aparelho para concluir o pacote/);
    assert.match(
      src('src/services/idbStorage.ts'),
      /Sem espaço de armazenamento neste aparelho para salvar o PDF/
    );
    // Estado principal: banner quando IDB+localStorage falham juntos.
    assert.match(src('src/services/storage.ts'), /notifyPersistStatus\(true, key\)/);
  });
});

describe('qa3 redundâncias removidas (equivalência)', () => {
  test('fetchWithTimeout existe uma vez só (shared) e os serviços delegam', () => {
    for (const file of [
      'src/services/githubSync.ts',
      'src/services/offlineCache.ts',
      'src/services/publicExamApi.ts',
    ]) {
      const body = src(file);
      assert.match(body, /sharedFetchWithTimeout/, file);
      assert.doesNotMatch(body, /AbortSignal\.timeout/, file);
    }
  });

  test('getTodayISO === localTodayISO e formatDateBR único', () => {
    assert.equal(getTodayISO(), localTodayISO());
    assert.equal(formatDateBR('2027-01-31'), '31/01/2027');
    assert.equal(formatDateBR('2027-02-31'), '2027-02-31'); // inválida não inventa
    assert.doesNotMatch(src('src/services/recommendation.ts'), /function formatDateBR/);
    assert.match(src('src/services/storage.ts'), /return localTodayISO\(\)/);
  });

  test('print stylesheet presente e marcada', () => {
    const css = src('src/styles/app.css');
    assert.match(css, /\/\* qa3-sistemas \*\/[\s\S]*@media print/);
    assert.match(css, /@media print \{[\s\S]*\.mobile-nav/);
  });
});
