/* Probable Atlas, Economics: app shell (routing, scope, module nav, country drawer, events). */
const TABS = [['live', 'Now'], ['news', 'News'], ['indicators', 'Explore'], ['models', 'Forecasts'], ['whatif', 'What if'], ['recs', 'What works'], ['learn', 'Learn'], ['history', 'History'], ['how', 'How it works']];
const STATE = K.store('atlas-econ-v1', { scope: 'WLD', tab: 'live', mapInd: 'g', indGrp: 'Growth & size', indFilter: 'top40', usSeries: 'UNRATE', usRange: '10', cSeries: 'imf:NGDP_RPCH', recModel: 'classic', wiIso: 'CHN' }, ['tab', 'scope', 'mapInd', 'indGrp', 'indFilter', 'usRange', 'recModel', 'usSeries', 'cSeries', 'wiIso']);

const APP = (() => {
  const { $, $$, esc, ok, num, pct, sgn } = K;
  function header() {
    $('#tabs').innerHTML = TABS.map(([k, l]) => `<button type="button" role="tab" id="tab-${k}" data-tab="${k}" aria-selected="${STATE.tab === k}" aria-controls="main">${esc(l)}</button>`).join('');
    const opts = E.COUNTRIES.filter(c => c.gdp).map(c => [c.iso, c.name]).sort((a, b) => a[1].localeCompare(b[1]));
    $('#countrySel').innerHTML = `<option value="">Any country</option>` + opts.map(([i, n]) => `<option value="${i}">${esc(n)}</option>`).join('');
    const st = E.ST || {}, fetched = st.fetched_at || E.W.fetched_at, snap = SUITE.SNAP;
    $('#fresh').innerHTML = `<span><span class="dot"></span>${snap ? 'Saved copy from ' + esc(K.isoLab((fetched || '').slice(0, 10))) : 'Refreshed ' + esc(K.ago(fetched))}. ${esc(EX.vshort())}</span>`;
    $('#footVer').textContent = snap ? 'This copy runs on saved data. The live version refreshes twice a day at bsilva87921.github.io/probable-atlas/' : 'Refreshed automatically twice a day.';
  }
  function syncScopeUI() {
    $$('#scopeSeg [data-scope]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scope === STATE.scope)));
    $('#countrySel').value = STATE.scope !== 'WLD' && STATE.scope !== 'USA' ? STATE.scope : '';
    $$('#tabs [data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === STATE.tab)));
    const lab = STATE.scope === 'WLD' ? 'World' : E.name(STATE.scope);
    document.title = `Probable Atlas Economics${STATE.scope === 'WLD' ? '' : ': ' + lab}`; SUITE.syncTab(STATE.tab);
  }
  /* one country at a time (atlas-country.js): the same tools as in the other subjects, fed from the IMF's and the World Bank's tables */
  const CODES = [['growth', 'imf', 'NGDP_RPCH', 'Growth of the economy', '%', 1], ['gdppc', 'imf', 'NGDPDPC', 'GDP per person', '$', 1], ['ppppc', 'imf', 'PPPPC', 'GDP per person, adjusted for prices', '$', 1], ['inf', 'imf', 'PCPIPCH', 'Inflation', '%', -1], ['unemp', 'imf', 'LUR', 'Unemployment', '%', -1], ['debt', 'imf', 'GGXWDG_NGDP', 'Government debt, share of GDP', '%', -1], ['bal', 'imf', 'GGXCNL_NGDP', 'Budget balance, share of GDP', '%', 1], ['gdp', 'imf', 'NGDPD', 'Size of the economy', '$', 0, 1e9], ['share', 'imf', 'PPPSH', 'Share of the world economy', '%', 0], ['ca', 'imf', 'BCA_NGDPD', 'Current account, share of GDP', '%', 0], ['youth', 'wb', 'SL.UEM.1524.ZS', 'Unemployment, ages 15 to 24', '%', -1], ['lfp', 'wb', 'SL.TLF.CACT.ZS', 'Adults who work or look for work', '%', 1], ['flfp', 'wb', 'SL.TLF.CACT.FE.ZS', 'Women who work or look for work', '%', 1], ['inv', 'wb', 'NE.GDI.TOTL.ZS', 'Investment, share of GDP', '%', 1], ['sav', 'wb', 'NY.GNS.ICTR.ZS', 'Savings, share of GDP', '%', 1], ['trade', 'wb', 'NE.TRD.GNFS.ZS', 'Trade, share of GDP', '%', 0], ['fdi', 'wb', 'BX.KLT.DINV.WD.GD.ZS', 'Foreign investment coming in, share of GDP', '%', 1], ['tax', 'wb', 'GC.TAX.TOTL.GD.ZS', 'Tax revenue, share of GDP', '%', 0], ['manuf', 'wb', 'NV.IND.MANF.ZS', 'Manufacturing, share of GDP', '%', 0], ['rd', 'wb', 'GB.XPD.RSDV.GD.ZS', 'R&D spending, share of GDP', '%', 1], ['tert', 'wb', 'SE.TER.ENRR', 'College enrollment', '% gross', 1], ['net', 'wb', 'IT.NET.USER.ZS', 'Internet users, share of people', '%', 1], ['gini', 'wb', 'SI.POV.GINI', 'Gini index', '0–100', -1], ['pov', 'wb', 'SI.POV.DDAY', 'Extreme poverty, share of people', '%', -1], ['life', 'wb', 'SP.DYN.LE00.IN', 'Life expectancy', 'years', 1]];
  /* seven of them live in other subjects of the data hub; the glossary knows the rest by their official names */
  const AT = { tax: 'pol.tax', rd: 'tech.rd', tert: 'tech.tert', net: 'tech.net', gini: 'wealth.gini', pov: 'wealth.pov3', life: 'health.le' };
  const SAY = { growth: ['econ', 'Real GDP growth (IMF)'], gdppc: ['econ', 'GDP per capita (IMF)'], ppppc: ['econ', 'GDP per capita, PPP (IMF)'], inf: ['econ', 'Inflation, average consumer prices (IMF)'], unemp: ['econ', 'Unemployment rate (IMF)'], debt: ['econ', 'Government gross debt (IMF)'], bal: ['econ', 'Government net lending/borrowing (IMF)'], gdp: ['econ', 'GDP (IMF)'], share: ['econ', 'Share of world GDP, PPP (IMF)'], ca: ['econ', 'Current account balance (IMF)'], youth: ['econ', 'Youth unemployment'], lfp: ['econ', 'Labor force participation'], flfp: ['econ', 'Female labor force participation'], inv: ['econ', 'Investment'], sav: ['econ', 'Gross savings'], trade: ['econ', 'Trade (exports plus imports)'], fdi: ['econ', 'FDI net inflows'], tax: ['pol', 'Tax revenue, share of GDP'], manuf: ['econ', 'Manufacturing output'], rd: ['tech', 'R&D spending, share of GDP'], tert: ['tech', 'Tertiary enrollment'], net: ['tech', 'Internet users, share of people'], gini: ['wealth', 'Gini index'], pov: ['wealth', 'Living on less than $3 a day'], life: ['health', 'Life expectancy'] };
  function countryTools() {
    const c = {}, good = {}, code = {}; for (const [id, b, k, n, u, g, m] of CODES) { const t = E.W[b][k]; if (!t) continue; const d = {}; for (const i in t.d) { const a = t.d[i].slice(0, E.CY - t.y0 + 1); d[i === 'WEOWORLD' ? 'WLD' : i] = m ? a.map(v => ok(v) ? v * m : v) : a; } c[id] = { n, u, s: b, y0: t.y0, d }; good[id] = g; code[id] = k; }
    const ct = { WLD: ['World'] }; E.COUNTRIES.forEach(q => { const p = E.imf('LP', q.iso, E.CY); ct[q.iso] = [q.name, q.region, q.inc, null, null, ok(p) ? p * 1e6 : E.wbLatest('SP.POP.TOTL', q.iso).v, E.imf('NGDPDPC', q.iso, E.CY) || E.wbLatest('NY.GDP.PCAP.CD', q.iso).v]; });
    const D = ATL.makeData({ c, s: {}, src: { imf: { n: `International Monetary Fund, ${E.VINT}`, u: 'https://www.imf.org/en/Publications/WEO' }, wb: { n: 'World Bank, World Development Indicators', u: 'https://datatopics.worldbank.org/world-development-indicators/' } } }, ct);
    CTY.use({ k: 'econ', list: Object.keys(c).map(i => D.c(i)), name: D.name, isos: E.COUNTRIES.filter(q => q.gdp).map(q => q.iso), pop: D.pop, gdp: D.gdp, good, src: D.src, first: 'growth', year: E.CY, a: STATE.scope === 'WLD' ? '' : STATE.scope, hub: p => AT[p.id] || 'econ.' + code[p.id], def: p => SAY[p.id] || ['econ', p.n],
      show: () => { go({ tab: 'indicators' }); setTimeout(() => { const x = document.getElementById('cyTime'); if (x) x.scrollIntoView({ block: 'start' }); }, 420); }, onA: i => { if (STATE.scope !== 'WLD' && STATE.scope !== i) go({ scope: i }, true); } });
  }
  const cty = t => { if (typeof CTY === 'undefined' || !CTY.ready) return ''; if (STATE.scope !== 'WLD') CTY.at(STATE.scope); return CTY.tab(t); };
  function render(keepScroll) {
    const main = $('#main');
    if (STATE.scope !== 'WLD' && !E.BYISO[STATE.scope]) STATE.scope = 'WLD';
    syncScopeUI();
    let html = '';
    try {
      html = STATE.tab === 'live' ? V.live(STATE) : STATE.tab === 'news' ? VID.section('econ', 'news') + '<div id="newsHost"></div>' : STATE.tab === 'learn' ? LUI.tab('econ') : STATE.tab === 'indicators' ? cty('explore') + VI.view(STATE) : STATE.tab === 'models' ? VM.view(STATE) + cty('models') : STATE.tab === 'whatif' ? VW.view(STATE) + cty('whatif') : STATE.tab === 'recs' ? VR.view(STATE) : STATE.tab === 'history' ? VH.view(STATE) : VH.how();
    } catch (e) { console.error(e); html = `<div class="card empty">Something went wrong building this view (${esc(e.message)}). Try another tab or scope.</div>`; }
    main.innerHTML = html;
    C.mount(main); C.gc(); T.gc();
    if (typeof EX !== 'undefined') { try { EX.after(main, STATE, keepScroll); } catch (e) { console.error(e); } }
    if (!keepScroll) SUITE.toTop();
    STATE.save();
    if (typeof CH !== 'undefined') CH.context(STATE);
  }
  /* ---------------- country profile drawer ---------------- */
  function openCountry(iso) {
    if (!E.BYISO[iso]) return;
    const c = E.BYISO[iso], ind = id => E.indById(id), v = id => ind(id).get(iso);
    const rk = M.growth().risk(iso), fan = M.growth().fan(iso), am = M.archetypes().byIso[iso];
    const hist = E.imfS('NGDP_RPCH', iso, 2000, E.CY + 5);
    const chart = fan ? C.line({ series: [{ name: 'Growth', pts: hist, color: 'var(--s1)', width: 2, projFrom: E.VYEAR - 0.5 }, { name: 'World', pts: E.imfS('NGDP_RPCH', 'WEOWORLD', 2000, E.CY + 5), color: 'var(--s3)', width: 1.4, dash: '4 3' }], bands: [{ lo: fan.years.map((y, k) => [y, fan.p10[k]]), hi: fan.years.map((y, k) => [y, fan.p90[k]]), name: '80% range', color: 'var(--s1)', op: 0.14 }], h: 220, projFrom: E.VYEAR - 0.5, projLabel: 'IMF projection', yFmt: x => num(x, 0) + '%', tipX: x => String(Math.round(x)), aria: 'Growth history and outlook' }) : '';
    const recs = VR.recsFor(iso).slice(0, 3);
    const arch = am ? M.archetypes().names[am.c] : null;
    const tiles = [
      V.tile({ lab: `Growth ${E.CY}`, val: E.fmtInd(ind('g'), v('g')), sub: `${E.CY + 1}: ${E.fmtInd(ind('g1'), v('g1'))}` }),
      V.tile({ lab: `Inflation ${E.CY}`, val: E.fmtInd(ind('inf'), v('inf')) }),
      V.tile({ lab: 'Unemployment', val: E.fmtInd(ind('unemp'), v('unemp')) }),
      V.tile({ lab: 'Government debt', val: E.fmtInd(ind('debt'), v('debt')), unit: 'GDP' }),
      V.tile({ lab: 'GDP per person', val: E.fmtInd(ind('gdppc'), v('gdppc')) }),
      V.tile({ lab: `Contraction risk ${E.CY + 1}`, val: rk && ok(rk.pN) ? pct(rk.pN * 100, 0) : '–' })
    ].join('');
    K.drawer.open(`<div class="dh"><div><h2 id="drTitle">${esc(c.name)}</h2><div class="meta">${esc(c.region)}, ${esc(c.inc)}, #${c.rank || '–'} by GDP${c.cap ? ', capital ' + esc(c.cap) : ''}</div></div><button type="button" class="x" data-close aria-label="Close">×</button></div>
      <div class="db"><div class="tiles">${tiles}</div>
      ${chart ? V.card('Growth since 2000 and outlook', 'IMF data; the band is 80% of simulated paths.', chart) : ''}
      ${V.card(`Versus ${c.inc.toLowerCase()} peers`, 'Percentile among peers; right is always stronger.', V.peerBars(iso))}
      ${arch ? `<div class="callout"><b>Archetype: ${esc(arch.name)}.</b> ${esc(arch.blurb)} Most similar: ${M.archetypes().nearest(iso, 4).map(x => V.clink(x.iso)).join(', ')}.</div>` : ''}
      ${recs.length ? `<div><div class="sec-h" style="margin-top:4px"><h2 style="font-size:18px">Top recommendations</h2></div>${R.list(recs)}</div>` : ''}
      <div class="pill-row"><button type="button" class="btn pri" data-scopeto="${iso}">Open ${esc(c.name)} in every tab</button><button type="button" class="btn" data-close>Close</button></div></div>`);
    C.mount($('#drawer'));
    if (typeof EX !== 'undefined') { try { EX.onCountry(iso); } catch (e) { console.error(e); } }
  }

  /* ---------------- events ---------------- */
  function go(patch, keepScroll) {
    const tabChange = (patch.tab && patch.tab !== STATE.tab) || (patch.scope && patch.scope !== STATE.scope);
    Object.assign(STATE, patch);
    if (tabChange) SUITE.swap(() => render(keepScroll)); else render(keepScroll);
  }
  function bind() {
    document.addEventListener('click', ev => {
      const t = ev.target;
      if (VW.onClick(ev)) return;
      const ask = t.closest('[data-ask]'); if (ask && typeof CH !== 'undefined') { ev.preventDefault(); K.drawer.close(); CH.open(ask.dataset.ask || ''); return; }
      const sc = t.closest('#scopeSeg [data-scope]'); if (sc) { go({ scope: sc.dataset.scope }); return; }
      const tb = t.closest('#tabs [data-tab]'); if (tb) { go({ tab: tb.dataset.tab }); tb.scrollIntoView({ block: 'nearest', inline: 'nearest' }); return; }
      const gt = t.closest('[data-goto]'); if (gt) { ev.preventDefault(); go({ tab: gt.dataset.goto, scope: gt.dataset.goto === 'models' && STATE.scope === 'WLD' ? 'USA' : STATE.scope }); return; }
      if (t.closest('[data-close]') || t.id === 'scrim') { K.drawer.close(); return; }
      const st = t.closest('[data-scopeto]'); if (st) { K.drawer.close(); go({ scope: st.dataset.scopeto }); return; }
      const cl = t.closest('[data-country]'); if (cl) { ev.preventDefault(); openCountry(cl.dataset.country); return; }
      const se = t.closest('[data-series]'); if (se && VI.SPEC[se.dataset.series]) { go({ scope: 'USA', tab: 'indicators', usSeries: se.dataset.series }); return; }
      const rr = t.closest('[data-usrange]'); if (rr) { go({ usRange: rr.dataset.usrange }, true); return; }
      const rm = t.closest('[data-recmodel]'); if (rm) { go({ recModel: rm.dataset.recmodel }, true); return; }
    });
    document.addEventListener('change', ev => {
      const t = ev.target;
      if (t.id === 'countrySel') { if (t.value) go({ scope: t.value }); return; }
      const map = { mapind: 'mapInd', indgrp: 'indGrp', indfilter: 'indFilter', usseries: 'usSeries', cseries: 'cSeries', wiiso: 'wiIso' };
      for (const [a, k] of Object.entries(map)) if (t.hasAttribute('data-' + a)) { go({ [k]: t.value }, true); return; }
    });
    document.addEventListener('input', ev => { if (ev.target.matches('[data-wi]')) VW.onInput(ev.target); });
    document.addEventListener('keydown', ev => {
      if (ev.key === 'Escape' && typeof CH !== 'undefined' && CH.isOpen()) { CH.close(); return; }
      if (ev.key === 'Escape' && K.drawer.isOpen) { K.drawer.close(); return; }
      if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('[data-country][tabindex],[data-series][tabindex],tr[data-country],tr[data-series]')) { ev.preventDefault(); ev.target.click(); }
      if (ev.key === 'Tab' && K.drawer.isOpen) { const f = $$('#drawer button, #drawer a, #drawer select, #drawer [tabindex]'); if (!f.length) return; const a = f[0], b = f[f.length - 1]; if (ev.shiftKey && document.activeElement === a) { ev.preventDefault(); b.focus(); } else if (!ev.shiftKey && document.activeElement === b) { ev.preventDefault(); a.focus(); } }
      if (ev.target.matches('#tabs [data-tab]') && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) { const i = TABS.findIndex(x => x[0] === STATE.tab), j = (i + (ev.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length; go({ tab: TABS[j][0] }); $('#tab-' + TABS[j][0]).focus(); }
    });
    document.addEventListener('atlas:country', ev => openCountry(ev.detail));
    $('#scrim').addEventListener('click', () => K.drawer.close());
  }
  function hashRoute() {
    if (NAV.want) { STATE.tab = NAV.want.tab; STATE.scope = NAV.want.scope ? NAV.want.scope.toUpperCase() : 'WLD'; return; }   /* a link to one card */
    const h = (location.hash || '').replace('#', '').trim();
    if (!h) return;
    const tab = TABS.find(t => t[0] === h.toLowerCase()); if (tab) { STATE.tab = tab[0]; return; }
    const up = h.toUpperCase(); if (up === 'WLD' || up === 'WORLD') STATE.scope = 'WLD'; else if (E.BYISO[up]) STATE.scope = up;
  }
  async function start() {
    SUITE.mount('econ', { tabs: TABS, onTab: (t, x) => go(Object.assign({ tab: t }, x || {})), state: () => ({ scope: STATE.scope }), onPlace: w => { const scope = w.scope ? w.scope.toUpperCase() : 'WLD'; if (w.tab !== STATE.tab || scope !== STATE.scope) go({ tab: w.tab, scope }); } }); U.theme(); C.init(); T.init(); bind();
    REEL.mount('#agReel', { title: 'Insights', lede: 'What stands out in the data today.' });
    try { await E.load(); } catch (e) { console.error(e); $('#main').innerHTML = `<div class="card empty">The data did not load. Check your connection, then <button type="button" class="lk" onclick="location.reload()">try again</button>.</div>`; $('#fresh').textContent = 'Data did not load'; $('#agReads').hidden = true; return; }
    E.buildCatalog(); header(); hashRoute();
    CH.init(GUIDEA.wrap('econ', ECHAT.adapter(), { can: 'any of 190 economies, the US recession and inflation models, forecasts and what-if scenarios', own: q => !!ECHAT.indicatorOf(q) || ECHAT.scenario(q), foot: 'Answers come from World Bank, IMF and Federal Reserve data and the models on this page.' }), STATE);
    try { FX.init(STATE); } catch (e) { console.error(e); }
    try { EX.init(STATE); } catch (e) { console.error(e); }
    try { countryTools(); } catch (e) { console.error(e); }
    render(true); SUITE.landed(STATE.tab);
  }
  return { start, render, openCountry, go };
})();
document.addEventListener('DOMContentLoaded', () => APP.start());
