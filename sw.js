// Only cache this app's public shell. Never intercept recordings or other Pages projects.
const ROOT = self.registration.scope;
const PREFIX = 'promtercam-shell-';
const CACHE = PREFIX + 'v4';
const HOME = new URL('./index.html', ROOT).href;
const ASSETS = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png']
  .map(file => new URL(file, ROOT).href);

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS.map(url => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  const key = url.href === ROOT ? HOME : url.href;
  if (!ASSETS.includes(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request, { cache: 'no-cache' });
      if (response.ok && !response.redirected && response.status === 200) {
        try { await cache.put(key, response.clone()); } catch {}
      }
      if (response.status >= 500) return (await cache.match(key)) || response;
      return response;
    } catch {
      return (await cache.match(key)) || Response.error();
    }
  })());
});
