// Généré à la construction. Chaque version garde son propre cache complet : l'app s'ouvre sans réseau.
const CACHE = 'pecule-74a0b635d531', FILES = ["./","./app.js","./apple-touch-icon.png","./hanken-grotesk-latin-wght-normal.woff2","./icon-192.png","./icon-512.png","./manifest.webmanifest","./style.css","./theme.js"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('pecule-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => (await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true })) || fetch(e.request)));
});
