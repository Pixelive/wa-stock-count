// Bump VERSION on every release so phones pick up the new app.
const VERSION = 'v1.1.1';
const CACHE = 'wa-stock-' + VERSION;
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'data/warehouse.js'];

self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });

// Network first, but only trust a good answer (2xx). If the site is offline,
// gone or returns an error page, keep using the copy saved on the phone.
self.addEventListener('fetch', e => {
  const req = e.request;
  const u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin) return; // live CSV and Apps Script go straight to Google
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const fromCache = async () =>
      (await cache.match(req, { ignoreSearch: true })) ||
      (req.mode === 'navigate' ? (await cache.match('index.html')) || (await cache.match('./')) : undefined);
    try {
      const res = await fetch(req);
      if (res && res.ok) { cache.put(req, res.clone()); return res; }
      return (await fromCache()) || res;
    } catch (_) {
      return (await fromCache()) || Response.error();
    }
  })());
});
