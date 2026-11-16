// Cache simples para o app funcionar offline
const CACHE = "plano-alimentar-v2";
const ARQUIVOS = ["./", "index.html", "dieta.js", "manifest.json", "icon.svg", "icon-192.png", "icon-512.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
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

// Notificação enviada pelo GitHub Actions nos horários das refeições
self.addEventListener("push", e => {
  let n = { title: "🍽️ Hora da refeição", options: {} };
  try { n = e.data.json(); } catch (err) {}
  const opcoes = Object.assign({ icon: "icon-192.png", badge: "icon-192.png", data: { url: "./" } }, n.options);
  e.waitUntil(self.registration.showNotification(n.title, opcoes));
});

// Tocar na notificação abre (ou traz para frente) o app
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "./", self.registration.scope).href;
  e.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(lista => {
      for (const c of lista) if (c.url.startsWith(self.registration.scope) && "focus" in c) return c.focus();
      return self.clients.openWindow(url);
    })
  );
});
