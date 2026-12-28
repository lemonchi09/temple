/* 先開手機裡存好的版本（立刻打開），同時在背後抓新版，下次開啟生效。場景檔另外存，程式更新時不必重抓 */
const V = 'temple-7037eae2', F = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-512.png'], A = 'templescene-7a86477b', L = ['lab-day.bin?v=7a86477b','lab-day.jpg?v=7a86477b','lab-geo-0.bin?v=7a86477b','lab-geo-1.bin?v=7a86477b','lab-night.bin?v=7a86477b','lab-night.jpg?v=7a86477b'];
const scene = async () => { const c = await caches.open(A); for (const u of L) if (!await c.match(u)) { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw Error(u); await c.put(u, r); } };
addEventListener('install', e => e.waitUntil(scene().then(() => caches.open(V)).then(c => c.addAll(F.map(u => new Request(u, { cache: 'reload' })))).then(() => skipWaiting())));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V && x !== A && /^temple(scene)?-/.test(x)).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => { const hit = await (await caches.open(A)).match(e.request) || await (await caches.open(V)).match(e.request, { ignoreSearch: true }); return hit || fetch(e.request); })()); });
