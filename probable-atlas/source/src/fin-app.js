/* Probable Atlas, Finance: app shell (tabs, module nav, asset drawer, events, theme, chat hookup). */
const TABS = [['live', 'Now'], ['news', 'News'], ['any', 'Any stock'], ['markets', 'Markets'], ['models', 'Forecasts'], ['whatif', 'What if'], ['recs', 'What works'], ['learn', 'Learn'], ['history', 'History'], ['how', 'How it works']];
const STATE = K.store('atlas-fin-v1', { tab: 'live', focus: '^GSPC', cmp: [], range: '5Y', mview: 'price', logY: true, sectPer: 'm1', cwin: '156', cback: 0, rHorizon: 'long', rRisk: 'med', hFrom: '1980', mAll: '0', lab: null, any: null }, ['any', 'tab', 'focus', 'cmp', 'range', 'mview', 'logY', 'sectPer', 'cwin', 'rHorizon', 'rRisk', 'hFrom', 'lab']);

const HAS_CH = () => typeof CH !== 'undefined';
const APP = (() => {
  const { $, $$, esc } = K;
  function header() {
    $('#tabs').innerHTML = TABS.map(([k, l]) => `<button type="button" role="tab" id="tab-${k}" data-tab="${k}" aria-selected="${STATE.tab === k}" aria-controls="main">${esc(l)}</button>`).join('');
    $('#assetSel').innerHTML = `<option value="">Any stock, market or rate</option><option value="__find">Search every stock, fund and coin…</option>` + VMK.assetOptions().filter(o => o.group).map(o => `<optgroup label="${esc(o.group)}">${o.items.map(([v, l]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('')}</optgroup>`).join('');
    const i = F.info(), snap = SUITE.SNAP;
    $('#fresh').innerHTML = `<span><span class="dot"></span>${snap ? 'Saved copy from ' + esc(K.isoLab((i.fetched || '').slice(0, 10))) : 'Refreshed ' + esc(K.ago(i.fetched))}. Prices through ${esc(K.isoLab(F.CAL[F.N - 1]))}</span>`;
    $('#footVer').textContent = snap ? 'This copy runs on saved data. The live version refreshes during US trading hours at bsilva87921.github.io/probable-atlas/finance/' : 'Refreshed automatically during US trading hours.';
  }
  function render(keepScroll) {
    const main = $('#main');
    $$('#tabs [data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === STATE.tab)));
    document.title = `Probable Atlas Finance${STATE.tab === 'live' ? '' : ': ' + TABS.find(t => t[0] === STATE.tab)[1]}`; SUITE.syncTab(STATE.tab);
    let html = '';
    try {
      html = STATE.tab === 'live' ? FV.live(STATE) : STATE.tab === 'news' ? VID.section('fin', 'news') + '<div id="newsHost"></div>' : STATE.tab === 'learn' ? LUI.tab('fin') : STATE.tab === 'any' ? ANY.view() : STATE.tab === 'markets' ? VMK.view(STATE) : STATE.tab === 'models' ? VMO.view(STATE) : STATE.tab === 'whatif' ? VL.view(STATE) : STATE.tab === 'recs' ? VRF.view(STATE) : STATE.tab === 'history' ? VHF.view(STATE) : VHF.how();
    } catch (e) { console.error(e); html = `<div class="card empty">Something went wrong building this view (${esc(e.message)}). Try another tab.</div>`; }
    main.innerHTML = html;
    C.mount(main); C.gc(); T.gc(); if (STATE.tab === 'any') ANY.after();
    if (typeof FINX !== 'undefined') { try { FINX.after(main, STATE, keepScroll); } catch (e) { console.error(e); } }
    if (!keepScroll) SUITE.toTop();
    STATE.save();
    if (HAS_CH()) CH.context(STATE);
  }
  function go(patch, keepScroll) {
    const tabChange = patch.tab && patch.tab !== STATE.tab;
    Object.assign(STATE, patch);
    // cross-fade between tabs where view transitions exist (skipped for reduced motion)
    if (tabChange) SUITE.swap(() => render(keepScroll)); else render(keepScroll);
  }
  function scrollToId(id) { const el = document.getElementById(id); if (el) (el.closest('.card') || el).scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  let playT = null;
  function curve() { const host = document.getElementById('curveHost'); if (!host) return; const card = host.closest('.card'); const tmp = document.createElement('div'); tmp.innerHTML = VMK.curveMachine(STATE); card.replaceWith(tmp.firstElementChild); C.mount($('#main')); C.gc(); }
  function stopPlay() { if (playT) { clearInterval(playT); playT = null; STATE.cplay = false; } }
  function bind() {
    document.addEventListener('click', ev => {
      const t = ev.target; if (t.closest && ANY.click(t)) return;
      if (STATE.tab === 'whatif' && VL.onClick(ev, STATE, () => render(true))) return;
      const tb = t.closest('#tabs [data-tab]'); if (tb) { stopPlay(); go({ tab: tb.dataset.tab }); tb.scrollIntoView({ block: 'nearest', inline: 'nearest' }); return; }
      const gt = t.closest('[data-goto]'); if (gt) { ev.preventDefault(); K.drawer.close(); const patch = { tab: gt.dataset.goto }; if (gt.dataset.focus) { patch.focus = gt.dataset.focus; patch.cmp = []; } go(patch); if (gt.dataset.anchor) setTimeout(() => scrollToId(gt.dataset.anchor), 60); return; }
      const an = t.closest('[data-anchor]'); if (an) { ev.preventDefault(); scrollToId(an.dataset.anchor); return; }
      const ask = t.closest('[data-ask]'); if (ask) { ev.preventDefault(); K.drawer.close(); if (HAS_CH()) CH.open(ask.dataset.ask || ''); return; }
      if (t.closest('[data-close]') || t.id === 'scrim') { K.drawer.close(); return; }
      const ll = t.closest('[data-labload]'); if (ll) { VL.load(STATE, JSON.parse(ll.dataset.labload)); go({ tab: 'whatif' }); return; }
      const as = t.closest('[data-asset]'); if (as && !t.closest('.chat')) { ev.preventDefault(); FV.openAsset(as.dataset.asset); return; }
      const un = t.closest('[data-uncmp]'); if (un) { go({ cmp: (STATE.cmp || []).filter(c => c !== un.dataset.uncmp) }, true); return; }
      if (t.closest('[data-cplay]')) { if (playT) { stopPlay(); curve(); return; } STATE.cplay = true; if (!(+STATE.cback)) STATE.cback = F.N - 1 - F.ser('DGS3MO').s; curve(); playT = setInterval(() => { STATE.cback = Math.max(0, (+STATE.cback) - 21); curve(); if (!(+STATE.cback)) stopPlay(), curve(); }, 90); return; }
      const cj = t.closest('[data-cjump]'); if (cj) { stopPlay(); STATE.cback = cj.dataset.cjump === 'now' ? 0 : F.N - 1 - F.idx(cj.dataset.cjump); curve(); return; }
      const segs = { sectper: 'sectPer', range: 'range', mview: 'mview', cwin: 'cwin', hfrom: 'hFrom', mall: 'mAll', rhorizon: 'rHorizon', rrisk: 'rRisk' };
      for (const [a, k] of Object.entries(segs)) { const b = t.closest(`[data-${a}]`); if (b && b.tagName === 'BUTTON') { go({ [k]: b.dataset[a] }, true); return; } }
    });
    document.addEventListener('change', ev => {
      const t = ev.target; if (ANY.change(t)) return;
      if (t.value === '__find') { const w = t.id === 'assetSel' ? 'open' : t.matches('[data-addcmp]') ? 'cmpx' : 'focus'; t.value = w === 'focus' ? STATE.focus : ''; ANY.pick(w); return; }
      if (t.id === 'assetSel') { if (t.value) { FV.openAsset(t.value); t.value = ''; } return; }
      if (t.matches('[data-focus]')) { go({ focus: t.value, cmp: (STATE.cmp || []).filter(c => c !== t.value) }, true); return; }
      if (t.matches('[data-addcmp]')) { if (t.value) go({ cmp: (STATE.cmp || []).concat([t.value]).slice(0, 4) }, true); return; }
      if (t.matches('[data-logy]')) { go({ logY: t.checked }, true); return; }
    });
    document.addEventListener('input', ev => {
      const t = ev.target; if (ANY.input(t)) return;
      if (STATE.tab === 'whatif' && VL.onInput(t, STATE)) return;
      if (t.matches('[data-cback]')) { stopPlay(); STATE.cback = +t.value; const host = document.getElementById('curveHost'); if (host) { const back = +t.value, N = F.N - 1, i = N - back; host.innerHTML = FV.curveChart(back ? [['Selected: ' + K.isoLab(F.CAL[i]), i], ['Latest', N]] : [['Latest', N], ['1 year ago', N - 252], ['5 years ago', FV.rangeStart('5Y')]], 250); C.mount(host); const out = host.parentElement.querySelector('output'); if (out) out.textContent = K.isoLab(F.CAL[i]); } return; }
    });
    document.addEventListener('pointerover', ev => { const q = ev.target.closest && ev.target.closest('[data-qk]'); const box = ev.target.closest && ev.target.closest('.pq'); if (!box) return; $$('.pq .qc.on').forEach(e => e.classList.remove('on')); box.classList.toggle('hl', !!q); if (q) $$(`.pq .qc[data-qk="${CSS.escape(q.dataset.qk)}"]`).forEach(e => e.classList.add('on')); }, { passive: true });
    document.addEventListener('keydown', ev => {
      if (ev.key === 'Escape') { if (HAS_CH() && CH.isOpen()) { CH.close(); return; } if (K.drawer.isOpen) { K.drawer.close(); return; } }
      if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches('[data-asset][tabindex],tr[data-asset]')) { ev.preventDefault(); ev.target.click(); }
      if (ev.key === 'Tab' && K.drawer.isOpen) { const f = $$('#drawer button, #drawer a, #drawer select, #drawer [tabindex]'); if (!f.length) return; const a = f[0], b = f[f.length - 1]; if (ev.shiftKey && document.activeElement === a) { ev.preventDefault(); b.focus(); } else if (!ev.shiftKey && document.activeElement === b) { ev.preventDefault(); a.focus(); } }
      if (ev.target.matches('#tabs [data-tab]') && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) { const i = TABS.findIndex(x => x[0] === STATE.tab), j = (i + (ev.key === 'ArrowRight' ? 1 : TABS.length - 1)) % TABS.length; go({ tab: TABS[j][0] }); $('#tab-' + TABS[j][0]).focus(); }
    });
    document.addEventListener('atlas:country', ev => FV.openAsset(ev.detail));
    document.addEventListener('atlas:theme', () => render(true));
    $('#scrim').addEventListener('click', () => K.drawer.close());
  }
  function hashRoute() { const h = (location.hash || '').replace('#', '').trim().toLowerCase(); const m = /^#any-(.+)$/.exec(decodeURIComponent(location.hash || '')); if (m) { STATE.tab = 'any'; STATE.any = Object.assign({}, STATE.any, { v: 'one', id: m[1] }); return; } const tab = TABS.find(t => t[0] === h); if (tab) STATE.tab = tab[0]; }
  async function start() {
    SUITE.mount('fin', { tabs: TABS, onTab: t => { stopPlay(); go({ tab: t }); } }); U.theme(); C.init(); T.init(); bind();
    REEL.mount('#agReel', { title: 'Insights', lede: 'What stands out in markets today.' });
    try { await F.load(); } catch (e) { console.error(e); $('#main').innerHTML = `<div class="card empty">The market data did not load. Check your connection, then <button type="button" class="lk" onclick="location.reload()">try again</button>.</div>`; $('#fresh').textContent = 'Data did not load'; $('#agReads').hidden = true; return; }
    header(); hashRoute();
    CH.init(GUIDEA.wrap('fin', FCHAT.adapter(), { can: 'any market or rate, the regime and correction models, stress tests and portfolio mixes', own: q => FCHAT.owns ? FCHAT.owns(q) : false, foot: 'Answers come from the prices and models on this page. Educational, not investment advice.' }), STATE);
    try { FX.init(STATE); } catch (e) { console.error(e); }
    try { FINX.init(STATE); } catch (e) { console.error(e); }
    setTimeout(() => { render(true); SUITE.landed(STATE.tab); ANY.early().then(y => { if (y && STATE.tab !== 'any') render(true); }); }, 0);
  }
  return { start, render, go };
})();
document.addEventListener('DOMContentLoaded', () => APP.start());
