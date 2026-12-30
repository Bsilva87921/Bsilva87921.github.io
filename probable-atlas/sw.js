/* Probable Atlas service worker. Built by source/build_suite.py: the version and the file list come from the bundle.
   The home screen, every module page, the shared code and the fonts are cached for instant, offline starts; pages and data are fetched
   fresh when online (network first, with a time limit) and the last good copy is served when offline. */
const V = 'atlas-fd7e1c2e', DATA = 'atlas-data', PICS = 'atlas-pics';
const SHELL = ["/probable-atlas/app/", "/probable-atlas/", "/probable-atlas/finance/", "/probable-atlas/commodities/", "/probable-atlas/weather/", "/probable-atlas/agriculture/", "/probable-atlas/hunger/", "/probable-atlas/wealth/", "/probable-atlas/tech/", "/probable-atlas/conflict/", "/probable-atlas/politics/", "/probable-atlas/health/", "/probable-atlas/pulse/", "/probable-atlas/hub/", "/probable-atlas/learn/", "/probable-atlas/kit/atlas.css?v=0ae71a0c", "/probable-atlas/kit/atlas.js?v=d9dac960", "/probable-atlas/kit/econ.js?v=02f4836e", "/probable-atlas/kit/fin.js?v=cf39df8b", "/probable-atlas/kit/reels.js?v=8809f3d5", "/probable-atlas/kit/glossary.json?v=c4ae0fbf", "/probable-atlas/kit/lessons.json?v=c4ae0fbf", "/probable-atlas/kit/reads.json?v=93b46309", "/probable-atlas/kit/home.js?v=1ec417dc", "/probable-atlas/kit/mod-comm.js?v=d1e80b22", "/probable-atlas/kit/mod-wx.js?v=28fcbfec", "/probable-atlas/kit/mod-ag.js?v=82c9ac34", "/probable-atlas/kit/mod-hunger.js?v=2f7410f9", "/probable-atlas/kit/mod-wealth.js?v=54307d60", "/probable-atlas/kit/mod-tech.js?v=12195dd3", "/probable-atlas/kit/mod-conflict.js?v=0072b437", "/probable-atlas/kit/mod-pol.js?v=876ebdbf", "/probable-atlas/kit/mod-health.js?v=d5fd060a", "/probable-atlas/kit/mod-pulse.js?v=d2c2a667", "/probable-atlas/kit/mod-hub.js?v=95880264", "/probable-atlas/kit/mod-learn.js?v=c7255bf8", "/probable-atlas/kit/fonts/libre-caslon-condensed.woff2", "/probable-atlas/kit/fonts/public-sans.woff2", "/probable-atlas/kit/fonts/source-serif-4-italic.woff2", "/probable-atlas/kit/fonts/source-serif-4.woff2", "/probable-atlas/manifest.webmanifest", "/probable-atlas/icons/atlas-192.png", "/probable-atlas/icons/atlas-512.png", "/probable-atlas/ai-config.js", "/probable-atlas/pics/mercator-face.webp"];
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
