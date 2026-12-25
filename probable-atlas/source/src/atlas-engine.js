/* Probable Atlas · the engine behind modules 3 to 12. A module file describes what is particular to it (its readings, cards,
   models, labs, recommendations, history and methods) and this file does the rest: loads the data, draws the eight tabs,
   keeps controls and the parts of the page that depend on them in step, and runs the explorer, the country sheet, search,
   news and Mercator's answers. find(), reads() and insights() never touch the page, so the data job can run them too. */
const ATL = (() => {
  const { esc, ok, num } = K;
  const DEFS = {}, define = (k, d) => { DEFS[k] = Object.assign({ k }, d); };
  const TABS = [['live', 'Now'], ['news', 'News'], ['explore', 'Explore'], ['models', 'Models'], ['whatif', 'What-if lab'], ['recs', 'What works'], ['history', 'History'], ['how', 'How it works']];
  let DEF = null, D = null, ST = null, CT = {}, RAW = null, BRIEF = null;
  const BASE = () => window.ATLAS_DATA_BASE || (window.ATLAS_ROOT != null ? window.ATLAS_ROOT : '../') + 'data/';

  /* ================= numbers in words people read ================= */
  function fv(v, u = '', d) {
    if (!ok(v)) return '–'; const a = Math.abs(v), usd = /^\$/.test(u), cent = /^¢/.test(u);
    if (u === 'people' || u === 'deaths' || u === 'cases' || a >= 1e7) return (usd ? K.big(v, d == null ? 1 : d, '$') : K.big(v, d == null ? 1 : d));
    const dd = d != null ? d : a >= 1000 ? 0 : a >= 100 ? (usd ? 0 : u === '%' ? 0 : 1) : a >= 10 ? 1 : a >= 1 ? (u === '%' ? 1 : 2) : a >= 0.1 || a === 0 ? 2 : 3;
    const s = num(v, dd); return usd ? s.replace(/^(−?)/, '$1$') : cent ? s + '¢' : u === '%' ? s + '%' : s;
  }
  const unit = u => !u || u === '%' || u === 'people' || u === '$' || u === 'deaths' || u === 'cases' || /= ?\d+$|^index$|^0–/.test(u) ? '' : u.replace(/^\$\s*\/?\s*/, m => m.includes('/') ? 'per ' : '').replace(/^¢\/?/, 'per ').replace(/^\$ (trillion|billion|million)$/, '$1');
  const full = (v, u, d) => fv(v, u, d) + (unit(u) ? (/^(°|per |g|m³|t\b)/.test(unit(u)) ? (unit(u)[0] === '°' ? unit(u) : ' ' + unit(u)) : ' ' + unit(u)) : '');
  const sg = (v, d = 1, u = '%') => !ok(v) ? '–' : (v > 0 ? '+' : v < 0 ? K.MINUS : '') + num(Math.abs(v), d) + u;
  const tone = v => !ok(v) || v === 0 ? '' : v > 0 ? 'up' : 'down';
  const plural = (n, w, ws) => `${num(n, 0)} ${n === 1 ? w : ws || w + 's'}`;

  /* ================= data ================= */
  const dfrac = s => { const y = +s.slice(0, 4), t = Date.UTC(y, +s.slice(5, 7) - 1, +s.slice(8, 10) || 1), a = Date.UTC(y, 0, 1), b = Date.UTC(y + 1, 0, 1); return y + (t - a) / (b - a); };
  function makeData(j, ct) {
    const C1 = {}, C2 = {}, real = i => ct[i] && i !== 'WLD';
    function s(id) {
      if (id in C1) return C1[id]; const r = (j.s || {})[id]; if (!r || !r.v || !r.v.length) return (C1[id] = null); let x;
      if (r.f === 'M') { const a = +r.t0.slice(0, 4) * 12 + (+r.t0.slice(5, 7) - 1); x = r.v.map((_, i) => (a + i) / 12); } else if (r.f === 'Q') { const a = +r.t0.slice(0, 4) * 4 + (+r.t0.slice(-1)) - 1; x = r.v.map((_, i) => (a + i) / 4); } else if (r.f === 'A') x = r.v.map((_, i) => +r.t0 + i); else x = r.t.map(dfrac);
      const pts = []; r.v.forEach((v, i) => { if (ok(v)) pts.push([x[i], v, i]); }); if (!pts.length) return (C1[id] = null);
      const lab = q => { if (r.f === 'A') return String(Math.round(q)); if (r.f === 'M') return K.mLab(Math.round(q * 12)); if (r.f === 'Q') return K.qLab(Math.round(q * 4)); let lo = 0, hi = x.length - 1; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (x[m] < q) lo = m; else hi = m; } return K.isoLab(r.t[Math.abs(x[lo] - q) <= Math.abs(x[hi] - q) ? lo : hi]); };
      const L = pts[pts.length - 1], o = { id, n: r.n, u: r.u || '', f: r.f, g: r.g || 'Series', src: r.s, x, v: r.v, pts, last: L[1], lastX: L[0], lab, asof: lab(L[0]) };
      o.at = q => { let b = null; for (const p of pts) { if (p[0] <= q + 1e-6) b = p[1]; else break; } return b; };
      o.back = n => pts.length > n ? pts[pts.length - 1 - n][1] : null; o.ago = y => o.at(o.lastX - y); o.pc = y => { const a = o.ago(y); return ok(a) && a ? (o.last / a - 1) * 100 : null; }; o.df = y => { const a = o.ago(y); return ok(a) ? o.last - a : null; };
      o.tail = n => pts.slice(-n).map(p => p[1]); o.since = y => pts.filter(p => p[0] >= y).map(p => [p[0], p[1]]); o.vals = pts.map(p => p[1]); o.pct = () => S.pctRank(o.vals, o.last); o.max = Math.max(...o.vals); o.min = Math.min(...o.vals); o.maxX = pts.find(p => p[1] === o.max)[0]; o.minX = pts.find(p => p[1] === o.min)[0];
      return (C1[id] = o);
    }
    function c(id) {
      if (id in C2) return C2[id]; const r = (j.c || {})[id]; if (!r) return (C2[id] = null); const y1 = r.y0 + Math.max(...Object.values(r.d).map(a => a.length)) - 1;
      const o = { id, n: r.n, u: r.u || '', src: r.s, y0: r.y0, y1, d: r.d };
      o.at = (i, y) => { const a = r.d[i]; const v = a && a[y - r.y0]; return ok(v) ? v : null; }; o.last = i => { const a = r.d[i]; if (!a) return null; for (let k = a.length - 1; k >= 0; k--) if (ok(a[k])) return { v: a[k], y: r.y0 + k }; return null; };
      o.near = (i, y, w = 4) => { for (let k = 0; k <= w; k++) { const v = o.at(i, y - k); if (v != null) return { v, y: y - k }; } return null; };
      o.series = i => (r.d[i] || []).map((v, k) => [r.y0 + k, v]).filter(p => ok(p[1])); let M = null; o.latest = () => { if (M) return M; M = {}; for (const i in r.d) if (real(i)) { const l = o.last(i); if (l && l.y >= y1 - 12) M[i] = l; } return M; };
      o.map = (y, w = 4) => { const m = {}; if (y == null || y >= y1) { const L = o.latest(); for (const i in L) m[i] = L[i].v; return m; } for (const i in r.d) if (real(i)) { const v = o.near(i, y, w); if (v) m[i] = v.v; } return m; };
      o.rank = (y, asc) => Object.entries(o.map(y)).map(([i, v]) => ({ iso: i, v, n: name(i) })).sort((a, b) => asc ? a.v - b.v : b.v - a.v); o.pos = i => { const L = o.rank(); const k = L.findIndex(q => q.iso === i); return k < 0 ? null : { r: k + 1, of: L.length }; }; o.w = o.last('WLD');
      return (C2[id] = o);
    }
    const name = i => (ct[i] && ct[i][0]) || i;
    return { raw: j, s, c, x: k => (j.x || {})[k], src: j.src || {}, at: j.at, name, real, pop: i => ct[i] ? ct[i][5] : null, gdp: i => ct[i] ? ct[i][6] : null, region: i => ct[i] ? ct[i][1] : '', inc: i => ct[i] ? ct[i][2] : '', isos: Object.keys(ct).filter(real), ct, S: Object.keys(j.s || {}), C: Object.keys(j.c || {}) };
  }
  const REG = { 'East Asia & Pacific': ['var(--s1)', 'East Asia and Pacific'], 'Europe & Central Asia': ['var(--s7)', 'Europe and Central Asia'], 'Latin America & Caribbean': ['var(--s3)', 'Latin America'], 'North America': ['var(--s8)', 'North America'], 'South Asia': ['var(--s4)', 'South Asia'], 'Sub-Saharan Africa': ['var(--s2)', 'Sub-Saharan Africa'], 'Middle East, North Africa, Afghanistan & Pakistan': ['var(--s5)', 'Middle East, North Africa and Pakistan'], 'Middle East & North Africa': ['var(--s5)', 'Middle East, North Africa and Pakistan'] };
  const rcol = i => (REG[D.region(i)] || ['var(--muted)'])[0];
  const rleg = () => { const s = new Map(); D.isos.forEach(i => { const r = REG[D.region(i)]; if (r) s.set(r[1], r[0]); }); return [...s].map(([n, c]) => ({ name: n, color: c, kind: 'dot' })); };

  /* ================= building blocks for module files ================= */
  const h = {
    esc, num, fv, full, sg, unit, tone, plural, rcol, rleg,
    sec: (t, p = '', id = '') => `<div class="sec-h"${id ? ` id="${id}" style="scroll-margin-top:150px"` : ''}><div><h2>${esc(t)}</h2>${p ? `<p>${p}</p>` : ''}</div></div>`,
    bento: a => `<div class="bento">${a.filter(Boolean).join('')}</div>`,
    card: (t, note, body, o = {}) => `<section class="card ${o.w || ''} ${o.cls || ''}"${o.id ? ` id="${o.id}"` : ''}><div class="head"><div><h3>${esc(t)}</h3>${note ? `<div class="note">${note}</div>` : ''}</div>${o.ctl ? `<div class="ctl">${o.ctl}</div>` : ''}</div>${body}${o.src ? `<div class="src">${h.src(...[].concat(o.src))}</div>` : ''}</section>`,
    tile: o => `<div class="tile ${o.w || ''} ${o.hero ? 'hero' : ''}"${o.act ? ` data-act="${esc(o.act)}" role="button" tabindex="0"` : ''}><span class="lab">${esc(o.lab)}</span><span class="val"><span data-count>${esc(o.val)}</span>${o.unit ? `<small>${esc(o.unit)}</small>` : ''}</span>${o.sub ? `<span class="sub">${o.sub}</span>` : ''}${o.spark && o.spark.length > 1 ? `<span class="tk" style="color:${o.color || 'var(--accent)'}">${REELVIZ.spark(o.spark, { w: 200, h: 40 })}</span>` : ''}</div>`,
    tiles: (a, cls = '') => `<div class="tiles ${cls}">${a.filter(Boolean).map(h.tile).join('')}</div>`,
    stile(id, o = {}) { const s = D.s(id); if (!s) return null; const y = o.diff ? s.df(1) : s.pc(1); return Object.assign({ lab: o.lab || s.n, val: fv(s.last, s.u, o.d), unit: unit(s.u), sub: `<span class="${o.good ? (y * o.good >= 0 ? 'up' : 'down') : ''}">${o.diff ? sg(y, o.dd == null ? 2 : o.dd, s.u === '%' ? ' pts' : '') : sg(y, 1)}</span> in a year, ${esc(s.asof)}`, spark: s.tail(o.n || 60), act: 'series:' + id }, o); },
    pic: (t, p, o = {}) => { const m = SUITE.get(o.k || DEF.k), f = o.f || m.f[(o.i || 0) % m.f.length]; return `<${o.href ? 'a href="' + esc(o.href) + '"' : 'section'} class="pcard ${o.w || ''}" style="${SUITE.vars(m.k)};--fx:${f[0]}%;--fy:${f[1]}%;--fz:${f[2]}">${SUITE.pic(m.k, { sizes: '(max-width:760px) 100vw, 640px', shape: o.tall ? 'tall' : 'wide' })}<div class="pin"><h3>${esc(t)}</h3><p>${p}</p>${o.btn ? `<button type="button" class="ag-btn sm" data-act="${esc(o.btn[1])}">${esc(o.btn[0])}</button>` : ''}</div></${o.href ? 'a' : 'section'}>`; },
    src(...ids) { const S_ = [...new Set(ids.map(i => D.src[i] ? i : (D.s(i) || D.c(i) || {}).src).filter(i => D.src[i]))]; return S_.length ? 'Source: ' + S_.map(i => `<a href="${esc(D.src[i].u)}" target="_blank" rel="noopener">${esc(D.src[i].n)}</a>${D.src[i].asof ? ', ' + esc(asof(D.src[i].asof)) : ''}`).join('; ') + '.' : ''; },
    note: t => `<p class="cnote">${t}</p>`, callout: t => `<div class="callout">${t}</div>`,
    /* charts: ids or {id|pts, n, color, ...} */
    line(list, o = {}) {
      const ser = list.map((q, i) => { const a = typeof q === 'string' ? { id: q } : q, s = a.id ? D.s(a.id) : null; let p = a.pts || (s ? s.pts.map(z => [z[0], z[1]]) : []); const from = a.from != null ? a.from : o.from; if (from != null) p = p.filter(z => z[0] >= from); if (o.max && p.length > o.max) { const k = Math.ceil(p.length / o.max); p = p.filter((_, j) => (p.length - 1 - j) % k === 0); } return Object.assign({ name: a.n || (s && s.n) || '', color: list.length === 1 ? 'var(--accent)' : C.PAL[i % 8], width: i === 0 ? 2.4 : 2 }, a, { pts: p }); }).filter(q => q.pts.length);
      const s0 = list.map(q => typeof q === 'string' ? D.s(q) : q.id ? D.s(q.id) : null).find(Boolean), u = o.u != null ? o.u : s0 ? s0.u : '';
      return C.line(Object.assign({ series: ser, h: 260, yFmt: v => fv(v, u === 'people' || Math.abs(v) >= 1e6 ? 'people' : u, Math.abs(v) >= 100 || Number.isInteger(v) ? 0 : Math.abs(v) < 1 ? 2 : 1), tipFmt: v => full(v, u), tipX: x => s0 ? s0.lab(x) : String(Math.round(x)), aria: o.aria || ser.map(q => q.name).join(', '), gap: null }, o));
    },
    hbars: (a, o = {}) => C.hbars(a, Object.assign({ fmt: v => fv(v, o.u || ''), color: 'var(--accent)' }, o)),
    bars: (a, o = {}) => C.bars(Object.assign({ items: a, h: 220, color: 'var(--accent)', yFmt: v => fv(v, o.u || '', Math.abs(v) >= 10 || Number.isInteger(v) ? 0 : 1) }, o)),
    scatter: o => C.scatter(o), spark: (d, o) => REELVIZ.spark(d, o),
    table: o => T.html(Object.assign({ views: ['table'] }, o)),
    /* a wall of small tiles coloured by change; tap one for its chart */
    heat: (a, o = {}) => { const mx = o.max || S.quantile(a.map(x => Math.abs(x.v)).filter(ok), 0.9) || 1; return `<div class="hm">${a.map(x => `<button type="button" class="hm-t" data-act="${esc(x.act || 'series:' + x.id)}" style="--hc:${C.div(K.clamp(x.v / mx, -1, 1) * 0.92)}"><b>${esc(x.n)}</b><span class="hm-v">${esc(x.val)}</span><span class="hm-d">${esc(x.d)}</span>${x.spark ? REELVIZ.spark(x.spark, { w: 90, h: 24, r: 0.1, sw: 1.8 }) : ''}</button>`).join('')}</div>`; },
    /* where today sits inside its normal range for the time of year */
    ranges: a => `<div class="rgs">${a.map(x => { const lo = Math.min(x.lo, x.v), hi = Math.max(x.hi, x.v), pad = (hi - lo) * 0.08 || 1, X = v => (v - lo + pad) / (hi - lo + 2 * pad) * 100; return `<div class="rgs-r"${x.act ? ` data-act="${esc(x.act)}" role="button" tabindex="0"` : ''}><div class="rgs-h"><span>${esc(x.n)}</span><b>${esc(x.val)}</b></div><div class="rgs-t"><i style="left:${X(x.lo).toFixed(1)}%;width:${(X(x.hi) - X(x.lo)).toFixed(1)}%"></i><s style="left:${X(x.avg).toFixed(1)}%"></s><b style="left:${X(x.v).toFixed(1)}%"></b></div><small>${esc(x.note)}</small></div>`; }).join('')}</div>`,
    /* twelve petals, one per month */
    wheel(v, o = {}) {
      const mx = Math.max(...v.map(Math.abs)) || 1, cx = 150, cy = 150, r0 = 46, r1 = 122, P = (r, a) => [(cx + r * Math.sin(a)).toFixed(1), (cy - r * Math.cos(a)).toFixed(1)], now = o.now != null ? o.now : new Date().getMonth();
      return `<svg class="wheel" viewBox="0 0 300 300" role="img" aria-label="${esc(o.label || 'Average change by month')}"><circle cx="150" cy="150" r="${r0}" class="w0"/>${v.map((x, i) => { const a0 = (i - 0.44) / 12 * 2 * Math.PI, a1 = (i + 0.44) / 12 * 2 * Math.PI, r = r0 + 5 + (r1 - r0) * Math.abs(x) / mx, [x0, y0] = P(r0 + 4, a0), [x1, y1] = P(r, a0), [x2, y2] = P(r, a1), [x3, y3] = P(r0 + 4, a1), [tx, ty] = P(138, i / 12 * 2 * Math.PI); return `<g data-tip="${esc(`<b>${K.MON[i]}</b>` + K.tipRow(null, o.name || 'Average change', sg(x, 1)))}"><path d="M${x0} ${y0}L${x1} ${y1}A${r} ${r} 0 0 1 ${x2} ${y2}L${x3} ${y3}A${r0 + 4} ${r0 + 4} 0 0 0 ${x0} ${y0}Z" style="fill:${x >= 0 ? 'var(--div-pos)' : 'var(--div-neg)'};opacity:${i === now ? 1 : 0.62}"/><text x="${tx}" y="${+ty + 4}" text-anchor="middle"${i === now ? ' class="on"' : ''}>${K.MON[i]}</text></g>`; }).join('')}<text x="150" y="146" text-anchor="middle" class="wn">${esc(sg(v[now], 1))}</text><text x="150" y="163" text-anchor="middle">in ${K.MON[now]}</text></svg>`;
    },
    /* a hundred dots shared out between groups */
    waffle(a, o = {}) { const t = S.sum(a.map(x => x.v)) || 1, c = []; let left = 100; a.map((x, i) => ({ x, i, q: x.v / t * 100 })).map((r, i, A) => Object.assign(r, { n: Math.floor(r.q) })).forEach(r => { left -= r.n; c.push(r); }); c.slice().sort((p, q) => (q.q - q.n) - (p.q - p.n)).slice(0, left).forEach(r => { r.n++; }); return `<div class="wfl" role="img" aria-label="${esc(a.map(x => x.n + ' ' + num(x.v / t * 100, 1) + '%').join(', '))}">${c.map(r => `<i style="background:${r.x.color}"></i>`.repeat(r.n)).join('')}</div><ul class="wfl-l">${a.map(x => `<li><i style="background:${x.color}"></i><span>${esc(x.n)}</span><b>${esc(x.t || num(x.v, 1))}</b></li>`).join('')}</ul>`; },
    /* one coloured stripe a year */
    stripes: (p, o = {}) => { const v = p.map(q => q[1]), mid = o.mid || 0, mx = Math.max(...v.map(x => Math.abs(x - mid))) || 1; return `<div class="stripes" role="img" aria-label="${esc(o.label || 'Yearly stripes')}">${p.map(q => `<i style="background:${C.div(K.clamp((q[1] - mid) / mx, -1, 1) * (o.flip ? -1 : 1))}" data-tip="${esc(`<b>${q[0]}</b>` + K.tipRow(null, o.name || 'Difference', esc(full(q[1], o.u || ''))))}"></i>`).join('')}</div><div class="stripes-x"><span>${p[0][0]}</span><span>${p[Math.floor(p.length / 2)][0]}</span><span>${p[p.length - 1][0]}</span></div>`; },
    dot: c => `<i class="sw\" style="background:${c}"></i>`, cl: i => `<button type="button" class="lk" data-country="${esc(i)}">${esc(D.name(i))}</button>`,
    skill: (l, t) => U.skill(l, t), record: a => `<dl class="rec">${a.filter(Boolean).map(([l, v, s]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd>${s ? `<small>${esc(s)}</small>` : ''}</div>`).join('')}</dl>`,
    /* controls bound to the page's state, and the regions that redraw when it changes */
    seg: (key, opts, aria) => `<div class="seg sm" role="group" aria-label="${esc(aria || key)}">${opts.map(([v, l]) => `<button type="button" data-set="${esc(key)}" data-v="${esc(v)}" aria-pressed="${String(ST[key]) === String(v)}">${esc(l)}</button>`).join('')}</div>`,
    chips: (key, opts, aria) => `<div class="presets" role="group" aria-label="${esc(aria || key)}">${opts.map(([v, l]) => `<button type="button" class="chip" data-set="${esc(key)}" data-v="${esc(v)}" aria-pressed="${String(ST[key]) === String(v)}">${esc(l)}</button>`).join('')}</div>`,
    sel: (key, opts, aria) => `<label class="picker"><span class="sr">${esc(aria || key)}</span><select class="sel" data-setsel="${esc(key)}" aria-label="${esc(aria || key)}">${opts.map(o => o.group ? `<optgroup label="${esc(o.group)}">${o.items.map(([v, l]) => `<option value="${esc(v)}"${String(ST[key]) === String(v) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</optgroup>` : `<option value="${esc(o[0])}"${String(ST[key]) === String(o[0]) ? ' selected' : ''}>${esc(o[1])}</option>`).join('')}</select></label>`,
    ctys: (key, isos, aria, first) => h.sel(key, (first ? [first] : []).concat((isos || D.isos).map(i => [i, D.name(i)]).sort((a, b) => a[1].localeCompare(b[1]))), aria || 'Country'),
    range(key, o) { const v = ST[key], p = (v - o.min) / (o.max - o.min) * 100, f = o.f || (x => fv(x, o.u || '')); FM[key] = f; return `<div class="ctrl"><label for="r-${key}"><span>${esc(o.l)}</span><output id="o-${key}">${esc(f(v))}</output></label><input type="range" id="r-${key}" data-range="${key}" min="${o.min}" max="${o.max}" step="${o.step || 1}" value="${v}" style="--p:${p.toFixed(1)}%">${o.hint ? `<span class="hint">${o.hint}</span>` : ''}</div>`; },
    presets: a => `<div class="presets">${a.map(([l, o]) => `<button type="button" class="chip" data-preset='${esc(JSON.stringify(o))}'>${esc(l)}</button>`).join('')}</div>`,
    input: (key, o) => `<div class="ctrl"><label for="i-${key}"><span>${esc(o.l)}</span></label><input type="${o.type || 'number'}" inputmode="${o.type === 'text' ? 'text' : 'decimal'}" id="i-${key}" class="search" data-inp="${key}" value="${esc(ST[key])}"${o.min != null ? ` min="${o.min}"` : ''}${o.step ? ` step="${o.step}"` : ''}${o.ph ? ` placeholder="${esc(o.ph)}"` : ''}>${o.hint ? `<span class="hint">${o.hint}</span>` : ''}</div>`,
    big: (val, lab, sub = '', t = '') => `<div class="bigr ${t}"><b>${esc(val)}</b><span>${esc(lab)}</span>${sub ? `<small>${sub}</small>` : ''}</div>`,
    region: (n, deps) => `<div class="rg" data-rg="${esc(n)}" data-deps="${esc([].concat(deps || []).join(' '))}">${region(n)}</div>`,
    btn: (l, act, pri) => `<button type="button" class="btn${pri ? ' pri' : ''}" data-act="${esc(act)}">${esc(l)}</button>`,
    /* a world map of any panel, with a time slider you can play */
    map(key, ids, o = {}) { if (ST['mp_' + key] == null || !D.c(ST['mp_' + key])) ST['mp_' + key] = ids.find(i => D.c(i)); MAPS[key] = Object.assign({ ids }, o); if (!ST['mp_' + key]) return ''; const P = ids.map(i => D.c(i)).filter(Boolean); return `<div class="mapx">${P.length > 1 ? `<div class="mapx-c">${h.sel('mp_' + key, P.map(p => [p.id, p.n]), 'Indicator')}</div>` : ''}${h.region('map:' + key, ['mp_' + key, 'my_' + key])}</div>`; }
  };
  /* ================= small, testable forecasts ================= */
  const MODEL = {
    /* the change h steps ahead given how far a value sits from its own recent average, always fitted on what was known at the
       time. w: how much weight the pull back to average gets against "no change". Returns the forecast, an 80% range from its own
       past misses, and how it did against assuming no change. */
    pull(v, H, o = {}) {
      const n = v.length, win = o.win || 60, min = o.min || 96, w = o.w == null ? 0.5 : o.w, cs = [0]; for (const x of v) cs.push(cs[cs.length - 1] + x); if (n < win + min + H + 12) return null;
      const gap = i => v[i] - (cs[i + 1] - cs[i + 1 - win]) / win; let sx = 0, sxx = 0, sy = 0, sxy = 0, m = 0, f = v[n - 1], b = 0; const eM = [], eR = [];
      for (let t = win - 1; t < n; t++) { const i = t - H; if (i >= win - 1) { const x = gap(i), y = v[t] - v[i]; sx += x; sxx += x * x; sy += y; sxy += x * y; m++; } if (m >= min) { b = (sxy - sx * sy / m) / (sxx - sx * sx / m || 1e-9); f = v[t] + w * b * gap(t); if (t + H < n) { eM.push(v[t + H] - f); eR.push(v[t + H] - v[t]); } } }
      if (eM.length < 24) return null; const a = eM.slice().sort((p, q) => p - q), Q = p => a[Math.min(a.length - 1, Math.floor(p * a.length))]; return { now: v[n - 1], f, lo: f + Q(0.1), hi: f + Q(0.9), b, skill: 1 - S.mae(eM) / S.mae(eR), mae: S.mae(eM), maeR: S.mae(eR), n: eM.length, errs: a, up: 1 - a.filter(e => f + e < v[n - 1]).length / a.length, odds: lvl => a.filter(e => f + e > lvl).length / a.length };
    },
    /* a straight or S-shaped trend fitted to recent years, tested by refitting on earlier years */
    trend(pts, H, o = {}) {
      const L = o.cap ? (y => Math.log(y / (o.cap - y))) : o.log ? Math.log : (y => y), I = o.cap ? (z => o.cap / (1 + Math.exp(-z))) : o.log ? Math.exp : (z => z), win = o.win || 10, fit = (p, x) => { const q = p.slice(-win), mx = S.mean(q.map(a => a[0])), my = S.mean(q.map(a => L(a[1]))), b = S.sum(q.map(a => (a[0] - mx) * (L(a[1]) - my))) / (S.sum(q.map(a => (a[0] - mx) ** 2)) || 1), z = my + b * (x - mx) + (o.anchor === false ? 0 : L(q[q.length - 1][1]) - (my + b * (q[q.length - 1][0] - mx))); return [I(z), b]; };
      const p = pts.filter(a => ok(a[1]) && (!o.log || a[1] > 0) && (!o.cap || (a[1] > 0 && a[1] < o.cap))), n = p.length; if (n < win) return null; const at = x => fit(p, x)[0], x1 = p[n - 1][0], eM = [], eR = []; for (let i = win; i < n; i++) { const tgt = p.findIndex(a => a[0] >= p[i - 1][0] + H - 1e-6); if (tgt < 0) break; const q = p.slice(0, i), g = fit(q, p[tgt][0])[0]; eM.push(o.log ? Math.log(p[tgt][1] / g) : p[tgt][1] - g); eR.push(o.log ? Math.log(p[tgt][1] / q[i - 1][1]) : p[tgt][1] - q[i - 1][1]); }
      const sd = eM.length > 4 ? Math.sqrt(S.mean(eM.map(e => e * e))) : null, f = at(x1 + H); return { f, b: fit(p, x1)[1], at, x1, last: p[n - 1][1], lo: sd == null ? null : o.log ? f * Math.exp(-1.28 * sd) : f - 1.28 * sd, hi: sd == null ? null : o.log ? f * Math.exp(1.28 * sd) : f + 1.28 * sd, skill: eM.length > 4 ? 1 - S.mae(eM) / (S.mae(eR) || 1) : null, mae: S.mae(eM), n: eM.length };
    },
    /* no change, with the range that past changes over the same span suggest: the forecast to use when nothing beats it */
    flat(pts, H) { const n = pts.length, d = []; for (let i = 0; i < n; i++) { const j = pts.findIndex(a => a[0] >= pts[i][0] + H - 1e-6); if (j > 0) d.push(pts[j][1] - pts[i][1]); } d.sort((a, b) => a - b); const l = pts[n - 1], q = p => d[Math.round(p * (d.length - 1))]; return { x1: l[0], last: l[1], f: l[1], lo: l[1] + q(0.1), hi: l[1] + q(0.9), n: d.length }; },
    level: s => s == null ? 'none' : s > 0.25 ? 'high' : s > 0.1 ? 'mid' : s > 0.02 ? 'low' : 'none',
    skillText: s => s == null ? 'not enough history to test' : s > 0.02 ? `${Math.round(s * 100)}% closer than assuming no change` : s > -0.02 ? 'no better than assuming no change' : `${Math.round(-s * 100)}% further off than assuming no change`
  };
  h.M = MODEL;
  const FM = {}, MAPS = {};
  const asof = s => /^\d{8}$/.test(s) ? K.dLab(s) : /^\d{4}-\d{2}-\d{2}/.test(s) ? K.isoLab(s.slice(0, 10)) : /^\d{4}-\d{2}$/.test(s) ? K.mLab(K.mIdx(s)) : s;
  function region(n) {
    try {
      if (n.startsWith('map:')) return mapRegion(n.slice(4)); const f = (DEF.rg && DEF.rg[n]) || CORE[n]; return f ? f(D, h, ST) : '';
    } catch (e) { console.error('region ' + n, e); return `<div class="empty">This part could not be drawn from the current data.</div>`; }
  }
  function mapRegion(key) {
    const o = MAPS[key], p = D.c(ST['mp_' + key]); if (!p) return ''; const yk = 'my_' + key, ys = p.y1, y = ST[yk] != null && ST[yk] >= p.y0 && ST[yk] <= ys ? ST[yk] : ys, vals = o.vals ? o.vals(p, y) : p.map(y === ys ? null : y), all = Object.values(vals).filter(ok).sort((a, b) => a - b); if (!all.length) return '<div class="empty">No data for this year.</div>';
    const mid = o.mid && o.mid[p.id] != null ? o.mid[p.id] : null, good = (o.good || {})[p.id] || 0, q = t => S.quantile(all, t), lo = q(0.04), hi = q(0.96), mx = Math.max(Math.abs(lo - mid), Math.abs(hi - mid)) || 1, col = v => mid != null ? C.div((v - mid) / mx * (good < 0 ? -1 : 1)) : C.seq(0.08 + 0.92 * (S.pctRank(all, v) || 0)), rk = Object.entries(vals).sort((a, b) => b[1] - a[1]);
    const f = v => full(v, p.u), span = ys - p.y0, w = p.near('WLD', y, 3);
    return `<div class="map">${C.map({ vals, color: col, tip: (i, v) => `<b>${esc(D.name(i))}</b>${ok(v) ? K.tipRow(col(v), p.n, esc(f(v))) + K.tipRow(null, 'Rank', '#' + (rk.findIndex(r => r[0] === i) + 1) + ' of ' + rk.length) : 'No data'}`, aria: p.n + ' by country' })}</div>
      <div class="mapx-f">${C.rampHTML(mid != null ? 'div' : 'seq', mid != null ? mid - mx : lo, mid != null ? mid + mx : hi, v => fv(v, p.u), '')}${w ? `<span class="mapx-w">World: <b>${esc(f(w.v))}</b> (${w.y})</span>` : ''}</div>
      ${span >= 4 && !o.still ? `<div class="mapx-y"><button type="button" class="ag-ib play" data-play="${key}" aria-label="Play through the years">${SUITE.ui(PLAY === key ? 'pause' : 'play')}</button><input type="range" data-year="${key}" min="${p.y0}" max="${ys}" step="1" value="${y}" style="--p:${((y - p.y0) / span * 100).toFixed(1)}%" aria-label="Year"><b>${y === ys ? 'Latest' : y}</b></div>` : ''}`;
  }
  let PLAY = null, pt = 0;
  function play(key) { clearInterval(pt); if (PLAY === key) { PLAY = null; redraw('my_' + key); return; } PLAY = key; const p = D.c(ST['mp_' + key]); ST['my_' + key] = Math.max(p.y0, p.y1 - 60); const step = () => { if (!document.querySelector(`[data-rg="map:${key}"]`)) { clearInterval(pt); PLAY = null; return; } if (ST['my_' + key] >= p.y1) { clearInterval(pt); PLAY = null; ST['my_' + key] = null; } else ST['my_' + key] = (ST['my_' + key] || p.y0) + 1; redraw('my_' + key); }; pt = setInterval(step, p.y1 - p.y0 > 40 ? 190 : 420); step(); }
  let rq = 0; const dirty = new Set();
  function redraw(key) { dirty.add(key); if (rq) return; rq = requestAnimationFrame(() => { rq = 0; const ks = [...dirty]; dirty.clear(); document.querySelectorAll('[data-rg]').forEach(el => { if (!el.isConnected || !el.dataset.deps.split(' ').some(d => ks.includes(d))) return; const f = document.activeElement, ry = f && el.contains(f) && f.dataset ? (f.dataset.year || f.dataset.play) : null; el.innerHTML = region(el.dataset.rg); C.mount(el); if (ry) { const g = el.querySelector(`[data-year="${ry}"],[data-play="${ry}"]`); if (g) g.focus({ preventScroll: true }); } }); C.gc(); T.gc(); ST.save(); }); }
  function setv(key, v) { ST[key] = v; document.querySelectorAll(`[data-set="${CSS.escape(key)}"]`).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === String(v)))); document.querySelectorAll(`[data-setsel="${CSS.escape(key)}"]`).forEach(s => { s.value = v; }); const r = document.getElementById('r-' + key); if (r) { r.value = v; r.style.setProperty('--p', ((v - r.min) / (r.max - r.min) * 100).toFixed(1) + '%'); const o = document.getElementById('o-' + key); if (o) o.textContent = FM[key] ? FM[key](+v) : v; } if (key.startsWith('mp_')) ST['my_' + key.slice(3)] = null; redraw(key); }

  /* ================= the shared tabs ================= */
  const CORE = {
    /* Explore: any indicator on a map and in a ranking, any two against each other, any series over time */
    ex_c() {
      const p = D.c(ST.exP) || D.c(D.C[0]); if (!p) return ''; const L = p.rank(), i = ST.exI, ins = L.find(r => r.iso === i), top = L.slice(0, 12), sm = p.last('WLD');
      const rows = L.map((r, k) => { const l = p.last(r.iso) || {}, a = p.near(r.iso, l.y - 10, 3); return { _country: r.iso, _name: r.n, name: r.n, v: r.v, y: l.y, d: a ? r.v - a.v : null, reg: (REG[D.region(r.iso)] || ['', ''])[1], rk: k + 1 }; });
      return `<div class="bento">${h.card(p.n, `${L.length} countries, latest year available. Tap a country for its profile.`, h.map('ex', [p.id], { good: DEF.good }), { w: 'b8', src: p.src })}${h.card('Highest', sm ? `World: ${esc(full(sm.v, p.u))}` : '', h.hbars(top.map(r => ({ name: r.n, v: r.v, id: r.iso, color: r.iso === i ? 'var(--s2)' : 'var(--accent)' })).concat(ins && !top.includes(ins) ? [{ name: ins.n, v: ins.v, id: i, color: 'var(--s2)' }] : []), { u: p.u }), { w: 'b4' })}
        ${h.card('Every country', '', T.html({ cols: [{ k: 'name', lab: 'Country' }, { k: 'v', lab: p.n.length > 34 ? 'Value' : p.n, num: 1, fmt: v => fv(v, p.u) }, { k: 'd', lab: 'Change in 10 years', num: 1, fmt: v => ok(v) ? sg(v, Math.abs(v) >= 100 ? 0 : 1, '') : '–' }, { k: 'y', lab: 'Year', num: 1, fmt: v => v || '–' }, { k: 'reg', lab: 'Region' }], rows, sort: { k: 'v', dir: -1 }, limit: 15, views: ['table', 'heat'], placeholder: 'Find a country' }), { w: 'b12' })}</div>`;
    },
    ex_t() { const p = D.c(ST.exP); if (!p) return ''; const pick = (ST.exL || '').split(',').filter(i => p.d[i]); const cur = pick.length ? pick : p.rank().slice(0, 4).map(r => r.iso); return `<div class="presets">${cur.map((i, k) => `<button type="button" class="chip" data-act="exdrop:${i}" aria-label="Remove ${esc(D.name(i))}">${h.dot(C.PAL[k % 8])}${esc(D.name(i))} ×</button>`).join('')}</div>${h.line(cur.slice(0, 8).map((i, k) => ({ pts: p.series(i), n: D.name(i), color: C.PAL[k % 8] })).concat(p.d.WLD ? [{ pts: p.series('WLD'), n: 'World', color: 'var(--muted)', dash: '4 4' }] : []), { u: p.u, tipX: x => String(Math.round(x)), h: 300, legend: false, endLabels: innerWidth > 760 })}`; },
    ex_x() {
      const a = D.c(ST.exP), b = D.c(ST.exQ); if (!a || !b || a === b) return `<div class="empty">Pick a second indicator.</div>`; const A = a.map(), B = b.map(), pts = Object.keys(A).filter(i => ok(B[i])).map(i => ({ x: B[i], y: A[i], id: i, name: D.name(i), color: rcol(i), r: 3.5 + Math.sqrt((D.pop(i) || 1e6) / 1e6) * 0.55 })); const big = pts.slice().sort((p, q) => q.r - p.r).slice(0, 14); big.forEach(p => { p.lab = p.name; });
      const lx = Math.min(...pts.map(p => p.x)) > 0 && Math.max(...pts.map(p => p.x)) / Math.min(...pts.map(p => p.x)) > 40, fit = S.ols(pts.map(p => p.y), pts.map(p => [lx ? Math.log10(p.x) : p.x])), r = S.corr(pts.map(p => lx ? Math.log10(p.x) : p.x), pts.map(p => p.y));
      return `${C.scatter({ pts, h: 380, logX: lx, xLab: b.n + (lx ? ' (log scale)' : ''), yLab: a.n, xFmt: v => fv(v, b.u, 0), yFmt: v => fv(v, a.u, Math.abs(v) < 10 ? 1 : 0), fit: fit ? { b0: fit.b[0], b1: fit.b[1] } : null, legendItems: rleg(), tip: p => `<b>${esc(p.name)}</b>${K.tipRow(p.color, a.n, esc(full(p.y, a.u)))}${K.tipRow(null, b.n, esc(full(p.x, b.u)))}` })}${h.note(`${pts.length} countries. Correlation ${num(r, 2)}: ${Math.abs(r) > 0.7 ? 'the two move closely together' : Math.abs(r) > 0.4 ? 'they are related, with many exceptions' : Math.abs(r) > 0.2 ? 'a weak link' : 'no real link'}. A link between two measures does not show that one causes the other.`)}`;
    },
    ex_s() {
      const L = (ST.exS || '').split(',').map(i => D.s(i)).filter(Boolean); if (!L.length) return `<div class="empty">Pick a series.</div>`; const yr = +ST.exR || 0, hi = Math.max(...L.map(s => s.lastX)), from = yr ? hi - yr : Math.min(...L.map(s => s.pts[0][0])), md = L.length > 1 && ST.exM === 'lv' && new Set(L.map(s => s.u)).size > 1 ? 'ix' : ST.exM;
      const ser = L.map((s, k) => { let p = s.pts.filter(q => q[0] >= from).map(q => [q[0], q[1]]); if (md === 'ix') { const b = p[0] && p[0][1]; p = p.map(q => [q[0], q[1] / b * 100]); } if (md === 'yy') p = p.map(q => { const a = s.at(q[0] - 1); return [q[0], ok(a) && a ? (q[1] / a - 1) * 100 : null]; }).filter(q => ok(q[1])); return { pts: p, n: s.n, color: C.PAL[k % 8] }; });
      const u = md === 'lv' ? L[0].u : md === 'yy' ? '%' : 'index'; return `<div class="presets">${L.map((s, k) => `<button type="button" class="chip" data-act="exsdrop:${s.id}" aria-label="Remove ${esc(s.n)}">${h.dot(C.PAL[k % 8])}${esc(s.n)} ×</button>`).join('')}</div>${h.line(ser, { u, h: 330, legend: false, max: 700, tipX: x => L[0].lab(x), zero: false })}${md === 'ix' ? h.note(`Each series starts at 100 in ${esc(L[0].lab(from))}.`) : ''}<div class="tiles">${L.slice(0, 4).map(s => h.tile({ lab: s.n, val: fv(s.last, s.u), unit: unit(s.u), sub: `${sg(s.pc(1), 1)} in a year, ${esc(s.asof)}. Higher than ${Math.round(s.pct() * 100)}% of readings since ${Math.floor(s.pts[0][0])}.` })).join('')}</div><div class="src">${h.src(...L.map(s => s.id))}</div>`;
    }
  };
  function explore() {
    const P = D.C.map(i => D.c(i)).filter(p => p && Object.keys(p.latest()).length > 8 && !(DEF.hide || []).includes(p.id)), S_ = D.S.map(i => D.s(i)).filter(Boolean), gr = {}; S_.forEach(s => { (gr[s.g] = gr[s.g] || []).push([s.id, s.n]); });
    if (!D.c(ST.exP) && P.length) ST.exP = (DEF.first && D.c(DEF.first) ? DEF.first : P[0].id); if (!D.c(ST.exQ) && P.length > 1) ST.exQ = P.find(p => p.id !== ST.exP).id; if (!ST.exS && S_.length) ST.exS = DEF.firstS || S_[0].id;
    return `${h.sec('Explore the data', DEF.exNote || 'Every indicator in this module, by country and over time.')}<div class="exbar">${P.length ? h.seg('exV', [['c', 'By country'], ['s', 'Over time']].slice(0, S_.length ? 2 : 1), 'View') : ''}</div>${h.region('exwrap', ['exV'])}`;
  }
  CORE.exwrap = () => {
    const P = D.C.map(i => D.c(i)).filter(p => p && Object.keys(p.latest()).length > 8 && !(DEF.hide || []).includes(p.id)), S_ = D.S.map(i => D.s(i)).filter(Boolean), gr = {}; S_.forEach(s => { (gr[s.g] = gr[s.g] || []).push([s.id, s.n]); }); const G = Object.entries(gr).map(([g, items]) => ({ group: g, items }));
    if (ST.exV === 'c' && P.length) return `<div class="exbar">${h.sel('exP', P.map(p => [p.id, p.n]), 'Indicator')}${h.ctys('exI', null, 'Highlight a country', ['', 'Highlight a country'])}<button type="button" class="btn" data-act="csvp">Download CSV</button></div>${h.region('ex_c', ['exP', 'exI'])}<div class="bento" style="margin-top:16px">${h.card('Compare countries over time', '', `<div class="exbar">${h.ctys('exAdd', null, 'Add a country', ['', 'Add a country'])}</div>${h.region('ex_t', ['exP', 'exL'])}`, { w: 'b6' })}${P.length > 1 ? h.card('One indicator against another', 'Each dot is a country, sized by population.', `<div class="exbar">${h.sel('exQ', P.map(p => [p.id, p.n]), 'Second indicator')}</div>${h.region('ex_x', ['exP', 'exQ'])}`, { w: 'b6' }) : ''}</div>`;
    return `<div class="exbar">${h.sel('exAddS', [['', 'Add a series']].concat(G), 'Add a series')}${h.seg('exM', [['lv', 'Level'], ['yy', 'Change in a year'], ['ix', 'Start = 100']], 'Measure')}${h.seg('exR', [['1', '1 yr'], ['5', '5 yrs'], ['10', '10 yrs'], ['30', '30 yrs'], ['0', 'All']], 'Range')}<button type="button" class="btn" data-act="csvs">Download CSV</button></div>${h.card('Over time', '', h.region('ex_s', ['exS', 'exM', 'exR']), { w: 'b12' })}`;
  };
  const recs = () => { const R_ = DEF.recs(D, h); return `${h.sec(DEF.recTitle || 'What works', DEF.recNote || 'Ideas with evidence behind them: what each one does, how sure we can be and what it costs.')}${R.list(R_)}${h.note(DEF.recFoot || 'Effect sizes come from the studies named on each card. Results elsewhere may differ. Educational, not policy advice.')}`; };
  function history() {
    const H = DEF.history(D, h), E_ = H.events || [];
    return `${h.sec(H.title || 'How we got here', H.note || '')}${H.top || ''}<ol class="tl">${E_.map(e => `<li><b class="tl-y">${esc(e[0])}</b><div><h3>${esc(e[1])}</h3><p>${esc(e[2])}</p></div></li>`).join('')}</ol>${H.after || ''}`;
  }
  function how() {
    const S_ = Object.entries(D.src).filter(([k, s]) => s.u), used = new Set(); D.S.forEach(i => { const s = D.s(i); if (s) used.add(s.src); }); D.C.forEach(i => { const s = D.c(i); if (s) used.add(s.src); }); (DEF.srcs || []).forEach(i => used.add(i)); const L = S_.filter(([k]) => used.has(k)), seen = new Set();
    return `${h.sec('How it works', '')}<div class="bento"><section class="card b7"><div class="prose">${DEF.how(D, h)}<h3>${esc(GUIDE.name)}</h3><p>${esc(GUIDE.who)} He answers from this page's data and models. When Claude is connected, he also reasons across them in plain language; until then a built-in analyst writes the answers. He can be wrong, so check anything that matters against the source.</p></div></section><section class="card b5"><div class="head"><div><h3>Sources</h3><div class="note">Public data, refreshed twice a day. This copy was built ${esc(K.isoLab((D.at || '').slice(0, 10)))}.</div></div></div><ul class="srcs">${L.filter(([, s]) => { const q = s.n + s.u; if (seen.has(q)) return false; seen.add(q); return true; }).map(([, s]) => `<li><a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.n)}</a>${s.asof ? `<small>Through ${esc(asof(s.asof))}</small>` : ''}${s.c ? `<small>${esc(s.c)}</small>` : ''}</li>`).join('')}</ul></section></div>`;
  }

  /* ================= country and series sheets ================= */
  function openCountry(i) {
    if (!D.ct[i] || i === 'WLD') return; const P = D.C.map(c => D.c(c)).filter(p => p && p.last(i) && !(DEF.hide || []).includes(p.id)), c = D.ct[i], extra = DEF.country ? DEF.country(i, D, h) : '';
    const tl = P.slice(0, 6).map(p => { const l = p.last(i), k = p.pos(i); return h.tile({ lab: p.n, val: fv(l.v, p.u), unit: unit(p.u), sub: `${l.y}${k ? `, #${k.r} of ${k.of}` : ''}`, spark: p.series(i).slice(-30).map(q => q[1]) }); }).join('');
    const peers = P.slice(0, 1).map(p => { const L = p.rank(), k = L.findIndex(r => r.iso === i); return k < 0 ? '' : h.card('Closest in the ranking', esc(p.n), h.hbars(L.slice(Math.max(0, k - 4), k + 5).map(r => ({ name: r.n, v: r.v, id: r.iso, color: r.iso === i ? 'var(--accent)' : 'var(--axis)' })), { u: p.u })); }).join('');
    K.drawer.open(`<div class="dh"><div><h2 id="drTitle">${esc(c[0])}</h2><div class="meta">${esc((REG[c[1]] || ['', c[1]])[1])}${c[5] ? `, ${esc(K.big(c[5], 1))} people` : ''}${c[6] ? `, $${num(c[6], 0)} a person` : ''}</div></div><span class="dh-x">${FAV.btn('cty:' + i, c[0], 'sm')}</span><button type="button" class="x" data-close aria-label="Close">×</button></div><div class="db">${extra}<div class="tiles">${tl}</div>${peers}<div class="pill-row"><button type="button" class="ag-btn pri" data-ask="Tell me about ${esc(c[0])}">${SUITE.face('sm')}Ask about ${esc(c[0])}</button><a class="ag-btn" href="${esc(SUITE.url('econ'))}#${esc(i)}">Economy of ${esc(c[0])}</a></div></div>`); C.mount($('#drawer')); FAV.paint();
  }
  function openSeries(id) {
    const s = D.s(id); if (!s) return; const m = {}; if (s.f === 'M' || s.f === 'W' || s.f === 'D') s.pts.forEach(p => { const k = Math.min(11, Math.floor((p[0] % 1) * 12 + 0.02)); (m[k] = m[k] || []).push(p[1]); });
    K.drawer.open(`<div class="dh"><div><h2 id="drTitle">${esc(s.n)}</h2><div class="meta">${esc(full(s.last, s.u))}, ${esc(s.asof)}</div></div><button type="button" class="x" data-close aria-label="Close">×</button></div><div class="db"><div class="tiles">${h.tile({ lab: 'In a year', val: sg(s.pc(1)), sub: s.f === 'A' ? '' : `${sg(s.pc(1 / 12))} in a month` })}${h.tile({ lab: 'In five years', val: sg(s.pc(5)) })}${h.tile({ lab: 'Record high', val: fv(s.max, s.u), sub: esc(s.lab(s.maxX)) })}${h.tile({ lab: 'Higher than', val: Math.round(s.pct() * 100) + '%', sub: 'of its own history' })}</div>${h.card('Full history', '', h.line([{ id, area: true }], { h: 280, max: 600 }), { src: id })}<div class="pill-row"><button type="button" class="ag-btn pri" data-ask="What is happening with ${esc(s.n)}?">${SUITE.face('sm')}Ask about this</button><button type="button" class="ag-btn" data-act="exseries:${esc(id)}">Open in Explore</button></div></div>`); C.mount($('#drawer'));
  }
  function sheet(o) { K.drawer.open(`<div class="dh"><div><h2 id="drTitle">${esc(o.title)}</h2><div class="meta">${esc(o.meta || '')}</div></div><button type="button" class="x" data-close aria-label="Close">×</button></div><div class="db">${o.body}${o.ask ? `<div class="pill-row"><button type="button" class="ag-btn pri" data-ask="${esc(o.ask)}">${SUITE.face('sm')}${esc(o.askL || GUIDE.ask)}</button></div>` : ''}</div>`); C.mount($('#drawer')); }

  /* ================= insights: one shape for the reel, the header and the home page ================= */
  const actOf = it => it.act ? () => act(it.act) : it.tab ? () => { go(it.tab); SUITE.toTop(); } : it.go;
  const insights = (def, d) => { const out = []; for (const f of def.insights(d, h)) { try { const x = typeof f === 'function' ? f() : f; if (x && x.val != null && !/^–|NaN|undefined/.test(String(x.val)) && !/NaN|undefined/.test(x.text)) out.push(x); } catch (e) { if (typeof console !== 'undefined') console.warn('insight', def.k, e.message); } } return out; };
  function brief(k, j, ct) { const d0 = D, def0 = DEF; DEF = DEFS[k]; D = makeData(j, ct); let r; try { r = { find: DEF.find(D, h), reads: DEF.reads(D, h).filter(Boolean).map(({ lab, val, d, tone: t, spark }) => ({ lab, val, d, tone: t, spark: spark ? thin(spark, 24) : undefined })), items: insights(DEF, D).map(x => { const y = Object.assign({}, x); delete y.go; if (y.chart && y.chart.type === 'spark') y.chart = Object.assign({}, y.chart, { data: thin(y.chart.data, 40) }); return y; }), at: j.at }; } finally { D = d0; DEF = def0; } return r; }
  const thin = (a, n) => { const v = a.filter(ok); if (v.length <= n) return v.map(x => +x.toPrecision(5)); const o = []; for (let i = 0; i < n; i++) o.push(+v[Math.round(i * (v.length - 1) / (n - 1))].toPrecision(5)); return o; };

  /* ================= page ================= */
  const $ = K.$;
  function render(keep) {
    const m = $('#main'), t = ST.tab; let html = ''; clearInterval(pt); PLAY = null;
    try { html = t === 'live' ? [].concat(DEF.live(D, h, ST)).join('') : t === 'news' ? '<div id="newsHost" class="kx-news"></div>' : t === 'explore' ? explore() : t === 'models' ? [].concat(DEF.models(D, h, ST)).join('') : t === 'whatif' ? [].concat(DEF.lab(D, h, ST)).join('') : t === 'recs' ? recs() : t === 'history' ? history() : how(); } catch (e) { console.error(e); html = `<div class="card empty">This view could not be drawn from today's data. Try another tab.</div>`; }
    m.innerHTML = html; C.mount(m); C.gc(); T.gc(); K.$$('#tabs [data-tab]').forEach(b => { const on = b.dataset.tab === t; b.setAttribute('aria-selected', String(on)); if (on && !keep) b.scrollIntoView({ block: 'nearest', inline: 'center' }); });
    SUITE.syncTab(t); if (t === 'news') NEWS.render($('#newsHost')); if (t === 'live') { extras(m); if (DEF.after) try { DEF.after(m, D, h); } catch (e) { console.error(e); } } UX.countUp(m); FAV.paint(); ST.save(); CH.context(ST); document.title = `Probable Atlas ${SUITE.get(DEF.k).name}${t === 'live' ? '' : ': ' + (TABS.find(x => x[0] === t) || [])[1]}`;
  }
  function extras(m) { const n = document.createElement('div'); n.className = 'fx-news-mini'; m.appendChild(n); NEWS.load().then(() => { if (!n.isConnected) return; const l = NEWS.listHTML(() => true, 6, { empty: '' }); if (l) n.innerHTML = h.sec('In the news') + `<section class="card">${l}<div class="pill-row" style="margin-top:12px"><button type="button" class="btn" data-act="tab:news">All headlines</button></div></section>`; }); }
  function go(t, keep) { if (!TABS.some(x => x[0] === t)) return; const ch = ST.tab !== t; ST.tab = t; const calm = matchMedia('(prefers-reduced-motion: reduce)').matches; if (ch && document.startViewTransition && !calm) document.startViewTransition(() => render(keep)); else render(keep); try { history_(t); } catch (e) { /* sandboxed */ } }
  const history_ = t => window.history.replaceState(null, '', t === 'live' ? location.pathname + location.search.replace(/[?&]ask=[^&]*/, '') : '#' + t);
  function act(a) {
    const [n, ...r] = a.split(':'), v = r.join(':'); if (DEF.on && DEF.on[n]) return DEF.on[n](v, D, h, ST, setv);
    if (n === 'tab') { K.drawer.close(); go(v); SUITE.toTop(); } else if (n === 'series') openSeries(v); else if (n === 'country') openCountry(v); else if (n === 'exseries') { K.drawer.close(); ST.exV = 's'; ST.exS = v; go('explore'); SUITE.toTop(); } else if (n === 'expanel') { K.drawer.close(); ST.exV = 'c'; ST.exP = v; go('explore'); SUITE.toTop(); }
    else if (n === 'exdrop') { const p = D.c(ST.exP), cur = (ST.exL || p.rank().slice(0, 4).map(x => x.iso).join(',')).split(',').filter(x => x && x !== v); setv('exL', cur.join(',')); } else if (n === 'exsdrop') setv('exS', (ST.exS || '').split(',').filter(x => x !== v).join(',') || D.S[0]); else if (n === 'csvp') csvPanel(); else if (n === 'csvs') csvSeries(); else if (n === 'reel') REEL.open(); else if (n === 'to') { const el = document.getElementById(v); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  }
  function save(name, text) { const b = new Blob([text], { type: 'text/csv' }), c = window.claude && window.claude.use; if (c) { c('downloads').then(d => d && d.save({ filename: name, data: b })).catch(() => { }); return; } const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
  const q = s => '"' + String(s == null ? '' : s).replace(/"/g, '""') + '"';
  function csvPanel() { const p = D.c(ST.exP), ys = []; for (let y = p.y0; y <= p.y1; y++) ys.push(y); save(`atlas-${DEF.k}-${p.id}.csv`, [['Country', 'Code'].concat(ys).map(q).join(',')].concat(Object.keys(p.d).filter(i => D.ct[i]).map(i => [q(D.name(i)), i].concat(ys.map(y => p.at(i, y) ?? '')).join(','))).join('\n') + `\n${q(p.n + (p.u ? ', ' + p.u : '') + '. ' + ((D.src[p.src] || {}).n || ''))}`); }
  function csvSeries() { const L = (ST.exS || '').split(',').map(i => D.s(i)).filter(Boolean); save(`atlas-${DEF.k}-series.csv`, ['Series,Unit,Period,Value'].concat(L.flatMap(s => s.pts.map(p => [q(s.n), q(s.u), q(s.lab(p[0])), p[1]].join(',')))).join('\n')); }

  function bind() {
    document.addEventListener('click', e => {
      const t = e.target, a = t.closest('[data-ask]'); if (a) { e.preventDefault(); K.drawer.close(); SUITE.closeSheet(); CH.open(a.dataset.ask || ''); return; }
      const tb = t.closest('#tabs [data-tab]'); if (tb) { go(tb.dataset.tab); return; } if (t.closest('[data-close]') || t.id === 'scrim') { K.drawer.close(); return; }
      const s = t.closest('[data-set]'); if (s) { setv(s.dataset.set, isNaN(+s.dataset.v) || s.dataset.v === '' ? s.dataset.v : +s.dataset.v); return; }
      const pr = t.closest('[data-preset]'); if (pr) { const o = JSON.parse(pr.dataset.preset); for (const k in o) setv(k, o[k]); if (window.HAPTIC) HAPTIC.tick(); return; }
      const pl = t.closest('[data-play]'); if (pl) { play(pl.dataset.play); return; }
      const as = t.closest('[data-asset]'); if (as) { e.preventDefault(); if (DEF.pick) DEF.pick(as.dataset.asset, D, h); else openSeries(as.dataset.asset); return; } const se = t.closest('[data-series]'); if (se) { openSeries(se.dataset.series); return; }
      const c = t.closest('[data-country]'); if (c) { e.preventDefault(); openCountry(c.dataset.country); return; } const ac = t.closest('[data-act]'); if (ac) { e.preventDefault(); act(ac.dataset.act); return; }
      const gt = t.closest('[data-goto],[data-tabgo]'); if (gt && !t.closest('.ag-sheet')) go(gt.dataset.goto || gt.dataset.tabgo);
    });
    document.addEventListener('change', e => { const s = e.target.closest('[data-setsel]'); if (!s) return; const k = s.dataset.setsel, v = s.value; if (k === 'exAdd') { if (v) { const p = D.c(ST.exP), cur = (ST.exL || p.rank().slice(0, 4).map(x => x.iso).join(',')).split(',').filter(Boolean); if (!cur.includes(v)) cur.push(v); s.value = ''; ST.exAdd = ''; setv('exL', cur.slice(-8).join(',')); } return; } if (k === 'exAddS') { if (v) { const cur = (ST.exS || '').split(',').filter(Boolean); if (!cur.includes(v)) cur.push(v); s.value = ''; setv('exS', cur.slice(-6).join(',')); } return; } setv(k, v === '' || isNaN(+v) ? v : +v); });
    document.addEventListener('input', e => { const r = e.target; if (r.dataset.range) { ST[r.dataset.range] = +r.value; r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100).toFixed(1) + '%'); const o = document.getElementById('o-' + r.dataset.range); if (o) o.textContent = FM[r.dataset.range] ? FM[r.dataset.range](+r.value) : r.value; redraw(r.dataset.range); } else if (r.dataset.year) { clearInterval(pt); PLAY = null; ST['my_' + r.dataset.year] = +r.value; redraw('my_' + r.dataset.year); } else if (r.dataset.inp) { ST[r.dataset.inp] = r.type === 'number' ? +r.value || 0 : r.value; redraw(r.dataset.inp); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (CH.isOpen()) CH.close(); else if (K.drawer.isOpen) K.drawer.close(); } if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-act][tabindex],[data-country][tabindex],[data-asset][tabindex],[data-series][tabindex]')) { e.preventDefault(); e.target.click(); } if (e.target.matches('#tabs [data-tab]') && /^Arrow(Left|Right)$/.test(e.key)) { const i = TABS.findIndex(x => x[0] === ST.tab), j = (i + (e.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length; go(TABS[j][0]); const b = document.getElementById('tab-' + TABS[j][0]); if (b) b.focus(); } });
    document.addEventListener('atlas:country', e => { if (D.ct[e.detail]) openCountry(e.detail); else if (DEF.pick) DEF.pick(e.detail, D, h); }); addEventListener('hashchange', route);
  }
  function route() { const x = (location.hash || '').slice(1); if (!x) return; if (TABS.some(t => t[0] === x)) { if (ST.tab !== x) go(x); } else if (D.ct[x.toUpperCase()]) openCountry(x.toUpperCase()); }
  async function getJSON(u) { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }
  async function suite() { if (BRIEF) return BRIEF; if (window.ATLAS_BRIEF) return (BRIEF = window.ATLAS_BRIEF); try { BRIEF = await getJSON(BASE() + 'insights.json'); } catch (e) { BRIEF = { mods: {} }; } return BRIEF; }

  async function start(k) {
    DEF = DEFS[k]; const base = { tab: 'live', exV: 'c', exP: '', exQ: '', exI: '', exL: '', exS: '', exM: 'lv', exR: '10', exAdd: '', exAddS: '' }; ST = K.store('atlas-m-' + k, Object.assign(base, DEF.state || {}), ['tab', 'exV', 'exP', 'exQ', 'exS', 'exM', 'exR'].concat(DEF.keep || []));
    const x0 = (location.hash || '').slice(1); ST.tab = TABS.some(t => t[0] === x0) ? x0 : 'live';
    SUITE.mount(k, { tabs: TABS, onTab: go }); U.theme(); C.init(); T.init(); bind(); $('#scrim').addEventListener('click', () => K.drawer.close());
    $('#tabs').innerHTML = TABS.map(([t, l]) => `<button type="button" role="tab" id="tab-${t}" data-tab="${t}" aria-selected="${ST.tab === t}" aria-controls="main">${esc(l)}</button>`).join('');
    ALERT.init({ app: 'Probable Atlas', key: 'atlas-econ' }); FAV.init({ key: 'atlas-favs', followNote: 'It shows on the Atlas home and in search.' });
    REEL.mount('#agReel', { title: 'Insights', lede: 'What stands out in the data today.' });
    try {
      const snap = window.ATLAS_MOD_DATA; if (snap) { RAW = snap.data; CT = snap.countries; } else { const need = [getJSON(BASE() + 'countries.json'), getJSON(BASE() + `m-${k}.json`)].concat((DEF.also || []).map(a => getJSON(BASE() + a).catch(() => null))); const r = await Promise.all(need); CT = r[0]; RAW = r[1]; (DEF.also || []).forEach((a, i) => { RAW['+' + a] = r[2 + i]; }); }
    } catch (e) { $('#main').innerHTML = `<div class="card empty">The data did not load. Check your connection, then <button type="button" class="lk" onclick="location.reload()">try again</button>.</div>`; $('#fresh').textContent = 'Data did not load'; $('#agReads').hidden = true; return; }
    D = makeData(RAW, CT); if (DEF.prep) DEF.prep(D, h);
    NEWS.init({ url: [BASE() + `news-m-${k}.json`], embed: 'ATLAS_NEWS', title: DEF.newsTitle || 'News', lede: DEF.newsNote || '', empty: 'No headlines yet. They refresh every half hour.', topics: () => (DEF.news || []).map(([id, label]) => ({ id, label, test: it => (it.tp || []).includes(id) })).concat([{ id: 'official', label: 'Official sources', test: it => it.k === 'official' }]), tagOf: it => { const t = (DEF.news || []).find(n => (it.tp || []).includes(n[0])); return (it.k === 'official' ? ['Official'] : []).concat(t ? [t[1]] : []); }, ask: q_ => CH.open(q_), askText: it => `What does this mean: "${it.t}" (${it.s})?` });
    CH.init(GUIDEA.adapter({ DEF, D: () => D, h, ST: () => ST, insights: () => insights(DEF, D), suite, TABS, go: act, openSeries }), ST);
    SUITE.find(DEF.find(D, h)); SUITE.readings(DEF.reads(D, h).filter(Boolean).map(r => Object.assign({ go: r.act ? () => act(r.act) : null }, r)));
    $('#fresh').innerHTML = `<span><span class="dot"></span>${window.ATLAS_MOD_DATA ? 'Saved copy from' : 'Refreshed'} ${esc(K.ago((D.at || '').replace('Z', ':00Z')) || K.isoLab((D.at || '').slice(0, 10)))}</span>`;
    const L = insights(DEF, D).map(x => Object.assign({}, x, { go: actOf(x) })); REEL.set(L, k); INS.mount({ parent: document.getElementById('agTick'), ask: q_ => CH.open(q_) }); INS.set(L.map(x => ({ id: x.id, tag: x.tag, tone: x.tone, text: x.text, val: String(x.val), go: () => REEL.open(REEL.items, REEL.items.findIndex(i => i.id === x.id)) })));
    try { localStorage.setItem('atlas-ins-' + k, JSON.stringify({ t: Date.now(), items: L.slice(0, 8).map(({ id, tag, tone: t, text, val, ask, story, chart, sub, title, kicker }) => ({ id, tag, tone: t, text, val, ask, story, chart, sub, title, kicker })) })); } catch (e) { /* storage full */ }
    SRCH.mount({ key: 'atlas-' + k, placeholder: 'Search countries, series, sections, modules', source: index, suggest: () => index().filter(x => x.kind === 'Section' || x.kind === 'Module').slice(0, 14), groups: ['Section', 'Data', 'Country', 'Module', 'News', 'Action'], ask: q_ => CH.open(q_), host: '#agActs', prepend: true });
    PAPP.init({ sw: (window.ATLAS_ROOT || '../') + 'sw.js', scope: '/probable-atlas/', host: '#agActs', before: document.getElementById('themeBtn'), name: 'Probable Atlas' }); PAPP.ask(q_ => CH.open(q_));
    TABS.forEach(([t, l], i) => UX.key(String(i + 1), `Open ${l}`, () => go(t))); UX.key('m', 'Switch module', () => SUITE.switcher()); UX.key('a', GUIDE.ask, () => CH.open('')); UX.key('r', 'Play the insights reel', () => REEL.open()); UX.key('t', 'Switch light or dark theme', () => document.getElementById('themeBtn').click()); UX.ptr({ onRefresh: async () => { if (!window.ATLAS_MOD_DATA) location.reload(); } });
    render(true); if (x0 && D.ct[x0.toUpperCase()]) openCountry(x0.toUpperCase());
  }
  function index() {
    const o = TABS.map(([t, l]) => ({ id: 'tab:' + t, kind: 'Section', title: l, sub: SUITE.get(DEF.k).name, icon: '▤', go: () => { go(t); SUITE.toTop(); } }));
    D.C.forEach(i => { const p = D.c(i); if (p && !(DEF.hide || []).includes(i)) o.push({ id: 'p:' + i, kind: 'Data', title: p.n, sub: 'By country', icon: '▥', go: () => act('expanel:' + i) }); }); D.S.forEach(i => { const s = D.s(i); if (s) o.push({ id: 's:' + i, kind: 'Data', title: s.n, sub: `${s.g}, ${s.asof}`, icon: '◷', badge: fv(s.last, s.u), go: () => openSeries(i) }); });
    D.isos.forEach(i => o.push({ id: 'c:' + i, kind: 'Country', title: D.name(i), sub: (REG[D.region(i)] || ['', ''])[1], kw: i, icon: '◎', go: () => openCountry(i) })); if (DEF.index) o.push(...DEF.index(D, act)); SUITE.MODS.forEach(m => { if (m.k !== DEF.k) o.push({ id: 'm:' + m.k, kind: 'Module', title: m.name, sub: m.blurb, icon: '◆', go: () => SUITE.go(m.k) }); });
    NEWS.items.slice(0, 40).forEach(it => o.push({ id: 'n:' + it.u, kind: 'News', title: it.t, sub: `${it.s}, ${NEWS.ago(it.d)}`, icon: '✉', go: () => NEWS.open(it) })); o.push({ id: 'a:reel', kind: 'Action', title: 'Play the insights reel', icon: '▶', go: () => REEL.open() }, { id: 'a:theme', kind: 'Action', title: 'Switch light or dark theme', kw: 'dark mode light mode', icon: '◐', go: () => document.getElementById('themeBtn').click() }, { id: 'a:home', kind: 'Action', title: 'Atlas home', icon: '⌂', go: () => SUITE.go('home') }); return o;
  }
  return { define, DEFS, MODEL, start, brief, makeData, h, fv, full, unit, sg, sheet, act, go, openCountry, openSeries, render, setv, redraw, thin, suite, get D() { return D; }, get ST() { return ST; }, TABS, REG };
})();
if (typeof window !== 'undefined') window.ATL = ATL;
