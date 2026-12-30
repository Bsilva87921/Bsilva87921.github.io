/* Probable Atlas, the Data hub: every metric in the twelve modules with its chart, its statistics, its links and its tested forecast.
   hub.json is written by the data job (pipeline/modules/hub.cjs) with the same engine that runs here (hub-core.js) when a metric is
   opened, so the lists and the page of one metric always agree. Parts: this file holds the data, the overview, the catalogue and the
   charts; mod-hub-2.js the statistics and analytics tabs; mod-hub-3.js one metric, one country, the sources and the guide's answers. */
const HUB = (() => {
  const { esc, ok, num } = K, H = HUBC, h = ATL.h, { sg, plural } = h, NAME = k => SUITE.get(k).name;
  let D = null; const have = {}, busy = {}, bad = {};

  /* ================= numbers with their units ================= */
  const PER = { mt: 'a tonne', t: 'a tonne', kg: 'a kilo', lb: 'a pound', bbl: 'a barrel', barrel: 'a barrel', oz: 'an ounce', 'troy oz': 'an ounce', bu: 'a bushel', gal: 'a gallon', mmbtu: 'per million BTU', cwt: 'per 100 pounds', dmtu: 'per unit of ore grade', 'cubic meter': 'a cubic meter', '1,000 bd ft': 'per 1,000 board feet' };
  const SC = { thousand: 1e3, million: 1e6, millions: 1e6, billion: 1e9, billions: 1e9, trillion: 1e12 }, UC = {};
  function parse(u) {   // {a: before, z: after, k: multiply by, l: longer words after the number}
    let m; if (!u || u === 'index') return {}; if (/^%/.test(u) || u === 'pp') { const r = u.replace(/^% ?/, ''); return /^p/.test(r) && /point|pp/.test(u) ? { z: ' points' } : { z: '%', l: { GDP: ' of GDP', 'of GDP': ' of GDP', GNI: ' of national income', '15+': ' of people 15 and over', 'ages 15-24': ' of people 15 to 24', gross: '', 'of total': ' of the total' }[r] || (r ? ' ' + r : '') }; }
    if (/, % GDP$/.test(u)) return { z: '%', l: ' of GDP' }; if (/^°/.test(u)) return { z: ' ' + u }; if (u === '¥') return { a: '¥' };
    if ((m = u.match(/^¢\/(.+)$/))) return { z: '¢', l: ' ' + (PER[m[1]] || 'per ' + m[1]) }; if ((m = u.match(/^\$\/(.+)$/))) return { a: '$', l: ' ' + (PER[m[1]] || PER[m[1].toLowerCase()] || 'per ' + m[1]) };
    if ((m = u.match(/^(?:constant|current) (?:(\d{4}) )?US\$( billions)?(?: per (\w+))?$/))) return { a: '$', k: m[2] ? 1e9 : 1, l: (m[3] ? ' a ' + m[3] : '') + (m[1] ? ` (${m[1]} prices)` : '') };
    if ((m = u.match(/^\$ (thousand|million|billion|trillion)$/) || u.match(/^(thousand|million|billion|trillion) \$$/))) return { a: '$', k: SC[m[1]] }; if ((m = u.match(/^(million|billion) (\d{4}(?:–\d\d)?) \$$/))) return { a: '$', k: SC[m[1]], l: ` (${m[2]} prices)` };
    if ((m = u.match(/^(?:(\d{4}) )?(?:intl|PPP) \$( billions)?$/))) return { a: '$', k: m[2] ? 1e9 : 1, l: ' adjusted for local prices' }; if (u === '$') return { a: '$' }; if ((m = u.match(/^\$ (a day|a share)$/))) return { a: '$', l: ' ' + m[1] }; if ((m = u.match(/^(\d{4}(?:–\d\d)?) \$$/))) return { a: '$', l: ` (${m[1]} prices)` };
    if ((m = u.match(/^(\d{4}(?:–\d\d(?:\d\d)?)?) = 100$/))) return { l: ` (${m[1]} = 100)` }; if (/^(0–100|0–1|0\/1|0–3|−2\.5 to 2\.5|score|index points|std\. deviations|DW-NOMINATE)$/.test(u)) return { l: u === '0–100' ? ' of 100' : u === 'index points' ? '' : u === 'std. deviations' ? ' standard deviations' : '' };
    if ((m = u.match(/^(thousand|millions?)( a year)?$/))) return { k: SC[m[1]], l: m[2] || '' }; if ((m = u.match(/^million (barrels.*|t.*)$/))) return { k: 1e6, l: ' ' + m[1].replace(/^t\b/, 'tonnes').replace('tonnes CO₂e', 'tonnes of CO₂e') };
    const s = { TWh: ' TWh', kWh: ' kWh', gigawatts: ' GW', 't/ha': ' t/ha', 'kg/ha': ' kg/ha', ppm: ' ppm', ppb: ' ppb', mm: ' mm', millimeters: ' mm', 'm³': ' m³', kcal: ' kcal', days: ' days', nights: ' nights', years: ' years', 'months of imports': ' months', 'million km²': 'M km²', 'billion cubic feet': 'B ft³', seats: ' seats', countries: ' countries' }[u]; return { s, l: ' ' + ({ t: 'tonnes', ha: 'hectares', 't/ha': 'tonnes a hectare', 'kg/ha': 'kilos a hectare', mm: 'millimeters' }[u] || u) };
  }
  const U = u => UC[u] || (UC[u] = parse(u)), SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  function N(v, pct) {
    if (!ok(v)) return '–'; const a = Math.abs(v); if (a >= 1e15) { const e = Math.floor(Math.log10(a)); return `${num(v / 10 ** e, 1)} × 10${String(e).split('').map(c => SUP[+c]).join('')}`; }
    if (a >= 1e6) return K.big(v, a >= 1e8 && String(Math.round(a)).length % 3 === 0 ? 0 : 1); if (a >= 1000) return num(v, 0); if (a >= 100) return num(v, pct || Number.isInteger(v) ? 0 : 1); if (Number.isInteger(v) && !pct) return num(v, 0); return num(v, a >= 10 ? 1 : a >= 1 ? (pct ? 1 : 2) : a >= 0.1 || !a ? 2 : a >= 0.01 ? 3 : 4);
  }
  /* V: the value as people write it. long: 1 adds what it is measured in, 0 leaves even the short unit out (for the marks on an axis) */
  function V(e, v, long) { if (!ok(v)) return '–'; const u = U(e.u), x = v * (u.k || 1), ax = Math.abs(x), s = u.a && ax >= 1 && ax < 1000 && !Number.isInteger(ax) && (long !== 0 || ax >= 100) ? num(ax, long === 0 ? 0 : 2) : N(ax, u.z === '%'), neg = x < 0 && /[1-9]/.test(s); return (neg ? K.MINUS : '') + (u.a || '') + s + (u.z || '') + (long === 1 && u.l ? one(x, u.l) : long !== 0 && u.s ? one(x, u.s) : ''); }
  const one = (x, w) => Math.abs(x) === 1 ? w.replace(/^( [a-z]+)ies\b/, '$1y').replace(/^( (?!times)[a-z]+?)s\b/, '$1') : w;   // 1 object, 2 objects
  const A = (e, v) => V(e, v, 0);
  /* a change: percent for things that can only be positive, points for rates, shares and anything that crosses zero */
  function dV(e, c) { if (!ok(c)) return '–'; if (!e.d) return c >= 1000 ? '×' + (c < 1e6 ? num(c / 100 + 1, 0) : N(c / 100 + 1)) : sg(c, Math.abs(c) >= 100 ? 0 : 1); const u = U(e.u), s = V(e, Math.abs(c)); return (c > 0 && /[1-9]/.test(s) ? '+' : c < 0 && /[1-9]/.test(s) ? K.MINUS : '') + (u.z === '%' ? s.replace('%', ' points') : s); }
  const tone = c => !ok(c) || !c ? '' : c > 0 ? 'up' : 'down', step = e => ({ D: 'since last month', W: 'since last month', M: 'in a month', Q: 'in a quarter', A: 'in a year' })[e.f];
  const L = (e, x) => H.lab(e.f, x), LS = (e, x) => H.lab(e.f === 'D' || e.f === 'W' ? 'M' : e.f || 'A', x), pc = p => Math.round(p * 100) + '%', ordp = p => K.ord(Math.max(1, Math.min(99, Math.round(p * 100))));
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/₂/g, '2').replace(/[^a-z0-9$%]+/g, ' ').trim();

  /* ================= the data ================= */
  function make(raw, ct) {
    const named = (ks, a) => { const o = {}; ks.forEach((k, j) => { o[k] = a[j]; }); return o; };
    const S_ = raw.s.map((r, ix) => Object.assign(r, { kind: 's', ix, id: r.i, q: named(raw.keys, r.k) })), P_ = raw.c.map((r, ix) => Object.assign(r, { kind: 'c', ix, id: r.i, f: 'A', q: named(raw.pkeys, r.k) })), all = S_.concat(P_), by = new Map(all.map(e => [e.id, e]));
    raw.ali.forEach(([a, b]) => { if (!by.has(a) && by.has(b)) by.set(a, by.get(b)); }); const order = MODS().map(m => m.k); all.forEach(e => { e.key = norm([e.n, NAME(e.m), e.g, (e.al || []).map(NAME).join(' '), raw.src[e.s].n, e.id.split('.').slice(1).join(' ')].join(' ')); e.o = order.indexOf(e.m); });
    const src = {}; raw.src.forEach((s, i) => { src[i] = { n: s.n, u: s.u, asof: s.a, c: '' }; }); const real = i => ct[i] && i !== 'WLD', name = i => (ct[i] && ct[i][0]) || i;
    D = { raw, at: raw.at, n: raw.n, ser: S_, pan: P_, all, src, ct, real, name, e: id => by.get(id), isos: Object.keys(ct).filter(real), pop: i => ct[i] ? ct[i][5] : null, gdp: i => ct[i] ? ct[i][6] : null, region: i => ct[i] ? ct[i][1] : '', inc: i => ct[i] ? ct[i][2] : '', S: S_.map(e => e.id), C: P_.map(e => e.id), x: () => null, X: null,
      s: id => { const e = by.get(id); if (!e || e.kind !== 's') return null; const m = have[e.m]; return (m && m.s(e.id)) || brief(e); }, c: id => { const e = by.get(id); if (!e || e.kind !== 'c') return null; const m = have[e.m]; return (m && m.c(e.id)) || { id: e.id, n: e.n, u: e.u, src: e.s, y0: e.y0, y1: e.yr, d: {}, last: () => null, near: () => null, at: () => null, series: () => [], rank: () => [], pos: () => null, map: () => ({}), latest: () => ({}) }; } };
    return D;
  }
  const MODS = () => SUITE.MODS;
  /* a metric before its values have loaded: what the catalogue already knows, in the shape the engine expects */
  function brief(e) { if (e.b_) return e.b_; const n = e.p.length, x0 = e.x[1], x1 = e.x[5], pts = e.p.map((v, i) => [x0 + (x1 - x0) * i / Math.max(1, n - 1), v]), back = y => { const c = e.c[{ 1: 1, 5: 2, 10: 3 }[y]]; return ok(c) ? (e.d ? e.l - c : e.l / (1 + c / 100)) : null; }; return (e.b_ = { id: e.id, n: e.n, u: e.u, f: e.f, g: e.g, src: e.s, pts, last: e.l, lastX: e.x[2], asof: L(e, e.x[2]), lab: x => LS(e, x), max: e.q.hi, min: e.q.lo, maxX: e.x[4], minX: e.x[3], vals: e.p, pct: () => e.q.pct, pc: y => { const a = back(y); return ok(a) && a ? (e.l / a - 1) * 100 : null; }, df: y => { const a = back(y); return ok(a) ? e.l - a : null; }, tail: k => e.p.slice(-k), since: y => pts.filter(p => p[0] >= y), ago: back, at: () => null, back: () => null }); }
  /* the values of one module, fetched when something needs them */
  function load(m) {
    if (have[m]) return Promise.resolve(have[m]); if (busy[m]) return busy[m]; delete bad[m];
    return (busy[m] = ATL.json(`hub-d-${m}.json`).then(j => {
      const s = {}, c = {}, two = n => String(n).padStart(2, '0');
      for (const id in j.s) { const r = j.s[id], e = D.e(id); if (!e) continue; const o = { n: e.n, u: e.u, f: e.f, g: e.g, s: e.s, v: r.v }; if (r.x) { let T = null; Object.defineProperty(o, 't', { get() { if (!T) { let q = 0; T = r.x.map(d => new Date((q += d) * 864e5).toISOString().slice(0, 10)); } return T; } }); } else o.t0 = e.f === 'M' ? `${Math.floor(r.t / 12)}-${two((r.t % 12 + 12) % 12 + 1)}` : e.f === 'Q' ? `${Math.floor(r.t / 4)}Q${(r.t % 4 + 4) % 4 + 1}` : r.t; s[id] = o; }
      for (const id in j.c) { const r = j.c[id], e = D.e(id); if (e) c[id] = { n: e.n, u: e.u, s: e.s, y0: r.y0, d: r.d }; }
      have[m] = ATL.makeData({ s, c, x: {}, src: D.src, at: j.at }, D.ct); delete busy[m]; ATL.redraw('_data'); return have[m];
    }, err => { delete busy[m]; bad[m] = 1; ATL.redraw('_data'); throw err; }));
  }
  /* the full grid of links and every country's latest values */
  function grid() {
    if (D.X) return Promise.resolve(D.X); if (busy._x) return busy._x; delete bad._x; const dec = c => { if (c === 32) return null; if (c > 92) c--; return Math.round((c - 35) / 0.45 - 100); };
    return (busy._x = ATL.json('hub-x.json').then(x => { const ci = {}; x.iso.forEach((i, k) => { ci[i] = k; }); const at = T => (i, j) => { if (i === j) return 100; if (i > j) [i, j] = [j, i]; const c = T[i].charCodeAt(j - i - 1); return isNaN(c) ? null : dec(c); }; D.X = { iso: x.iso, V: x.V, ci, r: at(x.r), pr: at(x.M), v: (iso, ix) => { const k = ci[iso]; return k == null ? null : x.V[k][ix]; } }; delete busy._x; ATL.redraw('_data'); return D.X; }, err => { delete busy._x; bad._x = 1; ATL.redraw('_data'); throw err; }));
  }
  const SKEL = '<div class="hb-sk" role="status" aria-label="Loading"></div>', again = k => `<div class="empty">This part did not load. Check your connection, then <button type="button" class="lk" data-act="again:${k}">try again</button>.</div>`;
  const wait = (ms, f) => { const need = [].concat(ms).filter(m => !have[m]); if (!need.length) return f(); if (need.some(m => bad[m])) return again(need.join(',')); need.forEach(m => load(m).catch(() => 0)); return SKEL; };
  const waitX = f => { if (D.X) return f(D.X); if (bad._x) return again('_x'); grid().catch(() => 0); return SKEL; };

  /* ================= small pieces every tab uses ================= */
  const vals = e => e.kind === 'c' ? e.p.map(q => q[1]) : e.p, tag = e => `<span class="hb-tag" style="${SUITE.vars(e.m)}"><i></i>${esc(NAME(e.m))}, ${esc(K.low(e.g))}</span>`;
  const unitLong = e => { const u = U(e.u); return ((u.z === '%' ? 'percent' : u.a === '$' ? 'dollars' : u.z === '¢' ? 'cents' : '') + (u.l || '')).trim(); };
  /* a line with its forecast: the past ten years, the expected value and the range that held four in five past outcomes */
  function fan(e, o = {}) {
    const W = o.w || 320, Hh = o.h || 92, p = e.kind === 'c' ? e.p : e.p.map((v, i) => [e.x[1] + (e.x[5] - e.x[1]) * i / Math.max(1, e.p.length - 1), v]); if (p.length < 2) return ''; const f = o.plain ? null : e.fc, ys = p.map(q => q[1]).concat(f ? [f.lo, f.hi, f.f] : []).filter(ok), lo = Math.min(...ys), hi = Math.max(...ys), sp = hi - lo || 1, x0 = p[0][0], x1 = f ? f.x : p[p.length - 1][0], X = x => (4 + (x - x0) / (x1 - x0 || 1) * (W - 10)).toFixed(1), Y = v => (Hh - 6 - (v - lo) / sp * (Hh - 14)).toFixed(1), l = p[p.length - 1], up = (e.kind === 'c' ? 0 : e.c[1]) || 0;
    return `<svg class="hb-fan" viewBox="0 0 ${W} ${Hh}" preserveAspectRatio="none" role="img" aria-label="${esc(`${e.n}, ${e.kind === 'c' ? e.p[0][0] : LS(e, e.x[1])} to ${e.kind === 'c' ? l[0] : L(e, e.x[2])}${f ? ', with a forecast to ' + LS(e, f.x) : ''}`)}">${f ? `<path class="w" d="M${X(l[0])} ${Y(l[1])}L${X(f.x)} ${Y(f.hi)}V${Y(f.lo)}Z"/><path class="f" d="M${X(l[0])} ${Y(l[1])}L${X(f.x)} ${Y(f.f)}"/>` : ''}<path class="l" d="M${p.map(q => X(q[0]) + ' ' + Y(q[1])).join('L')}"/><path class="d" d="M${X(l[0])} ${Y(l[1])}h.01"/></svg>`;
  }
  const spark = (e, w = 110, hh = 30) => REELVIZ.spark(vals(e), { w, h: hh, sw: 1.8 });
  /* where today sits between the record low and the record high, by how much of the past was lower */
  const meter = p => ok(p) ? `<span class="hb-m" title="Higher than ${pc(p)} of its own past"><i style="left:${(p * 100).toFixed(0)}%"></i></span>` : '';
  const mid = e => e.kind === 'c' ? (e.lv ? e.lv[1] : e.q.med) : e.l, whose = e => e.kind === 'c' ? (e.pw ? 'world' : `middle of ${e.n1} countries`) : '', when = e => e.kind === 'c' ? `${e.lv ? e.lv[0] : e.yr}, ${whose(e)}` : L(e, e.x[2]);
  const yearly = e => e.kind === 'c' ? (e.lv ? e.lc : e.q.d10) : e.c[1];
  /* how a year's change ranks among all its yearly changes, in words */
  const yrs = p => !ok(p) ? '' : p >= 0.995 ? 'its biggest rise in any year' : p <= 0.005 ? 'its biggest fall in any year' : p > 0.5 ? `a bigger rise than in ${pc(p)} of its years` : `a weaker year than ${pc(1 - p)} of its years`;
  const times = z => { const a = Math.abs(z); return a >= 10 ? 'more than ten times its usual step' : `${num(a, 0)} times its usual step`; }, since = e => 'since at least ' + H.lab('A', e.x[0]);
  /* what the number means, in one sentence from the glossary; the lists are drawn again once it is here */
  let told = false; const tell = e => { const r = window.LEARN && LEARN.metric(e.m, e.n), m = r && /^.*?[.?!](?=\s|$)/.exec(r.s); if (!r && !told && window.LEARN) { told = true; LEARN.load().then(() => ATL.redraw('_words')).catch(() => { told = false; }); } return m ? m[0] : r ? r.s : ''; };
  function row(e, plain) {
    const y = yearly(e), c = e.kind === 'c', w = tell(e); return `<button type="button" class="hb-row" data-act="m:${esc(e.id)}"><span class="n"><b>${esc(e.n)}</b>${w ? `<small class="w">${esc(w)}</small>` : ''}${plain ? `<small>${c ? `${e.n1} countries, ` : ''}${esc(D.src[e.s].n)}</small>` : tag(e)}</span><span class="s">${spark(e)}</span><span class="v"><b>${esc(V(e, mid(e)))}</b><small>${esc(c ? `${e.lv ? e.lv[0] : e.yr}, ${e.pw ? 'world' : 'middle country'}` : L(e, e.x[2]))}</small></span><span class="c"><b class="${tone(y)}">${esc(dV(e, y))}</b><small>${c ? 'in ten years' : 'in a year'}</small></span><span class="p${c ? ' r' : ''}">${c ? `<small>${esc(V(e, e.b[0][1]))} to ${esc(V(e, e.t[0][1]))}</small>` : `${meter(e.q.pct)}${ok(e.q.pct) && HUB.word ? `<small class="w">${HUB.word(e.q.pct).replace(/^./, x => x.toUpperCase())} for this number</small>` : ''}`}</span></button>`;
  }
  /* short lists on the overview and the analytics tab */
  const item = (e, val, sub, o = {}) => `<button type="button" class="hb-it" data-act="${o.act || 'm:' + esc(e.id)}"><span class="t"><b>${esc(e.n)}</b><small>${sub}</small></span>${o.no ? '' : `<span class="k">${spark(e, 70, 26)}</span>`}<span class="x ${o.tone || ''}">${esc(val)}</span></button>`;
  const list = (a, none = 'Nothing stands out today.') => a.length ? `<div class="hb-list">${a.join('')}</div>` : `<div class="empty">${none}</div>`;
  const modOpts = (all = 'All subjects') => [['', all]].concat(MODS().map(m => [m.k, m.name]));
  const topics = m => { const o = new Map(); D.all.forEach(e => { if (!m || e.m === m) o.set(e.g, (o.get(e.g) || 0) + 1); }); return [...o].sort((a, b) => a[0].localeCompare(b[0])); };

  /* ================= what stands out ================= */
  const nowX = () => { const d = new Date(D.at); return d.getUTCFullYear() + d.getUTCMonth() / 12 + d.getUTCDate() / 365; };
  const fresh = e => !e.late, inM = (e, m) => !m || e.m === m || (e.al || []).includes(m), pickM = m => D.ser.filter(e => fresh(e) && inM(e, m));
  /* one entry per family of near copies (Brent in dollars and in an index say the same thing) */
  const once = (a, k = 8) => { const seen = new Set(), o = []; for (const e of a) { const key = norm(e.n).replace(/\b(monthly|daily|weekly|yearly|average|futures|spot|fund|index|world bank|imf|us|the)\b/g, '').replace(/\s+/g, ' ').trim().split(' ').slice(0, 2).join(' '); if (seen.has(key)) continue; seen.add(key); o.push(e); if (o.length >= k) break; } return o; };
  const long10 = e => e.N >= 40 && e.q.hi > e.q.lo && e.x[2] - e.x[0] >= 10, F = {
    odd: m => pickM(m).filter(e => e.od && nowX() - e.od[0] < (e.f === 'A' ? 2.6 : 0.6)).sort((a, b) => Math.abs(b.od[1]) - Math.abs(a.od[1])),
    high: m => pickM(m).filter(e => long10(e) && e.x[4] === e.x[5]).sort((a, b) => Math.abs(b.q.ys || 0) - Math.abs(a.q.ys || 0)), low: m => pickM(m).filter(e => long10(e) && e.x[3] === e.x[5] && e.q.lo !== 0).sort((a, b) => Math.abs(b.q.ys || 0) - Math.abs(a.q.ys || 0)),
    year: m => pickM(m).filter(e => ok(e.q.ys) && e.N >= 24).sort((a, b) => Math.abs(b.q.ys) - Math.abs(a.q.ys)), sure: m => D.all.filter(e => (e.kind === 'c' || fresh(e)) && inM(e, m) && e.fc && e.fc.m !== 'same' && e.fc.n >= 16).sort((a, b) => b.fc.sk - a.fc.sk)
  };
  const oddText = e => `${dV(e, e.od[2])} in ${LS(e, e.od[0])}, ${times(e.od[1])}`;

  /* ================= Overview ================= */
  const WM = [['pct', 'Against its own past'], ['yp', 'This year\'s change'], ['up', 'Where it is heading']], WT = { pct: ['Record low', 'Record high', 'Each square is one metric. Its color shows where the latest reading sits in its own history. For country metrics it shows how many countries went up in ten years.'], yp: ['Biggest falls', 'Biggest rises', 'Each square is one metric, colored by how this year\'s change ranks among all its yearly changes.'], up: ['Likely lower', 'Likely higher', 'Each square is one metric, colored by the chance that its next forecast lands above today\'s value, from its own past misses.'] };
  const tint = (e, m) => m === 'pct' ? (e.kind === 'c' ? e.q.up : e.q.pct) : m === 'yp' ? (e.kind === 'c' ? e.q.up : e.q.yp) : e.fc ? e.fc.up : null;
  function wall(ST) {
    const m = ST.wm, T = WT[m]; return `<div class="hb-wall" data-wall>${MODS().map(q => { const a = D.all.filter(e => e.m === q.k); return `<div class="b" style="${SUITE.vars(q.k)}"><button type="button" class="w-h" data-act="mod:${q.k}">${SUITE.icon(q.k)}<b>${esc(q.name)}</b><small>${a.length}</small></button><div class="w-c">${a.map(e => { const t = tint(e, m); return `<i data-w="${esc(e.id)}"${ok(t) ? ` style="background:${C.div(K.clamp((t - 0.5) * 2, -1, 1))}"` : ''}></i>`; }).join('')}</div></div>`; }).join('')}</div>
      <div class="hb-leg"><span>${T[0]}</span><i style="background:linear-gradient(90deg,${[-1, -0.5, 0, 0.5, 1].map(t => C.div(t)).join(',')})"></i><span>${T[1]}</span></div><div class="hb-peek" id="hbPeek" aria-live="polite"><span class="muted">Slide over the squares to read them. Tap one to open it.</span></div>`;
  }
  function peek(e) { const el = document.getElementById('hbPeek'); if (!el || el.dataset.id === e.id) return; el.dataset.id = e.id; const y = yearly(e); el.innerHTML = `<span class="t"><b>${esc(e.n)}</b>${tag(e)}</span><span class="k">${spark(e, 90, 28)}</span><span class="v"><b>${esc(V(e, mid(e)))}</b><small class="${tone(y)}">${esc(dV(e, y))} ${e.kind === 'c' ? 'in ten years' : 'in a year'}</small></span><button type="button" class="btn sm" data-act="m:${esc(e.id)}">Open</button>`; }
  const count = m => { const a = D.all.filter(e => e.m === m); return { n: a.length, f: a.filter(e => e.fc).length, m: D.raw.mdl.filter(x => x.m === m).length }; };
  const modTile = m => { const c = count(m.k); return `<button type="button" class="ag-mt hb-mt" data-act="mod:${m.k}" style="${SUITE.vars(m.k)}">${SUITE.pic(m.k, { sizes: '(max-width:760px) 45vw, 260px', pos: `${m.f[0][0]}% ${m.f[0][1]}%` })}<span class="ag-mt-t"><b>${esc(m.name)}</b><small>${c.n} metrics, ${c.f} forecasts${c.m ? `, ${plural(c.m, 'model')}` : ''}</small></span></button>`; };
  const search = q => { const w = norm(q).split(' ').filter(Boolean); if (!w.length) return []; return D.all.map(e => { if (!w.every(x => e.key.includes(x))) return null; const n = norm(e.n); return [e, (n === w.join(' ') ? 6 : 0) + (n.startsWith(w.join(' ')) ? 3 : 0) + (w.every(x => n.includes(x)) ? 2 : 0) + (e.kind === 's' ? 0.5 : 0) - n.length / 200]; }).filter(Boolean).sort((a, b) => b[1] - a[1]).map(x => x[0]); };
  function finder(ST) { const q = ST.oq, a = search(q); if (!q) return `<div class="presets">${['Gold', 'US unemployment', 'Life expectancy', 'S&P 500', 'Sea ice', 'Wheat', 'Hunger', 'Bitcoin'].map(t => `<button type="button" class="chip" data-act="oq:${esc(t)}">${esc(t)}</button>`).join('')}</div>`; return a.length ? `<div class="hb-list">${a.slice(0, 7).map(e => item(e, V(e, mid(e)), `${esc(NAME(e.m))}, ${esc(K.low(e.g))}`)).join('')}</div>${a.length > 7 ? `<p class="cnote"><button type="button" class="lk" data-act="all:${esc(q)}">See all ${a.length} matches</button></p>` : ''}` : `<div class="empty">No metric matches “${esc(q)}”. Try a shorter word, or ask ${esc(GUIDE.name)}.</div>`; }
  const topicIndex = () => { const wide = typeof innerWidth === 'number' && innerWidth > 760; return `<div class="hb-tps">${MODS().map(q => { const t = topics(q.k); return `<details${wide ? ' open' : ''} style="${SUITE.vars(q.k)}"><summary>${SUITE.icon(q.k)}<b>${esc(q.name)}</b><small>${plural(t.length, 'topic')}</small></summary><div>${t.map(([g, n]) => `<button type="button" data-act="topic:${q.k}|${esc(g)}"><span>${esc(g)}</span><small>${n}</small></button>`).join('')}</div></details>`; }).join('')}</div>`; };
  const nTopics = () => MODS().reduce((s, q) => s + topics(q.k).length, 0);
  function over(D_, h_, ST) {
    const n = D.n, hi = F.high(), lo = F.low(), odd = once(F.odd(), 6), yr = once(F.year(), 6), sure = once(F.sure(), 6), lk = D.raw.top.filter(t => t[3]).slice(0, 5);
    return [`<section class="hb-open"><div class="hb-find">${SUITE.ui('search')}<input type="search" class="search" data-inp="oq" value="${esc(ST.oq)}" placeholder="Find any metric" aria-label="Find any metric" autocomplete="off" enterkeyhint="search"></div>${h.region('find', 'oq')}</section>`,
      h.card('Every metric at once', '', `${h.region('wallnote', 'wm')}${h.region('wall', 'wm')}`, { ctl: h.seg('wm', WM.map(([k, l]) => [k, l]), 'Color the squares by'), cls: 'hb-wc' }),
    h.sec('By subject', 'Open one to see its metrics.'), `<div class="ag-mts hb-mts">${MODS().map(modTile).join('')}</div>`,
    h.sec('By topic', `${nTopics()} topics, with how many metrics each one holds.`), `<section class="card hb-tpc">${topicIndex()}</section>`,
    h.sec('What stands out today', `Read across all ${n.s} metrics at once.`), h.bento([
      h.card('Far outside the usual', 'The latest jumps, compared with each metric\'s own normal step.', list(odd.map(e => item(e, dV(e, e.od[2]), `${esc(NAME(e.m))}, ${esc(LS(e, e.od[0]))}, ${times(e.od[1])}`, { tone: tone(e.od[2]) }))), { w: 'b6', cls: 'hb-nw', ctl: h.btn('All', 'tab:analytics') }),
      h.card('At a record', `${hi.length} metrics stand at the highest reading on file and ${lo.length} at the lowest, among those with ten years or more.`, list(once(hi, 4).map(e => item(e, V(e, e.l), `${esc(NAME(e.m))}, highest ${since(e)}`, { tone: 'up' })).concat(once(lo, 2).map(e => item(e, V(e, e.l), `${esc(NAME(e.m))}, lowest ${since(e)}`, { tone: 'down' })))), { w: 'b6', cls: 'hb-nw', ctl: h.btn('All', 'tab:analytics') }),
      h.card('Biggest moves of the year', 'Ranked by how unusual the year was for that metric, so a calm one can lead.', list(yr.map(e => item(e, dV(e, e.c[1]), `${esc(NAME(e.m))}, ${yrs(e.q.yp)}`, { tone: tone(e.c[1]) }))), { w: 'b6', cls: 'hb-nw', ctl: h.btn('All', 'tab:analytics') }),
      h.card('Forecasts with the best record', 'How much closer the method came than assuming no change, on tests it had not seen.', list(sure.map(e => item(e, pc(e.fc.sk), `${esc(V(e, mid(e)))} in ${esc(e.kind === 'c' ? e.lv[0] : L(e, e.x[2]))}, ${esc(V(e, e.fc.f))} expected in ${esc(LS(e, e.fc.x))}`))), { w: 'b6', cls: 'hb-nw', ctl: h.btn('All', 'tab:pred') }),
      h.card('One tends to move first', 'Pairs from different subjects where one has led the other.', `<div class="hb-list">${lk.map(pairItem).join('')}</div>`, { w: 'b7', ctl: h.btn('All', 'tab:adv') }),
      h.pic('How the hub works', `Twice a day a job reads ${K.big(n.pts + n.cells, 1)} values, works out ${num(n.s * D.raw.keys.length, 0)} statistics, tests ${num(n.fc * 8, 0)} forecasts and compares ${num(n.pairs, 0)} pairs. The same code runs on this page.`, { k: 'hub', w: 'b5', btn: ['See the methods', 'tab:data'] })])].join('');
  }
  /* a pair of metrics: which moves first, how closely, and over how long */
  const lagText = (a, b, m) => !m ? `${a} and ${b} move together` : m > 0 ? `${a} moves first, by about ${plural(m, 'month')}` : `${b} moves first, by about ${plural(-m, 'month')}`;
  const pairItem = ([i, j, r, l, , y]) => { let a = D.ser[i], b = D.ser[j]; if (l < 0) { [a, b] = [b, a]; l = -l; } return `<button type="button" class="hb-it two" data-act="pair:${esc(a.id)}|${esc(b.id)}"><span class="t"><b>${esc(a.n)}</b><small>${l ? `leads ${esc(b.n)} by about ${l >= 12 && l % 12 === 0 ? plural(l / 12, 'year') : plural(l, 'month')}` : `moves with ${esc(b.n)}`}. ${y} years</small></span><span class="x ${r < 0 ? 'down' : 'up'}">${r < 0 ? 'opposite' : 'same way'}<small>${num(r, 2)}</small></span></button>`; };

  /* ================= Metrics: the whole catalogue ================= */
  const SORT = [['', 'By topic'], ['n', 'Name'], ['odd', 'Biggest move for its size'], ['up', 'Biggest rise in a year'], ['dn', 'Biggest fall in a year'], ['hi', 'Nearest its record high'], ['lo', 'Nearest its record low'], ['fc', 'Best tested forecast'], ['new', 'Newest reading'], ['len', 'Longest history']];
  const KEY = { odd: e => -Math.abs(e.q.ys || 0), up: e => -(e.q.ys == null ? -99 : e.q.ys), dn: e => e.q.ys == null ? 99 : e.q.ys, hi: e => -(e.q.pct == null ? -1 : e.q.pct), lo: e => e.q.pct == null ? 9 : e.q.pct, fc: e => e.fc ? -e.fc.sk : 9, new: e => e.kind === 'c' ? -e.yr : -e.x[2], len: e => e.kind === 'c' ? e.y0 : e.x[0] };
  function chosen(ST) { const w = norm(ST.q).split(' ').filter(Boolean), a = D.all.filter(e => inM(e, ST.fm) && (!ST.fg || e.g === ST.fg) && (!ST.ft || e.kind === ST.ft) && w.every(x => e.key.includes(x))); const k = KEY[ST.fs]; return ST.fs === 'n' ? a.sort((x, y) => x.n.localeCompare(y.n)) : k ? a.sort((x, y) => k(x) - k(y)) : a.sort((x, y) => x.o - y.o || x.g.localeCompare(y.g) || (x.kind < y.kind ? 1 : x.kind > y.kind ? -1 : 0)); }
  const bar = (ST, sort = true) => `<div class="hb-bar"><div class="hb-find">${SUITE.ui('search')}<input type="search" class="search" data-inp="q" value="${esc(ST.q)}" placeholder="Filter by name, topic or source" aria-label="Filter metrics" autocomplete="off"></div><div class="hb-sel">${h.sel('fm', modOpts(), 'Subject')}${h.region('tsel', 'fm')}${sort ? h.sel('fs', SORT, 'Sort by') : ''}</div>${h.seg('ft', [['', 'All'], ['s', 'Over time'], ['c', 'By country']], 'Kind of metric')}</div>`;
  const tsel = ST => { const t = topics(ST.fm); if (ST.fg && !t.some(x => x[0] === ST.fg)) ST.fg = ''; return h.sel('fg', [['', 'All topics']].concat(t.map(([g, n]) => [g, `${g} (${n})`])), 'Topic'); };
  const reset = (ST, step) => { const k = [ST.q, ST.fm, ST.fg, ST.ft, ST.fs].join('|'); if (ST.ck !== k) { ST.ck = k; ST.nn = step; } };
  /* what a module, a topic or a search adds up to */
  function digest(ST, a) {
    if (!(ST.fm || ST.fg || ST.q) || a.length < 3) return ''; const s = a.filter(e => e.kind === 's' && fresh(e)), c = a.filter(e => e.kind === 'c' && ok(e.q.up)), y = s.filter(e => ok(e.c[1])), up = y.filter(e => e.c[1] > 0).length, cu = c.filter(e => e.q.up > 0.5).length, rec = s.filter(e => long10(e) && (e.x[4] === e.x[5] || (e.x[3] === e.x[5] && e.q.lo !== 0))), fc = a.filter(e => e.fc), bt = fc.filter(e => e.fc.m !== 'same' && e.fc.sk > 0), top = y.filter(e => ok(e.q.ys) && e.N >= 24).sort((p, q) => Math.abs(q.q.ys) - Math.abs(p.q.ys))[0], best = bt.filter(e => e.fc.n >= 12).sort((p, q) => q.fc.sk - p.fc.sk)[0], T = [];
    if (y.length) T.push(h.tile({ lab: 'Rose in the past year', val: `${up} of ${y.length}`, sub: 'metrics over time' })); if (c.length) T.push(h.tile({ lab: 'Rose in most countries', val: `${cu} of ${c.length}`, sub: 'country metrics, over ten years' }));
    if (y.length > 2) T.push(h.tile({ lab: 'At a record', val: String(rec.length), sub: rec.length ? esc(rec[0].n) : 'none of those with ten years or more' })); if (top) T.push(h.tile({ lab: 'Most unusual year', val: esc(dV(top, top.c[1])), sub: esc(top.n), act: 'm:' + top.id }));
    if (fc.length) T.push(h.tile({ lab: 'Forecasts that beat no change', val: `${bt.length} of ${fc.length}`, sub: best ? `best: ${esc(best.n)}` : 'on newer tests' })); return T.length > 1 ? `<div class="tiles hb-dg">${T.join('')}</div>` : '';
  }
  function cat(ST) {
    reset(ST, 40); const a = chosen(ST), s = a.slice(0, ST.nn); if (!a.length) return `<div class="empty">No metric matches. <button type="button" class="lk" data-act="clear">Clear the filters</button></div>`; let g = null;
    return digest(ST, a) + `<div class="hb-cnt"><span><b>${num(a.length, 0)}</b> ${a.length === 1 ? 'metric' : 'metrics'}</span>${h.btn('Download this list', 'csv:list')}</div><div class="hb-rows"><div class="hb-rh"><span>Metric</span><span></span><span>Latest</span><span>Change</span><span>Low to high</span></div>${s.map(e => { const t = !ST.fs && e.m + e.g !== g ? `<h3 class="hb-g">${SUITE.icon(e.m)}${esc(NAME(e.m))}, ${esc(K.low(e.g))}</h3>` : ''; g = e.m + e.g; return t + row(e, !ST.fs); }).join('')}</div>${a.length > ST.nn ? `<div class="hb-more">${h.btn(`Show ${Math.min(60, a.length - ST.nn)} more`, 'more:60')}</div>` : ''}`;
  }
  const metrics = (D_, h_, ST) => ST.m && D.e(ST.m) ? HUB.one(D.e(ST.m), ST) : [h.sec('Every metric', 'Pick a subject or a topic, or type a word. Open a metric for its full history, statistics, links and forecast.'), bar(ST), h.region('cat', 'q fm fg ft fs nn _words')];

  /* ================= Charts: the same catalogue, drawn ================= */
  const chartCard = e => { const y = yearly(e), f = e.fc; return `<button type="button" class="card hb-ch" data-act="m:${esc(e.id)}" style="${SUITE.vars(e.m)}"><span class="t"><b>${esc(e.n)}</b>${tag(e)}</span><span class="v"><b>${esc(V(e, mid(e)))}</b><small class="${tone(y)}">${esc(dV(e, y))} ${e.kind === 'c' ? 'in ten years' : 'in a year'}</small></span>${fan(e)}<span class="f"><span>${e.kind === 'c' ? e.p[0][0] : esc(LS(e, e.x[1]))}</span><span>${f ? `${esc(V(e, f.f))} in ${esc(LS(e, f.x))}` : esc(when(e))}</span></span></button>`; };
  function wallOf(ST) { reset(ST, 24); const a = chosen(ST), s = a.slice(0, ST.nn); if (!a.length) return `<div class="empty">No metric matches. <button type="button" class="lk" data-act="clear">Clear the filters</button></div>`; return digest(ST, a) + `<div class="hb-cnt"><span><b>${num(a.length, 0)}</b> ${a.length === 1 ? 'chart' : 'charts'}</span><span class="hb-key"><i class="l"></i>Past ten years <i class="f"></i>Forecast <i class="w"></i>Range that held 4 in 5 times</span></div><div class="hb-chs">${s.map(chartCard).join('')}</div>${a.length > ST.nn ? `<div class="hb-more">${h.btn(`Show ${Math.min(24, a.length - ST.nn)} more`, 'more:24')}</div>` : ''}`; }
  const charts = (D_, h_, ST) => [h.sec('Every chart', 'Each one shows the past ten years and, where there is enough history to test one, the forecast. Country metrics show the world or the middle country.'), bar(ST), h.region('charts', 'q fm fg ft fs nn')];

  return { make, load, grid, wait, waitX, have, U, V, A, dV, N, whose, yrs, times, since, L, LS, pc, ordp, tone, step, norm, vals, tag, unitLong, fan, spark, meter, mid, when, yearly, row, item, list, modOpts, topics, nowX, fresh, inM, pickM, once, F, oddText, wall, peek, search, finder, over, pairItem, lagText, chosen, cat, metrics, wallOf, charts, tsel, count, nTopics, NAME, MODS, WT, SKEL, get D() { return D; } };
})();
