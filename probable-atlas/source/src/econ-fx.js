/* Probable Atlas, Economics: the insights for the reel and the header (from the IMF, World Bank and FRED data and the module's
   models), the four headline readings, and the 3D globe with an indicator switch. */
const FX = (() => {
  const { esc } = K;
  const ok = v => v != null && isFinite(v);
  const sg = (v, d, u) => (v > 0 ? '+' : v < 0 ? '−' : '') + K.num(Math.abs(v), d) + (u || '');
  const toCard = (patch, title) => () => { if (typeof APP === 'undefined') return; APP.go(patch); if (title) setTimeout(() => { const h = [...document.querySelectorAll('#main h2, #main h3')].find(x => x.textContent.trim().toLowerCase().startsWith(title.toLowerCase())); if (h) (h.closest('.card') || h).scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120); };
  const vint = () => String(E.VINT || '').replace(/World Economic Outlook\s*\(([A-Za-z]+)\s+(\d{4})\)/, (m, mo, y) => 'outlook of ' + mo + ' ' + y).replace(/^IMF WEO/, 'IMF');
  const yrs = (code, iso, a, b) => E.imfS(code, iso, a, b).map(p => ({ label: String(p[0]), v: p[1] })), wg = y => E.imf('NGDP_RPCH', 'WEOWORLD', y), col = id => Object.entries(E.column(id)).filter(([i, v]) => ok(v) && E.BYISO[i]);
  /* one insight per question people ask first: value, a line that reads on after it, a headline, a small picture and a way in */
  function insights() {
    const out = [], add = f => { try { const x = f(); if (x && !/NaN|undefined/.test(x.text + x.val)) out.push(x); } catch (e) { console.warn('insight', e.message); } }, CY = E.CY, n1 = v => K.num(v, 1);
    add(() => { const g = wg(CY), g0 = wg(CY - 1); if (!ok(g)) return null; return { id: 'world', tag: 'World', tone: g >= g0 ? 'up' : 'down', text: `is how much the IMF expects the world economy to grow in ${CY}, against ${n1(g0)}% in ${CY - 1}`, val: n1(g) + '%', title: `World growth ${g > g0 + 0.05 ? 'is picking up' : g < g0 - 0.05 ? 'is slowing' : 'is steady'}`, sub: `${CY + 1}: ${n1(wg(CY + 1))}%. From the ${vint()}.`, chart: { type: 'bars', data: yrs('NGDP_RPCH', 'WEOWORLD', CY - 6, CY + 1).map(x => Object.assign(x, { hot: +x.label === CY })) }, go: toCard({ scope: 'WLD', tab: 'live' }), ask: 'How is the world economy doing?' }; });
    add(() => { const r = M.recession().models.classic; if (!r || !ok(r.pNow)) return null; return { id: 'rec', tag: 'US recession', tone: r.pNow > 0.3 ? 'down' : r.pNow > 0.15 ? 'warn' : 'up', text: 'is the chance of a US recession within twelve months, from the gap between long and short interest rates', val: K.num(r.pNow * 100, 0) + '%', title: r.pNow > 0.4 ? 'A US recession is a real possibility' : r.pNow > 0.2 ? 'Recession risk is above normal' : 'A US recession looks unlikely soon', sub: `In tests since 1985 this model ranked months correctly ${K.num(r.score.auc * 100, 0)}% of the time. Chance would score 50%.`, chart: { type: 'ring', p: r.pNow }, go: toCard({ scope: 'USA', tab: 'models' }, 'Will the US'), ask: 'Will the US go into recession?' }; });
    add(() => { const n = M.nowcast(); if (!n || !ok(n.est)) return null; return { id: 'now', tag: 'US growth', tone: n.est < 0 ? 'down' : 'up', text: `is this page's estimate of US growth for ${K.qLab(n.qNow)}, at a yearly rate. The Atlanta Fed says ${n1(n.gdpnow)}%`, val: n1(n.est) + '%', title: `The US is ${n.est < 0 ? 'shrinking' : n.est > 3 ? 'growing fast' : 'growing'} this quarter`, sub: `Range ${n1(n.lo)} to ${n1(n.hi)}%. Last quarter: ${n1(n.lastActual)}%.`, chart: { type: 'scale', v: n.est, lo: -4, hi: 8, loT: 'Shrinking', hiT: 'Booming' }, go: toCard({ scope: 'USA', tab: 'models' }, 'What is moving'), ask: 'How fast is the US growing right now?' }; });
    add(() => { const inf = M.inflation(); if (!inf || !inf.path || !inf.path.length) return null; const p = inf.path[inf.path.length - 1], s = E.mYoY(E.mSeries('CPIAUCSL')); return { id: 'infl', tag: 'US inflation', tone: p[1] > inf.now ? 'down' : 'up', text: `is where the model sees US inflation in a year. It is ${n1(inf.now)}% now`, val: n1(p[1]) + '%', title: `US inflation should ${p[1] > inf.now + 0.15 ? 'rise' : p[1] < inf.now - 0.15 ? 'ease' : 'hold about steady'}`, sub: `80% range ${n1(p[2])} to ${n1(p[3])}%. The Fed aims for 2%.`, chart: { type: 'spark', data: s.v.slice(-120) }, go: toCard({ scope: 'USA', tab: 'models' }, 'Where is inflation'), ask: 'What is the inflation outlook?' }; });
    add(() => { const ty = M.taylor(), f = E.mSeries('DFF'), ff = f ? E.mAt(f, E.mLast(f)) : null; if (!ty || !ok(ff)) return null; const d = ff - ty.classic, w = d > 0.5 ? 'tight' : d < -0.5 ? 'loose' : 'about right'; return { id: 'fed', tag: 'The Fed', tone: Math.abs(d) > 1 ? 'warn' : '', text: `is the gap between the Fed's rate (${K.num(ff, 2)}%) and what the Taylor rule suggests (${n1(ty.classic)}%)`, val: sg(d, 1, ' pts'), title: `Interest rates look ${w} by a common rule`, sub: 'The rule weighs inflation and spare capacity. It is a yardstick, not a forecast.', chart: { type: 'spark', data: f.v.slice(-180) }, go: toCard({ scope: 'USA', tab: 'models' }, 'Is monetary policy'), ask: 'Is Fed policy too tight?' }; });
    add(() => { const c = col('g'), sh = c.filter(x => x[1] < 0).sort((a, b) => a[1] - b[1]); return { id: 'shrink', tag: 'Shrinking', tone: sh.length > 10 ? 'down' : 'warn', text: `of ${c.length} economies are expected to shrink in ${CY}`, val: String(sh.length), title: sh.length ? `${E.name(sh[0][0])} is shrinking fastest` : 'No economy is forecast to shrink', sub: sh.length > 1 ? `Then ${sh.slice(1, 4).map(x => E.name(x[0])).join(', ')}.` : '', chart: { type: 'bars', data: sh.slice(0, 6).map((x, i) => ({ label: E.name(x[0]), v: Math.abs(x[1]), hot: !i })) }, go: toCard({ scope: 'WLD', tab: 'indicators' }), ask: 'Which economies are shrinking?' }; });
    add(() => { const t = col('g').sort((a, b) => b[1] - a[1]); return { id: 'fast', tag: 'Fastest', tone: 'up', text: `growth is forecast for ${E.name(t[0][0])} in ${CY}, the fastest of any economy`, val: n1(t[0][1]) + '%', title: `${E.name(t[0][0])} is the fastest-growing economy`, sub: `Next: ${t.slice(1, 4).map(x => `${E.name(x[0])} ${n1(x[1])}%`).join(', ')}.`, chart: { type: 'bars', data: t.slice(0, 6).map((x, i) => ({ label: E.name(x[0]), v: x[1], hot: !i })) }, go: () => { if (typeof APP !== 'undefined') APP.openCountry(t[0][0]); }, ask: 'Which economies are growing fastest?' }; });
    add(() => { const c = col('inf'), h = c.filter(x => x[1] >= 10).sort((a, b) => b[1] - a[1]); if (!h.length) return null; return { id: 'hiinf', tag: 'High inflation', tone: 'down', text: `economies face inflation of 10% or more in ${CY}`, val: String(h.length), title: `Prices are rising fastest in ${E.name(h[0][0])}`, sub: `${h.slice(0, 4).map(x => `${E.name(x[0])} ${K.num(x[1], 0)}%`).join(', ')}.`, go: toCard({ scope: 'WLD', tab: 'indicators' }), ask: 'Which countries have the highest inflation?' }; });
    add(() => { const a = E.imf('GGXWDG_NGDP', 'WEOWORLD', CY), b = E.imf('GGXWDG_NGDP', 'WEOWORLD', CY + 5); if (!ok(a) || !ok(b)) return null; return { id: 'debt', tag: 'Debt', tone: b > a ? 'warn' : 'up', text: `of world output is what governments owe, on its way to ${K.num(b, 0)}% by ${CY + 5}`, val: K.num(a, 0) + '%', title: b > a ? 'Government debt keeps climbing' : 'Government debt is easing', sub: 'IMF projections with current policies.', chart: { type: 'spark', data: E.imfS('GGXWDG_NGDP', 'WEOWORLD', 2000, CY + 5).map(p => p[1]) }, go: toCard({ scope: 'WLD', tab: 'models' }, 'The global outlook'), ask: 'Which countries owe the most?' }; });
    return out;
  }
  function find() { const g = wg(E.CY), g0 = wg(E.CY - 1); return `The world economy is on course to grow ${K.num(g, 1)}% in ${E.CY}, ${g > g0 + 0.05 ? 'faster than' : g < g0 - 0.05 ? 'slower than' : 'the same as'} last year`; }
  function reads() {
    const r = M.recession().models.classic, n = M.nowcast(), un = E.mSeries('UNRATE'), ut = E.mLast(un), wi = E.imf('PCPIPCH', 'WEOWORLD', E.CY), wi0 = E.imf('PCPIPCH', 'WEOWORLD', E.CY - 1);
    return [{ lab: `World inflation, ${E.CY}`, val: K.num(wi, 1) + '%', d: `${K.num(wi0, 1)}% the year before`, tone: wi <= wi0 ? 'up' : 'down', spark: E.imfS('PCPIPCH', 'WEOWORLD', 2005, E.CY).map(p => p[1]), go: toCard({ scope: 'WLD', tab: 'live' }) }, r && ok(r.pNow) ? { lab: 'US recession odds, 12 months', val: K.num(r.pNow * 100, 0) + '%', d: 'yield-curve model', tone: r.pNow > 0.3 ? 'down' : '', go: toCard({ scope: 'USA', tab: 'models' }, 'Will the US') } : null, n && ok(n.est) ? { lab: 'US growth this quarter', val: K.num(n.est, 1) + '%', d: `yearly rate, ${K.qLab(n.qNow)}`, go: toCard({ scope: 'USA', tab: 'models' }, 'What is moving') } : null, { lab: 'US unemployment', val: K.num(E.mAt(un, ut), 1) + '%', d: `${sg(E.mAt(un, ut) - E.mAt(un, ut - 12), 1, ' pts')} in a year`, tone: E.mAt(un, ut) > E.mAt(un, ut - 12) ? 'down' : 'up', spark: un.v.slice(-120), go: toCard({ scope: 'USA', tab: 'live' }) }].filter(Boolean);
  }

  /* ---------------- globe ---------------- */
  const METRICS = [['g', 'Growth'], ['inf', 'Inflation'], ['unemp', 'Unemployment'], ['debt', 'Gov. debt']];
  let geo = null;
  function land() {
    if (geo) return geo;
    const bin = atob(GLOBE_GEO.land), n = bin.length / 2, out = new Float32Array(n);
    for (let i = 0; i < n; i++) { let v = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8); if (v > 32767) v -= 65536; out[i] = v / 100; }
    return (geo = out);
  }
  function globeData(id) {
    const ind = E.indById(id); if (!ind) return null;
    const rows = E.COUNTRIES.map(c => ({ c, v: ind.get(c.iso), p: GLOBE_GEO.cent[c.iso] })).filter(x => ok(x.v) && x.p);
    const sorted = rows.map(x => x.v).sort((a, b) => a - b), med = sorted[Math.floor(sorted.length / 2)];
    const center = ind.div != null ? ind.div : med;
    const desc = rows.slice().sort((a, b) => (ind.good === -1 ? a.v - b.v : b.v - a.v));
    const rank = new Map(desc.map((x, i) => [x.c.iso, i + 1]));
    const fmt = v => ind.fmt ? ind.fmt(v) : (ind.unit === '%' ? sg(v, ind.d ?? 1, '%') : K.num(v, ind.d ?? 1) + (ind.unit || ''));
    const good = ind.good || 0, blue = '#5cc8ff', coral = '#ff7a59';
    return {
      land: land(),
      countries: rows.map(x => ({ iso: x.c.iso, name: x.c.name || E.name(x.c.iso), lat: x.p[0], lon: x.p[1], value: x.v, text: id === 'debt' || id === 'unemp' ? K.num(x.v, ind.d ?? 0) + '%' : fmt(x.v), rank: good ? rank.get(x.c.iso) : null, of: rows.length })),
      metric: { label: ind.lab + (good ? (good > 0 ? ', rank 1 = highest' : ', rank 1 = lowest') : ''), center, pos: good < 0 ? coral : blue, neg: good < 0 ? blue : coral }
    };
  }
  let ctl = null, cur = 'g', fig = null, busy = false;
  function caption(id) {
    const ind = E.indById(id), cap = fig && fig.querySelector('.m3-cap'); if (!cap || !ind) return;
    cap.innerHTML = `<b>${esc(ind.lab)}</b><span>${ind.div != null ? (ind.div === 0 ? 'Spikes rise from zero' : `Spikes rise from the ${K.num(ind.div, 1)}% target`) : 'Spikes rise from the median economy'}. ${ind.good < 0 ? 'Coral is worse, blue is better' : ind.good > 0 ? 'Blue is stronger, coral is weaker' : 'Blue is above, coral is below'}.</span>`;
  }
  /* the globe is built once and moves with the page, so changing tabs never restarts it */
  function place(main, st) {
    if (st.tab !== 'live' || !['WLD', 'USA'].includes(st.scope)) return; const first = main.querySelector('.tiles'); if (!first) return;
    if (!fig) { fig = document.createElement('section'); fig.className = 'stage3 px3d'; fig.id = 'mast3d'; fig.setAttribute('aria-label', '3D globe: one indicator for every economy'); fig.innerHTML = '<div class="m3-cap"></div><div class="px3d-fallback">Loading the globe</div>'; }
    first.after(fig); caption(cur); if (!ctl && !busy) { busy = true; PX3D.idle(mount3d); }
  }
  async function mount3d() {
    try {
      const cs = getComputedStyle(document.documentElement);
      ctl = await PX3D.mount(fig, 'globe', globeData(cur), { bg: '#07262c', accent: cs.getPropertyValue('--ad').trim() || '#56d3c3', centerLon: -40, onPick: c => { if (c && c.iso) APP.openCountry(c.iso); } });
      PX3D.motionToggle(fig, ctl);
      const chips = document.createElement('div'); chips.className = 'm3-chips'; chips.setAttribute('role', 'group'); chips.setAttribute('aria-label', 'Globe indicator');
      chips.innerHTML = METRICS.map(([id, l]) => `<button type="button" data-gm="${id}" aria-pressed="${id === cur}">${esc(l)}</button>`).join('');
      chips.addEventListener('click', e => { const b = e.target.closest('[data-gm]'); if (!b) return; cur = b.dataset.gm; chips.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.gm === cur))); caption(cur); ctl.update(globeData(cur)); });
      fig.appendChild(chips); caption(cur); fig.classList.add('on');
    } catch (e) { fig.classList.add('off'); }
  }
  function init() {
    const L = insights(), ask = q => CH.open(q);
    SUITE.find(find()); SUITE.readings(reads()); REEL.set(L, 'econ');
    INS.mount({ parent: document.getElementById('agTick'), ask }); INS.set(L.map((x, i) => ({ id: x.id, tag: x.tag, tone: x.tone, text: x.title, val: String(x.val), go: () => REEL.open(REEL.items, i) })));
    try { localStorage.setItem('atlas-ins-econ', JSON.stringify({ t: Date.now(), items: L.map(({ id, tag, tone, text, val, ask: a, title, sub, chart }) => ({ id, tag, tone, text, val, ask: a, title, sub, chart })) })); } catch (e) { /* storage unavailable */ }
    PAPP.init({ sw: 'sw.js', scope: '/probable-atlas/', host: '#agActs', before: document.getElementById('themeBtn'), name: 'Probable Atlas' }); PAPP.ask(ask);
  }
  return { init, insights, find, reads, place, globeData };
})();
