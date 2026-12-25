/* Probable Atlas service worker. Built by source/build_suite.py: the version and the file list come from the bundle.
   The home screen, every module page, the shared code and the fonts are cached for instant, offline starts; pages and data are fetched
   fresh when online (network first, with a time limit) and the last good copy is served when offline. */
const V = 'atlas-1a099290', DATA = 'atlas-data', PICS = 'atlas-pics';
const SHELL = ["/probable-atlas/app/", "/probable-atlas/", "/probable-atlas/finance/", "/probable-atlas/commodities/", "/probable-atlas/weather/", "/probable-atlas/agriculture/", "/probable-atlas/hunger/", "/probable-atlas/wealth/", "/probable-atlas/tech/", "/probable-atlas/conflict/", "/probable-atlas/politics/", "/probable-atlas/health/", "/probable-atlas/pulse/", "/probable-atlas/kit/atlas.css?v=03e2e3c3", "/probable-atlas/kit/atlas.js?v=f3af69f8", "/probable-atlas/kit/econ.js?v=76f2fe2d", "/probable-atlas/kit/fin.js?v=41f86889", "/probable-atlas/kit/home.js?v=1e6289ab", "/probable-atlas/kit/mod-comm.js?v=f2edb4a8", "/probable-atlas/kit/mod-wx.js?v=33d84c6c", "/probable-atlas/kit/mod-ag.js?v=bc4b3349", "/probable-atlas/kit/mod-hunger.js?v=09b94dd0", "/probable-atlas/kit/mod-wealth.js?v=cfe09572", "/probable-atlas/kit/mod-tech.js?v=4835642d", "/probable-atlas/kit/mod-conflict.js?v=c7742968", "/probable-atlas/kit/mod-pol.js?v=738c5f1a", "/probable-atlas/kit/mod-health.js?v=ebadcf2e", "/probable-atlas/kit/mod-pulse.js?v=f23595fb", "/probable-atlas/kit/fonts/instrument-sans.woff2", "/probable-atlas/kit/fonts/newsreader.woff2", "/probable-atlas/manifest.webmanifest", "/probable-atlas/icons/atlas-192.png", "/probable-atlas/icons/atlas-512.png", "/probable-atlas/ai-config.js", "/probable-atlas/pics/mercator-face.webp"];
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
  if (u.origin === location.origin && u.pathname.startsWith('/probable-atlas/') && /\/data\//.test(u.pathname)) { e.respondWith(networkFirst(req, DATA, 20000)); return; }
  // pictures and the 3D engine rarely change: keep them apart so a new version does not download them again
  if (u.origin === location.origin && (u.pathname.startsWith('/probable-atlas/pics/') || u.pathname.startsWith('/assets/'))) { e.respondWith(staleWhileRevalidate(req, PICS)); return; }
  if (req.mode === 'navigate') { e.respondWith(networkFirst(req, V, 6000)); return; }
  if (u.origin === location.origin) { e.respondWith(staleWhileRevalidate(req, V)); return; }
});
