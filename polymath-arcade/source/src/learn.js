/* =====================================================================
   Learning that lasts: missed questions come back on a schedule, and a
   short daily workout is picked from what you need most
   ===================================================================== */
const Deck = {
  STEPS: [1, 3, 7, 14, 30], CAP: 120,
  due(t = dayNum()) { return S.deck.filter(c => c.d <= t); },
  nextIn() { if (!S.deck.length) return null; return Math.max(0, Math.min(...S.deck.map(c => c.d)) - dayNum()); },
  miss(g, q) {
    if (!q || q.art || q.artChoices || q.once || q.multi) return; const k = hashStr(q.key + g).toString(36), old = S.deck.find(c => c.k === k), d = dayNum() + 1;
    if (old) { old.b = 0; old.d = d; return; }
    const keep = {}; for (const f of ['kind', 'q', 'code', 'lang', 'langLabel', 'seq', 'explain', 'wide', 'monoChoices', 'fixed']) if (q[f] !== undefined) keep[f] = q[f];
    S.deck.push({ k, g, b: 0, d, q: Object.assign(keep, { choices: q.choices, answer: q.ans }) });
    if (S.deck.length > this.CAP) { S.deck.sort((a, b) => a.b - b.b || b.d - a.d); S.deck.length = this.CAP; }
  },
  grade(card, ok) {
    S.stats.reviewed = (S.stats.reviewed || 0) + 1;
    if (!ok) { card.b = 0; card.d = dayNum() + 1; return false; }
    card.b++; if (card.b >= this.STEPS.length) { S.deck = S.deck.filter(c => c !== card); S.stats.kept = (S.stats.kept || 0) + 1; return true; }
    card.d = dayNum() + this.STEPS[card.b]; return false;
  }
};
IMPL.review = {
  play(ctx) {
    const ahead = !Deck.due().length, pile = (ahead ? S.deck.slice().sort((a, b) => a.d - b.d) : Deck.due()).slice(), kept = [], deal = ctx.r.shuffle(pile).slice(0, 12), byKey = new Map(); let i = 0;
    if (!deal.length) { ctx.body.append(h('p', { class: 'empty' }, 'Nothing to review yet. Questions you miss will show up here.')); return; }
    runQuiz(ctx, { mode: 'classic', fixedCount: Math.max(1, deal.length), noClock: true, noAdapt: true,
      gen: () => { const c = deal[Math.min(i++, deal.length - 1)]; byKey.set(c.k, c); const g = GAME_BY_ID[c.g] || {}; return Object.assign({}, c.q, { key: c.k, kind: (g.name || 'Review') + (c.q.kind && c.q.kind !== g.name ? ' · ' + c.q.kind : '') }); },
      onAnswer: (q, ok) => { const c = byKey.get(q.key); if (c && Deck.grade(c, ok)) { kept.push(c); if (!S.badges.recall) { S.badges.recall = dayKey(); toast('New badge: Long memory'); } } },
      title: 'Review done', lesson: 'Each question you get right waits longer before it comes back: 3 days, then 7, 14 and 30. Spacing practice out like this is one of the best-supported findings in learning research.' });
  }
};

/* ---------- The daily workout ---------- */
const seen = id => (S.games[id] && S.games[id].plays) || 0, lastAt = id => (S.games[id] && S.games[id].at) || 0;
const gamePlayLabel = id => { const n = Journey.next(id); return `Level ${n}`; };
function workoutToday() {
  const t = dayKey(); if (S.workout && S.workout.day === t && S.workout.items.every(x => GAME_BY_ID[x.id])) return S.workout;
  const r = makeRng(hashStr('wk' + t + Players.cur + S.stats.rounds)), used = new Set(), items = [], add = (id, why) => { if (id && !used.has(id)) { used.add(id); items.push({ id, why, done: 0 }); return true; } return false; };
  const free = f => GAMES.filter(g => !used.has(g.id) && f(g)), stale = l => l.slice().sort((a, b) => lastAt(a.id) - lastAt(b.id) || seen(a.id) - seen(b.id)), top = (l, n = 3) => (l.length ? r.pick(l.slice(0, n)).id : null);
  add(top(stale(r.shuffle(free(g => g.domain === 'brain' && g.m <= 3)))), 'Warm up your focus');
  const doms = DOMAIN_ORDER.filter(d => d !== 'brain').sort((a, b) => (S.domains[a] || 0) - (S.domains[b] || 0) || (r.next() - 0.5)), low = doms[S.stats.rounds < 6 ? r.int(0, 3) : 0];
  add(top(stale(r.shuffle(free(g => g.domain === low)))), S.stats.rounds < 6 ? `A taste of ${DOMAINS[low]}` : `${DOMAINS[low]} is your quietest subject`);
  const climb = free(g => seen(g.id) && Journey.done(g.id) < LEVELS).sort((a, b) => lastAt(b.id) - lastAt(a.id)); if (climb.length) add(top(climb, 4), 'Keep climbing');
  const fresh = r.shuffle(free(g => !seen(g.id) && !items.some(x => GAME_BY_ID[x.id].domain === g.domain))); if (fresh.length) add(fresh[0].id, 'Something new');
  while (items.length < 4) add(top(stale(r.shuffle(free(g => !items.some(x => GAME_BY_ID[x.id].domain === g.domain))))), 'Round it off');
  S.workout = { day: t, items: items.slice(0, 4) }; return S.workout;
}
function startWorkout() { const w = workoutToday(), i = w.items.findIndex(x => !x.done); if (i < 0) return; persist(); openGame(w.items[i].id, { lvl: Journey.next(w.items[i].id), wk: i }); }
function picksForYou(n = 8) {
  const r = makeRng(hashStr('pk' + dayKey() + Players.cur)), wk = new Set(workoutToday().items.map(x => x.id)), pool = r.shuffle(GAMES.filter(g => !wk.has(g.id) && (!S.last || S.last.id !== g.id)));
  const love = DOMAIN_ORDER.slice().sort((a, b) => (S.domains[b] || 0) - (S.domains[a] || 0)).slice(0, 3), sc = g => (seen(g.id) ? 0 : 3) + (love.includes(g.domain) && S.stats.rounds > 5 ? 2 : 0) + (lastAt(g.id) && Date.now() - lastAt(g.id) > 6e8 ? 1 : 0);
  const out = [], cap = {}; pool.sort((a, b) => sc(b) - sc(a)).forEach(g => { if (out.length < n && (cap[g.domain] || 0) < 2) { out.push(g); cap[g.domain] = (cap[g.domain] || 0) + 1; } }); return out;
}
