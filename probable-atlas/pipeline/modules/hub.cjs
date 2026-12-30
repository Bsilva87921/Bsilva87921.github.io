#!/usr/bin/env node
/* Builds the data hub's files from every module's data: hub.json (every measure with its statistics, tests and forecast, the links
   between them, the patterns they share and the register of models) and hub-x.json (the full grid of links and every country's latest
   value), and hub-d-<module>.json (the values themselves). The page's own code does the work, so what the job writes and what a reader
   sees can never disagree. hub-s.json is a short index of names and latest values, for the home page's wall, search and guide,
   and hub-reels.json holds the scripts of the data films (hub-reels.js), hub-r-<module>.json those that are only opened from a measure's page.
   Usage: node hub.cjs <folder with countries.json, m-*.json, world.json, us.json, markets.json, markets-long.json> */
const fs = require('fs'), path = require('path'), { page, load: loader, why, log } = require('./node-page.cjs');
const DIR = process.argv[2] || 'out', load = loader(DIR), t0 = Date.now(), T = () => ((Date.now() - t0) / 1000).toFixed(1) + 's';
const MODS = ['econ', 'fin', 'comm', 'wx', 'ag', 'hunger', 'wealth', 'tech', 'conflict', 'pol', 'health', 'pulse'];
(async () => {
  const CT = load('countries.json'), P = page(['kit-table.js', 'kit-ui.js', 'hub-core.js']); P.g.__c = CT;
  P.run(path.join(__dirname, 'hub-find.js')); for (const k of MODS.slice(2)) P.run(`mod-${k}.js`);
  const ALL = P.js('globalThis.__all = []'), miss = [];
  for (const k of MODS) {
    try {
      if (k === 'econ') { P.g.__w = load('world.json'); P.g.__u = load('us.json'); if (!P.g.__w || !P.g.__u) { miss.push(k); continue; } P.js('__all.push(HUBF.econData(__w, __u, __c))'); }
      else if (k === 'fin') { P.g.__m = load('markets.json'); P.g.__l = load('markets-long.json'); if (!P.g.__m) { miss.push(k); continue; } P.g.ATLAS_FIN_DATA = { panel: P.g.__m, long: P.g.__l, status: {} }; P.run('fin-data.js'); await P.js('F.load()'); P.js('__all.push(HUBF.finData(F, __l))'); }
      else { P.g.__d = load(`m-${k}.json`); if (!P.g.__d) { miss.push(k); continue; } P.g.__k = k; P.js('__all.push(HUBF.moduleData(__k, __d, __c))'); }
    } catch (e) { miss.push(k); log(`${k}: FAILED ${why(e)}`); }
  }
  P.js('globalThis.__h = HUBF.dedupe(__all)'); log(`found ${P.js('__h.S.length')} series and ${P.js('__h.P.length')} panels in ${MODS.length - miss.length} modules${miss.length ? ', missing ' + miss.join(', ') : ''} (${T()})`);
  P.run(path.join(__dirname, 'hub-build.js'));
  /* the forecasts and models each module already shows, read from the module's own page code */
  for (const k of MODS) try {
    if (k === 'econ' || k === 'fin') {
      const econ = k === 'econ', Q = page(econ ? ['hub-core.js', 'econ-data.js', 'econ-models.js'] : ['hub-core.js', 'fin-data.js', 'fin-models.js']); Q.run(path.join(__dirname, 'hub-build.js'));
      if (econ) Q.g.ATLAS_DATA = { world: P.g.__w, us: P.g.__u, status: {} }; else Q.g.ATLAS_FIN_DATA = { panel: P.g.__m, long: P.g.__l, status: {} };
      await Q.js(econ ? 'E.load()' : 'F.load()'); if (econ) Q.js('E.buildCatalog()'); P.g.__t = Q.js(econ ? 'HUBB.regEcon(E, M)' : 'HUBB.regFin(F, FM)');
    } else { P.g.__k = k; P.g.__d = load(`m-${k}.json`); if (!P.g.__d) continue; P.g.__t = P.js("ATL.withModule(__k, __d, __c, (DEF, D, h, ST) => [].concat(DEF.models(D, h, ST)).join('\\n'))"); }
    P.g.__k = k; P.js('HUBB.reg[__k] = __t');
  } catch (e) { log(`models of ${k}: ${why(e)}`); }
  const r = P.js('HUBB.build(__h, __c, __all)'); log(`statistics and forecasts done (${T()})`);
  r.main.miss = miss; for (const [f, o] of [['hub.json', r.main], ['hub-x.json', r.extra]].concat(MODS.map(m => [`hub-d-${m}.json`, r.files[m]]))) { fs.writeFileSync(path.join(DIR, f), JSON.stringify(o)); log(`${f} ${(fs.statSync(path.join(DIR, f)).size / 1024).toFixed(0)} KB`); }
  P.g.__r = JSON.parse(JSON.stringify(r.main)); P.run('mod-hub.js'); P.run('kit-say.js'); P.run(path.join(__dirname, 'hub-reels.js')); P.g.__tell = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'kit', 'tell.json'), 'utf8'));
  const reels = P.js('REELS_MAKE(HUB.make(__r, __c), HUBC, __h, __tell)'), put = (f, o, t = '') => { fs.writeFileSync(path.join(DIR, f), JSON.stringify(o)); log(`${f} ${t}${(fs.statSync(path.join(DIR, f)).size / 1024).toFixed(0)} KB`); }; P.g.__now = reels.now;
  put('hub-reels.json', { at: reels.at, f: reels.f }, `${reels.f.length} films, `); for (const m in reels.more) put(`hub-r-${m}.json`, { f: reels.more[m] }, `${reels.more[m].length} films, `);
  const small = P.js(`(() => { const D = HUB.make(__r, __c), T = {}; SUITE.MODS.forEach(m => { T[m.k] = D.all.filter(e => e.m === m.k).map(e => { const t = e.kind === 'c' ? e.q.up : e.q.pct, y = HUB.yearly(e); return [e.id.slice(m.k.length + 1), e.n, K.ok(t) ? Math.round(t * 100) : -1, HUB.V(e, HUB.mid(e), 1), K.ok(y) ? HUB.dV(e, y) : '', e.kind === 'c' ? HUB.whose(e) : 0, Math.floor(e.kind === 'c' ? e.y0 : e.x[0])].concat(__now[e.id] || []); }); }); return { at: D.at, n: D.n, m: T }; })()`);
  put('hub-s.json', small, `${Object.keys(reels.now).length} explained, `);
  for (const l of r.log) log('  ' + l); log(`done in ${T()}`); if (r.main.s.length < 300) process.exit(1);
})().catch(e => { log(why(e)); process.exit(1); });
