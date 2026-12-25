/* =====================================================================
   The three pages (Today, Games, You), the game sheet, players and sharing
   ===================================================================== */
let VIEW = 'today', FILTER = 'all', QUERY = '';
function go(view) {
  if (view !== VIEW) FX.fade(); const f = () => { VIEW = view; render(); try { window.scrollTo(0, 0); } catch (e) { /* ignore */ } immSet(false); };
  if (view !== VIEW) withVT(f); else { f(); }
}
function render(still) {
  if (CUR) return; renderTop(); $$('.tabbar button,.topnav button').forEach(b => { const on = b.dataset.view === VIEW; b.classList.toggle('on', on); b.setAttribute('aria-current', on ? 'page' : 'false'); });
  document.body.classList.toggle('still', !!still); const v = $('#view'), y = scrollY; v.innerHTML = '';
  ({ today: viewToday, games: viewGames, you: viewYou })[VIEW](v); placeTabInd(); startTicker(); Resume.paint(); v.append(footEl()); Depth.reset();
  if (still) try { window.scrollTo(0, y); } catch (e) { /* ignore */ }
  try { App.route(VIEW); } catch (e) { /* ignore */ }
}
function renderTop() {
  const n = streakNow(), p = $('#streakPill'); p.innerHTML = ICON.flame + `<span>${n}</span>`; p.classList.toggle('hot', n > 0); p.setAttribute('aria-label', `${n} day streak. See your progress`); paintThemeBtns();
}
const firstName = () => { const n = (S.name || '').trim(); return n && n !== 'Player' ? n.split(/\s+/)[0] : ''; };
function ringSVG(frac, r = 25, w = 58) { const C = 2 * Math.PI * r; return `<svg class="ring" viewBox="0 0 ${w} ${w}" aria-hidden="true"><circle class="bgc" cx="${w / 2}" cy="${w / 2}" r="${r}"/><circle class="fgc" cx="${w / 2}" cy="${w / 2}" r="${r}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C * (1 - clamp(frac, 0, 1))).toFixed(1)}"/></svg>`; }
const linkBtn = (label, fn) => h('button', { class: 'link', type: 'button', onclick: fn }, label, h('span', { html: ICON.next, style: 'display:grid' }));
const secHead = (title, side) => h('div', { class: 'sec-h' }, h('h2', null, title), side && side.nodeType ? side : side ? h('p', null, side) : null);

/* ---------- Today ---------- */
function startDaily() { openGame('daily', { daily: true, rng: makeRng(hashStr('polymath-daily-' + dayKey())) }); }
function viewToday(v) {
  const hr = new Date().getHours(), hi = hr < 5 ? 'Hello' : hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening', nm = firstName(), done = S.daily[dayKey()], marks = S.dailyMarks[dayKey()] || '';
  const wideHero = innerWidth >= 900, pic = picEl(wideHero ? 'hero_w' : 'hero_p', { cls: 'hero-pic', small: false, eager: true, live: 1 });
  Depth.attach(pic, { mode: 'sway', amp: wideHero ? 0.02 : 0.024, pos: wideHero ? [0.5, 0.5] : [0.5, 0.18] });
  v.append(h('section', { class: 'hero', 'aria-label': 'Daily Challenge' },
    h('div', { class: 'hero-hi' }, h('h1', null, nm ? `${hi}, ${nm}` : hi), h('p', null, new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }))),
    h('div', { class: 'hero-stage' }, pic, h('div', { class: 'hero-gap' }),
      h('div', { class: 'hero-pane glass' }, h('p', { class: 'kick' }, 'Daily Challenge'),
        h('h2', null, done != null ? `Done for today: ${fmt(done)} points` : 'Ten subjects, ten questions'),
        h('p', { class: 'hp-sub' }, done != null ? h('span', { class: 'count' }, 'A new set arrives in ', h('b', null, '')) : h('span', null, 'The same set for everyone today, for double XP. ', h('span', { class: 'count' }, h('b', null, ''), ' left.'))),
        h('div', { class: 'dots10', 'aria-hidden': 'true' }, [...Array(10)].map((_, k) => h('i', { class: marks ? (marks[k] === '1' ? 'ok' : 'no') : '' }))),
        h('div', { class: 'hero-act' }, h('button', { class: 'btn primary big', type: 'button', id: 'dailyBtn', onclick: startDaily }, done != null ? 'Play it again' : 'Start'), h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Share the app or your score', html: ICON.share, onclick: () => shareDaily() }))))));
  const g = goalToday(), st = streakNow(), now = new Date(), dow = (now.getDay() + 6) % 7, week = [...Array(7)].map((_, k) => { const d = new Date(now); d.setDate(d.getDate() - dow + k); return [d, !!S.days[dayKey(d)] || S.daily[dayKey(d)] != null, k === dow]; });
  const goal = h('section', { class: 'card goal', id: 'goalCard', 'aria-label': 'Daily goal and streak' }, h('div', { class: 'goal-r' }, h('span', { html: ringSVG(g / S.goalN) }), h('b', null, g >= S.goalN ? '✓' : g)),
    h('div', null, h('h3', null, g >= S.goalN ? 'Goal reached' : `${g} of ${S.goalN} rounds today`), h('small', null, st ? `${st}-day streak${S.bestStreak > st ? `, best ${S.bestStreak}` : ''}` : 'Play a round to start a streak')),
    h('div', { class: 'week', 'aria-label': 'This week' }, week.map(([d, on, cur]) => h('span', { class: (on ? 'on' : '') + (cur ? ' now' : '') }, h('i', { html: ICON.check }), d.toLocaleDateString('en-US', { weekday: 'narrow' })))));
  const wk = workoutToday(), left = wk.items.filter(x => !x.done), mins = left.reduce((t, x) => t + GAME_BY_ID[x.id].m, 0);
  const work = h('section', { class: 'card wk', id: 'workoutCard', 'aria-label': 'Today’s workout' },
    h('div', { class: 'sec-h', style: 'margin:14px 0 4px' }, h('h2', { style: 'font-size:19px' }, 'Today’s workout'), h('p', null, left.length ? `about ${mins} min` : 'done')),
    wk.items.map((x, i) => { const gm = GAME_BY_ID[x.id]; return h('button', { class: 'wk-row' + (x.done ? ' done' : ''), type: 'button', onclick: () => openGameSheet(x.id, { wk: x.done ? null : i }) }, picEl(x.id), h('span', { class: 'w-t' }, h('b', null, gm.name), h('small', null, x.why)), x.done ? h('span', { class: 'tick', html: ICON.check, 'aria-label': 'Done' }) : h('span', { class: 'w-m' }, gm.m + ' min')); }),
    left.length ? h('button', { class: 'btn primary', type: 'button', onclick: startWorkout }, left.length < wk.items.length ? 'Continue workout' : 'Start workout') : h('button', { class: 'btn', type: 'button', onclick: () => App.navTo('games') }, 'Browse all games'));
  const due = Deck.due().length, ni = Deck.nextIn(), side = [];
  if (S.last && GAME_BY_ID[S.last.id]) { const lg = GAME_BY_ID[S.last.id], n = Journey.next(lg.id); side.push(h('button', { class: 'card rowcard', type: 'button', onclick: () => openGameSheet(lg.id) }, picEl(lg.id), h('span', { class: 'rc-t' }, h('small', null, 'Pick up where you left off'), h('b', null, lg.name), h('em', null, `Level ${n} of ${LEVELS}`)), h('span', { class: 'play-dot', html: ICON.play }))); }
  side.push(h('button', { class: 'card rowcard', type: 'button', id: 'reviewCard', onclick: openReview }, h('span', { class: 'rc-ico', html: ICON.cards }), h('span', { class: 'rc-t' }, h('small', null, 'Smart review'), h('b', null, due ? `${due} question${due === 1 ? '' : 's'} due` : S.deck.length ? 'Nothing due today' : 'Learn from your misses'), h('em', null, due ? 'Before they fade' : S.deck.length ? `Next one ${ni <= 1 ? 'tomorrow' : 'in ' + ni + ' days'}` : 'Questions you miss come back later')), due ? h('span', { class: 'count-b' }, due) : h('span', { html: ICON.next, class: 'muted', style: 'width:20px' })));
  v.append(h('div', { class: 'today-grid' }, work, h('div', { class: 'tg-side' }, goal, side)));
  v.append(h('section', { class: 'sec' }, secHead('Picked for you', linkBtn('All games', () => App.navTo('games'))), h('div', { class: 'rail no-swipe' }, picksForYou().map(gm => tileEl(gm)))));
  const br = BRIEFS[dayNum() % BRIEFS.length];
  v.append(h('section', { class: 'sec brief' }, h('p', { class: 'kick', style: 'margin-bottom:6px' }, 'Good to know'), h('h2', null, br[0]), h('p', null, br[1]), h('div', { class: 'row' }, linkBtn('The science behind this app', () => openScience()), linkBtn('Take a breather', () => openBreathe()))));
}
const BRIEFS = [
  ['Getting it wrong is part of how this works', 'Learning models suggest practice moves fastest when you get about 85% right. If every answer is easy, try a higher level.'],
  ['Trying to remember beats reading it again', 'In one study, students who tested themselves remembered more a week later than students who reread the same pages, even though the readers felt more confident.'],
  ['Mixed practice feels harder and works better', 'In 54 seventh-grade classes, students whose math homework mixed the topics scored 61% on a surprise test a month later. Those who practiced one topic at a time scored 38%.'],
  ['A little today and a little on Thursday', 'Across 317 experiments, spreading practice out over time helped people remember more than cramming the same amount into one sitting.'],
  ['Moving your body helps your mind', 'A 2025 review of 133 reviews, covering more than 2,700 trials, found that exercise of almost any kind improved thinking and memory a little to a moderate amount.'],
  ['Skill in one game stays mostly in that game', 'People reliably get better at the tasks they practice, but the largest review found little sign that it spreads to everyday life. That’s why so many games here teach things you can use.'],
  ['You can get better at picturing things in 3D', 'Across 217 studies, spatial skills improved with practice, and the improvement lasted.']
];

/* ---------- Tiles ---------- */
function tileMeta(g) { const n = Journey.done(g.id), p = seen(g.id); return n ? `Level ${Journey.next(g.id)}` : p ? 'Level 1' : 'New'; }
function tileEl(g) {
  const k = Journey.done(g.id), pic = picEl(g.id, { live: 1 }), t = h('button', { class: 'tile', type: 'button', 'data-game': g.id, onclick: () => openGameSheet(g.id), 'aria-label': `${g.name}. ${DOMAINS[g.domain]}. ${k ? k + ' of 50 levels cleared' : 'Not played yet'}` },
    h('span', { class: 'tile-in', 'data-pb': g.id, style: `--pb:${picBlur(g.id)}` }, pic, S.fav.includes(g.id) ? h('span', { class: 'fav', html: ICON.heart }) : null,
      h('span', { class: 'tile-pane' }, h('b', null, g.name), h('small', null, h('span', { class: seen(g.id) ? '' : 'newdot' }, tileMeta(g)), h('span', null, `${g.m} min`)), h('span', { class: 'bar' }, h('i', { style: `width:${k / LEVELS * 100}%` })))));
  Depth.attach(pic, { mode: 'scroll' }); bindTilt(t, 8); return t;
}

/* ---------- Games ---------- */
function viewGames(v) {
  const box = h('div', { id: 'gameTable' }), input = h('input', { type: 'search', placeholder: 'Search games and skills', 'aria-label': 'Search games and skills', value: QUERY, enterkeyhint: 'search', autocomplete: 'off' }), clr = h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Clear search', html: ICON.close, onclick: () => { QUERY = ''; input.value = ''; list(); input.focus(); } });
  const chips = h('div', { class: 'chips no-swipe', role: 'toolbar', 'aria-label': 'Filter by subject' }), mk = (k, l) => h('button', { type: 'button', 'data-key': k, 'aria-pressed': String(FILTER === k), onclick: e => { FILTER = k; $$('button', chips).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === k))); e.currentTarget.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' }); withVT(list); } }, l);
  chips.append(mk('all', 'All'), S.fav.length ? mk('fav', 'Favorites') : '', ...DOMAIN_ORDER.map(d => mk(d, DOMAINS[d])));
  function list() {
    clr.hidden = !QUERY; box.innerHTML = ''; const q = QUERY.trim().toLowerCase(), hit = g => (!q || [g.name, g.skills, g.desc, DOMAINS[g.domain]].join(' ').toLowerCase().includes(q)) && (FILTER === 'all' || (FILTER === 'fav' ? S.fav.includes(g.id) : g.domain === FILTER)), all = GAMES.filter(hit);
    if (!all.length) { box.append(h('div', { class: 'empty' }, h('p', null, q ? `Nothing matches “${QUERY.trim()}”.` : 'No games here yet.'), h('button', { class: 'btn', type: 'button', style: 'margin-top:14px', onclick: () => { QUERY = ''; FILTER = 'all'; input.value = ''; $$('button', chips).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === 'all'))); list(); } }, 'Show all games'))); return; }
    if (FILTER === 'fav' || q) box.append(h('section', { class: 'group' }, h('div', { class: 'group-h' }, h('h2', null, q ? 'Results' : 'Favorites'), h('small', null, `${all.length} game${all.length === 1 ? '' : 's'}`)), h('div', { class: 'grid' }, all.map(tileEl))));
    else DOMAIN_ORDER.forEach(d => { const gs = all.filter(g => g.domain === d); if (gs.length) box.append(h('section', { class: 'group', id: 'sub-' + d }, h('div', { class: 'group-h' }, h('h2', null, DOMAINS[d]), h('small', null, `${gs.length} games`)), h('div', { class: 'grid' }, gs.map(tileEl)))); });
    Depth.reset();
  }
  input.addEventListener('input', () => { QUERY = input.value; list(); });
  v.append(h('header', { class: 'page-h lib-top' }, h('div', null, h('h1', null, 'Games'), h('p', null, `${GAMES.length} games with ${LEVELS} levels each. ${Journey.total() ? `You’ve cleared ${fmt(Journey.total())} of ${fmt(TOTAL_LEVELS)}.` : 'Start anywhere.'}`)), h('div', { class: 'search' }, h('span', { html: ICON.search }), input, clr)), chips, box); list();
}

/* ---------- The game sheet: what it is, how to play, the 50 levels, what the research says ---------- */
function evidenceEl(g) {
  const e = EVIDENCE[g.ev], s = SRC[e.s];
  return h('div', { class: 'ev' }, h('div', { class: 'ev-h' }, h('span', { class: 'meter', 'aria-hidden': 'true' }, [1, 2, 3].map(k => h('i', { class: k <= e.n ? 'on' : '' }))), EV_LABEL[e.n]), h('p', null, h('b', null, e.h + '. '), e.t), h('p', { class: 'src' }, 'Source: ', h('a', { href: s[1], target: '_blank', rel: 'noopener' }, s[0])));
}
function sparkEl(rec) {
  const H = (rec.h || []).map(x => x[0]); if (H.length < 3) return null; const mx = Math.max(...H, 1), pts = H.map((s, i) => [i / (H.length - 1) * 100, 60 - s / mx * 54]);
  return h('div', null, h('h3', null, 'Your last ' + H.length + ' rounds'), h('span', { html: `<svg class="spark" viewBox="0 0 100 64" preserveAspectRatio="none" role="img" aria-label="Scores over your last ${H.length} rounds"><path class="fill" d="M0 64L${pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}L100 64Z"/><path d="M${pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L')}"/></svg>` }));
}
function levelMap(id, go1) {
  const open = Journey.open(id), cur = Journey.next(id), chapNow = Math.floor((cur - 1) / 5);
  return h('div', { class: 'lvmap' }, CHAPTERS.map((c, t) => { const stars = [1, 2, 3, 4, 5].reduce((a, k) => a + Journey.stars(id, t * 5 + k), 0), locked = t * 5 + 1 > open; return h('section', { class: 'lvt' + (locked ? ' locked' : ''), 'data-chap': t === chapNow ? 'now' : null }, h('div', { class: 'lvt-h' }, h('b', null, c), h('small', null, locked ? `Levels ${t * 5 + 1} to ${t * 5 + 5}` : `${stars} of 15 stars`)),
    h('div', { class: 'lvt-r' }, STAGES.map((s, k) => { const n = t * 5 + k + 1, st = Journey.stars(id, n), off = n > open && !st; return h('button', { class: 'lvn' + (n === cur ? ' cur' : '') + (k === 4 ? ' boss' : ''), type: 'button', disabled: off, 'aria-label': `Level ${n}, ${s.name}${off ? ', locked' : st ? `, ${st} of 3 stars` : ''}`, title: `${s.name}: ${stageNote(id, k)}`, onclick: () => go1(n) }, n, h('span', { class: 'pips' }, [1, 2, 3].map(q => h('i', { class: q <= st ? 'on' : '' })))); }))); }));
}
function openGameSheet(id, o = {}) {
  const g = GAME_BY_ID[id], rec = S.games[id] || {}, n = Journey.next(id), info = Journey.info(n), done = Journey.done(id), pic = picEl(id, { cls: 'gs-pic', small: false, eager: true, live: 1 });
  const play = lvl => openGame(id, { lvl, wk: o.wk != null && lvl === n ? o.wk : undefined }), fav = h('button', { class: 'icon-btn', type: 'button', style: 'margin-left:auto;margin-right:-8px', 'aria-pressed': 'false' });
  const paintFav = () => { const on = S.fav.includes(id); fav.innerHTML = on ? ICON.heart : ICON.heartO; fav.style.color = on ? 'var(--brass-2)' : ''; fav.setAttribute('aria-pressed', String(on)); fav.setAttribute('aria-label', on ? 'Remove from favorites' : 'Add to favorites'); }; paintFav();
  fav.addEventListener('click', () => { S.fav = S.fav.includes(id) ? S.fav.filter(x => x !== id) : S.fav.concat([id]); persist(); paintFav(); SFX.pop(); toast(S.fav.includes(id) ? 'Added to favorites' : 'Removed from favorites'); });
  const body = h('div', null, pic,
    h('div', { class: 'gs-h' }, h('div', { style: 'display:flex;align-items:center' }, h('p', { class: 'kick' }, DOMAINS[g.domain], h('span', null, '·'), `${g.m} min`), fav), h('h2', null, g.name), h('p', { class: 'lede' }, g.desc)),
    h('div', { class: 'gs-stats' }, [['Cleared', `${done}/50`], ['Stars', String([...Journey.str(id)].reduce((a, c) => a + +c, 0))], ['Best', rec.plays ? fmtK(rec.best) : '–'], ['Played', fmt(rec.plays || 0)]].map(([k, v]) => h('div', null, h('small', null, k), h('b', null, v)))),
    h('h3', null, 'How to play'), h('ol', { class: 'how' }, g.how.map(t => h('li', null, t))), h('p', { class: 'skills' }, h('b', null, 'Builds: '), g.skills.charAt(0).toLowerCase() + g.skills.slice(1), '.'),
    h('h3', null, 'Levels'), h('p', { class: 'note', style: 'margin:-4px 0 14px' }, `Next up: level ${n}, ${info.stage.name}. ${stageNote(id, info.si)}.`), levelMap(id, play), sparkEl(rec), h('h3', null, 'What the research says'), evidenceEl(g));
  const foot = [h('button', { class: 'btn', type: 'button', onclick: () => openGame(id) }, 'Quick play'), h('button', { class: 'btn primary', type: 'button', onclick: () => play(n) }, done >= LEVELS ? 'Play level 50' : `Play level ${n}`)];
  openModal(body, { label: g.name, cls: 'gs', foot, peek: 0.8 }); Depth.attach(pic, { mode: 'sway', amp: 0.032 });
}
const openIntro = openGameSheet;
function openReview() {
  const due = Deck.due().length, n = S.deck.length, by = Deck.STEPS.map((_, b) => S.deck.filter(c => c.b === b).length), mx = Math.max(1, ...by);
  openModal(h('div', null, h('h2', null, 'Smart review'), h('p', { class: 'lede' }, n ? 'Questions you missed, brought back at longer and longer gaps until they stick.' : 'Nothing here yet. When you miss a question, it goes into this pile and comes back tomorrow.'),
    n ? h('div', null, h('h3', null, `${n} question${n === 1 ? '' : 's'} on the way to memory`), h('div', { class: 'doms' }, Deck.STEPS.map((d, b) => h('div', { class: 'dom' }, h('b', null, d === 1 ? 'Tomorrow' : `${d} days`), h('span', { class: 'bar' }, h('i', { style: `width:${by[b] / mx * 100}%` })), h('span', null, by[b])))), h('p', { class: 'note', style: 'margin-top:12px' }, 'Get one right and it waits longer before it returns. Miss it and it starts again. After the 30-day visit it leaves the pile for good.')) : null,
    h('h3', null, 'Why it works'), h('p', { class: 'note' }, 'Spacing practice out and pulling answers from memory are the two study methods with the strongest support in learning research. ', h('a', { href: SRC.dunlosky[1], target: '_blank', rel: 'noopener' }, SRC.dunlosky[0]), '.')),
  { label: 'Smart review', foot: n ? [h('button', { class: 'btn primary', type: 'button', onclick: () => openGame('review') }, due ? `Review ${Math.min(12, due)} now` : 'Practice ahead of time')] : [h('button', { class: 'btn primary', type: 'button', onclick: closeModal }, 'Got it')] });
}

/* ---------- The last game, one tap away ---------- */
const Resume = {
  paint() {
    const el = $('#resume'); if (!el) return; const L = S.last, g = L && GAME_BY_ID[L.id], on = !!g && !CUR && VIEW !== 'today'; el.classList.toggle('off', !on); el.tabIndex = on ? 0 : -1; el.setAttribute('aria-hidden', String(!on)); if (!g) return;
    el.innerHTML = ''; const n = Journey.next(g.id); el.append(picEl(g.id), h('span', { class: 'r-t' }, h('b', null, g.name), h('small', null, `Continue at level ${n}`)), h('span', { class: 'play-dot', html: ICON.play })); el.setAttribute('aria-label', `Continue ${g.name} at level ${n}`); el.onclick = () => openGame(g.id, { lvl: n });
  }
};

/* ---------- You ---------- */
function radarSVG() {
  const n = DOMAIN_ORDER.length, cx = 200, cy = 158, R = 104, pt = (i, f) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + Math.cos(a) * R * f, cy + Math.sin(a) * R * f]; }, P = f => DOMAIN_ORDER.map((_, i) => pt(i, typeof f === 'function' ? f(i) : f).map(v => v.toFixed(1)).join(',')).join(' ');
  const none = !DOMAIN_ORDER.some(d => S.domains[d]), val = i => 0.06 + 0.94 * (1 - Math.exp(-(S.domains[DOMAIN_ORDER[i]] || 0) / 900));
  return `<svg viewBox="0 0 400 316" role="img" aria-label="Skill profile across ${n} subjects">` + [0.25, 0.5, 0.75, 1].map(f => `<polygon points="${P(f)}" fill="none" stroke="var(--line)"/>`).join('') + (none ? `<text x="${cx}" y="${cy - 4}" text-anchor="middle" style="font-size:14px">Play a few games and</text><text x="${cx}" y="${cy + 15}" text-anchor="middle" style="font-size:14px">your shape appears here</text>` : `<polygon points="${P(val)}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" stroke-linejoin="round"/>`) + DOMAIN_ORDER.map((d, i) => { const [x, y] = pt(i, val(i)), [tx, ty] = pt(i, 1.17); return (none ? '' : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.6" fill="var(--brass-2)"/>`) + `<text x="${tx.toFixed(1)}" y="${(ty + 4).toFixed(1)}" text-anchor="${Math.abs(tx - cx) < 8 ? 'middle' : tx > cx ? 'start' : 'end'}">${esc(DOMAINS[d])}</text>`; }).join('') + '</svg>';
}
function heatEl() {
  const weeks = innerWidth < 640 ? 17 : 26, now = new Date(), dow = (now.getDay() + 6) % 7, cells = [];
  for (let k = weeks * 7 - 1 - (6 - dow); k >= -(6 - dow); k--) { const d = new Date(now); d.setDate(d.getDate() - k); const r = (S.days[dayKey(d)] || [0])[0]; cells.push(h('i', { class: k < 0 ? 'f' : (r >= 6 ? 'l3' : r >= 3 ? 'l2' : r ? 'l1' : '') + (k === 0 ? ' now' : ''), title: k < 0 ? null : `${prettyDate(d)}: ${r} round${r === 1 ? '' : 's'}` })); }
  const tot = Object.values(S.days).reduce((a, x) => a + x[2], 0);
  return h('div', null, h('div', { class: 'heat', role: 'img', 'aria-label': 'Days you played' }, cells), h('div', { class: 'heat-k' }, h('span', null, tot >= 60 ? `${fmt(Math.round(tot / 60))} minutes played` : 'Each square is a day'), h('span', null, 'Less', h('i'), h('i', { class: 'l1' }), h('i', { class: 'l2' }), h('i', { class: 'l3' }), 'More')));
}
function themePicker() {
  const sw = { auto: 'split', light: '--a:#f3f1ec;--b:#ffffff;--c:#1f3354', warm: '--a:#efe6d5;--b:#fdf8ee;--c:#2c3a56', dark: '--a:#0f141c;--b:#232d3b;--c:#e8e0cf' }, box = h('div', { class: 'themes', role: 'radiogroup', 'aria-label': 'Theme' });
  THEMES.forEach(([id, label]) => box.append(h('button', { type: 'button', 'aria-pressed': String((S.theme || 'auto') === id), onclick: e => { $$('button', box).forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); setTheme(id, e.currentTarget); } }, h('i', { class: id === 'auto' ? 'split' : '', style: id === 'auto' ? null : sw[id] }), id === 'auto' ? 'Device' : label))); return box;
}
const toggleEl = (on, label, fn) => h('button', { class: 'toggle', type: 'button', role: 'switch', 'aria-checked': String(!!on), 'aria-label': label, onclick: e => { const b = e.currentTarget, v = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(v)); fn(v, b); } });
function viewYou(v) {
  const L = levelInfo(S.xp), nm = S.name === 'Player' ? 'Your profile' : S.name, acc = S.stats.answered ? pct(S.stats.correct / S.stats.answered) : '–';
  v.append(h('header', { class: 'me', id: 'meCard' }, h('button', { class: 'me-av', type: 'button', 'aria-label': 'Change your name or picture', onclick: editMe }, picEl(S.av || 'globe', { eager: true }), h('span', { html: ringSVG(L.frac, 49, 104) })),
    h('div', null, h('h1', null, nm), h('p', null, `Level ${L.lvl} · ${rankName(L.lvl)}`), h('p', { class: 'note' }, `${fmt(L.need - L.into)} XP to level ${L.lvl + 1}`), h('div', { class: 'row' }, h('button', { class: 'link', type: 'button', onclick: editMe }, 'Edit'), h('button', { class: 'link', type: 'button', id: 'whoBtn', onclick: openWho }, Players.many ? 'Switch player' : 'Add a player')))));
  v.append(h('section', { class: 'stats4', 'aria-label': 'Totals' }, [['Levels cleared', fmt(Journey.total())], ['Rounds played', fmt(S.stats.rounds)], ['Answers right', acc], ['Longest streak', `${S.bestStreak} day${S.bestStreak === 1 ? '' : 's'}`]].map(([k, b]) => h('div', null, h('small', null, k), h('b', null, b)))));
  v.append(h('div', { class: 'two' }, h('section', { class: 'sec' }, secHead('Skill profile'), h('div', { class: 'radar', html: radarSVG() })), h('section', { class: 'sec' }, secHead('By subject'), h('div', { class: 'doms' }, DOMAIN_ORDER.map(d => { const gs = GAMES.filter(g => g.domain === d), k = gs.reduce((a, g) => a + Journey.done(g.id), 0); return h('button', { class: 'dom', type: 'button', onclick: () => { FILTER = d; QUERY = ''; App.navTo('games'); }, 'aria-label': `${DOMAINS[d]}: ${k} of ${gs.length * LEVELS} levels` }, h('b', null, DOMAINS[d]), h('span', { class: 'bar' }, h('i', { style: `width:${Math.max(k ? 2 : 0, k / (gs.length * LEVELS) * 100)}%` })), h('span', null, `${k}/${gs.length * LEVELS}`)); })))));
  v.append(h('section', { class: 'sec' }, secHead('Days you played'), heatEl()));
  v.append(h('section', { class: 'sec', id: 'badges' }, secHead('Badges', `${Object.keys(S.badges).filter(b => BADGES.some(x => x[0] === b)).length} of ${BADGES.length}`), h('div', { class: 'medals' }, BADGES.slice().sort((a, b) => !!S.badges[b[0]] - !!S.badges[a[0]]).map(b => medalEl(b, !!S.badges[b[0]])))));
  const row = (t, p, ctl) => h('div', { class: 'setting' }, h('div', null, h('b', null, t), p ? h('p', null, p) : null), ctl), btn = (l, fn, c) => h('button', { class: 'btn small ' + (c || ''), type: 'button', onclick: fn }, l);
  const goalSeg = h('div', { class: 'seg', style: 'min-width:150px' }, [2, 3, 5].map(k => h('button', { type: 'button', 'aria-pressed': String(S.goalN === k), onclick: e => { S.goalN = k; persist(); $$('button', goalSeg).forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } }, k)));
  v.append(h('section', { class: 'sec', id: 'settings' }, secHead('Settings'), h('div', { class: 'card set' },
    h('div', { class: 'setting col' }, h('b', null, 'Theme'), themePicker()), row('Rounds a day', 'Your daily goal.', goalSeg), row('Relaxed timing', 'Doubles every clock. Stars and levels count the same.', toggleEl(S.relaxed, 'Relaxed timing', x => { S.relaxed = x; persist(); })), row('Sound', null, toggleEl(S.sound, 'Sound', x => { S.sound = x; persist(); if (x) SFX.click(); })),
    matchMedia('(pointer: coarse)').matches ? row('Tilt the pictures', 'Pictures shift as you tilt your phone.', toggleEl(S.tilt, 'Tilt the pictures', async (x, b) => { if (x) { const ok = await Depth.tiltOn(true); if (!ok) { b.setAttribute('aria-checked', 'false'); toast('This phone didn’t allow motion access'); return; } } else Depth.tiltOff(); S.tilt = x; persist(); })) : null,
    'vibrate' in navigator && matchMedia('(pointer: coarse)').matches ? row('Vibration', null, toggleEl(S.haptics !== false, 'Vibration', x => { S.haptics = x; persist(); if (x) buzz(20); })) : null,
    App.settingRow(), row('The science', 'What’s proven, what isn’t, and how the app uses it.', btn('Read', () => openScience())), row('Guided tour', 'A one-minute look around.', btn('Start', () => Tour.start())),
    row('Your progress', Players.cur !== 'p1' ? 'Saved on this device only.' : Cloud.on ? 'Saved privately to your account and in this browser.' : App.standalone() ? 'Saved on this device. Works offline.' : 'Saved in this browser on this device.', btn('Reset', confirmReset)))));
}
function confirmReset() {
  openModal(h('div', null, h('h2', null, 'Reset all progress?'), h('p', { class: 'lede' }, `This clears ${firstName() ? firstName() + '’s' : 'your'} levels, XP, streak, badges and review pile. It can’t be undone.`),
    h('div', { class: 'sheet-actions' }, h('button', { class: 'btn', type: 'button', onclick: closeModal, 'data-autofocus': true }, 'Keep it'), h('button', { class: 'btn primary', type: 'button', onclick: () => { const k = { name: S.name, av: S.av, sound: S.sound, theme: S.theme, tour: S.tour, haptics: S.haptics, relaxed: S.relaxed, goalN: S.goalN }; S = Object.assign(freshState(), k); persist(); closeModal(); render(); toast('Progress reset'); } }, 'Reset'))), { label: 'Reset progress' });
}

/* ---------- Players: a phone passed round the family keeps everyone's progress apart ---------- */
const AVATARS = ['globe', 'robot', 'money', 'launch', 'orbs', 'sprint', 'echo', 'tower', 'laser', 'lexicon', 'trust', 'estimate'];
function editMe(first) {
  let av = S.av || 'globe'; const input = h('input', { class: 'field', type: 'text', maxlength: '18', value: S.name === 'Player' ? '' : S.name, placeholder: 'Your name', 'aria-label': 'Your name', autocomplete: 'off', 'data-autofocus': wide() ? true : null });
  const grid = h('div', { class: 'avs' }, AVATARS.map(id => h('button', { type: 'button', 'aria-pressed': String(id === av), 'aria-label': GAME_BY_ID[id].name + ' picture', onclick: e => { av = id; $$('button', grid).forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); } }, picEl(id))));
  const save = () => { S.name = input.value.trim().slice(0, 18) || 'Player'; S.av = av; persist(); closeModal(); render(true); if (first === true) toast(`Welcome, ${firstName() || 'player'}`); }; input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); save(); } });
  openModal(h('div', null, h('h2', null, first === true ? 'New player' : 'Your profile'), h('h3', null, 'Name'), input, h('h3', null, 'Picture'), grid), { label: 'Edit profile', foot: [h('button', { class: 'btn primary', type: 'button', onclick: save }, 'Save')] });
}
function switchPlayer(id) { if (id === Players.cur) { closeModal(); return; } writeLocal(); Players.data.cur = id; Players.save(); const th = S.theme; S = normalize(readJSON(Players.key())); if (!S.theme) S.theme = th; closeModal(); stampTheme(S.theme); render(); toast(firstName() ? `Hi, ${firstName()}` : 'Player switched'); }
function openWho() {
  const list = h('div', { class: 'who' }, Players.data.list.map(p => { const s = Players.peek(p.id), L = levelInfo(s.xp), on = p.id === Players.cur; return h('div', { style: 'display:flex;gap:8px;align-items:center' }, h('button', { class: 'card rowcard', type: 'button', onclick: () => switchPlayer(p.id) }, picEl(s.av || 'globe'), h('span', { class: 'rc-t' }, h('b', null, s.name), h('em', null, `Level ${L.lvl} · ${fmt(Object.keys(s.levels).reduce((a, k) => a + [...s.levels[k]].filter(c => c > '0').length, 0))} levels cleared`)), on ? h('span', { class: 'tick', style: 'width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--brass-2);color:#fff', html: ICON.check }) : null),
    !on && p.id !== 'p1' ? h('button', { class: 'icon-btn', type: 'button', 'aria-label': `Remove ${s.name}`, html: ICON.close, onclick: () => { if (Players.data.list.length < 2) return; Players.data.list = Players.data.list.filter(x => x.id !== p.id); Players.save(); try { localStorage.removeItem(Players.key(p.id)); } catch (e) { /* ignore */ } openWho(); } }) : null); }));
  openModal(h('div', null, h('h2', null, 'Who’s playing?'), h('p', { class: 'lede' }, 'Everyone gets their own levels, streak and review pile. Players are saved on this device.'), list), { label: 'Who’s playing?', foot: [h('button', { class: 'btn', type: 'button', onclick: () => { if (Players.data.list.length >= 8) { toast('Eight players is the limit'); return; } writeLocal(); const id = 'p' + Date.now().toString(36), th = S.theme; Players.data.list.push({ id }); Players.data.cur = id; Players.save(); S = freshState(); S.theme = th; S.tour = 1; S.av = AVATARS[Players.data.list.length % AVATARS.length]; writeLocal(); closeModal(); render(); editMe(true); } }, 'Add a player')] });
}

/* ---------- Sharing: a picture card made on the spot ---------- */
const APP_URL = 'https://bsilva87921.github.io/polymath-arcade/';
async function shareCard(o) {
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), dark = isDark(), ink = dark ? '#eceae4' : '#1a2230', sub = dark ? '#b3bac5' : '#4d5564', img = new Image(); img.src = picSrc(o.pic, false);
  try { await img.decode(); } catch (e) { /* draw without it */ }
  c.fillStyle = dark ? '#141c29' : '#d9d1c4'; c.fillRect(0, 0, W, H);
  if (img.naturalWidth) { const k = Math.max(W / img.naturalWidth, 1010 / img.naturalHeight), w = img.naturalWidth * k, hh = img.naturalHeight * k; c.drawImage(img, (W - w) / 2, 0, w, hh); const g = c.createLinearGradient(0, 700, 0, 1012), rgb = dark ? '20,28,41' : '217,209,196'; g.addColorStop(0, `rgba(${rgb},0)`); g.addColorStop(1, `rgb(${rgb})`); c.fillStyle = g; c.fillRect(0, 700, W, H - 700); }
  const R = (x, y, w, hh, r) => { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, hh, r) : c.rect(x, y, w, hh); };
  c.save(); R(48, 830, W - 96, 472, 54); c.clip(); if (img.naturalWidth) { let q = cv, from = [0, 380, W, 700]; for (const [w, hh] of [[176, 112], [44, 28], [88, 56], [176, 112], [352, 224]]) { const n = document.createElement('canvas'); n.width = w; n.height = hh; n.getContext('2d').drawImage(q, ...from, 0, 0, w, hh); q = n; from = [0, 0, w, hh]; } c.imageSmoothingQuality = 'high'; c.drawImage(q, ...from, -40, 800, W + 80, 560); }   /* frosted by shrinking and stretching: Safari's canvas has no blur */ c.fillStyle = dark ? 'rgba(20,27,38,.8)' : 'rgba(252,251,248,.84)'; c.fillRect(0, 800, W, 560); c.restore(); R(48, 830, W - 96, 472, 54); c.strokeStyle = dark ? 'rgba(255,255,255,.14)' : 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.stroke();
  const F = (w, s) => `${w} ${s}px "PA Text",system-ui,sans-serif`; c.textBaseline = 'alphabetic'; c.fillStyle = sub; c.font = F(600, 36); c.fillText(o.kick, 104, 912); c.fillStyle = ink; c.font = F(600, 66); c.fillText(o.title, 104, 990, W - 208); c.font = F(600, 128); c.fillText(o.big, 100, 1132, W - 208);
  if (o.marks) [...o.marks].forEach((m, i) => { c.fillStyle = m === '1' ? '#c4964a' : dark ? '#4a5566' : '#c3beb3'; R(104 + i * 60, 1168, 46, 16, 8); c.fill(); }); else if (o.stars != null) for (let i = 0; i < 3; i++) { c.save(); c.translate(104 + i * 72, 1150); c.scale(2.5, 2.5); c.fillStyle = i < o.stars ? '#c4964a' : dark ? '#4a5566' : '#c9c4b9'; c.fill(new Path2D('M12 3l2.7 5.6 6.1.8-4.5 4.2 1.2 6.1L12 16.8l-5.5 2.9 1.2-6.1L3.2 9.4l6.1-.8z')); c.restore(); }
  c.fillStyle = sub; c.font = F(500, 32); c.fillText('Polymath Arcade · Probable', 104, 1256); const t = 'by Bruno Silva'; c.fillText(t, W - 104 - c.measureText(t).width, 1256);
  return new Promise(r => cv.toBlob(b => r(b), 'image/png'));
}
async function doShare(o, text) {
  let file = null; try { const b = await shareCard(o); if (b) file = new File([b], 'polymath-arcade.png', { type: 'image/png' }); } catch (e) { file = null; }
  try { if (file && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: `${text} ${APP_URL}` }); return; } if (navigator.share) { await navigator.share({ title: 'Polymath Arcade', text, url: APP_URL }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(`${text} ${APP_URL}`); toast('Copied, ready to paste'); } catch (e) { if (file) { const a = h('a', { href: URL.createObjectURL(file), download: 'polymath-arcade.png' }); a.click(); } else toast('Sharing isn’t available here'); }
}
function shareDaily() { const sc = S.daily[dayKey()]; if (sc == null) return doShare({ pic: 'hero_p', kick: prettyDate(), title: 'Today’s challenge', big: '10 questions' }, 'Ten subjects, ten questions. Try today’s Polymath challenge.'); const m = S.dailyMarks[dayKey()] || '', k = [...m].filter(x => x === '1').length; return doShare({ pic: 'hero_p', kick: 'Daily Challenge, ' + prettyDate(), title: `${k} of 10 right`, big: fmt(sc), marks: m }, `I scored ${fmt(sc)} on today’s Polymath challenge, ${k} of 10 right.`); }
function shareResult(ctx, res, info) { if (ctx.daily) return shareDaily(); const g = ctx.g, sc = res.scoreText || fmt(Math.round(res.score || 0)); return doShare({ pic: g.id === 'review' ? 'hero_p' : g.id, kick: g.name, title: ctx.L ? (info.pass ? `Level ${ctx.L.n} cleared` : `Level ${ctx.L.n}`) : 'Quick play', big: sc, stars: info.stars }, `${g.name}: ${sc}${ctx.L && info.pass ? `, level ${ctx.L.n} cleared` : ''}. Can you beat it?`); }
