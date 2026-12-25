// Lets the app open without a connection. Online visitors always get the newest files.
const CACHE = 'g1prep-v1';
const FILES = ['./', 'index.html', 'fr.js', 'manifest.webmanifest', 'icon.svg', 'icon-192.png',
  'fonts/overpass-latin-400-normal.woff2', 'fonts/overpass-latin-600-normal.woff2', 'fonts/overpass-latin-800-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
