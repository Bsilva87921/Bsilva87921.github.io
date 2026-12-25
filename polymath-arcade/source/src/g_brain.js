/* =====================================================================
   Brain: Echo, Track the Orbs, Quick Glance, Task Switch,
   Mental Rotation, Shape Matrix, Ring Tower
   ===================================================================== */
const starsBy = (v, T) => T.filter(t => v >= t - 1e-9).length;
/* the current theme's colors, read once so drawing code doesn't ask for them sixty times a second */
function gpal() { const o = { dark: effectiveTheme() === 'dark' }; for (const k of ['bg', 'bg-2', 'paper', 'paper-2', 'raise', 'ink', 'ink-2', 'ink-3', 'ink-4', 'line', 'line-2', 'accent', 'accent-ink', 'accent-soft', 'tone', 'brass', 'brass-2', 'good', 'bad', 'glow']) o[k.replace('-', '')] = cssVar('--' + k); return o; }
/* a crisp canvas that fills its box and redraws itself when the size or the theme changes */
function gameCanvas(ctx, ratio, draw, label) {
  const cv = h('canvas', { class: 'gc', role: 'img', 'aria-label': label || null }), box = h('div', { class: 'gc-box' }, cv);
  const o = { cv, box, c: cv.getContext('2d'), w: 0, h: 0, d: 1, p: gpal(), onSize: null,
    draw() { if (!o.w) return; o.c.setTransform(o.d, 0, 0, o.d, 0, 0); o.c.clearRect(0, 0, o.w, o.h); draw(o.c, o.w, o.h, o.p); },
    at(e) { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) * o.w / b.width, (e.clientY - b.top) * o.h / b.height]; } };
  o.fit = () => {
    const w = box.clientWidth; if (!w) return;
    const hh = Math.round(w * (typeof ratio === 'function' ? ratio(w) : ratio)), d = Math.min(2.5, window.devicePixelRatio || 1);
    if (o.w === w && o.h === hh && o.d === d) return;
    o.w = w; o.h = hh; o.d = d; cv.width = Math.round(w * d); cv.height = Math.round(hh * d); cv.style.height = hh + 'px'; if (o.onSize) o.onSize(); o.draw();
  };
  const ro = window.ResizeObserver ? new ResizeObserver(o.fit) : null; if (ro) ro.observe(box); requestAnimationFrame(() => { if (!ctx.dead) o.fit(); });
  ctx.onCleanup(() => ro && ro.disconnect());
  const was = ctx.onTheme; ctx.onTheme = () => { if (was) was(); o.p = gpal(); if (o.onSize) o.onSize(); o.draw(); };
  return o;
}
function rrect(c, x, y, w, hh, r) { r = Math.min(r, w / 2, hh / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + hh, r); c.arcTo(x + w, y + hh, x, y + hh, r); c.arcTo(x, y + hh, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

/* ---------- Echo (dual n-back) ---------- */
const ECHO_SET = 'CHKLQRST';
/* a stream where about a third of the steps repeat the one N back; harder levels add near misses one step off */
function echoStream(r, len, N, k, lure) {
  const T = len - N, hit = new Set(r.sample([...Array(T).keys()], Math.round(T * 0.32))), a = [];
  for (let i = 0; i < len; i++) {
    const j = i - N; if (j >= 0 && hit.has(j)) { a.push(a[j]); continue; }
    let v, t = 0; do { v = lure && N > 1 && j >= 1 && t < 4 && r.chance(0.3) ? a[r.chance(0.5) ? j + 1 : j - 1] : r.int(0, k - 1); } while (j >= 0 && v === a[j] && t++ < 40);
    a.push(j >= 0 && v === a[j] ? (v + 1) % k : v);
  }
  return a;
}
IMPL.echo = {
  play(ctx) {
    const r = ctx.r, si = ctx.L ? ctx.L.si : 1, [N, dual, base] = [[1, 1, 2700], [2, 0, 2500], [2, 1, 2900], [2, 1, 2500], [2, 1, 2150], [3, 0, 2400], [3, 1, 2700], [3, 1, 2300], [4, 1, 2800], [4, 1, 2300]][ctx.diff - 1];
    const TR = [16, 20, 20, 20, 26][si], LEN = TR + N, pace = base * [1.15, 1, 1.05, 0.8, 1][si] * (S.relaxed ? 1.35 : 1), SLIPS = ctx.lives ? 6 : 0, back = N === 1 ? 'one step back' : `${['', '', 'two', 'three', 'four'][N]} steps back`;
    const P = echoStream(r, LEN, N, 9, ctx.diff >= 5), Q = echoStream(r, LEN, N, ECHO_SET.length, ctx.diff >= 5);
    let i = -1, hits = 0, fa = 0, miss = 0, score = 0, run = 0, best = 0, said = {}, live = false;
    const cells = [...Array(9)].map(() => h('div', { class: 'ec-cell' }, h('span'))), grid = h('div', { class: 'ec-grid', 'aria-hidden': 'true' }, cells);
    const say = h('p', { class: 'prompt', 'aria-live': 'polite', html: `Compare each step with the one <b>${back}</b>.` });
    const bP = h('button', { class: 'btn big ec-btn', type: 'button', onclick: () => press('p') }, 'Same place'), bL = h('button', { class: 'btn big ec-btn', type: 'button', onclick: () => press('l') }, 'Same letter');
    ctx.body.append(h('div', { class: 'stack' }, say, grid, h('div', { class: dual ? 'yn' : 'yn one' }, bP, dual ? bL : null)));
    const isT = k => i >= N && (k === 'p' ? P[i] === P[i - N] : Q[i] === Q[i - N]), btn = k => (k === 'p' ? bP : bL), flash = (k, c) => { const b = btn(k); b.classList.remove('ok', 'no', 'late'); void b.offsetWidth; b.classList.add(c); };
    const hud = () => { ctx.hud('score', 'Score', fmt(score)); ctx.hud('step', 'Step', `${Math.max(0, i + 1)}/${LEN}`); if (SLIPS) ctx.hud('lives', 'Slips left', String(Math.max(0, SLIPS - fa - miss - 1))); };
    function press(k) {
      if (!live || said[k] || ctx.done || (k === 'l' && !dual)) return;
      if (i < N) { say.innerHTML = `Nothing to compare yet. Wait for step <b>${N + 1}</b>.`; return; }
      said[k] = 1;
      if (isT(k)) { hits++; run++; best = Math.max(best, run); score += 100 + Math.min(run, 5) * 10; SFX.pop(); flash(k, 'ok'); } else { fa++; run = 0; score = Math.max(0, score - 50); SFX.bad(); buzz(); flash(k, 'no'); }
      hud();
    }
    function settle() { for (const k of dual ? ['p', 'l'] : ['p']) if (isT(k) && !said[k]) { miss++; run = 0; flash(k, 'late'); } }
    function step() {
      if (i >= 0) settle(); i++; said = {}; live = true;
      if (i >= LEN || (SLIPS && fa + miss >= SLIPS)) { live = false; return ctx.wait(end, 500); }
      hud(); const c = cells[P[i]]; c.firstChild.textContent = dual ? ECHO_SET[Q[i]] : ''; c.classList.add('lit'); SFX.tick();
      if (i === N) say.innerHTML = `Is it the same as <b>${back}</b>?`;
      ctx.wait(() => c.classList.remove('lit'), Math.min(1150, pace * 0.52)); ctx.wait(step, pace);
    }
    function end() {
      const goals = (dual ? ['p', 'l'] : ['p']).reduce((a, k) => a + [...Array(LEN).keys()].filter(j => j >= N && (k === 'p' ? P[j] === P[j - N] : Q[j] === Q[j - N])).length, 0), net = (hits - fa) / goals;
      const out = SLIPS && fa + miss >= SLIPS && i < LEN;
      ctx.finish({ score, stars: out ? 0 : starsBy(net, [0.35, 0.6, 0.82].map(x => Math.min(0.92, x * ctx.kG))), perf: clamp(net, 0, 1), maxCombo: best, title: out ? 'Out of slips' : undefined,
        summary: [['Matches caught', `${hits}/${goals}`], ['False alarms', String(fa)], ['Looked back', N === 1 ? '1 step' : `${N} steps`]],
        lesson: 'Try rehearsing the last few steps as a short run, like “C, K, T”, and dropping the oldest each time a new one arrives. When you miss one, let it go: chasing it costs you the next two.' });
    }
    ctx.onKey(e => { if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === ' ') { press('p'); return true; } if (e.key === 'ArrowRight' || e.key === 'l') { press('l'); return true; } return false; });
    hud(); ctx.wait(step, 1500);
  }
};

/* ---------- Track the Orbs (multiple object tracking) ---------- */
function orbSprite(R, d, kind, dark) {
  const s = Math.ceil(R * 3.4 * d), cv = document.createElement('canvas'), m = s / 2, q = R * d; cv.width = cv.height = s; const c = cv.getContext('2d');
  if (kind === 'lit') { const g = c.createRadialGradient(m, m, q * 0.7, m, m, q * 1.68); g.addColorStop(0, 'rgba(255,196,112,.62)'); g.addColorStop(1, 'rgba(255,196,112,0)'); c.fillStyle = g; c.fillRect(0, 0, s, s); }
  else { const g = c.createRadialGradient(m, m + q * 0.42, q * 0.3, m, m + q * 0.42, q * 1.2); g.addColorStop(0, dark ? 'rgba(0,0,0,.6)' : 'rgba(26,34,48,.34)'); g.addColorStop(1, 'rgba(26,34,48,0)'); c.fillStyle = g; c.fillRect(0, 0, s, s); }
  const st = kind === 'lit' ? ['#fffaf0', '#ffe2b0', '#f3b45c', '#c17a26'] : kind === 'bad' ? ['#f3c9bf', '#c9776a', '#9f4539', '#6d2a21'] : ['#c4d3ea', '#6582b0', '#2f4a78', '#14233f'];
  const g = c.createRadialGradient(m - q * 0.36, m - q * 0.44, q * 0.04, m - q * 0.08, m - q * 0.1, q * 1.12); [0, 0.3, 0.72, 1].forEach((a, i) => g.addColorStop(a, st[i]));
  c.fillStyle = g; c.beginPath(); c.arc(m, m, q, 0, 7); c.fill();
  c.save(); c.beginPath(); c.arc(m, m, q, 0, 7); c.clip();
  const rim = c.createRadialGradient(m + q * 0.3, m + q * 0.5, q * 0.5, m + q * 0.1, m + q * 0.12, q * 1.12); rim.addColorStop(0, 'rgba(255,255,255,0)'); rim.addColorStop(0.82, 'rgba(255,255,255,0)'); rim.addColorStop(1, kind === 'lit' ? 'rgba(255,246,226,.5)' : 'rgba(214,228,250,.42)'); c.fillStyle = rim; c.fillRect(0, 0, s, s);
  c.translate(m - q * 0.36, m - q * 0.46); c.rotate(-0.6); c.scale(1, 0.62); const sp = c.createRadialGradient(0, 0, 0, 0, 0, q * 0.34); sp.addColorStop(0, 'rgba(255,255,255,.95)'); sp.addColorStop(0.5, 'rgba(255,255,255,.55)'); sp.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = sp; c.beginPath(); c.arc(0, 0, q * 0.34, 0, 7); c.fill(); c.restore();
  return cv;
}
IMPL.orbs = {
  play(ctx) {
    const r = ctx.r, si = ctx.L ? ctx.L.si : 1, D = ctx.diff - 1, TR = [6, 8, 8, 8, 10][si], K = [2, 2, 3, 3, 3, 4, 4, 4, 5, 5][D], NB = K + [5, 6, 6, 7, 8, 7, 8, 9, 8, 9][D];
    let speed = [0.2, 0.24, 0.24, 0.28, 0.32, 0.3, 0.34, 0.38, 0.36, 0.42][D] * (si === 3 ? 1.35 : 1) * (S.relaxed ? 0.72 : 1), trial = 0, found = 0, wrong = 0, perfect = 0, score = 0, phase = 'wait', orbs = [], left = 0, picks = 0, last = 0, R = 18, spr = {}, foc = -1, t = 0;
    const HOLD = 5 + D * 0.28, say = h('p', { class: 'prompt', 'aria-live': 'polite' }, 'Get ready…');
    const G = gameCanvas(ctx, w => (w < 520 ? 1 : 0.64), paint, 'Orbs moving around a board'); G.cv.classList.add('board'); G.cv.style.touchAction = 'manipulation';
    G.onSize = () => { const o = R; R = clamp(Math.sqrt(G.w * G.h) * 0.047, 15, 27); spr = { base: orbSprite(R, G.d, 'base', G.p.dark), lit: orbSprite(R, G.d, 'lit', G.p.dark), bad: orbSprite(R, G.d, 'bad', G.p.dark) }; orbs.forEach(b => { b.x = clamp(b.x, R, G.w - R); b.y = clamp(b.y, R, G.h - R); }); return o; };
    ctx.body.append(h('div', { class: 'stack' }, say, G.box));
    const hud = () => { ctx.hud('score', 'Score', fmt(score)); ctx.hud('round', 'Round', `${Math.max(1, Math.min(trial, TR))}/${TR}`); if (ctx.lives) ctx.hud('lives', 'Misses left', String(Math.max(0, ctx.lives - wrong - 1))); };
    function paint(c) {
      const S2 = R * 3.4, put = (s, b, a) => { c.globalAlpha = a; c.drawImage(s, b.x - S2 / 2, b.y - S2 / 2, S2, S2); };
      orbs.slice().sort((a, b) => a.y - b.y).forEach(b => {
        put(spr.base, b, 1); if (b.lit > 0.01) put(b.no ? spr.bad : spr.lit, b, b.lit); c.globalAlpha = 1;
        if (b.ring) { c.strokeStyle = b.ring === 'ok' ? G.p.good : b.ring === 'no' ? G.p.bad : G.p.brass2; c.lineWidth = 3; if (b.ring === 'was') c.setLineDash([5, 5]); c.beginPath(); c.arc(b.x, b.y, R + 5, 0, 7); c.stroke(); c.setLineDash([]); }
        if (orbs[foc] === b) { c.strokeStyle = G.p.ink; c.lineWidth = 2; c.beginPath(); c.arc(b.x, b.y, R + 10, 0, 7); c.stroke(); }
      });
      c.globalAlpha = 1;
    }
    function deal() {
      if (trial >= TR || (ctx.lives && wrong >= ctx.lives)) return end();
      trial++; picks = 0; foc = -1; hud(); G.fit(); orbs = []; let guard = 0;
      while (orbs.length < NB && guard++ < 4000) { const x = r.float(R * 1.4, G.w - R * 1.4), y = r.float(R * 1.4, G.h - R * 1.4); if (orbs.every(b => Math.hypot(b.x - x, b.y - y) > R * (guard < 2500 ? 2.7 : 2.1))) { const a = r.float(0, 6.283); orbs.push({ x, y, a, goal: orbs.length < K, lit: 0 }); } }
      phase = 'cue'; left = 2; say.innerHTML = `Remember the <b>${K} glowing orbs</b>.`; SFX.pop();
    }
    function move(dt) {
      const v = speed * Math.min(G.w, G.h * 1.25);
      for (const b of orbs) { b.a += RNG.normal(0, 1.1) * Math.sqrt(dt); b.x += Math.cos(b.a) * v * dt; b.y += Math.sin(b.a) * v * dt; if (b.x < R || b.x > G.w - R) { b.a = Math.PI - b.a; b.x = clamp(b.x, R, G.w - R); } if (b.y < R || b.y > G.h - R) { b.a = -b.a; b.y = clamp(b.y, R, G.h - R); } }
      for (let i = 0; i < orbs.length; i++) for (let j = i + 1; j < orbs.length; j++) {
        const p = orbs[i], q = orbs[j], dx = q.x - p.x, dy = q.y - p.y, ds = Math.hypot(dx, dy) || 0.01, min = R * 2.06; if (ds >= min) continue;
        const nx = dx / ds, ny = dy / ds, ov = (min - ds) / 2; p.x -= nx * ov; p.y -= ny * ov; q.x += nx * ov; q.y += ny * ov;
        const pv = [Math.cos(p.a), Math.sin(p.a)], qv = [Math.cos(q.a), Math.sin(q.a)], rel = (qv[0] - pv[0]) * nx + (qv[1] - pv[1]) * ny; if (rel < 0) { p.a = Math.atan2(pv[1] + rel * ny, pv[0] + rel * nx); q.a = Math.atan2(qv[1] - rel * ny, qv[0] - rel * nx); }
      }
    }
    function loop(now) {
      const dt = Math.min(0.034, (now - (last || now)) / 1000); last = now;
      if (!ctx.paused && !document.hidden && G.w) {
        t += dt; left -= dt;
        if (phase === 'cue') { orbs.forEach(b => { if (b.goal) b.lit = clamp(b.lit + dt * 5, 0, 0.86 + 0.14 * Math.sin(t * 7)); }); if (left <= 0) { phase = 'move'; left = HOLD; say.textContent = 'Now keep track of them.'; } }
        else if (phase === 'move') { orbs.forEach(b => { b.lit = Math.max(0, b.lit - dt * 3); }); if (left < HOLD - 0.35) move(dt); if (left <= 0) { phase = 'pick'; say.innerHTML = `Which <b>${K}</b> were glowing? Tap them.`; SFX.tick(); } }
        else orbs.forEach(b => { if (b.ring) b.lit = Math.min(1, b.lit + dt * 6); });
      }
      G.draw(); ctx.raf(loop);
    }
    function pick(b) {
      if (phase !== 'pick' || !b || b.ring) return; picks++;
      if (b.goal) { b.ring = 'ok'; found++; score += 50; SFX.pop(); const q = G.cv.getBoundingClientRect(); FX.burstAt(q.left + b.x * q.width / G.w, q.top + b.y * q.height / G.h, G.p.brass2, 10); } else { b.ring = 'no'; b.no = 1; wrong++; SFX.bad(); buzz(); }
      hud();
      if (picks >= K || (ctx.lives && wrong >= ctx.lives)) {
        phase = 'show'; const all = orbs.filter(x => x.goal && x.ring === 'ok').length, ok = all === K; orbs.forEach(x => { if (x.goal && !x.ring) x.ring = 'was'; });
        if (ok) { perfect++; score += 100; SFX.good(); speed *= 1.06; } else if (all <= K / 2) speed *= 0.94;
        say.innerHTML = ok ? '<b>All of them.</b> A touch faster next time.' : `You kept <b>${all} of ${K}</b>. The dashed ones got away.`; hud(); ctx.wait(deal, ok ? 1100 : 1900);
      }
    }
    G.cv.addEventListener('pointerdown', e => { const [x, y] = G.at(e); let b = null, bd = R * 1.75; orbs.forEach(o => { const d = Math.hypot(o.x - x, o.y - y); if (d < bd) { bd = d; b = o; } }); foc = -1; pick(b); });
    ctx.onKey(e => { if (phase !== 'pick') return false; if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const o = orbs.map((b, i) => i).sort((a, b) => orbs[a].x - orbs[b].x), k = o.indexOf(foc); foc = o[(k + (e.key === 'ArrowRight' ? 1 : o.length - 1) + (k < 0 && e.key === 'ArrowLeft' ? 1 : 0)) % o.length]; return true; } if ((e.key === 'Enter' || e.key === ' ') && foc >= 0) { pick(orbs[foc]); return true; } return false; });
    function end() {
      const f = found / (K * TR), out = ctx.lives && wrong >= ctx.lives;
      ctx.finish({ score, stars: out ? 0 : starsBy(f, [0.62, 0.78, 0.9].map(x => Math.min(0.96, x * ctx.kG))), perf: f, title: out ? 'Three slipped away' : undefined, summary: [['Orbs kept', `${found}/${K * TR}`], ['Perfect rounds', `${perfect}/${TR}`], ['Tracked at once', String(K)]],
        lesson: 'Most people can follow about four moving things at once. It helps to rest your eyes on the middle of the group and see the orbs as corners of one shape that stretches and turns.' });
    }
    ctx.peek = () => ({ phase, orbs, w: G.w }); hud(); ctx.raf(loop); ctx.wait(deal, 700);
  }
};

/* ---------- Quick Glance (useful field of view) ---------- */
const GL_ICON = { star: 'M12 3l2.7 5.6 6.1.8-4.5 4.2 1.2 6.1L12 16.8l-5.5 2.9 1.2-6.1L3.2 9.4l6.1-.8z', moon: 'M20 14.2A8 8 0 0 1 9.8 4a8 8 0 1 0 10.2 10.2z', heart: 'M12 20.5S3.5 15.7 3.5 9.5A4.7 4.7 0 0 1 12 6.7a4.7 4.7 0 0 1 8.5 2.8c0 6.2-8.5 11-8.5 11z', drop: 'M12 3.2c3.6 4.6 6.3 7.800 6.3 11.2A6.300 6.300 0 0 1 12 20.8a6.300 6.300 0 0 1-6.3-6.4c0-3.400 2.700-6.600 6.300-11.200z' };
const GL_MS = [500, 400, 320, 250, 200, 160, 133, 117, 100, 83, 67, 50, 33];
IMPL.glance = {
  play(ctx) {
    const r = ctx.r, si = ctx.L ? ctx.L.si : 1, d = ctx.diff, TR = [12, 16, 16, 16, 20][si], kinds = d >= 4 ? ['star', 'moon', 'heart', 'drop'] : ['star', 'moon'], crowd = d >= 3 || si === 2, thick = d >= 7 || (si === 2 && d >= 4), RAD = 0.29 + 0.013 * d, T = ctx.goal([7, 10, 13].map(x => x * TR / 16));
    let lv = clamp([0, 0, 1, 1, 2, 2, 3, 3, 4, 4][d - 1] + (si === 3 ? 2 : 0) - (S.relaxed ? 1 : 0), 0, 6), trial = 0, right = 0, score = 0, streak = 0, best = 999, fast = true, phase = 'wait', t0 = 0, Q = null, okMid = false, shown = 0, pick = -1;
    const say = h('p', { class: 'prompt', 'aria-live': 'polite' }, 'Rest your eyes on the center.'), G = gameCanvas(ctx, w => (w < 520 ? 0.98 : 0.72), paint, 'A field with a center point and eight spots around it'); G.cv.classList.add('board');
    const mids = h('div', { class: 'gl-mids' }, kinds.map(k => h('button', { class: 'btn', type: 'button', 'aria-label': k, onclick: () => mid(k), html: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${GL_ICON[k]}"/></svg>` })));
    ctx.body.append(h('div', { class: 'stack' }, say, G.box, mids));
    const spot = (i, w, hh, f = 1) => { const a = -Math.PI / 2 + i * Math.PI / 4, m = Math.min(w, hh); return [w / 2 + Math.cos(a) * m * RAD * f * clamp(w / hh, 1.04, 1.32), hh / 2 + Math.sin(a) * m * RAD * f]; };
    const glyph = (c, k, x, y, s, col) => { c.save(); c.translate(x - s / 2, y - s / 2); c.scale(s / 24, s / 24); c.fillStyle = col; c.fill(new Path2D(GL_ICON[k])); c.restore(); };
    const ball = (c, x, y, R, lit) => { const g = c.createRadialGradient(x - R * 0.35, y - R * 0.42, R * 0.05, x, y, R); (lit ? ['#fff6e2', '#f7c77e', '#c98931'] : ['#c4d3ea', '#5b78a6', '#24395e']).forEach((q, i) => g.addColorStop(i / 2, q)); c.fillStyle = g; c.beginPath(); c.arc(x, y, R, 0, 7); c.fill(); };
    function paint(c, w, hh, p) {
      const m = Math.min(w, hh), R = m * 0.038;
      for (let i = 0; i < 8; i++) { const [x, y] = spot(i, w, hh), on = phase === 'where'; c.strokeStyle = on ? p.ink3 : p.line2; c.lineWidth = on ? 2 : 1.5; c.beginPath(); c.arc(x, y, R * (on ? 1.5 : 1.25), 0, 7); c.stroke(); }
      if (phase === 'fix' || phase === 'wait') { c.strokeStyle = p.ink2; c.lineWidth = 2.5; c.lineCap = 'round'; c.beginPath(); c.moveTo(w / 2 - 9, hh / 2); c.lineTo(w / 2 + 9, hh / 2); c.moveTo(w / 2, hh / 2 - 9); c.lineTo(w / 2, hh / 2 + 9); c.stroke(); }
      if (phase === 'flash') { glyph(c, Q.mid, w / 2, hh / 2, m * 0.13, p.ink); for (let i = 0; i < 8; i++) { const [x, y] = spot(i, w, hh); if (i === Q.at) ball(c, x, y, R * 1.15, true); else if (crowd) ball(c, x, y, R * 1.15, false); if (thick) { const [a, b] = spot(i + 0.5, w, hh, 0.66); ball(c, a, b, R * 0.9, false); } } }
      if (phase === 'mask') { c.fillStyle = p.ink4; Q.noise.forEach(([a, b, s, q]) => { c.globalAlpha = 0.32; c.save(); c.translate(a * w, b * hh); c.rotate(q); rrect(c, -s * m / 2, -s * m / 5, s * m, s * m * 0.4, 4); c.fill(); c.restore(); }); c.globalAlpha = 1; }
      if (phase === 'show') { glyph(c, Q.mid, w / 2, hh / 2, m * 0.13, okMid ? p.good : p.bad); const [x, y] = spot(Q.at, w, hh); ball(c, x, y, R * 1.15, true); c.lineWidth = 3; c.strokeStyle = pick === Q.at ? p.good : p.brass2; c.beginPath(); c.arc(x, y, R * 1.9, 0, 7); c.stroke(); if (pick >= 0 && pick !== Q.at) { const [a, b] = spot(pick, w, hh); c.strokeStyle = p.bad; c.beginPath(); c.arc(a, b, R * 1.9, 0, 7); c.stroke(); } }
    }
    const hud = () => { ctx.hud('score', 'Score', fmt(score)); ctx.hud('ms', 'Flash', GL_MS[lv] + ' ms'); ctx.hud('round', 'Round', `${Math.max(1, trial)}/${TR}`); };
    function next() {
      if (trial >= TR) return end(); trial++; hud(); mids.classList.remove('on'); pick = -1; okMid = false;
      Q = { mid: r.pick(kinds), at: r.int(0, 7), noise: [...Array(64)].map(() => [r.next(), r.next(), r.float(0.05, 0.13), r.float(0, 3.1)]) };
      phase = 'fix'; say.textContent = 'Eyes on the center.'; G.draw(); ctx.wait(flash, r.int(700, 1150));
    }
    /* the flash is timed by the screen itself: it stays for the nearest whole number of frames */
    function flash() { if (ctx.paused || document.hidden) return ctx.wait(flash, 250); phase = 'flash'; t0 = 0; G.draw(); const ms = GL_MS[lv]; const tick = now => { if (!t0) { t0 = now; return ctx.raf(tick); } if (now - t0 < ms - 7) return ctx.raf(tick); shown = now - t0; phase = 'mask'; G.draw(); ctx.wait(() => { phase = 'what'; G.draw(); say.innerHTML = 'What was in the <b>middle</b>?'; mids.classList.add('on'); }, 170); }; ctx.raf(tick); }
    function mid(k) { if (phase !== 'what') return; okMid = k === Q.mid; SFX.click(); phase = 'where'; mids.classList.remove('on'); say.innerHTML = 'And where was the <b>glowing ball</b>? Tap the spot.'; G.draw(); }
    function where(i) {
      if (phase !== 'where') return; pick = i; phase = 'show'; const ok = okMid && i === Q.at;
      if (ok) { right++; streak++; best = Math.min(best, GL_MS[lv]); score += 100 + Math.round((500 - GL_MS[lv]) / 5); SFX.good(); if (fast || streak >= 2) { lv = Math.min(GL_MS.length - 1, lv + 1); streak = 0; } } else { fast = false; streak = 0; SFX.bad(); lv = Math.max(0, lv - 1); }
      say.innerHTML = ok ? '<b>Both right.</b>' : okMid ? 'Middle right, but the ball was <b>here</b>.' : i === Q.at ? `You found the ball. The middle was a <b>${Q.mid}</b>.` : `It was a <b>${Q.mid}</b>, with the ball <b>here</b>.`; G.draw(); hud(); ctx.wait(next, ok ? 850 : 1700);
    }
    G.cv.addEventListener('pointerdown', e => { if (phase !== 'where') return; const [x, y] = G.at(e); let b = 0, bd = 1e9; for (let i = 0; i < 8; i++) { const [a, q] = spot(i, G.w, G.h), ds = Math.hypot(a - x, q - y); if (ds < bd) { bd = ds; b = i; } } where(b); });
    ctx.onKey(e => { if (phase === 'what' && /^[1-4]$/.test(e.key) && kinds[+e.key - 1]) { mid(kinds[+e.key - 1]); return true; } const m = { 8: 0, 9: 1, 6: 2, 3: 3, 2: 4, 1: 5, 4: 6, 7: 7, ArrowUp: 0, ArrowRight: 2, ArrowDown: 4, ArrowLeft: 6 }[e.key]; if (phase === 'where' && m != null) { where(m); return true; } return false; });
    function end() {
      ctx.finish({ score, stars: starsBy(right, T), perf: right / TR, correct: right, answered: TR, badges: best <= 125 ? ['flash'] : [], summary: [['Both right', `${right}/${TR}`], ['Shortest flash', best < 999 ? best + ' ms' : '–'], ['For 3 stars', T[2] + ' right']],
        lesson: (best < 999 ? `Your shortest flash was ${best} ms. ` : '') + 'A blink takes somewhere around 100 to 400 ms. Don’t hunt for the ball: keep your eyes still in the middle and let the edge come to you.' });
    }
    ctx.peek = () => ({ phase, Q, spot: i => spot(i, G.w, G.h), w: G.w }); hud(); ctx.wait(next, 900);
  }
};

/* ---------- Task Switch ---------- */
IMPL.switch = {
  play(ctx) {
    const r = ctx.r, d = ctx.diff, RULES = [{ q: 'Odd or even?', a: ['Odd', 'Even'], f: x => x.n % 2 === 0 }, { q: 'Below or above 5?', a: ['Below 5', 'Above 5'], f: x => x.n > 5 }, { q: 'Filled or outlined?', a: ['Filled', 'Outlined'], f: x => x.line }].slice(0, d >= 6 ? 3 : 2), plain = d >= 4, PS = [0.3, 0.34, 0.38, 0.4, 0.44, 0.42, 0.46, 0.5, 0.54, 0.6][d - 1], T = ctx.goal([10, 20, 30]);
    let rule = r.int(0, RULES.length - 1), cur = null, right = 0, wrong = 0, streak = 0, best = 0, score = 0, lock = true, t0 = 0, sw = false; const rt = { sw: [], st: [] };
    const lab = h('div', { class: 'sw-rule', 'aria-live': 'polite' }), num = h('div', { class: 'sw-num' }), card = h('div', { class: 'panel sw-card' }, lab, num), bs = [0, 1].map(k => h('button', { class: 'btn big', type: 'button', onclick: () => go(k) })), fbk = h('p', { class: 'msg', 'aria-live': 'polite' });
    ctx.body.append(h('div', { class: 'stack' }, card, h('div', { class: 'yn' }, bs), fbk)); const mult = () => 1 + Math.min(Math.floor(streak / 5), 4) * 0.5, seenR = new Set();
    if (plain) bs.forEach((b, k) => b.replaceChildren(h('span', { class: 'sw-two' }, RULES.map(x => h('span', null, x.a[k])))));
    function next() {
      sw = !!cur && r.chance(PS); if (sw) rule = (rule + (RULES.length > 2 && r.chance(0.5) ? 2 : 1)) % RULES.length; let n; do { n = r.pick([1, 2, 3, 4, 6, 7, 8, 9]); } while (cur && n === cur.n);
      cur = { n, line: RULES.length > 2 && r.chance(0.5) }; const R2 = RULES[rule]; lab.textContent = R2.q; lab.classList.toggle('turn', sw); num.textContent = n; num.className = 'sw-num' + (cur.line ? ' line' : ''); card.classList.remove('flip'); void card.offsetWidth; card.classList.add('flip');
      if (!plain) bs.forEach((b, k) => { b.textContent = (k ? '' : '← ') + R2.a[k] + (k ? ' →' : ''); }); seenR.add(rule); lock = false; t0 = performance.now();
    }
    function go(k) {
      if (lock || ctx.done || ctx.paused) return; lock = true; const ok = +RULES[rule].f(cur) === k, ms = performance.now() - t0;
      if (ok) { right++; streak++; best = Math.max(best, streak); score += Math.round(100 * mult()); (sw ? rt.sw : rt.st).push(Math.min(ms, 4000)); SFX.good(); fbk.textContent = ''; } else { wrong++; streak = 0; SFX.bad(); buzz(); fbk.className = 'msg bad'; fbk.textContent = `${cur.n} is ${RULES[rule].a[1 - k].toLowerCase()}.`; }
      card.classList.add(ok ? 'ok' : 'no'); ctx.timeout(() => card.classList.remove('ok', 'no'), 260); ctx.hud('score', 'Score', fmt(score)); ctx.hud('combo', 'Combo', '×' + mult(), mult() > 1 ? 'hot' : ''); if (ctx.lives) ctx.hud('lives', 'Misses left', String(Math.max(0, ctx.lives - wrong - 1))); ctx.timeout(ctx.lives && wrong >= ctx.lives ? end : next, ok ? 110 : 750);
    }
    function end() {
      const net = right - wrong, med = a => { const s = a.slice().sort((x, y) => x - y); return s.length ? s[s.length >> 1] : 0; }, cost = rt.sw.length > 3 && rt.st.length > 3 ? Math.round(med(rt.sw) - med(rt.st)) : null;
      ctx.finish({ score, stars: starsBy(net, T), correct: right, answered: right + wrong, maxCombo: best, summary: [['Correct', `${right}/${right + wrong}`], ['Switch cost', cost == null ? '–' : cost > 0 ? `${cost} ms` : 'none'], ['Best streak', String(best)], ['For 3 stars', T[2] + ' net']],
        lesson: 'Switch cost is how much slower you are right after the rule changes. Nearly everyone has one, because your mind has to put one rule away before it can load the next. That’s also why jumping between two pieces of work feels tiring.' });
    }
    ctx.onKey(e => { if (e.key === 'ArrowLeft') { go(0); return true; } if (e.key === 'ArrowRight') { go(1); return true; } return false; });
    ctx.peek = () => ({ rule: RULES[rule], cur, lock }); ctx.hud('score', 'Score', '0'); ctx.hud('combo', 'Combo', '×1'); ctx.countdown(50, end); next();
  }
};

/* ---------- Mental Rotation ----------
   Solid shapes made of cubes, drawn as plain SVG so they stay sharp at any size. */
const M3 = {
  mul: (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j])), app: (M, p) => M.map(r => r[0] * p[0] + r[1] * p[1] + r[2] * p[2]),
  rot([x, y, z], a) { const n = Math.hypot(x, y, z); x /= n; y /= n; z /= n; const c = Math.cos(a), s = Math.sin(a), t = 1 - c; return [[t * x * x + c, t * x * y - s * z, t * x * z + s * y], [t * x * y + s * z, t * y * y + c, t * y * z - s * x], [t * x * z - s * y, t * y * z + s * x, t * z * z + c]]; }
};
const TURNS = (() => { const out = [], P = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]; for (const p of P) for (let s = 0; s < 8; s++) { const M = [0, 1, 2].map(i => [0, 1, 2].map(j => (p[i] === j ? (s >> i & 1 ? -1 : 1) : 0))), det = M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]); if (det === 1) out.push(M); } return out; })();
const solidKey = pts => { let best = null; for (const M of TURNS) { const q = pts.map(p => M3.app(M, p)), m = [0, 1, 2].map(a => Math.min(...q.map(p => p[a]))), k = q.map(p => p.map((v, a) => v - m[a]).join(',')).sort().join('|'); if (best === null || k < best) best = k; } return best; };
const solidFlip = pts => pts.map(([x, y, z]) => [-x, y, z]);
const AXES = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
/* a chain of cubes with bends in all three directions, so it differs from its own mirror image */
function solidMake(d, r) {
  for (let t = 0; t < 400; t++) {
    const legs = d <= 4 ? 3 : 4, len = [...Array(legs)].map(() => (d <= 2 ? r.int(1, 2) : d <= 6 ? r.int(1, 3) : r.int(2, 3))), tot = len.reduce((a, b) => a + b, 1), want = [[5, 6], [5, 6], [6, 7], [6, 7], [7, 9], [8, 9], [8, 9], [9, 10], [9, 11], [10, 11]][d - 1]; if (tot < want[0] || tot > want[1]) continue;
    const pts = [[0, 0, 0]], has = new Set(['0,0,0']); let p = [0, 0, 0], prev = null, ok = true;
    for (const L of len) {
      const dir = r.pick(AXES.filter(a => !prev || a[0] * prev[0] + a[1] * prev[1] + a[2] * prev[2] === 0));
      for (let i = 0; i < L && ok; i++) { const q = p.map((v, k) => v + dir[k]), touch = AXES.filter(a => has.has(q.map((v, k) => v + a[k]).join(','))).length; if (has.has(q.join(',')) || touch > 1) ok = false; else { pts.push(q); has.add(q.join(',')); p = q; } }
      prev = dir; if (!ok) break;
    }
    if (ok && solidKey(pts) !== solidKey(solidFlip(pts))) return pts;
  }
  return [[0, 0, 0], [1, 0, 0], [2, 0, 0], [2, 1, 0], [2, 1, 1]];
}
/* the smallest gap between cube centers on screen: a view with a big gap hides nothing important */
function viewScore(pts, V) { const q = pts.map(p => M3.app(V, p)); let m = 9; for (let i = 0; i < q.length; i++) for (let j = i + 1; j < q.length; j++) m = Math.min(m, Math.hypot(q[i][0] - q[j][0], q[i][1] - q[j][1])); return m; }
const HOME_VIEW = M3.mul(M3.rot([1, 0, 0], 0.46), M3.rot([0, 1, 0], -0.62));
function goodView(pts, r, make) { let best = null, bs = -1; for (let i = 0; i < 48; i++) { const v = make(), s = viewScore(pts, v.V) + r.next() * 0.08; if (s > bs) { bs = s; best = v; } } return best; }
function solidSVG(pts, V, rgb, box = 0) {
  const c = [0, 1, 2].map(a => pts.reduce((s, p) => s + p[a], 0) / pts.length), has = new Set(pts.map(p => p.join(','))), L = [-0.42, 0.72, 0.55], out = []; let ext = box;
  const cubes = pts.map(p => ({ p, z: M3.app(V, p.map((v, a) => v - c[a]))[2] })).sort((a, b) => a.z - b.z);
  if (!ext) pts.forEach(p => { const q = M3.app(V, p.map((v, a) => v - c[a])); ext = Math.max(ext, Math.abs(q[0]) + 0.88, Math.abs(q[1]) + 0.88); });
  for (const { p } of cubes) for (const n of AXES) {
    if (has.has(p.map((v, a) => v + n[a]).join(','))) continue; const m = M3.app(V, n); if (m[2] <= 0.015) continue;
    const u = n[0] ? [0, 1, 0] : [1, 0, 0], w = n[2] ? [0, 1, 0] : [0, 0, 1], pt = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([a, b]) => { const q = M3.app(V, p.map((v, k) => v - c[k] + n[k] * 0.5 + u[k] * a * 0.5 + w[k] * b * 0.5)); return (q[0] / ext * 100).toFixed(2) + ',' + (-q[1] / ext * 100).toFixed(2); });
    const l = 0.4 + 0.6 * Math.max(0, m[0] * L[0] + m[1] * L[1] + m[2] * L[2]), f = k => `rgb(${rgb.map(v => Math.round(Math.min(255, v * k + (k > 0.9 ? 22 : 0)))).join(',')})`; out.push(`<polygon points="${pt.join(' ')}" fill="${f(l)}" stroke="${f(l * 0.7)}" stroke-width="${(5 / ext).toFixed(2)}"/>`);
  }
  return `<svg viewBox="-104 -104 208 208" stroke-linejoin="round" aria-hidden="true">${out.join('')}</svg>`;
}
const OCHRE = [222, 160, 72], STEELY = [122, 146, 182];
function rotGen(d, r) {
  const A = solidMake(d, r), kA = solidKey(A), M = solidFlip(A), used = new Set([kA]), nOpt = 4, bad = [], [lo, hi] = [[40, 80], [50, 110], [60, 130], [70, 150], [80, 160], [90, 180], [90, 180], [100, 180], [110, 180], [120, 180]][d - 1];
  const base = goodView(A, r, () => ({ V: M3.mul(HOME_VIEW, M3.rot([0, 1, 0], r.float(0, 6.28))) })), spin = pts => goodView(pts, r, () => { const ax = d <= 2 ? [0, 1, 0] : d <= 5 ? r.pick([[0, 1, 0], [1, 0, 0], [0.2, 1, 0.1]]) : [r.normal(), r.normal(), r.normal()], a = r.float(lo, hi) * Math.PI / 180 * (r.chance(0.5) ? 1 : -1); return { V: M3.mul(M3.rot(ax, a), base.V), ax, a }; });
  const near = pts => { for (let t = 0; t < 60; t++) { const q = pts.slice(0, -1), tail = q[q.length - 1], c = r.pick(AXES).map((v, k) => tail[k] + v), set = new Set(q.map(String)); if (set.has(String(c))) continue; if (AXES.filter(a => set.has(String(c.map((v, k) => v + a[k])))).length > 1) continue; const s = q.concat([c]); if (!used.has(solidKey(s))) return s; } return null; };
  bad.push(M); used.add(solidKey(M)); while (bad.length < nOpt - 1) { const s = near(r.chance(0.5) ? A : M) || near(solidMake(d, r)); if (!s) { const x = solidMake(d, r); if (used.has(solidKey(x))) continue; bad.push(x); used.add(solidKey(x)); } else { bad.push(s); used.add(solidKey(s)); } }
  const ans = spin(A), pic = (p, V) => solidSVG(p, V, STEELY);
  return { kind: 'Same shape, new angle', q: 'Which one is this shape, turned?', art: `<div class="rt-ask">${solidSVG(A, base.V, OCHRE)}</div>`, artChoices: true, choices: [pic(A, ans.V), ...bad.map(p => pic(p, spin(p).V))], key: 'r' + kA + r.int(0, 1e6), sure: used.size === bad.length + 1, reviewQ: `<span class="rv-art">${solidSVG(A, base.V, OCHRE)}</span>`, reviewA: `<span class="rv-art">${pic(A, ans.V)}</span>`,
    explain: 'One of the others is a mirror image: like a left glove, no amount of turning makes it a right one.', after: () => solidTurner(A, base.V, ans) };
}
/* the shape turns itself into the right answer, then follows your finger */
function solidTurner(pts, V0, to) {
  const c = [0, 1, 2].map(a => pts.reduce((s, p) => s + p[a], 0) / pts.length), ext = Math.max(...pts.map(p => Math.hypot(...p.map((v, k) => v - c[k])))) + 0.75, box = h('div', { class: 'rt-turn' }), el = h('div', { class: 'rt-wrap' }, box, h('small', null, 'Drag it to turn it yourself')); let V = V0, hand = null, t0 = 0;
  const draw = () => { box.innerHTML = solidSVG(pts, V, OCHRE, ext); }, ease = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2); draw();
  const step = t => { if (hand || !box.isConnected && t0) return; t0 = t0 || t; const f = clamp((t - t0 - 350) / 1500, 0, 1); V = M3.mul(M3.rot(to.ax, to.a * ease(f)), V0); draw(); if (f < 1) requestAnimationFrame(step); }; if (reduceMotion()) { V = to.V; draw(); } else requestAnimationFrame(step);
  box.addEventListener('pointerdown', e => { hand = [e.clientX, e.clientY]; try { box.setPointerCapture(e.pointerId); } catch (x) { /* fine without */ } }); box.addEventListener('pointermove', e => { if (!hand || !e.buttons) return; const dx = e.clientX - hand[0], dy = e.clientY - hand[1]; hand = [e.clientX, e.clientY]; V = M3.mul(M3.rot([0, 1, 0], dx * 0.012), M3.mul(M3.rot([1, 0, 0], dy * 0.012), V)); draw(); });
  return el;
}
IMPL.rotate = { play(ctx) { runQuiz(ctx, { mode: 'classic', count: 8, perQ: 40, gen: rotGen, lesson: 'Pick one distinctive corner, turn only that in your mind, then check where the next arm points. In the first study of this kind, in 1971, people took longer the further a shape had to turn, as if they really were rotating it.' }); } };

/* ---------- Shape Matrix (progressive matrices) ---------- */
const MX_SHAPE = { circle: '<circle r="30"/>', square: '<rect x="-27" y="-27" width="54" height="54" rx="4"/>', tri: '<path d="M0 -32L29 22H-29z"/>', diamond: '<path d="M0 -35L30 0L0 35L-30 0z"/>', hex: '<path d="M-17 -30H17L34 0L17 30H-17L-34 0z"/>', cross: '<path d="M-11 -31H11V-11H31V11H11V31H-11V11H-31V-11H-11z"/>', arrow: '<path d="M0 -34L26 -2H10V32H-10V-2H-26z"/>', half: '<path d="M-31 9A31 31 0 0 1 31 9z"/>', flag: '<path d="M-22 -32H-12L26 -14L-12 4V32H-22z"/>', ell: '<path d="M-24 -30H-4V10H26V30H-24z"/>' };
const MX_FILL = ['0', '.3', '1'], MX_NAMES = { shape: 'the shape', n: 'the number', fill: 'the shading', ang: 'the angle', size: 'the size' };
function mxCell(v) {
  if (v.seg != null) return `<svg viewBox="-60 -60 120 120" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round">${MX_SEG.filter((_, i) => v.seg >> i & 1).join('')}</g></svg>`;
  const at = [null, [[0, 0]], [[-27, 0], [27, 0]], [[0, -24], [-27, 24], [27, 24]], [[-25, -25], [25, -25], [-25, 25], [25, 25]]][v.n], k = [1.12, 0.68, 0.65, 0.62][v.n - 1] * [0.55, 0.78, 1][v.size];
  return `<svg viewBox="-60 -60 120 120" aria-hidden="true"><g fill="currentColor" fill-opacity="${MX_FILL[v.fill]}" stroke="currentColor" stroke-width="${(4.6 / k).toFixed(1)}" stroke-linejoin="round">${at.map(([x, y]) => `<g transform="translate(${x} ${y}) rotate(${v.ang}) scale(${k.toFixed(3)})">${MX_SHAPE[v.shape]}</g>`).join('')}</g></svg>`;
}
const MX_SEG = ['<path d="M-36 -36H36"/>', '<path d="M36 -36V36"/>', '<path d="M36 36H-36"/>', '<path d="M-36 36V-36"/>', '<path d="M-36 -36L36 36"/>', '<path d="M36 -36L-36 36"/>', '<circle r="17"/>', '<path d="M0 -36V36"/>', '<path d="M-36 0H36"/>'];
function mxOverlay(d, r) {
  const op = r.pick(d >= 9 ? ['xor', 'and', 'or'] : ['or', 'xor']), F = { or: (a, b) => a | b, xor: (a, b) => a ^ b, and: (a, b) => a & b }[op], bits = v => { let n = 0; while (v) { n += v & 1; v >>= 1; } return n; }, mk = () => r.sample([0, 1, 2, 3, 4, 5, 6, 7, 8], r.int(op === 'and' ? 4 : 2, op === 'and' ? 5 : 3)).reduce((a, i) => a | 1 << i, 0), g = [];
  for (let i = 0; i < 3; i++) { let a, b, t = 0; do { a = mk(); b = mk(); } while (t++ < 80 && (a === b || !(a & b) || bits(F(a, b)) < 1 || F(a, b) === a || F(a, b) === b)); g.push(a, b, F(a, b)); }
  const ans = g[8], bad = new Set(); [g[6] | g[7], g[6] ^ g[7], g[6] & g[7], g[6], g[7]].forEach(v => { if (v !== ans && v) bad.add(v); }); let t = 0; while (bad.size < 5 && t++ < 200) { const v = ans ^ 1 << r.int(0, 8); if (v && v !== ans) bad.add(v); }
  return { cells: g.map(seg => ({ seg })), bad: [...bad].slice(0, 5).map(seg => ({ seg })), why: { or: 'In each row, lay the first two tiles on top of each other to get the third.', xor: 'In each row, combine the first two tiles, but any line they share disappears.', and: 'In each row, the third tile keeps only the lines that the first two share.' }[op] };
}
function mxRules(d, r) {
  const turn = r.chance(0.5), shapes = r.sample(turn ? ['tri', 'arrow', 'half', 'flag', 'ell'] : ['circle', 'square', 'tri', 'diamond', 'hex', 'cross'], 3), nR = [1, 1, 2, 2, 2, 3, 3, 3, 4, 4][d - 1], pool = r.shuffle(['shape', 'n', 'fill', turn ? 'ang' : 'size'].concat(turn && d >= 8 ? ['size'] : [])).slice(0, nR), step = r.pick([45, 90]), why = [];
  const base = { shape: shapes[0], n: r.int(1, d <= 3 ? 1 : 2), fill: r.int(0, 2), ang: 0, size: 2 }, DOM = { shape: shapes, n: r.chance(0.4) ? [2, 3, 4] : [1, 2, 3], fill: [0, 1, 2], ang: [0, step, 2 * step], size: [0, 1, 2] }, RULE = {};
  for (const k of pool) {
    const kinds = d <= 2 ? ['row', 'col', 'step'] : d <= 5 ? ['step', 'latin', 'row', 'col'] : ['latin', 'latin2', 'step'], kind = k === 'shape' && r.chance(0.7) ? r.pick(d <= 2 ? ['row', 'col'] : ['latin', 'latin2']) : r.pick(kinds), D0 = kind === 'step' ? DOM[k] : r.shuffle(DOM[k]), up = r.chance(0.5), N = MX_NAMES[k], cap = N[0].toUpperCase() + N.slice(1);
    RULE[k] = kind === 'row' ? (i, j) => D0[i] : kind === 'col' ? (i, j) => D0[j] : kind === 'latin' ? (i, j) => D0[(i + j) % 3] : kind === 'latin2' ? (i, j) => D0[(i - j + 3) % 3] : k === 'ang' ? (i, j) => (i * step + j * step) % 360 : (i, j) => D0[up ? j : 2 - j];
    why.push(kind === 'row' ? `${cap} stays the same along each row.` : kind === 'col' ? `${cap} stays the same down each column.` : kind === 'step' ? (k === 'ang' ? `Each step across or down turns the shape by ${step}°.` : k === 'shape' ? 'The shapes run in the same order along every row.' : `${cap} ${k === 'fill' ? `gets ${up ? 'darker' : 'lighter'}` : up ? 'goes up' : 'goes down'} from left to right.`) : `Every row and column has each version of ${N} exactly once.`);
  }
  const at = (i, j) => { const v = Object.assign({}, base); for (const k of pool) v[k] = RULE[k](i, j); return v; }, cells = []; for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) cells.push(at(i, j));
  const ans = cells[8], key = v => mxCell(v), out = [], used = new Set([key(ans)]), add = v => { const k = key(v); if (!used.has(k)) { used.add(k); out.push(v); } }; let t = 0;
  while (out.length < 5 && t++ < 200) { const v = Object.assign({}, ans), m = r.sample(pool, Math.min(pool.length, r.chance(0.65) ? 1 : 2)); m.forEach(k => { v[k] = r.pick(k === 'ang' ? [0, 1, 2, 3, 4, 5, 6, 7].map(q => q * step % 360) : DOM[k]); }); if (t > 60 || (pool.length === 1 && t > 12)) { const k = r.pick(['fill', 'n', 'size']); v[k] = r.pick(DOM[k]); } add(v); }
  return { cells, bad: out, why: why.join(' ') };
}
function matGen(d, r) {
  const p = d >= 6 && r.chance(0.35) ? mxOverlay(d, r) : mxRules(d, r), grid = `<div class="mx-grid">${p.cells.map((v, i) => (i < 8 ? `<span>${mxCell(v)}</span>` : '<span class="q">?</span>')).join('')}</div>`;
  return { kind: 'Finish the pattern', q: 'Which tile belongs in the empty square?', art: grid, artChoices: true, choices: [p.cells[8], ...p.bad].map(mxCell), explain: p.why, key: grid, reviewQ: grid, reviewA: `<span class="rv-art">${mxCell(p.cells[8])}</span>` };
}
IMPL.matrix = { play(ctx) { ctx.body.classList.add('six'); runQuiz(ctx, { mode: 'classic', count: 8, perQ: 75, gen: matGen, lesson: 'Take one feature at a time. Ask what happens to the shape along a row, then the number, then the shading. Hard puzzles are usually two or three easy rules stacked on top of each other.' }); } };

/* ---------- Ring Tower ---------- */
/* a position is the peg of each ring, smallest first; every position is legal because order on a peg is forced */
function twMoves(s) { const n = s.length, top = [n, n, n], out = []; for (let i = n - 1; i >= 0; i--) top[s[i]] = i; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) if (a !== b && top[a] < n && top[a] < top[b]) { const t = s.slice(); t[top[a]] = b; out.push(t); } return out; }
function twDist(from) { const D = new Map([[from.join(''), 0]]); let q = [from]; while (q.length) { const nx = []; for (const s of q) for (const t of twMoves(s)) { const k = t.join(''); if (!D.has(k)) { D.set(k, D.get(s.join('')) + 1); nx.push(t); } } q = nx; } return D; }
IMPL.tower = {
  play(ctx) {
    const r = ctx.r, si = ctx.L ? ctx.L.si : 1, d = ctx.diff, NR = d <= 3 ? 3 : d <= 7 ? 4 : 5, NP = [4, 5, 5, 5, 6][si], SLACK = si === 2 ? 1 : 0, P = [];
    for (let i = 0; i < NP; i++) { const goal = [...Array(NR)].map(() => r.int(0, 2)), D = twDist(goal), mx = Math.max(...D.values()), want = clamp(Math.round(1.5 + d * 1.15 + i * 0.7), 2, mx), c = [...D].filter(([, v]) => v === want).map(([k]) => k); P.push({ goal, start: r.pick(c.length ? c : [...D].filter(([, v]) => v >= Math.min(want, mx) - 1 && v > 0).map(([k]) => k)).split('').map(Number), min: want, D }); }
    let k = -1, cur = null, st = [], hist = [], up = -1, moves = 0, total = 0, par = 0, score = 0, solved = 0, lock = true, from = -1; const RT = ['#e2a94f', '#8fa6c8', '#efe6d4', '#5a7099', '#26406b'];
    const ring = i => h('i', { class: 'tw-ring', style: `--w:${40 + (i + 1) / NR * 58}%;--rc:${RT[i]}` }), goalEl = h('div', { class: 'tw-goal', 'aria-hidden': 'true' }), pegs = [0, 1, 2].map(p => h('button', { class: 'tw-peg', type: 'button', 'aria-label': `Peg ${p + 1}` })), stage = h('div', { class: 'tw-stage' }, pegs), say = h('p', { class: 'msg', 'aria-live': 'polite' });
    const bU = h('button', { class: 'btn', type: 'button', onclick: undo }, 'Undo'), bR = h('button', { class: 'btn', type: 'button', onclick: reset }, 'Start over'), bH = h('button', { class: 'btn ghost', type: 'button', onclick: hint }, 'Hint');
    ctx.body.append(h('div', { class: 'stack' }, h('div', { class: 'tw-top' }, h('p', null, 'Make it look like this'), goalEl), stage, say, h('div', { class: 'row center' }, bU, bR, bH)));
    const topOf = p => st.findIndex(x => x === p), hud = () => { ctx.hud('mv', 'Moves', `${moves}/${cur.min}`, moves > cur.min ? 'low' : ''); ctx.hud('round', 'Puzzle', `${k + 1}/${NP}`); };
    function draw(land) {
      pegs.forEach((el, p) => { el.replaceChildren(h('span', { class: 'tw-rod' }), h('span', { class: 'tw-pile' }, st.map((x, i) => [x, i]).filter(x => x[0] === p).map(([, i]) => { const e = ring(i); if (up === p && i === topOf(p)) e.classList.add('up'); if (land === i) e.classList.add('land'); return e; }))); el.classList.toggle('on', up === p); el.classList.toggle('can', up >= 0 && up !== p && legal(up, p)); });
    }
    const legal = (a, b) => { const x = topOf(a), y = topOf(b); return x >= 0 && (y < 0 || x < y); };
    function next() {
      k++; if (k >= NP) return end(); cur = P[k]; st = cur.start.slice(); hist = []; up = -1; moves = 0; lock = false; par += cur.min; goalEl.replaceChildren(...[0, 1, 2].map(p => h('span', { class: 'tw-peg mini' }, h('span', { class: 'tw-rod' }), h('span', { class: 'tw-pile' }, cur.goal.map((x, i) => [x, i]).filter(x => x[0] === p).map(([, i]) => ring(i)))))); say.className = 'msg'; say.textContent = `This one takes ${cur.min} moves at best.`; draw(); hud();
    }
    function tap(p) { if (lock || ctx.done) return; if (up < 0) { if (topOf(p) >= 0) { up = p; SFX.click(); draw(); } return; } if (up === p) { up = -1; draw(); return; } drop(p); }
    function drop(p) {
      const a = up; if (a < 0 || lock) return; if (!legal(a, p)) { SFX.bad(); say.className = 'msg bad'; say.textContent = 'A bigger ring can’t sit on a smaller one.'; pegs[p].classList.remove('shake'); void pegs[p].offsetWidth; pegs[p].classList.add('shake'); up = -1; draw(); return; }
      const i = topOf(a); hist.push(st.slice()); st[i] = p; up = -1; moves++; SFX.thud(); say.textContent = ''; draw(i); hud();
      if (st.join('') === cur.goal.join('')) { lock = true; total += moves; solved++; const extra = moves - cur.min, pts = Math.max(40, 200 - extra * 25); score += pts; SFX.good(); burstFrom(stage, cssVar('--good'), 26); say.className = 'msg good'; say.textContent = extra ? `Solved with ${extra} extra ${extra === 1 ? 'move' : 'moves'}.` : 'Solved in the fewest possible moves.'; ctx.timeout(next, 1250); }
      else if (SLACK && moves >= cur.min + SLACK) { lock = true; const left = cur.D.get(st.join('')); say.className = 'msg bad'; say.textContent = `Out of moves, ${left} short.`; total += moves + left; SFX.bad(); ctx.timeout(next, 1600); }
    }
    function undo() { if (lock || !hist.length) return; if (SLACK) { say.className = 'msg'; say.textContent = 'No undo on Sharp levels. Plan, then move.'; return; } st = hist.pop(); up = -1; moves--; draw(); hud(); }
    function reset() { if (lock || SLACK) return; st = cur.start.slice(); hist = []; up = -1; moves = 0; say.className = 'msg'; say.textContent = ''; draw(); hud(); }
    /* makes the best next move for you, and counts it as three */
    function hint() { if (lock || ctx.done) return; const d0 = cur.D.get(st.join('')), t = twMoves(st).find(s => cur.D.get(s.join('')) < d0); if (!t) return; const i = st.findIndex((x, k2) => x !== t[k2]); up = st[i]; moves += 2; drop(t[i]); if (!lock) { say.className = 'msg'; say.textContent = 'That was the best next move. It counts as three.'; } }
    if (SLACK) { bU.hidden = true; bR.hidden = true; bH.hidden = true; }
    pegs.forEach((el, p) => { el.addEventListener('pointerdown', () => { from = up < 0 && topOf(p) >= 0 ? p : -1; }); el.addEventListener('click', e => { if (el.dataset.drag) { delete el.dataset.drag; return; } tap(p); }); });
    stage.addEventListener('pointerup', e => { if (from < 0) return; const t = document.elementFromPoint(e.clientX, e.clientY), el = t && t.closest('.tw-peg'), q = pegs.indexOf(el); if (q >= 0 && q !== from) { up = from; pegs[from].dataset.drag = '1'; const f = from; setTimeout(() => { delete pegs[f].dataset.drag; }, 60); drop(q); } from = -1; }); stage.style.touchAction = 'manipulation';
    ctx.onKey(e => { if (/^[1-3]$/.test(e.key)) { tap(+e.key - 1); return true; } if (e.key === 'z' || e.key === 'Backspace') { undo(); return true; } return false; });
    function end() {
      if (ctx.done) return; const full = P.reduce((a, p) => a + p.min, 0), used = total + (solved < NP && !SLACK ? P.slice(k).reduce((a, p) => a + p.min * 2, 0) : 0), f = full / Math.max(full, used), fin = SLACK ? solved : NP;
      ctx.finish({ score, stars: SLACK ? starsBy(solved, [2, 4, 5]) : solved < NP ? (solved >= NP - 1 ? 1 : 0) : 1 + (f >= 0.72) + (f >= 0.9), perf: solved / NP * f, summary: [['Solved', `${solved}/${NP}`], ['Your moves', String(total)], ['Fewest possible', String(P.slice(0, Math.max(1, SLACK ? NP : solved)).reduce((a, p) => a + p.min, 0))]], title: solved < NP && !SLACK ? 'Time’s up' : undefined,
        lesson: 'Start from the biggest ring that’s in the wrong place, and work backwards: what has to move out of its way first? Pausing before the first move is a habit of good planners.' }); return fin;
    }
    ctx.peek = () => ({ st, cur, lock }); if (si === 3) ctx.countdown(ctx.L ? 60 + d * 16 : 120, end); next();
  }
};
