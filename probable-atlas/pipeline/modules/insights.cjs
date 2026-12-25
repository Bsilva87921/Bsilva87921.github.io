#!/usr/bin/env node
/* Builds insights.json: the headline finding, four readings and the insight cards of every module. The home screen, World Pulse
   and answers that cross modules read this one small file instead of loading twelve data sets.
   Usage: node insights.cjs <folder with countries.json, m-*.json and, if present, world.json, us.json and markets.json> [output file] */
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = process.argv[2] || 'out', OUT = process.argv[3] || path.join(DIR, 'insights.json'), SRC = path.join(__dirname, '../../source/src');
/* the page's own code runs here without a page: anything it asks of the browser gets a silent stand-in */
const stub = () => new Proxy(function () { }, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? function* () { } : k === 'length' ? 0 : k === 'then' ? undefined : stub(), set: () => true, apply: () => stub(), construct: () => stub(), has: () => true });
const store = { getItem: () => null, setItem() { }, removeItem() { } };
const log = s => process.stdout.write(s + '\n');
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8');
/* The country table behind the home globe, the country card and the daily five: [module, panel, decimals] */
const COLS = [['comm', 'water', 0], ['comm', 'e_lce', 0], ['wx', 'tanom', 2], ['wx', 'empc', 1], ['ag', 'cyield', 1], ['ag', 'foodimp', 0], ['hunger', 'pou', 1], ['hunger', 'stunt', 1], ['wealth', 'pov3', 1], ['wealth', 'gini', 1], ['tech', 'net', 0], ['tech', 'rd', 2], ['conflict', 'deaths', 0], ['conflict', 'mil', 1], ['pol', 'edi', 2], ['pol', 'wip', 0], ['health', 'le', 1], ['health', 'u5', 1], ['pulse', 'wgi', 2]];
const ECOLS = [['g', 'g', 1], ['inf', 'inf', 1], ['gdppc', 'gdppc', 0], ['unemp', 'unemp', 1], ['debt', 'debt', 0]];
const INDEX = { USA: '^GSPC', CAN: '^GSPTSE', BRA: '^BVSP', MEX: '^MXX', GBR: '^FTSE', DEU: '^GDAXI', FRA: '^FCHI', JPN: '^N225', HKG: '^HSI', CHN: '000001.SS', KOR: '^KS11', IND: '^NSEI', AUS: '^AXJO' };
/* one context per page, because every page names its own parts the same way */
function page(files) {
  const g = { console: { log() { }, warn: (...a) => log('   ' + a.join(' ').slice(0, 200)), error: (...a) => log('   ' + a.map(x => (x && x.message) || x).join(' ').slice(0, 200)) }, document: stub(), localStorage: store, sessionStorage: store, navigator: { userAgent: 'node', language: 'en-US' }, location: { hash: '', search: '', pathname: '/probable-atlas/', href: 'https://bsilva87921.github.io/probable-atlas/', origin: 'https://bsilva87921.github.io' }, matchMedia: () => ({ matches: false, addEventListener() { }, addListener() { } }), innerWidth: 1200, innerHeight: 900, devicePixelRatio: 1, addEventListener() { }, removeEventListener() { }, dispatchEvent() { }, requestAnimationFrame: () => 0, cancelAnimationFrame() { }, setTimeout: () => 0, clearTimeout() { }, setInterval: () => 0, clearInterval() { }, CustomEvent: function () { }, IntersectionObserver: function () { return stub(); }, ResizeObserver: function () { return stub(); }, MutationObserver: function () { return stub(); }, URL, URLSearchParams, Intl, performance: { now: () => 0 }, CSS: { escape: s => s }, getComputedStyle: () => stub(), fetch: () => Promise.reject(new Error('no network')) };
  g.window = g; g.self = g; vm.createContext(g); const run = f => vm.runInContext(read(f), g, { filename: f });
  ['kit-core.js', 'kit-stats.js', 'kit-charts.js', 'kit-suite.js', 'atlas-engine.js'].concat(files).forEach(run); return { g, run, js: c => vm.runInContext(c, g) };
}
const load = f => { const p = path.join(DIR, f); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : null; };
const why = e => (e.stack || String(e)).split('\n').slice(0, 3).join(' | ').slice(0, 400);
const out = { at: new Date().toISOString().slice(0, 16) + 'Z', mods: {} }, CT = load('countries.json');
const say = k => log(`${k}: ${out.mods[k].reads.length} readings, ${out.mods[k].items.length} insights. ${out.mods[k].find.slice(0, 110)}`);
(async () => {
  const P = page([]), PL = { c: [], r: {} }, put = (c, vals) => { const j = PL.c.push(c) - 1; for (const [i, v] of Object.entries(vals)) if (v != null && isFinite(v)) (PL.r[i] = PL.r[i] || [])[j] = v; };
  for (const f of fs.readdirSync(SRC).filter(x => /^mod-\w+\.js$/.test(x))) {
    const k = f.slice(4, -3), d = load(`m-${k}.json`); if (!d) { log(`${k}: no data`); continue; }
    try { P.run(f); P.g.__d = d; P.g.__c = CT; P.g.__k = k; out.mods[k] = JSON.parse(P.js('JSON.stringify(ATL.brief(__k, __d, __c))')); say(k); } catch (e) { log(`${k}: FAILED ${why(e)}`); continue; }
    for (const [m, id, dp] of COLS) if (m === k) { try { P.g.__id = id; const r = JSON.parse(P.js('(() => { const D = ATL.makeData(__d, __c), p = D.c(__id); if (!p) return "null"; const L = p.latest(), ys = Object.values(L).map(x => x.y).sort((a, b) => a - b); return JSON.stringify({ n: p.n, u: p.u, y0: ys[Math.floor(ys.length * 0.1)], y: p.y1, v: Object.fromEntries(Object.entries(L).map(([i, x]) => [i, x.v])) }); })()')); if (r) put({ k, id, n: r.n, u: r.u, y0: r.y0, y: r.y }, Object.fromEntries(Object.entries(r.v).map(([i, v]) => [i, +v.toFixed(dp)]))); else log(`   no panel ${k}.${id}`); } catch (e) { log(`   ${k}.${id}: ${why(e)}`); } }
  }
  /* Economics and Finance keep their own engines */
  for (const [k, files] of [['econ', ['econ-data.js', 'econ-models.js', 'views-live.js', 'econ-fx.js', 'brief-econ.js']], ['fin', ['fin-data.js', 'fin-models.js', 'fin-port.js', 'fin-live.js', 'fin-fx.js', 'brief-fin.js']]]) {
    try { const Q = page(files); Q.g.__load = load; const r = JSON.parse(JSON.stringify(await Q.js(`BRIEF_${k.toUpperCase()}(__load)`))); if (r) { out.mods[k] = r; say(k); } else { log(`${k}: no data`); continue; }
      if (k === 'econ') for (const [id, ind, dp] of ECOLS) { const c = JSON.parse(Q.js(`(() => { const i = E.indById('${ind}'); return JSON.stringify({ n: i.lab, u: i.unit, v: E.column('${ind}') }); })()`)); put({ k: 'econ', id, n: c.n, u: c.u }, Object.fromEntries(Object.entries(c.v).map(([i, v]) => [i, +v.toFixed(dp)]))); }
      else { Q.g.__ix = INDEX; const c = JSON.parse(Q.js('JSON.stringify(Object.fromEntries(Object.entries(__ix).filter(x => F.has(x[1])).map(([i, id]) => [i, F.ytd(id)])))')); put({ k: 'fin', id: 'stk', n: 'Main stock index this year', u: '%' }, Object.fromEntries(Object.entries(c).map(([i, v]) => [i, +v.toFixed(1)]))); } } catch (e) { log(`${k}: FAILED ${why(e)}`); }
  }
  /* keep countries with at least six readings; blanks become null */
  for (const i in PL.r) { if (!CT[i] || i === 'WLD' || PL.r[i].filter(x => x != null).length < 6) { delete PL.r[i]; continue; } PL.r[i] = PL.c.map((_, j) => PL.r[i][j] == null ? null : PL.r[i][j]); }
  out.places = PL; log(`places: ${PL.c.length} readings, ${Object.keys(PL.r).length} countries`);
  fs.writeFileSync(OUT, JSON.stringify(out)); log(`insights.json ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB, ${Object.keys(out.mods).length} modules`);
  if (Object.keys(out.mods).length < 8) process.exit(1);
})();
