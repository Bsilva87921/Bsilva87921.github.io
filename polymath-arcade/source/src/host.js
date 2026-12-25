/* =====================================================================
   The game host: one frame for every game, level rules, scoring,
   results, and the shared quiz engine
   ===================================================================== */
let CUR = null;
function levelSeed(id, lvl) {   // everyone's first try at a level is dealt the same hand; each retry is dealt fresh
  const rec = gameRec(id); if (!rec.lt || rec.lt[0] !== lvl) rec.lt = [lvl, 0];
  return makeRng(hashStr(`pa:${id}:${lvl}:${rec.lt[1]++}`));
}
function openGame(id, opts = {}) {
  closeModal(); FX.fade(); if (CUR) { CUR.destroy(); CUR = null; }
  const g = GAME_BY_ID[id], virtual = id === 'daily' || id === 'review', rec = virtual ? { diff: 4 } : gameRec(id), L = opts.lvl && !virtual ? Journey.info(opts.lvl) : null;
  if (L && !opts.rng) opts = Object.assign({}, opts, { rng: levelSeed(id, L.n) });
  const shell = $('#game'), body = $('#gbody'), pid = virtual ? 'hero_p' : id;
  shell.hidden = false; shell.style.setProperty('--pb', picBlur(pid)); shell.dataset.pb = pid; shell.dataset.game = id;
  $('#gName').textContent = g.name;
  $('#gSub').textContent = id === 'daily' ? prettyDate() : id === 'review' ? 'From memory' : L ? `Level ${L.n} · ${L.stage.name}` : `Quick play · difficulty ${rec.diff}`;
  $('#hud').innerHTML = ''; body.innerHTML = ''; body.scrollTop = 0; body.className = 'game-body g-' + id;
  document.body.classList.add('in-game'); $('#gTimebar').hidden = true; $('#gTimebar').classList.remove('low');
  const ctx = makeCtx(g, rec, opts, body, L); CUR = ctx; ctx.t0 = Date.now();
  try { IMPL[id].play(ctx); }
  catch (e) { console.error(e); body.append(h('p', { class: 'msg bad' }, 'This game hit a problem while loading. Go back and try again.')); }
  Resume.paint(); sideways();
}
/* A phone on its side is too short for most games: pause and ask for a turn, but let people carry on if they want to. */
const SIDE = matchMedia('(orientation: landscape) and (max-height: 480px) and (pointer: coarse)'); let sideOk = false;
function sideways() {
  const on = SIDE.matches && !sideOk && !!CUR && !CUR.done, el = $('#turn'); if (CUR && !CUR.done && !SH) CUR.paused = on; if (!on) { if (el) el.remove(); return; } if (el) return;
  $('#game').append(h('div', { id: 'turn', class: 'turn', role: 'status' }, h('i', { 'aria-hidden': 'true' }), h('div', null, h('b', null, 'Turn your phone upright'), h('p', null, 'Games need the height. Yours is paused until you do.'), h('button', { class: 'btn', type: 'button', onclick: () => { sideOk = true; sideways(); } }, 'Keep playing sideways'))));
}
SIDE.addEventListener('change', sideways);
function closeGame() {
  closeModal(); if (CUR) { CUR.destroy(); CUR = null; } sideways();
  $('#game').hidden = true; $('#gbody').innerHTML = ''; document.body.classList.remove('in-game'); render(true);
}
function restartGame() { const c = CUR; if (!c) return; openGame(c.id, Object.assign({}, c.opts, { rng: c.daily ? makeRng(hashStr('polymath-daily-' + dayKey())) : undefined })); }
function requestExit() {
  if (!CUR || CUR.done) { closeGame(); return; }
  CUR.paused = true; const resume = () => { closeModal(); if (CUR) CUR.paused = false; sideways(); };
  const snd = h('button', { class: 'toggle', type: 'button', role: 'switch', 'aria-checked': String(S.sound), 'aria-label': 'Sound', onclick: e => { S.sound = !S.sound; persist(); e.currentTarget.setAttribute('aria-checked', String(S.sound)); if (S.sound) SFX.click(); } });
  openModal(h('div', null, h('h2', null, 'Paused'), h('p', { class: 'lede' }, CUR.keeps ? 'Your puzzle is saved. Come back to it any time.' : 'If you leave now, this round won’t count.'),
    h('div', { class: 'set', style: 'padding:6px 0 0' }, h('div', { class: 'setting' }, h('b', null, 'Sound'), snd), h('div', { class: 'setting col' }, h('b', null, 'Theme'), themePicker())),
    h('div', { class: 'sheet-actions' }, h('button', { class: 'btn', type: 'button', onclick: closeGame }, 'Leave'), CUR.keeps ? null : h('button', { class: 'btn', type: 'button', onclick: restartGame }, 'Restart'), h('button', { class: 'btn primary', type: 'button', onclick: resume, 'data-autofocus': true }, 'Keep playing'))), { onEsc: resume, label: 'Paused' });
}
function makeCtx(g, rec, opts, body, L) {
  const timers = new Set(), ivs = new Set(), rafs = new Set(), keys = [], cleanups = [], hudEls = {}, st = L ? L.stage : null;
  const ctx = {
    g, id: g.id, rec, opts, body, r: opts.rng || RNG, daily: !!opts.daily, lvl: L ? L.n : 0, L, stage: st, lives: st && st.lives || 0,
    kT: (st ? st.kT : 1) * (S.relaxed ? 2 : 1), kG: st ? st.kG : 1, dq: st ? st.dq : 0,
    diff: L ? L.diff : clamp(opts.diff || rec.diff || 1, 1, 10), dead: false, done: false, paused: false, onTheme: null, keeps: false,
    goal: a => a.map((x, i) => Math.max(i + 1, Math.round(x * ctx.kG))),   // star targets, scaled to the stage
    sec: s => Math.round(s * ctx.kT),
    timeout(fn, ms) { const t = setTimeout(() => { timers.delete(t); if (!ctx.dead) fn(); }, ms); timers.add(t); return t; },
    interval(fn, ms) { const t = setInterval(() => { if (!ctx.dead) fn(); }, ms); ivs.add(t); return t; },
    /* like timeout, but stands still while the game is paused or the tab is hidden */
    wait(fn, ms) { let left = ms, last = performance.now(); const iv = ctx.interval(() => { const now = performance.now(); if (!ctx.paused && !document.hidden) left -= Math.min(now - last, 250); last = now; if (left <= 0) { ctx.clear(iv); fn(); } }, 25); return iv; },
    clear(t) { clearTimeout(t); clearInterval(t); timers.delete(t); ivs.delete(t); },
    raf(fn) { const id = requestAnimationFrame(ts => { rafs.delete(id); if (!ctx.dead) fn(ts); }); rafs.add(id); return id; },
    onKey(fn) { keys.push(fn); }, onCleanup(fn) { cleanups.push(fn); },
    handleKey(e) { for (const f of keys) if (f(e) === true) return true; return false; },
    hud(key, label, value, cls) {
      let el = hudEls[key]; if (!el) { el = h('div', { class: 'chip' }, h('small', null, label), h('b', null, '')); hudEls[key] = el; $('#hud').append(el); }
      const changed = el.lastChild.textContent !== String(value); el.lastChild.textContent = value; if (cls !== undefined) el.className = 'chip ' + cls;
      if (changed && key !== 'time' && !reduceMotion()) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
      return el;
    },
    countdown(sec, onEnd, onTick) {
      const total = ctx.sec(sec) * 1000, tb = $('#gTimebar'); let left = total, last = performance.now(), stopped = false, lastWhole = Math.ceil(total / 1000); tb.hidden = false;
      const tick = () => {
        if (stopped) return; const now = performance.now(), dt = now - last; last = now; if (!ctx.paused && !document.hidden) left -= Math.min(dt, 1000);
        const s = Math.max(0, Math.ceil(left / 1000)); ctx.hud('time', 'Time', fmtClock(s), s <= 5 ? 'low' : ''); tb.firstElementChild.style.transform = `scaleX(${clamp(left / total, 0, 1).toFixed(4)})`; tb.classList.toggle('low', s <= 5);
        if (s !== lastWhole) { lastWhole = s; if (s <= 5 && s > 0) SFX.tick(); }
        if (onTick) onTick(left); if (left <= 0) { stopped = true; ctx.clear(iv); onEnd(); }
      };
      const iv = ctx.interval(tick, 100); tick();
      return { add(s) { left += s * 1000; }, stop() { stopped = true; ctx.clear(iv); }, left: () => left };
    },
    finish(res) {
      if (ctx.done || ctx.dead) return; ctx.done = true; timers.forEach(clearTimeout); ivs.forEach(clearInterval); rafs.forEach(cancelAnimationFrame); timers.clear(); ivs.clear(); rafs.clear(); finishRound(ctx, res);
    },
    destroy() { ctx.dead = true; timers.forEach(clearTimeout); ivs.forEach(clearInterval); rafs.forEach(cancelAnimationFrame); cleanups.forEach(f => { try { f(); } catch (e) { /* ignore */ } }); }
  };
  return ctx;
}

/* ---------- Finishing a round: levels, XP, streaks, badges ---------- */
function streakNow() { return (S.lastDay === dayKey() || S.lastDay === yesterdayKey()) ? S.streak : 0; }
function goalToday() { return S.goal.day === dayKey() ? S.goal.rounds : 0; }
function finishRound(ctx, res) {
  const g = ctx.g, id = g.id, today = dayKey(), virtual = ctx.daily || id === 'review', stars = clamp(res.stars | 0, 0, 3), L = ctx.L;
  const perf = clamp(res.perf != null ? res.perf : (res.answered ? res.correct / res.answered : stars / 3), 0, 1), dailyFirst = ctx.daily && S.daily[today] == null;
  const pass = !!L && stars >= 1, firstClear = pass && !Journey.stars(id, L.n), before = levelInfo(S.xp); let newBest = false, diffMsg = '';
  let xp = 10 + stars * 12 + perf * 25 + (res.bonusXp || 0) + (firstClear ? 12 + L.tier * 2 : 0); xp = Math.round(xp * (dailyFirst ? 2 : 1));
  if (!virtual) {
    const rec = gameRec(id), first = !rec.plays, score = Math.round(res.score || 0); newBest = !first && score > rec.best;
    rec.plays++; rec.best = Math.max(rec.best, score); rec.stars = Math.max(rec.stars, stars); rec.at = Date.now(); rec.h = (rec.h || []).concat([[score, L ? L.n : 0, stars]]).slice(-24);
    if (L) { if (pass) { Journey.set(id, L.n, stars); rec.diff = Math.max(rec.diff, L.tier); if (firstClear) S.stats.levels++; } }
    else if (!res.noAdapt) {
      if (stars >= 3 && rec.diff < 10) { rec.diff++; diffMsg = `Well played. Quick play moves up to difficulty ${rec.diff} of 10.`; }
      else if (stars < 1 && rec.diff > 1) { rec.diff--; diffMsg = `Quick play eases to difficulty ${rec.diff}, so the next round sits closer to your sweet spot.`; }
    }
    S.domains[g.domain] = (S.domains[g.domain] || 0) + xp; S.last = { id, lvl: L ? (pass ? Math.min(LEVELS, L.n + 1) : L.n) : 0 };
  } else {
    DOMAIN_ORDER.forEach(d => { S.domains[d] = (S.domains[d] || 0) + Math.round(xp / DOMAIN_ORDER.length); });
    if (ctx.daily) { S.daily[today] = Math.max(S.daily[today] || 0, Math.round(res.score || 0)); if (res.marks && !S.dailyMarks[today]) S.dailyMarks[today] = res.marks.join(''); for (const m of [S.daily, S.dailyMarks]) { const k = Object.keys(m).sort(); while (k.length > 60) delete m[k.shift()]; } }
  }
  S.xp += xp; S.stats.rounds++; S.stats.correct += res.correct || 0; S.stats.answered += res.answered || 0; S.stats.bestCombo = Math.max(S.stats.bestCombo, res.maxCombo || 0);
  if (S.lastDay !== today) { S.streak = S.lastDay === yesterdayKey() ? S.streak + 1 : 1; S.lastDay = today; S.bestStreak = Math.max(S.bestStreak, S.streak); }
  if (S.goal.day !== today) S.goal = { day: today, rounds: 0 }; S.goal.rounds++;
  const d = S.days[today] || [0, 0, 0]; S.days[today] = [d[0] + 1, d[1] + xp, d[2] + Math.min(1800, Math.round((Date.now() - (ctx.t0 || Date.now())) / 1000))];
  { const k = Object.keys(S.days).sort(); while (k.length > 190) delete S.days[k.shift()]; }
  let wk = null; if (ctx.opts.wk != null && S.workout && S.workout.day === today) { const it = S.workout.items[ctx.opts.wk]; if (it) it.done = 1; wk = { next: S.workout.items.findIndex(x => !x.done), n: S.workout.items.filter(x => x.done).length }; if (wk.next < 0 && !S.workout.paid) { S.workout.paid = 1; S.xp += 40; wk.bonus = 40; } }
  const after = levelInfo(S.xp), newBadges = [], award = b => { if (!S.badges[b] && BADGES.some(x => x[0] === b)) { S.badges[b] = today; newBadges.push(b); } };
  award('first'); if (stars >= 3) award('stars3'); if ((res.maxCombo || 0) >= 10) award('combo10'); if ((res.answered || 0) >= 10 && res.correct === res.answered) award('perfect');
  const played = GAMES.filter(x => S.games[x.id] && S.games[x.id].plays).length; if (played >= 5) award('explorer'); if (played >= 20) award('voyager'); if (played >= GAMES.length) award('polymath');
  if (S.streak >= 3) award('streak3'); if (S.streak >= 7) award('streak7'); if (S.streak >= 30) award('streak30'); if (ctx.daily) award('daily'); if (wk && wk.next < 0) award('workout'); if (after.lvl >= 5) award('lvl5'); if (after.lvl >= 10) award('lvl10');
  if (L) { const k = Journey.done(id); if (k >= 10) award('tier2'); if (k >= 25) award('tier5'); if (k >= 50) award('tier10'); if (Journey.total() >= 100) award('hundred'); }
  (res.badges || []).forEach(award); persist();
  showResults(ctx, res, { stars, xp, before, after, newBest, diffMsg, newBadges, dailyFirst, pass, firstClear, wk });
}
function medalEl(b, on, wideCls) { return h(wideCls ? 'div' : 'button', { class: 'medal' + (on ? '' : ' locked') + (wideCls ? ' wide' : ''), type: wideCls ? null : 'button', onclick: wideCls ? null : () => toast(b[3], 2600), 'aria-label': `${b[2]}. ${b[3]}${on ? '' : '. Not earned yet'}` }, h('span', { class: 'm', 'aria-hidden': 'true' }, b[1]), h('strong', null, b[2], wideCls ? h('small', null, b[3]) : null)); }
function showResults(ctx, res, info) {
  const g = ctx.g, L = ctx.L, virtual = ctx.daily || g.id === 'review', wk = info.wk;
  const title = res.title || (L ? (info.pass ? (L.n === LEVELS ? 'All 50 levels cleared' : `Level ${L.n} cleared`) : (res.perf || 0) >= 0.3 ? 'So close' : 'Not this time') : ['Keep at it', 'Good effort', 'Great round', 'Outstanding'][info.stars]);
  const bar = h('span', { class: 'bar' }, h('i')), up = info.after.lvl > info.before.lvl; bar.firstChild.style.width = (up ? 0 : info.before.frac * 100) + '%';
  const again = () => { if (ctx.daily) startDaily(); else if (g.id === 'review') openGame('review'); else openGame(g.id, Object.assign({}, ctx.opts, { rng: undefined }, res.again && res.again.opts || {})); };
  const review = res.review && res.review.length ? h('details', { class: 'review' }, h('summary', null, `Go over ${res.review.length} you missed`), h('ol', null, res.review.map(it => h('li', null, h('div', { html: it.q }), h('div', null, 'Answer: ', h('span', { class: 'a', html: it.a })), it.why ? h('div', { class: 'w', html: it.why }) : null)))) : null;
  const scoreB = h('b', null, res.scoreText || '0'), row = h('div', { class: 'stars-row', role: 'img', 'aria-label': `${info.stars} of 3 stars`, html: [0, 1, 2].map(i => `<svg class="${i < info.stars ? 'on' : ''}" style="animation-delay:${260 + i * 190}ms" viewBox="0 0 24 24" fill="currentColor">${ICON.star}</svg>`).join('') });
  const content = h('div', null, picEl(virtual ? 'hero_p' : g.id, { cls: 'rs-pic', small: false, eager: true }),
    h('div', { class: 'rs-h' }, row, h('p', { class: 'kick' }, g.name + (L ? ` · ${L.chapter}` : '')), h('h2', null, title)),
    h('div', { class: 'rs-score' }, h('small', null, res.scoreLabel || 'Score'), scoreB, info.newBest ? h('span', { class: 'tag' }, 'Your best yet') : null),
    res.summary ? h('dl', { class: 'res-stats' }, res.summary.map(([k, v]) => h('div', null, h('dt', null, k), h('dd', null, v)))) : null,
    info.newBadges.length ? h('div', null, h('h3', null, info.newBadges.length > 1 ? 'New badges' : 'New badge'), h('div', { class: 'badges-new' }, info.newBadges.map(b => medalEl(BADGES.find(x => x[0] === b), true, true)))) : null,
    res.lesson ? h('div', { class: 'lesson' }, h('b', null, 'Takeaway'), h('p', { html: res.lesson })) : null, review,
    h('div', { class: 'xp-block' }, h('div', { class: 'row' }, h('span', null, `Level ${info.after.lvl} · ${rankName(info.after.lvl)}`), h('span', { class: 'xp-gain' }, `+${info.xp + (wk && wk.bonus || 0)} XP` + (info.dailyFirst ? ', doubled' : wk && wk.bonus ? ', with the workout bonus' : ''))), bar),
    up ? h('div', { class: 'levelup' }, h('span', { class: 'lv' }, info.after.lvl), h('div', null, h('b', null, `You reached level ${info.after.lvl}`), h('small', null, `Your rank: ${rankName(info.after.lvl)}`))) : null,
    info.diffMsg ? h('p', { class: 'diffmsg' }, info.diffMsg) : null);
  const B = (label, fn, cls) => h('button', { class: 'btn ' + (cls || ''), type: 'button', onclick: fn }, label), share = h('button', { class: 'icon-btn solid', type: 'button', 'aria-label': 'Share your result', html: ICON.share, style: 'width:54px;height:54px;border-radius:16px', onclick: () => shareResult(ctx, res, info) });
  let foot;
  if (wk && wk.next >= 0) { const it = S.workout.items[wk.next]; foot = [B('Stop here', closeGame), B(h('span', null, 'Next: ' + GAME_BY_ID[it.id].name), () => startWorkout(), 'primary')]; }
  else if (wk) foot = [share, B('Finish workout', closeGame, 'primary')];
  else if (virtual) foot = [share, B('Done', closeGame, 'primary')];
  else if (L && info.pass && L.n < LEVELS) foot = [share, B('Done', closeGame), B(`Level ${L.n + 1}`, () => openGame(g.id, { lvl: L.n + 1 }), 'primary')];
  else foot = [share, B('Done', closeGame), B(L ? 'Try again' : res.again && res.again.label || 'Play again', again, 'primary')];
  openModal(content, { onEsc: closeGame, label: 'Results', cls: 'rs', foot });
  if (!res.scoreText) countUp(scoreB, Math.round(res.score || 0), v => fmt(Math.round(v)), 1000);
  setTimeout(() => { bar.firstChild.style.width = (info.after.frac * 100).toFixed(1) + '%'; }, 500);
  $$('svg.on', row).forEach((s, i) => setTimeout(() => { if (s.isConnected) { SFX.pop(); burstFrom(s, cssVar('--brass-2'), 10); } }, 420 + i * 190));
  if (up || (L && info.pass && info.stars === 3) || info.stars >= 3) setTimeout(() => { if (SH) { (up ? SFX.level : SFX.win)(); FX.burst(up ? 120 : 80); } }, 900); else if (info.stars >= 1) setTimeout(SFX.win, 700); else setTimeout(SFX.thud, 300);
}

/* ---------- Code highlighting for Code Tracer ---------- */
function highlight(code, lang) {
  if (lang === 'sql') return esc(code).replace(/(--[^\n]*)|(&#39;(?:(?!&#39;).)*&#39;)|\b(\d+(?:\.\d+)?)\b|\b(SELECT|FROM|WHERE|AND|OR|NOT|ORDER BY|GROUP BY|HAVING|LIMIT|BETWEEN|IN|LIKE|JOIN|LEFT JOIN|ON|AS|DESC|ASC|IS|NULL|DISTINCT)\b|\b(COUNT|SUM|AVG|MIN|MAX)\b/g, (m, c, s, n, k, f) => (c ? `<span class="com">${c}</span>` : s ? `<span class="str">${s}</span>` : n ? `<span class="num">${n}</span>` : k ? `<span class="kw">${k}</span>` : `<span class="fn">${f}</span>`));
  const KW = new Set(['def', 'return', 'if', 'elif', 'else', 'for', 'in', 'while', 'and', 'or', 'not', 'let', 'const', 'function', 'of', 'True', 'False', 'true', 'false', 'None', 'null']);
  const FN = new Set(['print', 'len', 'range', 'console', 'log', 'Math', 'floor', 'push', 'append', 'sum', 'length', 'slice', 'filter', 'map', 'reduce', 'get']);
  const com = lang === 'py' ? '#[^\\n]*' : '\\/\\/[^\\n]*';
  const re = new RegExp(`(${com})|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*')|(\\b\\d+(?:\\.\\d+)?\\b)|([A-Za-z_][A-Za-z0-9_]*)|([\\s\\S])`, 'g');
  let out = '', m;
  while ((m = re.exec(code))) {
    if (m[1]) out += `<span class="com">${esc(m[1])}</span>`;
    else if (m[2]) out += `<span class="str">${esc(m[2])}</span>`;
    else if (m[3]) out += `<span class="num">${m[3]}</span>`;
    else if (m[4]) out += KW.has(m[4]) ? `<span class="kw">${m[4]}</span>` : FN.has(m[4]) ? `<span class="fn">${m[4]}</span>` : m[4];
    else out += esc(m[5]);
  }
  return out;
}

/* ---------- Shared quiz engine ----------
   gen(diff, rng, i) returns { kind, q (html), choices: [correct, ...wrong], explain?, code?, lang?, seq?, art?, key?, fixed?, once? } */
function makeQuestion(gen, diff, r, i, seen) {
  for (let t = 0; t < 40; t++) {
    const c = gen(diff, r, i); if (!c || !c.choices) continue;
    const key = c.key || stripTags(c.q) + '|' + (c.code || '') + '|' + (c.seq || ''); if (seen.has(key) && t < 30) continue;
    const uniq = []; c.choices.forEach(x => { const sx = String(x); if (!uniq.includes(sx)) uniq.push(sx); }); if (uniq.length < 2) continue;
    const correct = c.answer != null ? String(c.choices[c.answer]) : uniq[0]; seen.add(key); const order = c.fixed ? uniq : r.shuffle(uniq);
    return Object.assign({}, c, { key, choices: order, ans: order.indexOf(correct) });
  }
  throw new Error('Question generator failed');
}
function runQuiz(ctx, cfg) {
  const r = ctx.r, rush = cfg.mode === 'rush', N = cfg.fixedCount || Math.max(4, (cfg.count || 10) + ctx.dq), lives0 = ctx.lives, starsAt = ctx.goal(cfg.starsAt || [5, 10, 15]);
  const st = { i: 0, correct: 0, wrong: 0, streak: 0, maxStreak: 0, score: 0, review: [], marks: [] }, seen = new Set();
  const prog = h('div', { class: 'q-prog', 'aria-hidden': 'true' }), tbar = h('div', { class: 'q-timer', 'aria-hidden': 'true' }, h('i')), card = h('div', { class: 'q-card' }), choicesEl = h('div', { class: 'q-choices' });
  const fb = h('div', { class: 'q-feedback', 'aria-live': 'polite' }), rfb = h('div', { class: 'rush-fb', 'aria-live': 'polite' }), wrap = h('div', { class: 'quiz' + (rush ? ' rush' : '') });
  if (!rush) { for (let k = 0; k < N; k++) prog.append(h('span')); wrap.append(prog, tbar); }
  wrap.append(card, choicesEl, rush ? rfb : fb); ctx.body.append(wrap); ctx.hud('score', 'Score', '0'); if (rush) ctx.hud('combo', 'Combo', '×1');
  let q = null, locked = true, btns = [], qTimer = null, qLeft = 0, qTotal = 0;
  ctx.peek = () => q;
  const mult = () => 1 + Math.min(Math.floor(st.streak / 3), 4) * 0.5, hearts = () => { if (lives0) ctx.hud('lives', 'Misses left', String(Math.max(0, lives0 - st.wrong - 1))); }; hearts();
  function show() {
    if (ctx.dead || ctx.done) return; if ((!rush && st.i >= N) || (lives0 && st.wrong >= lives0)) return end();
    try { q = makeQuestion(cfg.gen, ctx.diff, r, st.i, seen); } catch (e) { console.error(e); return end(); }
    card.innerHTML = ''; card.classList.remove('enter'); void card.offsetWidth; card.classList.add('enter');
    card.append(h('div', { class: 'q-kicker' }, q.kind || cfg.kind || ctx.g.name, q.langLabel ? h('span', { class: 'lang' }, q.langLabel) : null), h('div', { class: 'q-text', html: q.q }));
    if (q.art) card.append(typeof q.art === 'function' ? q.art() : h('div', { class: 'q-art', html: q.art }));
    if (q.code) card.append(h('pre', { class: 'q-code', html: highlight(q.code, q.lang) }));
    if (q.seq) card.append(h('div', { class: 'q-seq' }, q.seq.map(v => h('span', null, v)), h('span', { class: 'q' }, '?')));
    choicesEl.innerHTML = ''; choicesEl.className = 'q-choices' + (q.artChoices ? ' art' : q.wide || q.choices.some(c => stripTags(c).length > 24) ? ' wide' : q.choices.every(c => stripTags(c).length <= 13) ? ' short' : '');
    btns = q.choices.map((c, k) => { const b = h('button', { class: 'choice' + (q.monoChoices ? ' mono-c' : ''), type: 'button', onclick: () => choose(k), 'aria-label': q.artChoices ? `Option ${k + 1}` : null }, h('span', { class: 'k' }, k + 1), h('span', { class: 'c-t', html: c })); choicesEl.append(b); return b; });
    if (q.multi) { choicesEl.innerHTML = ''; choicesEl.className = 'q-choices wide'; const b = h('button', { class: 'btn primary big', type: 'button', onclick: () => choose(q.multi.check() ? q.ans : -2) }, q.multi.label || 'Check'); choicesEl.append(b); btns = [b]; }
    fb.className = 'q-feedback'; fb.innerHTML = ''; locked = false;
    if (!rush) {
      prog.children[st.i].classList.add('cur'); ctx.hud('q', 'Question', `${st.i + 1}/${N}`);
      const lim = cfg.perQ || 25; qTotal = qLeft = lim * ctx.kT * 1000; const b = tbar.firstChild; b.style.width = '100%'; let last = performance.now(); if (qTimer) ctx.clear(qTimer);
      if (cfg.noClock) { tbar.style.visibility = 'hidden'; } else qTimer = ctx.interval(() => { const now = performance.now(), dt = Math.min(1000, now - last); last = now; if (locked) return; if (!ctx.paused && !document.hidden) qLeft -= dt; b.style.width = Math.max(0, qLeft / qTotal * 100) + '%'; if (qLeft <= 0) choose(-1); }, 100);
    }
  }
  function choose(k) {
    if (locked || ctx.dead || ctx.done) return; locked = true; const ok = k === q.ans; st.marks.push(ok ? 1 : 0);
    btns.forEach((b, j) => { b.disabled = true; if (j === q.ans) b.classList.add('right'); else if (j === k) b.classList.add('wrong'); else b.classList.add('dim'); }); if (q.multi) { btns[0].hidden = true; q.multi.reveal(ok); }
    if (ok) { st.correct++; const spark = q.multi ? card : btns[k]; st.streak++; st.maxStreak = Math.max(st.maxStreak, st.streak); const pts = Math.round((100 + (rush || cfg.noClock ? 0 : Math.round(50 * Math.max(0, qLeft) / qTotal))) * mult()); st.score += pts; SFX.good(); if (spark) burstFrom(spark, cssVar('--good'), 12); }
    else { st.wrong++; st.streak = 0; SFX.bad(); buzz(); if (st.review.length < 10) st.review.push({ q: q.reviewQ || q.q + (q.code ? `<pre class="q-code">${highlight(q.code, q.lang)}</pre>` : '') + (q.seq ? ' ' + q.seq.join(', ') + ', ?' : ''), a: q.reviewA || (q.artChoices ? 'option ' + (q.ans + 1) : q.choices[q.ans]), why: q.explain || '' }); if (!cfg.onAnswer) Deck.miss(q.g || (ctx.daily ? 'daily' : ctx.id), q); }
    if (cfg.onAnswer) cfg.onAnswer(q, ok);
    ctx.hud('score', 'Score', fmt(st.score)); if (rush) ctx.hud('combo', 'Combo', '×' + mult(), mult() > 1 ? 'hot' : ''); hearts();
    if (!rush) {
      prog.children[st.i].classList.remove('cur'); prog.children[st.i].classList.add(ok ? 'ok' : 'no'); fb.className = 'q-feedback show ' + (ok ? 'ok' : 'no'); fb.innerHTML = '';
      const last = st.i + 1 >= N || (lives0 && st.wrong >= lives0), nextBtn = h('button', { class: 'btn primary', type: 'button', onclick: () => { st.i++; show(); ctx.body.scrollTo({ top: 0, behavior: reduceMotion() ? 'auto' : 'smooth' }); } }, last ? 'See results' : 'Next');
      fb.append(h('div', { class: 'fb-t' }, h('div', { class: 'fb-h' }, ok ? 'Correct' : k === -1 ? 'Time’s up' : 'Not quite'), nextBtn), ...[!ok && !q.artChoices && !q.multi ? h('p', null, 'Answer: ', h('b', { html: q.choices[q.ans] })) : null, q.explain ? h('p', { html: q.explain }) : null, q.after ? q.after() : null].filter(Boolean));
      setTimeout(() => { if (!ctx.dead) nextBtn.focus({ preventScroll: true }); fb.scrollIntoView({ block: 'nearest', behavior: reduceMotion() ? 'auto' : 'smooth' }); }, 30);
    } else { rfb.innerHTML = ok ? '' : `Answer: <b>${q.choices[q.ans]}</b>${q.short ? ' · ' + q.short : ''}`; ctx.timeout(() => { st.i++; show(); }, ok ? 260 : 1100); }
  }
  function end() {
    if (ctx.done) return; const answered = st.correct + st.wrong; let stars;
    if (rush) { const net = st.correct - st.wrong; stars = starsAt.filter(t => net >= t).length; }
    else { const a = st.correct / N; stars = lives0 && st.wrong >= lives0 ? 0 : a >= 0.9 ? 3 : a >= 0.7 ? 2 : a >= (ctx.lvl ? 0.5 : 0.4) ? 1 : 0; }
    ctx.finish({ score: st.score, stars, correct: st.correct, answered, maxCombo: st.maxStreak, marks: st.marks, title: lives0 && st.wrong >= lives0 ? 'Three misses' : cfg.title,
      summary: [['Correct', `${st.correct}/${rush ? answered : N}`], ['Accuracy', answered ? pct(st.correct / answered) : '–'], ['Best streak', String(st.maxStreak)]].concat(rush ? [['For 3 stars', `${starsAt[2]} net`]] : []), review: st.review, lesson: cfg.lesson, noAdapt: cfg.noAdapt });
  }
  ctx.onKey(e => {
    if (/^[1-9]$/.test(e.key) && !locked) { const k = +e.key - 1; if (k < btns.length) { choose(k); return true; } }
    if (e.key === 'Enter' && locked && !rush && fb.classList.contains('show')) { const b = fb.querySelector('.btn'); if (b) b.click(); return true; }
    return false;
  });
  if (rush) ctx.countdown(cfg.time || 60, end); show();
}
