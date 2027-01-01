// Opens the app at once from the phone's own copy and looks for a newer version in the background.
// index.html names the exact version of each file (app.js?v=5), so old and new files are never mixed.
const CACHE = 'shoo-monsters-2';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    const page = await fetch('./', { cache: 'no-cache' });
    const html = await page.clone().text();
    const files = [...html.matchAll(/(?:href|src)="((?!https?:)[^"]+\.(?:css|js|png|webmanifest)[^"]*)"/g)].map(m => m[1]);
    await c.addAll([...new Set(files)]);
    await c.put('./', page);
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n === 'filtru-desene' || n === 'shoo-monsters').map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

async function refresh(key) {
  const r = await fetch(key, { cache: 'no-cache' });
  if (!r.ok) return r;
  const cache = await caches.open(CACHE);
  const old = await cache.match(key);
  const changed = old && await old.text() !== await r.clone().text();
  await cache.put(key, r.clone());
  if (changed) (await self.clients.matchAll()).forEach(c => c.postMessage('updated'));
  return r;
}
// The installed app can stay open for days, so it also asks when it comes back on screen.
self.addEventListener('message', e => {
  if (e.data === 'check') e.waitUntil(refresh(new URL('./', location).href).catch(() => {}));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    const key = new URL('./', location).href;
    const fresh = refresh(key);
    e.waitUntil(fresh.catch(() => {}));
    e.respondWith(caches.match(key).then(r => r || fresh));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(e.request, r.clone());
    return r;
  })));
});
