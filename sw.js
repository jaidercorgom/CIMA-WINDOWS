// CIMA - service worker. Para publicar una versión nueva, cambia el número de VERSION.
const VERSION = "cima-v1";
const SHELL = ["./", "index.html", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url), guarda = x => { const c = x.clone(); caches.open(VERSION).then(h => h.put(r, c)); return x; };
  if (u.origin === location.origin) {           // la app: primero internet (para recibir actualizaciones), si no hay, la copia guardada
    e.respondWith(fetch(r).then(guarda).catch(() => caches.match(r).then(m => m || caches.match("index.html"))));
  } else if (/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/.test(u.host)) {   // librerías: se guardan la primera vez que hay internet
    e.respondWith(caches.match(r).then(m => m || fetch(r).then(guarda)));
  }
});
