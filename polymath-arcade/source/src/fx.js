/* =====================================================================
   Motion helpers: springs, view transitions, tilt, counters, the mark
   ===================================================================== */
const cssVar = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
function hexRgb(str) {
  str = String(str || '').trim();
  if (str[0] === '#') { let s = str.slice(1); if (s.length === 3) s = s.split('').map(c => c + c).join(''); const n = parseInt(s.slice(0, 6), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; }
  const m = str.match(/rgba?\(([^)]+)\)/);
  if (m) { const p = m[1].split(/[\s,/]+/).filter(Boolean).map(Number); return [p[0] / 255, p[1] / 255, p[2] / 255]; }
  return [0.6, 0.66, 0.78];
}
function quietVT(vt) { if (vt) ['ready', 'finished', 'updateCallbackDone'].forEach(k => vt[k] && vt[k].catch(() => {})); return vt; }
function withVT(fn) {
  if (!document.startViewTransition || reduceMotion()) { fn(); return null; }
  try { return quietVT(document.startViewTransition(fn)); } catch (e) { fn(); return null; }
}
/* A damped spring stepped at 240 Hz, so it feels the same at any frame rate. v is the starting speed in units a second. */
function springTo(o) {
  const k = o.k || 420, c = 2 * Math.sqrt(k) * (o.z || 0.86), to = o.to; let x = o.from, v = o.v || 0, last = 0, id = 0, live = true;
  const done = () => { live = false; o.onUpdate(to); if (o.onDone) o.onDone(); };
  if (reduceMotion() || (Math.abs(x - to) < 0.5 && Math.abs(v) < 10)) { done(); return { stop() {} }; }
  const step = t => {
    if (!live) return;
    let dt = last ? Math.min(0.05, (t - last) / 1000) : 1 / 60; last = t;
    while (dt > 1e-6) { const s = Math.min(1 / 240, dt); v += (-k * (x - to) - c * v) * s; x += v * s; dt -= s; }
    if (Math.abs(x - to) < 0.35 && Math.abs(v) < 8) { done(); return; }
    o.onUpdate(x); id = requestAnimationFrame(step);
  };
  id = requestAnimationFrame(step);
  return { stop() { live = false; cancelAnimationFrame(id); } };
}
function bindTilt(el, max = 9) {
  if (reduceMotion() || matchMedia('(hover: none)').matches) return;
  let frame = 0, px = 0.5, py = 0.5;
  const apply = () => { frame = 0; el.style.setProperty('--rx', ((0.5 - py) * max).toFixed(2) + 'deg'); el.style.setProperty('--ry', ((px - 0.5) * max).toFixed(2) + 'deg'); };
  el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); px = clamp((e.clientX - r.left) / r.width, 0, 1); py = clamp((e.clientY - r.top) / r.height, 0, 1); el.classList.add('tilting'); if (!frame) frame = requestAnimationFrame(apply); });
  el.addEventListener('pointerleave', () => { cancelAnimationFrame(frame); frame = 0; el.classList.remove('tilting'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); });
}
function countUp(el, to, fmtFn = v => fmt(Math.round(v)), dur = 1000) {
  if (reduceMotion() || !Number.isFinite(to)) { el.textContent = fmtFn(to); return; }
  const t0 = performance.now();
  const step = now => { const f = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - f, 3); el.textContent = fmtFn(to * e); if (f < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function burstFrom(el, color, n) {
  if (!el || !el.getBoundingClientRect) return;
  const r = el.getBoundingClientRect(); FX.burstAt(r.left + r.width / 2, r.top + r.height / 2, color || cssVar('--accent'), n);
}
let TICKER = 0;
function startTicker() {
  clearInterval(TICKER);
  const upd = () => {
    const els = $$('.count b'); if (!els.length) return;
    const now = new Date(), mid = new Date(now); mid.setHours(24, 0, 0, 0);
    const s = Math.max(0, Math.floor((mid - now) / 1000)), txt = s >= 3600 ? `${Math.floor(s / 3600)} h ${Math.floor(s % 3600 / 60)} min` : `${Math.floor(s / 60)} min ${s % 60} s`;
    els.forEach(e => { if (e.textContent !== txt) e.textContent = txt; });
  };
  upd(); TICKER = setInterval(upd, 1000);
}
function placeTabInd() {
  const on = $('.tabbar button.on'), ind = $('.tab-ind'); if (!on || !ind) return;
  ind.style.width = on.offsetWidth + 'px'; ind.style.transform = `translateX(${on.offsetLeft}px)`;
}

/* The mark: an ivory polyhedron with one brass face, drawn live. Many sides, one mind. */
const Mark = (() => {
  const p = (1 + Math.sqrt(5)) / 2, k = 1 / Math.hypot(1, p);
  const V = [[-1, p, 0], [1, p, 0], [-1, -p, 0], [1, -p, 0], [0, -1, p], [0, 1, p], [0, -1, -p], [0, 1, -p], [p, 0, -1], [p, 0, 1], [-p, 0, -1], [-p, 0, 1]].map(v => v.map(a => a * k));
  const F = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  const L = [-0.42, -0.62, 0.66], live = new Set(); let raf = 0;
  function draw(m) {
    const cv = m.cv, d = Math.min(3, window.devicePixelRatio || 1), w = cv.clientWidth || m.size, W = Math.round(w * d); if (!W) return;
    if (cv.width !== W) { cv.width = W; cv.height = W; }
    const c = cv.getContext('2d'), R = W * 0.47, dark = effectiveTheme() === 'dark';
    const [ca, sa, cb, sb] = [Math.cos(m.a), Math.sin(m.a), Math.cos(m.b), Math.sin(m.b)];
    const P = V.map(([x, y, z]) => { const x1 = x * ca + z * sa, z1 = -x * sa + z * ca, y1 = y * cb - z1 * sb, z2 = y * sb + z1 * cb; return [x1, y1, z2]; });
    c.clearRect(0, 0, W, W); c.lineJoin = 'round';
    F.forEach((f, i) => {
      const [A, B, C] = f.map(q => P[q]), n = [A[0] + B[0] + C[0], A[1] + B[1] + C[1], A[2] + B[2] + C[2]], ln = Math.hypot(...n); if (n[2] <= 0) return;
      const lum = clamp((n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) / ln, 0, 1), hot = i === 4, t = 0.24 + 0.76 * lum;
      const base = hot ? [214, 160, 80] : dark ? [236, 229, 214] : [58, 82, 122], low = hot ? [120, 78, 26] : dark ? [92, 104, 126] : [18, 32, 56];
      c.fillStyle = `rgb(${base.map((v, j) => Math.round(low[j] + (v - low[j]) * t)).join(',')})`; c.strokeStyle = c.fillStyle; c.lineWidth = W * 0.012;
      c.beginPath(); [A, B, C].forEach((q, j) => { const X = W / 2 + q[0] * R, Y = W / 2 + q[1] * R; if (j) c.lineTo(X, Y); else c.moveTo(X, Y); }); c.closePath(); c.fill(); c.stroke();
    });
  }
  function tick(t) {
    raf = 0; let go = false;
    live.forEach(m => {
      if (!m.cv.isConnected) { live.delete(m); return; }
      const dt = Math.min(0.05, (t - (m.t || t)) / 1000); m.t = t;
      if (m.spin || Math.abs(m.v) > 0.02) { m.a += (m.v + (m.spin || 0)) * dt; m.b = m.b0 + Math.sin(m.a * 0.7) * 0.16; m.v *= Math.pow(0.12, dt); draw(m); go = true; }
    });
    if (go) raf = requestAnimationFrame(tick);
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  function el(size = 34, o = {}) {
    const cv = h('canvas', { class: o.cls || 'mark', 'aria-hidden': 'true' }), m = { cv, size, a: 0.5, b: -0.32, b0: -0.32, v: 0, spin: reduceMotion() ? 0 : o.spin || 0 };
    live.add(m); requestAnimationFrame(() => { draw(m); if (m.spin) wake(); });
    cv.kick = (v = 9) => { if (reduceMotion()) return; m.v = v; m.t = 0; wake(); }; cv.turn = a => { if (Math.abs(m.v) > 0.05) return; m.a = 0.5 + a; draw(m); };
    return cv;
  }
  return { el, repaint() { live.forEach(draw); } };
})();
