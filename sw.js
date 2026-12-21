// Простое офлайн-кэширование: сначала сеть, при её отсутствии — кэш.
const CACHE = "dombra-v6";
const FILES = ["./", "index.html", "manifest.json", "icon.svg", "lesson.html", "kuis.js"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES))));
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (e) => {
  e.respondWith(
    fetch(e.request)
      .then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request))
  );
});
