// Offline-Betrieb: zuerst das Netz (immer aktuell), bei Ausfall oder langsamer Verbindung der Zwischenspeicher.
const CACHE = 'shahr-e-roya-2';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'content/course.json',
  ...['app', 'city', 'dom', 'exercises', 'logic', 'people', 'session', 'sounds', 'speech', 'store'].map((f) => `js/${f}.js`),
  'fonts/vazirmatn.woff2', 'fonts/atkinson-400.woff2', 'fonts/atkinson-700.woff2', 'icons/icon.svg', 'icons/icon-180.png', 'icons/icon-192.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('shahr-e-roya-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const net = fetch(e.request).then((r) => { if (r.ok) cache.put(e.request, r.clone()); return r; });
    net.catch(() => {});
    const slow = new Promise((res) => setTimeout(res, 3000));
    const first = await Promise.race([net.catch(() => null), slow]);
    if (first) return first;
    return (await cache.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && (await cache.match('index.html'))) || net;
  })());
});
