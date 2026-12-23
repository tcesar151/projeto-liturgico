/* Service worker do Ofício Diário Reformado (Fase 2).
 * Sem dependências: service worker simples, registrado só em produção.
 * Caches separados (renovação PR3):
 * - odr-shell-vX: casca do aplicativo (página, manifesto, arquivos com
 *   hash). É o único cache trocado a cada atualização do aplicativo.
 * - odr-bible-v1: só a Bíblia local (/data/biblia-ara.json, ~4 MB).
 *   Não é apagado nem baixado de novo quando o aplicativo atualiza;
 *   só muda se a versão deste nome for trocada à mão (ex.: odr-bible-v2
 *   quando o texto da Bíblia for corrigido).
 * - narracao-neural-audio-v2: áudios da narração, gerido pelo próprio
 *   aplicativo (src/lib/speech.ts, com teto LRU). O service worker só
 *   o preserva na limpeza; antes ele era apagado a cada atualização.
 * - Arquivos estáticos: cache-first. Bíblia: cache-first no cache dela.
 * - Navegação sem rede: cai para a página inicial em cache.
 * Nova versão: skipWaiting + limpeza dos caches antigos da casca,
 * aplicada na próxima visita, sem limpar cache manualmente.
 */
const SHELL_CACHE = 'odr-shell-v5';
const BIBLE_CACHE = 'odr-bible-v1';
const AUDIO_CACHE = 'narracao-neural-audio-v2';
const CACHES_MANTIDOS = new Set([SHELL_CACHE, BIBLE_CACHE, AUDIO_CACHE]);
const BIBLE_URL = '/data/biblia-ara.json';
const PRECACHE_URLS = ['/', '/index.html', '/manifest.webmanifest', '/favicon.ico'];

/**
 * Garante a Bíblia no cache dela sem baixar de novo: se já estiver lá,
 * não faz nada; se estiver num cache antigo (oficio-diario-v4, de antes
 * da separação), copia de lá; só busca na rede se não houver cópia.
 * Falha aqui não impede a instalação: a Bíblia entra no primeiro uso.
 */
async function garantirBiblia() {
  const cacheBiblia = await caches.open(BIBLE_CACHE);
  if (await cacheBiblia.match(BIBLE_URL)) return;
  const copiaAntiga = await caches.match(BIBLE_URL);
  if (copiaAntiga) {
    await cacheBiblia.put(BIBLE_URL, copiaAntiga);
    return;
  }
  try {
    await cacheBiblia.add(BIBLE_URL);
  } catch {
    // Sem rede na instalação: o fetch da Bíblia guarda depois.
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(SHELL_CACHE)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(garantirBiblia)
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => !CACHES_MANTIDOS.has(key)).map((key) => caches.delete(key)),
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
  // páginas estáticas como /privacidade/ e /exclusao-de-conta/ não
  // podem sobrescrever o aplicativo.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (url.pathname === '/' || url.pathname === '/index.html') {
            const copy = response.clone();
            caches.open(SHELL_CACHE).then((cache) => cache.put('/index.html', copy));
          }
          return response;
        })
        .catch(() =>
          caches.open(SHELL_CACHE).then((cache) => cache.match('/index.html')).then((cached) => {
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

  // Bíblia: cache-first no cache próprio dela. Não baixa de novo a
  // cada visita nem a cada atualização do aplicativo; a rede só entra
  // se ainda não houver cópia guardada.
  if (url.pathname === BIBLE_URL) {
    event.respondWith(
      caches.open(BIBLE_CACHE).then(async (cache) => {
        const cached = await cache.match(BIBLE_URL);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) cache.put(BIBLE_URL, response.clone());
        return response;
      }),
    );
    return;
  }

  // Arquivos estáticos com hash (/assets/...): cache-first na casca.
  if (url.pathname.startsWith('/assets/')) {
    event.respondWith(
      caches.open(SHELL_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) cache.put(request, response.clone());
        return response;
      }),
    );
    return;
  }

  // Demais GETs do mesmo domínio: stale-while-revalidate na casca.
  event.respondWith(
    caches.open(SHELL_CACHE).then((cache) =>
      cache.match(request).then((cached) => {
        const network = fetch(request)
          .then((response) => {
            if (response.ok) cache.put(request, response.clone());
            return response;
          })
          .catch(() => cached);
        return cached || network;
      }),
    ),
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
