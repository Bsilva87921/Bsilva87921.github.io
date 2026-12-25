/* Runs the site's own page code in Node, for the data jobs: anything the code asks of the browser gets a silent stand-in. */
const fs = require('fs'), path = require('path'), vm = require('vm'), SRC = path.join(__dirname, '../../source/src');
const stub = () => new Proxy(function () { }, { get: (t, k) => k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? function* () { } : k === 'length' ? 0 : k === 'then' ? undefined : stub(), set: () => true, apply: () => stub(), construct: () => stub(), has: () => true });
const store = { getItem: () => null, setItem() { }, removeItem() { } };
const log = s => process.stdout.write(s + '\n');
const read = f => fs.readFileSync(path.isAbsolute(f) ? f : path.join(SRC, f), 'utf8');
/* one context per page, because every page names its own parts the same way */
function page(files) {
  const g = { console: { log() { }, warn: (...a) => log('   ' + a.join(' ').slice(0, 200)), error: (...a) => log('   ' + a.map(x => (x && x.message) || x).join(' ').slice(0, 200)) }, document: stub(), localStorage: store, sessionStorage: store, navigator: { userAgent: 'node', language: 'en-US' }, location: { hash: '', search: '', pathname: '/probable-atlas/', href: 'https://bsilva87921.github.io/probable-atlas/', origin: 'https://bsilva87921.github.io' }, matchMedia: () => ({ matches: false, addEventListener() { }, addListener() { } }), innerWidth: 1200, innerHeight: 900, devicePixelRatio: 1, addEventListener() { }, removeEventListener() { }, dispatchEvent() { }, requestAnimationFrame: () => 0, cancelAnimationFrame() { }, setTimeout: () => 0, clearTimeout() { }, setInterval: () => 0, clearInterval() { }, CustomEvent: function () { }, IntersectionObserver: function () { return stub(); }, ResizeObserver: function () { return stub(); }, MutationObserver: function () { return stub(); }, URL, URLSearchParams, Intl, performance: { now: () => 0 }, CSS: { escape: s => s }, getComputedStyle: () => stub(), fetch: () => Promise.reject(new Error('no network')) };
  g.window = g; g.self = g; vm.createContext(g); const run = f => vm.runInContext(read(f), g, { filename: f });
  ['kit-core.js', 'kit-stats.js', 'kit-charts.js', 'kit-suite.js', 'atlas-engine.js'].concat(files).forEach(run); return { g, run, js: c => vm.runInContext(c, g) };
}
const load = dir => f => { const p = path.join(dir, f); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, 'utf8')) : null; };
const why = e => (e.stack || String(e)).split('\n').slice(0, 3).join(' | ').slice(0, 400);
module.exports = { page, load, why, log, SRC };
