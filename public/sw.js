/* Service worker do Ofício Diário Reformado (Fase 2).
 * Sem dependências: service worker simples, registrado só em produção.
 * - Arquivos estáticos: cache-first.
 * - Bíblia local (/data/biblia-ara.json) e navegação: stale-while-revalidate
 *   (mostra o conteúdo salvo e atualiza em segundo plano).
 * - Navegação sem rede: cai para a página inicial em cache.
 * Nova versão: skipWaiting + limpeza de caches antigos, aplicada na
 * próxima visita, sem limpar cache manualmente.
 */
const CACHE_VERSION = 'oficio-diario-v4';
const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/manifest.webmanifest',
  '/favicon.ico',
  '/data/biblia-ara.json',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_VERSION)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Navegação: tenta a rede primeiro; sem rede, usa a página em cache.
  // Só a página inicial do aplicativo atualiza o cache de '/index.html':
  // páginas estáticas como /privacidade/ não podem sobrescrever o aplicativo.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (url.pathname === '/' || url.pathname === '/index.html') {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(() =>
          caches.match('/index.html').then((cached) => {
            if (cached) return cached;
            return new Response('Você está offline. Reabra o aplicativo quando houver conexão.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' },
            });
          }),
        ),
    );
    return;
  }

  // Conteúdo do dia / Bíblia: serve o salvo e atualiza em segundo plano.
  if (url.pathname === '/data/biblia-ara.json') {
    event.respondWith(
      caches.match(request).then((cached) => {
        const network = fetch(request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => cached);
        return cached || network;
      }),
    );
    return;
  }

  // Arquivos estáticos com hash (/assets/...): cache-first.
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.match(request).then(
        (cached) =>
          cached ||
          fetch(request).then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
            }
            return response;
          }),
      ),
    );
    return;
  }

  // Demais GETs do mesmo domínio: stale-while-revalidate.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    }),
  );
});

// Fase 17 — toque na notificação do Pomodoro orante: traz o app para
// a frente (ou abre, se estiver fechado), na aba de Produtividade.
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const destino = (event.notification.data && event.notification.data.url) || '/#tab=produtividade';
  event.waitUntil(
    self.clients
      .matchAll({ type: 'window', includeUncontrolled: true })
      .then((clients) => {
        for (const client of clients) {
          if ('focus' in client) {
            client.navigate(destino).catch(() => {});
            return client.focus();
          }
        }
        return self.clients.openWindow(destino);
      }),
  );
});

// Fase 21 — agendamento do fim do Pomodoro no service worker.
// A página envia os horários de término; o SW mostra a notificação
// na hora certa mesmo se a página for suspensa com a tela apagada.
// Onde o navegador oferece Notification Triggers (TimestampTrigger),
// a notificação fica agendada no sistema; sem isso, usa temporizador
// no próprio SW enquanto ele estiver vivo. Ao disparar, avisa as
// páginas abertas para tocarem o som junto.
let pomodoroTemporizadores = [];

function pomodoroLimpar() {
  for (const t of pomodoroTemporizadores) clearTimeout(t);
  pomodoroTemporizadores = [];
  if (self.registration.getNotifications) {
    self.registration
      .getNotifications()
      .then((lista) => {
        for (const n of lista) {
          if (n.tag && n.tag.startsWith('odr-pomodoro-')) n.close();
        }
      })
      .catch(() => {});
  }
}

function pomodoroDisparar(item) {
  const opcoes = {
    body: item.corpo,
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    tag: 'odr-pomodoro-' + item.terminaEm,
    vibrate: [250, 120, 250, 120, 400],
    requireInteraction: true,
    silent: false,
    data: { url: '/#tab=produtividade' },
  };
  return self.registration
    .showNotification(item.titulo, opcoes)
    .then(() =>
      self.clients
        .matchAll({ type: 'window', includeUncontrolled: true })
        .then((clients) => {
          for (const client of clients) {
            client.postMessage({ tipo: 'pomodoro-fim', terminaEm: item.terminaEm });
          }
        }),
    )
    .catch(() => {});
}

function pomodoroAgendar(itens) {
  pomodoroLimpar();
  const agora = Date.now();
  const usaTrigger = typeof self.TimestampTrigger !== 'undefined';
  for (const item of itens) {
    const espera = item.terminaEm - agora;
    if (espera <= 0) continue;
    if (usaTrigger) {
      try {
        self.registration
          .showNotification(item.titulo, {
            body: item.corpo,
            icon: '/icon-192.png',
            badge: '/icon-192.png',
            tag: 'odr-pomodoro-' + item.terminaEm,
            vibrate: [250, 120, 250, 120, 400],
            requireInteraction: true,
            silent: false,
            data: { url: '/#tab=produtividade' },
            showTrigger: new self.TimestampTrigger(item.terminaEm),
          })
          .catch(() => {
            pomodoroTemporizadores.push(setTimeout(() => pomodoroDisparar(item), espera));
          });
        // Mesmo com o gatilho do sistema, um temporizador avisa as
        // páginas abertas para tocarem o som na hora.
        pomodoroTemporizadores.push(
          setTimeout(() => {
            self.clients
              .matchAll({ type: 'window', includeUncontrolled: true })
              .then((clients) => {
                for (const client of clients) {
                  client.postMessage({ tipo: 'pomodoro-fim', terminaEm: item.terminaEm });
                }
              })
              .catch(() => {});
          }, espera),
        );
        continue;
      } catch {
        // cai para o temporizador abaixo
      }
    }
    pomodoroTemporizadores.push(setTimeout(() => pomodoroDisparar(item), espera));
  }
}

self.addEventListener('message', (event) => {
  const dados = event.data || {};
  if (dados.tipo === 'pomodoro-agendar' && Array.isArray(dados.itens)) {
    pomodoroAgendar(dados.itens);
  } else if (dados.tipo === 'pomodoro-cancelar') {
    pomodoroLimpar();
  }
});
