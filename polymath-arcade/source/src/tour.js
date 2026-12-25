/* =====================================================================
   Guided tour: a spotlight that glides between parts of the app and a
   glass card that explains each one.
   ===================================================================== */
const Tour = (() => {
  let root = null, card = null, spot = null, steps = [], i = 0, raf = 0, lastKey = '', busy = false, returnFocus = null, onKeyRef = null;
  const isVis = el => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 4 && r.height > 4 && getComputedStyle(el).visibility !== 'hidden'; };
  const pick = sels => { for (const s of [].concat(sels || [])) { const el = $(s); if (isVis(el)) return el; } return null; };
  function defs() {
    const list = [
      { id: 'welcome', center: true, art: true, title: 'Welcome to Polymath Arcade', body: `${GAMES.length} games in ${DOMAIN_ORDER.length} subjects, and ${LEVELS} levels in every game. Here’s a quick look around.`, next: 'Show me', back: 'Skip' },
      { id: 'daily', view: 'today', sel: '.hero-pane', title: 'Start with the daily', body: 'One question from every subject, the same set for everyone. Your first finish each day earns double XP.' },
      { id: 'workout', view: 'today', sel: '#workoutCard', title: 'A workout picked for you', body: 'Four short games a day: a warm-up, your quietest subject, something you’re climbing and something new.' },
      { id: 'review', view: 'today', sel: '#reviewCard', title: 'Misses come back to help you', body: 'Questions you get wrong return after 1, 3, 7, 14 and 30 days, until they stick.' },
      { id: 'games', view: 'games', sel: ['#gameTable .tile'], title: 'Every picture is a game', body: 'Open one for the rules, its 50 levels and what research says about it. Search or filter by subject up top.', pad: 6 },
      { id: 'you', view: 'you', sel: '#meCard', title: 'Your progress lives here', body: 'Skill profile, streaks, badges and settings. Sharing the phone? Add a player and everyone keeps their own.' },
      { id: 'theme', sel: '.theme-btn', title: 'Light, warm or dark', body: 'Switch the look any time. The pictures change with it.' },
      { id: 'done', view: 'today', center: true, title: 'You’re all set', body: 'Warm up with a round of Memory Matrix, or look around on your own. You’ll find this tour again under You.', next: 'Play', back: 'Look around', finale: true }
    ];
    return list;
  }

  function build() {
    root = h('div', { class: 'tour' });
    const block = h('div', { class: 'tour-block' });
    spot = h('div', { class: 'tour-spot', 'aria-hidden': 'true' }, h('i', { class: 'tour-ring' }));
    card = h('div', { class: 'tour-card', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'tourTitle' },
      h('div', { class: 'tc-in' },
        h('div', { class: 'tc-head' }, h('span', { class: 'tc-step' }), h('button', { class: 'tc-skip', type: 'button', onclick: () => end() }, 'Skip')),
        h('div', { class: 'tc-art', 'aria-hidden': 'true' }),
        h('h3', { id: 'tourTitle' }),
        h('p', { class: 'tc-body', 'aria-live': 'polite' }),
        h('p', { class: 'tc-note' }),
        h('div', { class: 'tc-foot' },
          h('div', { class: 'tc-dots', 'aria-hidden': 'true' }),
          h('div', { class: 'tc-btns' },
            h('button', { class: 'btn ghost small tc-back', type: 'button', onclick: () => back() }),
            h('button', { class: 'btn primary small tc-next', type: 'button', onclick: () => next() })))));
    root.append(block, spot, card);
    document.body.append(root);
    requestAnimationFrame(() => root.classList.add('on'));
  }

  const artFor = s => s.art ? Mark.el(84, { cls: 'tc-mark', spin: 0.6 }) : null;

  function fill(s, k) {
    $('.tc-step', card).textContent = s.center ? '' : `${k} of ${steps.length - 2}`;
    const art = $('.tc-art', card); art.innerHTML = ''; const a = artFor(s); if (a) art.append(a);
    art.hidden = !a;
    $('#tourTitle', card).textContent = s.title;
    $('.tc-body', card).textContent = s.body;
    const note = $('.tc-note', card); note.textContent = s.note || ''; note.hidden = !s.note;
    const bk = $('.tc-back', card), nx = $('.tc-next', card);
    bk.textContent = s.back || 'Back'; bk.hidden = !s.back && k === 0;
    nx.textContent = s.next || (k === steps.length - 1 ? 'Finish' : 'Next');
    $('.tc-skip', card).hidden = k === 0 || k === steps.length - 1;
    $('.tc-dots', card).innerHTML = steps.map((_, j) => `<i class="${j === k ? 'on' : j < k ? 'past' : ''}"></i>`).join('');
    card.classList.toggle('wide', !!s.center);
  }

  function inView(el) {
    const r = el.getBoundingClientRect(), top = 76, bottom = innerHeight - 96;
    return r.top >= top && r.bottom <= bottom;
  }

  function show(k, dir = 1) {
    if (busy) return;
    const s = steps[k]; if (!s) return;
    i = k; busy = true;
    if (s.view && VIEW !== s.view) { VIEW = s.view; render(); window.scrollTo(0, 0); }
    const target = s.center ? null : pick(s.sel);
    if (target && getComputedStyle(target).position !== 'fixed' && !target.closest('.top,.tabbar') && !inView(target)) {
      target.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
    }
    const swap = () => {
      fill(s, k);
      card.classList.add('snap');
      card.classList.remove('out-l', 'out-r');
      card.classList.add(dir > 0 ? 'in-r' : 'in-l');
      void card.offsetWidth;
      card.classList.remove('snap', 'in-r', 'in-l');
      lastKey = '';
      busy = false;
      const f = $('.tc-next', card); if (f) f.focus({ preventScroll: true });
      if (s.finale && !reduceMotion()) setTimeout(() => { FX.burst(70); SFX.win(); }, 260);
    };
    if (root.dataset.started) {
      card.classList.add(dir > 0 ? 'out-l' : 'out-r');
      setTimeout(swap, reduceMotion() ? 0 : 200);
    } else { root.dataset.started = '1'; swap(); }
    root._target = target; root._pad = s.pad ?? 10;
  }

  function place() {
    if (!root) return;
    raf = requestAnimationFrame(place);
    const t = root._target, pad = root._pad || 10, W = innerWidth, H = innerHeight;
    let x = 0, y = 0, w = 0, hh = 0, rad = 24;
    const live = t && t.isConnected;
    if (live) {
      const r = t.getBoundingClientRect(), cs = getComputedStyle(t);
      x = r.left - pad; y = r.top - pad; w = r.width + pad * 2; hh = r.height + pad * 2;
      rad = (parseFloat(cs.borderTopLeftRadius) || 12) + pad;
    }
    const narrow = W < 600, cw = Math.min(narrow ? W - 24 : (live ? 372 : 430), W - 24), ch = card.offsetHeight || 260;
    let cx, cy;
    if (!live) { cx = (W - cw) / 2; cy = Math.max(12, (H - ch) / 2); x = cx; y = cy; w = cw; hh = ch; }
    else if (narrow) {
      cx = 12;
      const below = y + hh + 14, above = y - ch - 14;
      cy = (y + hh / 2 > H * 0.55 && above > 12) ? above : (below + ch < H - 12 ? below : (above > 12 ? above : H - ch - 12));
    } else {
      cx = clamp(x + w / 2 - cw / 2, 12, W - cw - 12);
      if (y + hh + 16 + ch < H - 12) cy = y + hh + 16;
      else if (y - 16 - ch > 12) cy = y - 16 - ch;
      else { cy = clamp(y + hh / 2 - ch / 2, 12, H - ch - 12); cx = x + w + 18 + cw < W - 12 ? x + w + 18 : Math.max(12, x - 18 - cw); }
    }
    const key = [x, y, w, hh, cx, cy, cw].map(v => Math.round(v)).join(',');
    if (key === lastKey) return;
    lastKey = key;
    Object.assign(spot.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: hh + 'px', borderRadius: rad + 'px' });
    Object.assign(card.style, { left: cx + 'px', top: cy + 'px', width: cw + 'px' });
  }

  function next() {
    if (busy) return;
    SFX.click();
    const s = steps[i];
    if (s && s.finale) { end(); openGame('memory', { lvl: Journey.next('memory') }); return; }
    if (i >= steps.length - 1) { end(); return; }
    show(i + 1, 1);
  }
  function back() {
    if (busy) return;
    SFX.click();
    const s = steps[i];
    if (s && s.finale) { end(); return; }
    if (i === 0) { end(); return; }
    show(i - 1, -1);
  }
  function onKey(e) {
    if (!root) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); end(); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); next(); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); back(); return; }
    if (e.key === 'Tab') {
      const f = $$('button:not([hidden])', card).filter(b => b.offsetParent !== null);
      if (!f.length) return;
      const a = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(a + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  }
  function end() {
    if (!root) return;
    cancelAnimationFrame(raf); raf = 0;
    document.removeEventListener('keydown', onKeyRef, true);
    const r = root; root = null; card = null; spot = null; busy = false;
    r.classList.remove('on');
    setTimeout(() => r.remove(), reduceMotion() ? 0 : 320);
    if (!S.tour) { S.tour = 1; persist(); }
    try { (returnFocus && returnFocus.isConnected ? returnFocus : $('#brandBtn')).focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  function start(opts = {}) {
    if (root || CUR) return;
    returnFocus = document.activeElement;
    if (modalOpen()) closeModal();
    const begin = () => {
      steps = defs(); i = 0;
      try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) { window.scrollTo(0, 0); }
      build();
      onKeyRef = onKey;
      document.addEventListener('keydown', onKeyRef, true);
      show(0, 1);
      place();
    };
    if (VIEW !== 'today' || FILTER !== 'all' || QUERY) { FILTER = 'all'; QUERY = ''; VIEW = 'today'; render(); setTimeout(begin, 80); }
    else begin();
  }
  return { start, end, get active() { return !!root; } };
})();
