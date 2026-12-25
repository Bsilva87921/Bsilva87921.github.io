#!/usr/bin/env node
/* Builds insights.json: the headline finding, four readings and the insight cards of every module. The home screen, World Pulse
   and answers that cross modules read this one small file instead of loading twelve data sets.
   Usage: node insights.cjs <folder with countries.json, m-*.json and, if present, world.json, us.json and markets.json> [output file] */
const fs = require('fs'), path = require('path'), vm = require('vm');
const DIR = process.argv[2] || 'out', OUT = process.argv[3] || path.join(DIR, 'insights.json'), SRC = path.join(__dirname, '../../source/src');
/* the page's own code runs here without a page: anything it asks of the browser gets a silent stand-in */
const stub = () => new Proxy(function () { }, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? function* () { } : k === 'length' ? 0 : k === 'then' ? undefined : stub(), set: () => true, apply: () => stub(), construct: () => stub(), has: () => true });
const store = { getItem: () => null, setItem() { }, removeItem() { } };
const g = { console: { log() { }, warn: (...a) => log('   ' + a.join(' ').slice(0, 200)), error: (...a) => log('   ' + a.map(x => (x && x.message) || x).join(' ').slice(0, 200)) }, document: stub(), localStorage: store, sessionStorage: store, navigator: { userAgent: 'node', language: 'en-US' }, location: { hash: '', search: '', pathname: '/probable-atlas/', href: 'https://bsilva87921.github.io/probable-atlas/', origin: 'https://bsilva87921.github.io' }, matchMedia: () => ({ matches: false, addEventListener() { }, addListener() { } }), innerWidth: 1200, innerHeight: 900, devicePixelRatio: 1, addEventListener() { }, removeEventListener() { }, dispatchEvent() { }, requestAnimationFrame: () => 0, cancelAnimationFrame() { }, setTimeout: () => 0, clearTimeout() { }, setInterval: () => 0, clearInterval() { }, CustomEvent: function () { }, IntersectionObserver: function () { return stub(); }, ResizeObserver: function () { return stub(); }, MutationObserver: function () { return stub(); }, URL, URLSearchParams, Intl, performance: { now: () => 0 }, CSS: { escape: s => s }, getComputedStyle: () => stub(), fetch: () => Promise.reject(new Error('no network')) };
const log = s => process.stdout.write(s + '\n');
g.window = g; g.self = g; vm.createContext(g);
const run = f => vm.runInContext(fs.readFileSync(path.join(SRC, f), 'utf8'), g, { filename: f });
const load = f => { const p = path.join(DIR, f); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : null; };
['kit-core.js', 'kit-stats.js', 'kit-charts.js', 'kit-suite.js', 'atlas-engine.js'].forEach(run);
const out = { at: new Date().toISOString().slice(0, 16) + 'Z', mods: {} }, CT = load('countries.json');
for (const f of fs.readdirSync(SRC).filter(x => /^mod-\w+\.js$/.test(x))) {
  const k = f.slice(4, -3), d = load(`m-${k}.json`); if (!d) { log(`${k}: no data`); continue; }
  try { run(f); g.__d = d; g.__c = CT; g.__k = k; out.mods[k] = JSON.parse(vm.runInContext('JSON.stringify(ATL.brief(__k, __d, __c))', g)); log(`${k}: ${out.mods[k].reads.length} readings, ${out.mods[k].items.length} insights. ${out.mods[k].find.slice(0, 110)}`); } catch (e) { log(`${k}: FAILED ${e.stack.split('\n').slice(0, 3).join(' | ').slice(0, 400)}`); }
}
for (const [k, f] of [['econ', 'brief-econ.js'], ['fin', 'brief-fin.js']]) if (fs.existsSync(path.join(SRC, f))) { try { g.__load = load; run(f); const r = JSON.parse(vm.runInContext(`JSON.stringify(BRIEF_${k.toUpperCase()}(__load))`, g)); if (r) { out.mods[k] = r; log(`${k}: ${r.reads.length} readings, ${r.items.length} insights. ${r.find.slice(0, 110)}`); } } catch (e) { log(`${k}: FAILED ${e.stack.split('\n').slice(0, 3).join(' | ').slice(0, 400)}`); } }
fs.writeFileSync(OUT, JSON.stringify(out)); log(`insights.json ${(fs.statSync(OUT).size / 1024).toFixed(0)} KB, ${Object.keys(out.mods).length} modules`);
if (Object.keys(out.mods).length < 8) process.exit(1);
