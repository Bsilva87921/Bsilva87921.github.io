/* Probable Sports Lab · the page around the lab: the shared Atlas header, cover picture, insights, menu, way bar, tour, search, plain words
   and glossary, wrapped round the lab's own engine. The engine keeps drawing its views and models; this file owns the sections, their
   addresses and the way back. */
(() => {
  const APP = window.APP, S = APP.S, LG = APP.LG, esc = K.esc, $ = i => document.getElementById(i), pc = p => Math.round(p * 100) + '%';
  const TABS = [['board', 'Scores'], ['standings', 'Standings'], ['stats', 'Stats'], ['lab', 'What if'], ['highlights', 'Highlights'], ['news', 'News'], ['learn', 'Learn'], ['hub', 'Data hub'], ['method', 'How it works']].filter(t => t[0] !== 'hub' || SUITE.CF.hub), AWAY = new Set(['learn', 'hub']);
  const start = NAV.want ? NAV.want.tab : decodeURIComponent(location.hash.slice(1)), calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- sections ---------- */
  function draw() { APP.renderAll(); }
  function go(t, x) {
    if (AWAY.has(t)) { SUITE.go(t); return; } const p = APP.parseTab(t) || 'board', ch = p !== S.tab; if (x) { if (x.l) S.league = x.l; if (x.v && APP.SX) APP.SX.view = x.v; }
    const f = () => { S.tab = p; draw(); }; if (ch) SUITE.swap(f); else f();
  }
  function sport(k, stay) {   // one sport: its busiest league, or its own page for tennis, golf and UFC
    const m = SUITE.get(k); if (!m.lgs && !m.ex) return; const n = id => ((S.data[id] || {}).games || []).filter(g => g.state === 'in').length * 50 + ((S.data[id] || {}).games || []).length; S.league = m.ex || m.lgs.slice().sort((a, b) => n(b) - n(a))[0]; if (S.league !== 'all') S.lastSpecific = S.league; S.q = ''; const q = $('q'); if (q) q.value = '';
    if (!stay) go('board'); else setTimeout(draw, 0); setTimeout(() => { const r = $('spRail'); if (r) scrollTo({ top: Math.max(0, r.getBoundingClientRect().top + scrollY - NAV.cover() - 6), behavior: calm() ? 'auto' : 'smooth' }); }, ch_(stay));
  }
  const ch_ = s => s ? 700 : 260;
  APP.shell = { go, sport, tabs: TABS };

  /* ---------- the frame ---------- */
  SUITE.mount('lab', { tabs: TABS, onTab: go, dock: [['stats', 'dist', 'Stats'], ['highlights', 'video', 'Highlights']], state: () => ({ l: S.league || 'all', v: APP.SX ? APP.SX.view : '' }), find: 'Live scores and every team\'s chance to win, for 13 leagues, tennis, golf and UFC.' });
  U.theme(); S.tab = APP.parseTab(start) || 'board'; { const v = /^stats-(\w+)$/.exec(start); if (v && APP.SX) APP.SX.view = v[1]; }
  $('tabs').innerHTML = TABS.map(([t, l]) => `<button type="button" role="tab" id="tab-${t}" data-tab="${t}" aria-selected="${S.tab === t}"${AWAY.has(t) ? '' : ' aria-controls="main"'}>${esc(l)}</button>`).join('');
  $('fresh').innerHTML = ''; REEL.mount('#agReel', { title: 'Insights', lede: 'What stands out in sports right now.' }); const scrim = $('scrim'); if (scrim) scrim.addEventListener('click', () => K.drawer.close());

  /* ---------- the headline and its four numbers ---------- */
  const nowRef = () => S.mode === 'snapshot' && S.capturedAt ? +new Date(S.capturedAt) : Date.now(), side = P => { const a = P.pA != null ? P.pA : 1 - P.pH - (P.pD || 0); return P.pH >= a ? ['home', P.pH] : ['away', a]; }, nm = (g, s) => APP.shortName(g[s], g.lg);
  function head() {
    if (S.mode === 'loading') return; const all = APP.allGames().filter(g => !g.void && g.start), now = nowRef(), live = all.filter(g => g.state === 'in'), day = all.filter(g => g.state === 'pre' && +new Date(g.start) - now < 24 * 36e5 && +new Date(g.start) > now - 3 * 36e5), lgs = [...new Set(live.map(g => LG[g.lg].short || LG[g.lg].name))], cap = S.mode === 'snapshot';
    const close = live.map(g => ({ g, q: side(APP.predict(g).now) })).sort((a, b) => a.q[1] - b.q[1])[0], big = (APP.featuredList ? APP.featuredList(day.length ? day : all.filter(g => g.state === 'pre')) : [])[0], fin = all.filter(g => g.state === 'post' && now - +new Date(g.start) < 60 * 36e5).map(g => { const w = g.home.winner ? 'home' : g.away.winner ? 'away' : '', P = APP.predict(g); return w && P.src !== 'none' ? { g, w, p: w === 'home' ? P.pre.pH : P.pre.pA != null ? P.pre.pA : 1 - P.pre.pH } : null; }).filter(Boolean).sort((a, b) => a.p - b.p)[0], T = APP.track && APP.track.summary && APP.track.summary();
    const n = live.length, m = day.length; SUITE.find(n ? `${n} ${n === 1 ? 'game is' : 'games are'} on ${cap ? 'in this saved copy' : 'right now'} in the ${K.list(lgs.slice(0, 3))}${lgs.length > 3 ? ' and more' : ''}, with ${m} more in the next 24 hours` : m ? `${m} ${m === 1 ? 'game starts' : 'games start'} in the next 24 hours${big ? `, led by ${nm(big, 'away')} at ${nm(big, 'home')}` : ''}` : 'No games in the next 24 hours. The latest results, standings and what-ifs are here');
    const R = [{ lab: cap ? 'Live when saved' : 'Live now', val: String(n), d: n ? lgs.slice(0, 3).join(', ') : `${m} in the next 24 hours`, go: () => { go('board'); SUITE.toTop(); } }];
    if (close) R.push({ lab: 'Closest game', val: pc(close.q[1]), d: `${nm(close.g, close.q[0])} to win`, go: () => APP.openGame(close.g.id) }); if (big) { const q = side(APP.predict(big).pre); R.push({ lab: 'Next big game', val: pc(q[1]), d: `${nm(big, q[0])} to win`, go: () => APP.openGame(big.id) }); }
    if (fin && fin.p < 0.45) R.push({ lab: 'Biggest upset', val: pc(fin.p), d: `${nm(fin.g, fin.w)} won anyway`, go: () => APP.openGame(fin.g.id) }); if (R.length < 4) R.push({ lab: 'Leagues', val: '13', d: 'and tennis, golf, UFC', go: () => NAV.menu('subjects') }); if (T && R.length < 4) R.push({ lab: 'Track record', val: String(T.val), d: 'favorites who won', go: () => APP.track.open() });
    const s = JSON.stringify(R.map(r => [r.lab, r.val, r.d])); if (s !== head.s) { head.s = s; SUITE.readings(R); }
  }
  function reel() { let L = []; try { L = APP.slides ? APP.slides() : []; } catch (e) { console.error(e); } if (!L.length) return; REEL.set(L.map(x => ({ id: x.id || x.title, mod: x.mod || 'lab', kicker: String(x.kicker || '').replace(/\s*·\s*/g, ', '), title: String(x.title || '').replace(/\s*·\s*/g, ', '), value: x.value === '' ? null : x.value, tone: x.tone === 'info' ? '' : x.tone, sub: String(x.sub || '').replace(/\s*·\s*/g, ', '), chart: x.chart, ask: x.ask, go: x.cta && x.cta.go })), 'lab'); }

  /* ---------- after every drawing ---------- */
  let shown = '', first = true;
  APP.onRender.push(kind => {
    const t = S.tab; $('spTop').hidden = t !== 'board' || !!(S.q || '').trim(); $('spRail').hidden = /^(news|highlights|method)$/.test(t); $('spLive').hidden = /^(news|highlights|method)$/.test(t);
    { const s = $('plStart'); if (s) s.hidden = t !== 'board'; }
    document.querySelectorAll('#tabs [data-tab]').forEach(b => { const on = b.dataset.tab === t; b.setAttribute('aria-selected', String(on)); if (on && shown !== t && !first) b.scrollIntoView({ block: 'nearest', inline: 'center' }); });
    if (kind === 'all') { SUITE.syncTab(t); document.title = `Probable Sports Lab${t === 'board' ? '' : ': ' + TABS.find(x => x[0] === t)[1]}`; } if (S.mode === 'loading') return; head(); reel(); if (window.CH && CH.context) try { CH.context(S); } catch (e) { /* the guide has not started */ }
    if (first) { first = false; const m = /^sport-(\w+)$/.exec(start); if (m) sport(m[1], true); else if (S.tab !== 'board' || start === 'board') SUITE.landed(S.tab); } shown = t;
  });

  /* ---------- taps ---------- */
  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return; const a = t.closest('[data-ask]'); if (a) { e.preventDefault(); K.drawer.close(); SUITE.closeSheet(); CH.open(a.dataset.ask || ''); return; }
    const tb = t.closest('#tabs [data-tab]'); if (tb) { go(tb.dataset.tab); SUITE.toTop(); return; } if (t.closest('.drawer [data-close]') && K.drawer.isOpen) { K.drawer.close(); return; }
    const m = t.closest('[data-mt]'); if (m && SUITE.MODS.some(x => x.k === m.dataset.mt)) { e.preventDefault(); SUITE.closeSheet(); sport(m.dataset.mt); return; }
    const h = t.closest('a[href="./#board"],a.ag-brand'); if (h) { e.preventDefault(); SUITE.closeSheet(); S.league = 'all'; S.q = ''; go('board'); scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); return; } const g = t.closest('[data-goto]'); if (g) { go(g.dataset.goto); SUITE.toTop(); }
  });
  document.addEventListener('keydown', e => { const t = e.target; if (e.key === 'Escape' && K.drawer.isOpen) K.drawer.close(); if (t.matches && t.matches('#tabs [data-tab]') && /^Arrow(Left|Right)$/.test(e.key)) { const L = TABS.filter(x => !AWAY.has(x[0])), i = L.findIndex(x => x[0] === S.tab), j = (i + (e.key === 'ArrowRight' ? 1 : L.length - 1)) % L.length; go(L[j][0]); const b = $('tab-' + L[j][0]); if (b) b.focus(); } });
  addEventListener('hashchange', () => { const h = decodeURIComponent(location.hash.slice(1)), m = /^sport-(\w+)$/.exec(h); if (m) sport(m[1]); else if (AWAY.has(h)) SUITE.go(h); else { const p = APP.parseTab(h); if (p && (p !== S.tab || /^stats-/.test(h))) go(h); } });
})();
