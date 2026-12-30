/* Probable Sports Lab · what the columns mean. Under every table a button opens a list that says, in one plain sentence each, what its
   columns are. The sentences live in words/cols.txt, with their own set for each sport, because AST is an assist in basketball and half a
   tackle in football. */
(() => {
  const COLS = __COLS__, APP = window.APP, esc = K.esc, open = new Set(), clean = s => String(s || '').replace(/[▾▴]/g, '').replace(/\s+/g, ' ').trim();
  function sport(t) { const S = APP.S, v = t.closest('.view'), d = t.closest('#spDrawer'), st = document.getElementById('st-lg'), lg = d ? d.dataset.lg || S.league : v && v.id === 'view-stats' ? APP.SX && APP.SX.lg : v && v.id === 'view-standings' && st ? st.value : S.league; return (lg && APP.sportOf && APP.sportOf(lg)) || ''; }
  const mean = (l, sp) => (COLS[sp] && COLS[sp][l]) || (COLS['*'] || {})[l] || (l === '#' ? 'Place in this list, best first.' : '');
  function dress(t) {
    if (t.dataset.cm) return; t.dataset.cm = '1'; const sp = sport(t), seen = new Set(), L = []; t.querySelectorAll('thead th').forEach(h => { const l = clean(h.textContent); if (!l || seen.has(l)) return; seen.add(l); let m = mean(l, sp); if (m) { if (!h.title) h.title = m; } else { m = clean(h.title || (h.querySelector('[title]') || {}).title); if (m && !/[.!?]$/.test(m)) m += '.'; } if (m && !/^sort/i.test(m)) L.push([l, m]); });
    if (L.length < 2 || document.documentElement.classList.contains('pl-off')) return; const host = t.closest('.vz') || t.closest('.tbl-wrap') || t, key = sp + '|' + L.map(x => x[0]).join(','), on = open.has(key), id = K.uid('cm'), n = host.nextElementSibling; if (n && n.classList.contains('sp-cm')) n.remove();
    const b = document.createElement('div'); b.className = 'sp-cm'; b.innerHTML = `<button type="button" class="pl-b" aria-expanded="${on}" aria-controls="${id}">${SUITE.ui('book')}<span>What the columns mean</span>${SUITE.ui('chev', 'c')}</button><dl id="${id}"${on ? '' : ' hidden'}>${L.map(([l, m]) => `<div><dt>${esc(l)}</dt><dd>${esc(m)}</dd></div>`).join('')}</dl>`; host.after(b);
    b.firstChild.addEventListener('click', e => { e.stopPropagation(); const d = b.lastChild; d.hidden = !d.hidden; b.firstChild.setAttribute('aria-expanded', String(!d.hidden)); if (d.hidden) open.delete(key); else open.add(key); if (window.HAPTIC) HAPTIC.tick(); });
  }
  let q = 0; const run = () => { clearTimeout(q); q = setTimeout(() => document.querySelectorAll('.sp table').forEach(t => { if (t.getClientRects().length) dress(t); }), 140); };
  if (window.MutationObserver) new MutationObserver(L => { for (const m of L) for (const n of m.addedNodes) if (n.nodeType === 1 && !n.classList.contains('sp-cm') && (n.matches('table') || n.querySelector('table'))) { run(); return; } }).observe(document.body, { childList: true, subtree: true });
  APP.onRender.push(run); APP.colMeaning = (l, lg) => mean(l, APP.sportOf ? APP.sportOf(lg) : '');
})();
