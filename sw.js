/* Jogos Passatempo — service worker (pacote 5)
 *
 * Casca do app em cache versionado: depois da primeira visita, o
 * jogo abre 100% offline. A versao em uso fica "presa" de proposito
 * ate a pessoa tocar em Atualizar no aviso "Nova versao disponivel"
 * — nunca recarrega no meio de uma partida. Para publicar uma
 * versao nova, suba o numero de CACHE abaixo (e o APP_VER no
 * index.html): o navegador detecta, baixa em segundo plano e o
 * jogo mostra o aviso.
 *
 * Caminhos relativos: funciona na raiz e no subcaminho do
 * GitHub Pages (/Hub-Jogos-Passatempo/). */
const CACHE = "passatempo-v5-2";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/icon-maskable.svg"
];

self.addEventListener("install", (event) => {
  /* Nao chama skipWaiting: a versao nova espera a pessoa mandar. */
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(SHELL))
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE && k !== CACHE + "-fontes")
            .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* Fonte do Google Fonts: guarda quando der; sem rede e sem cache,
     o jogo usa a fonte do aparelho e continua igual. */
  if (url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com") {
    event.respondWith(
      caches.open(CACHE + "-fontes").then(async (cache) => {
        const hit = await cache.match(req);
        const net = fetch(req).then((res) => {
          if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  /* Navegacao (abrir o app, link de desafio): serve a casca em
     cache para a versao nao trocar no meio do caminho. Sem cache
     (primeira visita), vai para a rede. */
  if (req.mode === "navigate") {
    event.respondWith(
      caches.match("./index.html", { ignoreSearch: true })
        .then((hit) => hit || fetch(req))
    );
    return;
  }

  /* Arquivos da casca: cache primeiro, rede como reserva. */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req))
  );
});
