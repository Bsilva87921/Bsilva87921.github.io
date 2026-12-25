'use strict';
/* =====================================================================
   Polymath Arcade: core (utilities, saved state, players, sound, particles, icons)
   ===================================================================== */

/* ---------- Utilities ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, v);
  }
  for (const kid of kids.flat(Infinity)) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const fmt = (n, d = 0) => Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const money = (n, d = 0) => (n < 0 ? '−$' : '$') + fmt(Math.abs(n), d);
const pct = (n, d = 0) => fmt(n * 100, d) + '%';
const fmtK = n => Math.abs(n) >= 10000 ? fmt(n / 1000, 0) + 'k' : Math.abs(n) >= 1000 ? fmt(n / 1000, 1) + 'k' : fmt(n);
const stripTags = s => String(s).replace(/<[^>]+>/g, '');
const round2 = x => Math.round(x * 100) / 100;
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }
function dayKey(d = new Date()) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function yesterdayKey() { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); }
const dayNum = (d = new Date()) => Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000);   // whole days, local time
const prettyDate = (d = new Date()) => d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
const fmtClock = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const reduceMotion = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Random numbers (seedable, so the Daily Challenge is the same for everyone) ---------- */
function makeRng(seed) {
  let a = seed >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const r = {
    next,
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),
    float: (lo, hi) => lo + next() * (hi - lo),
    pick: arr => arr[Math.floor(next() * arr.length)],
    chance: p => next() < p,
    shuffle: arr => { const x = arr.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; },
    sample: (arr, n) => r.shuffle(arr).slice(0, n),
    normal: (mu = 0, sd = 1) => { let u = 0; while (u === 0) u = next(); const v = next(); return mu + sd * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); },
    weighted: items => { const tot = items.reduce((s, x) => s + x[1], 0); let k = next() * tot; for (const [it, w] of items) { k -= w; if (k < 0) return it; } return items[items.length - 1][0]; }
  };
  return r;
}
function hashStr(s) { let x = 2166136261; for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; }
const RNG = makeRng(((Math.random() * 4294967296) >>> 0) ^ (Date.now() & 0xffffffff));

/* Three plausible wrong numbers near `ans` (meaningful mistakes first). */
function nearNums(ans, r, extras = [], opt = {}) {
  const allowNeg = opt.neg || ans < 0;
  const dec = opt.dec || 0;
  const norm = v => dec ? Math.round(v * 10 ** dec) / 10 ** dec : Math.round(v);
  const ok = v => Number.isFinite(v) && (allowNeg || v >= 0) && norm(v) !== norm(ans);
  const out = [];
  const add = v => { v = norm(v); if (ok(v) && !out.includes(v)) out.push(v); };
  extras.forEach(add);
  const mag = Math.abs(ans);
  const step = dec ? Math.max(10 ** -dec, round2(mag * 0.1)) : Math.max(1, Math.round(mag * 0.1));
  const pool = r.shuffle([ans + step, ans - step, ans + 2 * step, ans - 2 * step, ans + 1, ans - 1, ans + 10, ans - 10, ans * 2, ans / 2, ans + 3 * step]);
  for (const v of pool) { if (out.length >= 3) break; add(v); }
  let k = 4; while (out.length < 3) add(ans + k++ * step);
  return out.slice(0, 3);
}

/* ---------- Saved state ----------
   One store per player. The first player keeps the original key, so nobody loses progress in an update. */
const STORE = 'polymath-arcade-v1', WHO = 'polymath-arcade-who';
function readJSON(k) { try { const raw = localStorage.getItem(k); return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
function writeJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
const Players = {
  data: null,
  load() { const d = readJSON(WHO); this.data = d && Array.isArray(d.list) && d.list.length ? d : { cur: 'p1', list: [{ id: 'p1' }] }; if (!this.data.list.some(p => p.id === this.data.cur)) this.data.cur = this.data.list[0].id; return this; },
  save() { writeJSON(WHO, this.data); },
  get cur() { return this.data.cur; },
  get many() { return this.data.list.length > 1; },
  key(id = this.data.cur) { return id === 'p1' ? STORE : STORE + ':' + id; },
  peek(id) { return id === this.cur ? S : normalize(readJSON(this.key(id))); }
}.load();
function freshState() {
  return { v: 3, name: 'Player', av: 'globe', xp: 0, sound: true, theme: null, streak: 0, bestStreak: 0, lastDay: null, goalN: 3, relaxed: false,
    goal: { day: null, rounds: 0 }, daily: {}, dailyMarks: {}, games: {}, levels: {}, domains: {}, badges: {}, days: {}, deck: [], fav: [], workout: null, last: null, hold: {},
    stats: { rounds: 0, correct: 0, answered: 0, bestCombo: 0, levels: 0, reviewed: 0 }, robot: { unlocked: 1, stars: {} }, tour: 0, haptics: true, updated: 0 };
}
function normalize(o) {
  const s = freshState(), f = freshState();
  if (o && typeof o === 'object') {
    for (const k in s) if (o[k] !== undefined && o[k] !== null) s[k] = o[k];
    for (const k of ['goal', 'stats', 'robot']) s[k] = Object.assign(f[k], s[k]);
    if (!Array.isArray(s.deck)) s.deck = [];
    if (!Array.isArray(s.fav)) s.fav = [];
    /* stars from the first version of Robot Coder: hand-made level i is now the first stage of chapter i */
    if (!(o.v >= 3) && s.robot.stars) { const a = (s.levels.robot || '').split(''); for (const k in s.robot.stars) { const n = (+k - 1) * 5; if (n < 0 || n > 45) continue; while (a.length <= n) a.push('0'); a[n] = String(Math.max(+a[n], +s.robot.stars[k] || 0)); } if (a.length) s.levels = Object.assign({}, s.levels, { robot: a.join('') }); }
    s.v = 3;
  }
  return s;
}
function writeLocal() { writeJSON(Players.key(), S); }
let S = normalize(readJSON(Players.key()));
function persist() { S.updated = Date.now(); writeLocal(); Cloud.queue(); }
function gameRec(id) { if (!S.games[id]) S.games[id] = { plays: 0, best: 0, stars: 0, diff: 1 }; return S.games[id]; }

/* Optional sync to the viewer's private store when the page runs inside Claude. Falls back silently. */
const Cloud = {
  ref: null, on: false, busy: false, again: false, timer: 0, retries: 0,
  async init() {
    try {
      const c = window.claude;
      if (!c || typeof c.use !== 'function') return;
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
      if (!db || !user) return;
      const uid = await user.id();
      if (!uid) return;
      const ref = db.doc('data/users/' + uid + '/progress');
      const snap = await Promise.race([ref.get(), new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 10000))]);
      this.ref = ref; this.on = true;
      const remote = snap && snap.exists ? snap.data() : null;
      if (remote && remote.state) {
        const rs = normalize(JSON.parse(JSON.stringify(remote.state)));
        if (Players.cur === 'p1' && (rs.xp > S.xp || (rs.xp === S.xp && rs.updated > S.updated))) {
          S = rs; writeLocal(); applyTheme();
          if (!CUR) render();
          return;
        }
        if (S.xp > rs.xp || S.updated > rs.updated) this.queue(0);
      } else if (S.updated) this.queue(0);
      if (!CUR && VIEW === 'you') render();
    } catch (e) { this.ref = null; this.on = false; }
  },
  queue(delay = 1200) { if (!this.ref || Players.cur !== 'p1') return;   // extra players stay on this device
    clearTimeout(this.timer); this.timer = setTimeout(() => this.push(), delay); },
  async push() {
    if (!this.ref) return;
    if (this.busy) { this.again = true; return; }
    this.busy = true;
    try { await this.ref.set({ state: JSON.parse(JSON.stringify(S)), savedAt: Date.now() }); this.retries = 0; }
    catch (e) {
      const code = e && e.code;
      if (['invalid_argument', 'revoked', 'not_granted', 'capability_disabled', 'capability_removed', 'quota_exceeded', 'transform_error'].includes(code)) { this.ref = null; this.on = false; }
      else if (this.retries++ < 2) setTimeout(() => this.queue(0), 1500 + Math.random() * 1500);
    }
    this.busy = false;
    if (this.again) { this.again = false; this.push(); }
  }
};

/* ---------- Sound (synthesized, no files) ---------- */
const SFX = (() => {
  let ac = null;
  function ctx() {
    if (!S.sound) return null;
    try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); } catch (e) { return null; }
    return ac;
  }
  function tone(f, dur = 0.12, type = 'sine', vol = 0.1, when = 0, slide = 0) {
    const c = ctx(); if (!c) return;
    try {
      const t = c.currentTime + when, o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t);
      if (slide) o.frequency.exponentialRampToValueAtTime(f * slide, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + dur + 0.03);
    } catch (e) { /* audio refused */ }
  }
  return {
    click: () => tone(520, 0.05, 'square', 0.03),
    pop: () => tone(760, 0.07, 'sine', 0.09, 0, 1.4),
    good: () => { tone(660, 0.09, 'sine', 0.11); tone(990, 0.14, 'sine', 0.1, 0.07); buzz(12); },
    bad: () => tone(190, 0.22, 'sawtooth', 0.06, 0, 0.6),
    tick: () => tone(1250, 0.03, 'square', 0.025),
    win: () => { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.2, 'triangle', 0.1, i * 0.1)); buzz([18, 60, 18, 60, 40]); },
    level: () => { [392, 523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.18, 'triangle', 0.09, i * 0.08)); buzz([30, 40, 30, 40, 80]); },
    launch: () => tone(180, 0.35, 'sawtooth', 0.05, 0, 3),
    thud: () => tone(110, 0.18, 'sine', 0.12, 0, 0.5),
    coin: () => { tone(988, 0.06, 'square', 0.04); tone(1319, 0.12, 'square', 0.04, 0.06); }
  };
})();
function buzz(ms = 40) { if (S.haptics === false) return; try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { /* no vibration */ } }

/* ---------- Particles: confetti, sparks, shockwaves ---------- */
const FX = {
  parts: [], running: false, cv: null, c: null, dpr: 1,
  ensure() {
    if (!this.cv) { this.cv = $('#fx'); this.c = this.cv.getContext('2d'); }
    const d = Math.min(2, window.devicePixelRatio || 1), w = Math.round(innerWidth * d), hh = Math.round(innerHeight * d);
    if (this.cv.width !== w || this.cv.height !== hh) { this.cv.width = w; this.cv.height = hh; }
    this.dpr = d;
  },
  palette() { return ['#c4964a', '#e3bd78', '#efe6d4', '#d9cdb9', '#8fa3c2', '#3a527a', '#c4964a']; },   // brass, bone and steel
  burst(n = 170) {
    if (reduceMotion()) return;
    this.ensure();
    const cols = this.palette();
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.9, sp = 7 + Math.random() * 11;
      this.parts.push({ k: Math.random() < 0.82 ? 'conf' : 'star', x: innerWidth / 2 + (Math.random() - 0.5) * 180, y: innerHeight * 0.38, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, w: 6 + Math.random() * 7, h: 3 + Math.random() * 4, rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.35, flip: Math.random() * 6.3, vf: 0.1 + Math.random() * 0.22, c: cols[i % cols.length], life: 1, decay: 0.0035 + Math.random() * 0.004 });
    }
    this.run();
  },
  burstAt(x, y, color, n = 28) {
    if (reduceMotion()) return;
    this.ensure();
    for (let i = 0; i < n; i++) { const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 7; this.parts.push({ k: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.5, r: 1.5 + Math.random() * 2.8, c: color, life: 1, decay: 0.018 + Math.random() * 0.02 }); }
    this.parts.push({ k: 'ring', x, y, r: 8, vr: 6, c: color, life: 1, decay: 0.032 });
    this.run();
  },
  fade() { for (const p of this.parts) p.decay = Math.max(p.decay, 0.07); },
  /* a glowing dot, drawn once per color and then stamped: live canvas shadows are slow on phones */
  dots: {},
  dot(col) {
    let s = this.dots[col]; if (s) return s; s = document.createElement('canvas'); s.width = s.height = 64;
    const g = s.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); [[0, 1], [0.24, 1], [0.32, 0.4], [0.6, 0.12], [1, 0]].forEach(([at, a]) => q.addColorStop(at, `rgba(0,0,0,${a})`));
    g.fillStyle = q; g.fillRect(0, 0, 64, 64); g.globalCompositeOperation = 'source-in'; g.fillStyle = col; g.fillRect(0, 0, 64, 64); return (this.dots[col] = s);
  },
  run() {
    if (this.running) return;
    this.running = true;
    const step = () => {
      const c = this.c, d = this.dpr;
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, innerWidth, innerHeight);
      this.parts = this.parts.filter(p => p.life > 0 && p.y < innerHeight + 80);
      for (const p of this.parts) {
        p.life -= p.decay;
        c.globalAlpha = clamp(p.life * 1.5, 0, 1);
        if (p.k === 'conf' || p.k === 'star') {
          p.vy += 0.26; p.vx *= 0.99; p.vy *= 0.993; p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.flip += p.vf;
          c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.scale(1, Math.cos(p.flip)); c.fillStyle = p.c;
          if (p.k === 'conf') c.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          else { c.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? p.w * 0.38 : p.w * 0.9, an = k * Math.PI / 5; c.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } c.closePath(); c.fill(); }
          c.restore();
        } else if (p.k === 'spark') {
          p.vy += 0.12; p.x += p.vx; p.y += p.vy; p.vx *= 0.96;
          const R = Math.max(0.3, p.r * p.life) * 4.17; c.drawImage(this.dot(p.c), p.x - R, p.y - R, R * 2, R * 2);
        } else {
          p.r += p.vr; p.vr *= 0.93;
          c.strokeStyle = p.c; c.lineWidth = 3 * p.life; c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.stroke(); c.globalAlpha *= 0.22; c.lineWidth = 11 * p.life; c.stroke();
        }
      }
      c.globalAlpha = 1;
      if (this.parts.length) requestAnimationFrame(step); else { this.running = false; c.clearRect(0, 0, innerWidth, innerHeight); }
    };
    requestAnimationFrame(step);
  }
};

/* ---------- Icons ---------- */
const IC = (p, o = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${o}>${p}</svg>`;
const ICON = {
  sun: IC('<circle cx="12" cy="12" r="4"/><path d="M12 3v1.8M12 19.2V21M5.6 5.6l1.3 1.3M17.1 17.1l1.3 1.3M3 12h1.8M19.2 12H21M5.6 18.4l1.3-1.3M17.1 6.9l1.3-1.3"/>'),
  warm: IC('<path d="M4 6.5C6.5 5 9.5 5 12 6.5c2.5-1.5 5.5-1.5 8 0V19c-2.5-1.5-5.5-1.5-8 0-2.5-1.5-5.5-1.5-8 0zM12 6.5V19"/>'),
  moon: IC('<path d="M20 14.2A8 8 0 0 1 9.8 4a8 8 0 1 0 10.2 10.2z"/>'),
  auto: IC('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none"/>'),
  soundOn: IC('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),
  soundOff: IC('<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),
  close: IC('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
  back: IC('<path d="M14.5 5.5L8 12l6.5 6.5"/>'),
  next: IC('<path d="M9.5 5.5L16 12l-6.5 6.5"/>'),
  check: IC('<path d="M5.5 12.5l4.3 4.3L18.5 7.5"/>', ' stroke-width="2.6"'),
  search: IC('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
  share: IC('<path d="M12 15V3.8M8 7.5l4-4 4 4"/><path d="M6 11.5H5.5A1.5 1.5 0 0 0 4 13v6a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-6a1.5 1.5 0 0 0-1.5-1.5H18"/>'),
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8c0-1.2 1.3-1.9 2.3-1.3l11 7.2c.9.6.9 2 0 2.6l-11 7.2c-1 .6-2.3-.1-2.3-1.3z"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5c.8 3.2-1.7 4.8-1.7 7.2 0 1.2.8 2 1.9 2 1.5 0 2.1-1.5 1.7-3.2 2.5 1.5 4.6 4 4.6 7 0 3.5-2.9 6.3-6.5 6.3S5.5 19 5.5 15.5C5.5 10.9 9.7 8.2 12 2.5z"/></svg>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.2 6.1L12 16.8l-5.5 2.9 1.2-6.1L3.2 9.4l6.1-.8z"/>',
  heart: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 20.5S3.5 15.7 3.5 9.5A4.7 4.7 0 0 1 12 6.7a4.7 4.7 0 0 1 8.5 2.8c0 6.2-8.5 11-8.5 11z"/></svg>',
  heartO: IC('<path d="M12 20S4 15.5 4 9.7A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.7C20 15.5 12 20 12 20z"/>'),
  today: IC('<rect x="4" y="5.5" width="16" height="14.5" rx="3.5"/><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4"/>'),
  games: IC('<rect x="4" y="4" width="6.8" height="6.8" rx="2"/><rect x="13.2" y="4" width="6.8" height="6.8" rx="2"/><rect x="4" y="13.2" width="6.8" height="6.8" rx="2"/><rect x="13.2" y="13.2" width="6.8" height="6.8" rx="2"/>'),
  you: IC('<circle cx="12" cy="8.5" r="4"/><path d="M4.8 20c1-3.7 3.9-5.5 7.2-5.5s6.2 1.8 7.2 5.5"/>'),
  ask: IC('<path d="M20 11.5a7.7 7.7 0 0 1-8 7.5 8.6 8.6 0 0 1-3.3-.600L4.5 20l1.2-3.6A7.2 7.2 0 0 1 4 11.5 7.7 7.7 0 0 1 12 4a7.7 7.7 0 0 1 8 7.5z"/><path d="M9.7 9.7a2.3 2.3 0 1 1 3.3 2.1c-.7.4-1 .8-1 1.5M12 15.7v.1"/>'),
  cards: IC('<rect x="7" y="7.5" width="13" height="12.5" rx="3"/><path d="M4.2 15.5V7A3 3 0 0 1 7.2 4h8.3"/>'),
  dumb: IC('<path d="M8.5 12h7M6 8v8M3.5 10v4M18 8v8M20.5 10v4"/>'),
  wind: IC('<path d="M3.5 9.5h10a2.8 2.8 0 1 0-2.6-3.8M3.5 13.5h14a2.6 2.6 0 1 1-2.4 3.5M3.5 17.5h6"/>'),
  book: IC('<path d="M5 4.5h10.5A3.5 3.5 0 0 1 19 8v11.5H8A3 3 0 0 1 5 16.5zM5 16.5a3 3 0 0 1 3-3h11"/>'),
  bulb: IC('<path d="M9 17.5h6M10 20.5h4M8.5 14.5a6 6 0 1 1 7 0c-.6.5-1 1.2-1 2v1h-5v-1c0-.8-.4-1.5-1-2z"/>'),
  plus: IC('<path d="M12 5.5v13M5.5 12h13"/>'), minus: IC('<path d="M5.5 12h13"/>'),
  undo: IC('<path d="M8.5 5L4.5 9l4 4"/><path d="M4.5 9H14a5.5 5.5 0 0 1 0 11h-3"/>'),
  lock: IC('<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>'),
  trophy: IC('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.8a3 3 0 0 0 3.2 4M16 6h3.2a3 3 0 0 1-3.2 4M12 13v4M8.5 20h7M10 17h4"/>')
};
const starsHTML = (n, cls = 'star') => [0, 1, 2].map(i => `<svg class="${cls}${i < n ? ' on' : ''}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICON.star}</svg>`).join('');
