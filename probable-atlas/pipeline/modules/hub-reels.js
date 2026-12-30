/* The scripts of the data films in Reels, one per measure: the line with its dates, the latest value in words, the high and the low, where
   today stands against the past, the tested forecast and, for country measures, the two ends of the ranking. The page draws the film from
   this (source/src/kit-metric.js), so a film is always as new as the data. Only measures that the narrator can explain get one: TELL is
   kit/tell.json, his words for each of them. f: the films of the feed. more: the others, by module, for the button on a measure's own page.
   now: today's figure in a plain sentence, for every one of them. Runs inside hub.cjs with the hub page's own number formats. */
globalThis.REELS_MAKE = (D, H, raw, TELL) => {
  const TX = {}; for (const m in TELL.m) TX[m] = TELL.m[m].map(e => new RegExp(e.r, 'i')); const told = e => (TX[e.m] || []).some(x => x.test(e.n)), which = e => (TX[e.m] || []).findIndex(x => x.test(e.n));
  const { ok } = K, r = (v, d = 5) => +(+v).toPrecision(d), VF = (e, v) => HUB.V(e, v).replace(/^([−$]?)0\.0+(?!\d)/, '$10').replace(/^(\$0\.\d\d)0$/, '$1');
  /* fewer points with the same shape: in each stretch keep the one that bends the line most, and always the high and the low */
  function thin(a, n) {
    if (a.length <= n) return a; const V = a.map(q => q[1]), sx = a[a.length - 1][0] - a[0][0] || 1, sy = Math.max(...V) - Math.min(...V) || 1, keep = new Set([0, a.length - 1, V.indexOf(Math.max(...V)), V.indexOf(Math.min(...V))]), w = (a.length - 2) / (n - 2); let p = 0;
    for (let i = 0; i < n - 2; i++) { const f = Math.floor(1 + i * w), t = Math.min(a.length - 1, Math.floor(1 + (i + 1) * w)), g = a.slice(t, Math.min(a.length, Math.floor(1 + (i + 2) * w)) || a.length), mx = g.length ? g.reduce((q, z) => q + z[0], 0) / g.length : a[a.length - 1][0], my = g.length ? g.reduce((q, z) => q + z[1], 0) / g.length : a[a.length - 1][1]; let b = f, bs = -1; for (let j = f; j < t; j++) { const s = Math.abs((a[p][0] - mx) / sx * (a[j][1] - a[p][1]) / sy - (a[p][0] - a[j][0]) / sx * (my - a[p][1]) / sy); if (s > bs) { bs = s; b = j; } } keep.add(b); p = b; }
    return [...keep].sort((x, y) => x - y).map(i => a[i]);
  }
  /* measures every module should show, whatever the day brings */
  const CORE = {
    econ: /^(US unemployment rate|US yield curve: 10-year minus 3-month|US 30-year mortgage rate|US home prices|US consumer sentiment|US federal debt|US real GDP growth|US job openings|Inflation, consumer prices|US Sahm rule indicator)/, fin: /^(S&P 500 index|Bitcoin|VIX \(|US stock valuation|10-year real yield|Gold futures|US dollar index|Nasdaq Composite|High-yield spread|US stocks since)/,
    comm: /^(Crude oil, Brent \(daily|Copper \(daily|Gold \(daily|Natural gas, US \(daily|Coffee, arabica \(daily|World Bank index: (?:food|energy)|Uranium|Lumber|Cocoa|US natural gas in storage|Renewables)/, wx: /^(Global temperature vs|Carbon dioxide at Mauna Loa$|Arctic sea ice|Global mean sea level|El Niño index \(O|Methane, global|World CO₂ emissions from fossil|CO₂ emissions per person)/,
    ag: /^(FAO Food Price Index|World wheat stocks|World corn production|US area in drought \(D1|World coffee stocks|FAO meat|FAO sugar|Cereal yield|World rice production)/, hunger: /^(Undernourished|Cannot afford|Children under 5 (?:stunted|wasted)|Global Hunger|Food supply|Famine deaths by decade: World|Moderate or severe)/,
    wealth: /^(US wealth share: (?:top 0|bottom)|Living on less than \$3 a day(?:$|: World)|US median household income|US Gini|US personal saving|US household debt|Gini index|US housing affordability|Income share of the richest 1%)/, tech: /^(Computing used|Price of a solar|Transistors|Electric share of new cars: World|Objects launched into space: World|Cost of reading|Notable AI|Internet users|New papers on|Solar power capacity: World)/,
    conflict: /^(Refugees under|People displaced inside|Deaths in wars involving|Nuclear warheads: World|Geopolitical risk index|Military spending, share|Civil conflicts$|UN peace)/, pol: /^(Countries: (?:liberal|electoral auto|autocratizing)|Distance between the parties' voting records, US House|US economic policy uncertainty$|Voter turnout$|Women in national|Liberal democracy index|US executive orders)/,
    health: /^(Life expectancy$|US drug overdose|Child mortality: World|US measles|Flu, COVID-19 and RSV|World vaccination, one-year-olds: measles|Adults with obesity|US deaths: (?:cancer|heart)|Health spending per|Maternal)/, pulse: /^(World Pulse(?:$|: (?:war|climate|food|markets|health|energy)))|^Global supply|^US freight/
  };
  const NOT = /suicide|homicide|firearm|cc_|\(monthly\)|growth of \$100| fund$/i;
  function film(e) {
    const s = e.kind === 's', S0 = s && raw.S.find(x => x.id === e.id), pts = s ? (S0 ? S0.pts : null) : (e.p || []).filter(q => ok(q[1])); if (!pts || pts.length < 12) return null;
    const v = HUB.mid(e), lab = x => H.lab(e.f, x), P = thin(pts, 80), vals = pts.map(q => q[1]), hi = pts[vals.indexOf(Math.max(...vals))], lo = pts[vals.indexOf(Math.min(...vals))], L = pts[pts.length - 1], rank = vals.filter(a => a < L[1]).length / (vals.length - 1); let fc = e.fc, y = HUB.yearly(e);
    const o = { i: e.id, m: e.m, n: e.n, v: HUB.V(e, v, 1), k: HUB.V(e, v), p: P.map(q => [r(q[0], 7), r(q[1])]), a: lab(L[0]), s0: lab(pts[0][0]), f0: HUB.V(e, pts[0][1]), hi: [r(hi[0], 7), HUB.V(e, hi[1]), lab(hi[0])], lo: [r(lo[0], 7), HUB.V(e, lo[1]), lab(lo[0])], q: Math.round(rank * 100), N: pts.length, f: e.f, z: D.src[e.s].n };
    /* a year ago (for countries ten years ago), and every reading in order of size at 41 places */
    const back = s ? 1 : 10, tol = { D: 0.02, W: 0.03, M: 0.05, Q: 0.13, A: 0.3 }[e.f] || 0.3, was = pts.reduce((b, q) => Math.abs(q[0] - L[0] + back) < Math.abs(b[0] - L[0] + back) ? q : b); if (Math.abs(was[0] - L[0] + back) <= tol) { o.yb = [r(was[1]), HUB.V(e, was[1]), lab(was[0])]; const d = e.d ? L[1] - was[1] : was[1] ? (L[1] / was[1] - 1) * 100 : NaN; if (ok(d)) y = d; } const so = vals.slice().sort((a, b) => a - b); o.Q = Array.from({ length: 41 }, (_, i) => r(so[Math.round(i / 40 * (so.length - 1))], 4));
    if (ok(y) && y) { o.y = HUB.dV(e, y) + (s ? ' in a year' : ' in ten years'); o.up = y > 0 ? 1 : 0; } if (!s) o.w = e.pw ? 'World' : 'Typical country';
    if (fc && ok(fc.f)) { const top = /^0–100$/.test(e.u) || (e.u === '%' && hi[1] <= 100 && hi[1] > 60) ? 100 : Infinity; fc = Object.assign({}, fc, { lo: lo[1] >= 0 ? Math.max(0, fc.lo) : fc.lo, hi: Math.min(top, fc.hi) }); }   // a share cannot fall below nothing or pass the whole
    if (fc && ok(fc.f)) { const whole = vals.every(Number.isInteger), d = /\d\s?[MBT]\b|×/.test(o.k) ? -1 : ((/\.(\d+)/.exec(o.k) || ['', ''])[1]).length, near = x => { const k = [1e6, 1e9, 1e12].find(k => x >= k * 0.95 && x < k) || x; return whole ? Math.round(k) : d > 0 && Math.abs(k) < 10 ? +k.toFixed(d) : k; }; fc = Object.assign({}, fc, { f: near(fc.f), lo: near(fc.lo), hi: near(fc.hi) }); }   // countries and cases come in whole numbers
    if (fc && ok(fc.f)) o.fc = [r(fc.x, 7), r(fc.f), r(fc.lo), r(fc.hi), VF(e, fc.f), VF(e, fc.lo), VF(e, fc.hi), H.lab(e.f === 'D' || e.f === 'W' ? 'M' : e.f, fc.x), fc.m === 'same' ? 0 : 1];
    if (!s && e.t && e.b) { const f = z => z.map(([i, q]) => [D.name(i), r(q), HUB.V(e, q)]); o.t = f(e.t.slice(0, 5)); o.b = f(e.b.slice(0, 5)); }
    return o;
  }
  const out = [], take = new Set(), more = {}, now = {}, say = o => { const e = TELL.m[o.m].find((_, i) => TX[o.m][i].test(o.n)), s = e && e.now ? SAY.put(e.now, SAY.values(o)) : ''; if (s && !/NaN|undefined/.test(s)) now[o.i] = s; };
  for (const m of SUITE.MODS) {
    const all = D.all.filter(e => e.m === m.k && !NOT.test(e.n) && !NOT.test(e.id) && told(e)), G2 = {}, old = e => { const now = new Date(D.at).getUTCFullYear(), x = e.kind === 's' ? e.x[2] : e.yr; return now - x > (e.f === 'A' ? 4 : 1.2); };
    const core = all.filter(e => CORE[m.k].test(e.n) && !old(e)), odd = e => { const t = e.kind === 'c' ? 0.5 : e.q.pct; return Math.abs((ok(t) ? t : 0.5) - 0.5) * 2 + (e.kind === 'c' ? 0.55 : 0); }, G = {};
    for (const e of core.slice(0, 11)) { const f = film(e); if (f) { out.push(f); take.add(e.id); G[e.g] = (G[e.g] || 0) + 1; G2[which(e)] = (G2[which(e)] || 0) + 1; } }
    let n = 0; for (const e of all.filter(e => !take.has(e.id) && !old(e)).sort((a, b) => odd(b) - odd(a))) { if (n >= 5) break; if ((G[e.g] || 0) >= 3 || G2[which(e)]) continue; const f = film(e); if (f) { out.push(f); G[e.g] = (G[e.g] || 0) + 1; G2[which(e)] = (G2[which(e)] || 0) + 1; n++; } }   // the same words are not said twice
    const got = new Set(out.map(f => f.i)); more[m.k] = D.all.filter(e => e.m === m.k && !NOT.test(e.n.replace(/\(monthly\)/, '')) && !NOT.test(e.id) && !got.has(e.id) && told(e)).map(film).filter(Boolean); more[m.k].forEach(say);
  }
  out.forEach(say); return { at: D.at, f: out, more, now };
};
