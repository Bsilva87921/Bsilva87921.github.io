/* Probable Atlas, the data hub's engine: the statistics, the tests and the forecasts. One shape for every number in the suite: a
   "series" is one measure over time, a "panel" is one measure for many countries. It never touches the page, so the data job
   (pipeline/modules/hub.cjs) runs it over everything, and the page runs it again on the one measure a reader opens. */
const HUBC = (() => {
  const { ok } = K, { mean, sd, quantile } = S, sum = a => { let s = 0; for (const v of a) s += v; return s; };
  const OW = { WLD: 'World', OWID_AFR: 'Africa', OWID_ASI: 'Asia', OWID_EUR: 'Europe', OWID_NAM: 'North America', OWID_SAM: 'South America', OWID_OCE: 'Oceania', OWID_EU27: 'European Union', OWID_HIC: 'High-income countries', OWID_LIC: 'Low-income countries', OWID_UMC: 'Upper-middle-income countries', OWID_LMC: 'Lower-middle-income countries', OWID_KOS: 'Kosovo', OWID_USS: 'Soviet Union' };
  const day = iso => { const y = +iso.slice(0, 4), a = Date.UTC(y, 0, 1), b = Date.UTC(y + 1, 0, 1); return y + (Date.UTC(y, +iso.slice(5, 7) - 1, +iso.slice(8, 10) || 1) - a) / (b - a); };
  const date = x => { const y = Math.floor(x + 1e-9), a = Date.UTC(y, 0, 1), b = Date.UTC(y + 1, 0, 1); return new Date(a + Math.round((x - y) * (b - a) / 864e5) * 864e5); };
  const lab = (f, x) => f === 'A' ? String(Math.floor(x + 1e-6)) : f === 'Q' ? K.qLab(Math.round(x * 4)) : f === 'M' ? K.mLab(Math.round(x * 12)) : K.isoLab(date(x).toISOString().slice(0, 10));

  /* ================= statistics for one series ================= */
  const PY = { D: 12, W: 12, M: 12, Q: 4, A: 1 }, HZ = { 12: 12, 4: 4, 1: 3 };
  /* steady steps: days and weeks become monthly averages; gaps of up to two steps are filled in a straight line */
  function steady(s) {
    const py = PY[s.f]; let p;
    if (s.f === 'D' || s.f === 'W') { const M = new Map(); s.pts.forEach(([x, v]) => { const k = Math.floor(x * 12 + 1e-6), o = M.get(k) || [0, 0]; o[0] += v; o[1]++; M.set(k, o); }); p = [...M].map(([k, o]) => [k, o[0] / o[1]]); } else p = s.pts.map(([x, v]) => [Math.round(x * py), v]);
    p.sort((a, b) => a[0] - b[0]); const gap = py === 1 ? Math.max(1, Math.round(S.median(p.slice(1).map((q, i) => q[0] - p[i][0])) || 1)) : 1; if (gap > 1) return { py: 1 / gap, k0: p[0][0], step: gap, v: p.map(q => q[1]), x: p.map(q => q[0]) };
    let i = p.length - 1; while (i > 0 && p[i][0] - p[i - 1][0] <= 3) i--; const q = p.slice(i), v = [], x = []; q.forEach(([k, a], j) => { if (j) for (let g = q[j - 1][0] + 1; g < k; g++) { v.push(q[j - 1][1] + (a - q[j - 1][1]) * (g - q[j - 1][0]) / (k - q[j - 1][0])); x.push(g / py); } v.push(a); x.push(k / py); });
    return { py, k0: q[0][0], step: 1, v, x };
  }
  const RATE = /%|°|^pp$|0–|0 to|0\/1|score|std|2\.5|NOMINATE|(?<!a )share|^years$/i;
  const modeOf = (v, u) => v.some(a => a <= 0) || RATE.test(u) ? 'df' : 'pc';   // measure change in percent, or in points for rates, shares and anything that can be zero or negative
  const chg = (a, b, md) => !ok(a) || !ok(b) ? null : md === 'pc' ? (b ? (a / b - 1) * 100 : null) : a - b;
  function acf(v, k) { const n = v.length, m = mean(v); let a = 0, b = 0; for (let i = 0; i < n; i++) { b += (v[i] - m) ** 2; if (i >= k) a += (v[i] - m) * (v[i - k] - m); } return b ? a / b : 0; }
  /* slope per year with an error that allows for neighbouring readings being alike (Newey and West) */
  function slope(y, py, L) {
    const n = y.length; if (n < 6) return null; const mx = (n - 1) / 2, my = mean(y); let sxx = 0, sxy = 0; for (let i = 0; i < n; i++) { sxx += (i - mx) ** 2; sxy += (i - mx) * (y[i] - my); } const b = sxy / sxx, e = y.map((v, i) => (v - my - b * (i - mx)) * (i - mx)); let s = sum(e.map(q => q * q)); L = Math.min(L == null ? Math.max(1, Math.round(py)) : L, n - 2);
    for (let l = 1; l <= L; l++) { let c = 0; for (let i = l; i < n; i++) c += e[i] * e[i - l]; s += 2 * (1 - l / (L + 1)) * c; } const se = Math.sqrt(Math.max(s, 1e-300)) / sxx, sst = sum(y.map(v => (v - my) ** 2)); return { b: b * py, t: b / se, r2: sst ? b * sxy / sst : 0 };
  }
  /* how much of the short-term movement repeats every year: 0 none, 1 all of it */
  function season(z, py, k0) {
    if (py < 4 || z.length < py * 5) return null; const n = z.length, h = py / 2, tr = new Array(n).fill(null); for (let i = h; i < n - h; i++) { let s = z[i - h] / 2 + z[i + h] / 2; for (let j = -h + 1; j < h; j++) s += z[i + j]; tr[i] = s / py; }
    const from = Math.max(h, n - h - py * 15), G = Array.from({ length: py }, () => []); for (let i = from; i < n - h; i++) if (tr[i] != null) G[((k0 + i) % py + py) % py].push(z[i] - tr[i]); if (G.some(g => g.length < 3)) return null; const e = G.map(g => S.median(g)), m = mean(e), E = e.map(v => v - m), rs = [], ss = []; for (let i = from; i < n - h; i++) if (tr[i] != null) { const a = E[((k0 + i) % py + py) % py]; ss.push(z[i] - tr[i]); rs.push(z[i] - tr[i] - a); }
    const vr = S.variance(rs) || 0, vs = S.variance(ss) || 1e-12; return { f: Math.max(0, 1 - vr / vs), e: E, hi: E.indexOf(Math.max(...E)), lo: E.indexOf(Math.min(...E)) };
  }
  /* years when the pace changed: straight-line segments chosen by dynamic programming, with a price for every extra bend */
  function bends(x, z, py) {
    let X = x, Z = z; if (py > 1) { const Y = {}; x.forEach((q, i) => { const y = Math.floor(q + 1e-6); (Y[y] = Y[y] || []).push(z[i]); }); const ks = Object.keys(Y).map(Number).sort((a, b) => a - b).filter(y => Y[y].length >= py * 0.6); X = ks; Z = ks.map(y => mean(Y[y])); }
    const n = Z.length; if (n < 14) return []; const c = [[0, 0, 0, 0, 0]]; for (let i = 0; i < n; i++) { const p = c[i], a = X[i] - X[0]; c.push([p[0] + a, p[1] + a * a, p[2] + Z[i], p[3] + Z[i] * Z[i], p[4] + a * Z[i]]); }
    const cost = (a, b) => { const m = b - a, d = c[b].map((v, i) => v - c[a][i]), sxx = d[1] - d[0] * d[0] / m, sxy = d[4] - d[0] * d[2] / m, syy = d[3] - d[2] * d[2] / m; return Math.max(0, syy - (sxx > 0 ? sxy * sxy / sxx : 0)); }, dz = Z.slice(1).map((v, i) => v - Z[i]), s2 = Math.max((1.4826 * S.median(dz.map(v => Math.abs(v - S.median(dz))))) ** 2 * 2, 1e-12), pen = s2 * 5 * Math.log(n), mn = 5, F = [0], B = [0];
    for (let j = 1; j <= n; j++) { F[j] = Infinity; for (let i = 0; i <= j - mn; i++) if (F[i] < Infinity || i === 0) { const v = (i ? F[i] + pen : 0) + cost(i, j); if (v < F[j]) { F[j] = v; B[j] = i; } } } const o = []; let j = n; while (B[j] > 0 && o.length < 8) { o.unshift(B[j]); j = B[j]; } const cut = [0, ...o, n];
    return cut.slice(1).map((e, i) => { const a = cut[i], d = c[e].map((v, q) => v - c[a][q]), m = e - a, sxx = d[1] - d[0] * d[0] / m; return { x: X[a], g: sxx > 0 ? (d[4] - d[0] * d[2] / m) / sxx : 0 }; });
  }
  function stats(s) {
    const q = steady(s), { v, x, py } = q, n = v.length, P = Math.max(1, Math.round(py)), md = modeOf(v, s.u), z = md === 'pc' ? v.map(Math.log) : v, L = v[n - 1], d = []; for (let i = 1; i < n; i++) d.push(md === 'pc' ? (z[i] - z[i - 1]) * 100 : z[i] - z[i - 1]);
    const back = y => { const k = Math.round(y * py); return k >= 1 && n > k ? chg(L, v[n - 1 - k], md) : null; }, m = mean(v), sdv = sd(v) || 0, so = v.slice().sort((a, b) => a - b), Q = t => quantile(so, t), hi = so[n - 1], lo = so[0], dm = mean(d), ds = sd(d) || 0, w = d.slice(-Math.min(d.length, P * 10) - 1, -1), wm = S.median(w), mad = 1.4826 * S.median(w.map(a => Math.abs(a - wm))) || ds || 1;
    const z3 = d.map(a => (a - dm) / (ds || 1)), T10 = slope(z.slice(-Math.min(n, Math.max(8, Math.round(10 * py)))), py), all = slope(z, py), ss = season(z, P, q.k0); let run = 0; for (let i = d.length - 1; i >= 0; i--) { if (Math.sign(d[i]) === Math.sign(d[d.length - 1]) && d[i]) run += Math.sign(d[i]); else break; }
    let odd = null; for (let i = d.length - 1; i >= Math.max(24, d.length - P * 3); i--) { const u = d.slice(Math.max(0, i - P * 10), i), a = S.median(u), b = 1.4826 * S.median(u.map(e => Math.abs(e - a))); if (b > 0 && Math.abs(d[i] - a) / b >= 4) { odd = { x: x[i + 1], z: (d[i] - a) / b, d: chg(v[i + 1], v[i], md) }; break; } }
    const k = Math.min(P, d.length), vk = []; for (let i = 12; i < d.length; i++) vk.push(sum(d.slice(i - 12 + 1, i + 1))); const vr = d.length > 48 ? (S.variance(vk) || 0) / (12 * (ds * ds || 1)) : null; let pk = v[0], dd = 0; for (const a of v) { pk = Math.max(pk, a); if (md === 'pc') dd = Math.min(dd, a / pk - 1); }
    const yc = []; if (py >= 1) for (let i = P; i < n; i++) yc.push(z[i] - z[i - P]); const yl = yc[yc.length - 1];
    const zl = z.slice(0, -1), zd = z.slice(1).map((a, i) => a - z[i]), ar = n > 20 ? S.ols(zd, zl.map((a, i) => i ? [a, zd[i - 1]] : [null, null])) : null, rho = ar ? 1 + ar.b[1] : null;
    return { md, py, n, v, x, z, d, last: L, lastX: x[n - 1], prev: v[n - 2], c1: chg(L, v[n - 2], md), y1: back(1), y5: back(5), y10: back(10), mean: m, sd: sdv, med: Q(0.5), lo, hi, loX: x[v.indexOf(lo)], hiX: x[v.lastIndexOf(hi)], q: [0.05, 0.25, 0.5, 0.75, 0.95].map(Q), pct: S.pctRank(v, L), zs: sdv ? (L - m) / sdv : 0, cv: m ? sdv / Math.abs(m) : null, vol: ds * Math.sqrt(py), up: d.filter(a => a > 0).length / (d.length || 1), sk: mean(z3.map(a => a ** 3)), ku: mean(z3.map(a => a ** 4)) - 3, ac: acf(d, 1), acy: d.length > P * 3 ? acf(d, P) : null, tr: T10 && (md === 'pc' ? (Math.exp(T10.b) - 1) * 100 : T10.b), tt: T10 && T10.t, r2: T10 && T10.r2, ta: all && (md === 'pc' ? (Math.exp(all.b) - 1) * 100 : all.b), se: ss ? ss.f : null, seE: ss ? ss.e : null, seH: ss ? ss.hi : null, seL: ss ? ss.lo : null, run, now: (d[d.length - 1] - wm) / mad, yp: yc.length > 7 ? S.pctRank(yc, yl) : null, ys: yc.length > 7 ? (yl - mean(yc)) / (sd(yc) || 1) : null, odd, vr, dd: dd * 100, off: md === 'pc' ? (L / hi - 1) * 100 : L - hi, adf: ar ? ar.t[1] : null, half: rho != null && rho > 0 && rho < 1 ? Math.log(0.5) / Math.log(rho) / py : null };
  }

  /* ================= forecasts: eight simple methods, tested against "no change" on the past ================= */
  const NAME = { same: 'No change', drift: 'Steady trend', ets: 'Damped trend', revert: 'Pull to average', ar: 'Momentum', theta: 'Theta', seas: 'Same time last year', mix: 'Blend of three' };
  const ABOUT = { same: 'Assumes the next readings equal the last one. Everything else has to beat it.', drift: 'Carries on at the average pace of the last ten years, slightly slowed.', ets: 'Exponential smoothing with a trend that fades: recent readings count most.', revert: 'Pulls the value back towards its own ten-year average, at the speed it has shown.', ar: 'An autoregression: the last three changes say something about the next one.', theta: 'The Theta method: half a straight trend, half a smoothed level. It won a well-known forecasting contest.', seas: 'Repeats the pattern of the last twelve months, plus the past year\'s growth.', mix: 'The average of the steady trend, the damped trend and the pull to average.' };
  /* how far ahead: a year for monthly and quarterly figures. Yearly ones look at least three years on, and past the coming year when the
     latest figure is already old */
  const horizon = (st, year) => { const last = st.x[st.n - 1]; return st.py >= 4 ? HZ[Math.round(st.py)] : st.py === 1 && year - last <= 7 ? Math.min(6, Math.max(3, Math.ceil(year + 1 - last - 1e-6))) : 3; };
  const GRID = []; for (const a of [0.3, 0.6, 0.9]) for (const b of [0.05, 0.2]) for (const p of [0.85, 0.95]) GRID.push([a, b, p]);
  function fit(z, py) {   // the settings that would have worked best on this history: refitted now and then, not at every step
    let best = null; const w = z.slice(-Math.min(z.length, 20 * py)), n = w.length; for (const [a, b, p] of GRID) { let l = w[0], t = 0, e = 0; for (let i = 1; i < n; i++) { const f = l + p * t, r = w[i] - f; if (i > 3) e += r * r; const l1 = f + a * r; t = p * t + a * b * r; l = l1; } if (!best || e < best.e) best = { a, b, p, e }; }
    let al = 0.5, bs = Infinity; for (const a of [0.2, 0.4, 0.6, 0.8, 1]) { let l = w[0], e = 0; for (let i = 1; i < n; i++) { e += (w[i] - l) ** 2; l += a * (w[i] - l); } if (e < bs) { bs = e; al = a; } } best.s = al; return best;
  }
  function run(name, z, H, py, o) {
    const n = z.length, L = z[n - 1], out = [];
    if (name === 'same') { for (let h = 1; h <= H; h++) out.push(L); return out; }
    if (name === 'drift') { const w = Math.min(n - 1, 10 * py), b = (L - z[n - 1 - w]) / w * 0.85; for (let h = 1; h <= H; h++) out.push(L + b * h); return out; }
    if (name === 'ets') { let l = z[Math.max(0, n - 20 * py)], t = 0; for (let i = Math.max(1, n - 20 * py + 1); i < n; i++) { const f = l + o.p * t, r = z[i] - f; l = f + o.a * r; t = o.p * t + o.a * o.b * r; } let c = 0; for (let h = 1; h <= H; h++) { c += o.p ** h; out.push(l + c * t); } return out; }
    if (name === 'theta') { const w = Math.min(n, 15 * py), q = z.slice(-w), mx = (w - 1) / 2, my = mean(q); let sxx = 0, sxy = 0, l = q[0]; for (let i = 0; i < w; i++) { sxx += (i - mx) ** 2; sxy += (i - mx) * (q[i] - my); if (i) l += o.s * (q[i] - l); } const b = sxy / sxx / 2; for (let h = 1; h <= H; h++) out.push(l + b * (h - 1 + 1 / o.s)); return out; }
    if (name === 'revert') { const w = Math.min(n, 10 * py), q = z.slice(-w), m = mean(q), r = Math.max(0.5 ** (1 / py), Math.min(0.995, acf(q, 1) + 1.5 / w)); for (let h = 1; h <= H; h++) out.push(m + (L - m) * r ** h); return out; }
    if (name === 'ar') { const w = Math.min(n - 1, 20 * py), d = []; for (let i = n - w; i < n; i++) d.push(z[i] - z[i - 1]); const m = mean(d), y = [], X = []; for (let i = 3; i < d.length; i++) { y.push(d[i] - m); X.push([d[i - 1] - m, d[i - 2] - m, d[i - 3] - m]); } const f = S.ols(y, X), b = f ? f.b.slice(1).map(q => Math.max(-0.9, Math.min(0.9, q))) : [0, 0, 0], e = d.slice(-3).map(q => q - m); let c = L; for (let h = 1; h <= H; h++) { const k = e.length, q = b[0] * e[k - 1] + b[1] * e[k - 2] + b[2] * e[k - 3]; e.push(q); c += q + m * 0.7; out.push(c); } return out; }
    if (name === 'seas') { const P = Math.round(py); if (P < 4 || n < 2 * P + 1) return null; const g = (L - z[n - 1 - P]) * 0.5; for (let h = 1; h <= H; h++) out.push(z[n - 1 - P + ((h - 1) % P) + 1] + g * Math.ceil(h / P)); return out; }
    const a = run('drift', z, H, py, o), b = run('ets', z, H, py, o), c = run('revert', z, H, py, o); return a.map((v, i) => (v + b[i] + c[i]) / 3);
  }
  const METHODS = ['same', 'drift', 'ets', 'theta', 'revert', 'ar', 'seas', 'mix'];
  /* Test on the past: stand at many earlier dates, forecast with only what was known, and score. The method is picked on the older half
     of those tests and its score comes from the newer half, so the score is not flattered by the picking. */
  function forecast(st, opt = {}) {
    const { z, md, py: py0, x, v } = st, py = Math.max(1, Math.round(py0)), n = z.length, H = opt.H || HZ[py] || 3, min = Math.max(12, py * 6); if (n < min + H + 6) return null;
    const step = py === 12 ? 3 : 1, O = []; for (let t = n - H; t >= min && O.length < 72; t -= step) O.unshift(t); if (O.length < 6) return null;
    const M = METHODS.filter(m => m !== 'seas' || py >= 4), E = Object.fromEntries(M.map(m => [m, []])); let o = null; O.forEach((t, i) => { const w = z.slice(0, t); if (i % 6 === 0) o = fit(w, py); for (const m of M) { const f = run(m, w, H, py, o); E[m].push(f ? f.map((q, h) => z[t + h] - q) : null); } });
    const half = Math.floor(O.length / 2), base = Array.from({ length: H }, (_, h) => mean(E.same.map(e => Math.abs(e[h]))) || 1e-12), score = (m, a, b) => { const L = E[m].slice(a, b).filter(Boolean); return L.length ? mean(L.map(e => mean(e.map((q, h) => Math.abs(q) / base[h])))) : Infinity; };
    let pick; const first = M.map(m => [m, score(m, 0, half)]).sort((a, b) => a[1] - b[1]), s0 = score('same', 0, half), pick0 = first[0][1] < s0 * 0.98 ? first[0][0] : 'same', a = score(pick0, half), b = score('same', half), all = M.map(m => ({ m, s: 1 - score(m, 0) / score('same', 0), s2: 1 - score(m, half) / b })).sort((p, q) => q.s - p.s);
    const raw = Math.max(-3, 1 - a / b), tried = pick0; pick = pick0; if (pick !== 'same' && !(raw > 0)) pick = 'same';   // a method that failed the newer tests is not used
    const fin = fit(z, py), f = run(pick, z, H, py, fin), Er = E[pick], qs = (L, h, p) => { const e = L.map(q => q[h]); return e.length >= 20 ? quantile(e, p < 0.5 ? p * (1 - 9 / e.length) : 1 - (1 - p) * (1 - 9 / e.length)) * 1.06 : (p < 0.5 ? -1 : 1) * 1.2816 * Math.sqrt(mean(e.map(q => q * q))) * (1 + 1 / e.length); };
    let hit = 0, tot = 0; const old = Er.slice(0, half); Er.slice(half).forEach(e => e.forEach((q, h) => { tot++; if (q >= qs(old, h, 0.1) && q <= qs(old, h, 0.9)) hit++; })); let wl = 0, wh = 0; const inv = md === 'pc' ? Math.exp : q => q, lo = [], hi = []; for (let h = 0; h < H; h++) { wl = Math.min(wl, qs(Er, h, 0.1)); wh = Math.max(wh, qs(Er, h, 0.9)); lo.push(inv(f[h] + wl)); hi.push(inv(f[h] + wh)); }
    const eH = Er.map(e => e[H - 1]), up = eH.filter(e => f[H - 1] + e > z[n - 1]).length / eH.length, dx = st.x.length > 1 ? (py0 < 1 ? 1 / py0 : 1 / py) : 1; return { H, x: f.map((_, h) => x[n - 1] + (h + 1) * dx), f: f.map(inv), lo, hi, m: pick, name: NAME[pick], skill: pick === 'same' ? 0 : raw, raw: pick0 === 'same' ? 0 : raw, tried, n: O.length, cov: tot ? hit / tot : null, up: Math.min(0.98, Math.max(0.02, up)), all, now: v[n - 1], ch: chg(inv(f[H - 1]), v[n - 1], md) };
  }

  /* ================= one panel: the world in one year, and how it is changing ================= */
  const REGN = { 'East Asia & Pacific': 'East Asia and Pacific', 'Europe & Central Asia': 'Europe and Central Asia', 'Latin America & Caribbean': 'Latin America', 'North America': 'North America', 'South Asia': 'South Asia', 'Sub-Saharan Africa': 'Sub-Saharan Africa', 'Middle East, North Africa, Afghanistan & Pakistan': 'Middle East, North Africa and Pakistan', 'Middle East & North Africa': 'Middle East, North Africa and Pakistan' };
  function ranks(a) { const o = a.map((v, i) => [v, i]).sort((p, q) => p[0] - q[0]), r = new Array(a.length); for (let i = 0; i < o.length;) { let j = i; while (j < o.length && o[j][0] === o[i][0]) j++; for (let k = i; k < j; k++) r[o[k][1]] = (i + j - 1) / 2; i = j; } return r; }
  const spearman = (a, b) => S.corr(ranks(a), ranks(b));
  function gini(v) { v = v.filter(a => a >= 0).sort((a, b) => a - b); const n = v.length, t = sum(v); if (n < 5 || !t) return null; let c = 0; v.forEach((a, i) => { c += (i + 1) * a; }); return 2 * c / (n * t) - (n + 1) / n; }
  function panel(p, ct) {
    const real = i => ct[i] && i !== 'WLD', len = Math.max(...Object.values(p.d).map(a => a.length)), y1 = Math.min(p.y0 + len - 1, p.cap || 1e9), val = (i, y) => { const a = p.d[i], v = a && a[y - p.y0]; return ok(v) ? v : null; }, near = (i, y, w) => { for (let k = 0; k <= w; k++) { const v = val(i, y - k); if (v != null) return v; } return null; }, isos = Object.keys(p.d).filter(real);
    const last = {}; for (const i of isos) for (let y = y1; y >= y1 - 12; y--) { const v = val(i, y); if (v != null) { last[i] = [v, y]; break; } } const L = Object.entries(last).map(([i, q]) => ({ i, v: q[0], y: q[1] })).sort((a, b) => b.v - a.v), V = L.map(q => q.v); if (V.length < 12) return null; const yr = Math.round(S.median(L.map(q => q.y))), md = modeOf(V, p.u);
    const ch = L.map(q => { const a = near(q.i, q.y - 10, 2); return a == null ? null : { i: q.i, a, d: chg(q.v, a, md) }; }).filter(q => q && ok(q.d)), inc = L.filter(q => ok(ct[q.i][6]) && ct[q.i][6] > 0), R = {}, I = {}; L.forEach(q => { const r = REGN[ct[q.i][1]]; if (r) (R[r] = R[r] || []).push(q.v); const g = ct[q.i][2]; if (g) (I[g] = I[g] || []).push(q.v); });
    const med = []; for (let y = p.y0; y <= y1; y++) { const a = []; for (const i of isos) { const v = val(i, y); if (v != null) a.push(v); } if (a.length >= Math.max(10, V.length * 0.4)) med.push([y, S.median(a), quantile(a, 0.25), quantile(a, 0.75), a.length]); }
    let conv = null; if (ch.length > 30) { const f = S.ols(ch.map(q => q.d), ch.map(q => [md === 'pc' ? Math.log(q.a) : q.a]), { robust: true }); if (f) conv = { b: f.b[1], t: f.t[1], r2: f.r2 }; }
    const w = p.d.WLD ? p.d.WLD.map((v, k) => [p.y0 + k, v]).filter(q => ok(q[1]) && q[0] <= y1) : [];
    return { md, y0: p.y0, y1, yr, n: V.length, L, mean: mean(V), med: S.median(V), sd: sd(V), q: [0.05, 0.25, 0.75, 0.95].map(t => quantile(V, t)), gini: V.every(v => v >= 0) ? gini(V) : null, top: V.every(v => v >= 0) ? sum(V.slice(0, 5)) / (sum(V) || 1) : null, up: ch.length ? ch.filter(q => q.d > 0).length / ch.length : null, d10: ch.length ? S.median(ch.map(q => q.d)) : null, nd: ch.length, ch, conv, rich: inc.length > 30 ? spearman(inc.map(q => q.v), inc.map(q => ct[q.i][6])) : null, reg: Object.entries(R).map(([r, a]) => [r, S.median(a), a.length]).sort((a, b) => b[1] - a[1]), inc: Object.entries(I).map(([r, a]) => [r, S.median(a), a.length]), line: med, w, near, val };
  }
  return { steady, stats, forecast, horizon, panel, chg, lab, modeOf, season, bends, slope, acf, ranks, spearman, gini, run, fit, NAME, ABOUT, METHODS, PY, REGN, OW, day, date, sum };
})();
if (typeof window !== 'undefined') window.HUBC = HUBC;
