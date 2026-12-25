/* =====================================================================
   Daily Challenge + boot
   ===================================================================== */
const DAILY_MIX = { brain: [seqGen, seqGen, rotGen, matGen], math: [QGEN.math], coding: [codeGen, queryGen], business: [bizGen, chartGen], world: [shopGen, capGen], science: [sciGen, elemGen] };
IMPL.daily = {
  play(ctx) {
    const order = ctx.r.shuffle(DOMAIN_ORDER);
    runQuiz(ctx, { mode: 'classic', fixedCount: 10, perQ: 50,
      gen: (d, r, i) => { const dom = order[i % order.length], mk = r.pick(DAILY_MIX[dom] || [QGEN[dom]]); let q = null, t = 0; while (!q && t++ < 20) q = mk(r.int(3, 5), r); q = q || QGEN[dom](4, r); q.kind = DOMAINS[dom] + (q.kind && q.kind !== DOMAINS[dom] ? ' · ' + q.kind : ''); return q; },
      lesson: 'Mixing subjects in one sitting feels harder and works better: each switch makes you choose the right tool for the problem.' });
  }
};
const isAskHere = () => !!$('.askai-fab');
function onKey(e) {
  if (Tour.active) return;
  if (POP) { if (e.key === 'Escape') { e.preventDefault(); closePop(); } return; }
  if (modalOpen()) { if (e.key === 'Escape' && modalEsc) { e.preventDefault(); modalEsc(); } else trapTab(e); return; }
  const t = e.target, tag = t && t.tagName, typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  if (!CUR) { if (e.key === '/' && !typing) { e.preventDefault(); if (VIEW !== 'games') { VIEW = 'games'; render(); } const s = $('.search input'); if (s) s.focus(); } return; }
  if (e.key === 'Escape') { e.preventDefault(); requestExit(); return; }
  if (typing) return; if (tag === 'BUTTON' && (e.key === 'Enter' || e.key === ' ')) return; if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (CUR.handleKey(e)) e.preventDefault();
}
function boot(snap) {
  applyTheme(); lastDark = isDark(); $('#brandMark').append(Mark.el(34));
  $$('.theme-btn').forEach(b => b.addEventListener('click', () => themeMenu(b)));
  $('#brandBtn').addEventListener('click', () => { const m = $('#brandMark canvas'); if (m) m.kick(); if (!CUR) { if (VIEW === 'today') window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' }); else App.navTo('today'); } });
  $$('.tabbar button,.topnav button').forEach(b => b.addEventListener('click', () => { if (b.dataset.view === VIEW) window.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' }); else { SFX.click(); App.navTo(b.dataset.view); } }));
  $('#streakPill').addEventListener('click', () => App.navTo('you')); $('#gameBack').innerHTML = ICON.close; $('#gameBack').addEventListener('click', requestExit);
  document.addEventListener('keydown', onKey); addEventListener('resize', placeTabInd);
  try { matchMedia('(prefers-color-scheme: dark)').addEventListener('change', themeChanged); } catch (e) { /* old browser */ }
  try { new MutationObserver(themeChanged).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] }); } catch (e) { /* ignore */ }
  let w = innerWidth >= 900; addEventListener('resize', () => { const n = innerWidth >= 900; if (n !== w) { w = n; if (!CUR && !modalOpen()) render(true); } });
  /* the site-wide Ask AI helper: its floating button is replaced by one in the header */
  const ask = $('#askBtn'), findAsk = () => { ask.hidden = !isAskHere(); }; ask.innerHTML = ICON.ask; ask.addEventListener('click', () => { const f = $('.askai-fab'); if (f) f.click(); }); findAsk(); [600, 1800, 4500].forEach(ms => setTimeout(findAsk, ms));
  const k = (location.hash || '').slice(1);   // read before the first render, which tidies the address
  if (snap && ['today', 'games', 'you'].includes(snap.view)) VIEW = snap.view; else if (App.hashView()) VIEW = App.hashView();
  if (snap && (snap.filter === 'all' || DOMAINS[snap.filter])) FILTER = snap.filter;
  render(); try { window.claude?.hot?.snapshot?.(() => ({ view: VIEW, filter: FILTER })); } catch (e) { /* not in viewer */ }
  Cloud.init(); if (S.tilt && !Depth.needsAsk()) Depth.tiltOn(false); const wait = App.init();
  if (k === 'tour') setTimeout(() => Tour.start(), wait + 300); else if (k === 'science') setTimeout(openScience, wait + 200); else if (GAME_BY_ID[k] && k !== 'daily' && k !== 'review') setTimeout(() => openGameSheet(k), wait + 200);
  else if (!S.tour && !S.stats.rounds && !(snap && snap.view)) setTimeout(() => { if (!CUR && !modalOpen() && !S.tour && !S.stats.rounds) Tour.start({ auto: true }); }, wait + 1000);
}
const start = snap => boot(snap || {});
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data ?? {});
