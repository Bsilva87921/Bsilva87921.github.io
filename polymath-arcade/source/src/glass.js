/* =====================================================================
   Glass: themes, bars that step aside, sheets on springs, menus, toasts
   ===================================================================== */

/* ---------- Theme: light, warm paper, dark, or whatever the device is set to ---------- */
const THEMES = [['auto', 'Match my device', 'auto'], ['light', 'Light', 'sun'], ['warm', 'Warm', 'warm'], ['dark', 'Dark', 'moon']];
const HOST_THEME = document.documentElement.getAttribute('data-theme');
function effectiveTheme() {
  const t = document.documentElement.getAttribute('data-theme');
  if (t === 'dark' || t === 'light' || t === 'warm') return t;
  return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function stampTheme(t) { const r = document.documentElement; if (t) r.setAttribute('data-theme', t); else if (HOST_THEME) r.setAttribute('data-theme', HOST_THEME); else r.removeAttribute('data-theme'); }
function applyTheme() { if (S.theme) stampTheme(S.theme); paintThemeBtns(); }
function paintThemeBtns() {
  const t = effectiveTheme(); $$('.theme-btn').forEach(b => { b.innerHTML = t === 'dark' ? ICON.moon : t === 'warm' ? ICON.warm : ICON.sun; b.setAttribute('aria-label', 'Theme: ' + t + '. Change it'); b.title = 'Change theme'; });
}
async function setTheme(t, from) {
  const before = effectiveTheme(); S.theme = t === 'auto' ? null : t; persist();
  const next = S.theme || (HOST_THEME === 'dark' || HOST_THEME === 'light' ? HOST_THEME : matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  if (next === before) { stampTheme(S.theme); themeChanged(); return; }
  const flip = (next === 'dark') !== (before === 'dark'), ready = flip ? await readyPics(next === 'dark') : null;
  const apply = () => { stampTheme(S.theme); if (flip) repaintPics(ready); Mark.repaint(); };
  const r = from && from.getBoundingClientRect ? from.getBoundingClientRect() : null, x = r && r.width ? r.left + r.width / 2 : innerWidth - 40, y = r && r.width ? r.top + r.height / 2 : 30;
  if (document.startViewTransition && !reduceMotion()) {
    const root = document.documentElement; root.classList.add('theme-vt');
    try {
      const vt = quietVT(document.startViewTransition(apply));
      vt.ready.then(() => { const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)); root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] }, { duration: 760, easing: 'cubic-bezier(.3,.7,.2,1)', pseudoElement: '::view-transition-new(root)' }); }).catch(() => {});
      const done = () => root.classList.remove('theme-vt'); vt.finished.then(done, done);
    } catch (e) { root.classList.remove('theme-vt'); apply(); }
  } else apply();
}
function themeMenu(btn) { const cur = S.theme || 'auto'; openPop(btn, THEMES.map(([id, label, ic]) => ({ icon: ICON[ic], label, on: cur === id, fn: () => setTheme(id, btn) }))); }
let lastDark = null;
function themeChanged() {
  paintThemeBtns(); const d = isDark(); if (lastDark !== null && lastDark !== d) repaintPics(); lastDark = d;
  if (CUR && CUR.onTheme) CUR.onTheme(); Mark.repaint();
}

/* ---------- The header and tab bar slide away as you read down and return as you scroll up ---------- */
const IMM = { y: 0, acc: 0, raf: 0 };
function immSet(on) { document.documentElement.classList.toggle('imm', !!on); }
function immTick() {
  IMM.raf = 0; const y = Math.max(0, scrollY), dy = y - IMM.y; IMM.y = y; $('.top').classList.toggle('stuck', y > 6);
  const mk = $('.brand .mark'); if (mk && mk.turn && !reduceMotion()) mk.turn(y / 260);
  if (CUR || modalOpen() || Tour.active || y < 90 || document.documentElement.scrollHeight - innerHeight - y < 120) { immSet(false); IMM.acc = 0; return; }
  IMM.acc = Math.sign(dy) === Math.sign(IMM.acc) ? IMM.acc + dy : dy;
  if (IMM.acc > 28) immSet(true); else if (IMM.acc < -30) immSet(false);
}
addEventListener('scroll', () => { if (!IMM.raf) IMM.raf = requestAnimationFrame(immTick); }, { passive: true });
document.addEventListener('focusin', e => { if (e.target.closest && e.target.closest('.top,.tabbar')) immSet(false); });

/* ---------- Sheets ----------
   openModal(content, { label, cls, foot, peek, onEsc }): on a phone a sheet rides up on a spring, follows the finger and
   can be flicked away; on wider screens it is a dialog. onEsc: null keeps it open until a button is pressed. */
let SH = null;
const wide = () => innerWidth >= 760;
const modalOpen = () => !!SH;
let modalEsc = null;
function openModal(content, opt = {}) {
  closePop(); const back = SH ? SH.back : document.activeElement; if (SH) dropSheet(SH);
  const body = h('div', { class: 'sheet-b' }, content), esc = opt.onEsc === undefined ? closeModal : opt.onEsc;
  const sheet = h('div', { class: 'sheet ' + (opt.cls || ''), role: 'dialog', 'aria-modal': 'true', 'aria-label': opt.label || 'Dialog', tabindex: '-1' },
    esc ? h('button', { class: 'grab', type: 'button', 'aria-label': 'Drag down to close', tabindex: '-1' }) : null, body,
    esc && !opt.noX ? h('button', { class: 'icon-btn sheet-x', type: 'button', 'aria-label': 'Close', html: ICON.close, onclick: () => esc() }) : null,
    opt.foot ? h('div', { class: 'sheet-f' }, opt.foot) : null);
  const scrim = h('div', { class: 'scrim', onclick: () => { if (esc) esc(); } }), root = h('div', { class: 'modal' }, scrim, sheet);
  document.body.append(root); document.body.classList.add('locked'); immSet(false);
  body.addEventListener('scroll', () => { const pic = body.querySelector('.gs-pic,.rs-pic'); sheet.classList.toggle('deep', body.scrollTop > (pic ? pic.offsetHeight - 24 : 10)); }, { passive: true });   // text fades out under the handle and the close button
  SH = { root, sheet, body, scrim, esc, back, foot: sheet.querySelector('.sheet-f'), y: 0, H: 0, peek: opt.peek || 0, state: 'closed', anim: null, g: null }; modalEsc = esc;
  if (wide()) {
    sheet.style.setProperty('--sy', '0px'); scrim.style.opacity = 1; SH.state = 'full';
    if (!reduceMotion()) { scrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 220 }); sheet.animate([{ opacity: 0, transform: 'translate(-50%,-47%) scale(.965)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)' }], { duration: 340, easing: 'cubic-bezier(.2,1,.3,1)' }); }
  } else { const g = shGeom(SH); SH.y = g.closed; shPaint(SH, SH.y); shTo(SH, g.hasPeek ? 'peek' : 'full'); shWire(SH); }
  const me = SH; setTimeout(() => { if (SH !== me) return; const f = sheet.querySelector('[data-autofocus]') || (matchMedia('(hover: hover)').matches && sheet.querySelector('.btn.primary')) || sheet; f.focus({ preventScroll: true }); }, 60);
  return sheet;
}
function dropSheet(s) { if (s.anim) s.anim.stop(); s.root.remove(); if (SH === s) { SH = null; modalEsc = null; } if (!SH) document.body.classList.remove('locked'); Depth.wake(); }
function closeModal() {
  closePop(); const s = SH; if (!s) return; SH = null; modalEsc = null; document.body.classList.remove('locked'); Depth.wake();
  s.root.style.pointerEvents = 'none';
  if (wide() || reduceMotion()) {
    const end = () => s.root.remove();
    if (reduceMotion()) end(); else { s.scrim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: 'forwards' }); const a = s.sheet.animate([{ opacity: 1, transform: 'translate(-50%,-50%) scale(1)' }, { opacity: 0, transform: 'translate(-50%,-49%) scale(.975)' }], { duration: 180, fill: 'forwards', easing: 'ease-in' }); a.onfinish = end; setTimeout(end, 260); }
  } else shTo(s, 'closed', s.v0 || 0);
  if (s.back && s.back.isConnected) try { s.back.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
}
function shGeom(s) { const H = s.sheet.offsetHeight, p = s.peek ? Math.round(innerHeight * s.peek) : 0, hasPeek = p > 0 && H > p + 90; return { full: 0, peek: hasPeek ? H - p : 0, closed: H + 34, hasPeek }; }
function shPaint(s, y) {
  s.y = y; const g = shGeom(s); s.sheet.style.setProperty('--sy', y.toFixed(1) + 'px'); s.scrim.style.opacity = clamp(1 - (y - g.peek) / Math.max(1, g.closed - g.peek), 0, 1).toFixed(3);
  if (s.foot) s.foot.style.transform = `translateY(${-clamp(y, 0, g.peek).toFixed(1)}px)`;
}
function shTo(s, state, v = 0) {
  const g = shGeom(s), to = g[state]; if (s.anim) s.anim.stop(); s.state = state; s.body.style.overflowY = state === 'peek' ? 'hidden' : '';
  s.anim = springTo({ from: s.y, to, v, k: state === 'closed' ? 340 : 400, z: state === 'closed' ? 1 : 0.84, onUpdate: y => shPaint(s, y), onDone: () => { s.anim = null; if (state === 'closed') s.root.remove(); } });
}
function shWire(s) {
  const el = s.sheet;
  el.addEventListener('touchstart', e => { if (e.touches.length !== 1 || e.target.closest('input,textarea,select,.no-drag')) { s.g = null; return; } const t = e.touches[0]; s.g = { x: t.clientX, y: t.clientY, base: s.y, drag: false, inB: s.body.contains(e.target), hist: [] }; }, { passive: true });
  el.addEventListener('touchmove', e => {
    const G = s.g; if (!G || SH !== s) return; const t = e.touches[0], dx = t.clientX - G.x, dy = t.clientY - G.y;
    if (!G.drag) {
      if (Math.abs(dy) < 7 && Math.abs(dx) < 10) return;
      if (Math.abs(dx) > Math.abs(dy)) { s.g = null; return; }
      if (G.inB && !(dy > 0 && s.body.scrollTop <= 0 && s.esc) && !(dy < 0 && s.state === 'peek')) { s.g = null; return; }
      if (!s.esc && !G.inB) { s.g = null; return; }
      G.drag = true; G.y = t.clientY; G.base = s.y; if (s.anim) { s.anim.stop(); s.anim = null; }
    }
    e.preventDefault(); let y = G.base + (t.clientY - G.y); if (y < 0) y = -Math.pow(-y, 0.7); shPaint(s, y); G.hist.push([performance.now(), y]); if (G.hist.length > 6) G.hist.shift();
  }, { passive: false });
  const end = () => {
    const G = s.g; s.g = null; if (!G || !G.drag || SH !== s) return;
    const a = G.hist[0], b = G.hist[G.hist.length - 1], v = a && b && b[0] > a[0] ? (b[1] - a[1]) / ((b[0] - a[0]) / 1000) : 0, g = shGeom(s), at = s.y + v * 0.2;
    let st = g.hasPeek ? (at < g.peek / 2 ? 'full' : at < (g.peek + g.closed) / 2 ? 'peek' : 'closed') : (at < g.closed * 0.34 ? 'full' : 'closed');
    if (g.hasPeek && v > 900 && G.base < 10 && st === 'full') st = 'peek';
    if (st === 'closed') { if (s.esc) { s.v0 = v; s.esc(); if (SH === s) shTo(s, g.hasPeek ? 'peek' : 'full', v); } else shTo(s, 'full', v); } else shTo(s, st, v);
    el.classList.add('dragged'); setTimeout(() => el.classList.remove('dragged'), 280);
  };
  el.addEventListener('touchend', end); el.addEventListener('touchcancel', end);
  el.addEventListener('click', e => { if (el.classList.contains('dragged')) { e.preventDefault(); e.stopPropagation(); } }, true);
  s.sheet.querySelector('.grab')?.addEventListener('click', () => { const g = shGeom(s); if (s.state === 'peek') shTo(s, 'full'); else if (g.hasPeek) shTo(s, 'peek'); else if (s.esc) s.esc(); });
}
addEventListener('resize', () => { const s = SH; if (!s) return; if (wide()) { s.sheet.style.setProperty('--sy', '0px'); if (s.foot) s.foot.style.transform = ''; s.body.style.overflowY = ''; } else if (!s.g && !s.anim) shPaint(s, shGeom(s)[s.state === 'peek' && !shGeom(s).hasPeek ? 'full' : s.state]); });
function trapTab(e) {
  if (!SH || e.key !== 'Tab') return; const f = $$('button:not(:disabled),a[href],input,select,summary,[tabindex="0"]', SH.sheet).filter(x => x.offsetParent !== null && x.tabIndex >= 0); if (!f.length) return;
  const a = document.activeElement, i = f.indexOf(a); if (e.shiftKey ? i <= 0 : i === f.length - 1 || i < 0) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
}

/* ---------- A small glass menu that opens from the button you pressed ---------- */
let POP = null;
function closePop() { if (!POP) return; const p = POP; POP = null; document.removeEventListener('pointerdown', p.out, true); p.el.remove(); }
function openPop(btn, items) {
  if (POP) { const same = POP.btn === btn; closePop(); if (same) return; }
  const el = h('div', { class: 'pop', role: 'menu' }, items.map(it => h('button', { type: 'button', role: 'menuitemradio', 'aria-checked': String(!!it.on), onclick: () => { closePop(); it.fn(); } }, h('span', { html: it.icon || '', style: 'display:grid' }), it.label, it.on ? h('span', { class: 'ck', html: ICON.check }) : null)));
  document.body.append(el); const r = btn.getBoundingClientRect(), w = el.offsetWidth, hh = el.offsetHeight;
  el.style.left = clamp(r.right - w, 10, innerWidth - w - 10) + 'px'; el.style.top = (r.bottom + hh + 14 > innerHeight ? Math.max(10, r.top - hh - 8) : r.bottom + 8) + 'px';
  const out = e => { if (!el.contains(e.target) && !btn.contains(e.target)) closePop(); }; POP = { el, btn, out }; document.addEventListener('pointerdown', out, true);
  const on = el.querySelector('[aria-checked="true"]') || el.querySelector('button'); if (on) on.focus({ preventScroll: true });
}
function toast(msg, ms = 2400) { const t = h('div', { class: 'toast' }, msg); $('#toast').append(t); setTimeout(() => t.remove(), ms); }
