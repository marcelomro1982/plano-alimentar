// Cache simples para o app funcionar offline
const CACHE = "plano-alimentar-v3";
const ARQUIVOS = ["./", "index.html", "dieta.js", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  // Lembretes foram desativados: cancela a inscrição de notificações que existir neste aparelho
  e.waitUntil(self.registration.pushManager.getSubscription().then(s => s && s.unsubscribe()).catch(() => {}));
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Rede primeiro (para receber atualizações da dieta), cache se estiver offline
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copia = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request))
  );
});

