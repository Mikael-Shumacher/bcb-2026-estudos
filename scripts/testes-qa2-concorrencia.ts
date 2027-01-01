/**
 * QA profunda 2 — concorrência (sync simultâneo/CAS, duas abas, cliques
 * duplos, offline→online no meio da ação) e PWA/SW (atualização com aba
 * aberta, cache de versão mista, quota, manifest/ícones).
 *
 * Não repete a QA anterior (testes-qa-persistencia/dashboard): lá já estão
 * remoto ilegível/truncado, quota do download offline, activate do SW,
 * navegação 500/offline e cache-first de asset com hit.
 *
 * Integração (coordenador): importar e chamar registrarTestesQa2Concorrencia()
 * em scripts/testes.ts. Avulso:
 *   esbuild scripts/testes-qa2-concorrencia.ts --bundle --platform=node
 *     --format=esm --outfile=/tmp/qa2.mjs  (com um entry que chama a função)
 */
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { existsSync, readFileSync } from 'node:fs';
import vm from 'node:vm';

const store = new Map<string, string>();
(globalThis as any).localStorage ??= {
  getItem: (k: string) => store.get(k) ?? null,
  setItem: (k: string, v: string) => void store.set(k, v),
  removeItem: (k: string) => void store.delete(k),
};

import { createInitialStudyState } from '../src/services/storage';
import {
  connectCloudBackend,
  parseImportedQuestions,
  syncWithCloudBackend,
} from '../src/services/githubSync';
import { downloadContestForOffline, getOfflineStatus } from '../src/services/offlineCache';
import { listLocalPdfs, saveLocalPdf } from '../src/services/idbStorage';
import type { CloudBackendConfig, UserStudyState } from '../src/types';

const NOW = Date.now();
const answer = (questionId: string): any => ({
  questionId,
  subjectId: 'portugues',
  topicId: 'pt-1',
  selectedIndex: 0,
  isCorrect: true,
  answeredAt: NOW - 1000,
  timeSpentSec: 10,
  attempts: 1,
});
const stateWith = (...questionIds: string[]): UserStudyState => {
  const s = createInitialStudyState();
  s.updatedAt = NOW - 5000;
  for (const id of questionIds) (s.answers as any)[id] = answer(id);
  return s;
};
const gistAuth = (gistId: string | null = 'g1'): CloudBackendConfig =>
  ({
    mode: 'github_gist',
    token: 'tok',
    username: 'u',
    avatarUrl: '',
    name: 'u',
    gistId,
    lastSyncedAt: null,
    pendingChanges: 0,
  }) as CloudBackendConfig;
const gistBody = (state: UserStudyState) => ({
  id: 'g1',
  files: {
    'bcb-2026-estudos-sync.json': {
      filename: 'bcb-2026-estudos-sync.json',
      content: JSON.stringify(state),
      size: 100,
    },
  },
});
const jsonRes = (body: unknown, status = 200) => ({
  ok: status >= 200 && status < 300,
  status,
  json: async () => body,
  text: async () => JSON.stringify(body),
});

export function registrarTestesQa2Concorrencia(): void {
  describe('QA2 sync simultâneo sem CAS (gist)', () => {
    test('remoto muda entre leitura e escrita: relê, re-mescla e não sobrescreve o outro aparelho', async () => {
      let gets = 0;
      let patchPayload: any = null;
      // Corpos pré-serializados: remoto parado devolve o mesmo texto.
      const v1 = gistBody(stateWith('qRemoto'));
      const v2 = gistBody(stateWith('qRemoto', 'qOutro'));
      (globalThis as any).fetch = async (url: string, init?: any) => {
        if (init?.method === 'PATCH') {
          patchPayload = JSON.parse(JSON.parse(init.body).files['bcb-2026-estudos-sync.json'].content);
          return jsonRes({});
        }
        gets += 1;
        // 1ª leitura: só qRemoto. Da releitura em diante, outro aparelho
        // já gravou qOutro no meio do nosso sync.
        return jsonRes(gets === 1 ? v1 : v2);
      };
      const { mergedState } = await syncWithCloudBackend(gistAuth(), stateWith('qLocal'));
      assert.ok(gets >= 2, 'releu o remoto antes de gravar');
      for (const id of ['qLocal', 'qRemoto', 'qOutro']) {
        assert.ok((mergedState.answers as any)[id], `merged tem ${id}`);
        assert.ok(patchPayload?.answers?.[id], `PATCH preserva ${id} (não sobrescreveu o outro aparelho)`);
      }
    });

    test('remoto mudando sem parar: aborta sem PATCH em vez de sobrescrever', async () => {
      let gets = 0;
      let patches = 0;
      (globalThis as any).fetch = async (_url: string, init?: any) => {
        if (init?.method === 'PATCH') {
          patches += 1;
          return jsonRes({});
        }
        gets += 1;
        return jsonRes(gistBody(stateWith(`q${gets}`)));
      };
      await assert.rejects(
        () => syncWithCloudBackend(gistAuth(), stateWith('qLocal')),
        /outro aparelho|mudou/i
      );
      assert.equal(patches, 0, 'nenhum PATCH sobrescrevendo o remoto em movimento');
    });

    test('dois syncs simultâneos na mesma aba são serializados (clique duplo / online+timer)', async () => {
      const events: string[] = [];
      let remote = stateWith('qRemoto');
      let patchPayload: any = null;
      (globalThis as any).fetch = async (_url: string, init?: any) => {
        if (init?.method === 'PATCH') {
          events.push('PATCH-inicio');
          await new Promise((r) => setTimeout(r, 25));
          patchPayload = JSON.parse(JSON.parse(init.body).files['bcb-2026-estudos-sync.json'].content);
          remote = patchPayload;
          events.push('PATCH-fim');
          return jsonRes({});
        }
        events.push('GET');
        return jsonRes(gistBody(remote));
      };
      const [a, b] = await Promise.all([
        syncWithCloudBackend(gistAuth(), stateWith('qA')),
        syncWithCloudBackend(gistAuth(), stateWith('qB')),
      ]);
      const firstPatchEnd = events.indexOf('PATCH-fim');
      const getsBeforeFirstPatchEnd = events.slice(0, firstPatchEnd).filter((e) => e === 'GET').length;
      // Sync 1 = GET + releitura (2 GETs); o GET do sync 2 só pode vir depois.
      assert.equal(getsBeforeFirstPatchEnd, 2, `syncs intercalaram: ${events.join(',')}`);
      for (const id of ['qA', 'qB', 'qRemoto']) {
        assert.ok(patchPayload?.answers?.[id], `remoto final tem ${id}`);
      }
      assert.ok((b.mergedState.answers as any).qA && (b.mergedState.answers as any).qB);
      assert.ok((a.mergedState.answers as any).qA);
    });

    test('corrida de criação: outro aparelho cria o gist no meio — mescla nele, não cria duplicado', async () => {
      let lists = 0;
      let created = 0;
      let patchPayload: any = null;
      const gNovoBody = { ...gistBody(stateWith('qOutro')), id: 'gNovo' };
      (globalThis as any).fetch = async (url: string, init?: any) => {
        if (url.includes('/gists?')) {
          lists += 1;
          // 1ª listagem: nenhum gist. Na conferência pré-criação, o outro
          // aparelho já criou o dele.
          return jsonRes(
            lists === 1
              ? []
              : [{ id: 'gNovo', created_at: '2027-01-01T00:00:00Z', files: { 'bcb-2026-estudos-sync.json': {} } }]
          );
        }
        if (init?.method === 'POST') {
          created += 1;
          return jsonRes({ id: 'gDuplicado' }, 201);
        }
        if (init?.method === 'PATCH') {
          patchPayload = JSON.parse(JSON.parse(init.body).files['bcb-2026-estudos-sync.json'].content);
          return jsonRes({});
        }
        return jsonRes(gNovoBody);
      };
      const { mergedState, updatedAuth } = await syncWithCloudBackend(gistAuth(null), stateWith('qLocal'));
      assert.equal(created, 0, 'não criou gist duplicado');
      assert.equal(updatedAuth.gistId, 'gNovo');
      assert.ok((mergedState.answers as any).qOutro && (mergedState.answers as any).qLocal);
      assert.ok(patchPayload?.answers?.qOutro, 'PATCH preserva o progresso do outro aparelho');
    });

    test('gists duplicados pré-existentes: escolha determinística pelo mais antigo', async () => {
      (globalThis as any).fetch = async (url: string) => {
        if (url.endsWith('/user')) return jsonRes({ login: 'u', avatar_url: '', name: 'u' });
        return jsonRes([
          { id: 'gRecente', created_at: '2027-01-02T00:00:00Z', files: { 'bcb-2026-estudos-sync.json': {} } },
          { id: 'gAntigo', created_at: '2026-12-01T00:00:00Z', files: { 'bcb-2026-estudos-sync.json': {} } },
        ]);
      };
      const cfg = await connectCloudBackend({ mode: 'github_gist', token: 'tok' });
      assert.equal(cfg.gistId, 'gAntigo', 'todos os aparelhos convergem para o mesmo gist');
    });

    test('requisição pendurada tem timeout e erro em pt-BR (offline→online no meio)', async () => {
      let sawSignal = false;
      (globalThis as any).fetch = async (_url: string, init?: any) => {
        sawSignal = init?.signal instanceof AbortSignal;
        throw new DOMException('The operation timed out', 'TimeoutError');
      };
      await assert.rejects(() => syncWithCloudBackend(gistAuth(), stateWith('qLocal')), /tempo esgotado/i);
      assert.ok(sawSignal, 'fetch do sync leva AbortSignal de timeout');
    });
  });

  describe('QA2 sync simultâneo com CAS (repo)', () => {
    test('PUT com sha velho (409): relê, re-mescla e grava com o sha novo', async () => {
      const b64 = (s: UserStudyState) => Buffer.from(JSON.stringify(s), 'utf8').toString('base64');
      let gets = 0;
      let puts = 0;
      let putBody: any = null;
      (globalThis as any).fetch = async (_url: string, init?: any) => {
        if (init?.method === 'PUT') {
          puts += 1;
          putBody = JSON.parse(init.body);
          // 1º PUT: outro aparelho gravou entre nosso GET e PUT → sha velho.
          return puts === 1 ? jsonRes({ message: 'conflict' }, 409) : jsonRes({});
        }
        gets += 1;
        return jsonRes(
          gets === 1
            ? { sha: 'sha1', content: b64(stateWith('qRemoto')), size: 100 }
            : { sha: 'sha2', content: b64(stateWith('qRemoto', 'qOutro')), size: 100 }
        );
      };
      const auth = { ...gistAuth(null), mode: 'github_repo', repoFullName: 'u/dados' } as CloudBackendConfig;
      const { mergedState } = await syncWithCloudBackend(auth, stateWith('qLocal'));
      assert.equal(puts, 2, 'tentou de novo após o 409 em vez de falhar o sync');
      assert.equal(putBody.sha, 'sha2');
      const written = JSON.parse(Buffer.from(putBody.content, 'base64').toString('utf8'));
      for (const id of ['qLocal', 'qRemoto', 'qOutro']) {
        assert.ok(written.answers?.[id], `repo final tem ${id}`);
        assert.ok((mergedState.answers as any)[id]);
      }
    });
  });

  // --- Download offline: concorrência e queda no meio -----------------------
  const BASE = 'https://exemplo.test/app/';
  function setupOfflineQa2(options: { failOnceOn?: string; delayMs?: number } = {}) {
    const manifest = {
      buildId: 'build2',
      assets: [
        { file: 'assets/index-NEW.js', size: 100, imports: [], dynamicImports: [], isEntry: true },
        { file: 'assets/QuestionsView-NEW.js', size: 50, imports: [], dynamicImports: [], isEntry: false },
        { file: 'assets/data-questions-ibge-NEW.js', size: 200, imports: [], dynamicImports: [], isEntry: false },
        { file: 'assets/ibgeCes3Questions-NEW.js', size: 90, imports: [], dynamicImports: [], isEntry: false },
        { file: 'assets/data-questions-bcb-NEW.js', size: 200, imports: [], dynamicImports: [], isEntry: false },
      ],
      publicFiles: [
        { file: 'index.html', size: 20 },
        { file: 'icon.svg', size: 5 },
        { file: 'offline-manifest.json', size: 30 },
      ],
    };
    const cacheStore = new Map<string, string>();
    const fetched: string[] = [];
    const ls = new Map<string, string>();
    let inFlight = 0;
    let maxInFlight = 0;
    let failedOnce = false;
    const cachesMock = {
      open: async () => ({
        match: async (url: any) => {
          const v = cacheStore.get(String(url));
          return v ? new Response(v) : undefined;
        },
        put: async (url: any, res: Response) => void cacheStore.set(String(url), await res.text()),
        delete: async (url: any) => cacheStore.delete(String(url)),
      }),
    };
    (globalThis as any).window = { location: { href: BASE }, caches: cachesMock };
    (globalThis as any).caches = cachesMock;
    Object.defineProperty(globalThis, 'navigator', {
      value: { onLine: true, serviceWorker: { getRegistration: async () => ({ scope: BASE }) } },
      configurable: true,
    });
    (globalThis as any).localStorage = {
      getItem: (k: string) => ls.get(k) ?? null,
      setItem: (k: string, v: string) => void ls.set(k, v),
      removeItem: (k: string) => void ls.delete(k),
    };
    (globalThis as any).document = { querySelector: () => null };
    (globalThis as any).fetch = async (url: any, opts?: any) => {
      const u = String(url);
      fetched.push(u);
      inFlight += 1;
      maxInFlight = Math.max(maxInFlight, inFlight);
      try {
        if (options.delayMs) await new Promise((r) => setTimeout(r, options.delayMs));
        if (options.failOnceOn && u.includes(options.failOnceOn) && !failedOnce) {
          failedOnce = true;
          throw new TypeError('Failed to fetch');
        }
        if (u.endsWith('offline-manifest.json') && opts?.cache === 'no-cache') {
          return Response.json(manifest);
        }
        return new Response(`NOVO ${u}`);
      } finally {
        inFlight -= 1;
      }
    };
    return { cacheStore, fetched, ls, maxInFlight: () => maxInFlight };
  }

  describe('QA2 download offline concorrente', () => {
    test('dois downloads simultâneos (troca de concurso/clique duplo) são serializados e ambos registram', async () => {
      const ctx = setupOfflineQa2({ delayMs: 3 });
      const [a, b] = await Promise.all([
        downloadContestForOffline('ibge-apm-2026', 'essencial'),
        downloadContestForOffline('bcb-2026', 'essencial'),
      ]);
      assert.equal(a.state, 'downloaded');
      assert.equal(b.state, 'downloaded');
      assert.equal(ctx.maxInFlight(), 1, 'downloads intercalaram fetch/cache/limpeza');
      const meta = JSON.parse(ctx.ls.get('bcb-offline-download-v1') ?? '{}');
      assert.ok(meta['ibge-apm-2026'] && meta['bcb-2026'], 'registro dos dois concursos preservado');
      assert.equal((await getOfflineStatus('ibge-apm-2026', 'essencial')).state, 'downloaded');
      assert.equal((await getOfflineStatus('bcb-2026', 'essencial')).state, 'downloaded');
    });

    test('rede cai no meio do download: registro anterior intacto e retry reaproveita o que coube', async () => {
      const ctx = setupOfflineQa2({ failOnceOn: 'QuestionsView' });
      ctx.ls.set(
        'bcb-offline-download-v1',
        JSON.stringify({
          'ibge-apm-2026': { buildId: 'build1', bytes: 999, downloadedAt: 1, kind: 'essencial', files: ['index.html'] },
        })
      );
      ctx.cacheStore.set(`${BASE}index.html`, 'HTML VELHO');
      await assert.rejects(downloadContestForOffline('ibge-apm-2026', 'essencial'), /Failed to fetch/);
      const meta = JSON.parse(ctx.ls.get('bcb-offline-download-v1') ?? '{}');
      assert.equal(meta['ibge-apm-2026'].buildId, 'build1', 'meta anterior não foi apagado pela falha');
      assert.equal(ctx.cacheStore.get(`${BASE}index.html`), 'HTML VELHO', 'index velho intacto (assets primeiro)');
      const status = await downloadContestForOffline('ibge-apm-2026', 'essencial');
      assert.equal(status.state, 'downloaded');
      const entryFetches = ctx.fetched.filter((u) => u.includes('assets/index-NEW.js')).length;
      assert.equal(entryFetches, 1, 'asset com hash já baixado foi reaproveitado no retry');
    });

    test('manifesto pendurado tem timeout com erro em pt-BR', async () => {
      setupOfflineQa2();
      let sawSignal = false;
      (globalThis as any).fetch = async (_url: any, opts?: any) => {
        sawSignal = opts?.signal instanceof AbortSignal;
        throw new DOMException('The operation timed out', 'TimeoutError');
      };
      await assert.rejects(downloadContestForOffline('ibge-apm-2026', 'essencial'), /tempo esgotado/i);
      assert.ok(sawSignal, 'fetch do manifesto leva AbortSignal de timeout');
    });
  });

  // --- Service worker --------------------------------------------------------
  function loadSwQa2(overrides: { fetchImpl?: (req: any) => Promise<Response> } = {}) {
    const handlers: Record<string, Function> = {};
    const puts: string[] = [];
    const adds: string[] = [];
    const fetchCalls: { url: string; cache?: string }[] = [];
    const sandbox: any = {
      console,
      setTimeout,
      URL,
      Response,
      Promise,
      Request,
      fetch: async (req: any, init?: any) => {
        const url = String(req?.url ?? req);
        fetchCalls.push({ url, cache: init?.cache ?? req?.cache });
        if (overrides.fetchImpl) return overrides.fetchImpl(req);
        if (url.includes('index.html')) {
          return new Response('<script src="./assets/index-NEW.js"></script>', { status: 200 });
        }
        return new Response('rede', { status: 200 });
      },
      caches: {
        open: async () => ({
          add: async (req: any) => void adds.push(String(req?.url ?? req)),
          put: async (req: any) => void puts.push(String(req?.url ?? req)),
          match: async () => undefined,
        }),
        match: async () => undefined,
        keys: async () => [],
        delete: async () => true,
      },
    };
    sandbox.self = {
      addEventListener: (name: string, fn: Function) => void (handlers[name] = fn),
      location: { origin: 'https://exemplo.test' },
      skipWaiting: async () => {},
      clients: { claim: async () => {} },
    };
    vm.createContext(sandbox);
    vm.runInContext(readFileSync(`${process.cwd()}/public/sw.js`, 'utf8'), sandbox);
    return { handlers, puts, adds, fetchCalls };
  }

  describe('QA2 service worker: versão mista', () => {
    test('install pré-cacheia index/manifest/ícones furando o HTTP cache (sem index velho + chunk novo)', async () => {
      const sw = loadSwQa2();
      let waited: Promise<unknown> | undefined;
      sw.handlers.install({ waitUntil: (p: Promise<unknown>) => void (waited = p) });
      await waited;
      const indexPut = sw.puts.some((u) => u.includes('index.html'));
      const indexFetch = sw.fetchCalls.find(
        (c) => c.url.includes('index.html') && (c.cache === 'reload' || c.cache === 'no-cache')
      );
      assert.ok(indexFetch, `index buscado sem furar HTTP cache: ${JSON.stringify(sw.fetchCalls)}`);
      assert.ok(indexPut, `index não gravado via put (adds=${sw.adds.join(',')})`);
      assert.ok(
        !sw.adds.some((u) => u.includes('index.html') || u.includes('manifest')),
        'cache.add puro pode servir index/manifest velho do HTTP cache'
      );
    });

    test('chunk velho 404 (deploy trocou os assets) não é cacheado e passa como 404 p/ a página recarregar', async () => {
      const sw = loadSwQa2({ fetchImpl: async () => new Response('not found', { status: 404 }) });
      let responded: Promise<Response> | undefined;
      sw.handlers.fetch({
        request: {
          method: 'GET',
          mode: 'cors',
          url: 'https://exemplo.test/app/assets/QuestionsView-VELHO.js',
          headers: { has: () => false },
        },
        respondWith: (p: Promise<Response>) => void (responded = p),
      });
      const res = await responded!;
      assert.equal(res.status, 404);
      assert.equal(sw.puts.length, 0, '404 de chunk não pode envenenar o cache');
    });

    test('manifest, ícones, index e CORE_ASSETS do SW são coerentes entre si', () => {
      const manifest = JSON.parse(readFileSync(`${process.cwd()}/public/manifest.webmanifest`, 'utf8'));
      assert.equal(manifest.start_url, './');
      assert.equal(manifest.scope, './');
      assert.ok(['standalone', 'minimal-ui'].includes(manifest.display));
      for (const icon of manifest.icons) {
        const path = `${process.cwd()}/public/${icon.src.replace('./', '')}`;
        assert.ok(existsSync(path), `ícone do manifest existe: ${icon.src}`);
        if (icon.type === 'image/png') {
          const buf = readFileSync(path);
          const width = buf.readUInt32BE(16);
          const height = buf.readUInt32BE(20);
          assert.equal(`${width}x${height}`, icon.sizes, `dimensão real de ${icon.src}`);
        }
      }
      const indexHtml = readFileSync(`${process.cwd()}/index.html`, 'utf8');
      assert.match(indexHtml, /rel="manifest" href="\.\/manifest\.webmanifest"/);
      assert.match(indexHtml, /rel="apple-touch-icon" sizes="180x180"/);
      const swSource = readFileSync(`${process.cwd()}/public/sw.js`, 'utf8');
      const coreAssets = [...swSource.matchAll(/'\.\/([^']+)'/g)].map((m) => m[1]);
      for (const asset of coreAssets) {
        if (asset === '' || asset.includes('/')) continue;
        // index.html mora na raiz (o Vite o emite no dist); o resto é public/.
        const found =
          existsSync(`${process.cwd()}/public/${asset}`) || existsSync(`${process.cwd()}/${asset}`);
        assert.ok(found, `CORE_ASSET existe: ${asset}`);
      }
    });
  });

  describe('QA2 duas abas e recuperação de chunk (App)', () => {
    test('App escuta storage de outra aba e mescla; chunk 404 recarrega uma vez com trava', () => {
      const app = readFileSync(`${process.cwd()}/src/App.tsx`, 'utf8');
      assert.match(app, /addEventListener\('storage'/, 'sem listener, aba velha sobrescreve a outra');
      assert.match(app, /user_study_state_v1/, 'listener observa a chave do estado');
      assert.match(app, /vite:preloadError/, 'sem isto, chunk velho 404 = tela branca');
      assert.match(app, /sessionStorage/, 'recarregamento com trava anti-loop');
    });
  });

  describe('QA2 importação de questões sem gabarito inventado (nota do fuzz)', () => {
    const item = (partial: Record<string, unknown> = {}) => ({
      statement: 'Pergunta?',
      options: ['a', 'b', 'c', 'd', 'e'],
      correctIndex: 0,
      ...partial,
    });
    const parse = (items: unknown[]) => parseImportedQuestions(JSON.stringify(items));

    test('teto de itens: 6 mil importadas viram no máximo 5 mil', () => {
      const many = Array.from({ length: 6000 }, (_, i) => item({ id: `q${i}` }));
      assert.equal(parse(many).length, 5000);
      const csv = Array.from(
        { length: 6000 },
        (_, i) => `portugues;Pergunta ${i}?;a;b;c;d;e;A`
      ).join('\n');
      assert.equal(parseImportedQuestions(csv).length, 5000);
    });

    test('gabarito em letra é respeitado; inválido/ausente/fora das reais descarta (sem clamp nem "A" silencioso)', () => {
      assert.equal(parse([item({ correctIndex: 'B' })])[0]?.correctIndex, 1);
      assert.equal(parse([item({ correctIndex: 'e' })])[0]?.correctIndex, 4);
      assert.equal(parse([item({ correctIndex: 99 })]).length, 0, '99 não vira última alternativa');
      assert.equal(parse([item({ correctIndex: -1 })]).length, 0);
      assert.equal(parse([item({ correctIndex: 1.5 })]).length, 0);
      assert.equal(parse([item({ correctIndex: 'Z' })]).length, 0);
      const semGabarito: any = item();
      delete semGabarito.correctIndex;
      assert.equal(parse([semGabarito]).length, 0, 'sem gabarito não importa marcando "A"');
      // Gabarito apontando para a alternativa de enchimento (4 reais + E):
      assert.equal(
        parse([item({ options: ['a', 'b', 'c', 'd'], correctIndex: 'E' })]).length,
        0
      );
    });

    test('2–3 opções não ganham enchimento inventado; 4 ganham só "Nenhuma das anteriores"; 6 descarta', () => {
      assert.equal(parse([item({ options: ['a', 'b'] })]).length, 0);
      assert.equal(parse([item({ options: ['a', 'b', 'c'] })]).length, 0);
      const quatro = parse([item({ options: ['a', 'b', 'c', 'd'], correctIndex: 3 })]);
      assert.equal(quatro.length, 1);
      assert.equal(quatro[0].options[4], 'Nenhuma das anteriores.');
      assert.equal(quatro[0].correctIndex, 3);
      assert.equal(parse([item({ options: ['a', 'b', 'c', 'd', 'e', 'f'] })]).length, 0);
    });
  });

  describe('QA2 IndexedDB de PDFs sob concorrência/quota', () => {
    function mockIdb(txErrorName?: string) {
      const fakeDb: any = {
        objectStoreNames: { contains: () => true },
        closed: false,
        close: () => void (fakeDb.closed = true),
        transaction: () => {
          const tx: any = {
            error: txErrorName ? Object.assign(new Error('quota exceeded'), { name: txErrorName }) : null,
            objectStore: () => ({
              put: () => queueMicrotask(() => (txErrorName ? tx.onerror?.() : tx.oncomplete?.())),
              openCursor: () => {
                const req: any = {};
                queueMicrotask(() => {
                  req.result = null;
                  req.onsuccess?.();
                });
                return req;
              },
            }),
          };
          return tx;
        },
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
      return fakeDb;
    }

    test('quota ao salvar PDF vira erro em pt-BR acionável', async () => {
      mockIdb('QuotaExceededError');
      try {
        const file = new File(['x'], 'edital.pdf', { type: 'application/pdf' });
        await assert.rejects(saveLocalPdf(file, 'ibge-apm-2026'), /sem espaço/i);
      } finally {
        delete (globalThis as any).indexedDB;
      }
    });

    test('conexão fecha em onversionchange (outra aba não trava upgrade futuro)', async () => {
      const fakeDb = mockIdb();
      try {
        await listLocalPdfs();
        assert.equal(typeof fakeDb.onversionchange, 'function', 'sem onversionchange a aba segura o banco');
        fakeDb.closed = false;
        fakeDb.onversionchange();
        assert.ok(fakeDb.closed, 'onversionchange fecha a conexão');
      } finally {
        delete (globalThis as any).indexedDB;
      }
    });
  });
}
