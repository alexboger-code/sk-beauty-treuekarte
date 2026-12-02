// Offline-Cache für die Kundenkarte (läuft nur unter https bzw. localhost)
const CACHE = "treuekarte-v2";
const FILES = ["karte.html", "style.css", "config.js", "common.js", "vendor/qrcode.js",
  "fonts/fraunces-latin-600-normal.woff2", "fonts/manrope-latin-400-normal.woff2", "fonts/manrope-latin-700-normal.woff2"];
self.addEventListener("install", e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener("fetch", e => e.respondWith(
  fetch(e.request).catch(() => caches.match(e.request, { ignoreSearch: true }))
));
