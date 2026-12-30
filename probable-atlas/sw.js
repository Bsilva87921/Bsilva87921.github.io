/* Probable Atlas service worker. Built by source/build_suite.py: the version and the file list come from the bundle.
   The home screen, every module page, the shared code and the fonts are cached for instant, offline starts; pages and data are fetched
   fresh when online (network first, with a time limit) and the last good copy is served when offline. */
const V = 'atlas-d3556668', DATA = 'atlas-data', PICS = 'atlas-pics';
const SHELL = ["/probable-atlas/app/", "/probable-atlas/", "/probable-atlas/finance/", "/probable-atlas/commodities/", "/probable-atlas/weather/", "/probable-atlas/agriculture/", "/probable-atlas/hunger/", "/probable-atlas/wealth/", "/probable-atlas/tech/", "/probable-atlas/conflict/", "/probable-atlas/politics/", "/probable-atlas/health/", "/probable-atlas/pulse/", "/probable-atlas/hub/", "/probable-atlas/learn/", "/probable-atlas/kit/atlas.css?v=999af513", "/probable-atlas/kit/atlas.js?v=9e6f053a", "/probable-atlas/kit/econ.js?v=060077f8", "/probable-atlas/kit/fin.js?v=94832add", "/probable-atlas/kit/reels.js?v=715ba160", "/probable-atlas/kit/glossary.json?v=aeda1245", "/probable-atlas/kit/lessons.json?v=aeda1245", "/probable-atlas/kit/tell.json?v=aeda1245", "/probable-atlas/kit/reads.json?v=a841ba7e", "/probable-atlas/kit/home.js?v=1e2978fb", "/probable-atlas/kit/mod-comm.js?v=9039fc9e", "/probable-atlas/kit/mod-wx.js?v=e081dbd0", "/probable-atlas/kit/mod-ag.js?v=c8a760bd", "/probable-atlas/kit/mod-hunger.js?v=a1fbbcb4", "/probable-atlas/kit/mod-wealth.js?v=97b8995d", "/probable-atlas/kit/mod-tech.js?v=e5557be1", "/probable-atlas/kit/mod-conflict.js?v=5cb152bf", "/probable-atlas/kit/mod-pol.js?v=dd6fab32", "/probable-atlas/kit/mod-health.js?v=8d72cd71", "/probable-atlas/kit/mod-pulse.js?v=9f40a830", "/probable-atlas/kit/mod-hub.js?v=5cf50d67", "/probable-atlas/kit/mod-learn.js?v=22be48f4", "/probable-atlas/kit/fonts/libre-caslon-condensed.woff2", "/probable-atlas/kit/fonts/public-sans.woff2", "/probable-atlas/kit/fonts/source-serif-4-italic.woff2", "/probable-atlas/kit/fonts/source-serif-4.woff2", "/probable-atlas/manifest.webmanifest", "/probable-atlas/icons/atlas-192.png", "/probable-atlas/icons/atlas-512.png", "/probable-atlas/ai-config.js", "/probable-atlas/pics/mercator-face.webp"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => { })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('atlas-') && k !== V && k !== DATA && k !== PICS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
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
    if (req.mode === 'navigate') { const s = await caches.open(V); const f = await s.match('/probable-atlas/app/'); if (f) return f; }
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
  if (u.origin === location.origin && u.pathname.startsWith('/probable-atlas/') && /\/(data|lang|voice)\//.test(u.pathname)) { e.respondWith(networkFirst(req, DATA, 20000)); return; }
  // pictures and the 3D engine rarely change: keep them apart so a new version does not download them again
  if (u.origin === location.origin && (u.pathname.startsWith('/probable-atlas/pics/') || u.pathname.startsWith('/assets/'))) { e.respondWith(staleWhileRevalidate(req, PICS)); return; }
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, V, 6000)); return; }
  if (u.origin === location.origin) { e.respondWith(staleWhileRevalidate(req, V)); return; }
});
