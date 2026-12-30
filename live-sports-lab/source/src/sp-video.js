/* Probable Sports Lab · Highlights: every sport's newest clips from the leagues, the tours and the broadcasters, playing right here in
   YouTube's own player (kit-video.js). The list is written every half hour by pipeline/videos.py, which asks YouTube about each clip and keeps
   only those that may play here. Leagues that keep their clips on YouTube get a link to their channel. A game's own page shows its clips too. */
(() => {
  const APP = window.APP, S = APP.S, esc = K.esc, ST = APP.HL = { m: '', lg: '', k: '', n: 24, q: '' };
  const KIND = [['', 'Everything'], ['h', 'Games in short'], ['b', 'Best plays'], ['f', 'Whole games'], ['t', 'Stories and analysis']], LGN = { nfl: 'NFL', ncaaf: 'College football', nba: 'NBA', wnba: 'WNBA', cbb: 'College basketball', mlb: 'MLB', nhl: 'NHL', epl: 'Premier League', laliga: 'LaLiga', seriea: 'Serie A', bund: 'Bundesliga', ligue1: 'Ligue 1', mls: 'MLS', ucl: 'Champions League', nwsl: 'NWSL', cup: 'Cups', intl: 'National teams', atp: 'Men\'s tour', wta: 'Women\'s tour', slam: 'Grand Slams', pga: 'PGA Tour', major: 'Majors', ufc: 'UFC', pfl: 'PFL' };
  const name = k => SUITE.get(k).name, list = m => { const N = VID.N; if (!N) return []; if (m) return (N.m[m] || { v: [] }).v.slice().sort((a, b) => a.d < b.d ? 1 : -1); return Object.keys(N.m).flatMap(k => N.m[k].v).sort((a, b) => a.d < b.d ? 1 : -1); };
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  /* clips about the teams the reader follows come first */
  const mine = () => { const F_ = FAV.list('team:').map(f => norm(f.label)).filter(Boolean); return x => F_.some(f => { const t = ' ' + norm(x.t) + ' ', w = f.split(' '); return t.includes(' ' + f + ' ') || t.includes(' ' + w[w.length - 1] + ' '); }); };
  const chip = (on, a, l, n) => `<button type="button" class="chip" ${a} aria-pressed="${on}">${l}${n ? `<span class="n0">${n}</span>` : ''}</button>`;
  const shelf = (L, n = 18) => VID.shelf(L.slice(0, n));
  const note = m => { const Y = VID.N.yt || {}, L = m ? Y[m] || [] : Object.values(Y).flat(); return L.length ? `<div class="hl-note"><p>${esc(K.list(L.map(x => (/^(NFL|NBA)$/.test(x[0]) ? 'the ' : '') + x[0])).replace(/^t/, 'T'))} ${L.length === 1 ? 'lets its own clips play' : 'let their own clips play'} only on YouTube, so the clips here come from the broadcasters.</p><div class="chips">${L.map(x => `<a class="chip" href="https://www.youtube.com/channel/${esc(x[1])}" target="_blank" rel="noopener">${esc(x[0])} on YouTube</a>`).join('')}</div></div>` : ''; };

  const pick5 = L => { const a = L.filter(x => !x.ext), g = a.filter(x => x.hk === 'h' || x.hk === 'b'); return (g.length > 4 ? g : a).slice(0, 5); };
  function lead(L) {   // one clip in large, with the next ones beside it
    const a = pick5(L); if (a.length < 3) return ''; const [x, ...r] = a;
    return `<section class="hl-lead" data-vl>${VID.card(x).replace('class="vd-c"', 'class="vd-c hl-big"')}<div class="hl-side">${r.map(VID.row).join('')}</div></section>`;
  }
  function everything() {
    const f = mine(), all = list(''), fv = all.filter(f), top = (VID.N.home.v || []).slice(), first = fv.filter(x => !x.ext).slice(0, 2).concat(top.filter(x => !fv.slice(0, 2).includes(x)));
    return `${lead(first)}${fv.length > 2 ? `<div class="sec-h"><h2>Your teams</h2><span class="aside">Clips about the teams you follow</span></div>${shelf(fv)}` : ''}${REELS.strip('home')}${SUITE.MODS.map(m => { const L = list(m.k), g = L.filter(x => x.hk === 'h' || x.hk === 'b'); return L.length ? `<div class="sec-h hl-h"><h2><button type="button" class="hl-go" data-hlm="${m.k}">${SUITE.icon(m.k)}${esc(m.name)}${SUITE.ui('right')}</button></h2><span class="aside">${L.length} clips, newest ${esc(NEWS.ago(L[0].d))}</span></div>${shelf(g.length > 5 ? g : L)}` : ''; }).join('')}`;
  }
  function one() {
    const m = SUITE.get(ST.m), L0 = list(ST.m), lgs = [...new Set(L0.map(x => x.lg).filter(Boolean))].filter(l => LGN[l]).map(l => [l, L0.filter(x => x.lg === l).length]).sort((a, b) => b[1] - a[1]), L1 = ST.lg ? L0.filter(x => x.lg === ST.lg) : L0, ks = KIND.filter(k => !k[0] || L1.some(x => x.hk === k[0])); if (!ks.some(k => k[0] === ST.k)) ST.k = '';
    const L = ST.k ? L1.filter(x => x.hk === ST.k) : L1, n = ST.n, top = !ST.k && pick5(L).length > 2 ? pick5(L) : [], rest = L.filter(x => !top.includes(x)), les = LEARN.V ? LEARN.V.l.filter(x => x.m.includes(ST.m)) : [];
    return `${lgs.length > 1 ? `<div class="presets" role="group" aria-label="League">${chip(!ST.lg, 'data-hll=""', 'All')}${lgs.map(([l, c]) => chip(ST.lg === l, `data-hll="${l}"`, esc(LGN[l]), c)).join('')}</div>` : ''}${ks.length > 2 ? `<div class="seg sm" role="group" aria-label="Kind of clip">${ks.map(([k, l]) => `<button type="button" data-hlk="${k}" aria-pressed="${ST.k === k}">${l}</button>`).join('')}</div>` : ''}
      ${L.length ? `<p class="lvn">${L.length} ${L.length === 1 ? 'clip' : 'clips'}, newest first</p>${top.length ? lead(L) : ''}<div class="lvs" data-vl>${rest.slice(0, n).map(VID.card).join('')}</div>${rest.length > n ? `<div class="pill-row"><button type="button" class="btn" data-hln>Show more (${rest.length - n})</button></div>` : ''}${note(ST.m)}` : `<div class="card empty">No clips here right now. ${esc(m.name)} may be between seasons. Try another league or kind.</div>`}
      ${REELS.strip(ST.m)}${les.length ? `<div class="sec-h"><h2>Learn the game</h2><span class="aside">How ${esc(m.name.toLowerCase() === 'ufc' ? 'a UFC fight' : m.name.toLowerCase())} works, from zero</span></div>${shelf(les)}` : ''}`;
  }
  let el = null, asked = 0;
  function draw() {
    if (!el) return; const ready = !!VID.N;
    el.innerHTML = `<div class="sec-h"><h2>Highlights</h2></div><div class="hl-bar"><div class="presets" role="group" aria-label="Sport">${chip(!ST.m, 'data-hlm=""', 'All sports')}${SUITE.MODS.map(m => chip(ST.m === m.k, `data-hlm="${m.k}"`, SUITE.icon(m.k) + esc(m.name))).join('')}</div><button type="button" class="btn pri" data-reels="${ST.m}">${SUITE.ui('reel')}Open Reels</button></div>${!ready ? asked === 2 ? '<div class="card empty">The clips did not load. Check your connection, then <button type="button" class="lk" data-hlagain>try again</button>.</div>' : '<div class="hl-wait" role="status" aria-label="Loading the clips"><i></i><i></i><i></i><i></i></div>' : ST.m ? one() : everything() + note('')}`;
    el.querySelectorAll('.presets').forEach(r => { const b = r.querySelector('[aria-pressed="true"]'); if (b && r.scrollWidth > r.clientWidth) r.scrollLeft = Math.max(0, b.offsetLeft - r.offsetLeft - 60); }); if (ready) { VID.arrows(el); REELS.fill(el); }
  }
  function load() { asked = 1; Promise.allSettled([VID.load(), LEARN.lessons ? LEARN.lessons() : null]).then(r => { asked = r[0].status === 'fulfilled' ? 3 : 2; draw(); }); }
  APP.renderHighlights = box => { el = box; const g = S.league && S.league !== 'all' && SUITE.MODS.find(m => (m.lgs || []).includes(S.league) || m.ex === S.league); if (!box.dataset.on) { box.dataset.on = '1'; if (g && !ST.m) { ST.m = g.k; } draw(); if (!VID.N) load(); } else if (!box.firstChild) draw(); };
  APP.highlights = (m, lg) => { ST.m = m || ''; ST.lg = lg || ''; ST.k = ''; ST.n = 24; if (el) draw(); APP.shell.go('highlights'); };
  document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return; const m = t.closest('[data-hlm]'), l = t.closest('[data-hll]'), k = t.closest('[data-hlk]');
    if (m) { ST.m = m.dataset.hlm; ST.lg = ''; ST.k = ''; ST.n = 24; draw(); if (m.classList.contains('hl-go')) SUITE.toTop(); } else if (l) { ST.lg = l.dataset.hll; ST.n = 24; draw(); } else if (k) { ST.k = k.dataset.hlk; ST.n = 24; draw(); } else if (t.closest('[data-hln]')) { ST.n += 24; draw(); } else if (t.closest('[data-hlagain]')) { draw(); load(); } else return; if (window.HAPTIC) HAPTIC.tick();
  });

  /* a game's own clips: both teams in the title, and not from before the day of the game */
  const last = t => { const w = norm(t.name).split(' '); return [norm(t.name), w[w.length - 1], norm(APP.shortName ? APP.shortName(t) : '')].filter(x => x && x.length > 2); };
  function clips(g) { if (!VID.N) return []; const a = last(g.home), b = last(g.away), day = +new Date(g.start) - 36e5, has = (t, w) => w.some(x => t.includes(' ' + x + ' ')); return list(APP.sportOf(g.lg)).filter(x => +new Date(x.d) >= day - (g.state === 'pre' ? 6 * 864e5 : 0)).filter(x => { const t = ' ' + norm(x.t) + ' '; return has(t, a) && has(t, b); }); }
  (APP.onDrawer = APP.onDrawer || []).push((g, box) => VID.load().then(() => {
    const L = clips(g), host = box.querySelector('.dr-body'); if (!L.length || !host || host.querySelector('.dr-clips')) return; const s = document.createElement('div'); s.className = 'panel panel-pad dr-clips'; s.innerHTML = `<span class="eyebrow">Watch this game</span>${shelf(L, 10)}`;
    const after = host.querySelector('#dr-probs'); if (after) after.after(s); else host.append(s); VID.arrows(s);
  }).catch(() => 0));
})();
