/* A clock the tests can wind forward by hand: timers and frames run in order, as fast as the machine allows. */
(() => {
  let now = 0, id = 1; const T = new Map(), RD = Date, t0 = RD.now(), F = 40;
  const add = (fn, ms, rep, a, raf) => { const i = id++; T.set(i, { t: raf ? (Math.floor(now / F) + 1) * F : now + Math.max(1, +ms || 0), fn, rep: rep ? Math.max(1, +ms || 0) : 0, a, raf }); return i; };
  window.setTimeout = (f, ms, ...a) => add(f, ms, false, a); window.setInterval = (f, ms, ...a) => add(f, ms, true, a); window.clearTimeout = window.clearInterval = window.cancelAnimationFrame = i => { T.delete(i); }; window.requestAnimationFrame = f => add(f, 0, false, null, true);
  performance.now = () => now; window.Date = class extends RD { constructor(...a) { if (a.length) super(...a); else super(t0 + now); } static now() { return t0 + now; } };
  window.VC = { run(ms) { const end = now + ms; for (;;) { let bi = 0, b = null; for (const [i, x] of T) if (x.t <= end && (!b || x.t < b.t)) { b = x; bi = i; } if (!b) break; now = Math.max(now, b.t); if (b.rep) b.t = now + b.rep; else T.delete(bi); if (typeof b.fn === 'function') b.fn(...(b.raf ? [now] : b.a)); } now = end; }, get now() { return now; } };
})();
