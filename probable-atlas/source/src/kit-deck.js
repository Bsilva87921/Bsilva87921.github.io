/* Probable Atlas · the full-screen viewer behind the insights reel and Reels. One item to a screen, side by side: swipe left for the
   next, right to go back, tap an edge, use Back and Next, or press the arrow keys. Hold to pause, swipe down to close. The neighbours
   show at the edges, so it is plain that there is more. The first time it opens it shows how, and a reminder stays until it is learned. */
const SWIPE = (() => {   // what this device has learned so far
  const K_ = 'atlas-swipe'; let M = null;
  const st = () => { if (!M) try { M = JSON.parse(localStorage.getItem(K_)) || {}; } catch (e) { M = {}; } return M; }, put = () => { try { localStorage.setItem(K_, JSON.stringify(M)); } catch (e) { /* storage blocked */ } };
  const HAND = '<svg class="sw-hand" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><path d="M18.500 27.200V11.800a3.300 3.300 0 0 1 6.600 0v11.300l8.700 1.700a4.700 4.700 0 0 1 3.800 5l-.7 7.700a5.600 5.600 0 0 1-5.600 5.100h-7.900a6.700 6.700 0 0 1-5.300-2.600l-6.700-8.600a3.200 3.200 0 0 1 4.700-4.300z"/></svg>';
  return { HAND, seen: k => !!st()[k], mark: k => { st()[k] = 1; put(); }, did: () => { st().n = (st().n || 0) + 1; put(); }, get known() { return (st().n || 0) >= 3; } };
})();
window.SWIPE = SWIPE;

const DECK = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, fine = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
  let X = null;
  /* o: label, noun ("insight"), n, start, mod(i), slide(i) -> html, title(i), dur(i) -> ms (0: the slide keeps its own time), top (html for more
     buttons), act(name, button, i), show(i, el), hide(i, el), pause(on), end {title, text, html}, cls, closed(), head (html under the title row), mid(i) (buttons
     between Back and Next) */
  function open(o) {
    if (X) close(true); if (!o.n) return null; const N = o.n + (o.end ? 1 : 0), el = document.createElement('div'), few = o.n <= 24;
    el.className = 'dk ' + (o.cls || ''); el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', o.label);
    el.innerHTML = `<div class="dk-bg" aria-hidden="true"></div>
      <div class="dk-h"><div class="dk-d${few ? '' : ' one'}" aria-hidden="true">${few ? Array.from({ length: o.n }, (_, i) => `<i data-to="${i}"><b></b></i>`).join('') : '<i><b></b></i>'}</div>
        <div class="dk-t">${SUITE.mark}<span class="dk-l">${esc(o.label)}</span>${o.top || ''}<button type="button" class="rf-b" data-dk="help" aria-label="Show how to move around">${SUITE.ui('help')}</button><button type="button" class="rf-b" data-dk="pause" aria-label="Pause">${SUITE.ui('pause')}</button><button type="button" class="rf-b" data-dk="close" aria-label="Close">${SUITE.ui('x')}</button></div>${o.head || ''}</div>
      <div class="dk-s" tabindex="-1" aria-roledescription="carousel">${Array.from({ length: N }, (_, i) => `<article class="rf-c${i === o.n ? ' dk-end' : ''}" data-i="${i}" role="group" aria-label="${i === o.n ? 'The end' : `${i + 1} of ${o.n}`}"${i < o.n ? ` style="${SUITE.vars(o.mod(i))}"` : ''}></article>`).join('')}</div>
      <button type="button" class="dk-e l" data-dk="prev" tabindex="-1" aria-hidden="true">${SUITE.ui('left')}</button><button type="button" class="dk-e r" data-dk="next" tabindex="-1" aria-hidden="true">${SUITE.ui('right')}</button>
      <div class="dk-n"><button type="button" class="dk-b" data-dk="prev">${SUITE.ui('left')}<span>Back</span></button><div class="dk-m"><b id="dkN"></b><small id="dkX"></small></div><button type="button" class="dk-b" data-dk="next"><span>Next</span>${SUITE.ui('right')}</button></div>
      <div class="dk-co" hidden><div class="dk-co-in glass"><div class="dk-co-v" aria-hidden="true"><i class="a">${SUITE.ui('left')}</i><span>${SWIPE.HAND}</span><i class="b">${SUITE.ui('right')}</i></div><h3>${fine() ? 'Moving around' : 'Swipe to move around'}</h3><dl>${(fine() ? [['Next', 'Press the right arrow key, or click the right side'], ['Back', 'Press the left arrow key, or click the left side'], ['Pause', 'Press the space bar, or click the middle'], ['Close', 'Press Escape']] : [['Next', 'Swipe left, or tap the right edge'], ['Back', 'Swipe right, or tap the left edge'], ['Pause', 'Tap the middle, or hold'], ['Close', 'Swipe down']]).map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><button type="button" class="ag-btn pri" data-dk="got">Got it</button></div></div><div class="sr" aria-live="polite" id="dkA"></div>`;
    document.body.appendChild(el); document.documentElement.classList.add('kx-lock');
    X = { o, N, n: o.n, el, S: el.querySelector('.dk-s'), C: [...el.querySelectorAll('.rf-c')], i: -1, pz: calm() && !o.keep, t0: 0, back: document.activeElement, touch: 0, few }; const S = X.S;
    el.addEventListener('click', click); el.addEventListener('keydown', key); S.addEventListener('scroll', () => { if (X && !X.sq) X.sq = requestAnimationFrame(() => { if (X) { X.sq = 0; seen(); } }); }, { passive: true });
    hands(S); let c0 = null; const ci = el.querySelector('.dk-co-in'); ci.addEventListener('pointerdown', e => { c0 = e.clientX; }); ci.addEventListener('pointerup', e => { const d = c0 == null ? 0 : e.clientX - c0; c0 = null; if (Math.abs(d) > 36 && X) { got(); SWIPE.did(); to(X.i - Math.sign(d)); } }); addEventListener('resize', fit); let wt = 0; el.addEventListener('wheel', e => { if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || e.target.closest('.dk-co')) return; e.preventDefault(); if (e.timeStamp - wt < 420 || Math.abs(e.deltaY) < 8) return; wt = e.timeStamp; to(X.i + (e.deltaY > 0 ? 1 : -1)); }, { passive: false });
    if ('CloseWatcher' in window) try { X.cw = new CloseWatcher(); X.cw.onclose = () => { if (X) { X.cw = null; close(); } }; } catch (e) { /* not allowed here */ }
    const i = Math.max(0, Math.min(o.n - 1, o.start || 0)); [i - 1, i, i + 1].forEach(fill); S.scrollLeft = i * step(); on(i); sync();
    if (!SWIPE.seen('deck')) coach(); X.raf = requestAnimationFrame(run); el.querySelector('[data-dk="close"]').focus({ preventScroll: true }); if (window.HAPTIC) HAPTIC.tap(); return X;
  }
  const step = () => { const c = X.C; return c.length > 1 ? c[1].offsetLeft - c[0].offsetLeft : c[0].offsetWidth; };
  const fit = () => { if (X) X.S.scrollTo({ left: X.i * step(), behavior: 'instant' }); };
  function fill(i) { if (!X || i < 0 || i >= X.N || X.C[i].dataset.in) return; const c = X.C[i]; c.dataset.in = 1; c.innerHTML = i === X.n ? `<div class="dk-end-in"><h3>${esc(X.o.end.title)}</h3><p>${esc(X.o.end.text || '')}</p>${X.o.end.html || ''}</div>` : X.o.slide(i); }
  function empty(i) { const c = X.C[i]; if (c && c.dataset.in && i !== X.n) { delete c.dataset.in; c.innerHTML = ''; } }
  function seen() { const i = Math.max(0, Math.min(X.N - 1, Math.round(X.S.scrollLeft / step()))); if (i !== X.i) { if (X.touch && performance.now() - X.touch < 4000) { SWIPE.did(); X.touch = 0; } on(i); } }
  function on(i) {
    const p = X.i; if (p >= 0 && p < X.n && X.o.hide) X.o.hide(p, X.C[p]); X.i = i; X.t0 = performance.now(); X.p = 0; [i, i + 1, i - 1].forEach(fill); if (X.o.lean) X.C.forEach((_, j) => { if (Math.abs(j - i) > 2) empty(j); });
    X.C.forEach((c, j) => { c.classList.toggle('on', j === i); c.inert = j !== i; }); if (X.few) X.el.querySelectorAll('.dk-d i').forEach((d, j) => { d.classList.toggle('past', j < i); d.classList.toggle('now', j === i); d.firstChild.style.width = ''; });
    const last = i >= X.n - 1, en = i === X.n; if (X.o.mid) X.el.querySelector('.dk-m').innerHTML = `<b id="dkN"></b><small id="dkX"></small>${en ? '' : `<div class="dk-a">${X.o.mid(i)}</div>`}`; X.el.querySelector('#dkN').textContent = en ? 'The end' : `${i + 1} of ${X.n}`;
    const nx = en ? '' : last ? (X.o.end ? 'Last one' : '') : 'Next: ' + X.o.title(i + 1); X.el.querySelector('#dkX').textContent = SWIPE.known || fine() ? nx : en ? 'Swipe right to go back' : i === 0 ? 'Swipe left for the next' : 'Swipe left or right';
    X.el.querySelectorAll('[data-dk="prev"]').forEach(b => { b.disabled = i === 0; }); X.el.querySelectorAll('[data-dk="next"]').forEach(b => { b.disabled = i === X.N - 1; }); X.el.classList.toggle('at-end', en);
    if (!en) { X.el.querySelector('.dk-bg').style.backgroundImage = `url(${SUITE.blur(X.o.mod(i))})`; X.el.querySelector('#dkA').textContent = `${i + 1} of ${X.n}. ${X.o.title(i)}`; if (X.o.show) X.o.show(i, X.C[i]); } if (window.HAPTIC && p >= 0) HAPTIC.tick();
  }
  function run() {
    if (!X) return; X.raf = requestAnimationFrame(run); const now = performance.now(), d = X.i < X.n ? X.o.dur ? X.o.dur(X.i) : 0 : 0, dt = Math.min(100, now - (X.lt || now)); X.lt = now; if (!d) { bar(X.p || 0); return; } if (still()) { X.t0 += dt; return; }
    const p = Math.min(1, (now - X.t0) / d); bar(p); if (p >= 1 && !X.mv) next();
  }
  const still = () => X.pz || X.hold || X.co || document.hidden;
  function bar(p) { const b = X.few ? X.el.querySelectorAll('.dk-d i')[X.i] : X.el.querySelector('.dk-d i'); if (b) b.firstChild.style.width = ((X.few ? p : (X.i + p) / X.n) * 100).toFixed(1) + '%'; }
  function to(i) { if (!X || i < 0 || i >= X.N) return; if (X.co) got(); fill(i); X.mv = performance.now(); X.S.scrollTo({ left: i * step(), behavior: calm() || Math.abs(i - X.i) > 2 ? 'instant' : 'smooth' }); setTimeout(() => { if (X) { X.mv = 0; seen(); } }, 460); }
  const next = () => { if (X.i < X.N - 1) to(X.i + 1); else pause(true); };
  function pause(v) { if (!X) return; X.pz = v; if (X.o.pause) X.o.pause(v || !!X.co); sync(); }
  function sync() { const b = X.el.querySelector('[data-dk="pause"]'); b.innerHTML = SUITE.ui(X.pz ? 'play' : 'pause'); b.setAttribute('aria-label', X.pz ? 'Play' : 'Pause'); X.el.classList.toggle('pz', !!X.pz); }
  function coach() { X.co = true; X.el.classList.add('teach'); X.el.querySelector('.dk-co').hidden = false; if (X.o.pause) X.o.pause(true); }
  function got() { if (!X.co) return; X.co = false; SWIPE.mark('deck'); X.el.classList.remove('teach'); X.el.querySelector('.dk-co').hidden = true; X.t0 = performance.now(); if (X.o.pause) X.o.pause(X.pz); }
  function click(e) {
    const t = e.target.closest('[data-dk]'); if (t) { const a = t.dataset.dk; if (a === 'close') close(); else if (a === 'pause') pause(!X.pz); else if (a === 'prev') to(X.i - 1); else if (a === 'next') to(X.i + 1); else if (a === 'help') X.co ? got() : coach(); else if (a === 'got') got(); else if (a === 'again') to(0); else X.o.act(a, t, X.i); return; }
    const d = e.target.closest('[data-to]'); if (d) { to(+d.dataset.to); return; } if (e.target.closest('.dk-h,.dk-n')) return; if (X.skip) { X.skip = false; return; }
    const c = e.target.closest('.rf-c'); if (!c) { if (e.target === X.el || e.target.classList.contains('dk-bg') || e.target === X.S) close(); return; } if (e.target.closest('button,a,input,select,[data-own]')) return;
    const j = +c.dataset.i; if (j !== X.i) { to(j); return; } const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; if (x < 0.3) to(X.i - 1); else if (x > 0.7) to(X.i + 1); else if (X.co) got(); else pause(!X.pz);
  }
  function key(e) {
    const k = e.key, inp = e.target.closest('input,select,textarea'); if (k === 'Escape') { e.stopPropagation(); if (X.co) got(); else close(); return; } if (inp) return;
    if (k === 'ArrowRight' || k === 'ArrowDown' || k === 'PageDown') { e.preventDefault(); to(X.i + 1); } else if (k === 'ArrowLeft' || k === 'ArrowUp' || k === 'PageUp') { e.preventDefault(); to(X.i - 1); } else if (k === 'Home') { e.preventDefault(); to(0); } else if (k === 'End') { e.preventDefault(); to(X.n - 1); }
    else if (k === ' ' && !e.target.closest('button,a')) { e.preventDefault(); if (X.co) got(); else pause(!X.pz); }
    else if (k === 'Tab') { const f = [...X.el.querySelectorAll(X.co ? '.dk-co button' : '.dk-h button,.dk-h select,.rf-c.on button,.rf-c.on a[href],.rf-c.on iframe,.dk-n button')].filter(x => x.offsetParent && !x.disabled); if (!f.length) return; const j = f.indexOf(document.activeElement); e.preventDefault(); f[(j + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus({ preventScroll: true }); }
  }
  /* fingers and mice: the browser scrolls sideways itself; a downward pull closes, a long press holds, a mouse can drag */
  function hands(S) {
    let P = null, T = 0; const box = () => X.S;
    S.addEventListener('pointerdown', e => { if (e.button || e.target.closest('button,a,input,select,[data-own]')) return; P = { x: e.clientX, y: e.clientY, t: performance.now(), m: e.pointerType === 'mouse', s: S.scrollLeft, id: e.pointerId }; if (!P.m) X.touch = P.t; clearTimeout(T); T = setTimeout(() => { if (P && X && !P.d) { X.hold = true; X.el.classList.add('held'); if (X.o.pause && !X.pz) X.o.pause(true); } }, 280); });
    S.addEventListener('pointermove', e => {
      if (!P || !X) return; const dx = e.clientX - P.x, dy = e.clientY - P.y; if (!P.d && Math.hypot(dx, dy) > 9) { P.d = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y'; clearTimeout(T); if (P.m && P.d === 'x') { S.classList.add('drag'); S.setPointerCapture(P.id); } }
      if (P.d === 'x' && P.m) S.scrollLeft = P.s - dx; if (P.d === 'y' && dy > 0) { const b = box(); b.style.transition = 'none'; b.style.transform = `translateY(${dy}px) scale(${(1 - Math.min(0.12, dy / 3200)).toFixed(3)})`; X.el.style.setProperty('--gone', Math.min(1, dy / 420).toFixed(2)); }
    });
    const up = e => {
      clearTimeout(T); if (!X) { P = null; return; } if (X.hold) { X.hold = false; X.skip = true; setTimeout(() => { if (X) X.skip = false; }, 60); X.el.classList.remove('held'); if (X.o.pause && !X.pz) X.o.pause(false); } if (!P) return; const dx = e.clientX - P.x, dy = e.clientY - P.y, d = P.d, m = P.m, v = (m ? -dx : dy) / Math.max(1, performance.now() - P.t); P = null;
      if (d === 'x' && m) { X.skip = true; setTimeout(() => { if (X) X.skip = false; }, 60); const base = Math.round((S.scrollLeft + dx) / step()), t = Math.max(0, Math.min(X.N - 1, Math.abs(dx) > 60 || Math.abs(v) > 0.4 ? base - Math.sign(dx) : base)); SWIPE.did(); to(t); setTimeout(() => S.classList.remove('drag'), 480); }
      if (d === 'y') { const b = box(); b.style.transition = ''; b.style.transform = ''; X.el.style.removeProperty('--gone'); if (dy > 130 || (dy > 50 && v > 0.7)) close(); }
    };
    S.addEventListener('dragstart', e => e.preventDefault()); S.addEventListener('pointerup', up); S.addEventListener('pointercancel', e => { clearTimeout(T); if (X && X.hold) { X.hold = false; X.el.classList.remove('held'); if (X.o.pause && !X.pz) X.o.pause(false); } if (P && P.d === 'y') up(e); P = null; });
  }
  function close(now) {
    if (!X) return; const x = X; if (x.i >= 0 && x.i < x.n && x.o.hide) x.o.hide(x.i, x.C[x.i]); X = null; cancelAnimationFrame(x.raf); removeEventListener('resize', fit); if (x.cw) { const w = x.cw; x.cw = null; w.onclose = null; w.destroy(); }
    document.documentElement.classList.remove('kx-lock'); x.el.classList.add('bye'); setTimeout(() => x.el.remove(), now ? 0 : 220); if (x.o.closed) x.o.closed(); if (!now && x.back && x.back.focus) try { x.back.focus({ preventScroll: true }); } catch (e) { /* gone */ }
  }
  return { open, close, to, next: () => X && next(), pause, redraw: i => { if (!X) return; delete X.C[i].dataset.in; fill(i); }, progress: p => { if (X) X.p = p; }, get el() { return X && X.el; }, get i() { return X ? X.i : -1; }, get paused() { return !X || still(); }, get isOpen() { return !!X; }, get coaching() { return !!(X && X.co); }, mid: () => { if (X && X.o.mid && X.i < X.n) { const a = X.el.querySelector('.dk-a'); if (a) a.innerHTML = X.o.mid(X.i); } } };
})();
window.DECK = DECK;
