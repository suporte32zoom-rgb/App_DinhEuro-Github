/**
 * DinhEuro Service Worker - Versão 'dinheuro-v4-cache'
 * Arquitetura PWA resiliente e defensiva:
 * - Zero chamadas a window.location.reload()
 * - Zero loops de recarregamento
 * - Estratégia Network-First para APIs financeiras com fallback gracioso
 * - Suporte offline completo para assets estáticos
 */

const CACHE_NAME = 'dinheuro-v4-cache';

const STATIC_PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.png',
  '/logo.png',
  '/apple-touch-icon.png',
  '/pwa-192x192.png',
  '/pwa-512x512.png',
];

// Instalação do Service Worker e pré-cache defensivo de assets essenciais
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Usa Promise.allSettled para que uma falha isolada de asset não interrompa a ativação do SW
      await Promise.allSettled(
        STATIC_PRECACHE_URLS.map(async (url) => {
          try {
            const res = await fetch(url);
            if (res && res.status === 200) {
              await cache.put(url, res);
            }
          } catch {
            // ignore
          }
        })
      );
    }).then(() => {
      // Ativa imediatamente o novo service worker sem esperar fechamento das abas
      return self.skipWaiting();
    })
  );
});

// Ativação e limpeza cirúrgica de caches obsoletos (ex: v1, v2, v3, legados)
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((name) => {
          if (name !== CACHE_NAME) {
            console.log('[DinhEuro SW] Removendo cache obsoleto:', name);
            return caches.delete(name);
          }
        })
      );
    }).then(() => {
      // Assume o controle de todos os clientes sem forçar reload
      return self.clients.claim();
    })
  );
});

// Interceptação defensiva de requisições de rede
self.addEventListener('fetch', (event) => {
  const req = event.request;

  // Ignora métodos não-GET (POST, PUT, DELETE, etc.)
  if (req.method !== 'GET') {
    return;
  }

  const url = new URL(req.url);

  // Ignora requisições de extensões de navegador ou esquemas não-http
  if (!url.protocol.startsWith('http')) {
    return;
  }

  // Não intercepta scripts/requisições do Google AdSense, Google Analytics (GA4/GTM), ads.txt nem SEO raiz
  if (
    url.hostname.includes('googlesyndication.com') ||
    url.hostname.includes('doubleclick.net') ||
    url.hostname.includes('googleadservices.com') ||
    url.hostname.includes('adtrafficquality.google') ||
    url.hostname.includes('googletagmanager.com') ||
    url.hostname.includes('google-analytics.com') ||
    url.hostname.includes('analytics.google.com') ||
    url.pathname === '/ads.txt' ||
    url.pathname === '/robots.txt' ||
    url.pathname === '/sitemap.xml'
  ) {
    return;
  }

  // 1. APIs Financeiras (Awesome API, Finnhub, Coinbase, CoinGecko, ECB, FMP):
  // Estratégia Network-First com cache de contingência silencioso
  const isFinancialApi =
    url.hostname.includes('awesomeapi.com.br') ||
    url.hostname.includes('finnhub.io') ||
    url.hostname.includes('coinbase.com') ||
    url.hostname.includes('coingecko.com') ||
    url.hostname.includes('frankfurter.dev') ||
    url.hostname.includes('financialmodelingprep.com') ||
    url.pathname.startsWith('/api/');

  if (isFinancialApi) {
    event.respondWith(
      fetch(req)
        .then((networkResponse) => {
          // Se a resposta for válida, armazena no cache para uso offline
          if (networkResponse && networkResponse.status === 200) {
            const responseClone = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(req, responseClone);
            });
          }
          return networkResponse;
        })
        .catch(async () => {
          // Fallback gracioso: tenta retornar o último dado em cache
          const cachedResponse = await caches.match(req);
          if (cachedResponse) {
            return cachedResponse;
          }
          // Se não houver cache, retorna JSON vazio seguro (sem quebrar a aplicação)
          return new Response(JSON.stringify({ offline: true, error: 'Offline mode' }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          });
        })
    );
    return;
  }

  // 2. Navegação SPA (rotas como /mercados, /carteiras, /noticias):
  // Sempre busca HTML fresco na rede para garantir tags e scripts atualizados, com fallback offline
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req.url, { cache: 'no-cache' }).catch(async () => {
        const cachedIndex = await caches.match('/index.html');
        if (cachedIndex) {
          return cachedIndex;
        }
        return caches.match('/');
      })
    );
    return;
  }

  // 3. Assets Estáticos (JS, CSS, Imagens, Fontes):
  // Estratégia Stale-While-Revalidate segura contra respostas undefined
  event.respondWith(
    caches.match(req).then((cachedResponse) => {
      const networkFetch = fetch(req)
        .then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(req, responseToCache);
            });
          }
          return networkResponse;
        })
        .catch(() => {
          if (cachedResponse) return cachedResponse;
          return new Response('', { status: 408, statusText: 'Network Timeout' });
        });

      return cachedResponse || networkFetch;
    })
  );
});
