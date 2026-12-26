/* Probable Atlas, Finance: the insights for the reel and the header (from live prices and the module's models), the four headline
   readings, and the 3D skyline of today's moves. */
const FX = (() => {
  const { esc } = K;
  const ok = v => v != null && isFinite(v);
  const sg = (v, d, u) => (v > 0 ? '+' : v < 0 ? '−' : '') + K.num(Math.abs(v), d) + (u || '');
  const toCard = (tab, title) => () => { if (typeof APP === 'undefined') return; APP.go({ tab }); if (title) setTimeout(() => { const h = [...document.querySelectorAll('#main h2, #main h3')].find(x => x.textContent.trim().toLowerCase().startsWith(title.toLowerCase())); if (h) (h.closest('.card') || h).scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120); };
  const spark = (id, n = 130) => { const s = F.ser(id); if (!s) return null; const d = []; for (let i = Math.max(s.s, s.e - n); i <= s.e; i++) if (ok(s.v[i])) d.push(s.v[i]); return d.length > 2 ? d : null; }, open = id => () => { if (typeof FV !== 'undefined') FV.openAsset(id); };
  function insights() {
    const out = [], add = f => { try { const x = f(); if (x && !/NaN|undefined/.test(x.text + x.val)) out.push(x); } catch (e) { console.warn('insight', e.message); } };
    add(() => { const q = F.quote('^GSPC'), y = F.ytd('^GSPC'), dd = F.drawdown('^GSPC'), rec = !(dd && dd.dd < -0.5); return { id: 'spx', tag: 'S&P 500', tone: q.pct >= 0 ? 'up' : 'down', text: `is how the S&P 500 moved on ${K.isoLab(q.date)}, to ${K.num(q.last, 0)}`, val: sg(q.pct, 2, '%'), title: rec ? 'US stocks are at a record' : `US stocks are ${K.num(-dd.dd, 1)}% below their record`, sub: `${sg(y, 1, '%')} this year.`, chart: { type: 'spark', data: spark('^GSPC') }, go: open('^GSPC'), ask: 'How is the S&P 500 doing, and what are the risks?' }; });
    add(() => { const rg = FM.regime(), p = rg.now[rg.state], n = rg.names[rg.state].toLowerCase(); return { id: 'regime', tag: 'Market mood', tone: rg.state === 0 ? 'up' : rg.state === 2 ? 'down' : 'warn', text: `is how sure the model is that this is a ${n} market`, val: K.num(p * 100, 0) + '%', title: `The market looks ${n}`, sub: 'A model sorts every week since 1990 into three kinds: calm, choppy and stressed.', chart: { type: 'ring', p }, go: toCard('models', 'Market regimes'), ask: 'What does the regime model say right now?' }; });
    add(() => { const d = FM.dd10(); if (!d.now) return null; const hi = d.now.p > d.baseRate * 1.25; return { id: 'corr', tag: 'Correction risk', tone: hi ? 'down' : '', text: `is the chance of a 10% fall in US stocks within six months. The usual rate is ${K.num(d.baseRate * 100, 0)}%`, val: K.num(d.now.p * 100, 0) + '%', title: hi ? 'A correction is more likely than usual' : 'Correction risk is about normal', sub: 'This model has modest skill, so treat it as a lean, not a call.', chart: { type: 'ring', p: d.now.p }, go: toCard('models', 'Correction and bear-market risk'), ask: 'Is a correction likely?' }; });
    add(() => { const v = F.lastVal('^VIX'), vm = FM.volModel(); return { id: 'vol', tag: 'Swings', tone: v >= 22 ? 'warn' : '', text: 'is the size of a normal daily move in US stocks now, according to the volatility model', val: '±' + K.num(vm.sdDay, 1) + '%', title: v >= 25 ? 'Markets are jumpy' : v >= 18 ? 'Swings are a little larger than usual' : 'Markets are quiet', sub: `The VIX, which measures fear in option prices, is ${K.num(v, 1)}.`, chart: { type: 'spark', data: spark('^VIX', 252) }, go: toCard('models', 'Volatility and value-at-risk'), ask: 'How volatile are markets right now?' }; });
    add(() => { const s10 = F.lastVal('DGS10'), s3 = F.lastVal('DGS3MO'); if (!ok(s10) || !ok(s3)) return null; const d = s10 - s3; return { id: 'curve', tag: 'Interest rates', tone: d < 0 ? 'down' : '', text: `is what the US pays to borrow for ten years, against ${K.num(s3, 2)}% for three months`, val: K.num(s10, 2) + '%', title: d < 0 ? 'Short rates are above long rates, a recession sign' : 'Long rates are above short rates, as in normal times', sub: `The gap is ${sg(d, 2, ' points')}.`, chart: { type: 'spark', data: spark('DGS10', 500) }, go: toCard('markets', 'Yield curve'), ask: 'What is the yield curve saying?' }; });
    add(() => { const ap = FM.appetite(); if (!ok(ap.now)) return null; return { id: 'appetite', tag: 'Risk appetite', tone: ap.now < 30 ? 'down' : ap.now > 70 ? 'up' : '', text: 'of 100 is how willing investors are to take risk, from six market readings', val: K.num(ap.now, 0), title: `Investors look ${({ 'extreme fear': 'very fearful', fear: 'fearful', neutral: 'neutral', greed: 'greedy', 'extreme greed': 'very greedy' })[ap.label.toLowerCase()] || ap.label.toLowerCase()}`, sub: '0 is extreme fear and 100 is extreme greed.', chart: { type: 'scale', v: ap.now, lo: 0, hi: 100, loT: 'Fear', hiT: 'Greed' }, go: toCard('models', 'Risk appetite gauge'), ask: 'What does the risk appetite gauge measure?' }; });
    add(() => { const cp = FM.cape(); if (!cp) return null; return { id: 'cape', tag: 'Valuation', tone: cp.pctile > 90 ? 'warn' : '', text: 'a year after inflation is what past prices like today\'s led to over the next ten years', val: K.num(cp.fc, 1) + '%', title: `US stocks cost more than in ${K.num(cp.pctile, 0)}% of months since 1881`, sub: `Price against ten years of profits (CAPE): ${K.num(cp.last.cape, 1)}.`, chart: { type: 'scale', v: cp.pctile, lo: 0, hi: 100, loT: 'Cheap', hiT: 'Expensive' }, go: toCard('models', 'Long-run expected returns'), ask: 'Are stocks overvalued?' }; });
    add(() => { const ids = F.GROUPS.flatMap(([g]) => F.assets(g)).filter(id => F.ser(id) && F.ser(id).log && F.ser(id).cls !== 'vol'), mv = ids.map(id => ({ id, q: F.quote(id) })).filter(x => x.q && ok(x.q.pct)).sort((a, b) => Math.abs(b.q.pct) - Math.abs(a.q.pct)); if (!mv[0] || Math.abs(mv[0].q.pct) < 1) return null; const m = mv[0]; return { id: 'mover', tag: 'Biggest mover', tone: m.q.pct >= 0 ? 'up' : 'down', text: `is how much ${F.short(m.id)} moved on ${K.isoLab(m.q.date)}, the most of ${ids.length} markets`, val: sg(m.q.pct, 1, '%'), title: `${F.short(m.id)} moved the most`, sub: `Next: ${mv.slice(1, 4).map(x => `${F.short(x.id)} ${sg(x.q.pct, 1, '%')}`).join(', ')}.`, chart: { type: 'spark', data: spark(m.id) }, go: open(m.id), ask: `Why did ${F.short(m.id)} move so much?` }; });
    return out;
  }
  function find() { const q = F.quote('^GSPC'), y = F.ytd('^GSPC'), dd = F.drawdown('^GSPC'); return `US stocks are ${y >= 0 ? 'up' : 'down'} ${K.num(Math.abs(y), 0)}% this year and ${dd && dd.dd < -0.5 ? `${K.num(-dd.dd, 1)}% below their record` : 'at a record high'}`; }
  function reads() {
    const pr = (id, l) => { const q = F.quote(id); return q ? { lab: l || F.short(id), val: F.fmtLevel(id, q.last), d: `${sg(q.pct, 2, '%')} on ${K.isoLab(q.date).replace(/, \d{4}$/, '')}`, tone: q.pct >= 0 ? 'up' : 'down', spark: spark(id), go: open(id) } : null; }, q10 = F.quote('DGS10');
    return [pr('^GSPC'), pr('^IXIC'), q10 ? { lab: '10-year Treasury', val: K.num(q10.last, 2) + '%', d: `${sg(q10.chg * 100, 0, ' bp')} on ${K.isoLab(q10.date).replace(/, \d{4}$/, '')}`, spark: spark('DGS10'), go: open('DGS10') } : null, pr('BTC-USD')].filter(Boolean);
  }
  // monthly Treasury curve since 1990 for the 3D terrain
  function surfaceData() {
    const me = F.monthEnds(), ids = FV.MAT.map(m => m[0]), NM = { '1M': '1-month', '3M': '3-month', '6M': '6-month', '1Y': '1-year', '2Y': '2-year', '3Y': '3-year', '5Y': '5-year', '7Y': '7-year', '10Y': '10-year', '20Y': '20-year', '30Y': '30-year' };
    const z = [];
    me.ix.forEach(i => { for (const id of ids) { let v = NaN; for (let j = i; j >= Math.max(0, i - 25) && !ok(v); j--) v = F.at(id, j); z.push(ok(v) ? v : NaN); } });
    return { dates: me.keys, mats: FV.MLAB.map(l => ({ label: l, name: NM[l] || l })), z };
  }
  // today's move in the major markets for the 3D skyline (core = shown on narrow screens)
  // [id, label, name, group, tier (1 always shown, 2 from 9 towers, 3 from 12), in the 6-tower phone set]
  const SKY = [['^GSPC', 'S&P 500', 'S&P 500', 'Stocks', 1, 1], ['^IXIC', 'Nasdaq', 'Nasdaq Composite', 'Stocks', 1, 1], ['^DJI', 'Dow', 'Dow Jones Industrial Average', 'Stocks', 3, 0], ['^RUT', 'Russell', 'Russell 2000 (small caps)', 'Stocks', 1, 0],
    ['^STOXX50E', 'Europe', 'Euro Stoxx 50', 'World', 3, 0], ['^N225', 'Japan', 'Nikkei 225', 'World', 3, 0], ['DGS10', '10-yr', '10-year Treasury yield', 'Rates', 1, 1], ['DX-Y.NYB', 'Dollar', 'US dollar index (DXY)', 'Dollar', 1, 0],
    ['GC=F', 'Gold', 'Gold futures', 'Commodities', 1, 1], ['CL=F', 'Oil', 'WTI crude oil futures', 'Commodities', 1, 1], ['BTC-USD', 'Bitcoin', 'Bitcoin', 'Crypto', 1, 1], ['^VIX', 'VIX', 'VIX volatility index (fear gauge)', 'Fear', 2, 0]];
  function skylineData() {
    const items = [];
    for (const [id, short, name, grp, tier, core6] of SKY) {
      if (!F.has(id)) continue;
      const q = F.quote(id), sr = F.ser(id); if (!q || !sr) continue;
      if (sr.log) {
        if (!ok(q.pct)) continue;
        const m1 = F.chg(id, 21), ytd = F.ytd(id);
        items.push({ id, short, name, grp, tier, core6: !!core6, v: q.pct, label: sg(q.pct, 1, '%'), exact: sg(q.pct, 2, '%'), last: `${F.fmtLevel(id, q.last)}, ${K.isoLab(q.date)}`, sub: `1 month ${ok(m1) ? sg(m1, 1, '%') : '–'}, this year ${ok(ytd) ? sg(ytd, 1, '%') : '–'}` });
      } else {
        if (!ok(q.chg)) continue;
        const bp = q.chg * 100, m1 = F.chg(id, 21);
        items.push({ id, short, name, grp, tier, core6: !!core6, v: bp / 10, label: sg(bp, 0, ' bp'), last: `${K.num(q.last, 2)}%, ${K.isoLab(q.date)}`, sub: `1 month ${ok(m1) ? sg(m1 * 100, 0, ' bp') : '–'}, a 1% tower = 10 bp` });
      }
    }
    return { items };
  }
  let ctl = null, fig = null, busy = false;
  /* the skyline is built once and moves with the page, so changing tabs never restarts it */
  function place(main, st) {
    if (st.tab !== 'live') return; const at = main.querySelector('.read') || main.firstElementChild; if (!at) return;
    if (!fig) { fig = document.createElement('section'); fig.className = 'stage3 skyl'; fig.id = 'mast3d'; fig.setAttribute('aria-label', '3D skyline of today\'s moves across the markets'); fig.innerHTML = '<div class="m3-cap"><b>Today across the markets</b><span>Each tower is one market. Taller means a bigger move, green is up and red is down. Tap one for its chart.</span></div><div class="px3d sky-host"><div class="px3d-fallback">Loading the skyline</div></div>'; }
    at.after(fig); if (!ctl && !busy) { busy = true; PX3D.idle(mount3d); }
  }
  async function mount3d() {
    try {
      ctl = await PX3D.mount(fig.querySelector('.sky-host'), 'skyline', skylineData(), { bg: '#101a2b', accent: getComputedStyle(document.documentElement).getPropertyValue('--ad').trim() || '#b1c6e2', onPick: d => { if (d && d.id) { if (window.HAPTIC) HAPTIC.tap(); FV.openAsset(d.id); } } });
      PX3D.motionToggle(fig, ctl); fig.classList.add('on');
    } catch (e) { fig.classList.add('off'); }
  }
  function init() {
    const L = insights(), ask = q => CH.open(q);
    SUITE.find(find()); SUITE.readings(reads()); REEL.set(L, 'fin');
    INS.mount({ parent: document.getElementById('agTick'), ask }); INS.set(L.map((x, i) => ({ id: x.id, tag: x.tag, tone: x.tone, text: x.title, val: String(x.val), go: () => REEL.open(REEL.items, i) })));
    try { localStorage.setItem('atlas-ins-fin', JSON.stringify({ t: Date.now(), items: L.map(({ id, tag, tone, text, val, ask: a, title, sub, chart }) => ({ id, tag, tone, text, val, ask: a, title, sub, chart })) })); } catch (e) { /* storage unavailable */ }
    PAPP.init({ sw: '../sw.js', scope: '/probable-atlas/', host: '#agActs', before: document.getElementById('themeBtn'), name: 'Probable Atlas' }); PAPP.ask(ask);
  }
  return { init, insights, find, reads, place, surfaceData, skylineData, get ctl() { return ctl; } };
})();
