/* Probable Sports Lab service worker. Built by source/build.py: the version and the file list come from the bundle.
   The front page, Learn, the shared code and the fonts are cached for instant, offline starts; pages and data are fetched fresh when
   online (network first, with a time limit) and the last good copy is served when offline. */
const V = 'sports-5ccb661c', DATA = 'sports-data', PICS = 'sports-pics';
const SHELL = ["/live-sports-lab/", "/live-sports-lab/learn/", "/live-sports-lab/hub/", "/live-sports-lab/manifest.webmanifest", "/live-sports-lab/icons/sports-192.png", "/live-sports-lab/icons/sports-512.png", "/live-sports-lab/pics/scout-face.webp", "/live-sports-lab/kit/sports.css?v=f38c55f3", "/live-sports-lab/kit/glossary.json?v=fb201dff", "/live-sports-lab/kit/lessons.json?v=fb201dff", "/live-sports-lab/kit/tell.json?v=fb201dff", "/live-sports-lab/kit/reels.js?v=dda85df2", "/live-sports-lab/kit/conf.js?v=b362ca42", "/live-sports-lab/kit/lab.js?v=ef4a1153", "/live-sports-lab/kit/learn.js?v=58429b83", "/live-sports-lab/kit/hub.js?v=d9c2660c", "/live-sports-lab/kit/pages.css?v=a620a188", "/probable-atlas/kit/atlas.css?v=999af513", "/probable-atlas/kit/atlas.js?v=9e6f053a", "/probable-atlas/kit/fonts/libre-caslon-condensed.woff2", "/probable-atlas/kit/fonts/public-sans.woff2", "/assets/probable-3d/probable-3d.js?v=4", "/probable-atlas/ai-config.js"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => { })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('sports-') && k !== V && k !== DATA && k !== PICS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
const withTimeout = (p, ms) => new Promise((res, rej) => { const t = setTimeout(() => rej(new Error('timeout')), ms); p.then(r => { clearTimeout(t); res(r); }, e => { clearTimeout(t); rej(e); }); });
async function trim(cache, max) { const ks = await cache.keys(); for (let i = 0; i < ks.length - max; i++) await cache.delete(ks[i]); }
async function networkFirst(req, name, ms, max) {
  const c = await caches.open(name);
  try {
    const r = await withTimeout(fetch(req), ms);
    if (r && r.ok) { c.put(req, r.clone()).then(() => max && trim(c, max)); }
    return r;
  } catch (e) {
    const m = await c.match(req, { ignoreSearch: req.mode === 'navigate' });
    if (m) return m;
    if (req.mode === 'navigate') { const s = await caches.open(V); const f = await s.match('/live-sports-lab/'); if (f) return f; }
    throw e;
  }
}
async function staleWhileRevalidate(req, name) {
  const c = await caches.open(name), m = await c.match(req);
  const p = fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }).catch(() => m);
  return m || p;
}
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (/\/data\/news-full-gu-/.test(u.pathname)) return;   // Guardian articles are never kept on the device: their terms allow a copy for a day at most
  if (/\.m4a$/.test(u.pathname)) return;   // the narrator's clips are streamed in pieces, which only the browser itself can do
  if (u.origin === location.origin && u.pathname.startsWith('/live-sports-lab/') && /\/(data|lang|voice)\//.test(u.pathname)) { e.respondWith(networkFirst(req, DATA, 12000)); return; }
  if (/(^|\.)espn\.com$/.test(u.hostname)) { e.respondWith(networkFirst(req, DATA, 9000, 240)); return; }
  // pictures and the 3D engine rarely change: keep them apart so a new version does not download them again
  if (u.origin === location.origin && (u.pathname.startsWith('/live-sports-lab/pics/') || u.pathname.startsWith('/assets/'))) { e.respondWith(staleWhileRevalidate(req, PICS)); return; }
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, V, 6000)); return; }
  if (u.origin === location.origin) { e.respondWith(staleWhileRevalidate(req, V)); return; }
});
