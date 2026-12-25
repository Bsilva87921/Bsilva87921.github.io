/* Polymath Arcade service worker: opens instantly, plays offline, updates quietly.
   The build stamps VERSION with a hash of the page and pictures, so every release gets a fresh cache. */
const VERSION = '__VERSION__', CORE = 'pa-core-' + VERSION, PICS = 'pa-pics-' + VERSION, RUNTIME = 'pa-runtime-v2';
const SHELL = ['./manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-192.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];
const SMALL = /*__PICS__*/[], BIG = /*__BIG__*/[];
/* pictures arrive a few at a time and never block the install; a missing one just isn't there offline */
async function fill(list) { const c = await caches.open(PICS), q = list.slice(); await Promise.all([...Array(4)].map(async () => { while (q.length) { const u = q.shift(); try { if (!(await c.match(u))) { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) await c.put(u, r); } } catch (e) { /* offline */ } } })); }
/* The page and icons come straight from the server, never from the browser's own ten-minute copy. And the page must carry this worker's
   version: if the server is still handing out the old one, the install stops here and the browser tries again on a later visit. */
async function shell() {
  const c = await caches.open(CORE), get = async u => { const r = await fetch(u, { cache: 'reload' }); if (!r.ok) throw new Error(u + ' ' + r.status); return r; };
  const page = await get('./index.html'); if (!(await page.clone().text()).includes('name="pa-build" content="' + VERSION + '"')) throw new Error('the page is from another version');
  await c.put('./', page.clone()); await c.put('./index.html', page); await Promise.all(SHELL.map(async u => c.put(u, await get(u))));
}
self.addEventListener('install', e => { e.waitUntil(shell().then(() => fill(SMALL))); });
self.addEventListener('activate', e => { e.waitUntil((async () => { const keep = [CORE, PICS, RUNTIME]; await Promise.all((await caches.keys()).filter(k => k.startsWith('pa-') && !keep.includes(k)).map(k => caches.delete(k))); await self.clients.claim(); })()); });
self.addEventListener('message', e => { if (!e.data) return; if (e.data.type === 'SKIP_WAITING') self.skipWaiting(); if (e.data.type === 'FILL') e.waitUntil(fill(SMALL.concat(BIG))); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return; const url = new URL(req.url); if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate') {   // the cached app first, so it opens offline and at once
    e.respondWith((async () => { const c = await caches.open(CORE), hit = await c.match('./index.html') || await c.match('./'); if (hit) return hit; try { return await fetch(req); } catch (err) { return new Response('<h1>Offline</h1><p>Open Polymath Arcade once while online to install it.</p>', { status: 503, headers: { 'Content-Type': 'text/html' } }); } })()); return;
  }
  if (!url.href.startsWith(self.registration.scope)) {   // shared site files (the Ask AI helper): network first, saved copy as the fallback
    e.respondWith(fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(RUNTIME).then(c => c.put(req, copy)); } return res; }).catch(() => caches.match(req).then(hit => hit || Response.error()))); return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { if (res.ok) { const copy = res.clone(); caches.open(url.pathname.includes('/pics/') ? PICS : RUNTIME).then(c => c.put(req, copy)); } return res; })));
});
