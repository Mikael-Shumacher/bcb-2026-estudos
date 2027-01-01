const CACHE_NAME = 'bcb-2026-pwa-v26';
// Cache do botão "Baixar para offline" (src/services/offlineCache.ts):
// sobrevive às trocas de versão do SW para o acervo baixado não sumir
// num deploy; a página detecta build novo pelo offline-manifest.json
// e oferece a atualização.
const OFFLINE_CACHE_NAME = 'bcb-2026-offline-v1';
const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
];

// Pré-cacheia furando o HTTP cache: cache.add puro pode gravar o
// index.html/manifest VELHO servido do cache HTTP do navegador junto
// dos assets novos — versão mista (index velho apontando para chunk
// que o deploy apagou) justamente na instalação da versão nova.
async function precacheFresh(cache, url) {
  try {
    const response = await fetch(url, { cache: 'reload' });
    if (response && response.ok) {
      await cache.put(url, response);
    }
  } catch {
    // Um asset que falhar não pode impedir a instalação do SW.
  }
}

// Extrai os assets iniciais (JS/CSS com hash) do index.html para
// pré-cachear na instalação: assim o app abre offline já na primeira
// visita, sem depender de o usuário ter navegado antes.
async function precacheInitialAssets(cache) {
  try {
    const response = await fetch('./index.html', { cache: 'reload' });
    if (!response.ok) return;
    const html = await response.clone().text();
    // O mesmo index fresco que gerou a lista de assets é o que fica em
    // cache: index e chunks sempre do mesmo build.
    await cache.put('./index.html', response).catch(() => {});
    const urls = new Set();
    const pattern = /(?:src|href)="(\.\/assets\/[^"]+)"/g;
    let match;
    while ((match = pattern.exec(html)) !== null) {
      urls.add(match[1]);
    }
    await Promise.all([...urls].map((url) => precacheFresh(cache, url)));
  } catch {
    // Offline durante a instalação: o cache em runtime cobre depois.
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(async (cache) => {
        // addAll é tudo-ou-nada: um ícone 404 impedia o SW novo de instalar
        // e o app ficava preso na versão antiga.
        await Promise.all(CORE_ASSETS.map((asset) => precacheFresh(cache, asset)));
        await precacheInitialAssets(cache);
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            // Cache Storage é da ORIGEM inteira (github.io hospeda outros
            // projetos do mesmo usuário): só apagar versões antigas
            // DESTE app, nunca caches alheios.
            .filter(
              (key) =>
                key.startsWith('bcb-2026-') && key !== CACHE_NAME && key !== OFFLINE_CACHE_NAME
            )
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

// Permite à página pedir a ativação imediata de uma nova versão.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function staleWhileRevalidate(request) {
  return caches.open(CACHE_NAME).then((cache) =>
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && (response.status === 200 || response.type === 'opaque')) {
            cache.put(request, response.clone()).catch(() => {});
          }
          return response;
        })
        .catch(() => cached || new Response('Offline', { status: 503 }));
      return cached || network;
    })
  );
}

function cacheFirst(request) {
  return caches.open(CACHE_NAME).then((cache) =>
    caches.match(request).then((cached) => {
      if (cached) return cached;
      return fetch(request)
        .then((response) => {
          if (response && (response.status === 200 || response.type === 'opaque')) {
            cache.put(request, response.clone()).catch(() => {});
          }
          return response;
        })
        .catch(() => new Response('Offline', { status: 503 }));
    })
  );
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  // Requisições parciais (áudio/vídeo) não devem passar pelo cache.
  if (request.headers.has('range')) return;

  const url = new URL(request.url);

  // Runtime cache-first for official ENEM diagram images so they remain visible offline after viewing
  if (url.hostname === 'enem.dev' || url.hostname.endsWith('.enem.dev')) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Fontes do Google: cache-first para o visual não quebrar offline.
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cacheFirst(request));
    return;
  }

  if (
    url.origin !== self.location.origin ||
    url.hostname.includes('api.github.com') ||
    url.hostname.includes('youtube')
  ) {
    return;
  }

  // Assets do build têm hash no nome (imutáveis): cache-first é seguro e
  // evita baixar de novo a cada abertura.
  if (url.pathname.includes('/assets/')) {
    event.respondWith(cacheFirst(request));
    return;
  }

  // Imagens de questões têm nome fixo e podem ser corrigidas num deploy:
  // stale-while-revalidate mostra a cacheada e atualiza em segundo plano
  // (cache-first puro congelava a imagem errada até trocar o CACHE_NAME).
  if (url.pathname.includes('/questions/')) {
    event.respondWith(staleWhileRevalidate(request));
    return;
  }

  // Network-first with instant offline cache fallback so updates apply immediately when online
  // and the entire app still works 100% offline when disconnected!
  // Navegação com rede lenta: não esperar o fetch travar para mostrar o
  // app cacheado; a resposta tardia ainda atualiza o cache.
  const networkFirst = fetch(request)
      .then(async (response) => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(request, clone))
            .catch(() => {});
        }
        // Servidor respondendo erro (deploy em andamento, 404/500) numa
        // navegação não pode trocar o app cacheado pela página de erro.
        if (request.mode === 'navigate' && response && !response.ok) {
          const cached = await caches.match('./index.html');
          if (cached) return cached;
        }
        return response;
      })
      .catch(() =>
        caches.match(request).then((cached) => {
          if (cached) return cached;
          if (request.mode === 'navigate') return caches.match('./index.html');
          return new Response('Offline', { status: 503 });
        })
      );
  if (request.mode === 'navigate') {
    const timeoutFallback = new Promise((resolve) => {
      setTimeout(() => {
        caches.match('./index.html').then((cached) => {
          if (cached) resolve(cached);
        });
      }, 3500);
    });
    event.respondWith(Promise.race([networkFirst, timeoutFallback]));
  } else {
    event.respondWith(networkFirst);
  }
});
