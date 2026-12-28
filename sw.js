/* 先開手機裡存好的版本（立刻打開），同時在背後抓新版，下次開啟生效 */
const V = 'temple-0cf89cc6', F = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'];
addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x.split('-')[0] === V.split('-')[0]).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(V).then(async c => { const hit = await c.match(e.request, { ignoreSearch: true }); if (hit) return hit; return fetch(e.request); })); });
