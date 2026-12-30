/* Probable Atlas · video. News clips, lessons and explainers play inside the page in YouTube's own player, which is never covered or cut:
   a viewer with the queue beside it, and a small player that keeps going while you read. The clips come from data/videos.json (written
   every half hour by pipeline/videos.py), the lessons from kit/lessons.json. Installed apps reach YouTube through one small page of this
   site (player/), because YouTube wants to know which site is asking. Copies inside Claude cannot hold other sites' players, so there a
   video opens and plays on the live site (?watch=), as does a clip that somebody shares. Reels, the full-screen swipe feed, has its own file that loads when it is first opened. */
const VID = (() => {
  const esc = K.esc, HOST = !!window.ATLAS_HOSTED, NAT = !!window.PROBABLE_NATIVE, DATA = () => window.ATLAS_DATA_BASE || (window.ATLAS_ROOT != null ? window.ATLAS_ROOT : '../') + 'data/', LIVE = 'https://bsilva87921.github.io/probable-atlas/';
  let N = null, np = null; const R = new Map(), url = x => `https://www.youtube.com/${x.s ? 'shorts/' : 'watch?v='}${x.id}`, link = x => `${SUITE.CF.live || LIVE + 'app/'}?watch=${x.id}`;
  /* clips that YouTube would not play on this device: they are passed over, and not offered again for two weeks */
  const BK = (SUITE.CF.ns || 'atlas') + '-noplay', NO = (() => { try { const j = JSON.parse(localStorage.getItem(BK)) || {}, t = Date.now() - 12096e5; for (const k in j) if (!(j[k] > t)) delete j[k]; return j; } catch (e) { return {}; } })(), off = id => !!NO[id];
  const ban = id => { NO[id] = Date.now(); try { localStorage.setItem(BK, JSON.stringify(Object.fromEntries(Object.entries(NO).sort((a, b) => b[1] - a[1]).slice(0, 300)))); } catch (e) { /* storage blocked */ } };
  /* what the clips are called on this site */
  const CW = Object.assign({ news: 'News clips', one: 'News clip', learn: 'From the source', les: 'Lessons', from: n => `From ${n} newsrooms, newest first.`, lesFrom: 'Short courses from Khan Academy, CrashCourse, TED-Ed, central banks and scientists.' }, SUITE.CF.clips);
  const time = s => { const m = Math.max(1, Math.round(s / 60)); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; }, ago = d => window.NEWS ? NEWS.ago(d) : '';
  const keep = x => { const o = R.get(x.id); if (o) return Object.assign(o, x, { terms: x.terms || o.terms }); R.set(x.id, x); return x; };
  function load() {
    return np || (np = fetch(DATA() + 'videos.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject(new Error(r.status))).then(j => {
      const mk = (r, m, s) => keep({ id: r[0], t: r[1], ch: (j.ch[r[2]] || [r[2]])[0], c: r[2], d: r[3], k: (j.ch[r[2]] || [])[1] || 'news', s: s ? 1 : 0, m: r[4] ? [r[4]] : [m], lg: r[5] || '', hk: r[6] || '', ext: r[7] || 0 }), here = L => L.filter(x => !x.ext && !off(x.id)), M = {};
      for (const m in j.m) M[m] = { v: here(j.m[m].v.map(r => mk(r, m, 0))), s: here(j.m[m].s.map(r => mk(r, m, 1))) }; return (N = { at: j.at, m: M, home: { v: here(j.home.v.map(r => mk(r, 'home', 0))), s: here(j.home.s.map(r => mk(r, 'home', 1))) }, yt: j.yt || {}, bad: j.bad || [] });
    }).catch(e => { np = null; throw e; }));
  }
  const meta = x => esc(x.ch) + (x.dur ? `, ${time(x.dur)}` : x.d && x.k !== 'lesson' ? `, ${ago(x.d)}` : ''), done = x => window.LEARN && LEARN.seen(x.id);
  /* the still: 16 by 9 from YouTube, or the module's own picture where nothing remote may load */
  function still(x, big) { const m = SUITE.get((x.m || ['home'])[0]).k; if (HOST) return SUITE.pic(m === 'hub' || SUITE.MODS.some(q => q.k === m) ? m : 'home', { sizes: '300px' }); return `<img class="vd-i" src="https://i.ytimg.com/vi/${x.id}/${big ? 'hq720' : 'mqdefault'}.jpg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="this.naturalWidth<=120&&this.src.includes('hq720')?this.src='https://i.ytimg.com/vi/${x.id}/mqdefault.jpg':this.classList.add('in')" onerror="this.remove()">`; }
  const tagO = (x, cls) => HOST || x.ext ? `<a class="${cls}" href="${esc(x.ext ? url(x) : link(x))}" target="_blank" rel="noopener"` : `<button type="button" class="${cls}" data-vd="${esc(x.id)}"`, tagC = x => HOST || x.ext ? '</a>' : '</button>';
  const thumb = x => `<span class="vd-t" style="${SUITE.vars((x.m || ['home'])[0])}">${still(x)}${SUITE.ui('play')}${done(x) ? `<em>${SUITE.ui('check')}Watched</em>` : x.ext ? `<em>${SUITE.ui('open')}On YouTube</em>` : ''}</span>`;
  const row = x => { keep(x); return `${tagO(x, 'vd-r')} aria-label="${esc(`Watch “${x.t}” from “${x.ch}”`)}">${thumb(x)}<span class="vd-x"><b>${esc(x.t)}</b><small>${meta(x)}</small></span>${tagC(x)}`; };
  const card = x => { keep(x); return `${tagO(x, 'vd-c')} aria-label="${esc(`Watch “${x.t}” from “${x.ch}”`)}">${thumb(x)}<b>${esc(x.t)}</b><small>${meta(x)}</small>${tagC(x)}`; };
  /* a row of cards that scrolls sideways, with arrows where there is a mouse */
  function shelf(L, o = {}) { L = L.filter(x => !off(x.id)); if (!L.length) return ''; return `<div class="vs-w${o.cls ? ' ' + o.cls : ''}"><div class="vs-s" data-vl>${L.map(card).join('')}</div><button type="button" class="vs-a l" data-vsa="-1" aria-label="Back" hidden>${SUITE.ui('left')}</button><button type="button" class="vs-a r" data-vsa="1" aria-label="More videos">${SUITE.ui('right')}</button></div>`; }

  /* ================= sections that fill themselves: data-vs="module", data-vk="now | news | home" ================= */
  const ST = {}; const both = (m) => { const a = N && N.m[m]; if (!a) return { news: [], learn: [] }; return { news: a.v.filter(x => x.k === 'news'), learn: a.v.filter(x => x.k === 'learn') }; };
  const section = (m, k = 'now') => `<section class="vs" data-vs="${m}" data-vk="${k}" data-nogl></section>`;
  function fillOne(el) {
    const m = el.dataset.vs, k = el.dataset.vk; Promise.allSettled([load(), window.LEARN ? LEARN.lessons() : null]).then(() => {
      if (!el.isConnected) return; const home = m === 'home', b = home ? { news: N ? N.home.v.filter(x => x.k === 'news') : [], learn: [] } : both(m), les = window.LEARN && LEARN.V ? LEARN.V.l.filter(x => home ? x.core && !x.m.includes('hub') : x.core && x.m.includes(m)) : [], day = Math.floor(Date.now() / 864e5);
      const kinds = [['news', CW.news, b.news], ['learn', CW.learn, b.learn], ['les', CW.les, home ? les.map((x, i) => [((i * 37 + day * 11) % les.length), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]) : les]].filter(q => q[2].length > (q[0] === 'les' ? 0 : 1)); if (!kinds.length) { el.remove(); return; }
      const cur = ST[m + k] && kinds.some(q => q[0] === ST[m + k]) ? ST[m + k] : kinds[0][0], L = kinds.find(q => q[0] === cur)[2], n = k === 'news' ? 60 : 18, about = { news: CW.from(new Set(b.news.map(x => x.ch)).size), learn: 'From public bodies, central banks and teachers.', les: CW.lesFrom }[cur];
      el.innerHTML = `<div class="sec-h vs-h"><div><h2>Watch</h2><p>${esc(about)}</p></div><div class="vs-c">${kinds.length > 1 ? `<div class="seg sm" role="group" aria-label="Kind of video">${kinds.map(q => `<button type="button" data-vkind="${q[0]}" aria-pressed="${q[0] === cur}">${q[1]}</button>`).join('')}</div>` : ''}${window.REELS ? `<button type="button" class="btn vs-r" data-reels="${home ? '' : m}">${SUITE.ui('reel')}Reels</button>` : ''}</div></div>${shelf(L.slice(0, n))}`; arrows(el);
    });
  }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(E => E.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); fillOne(e.target); } }), { rootMargin: '700px' }) : null;
  function fill(root = document) { root.querySelectorAll('[data-vs]:not([data-on])').forEach(el => { el.dataset.on = 1; io ? io.observe(el) : fillOne(el); }); }
  const arrows = el => el.querySelectorAll('.vs-s,.rs-row').forEach(s => { const w = s.parentNode, f = () => { const l = w.querySelector('.vs-a.l'), r = w.querySelector('.vs-a.r'); if (!l) return; l.hidden = s.scrollLeft < 8; r.hidden = s.scrollLeft > s.scrollWidth - s.clientWidth - 8; }; s.addEventListener('scroll', f, { passive: true }); f(); requestAnimationFrame(f); });

  /* ================= the player: messages to and from YouTube's own frame =================
     This is YouTube's IFrame Player API, spoken directly. When a clip will not play it says why: 2 the address is wrong, 100 the clip is gone or
     private, 101 and 150 its maker or a country's rules keep it off other sites, 5 and 153 the player could not start. Every clip gets two
     tries: YouTube's privacy address first, then its main one, which helps where the first is refused or YouTube wants to see a sign-in.
     A clip that fails both is passed over for the next one about the same thing. */
  const HARD = new Set([2, 100]);
  const src = (id, o = {}) => { const q = `autoplay=${o.auto === 0 ? 0 : 1}&playsinline=1&rel=0&enablejsapi=1${o.mute ? '&mute=1' : ''}${o.loop ? '&loop=1&playlist=' + id : ''}${o.start ? '&start=' + Math.floor(o.start) : ''}${window.LANG && LANG.on ? `&hl=${LANG.cur}&cc_lang_pref=${LANG.cur}&cc_load_policy=1` : ''}`; return NAT ? `${LIVE}player/?v=${id}&${q}${o.std ? '&std=1' : ''}` : `https://www.youtube${o.std ? '' : '-nocookie'}.com/embed/${id}?${q}&origin=${encodeURIComponent(location.origin)}`; };
  const EARS = new Map(); if (typeof addEventListener === 'function') addEventListener('message', e => { const f = EARS.get(e.source); if (!f) return; let j = e.data; if (typeof j === 'string') try { j = JSON.parse(j); } catch (x) { return; } if (!j || !j.event) return; f.on = true; if (j.event === 'onStateChange') f.cb('state', j.info); else if (j.event === 'onError') f.cb('error', j.info); else if (j.event === 'infoDelivery' && j.info) { if (j.info.playerState != null) f.cb('state', j.info.playerState); if (j.info.currentTime != null) f.cb('time', j.info.currentTime, j.info.duration); if (j.info.muted != null) f.cb('muted', j.info.muted); } else if (j.event === 'onReady' || j.event === 'initialDelivery') f.cb('ready', j.info); });
  function frame(id, o = {}) {   // {el, cmd, off}
    const el = document.createElement('iframe'); el.className = 'yt'; el.src = src(id, o); el.title = o.title || 'Video player'; el.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen; accelerometer; gyroscope'; el.allowFullscreen = true; el.referrerPolicy = 'strict-origin-when-cross-origin'; let t = 0, n = 0, w = null; const me = { on: false, cb: o.cb || (() => { }) };
    const post = q => { try { el.contentWindow.postMessage(JSON.stringify(Object.assign({ id: 1, channel: 'widget' }, q)), '*'); } catch (e) { /* gone */ } }, cmd = (func, args = []) => post({ event: 'command', func, args });
    el.addEventListener('load', () => { w = el.contentWindow; EARS.set(w, me); clearInterval(t); n = 0; t = setInterval(() => { post({ event: 'listening' }); if (me.on || ++n > 30) { clearInterval(t); if (me.on) ['onStateChange', 'onError'].forEach(q => cmd('addEventListener', [q])); else me.cb('silent'); } }, 300); });
    return { el, cmd, off() { clearInterval(t); if (w) EARS.delete(w); el.remove(); } };
  }

  /* ================= the viewer ================= */
  let T = null, F = null, Q = [], at = 0, last = null, nx = 0, ended = false; const $ = s => T.querySelector(s);
  function build() {
    T = document.createElement('div'); T.className = 'vt'; T.setAttribute('role', 'dialog'); T.setAttribute('aria-label', 'Video'); T.hidden = true;
    T.innerHTML = `<div class="vt-bg" data-vt="close"></div><div class="vt-w"><div class="vt-main"><div class="vt-top"><span class="vt-n"></span><button type="button" class="ag-btn sm" data-vt="mini">${SUITE.ui('book')}Keep reading</button><button type="button" class="ag-ib" data-vt="close" aria-label="Close the video">${SUITE.ui('x')}</button></div><div class="vt-p"></div><div class="vt-bar"><button type="button" class="ag-ib" data-vt="prev" aria-label="Previous video">${SUITE.ui('left')}</button><b></b><button type="button" class="ag-ib" data-vt="next" aria-label="Next video">${SUITE.ui('right')}</button><button type="button" class="ag-ib big" data-vt="big" aria-label="Back to the large player">${SUITE.ui('up')}</button><button type="button" class="ag-ib big" data-vt="close" aria-label="Close the video">${SUITE.ui('x')}</button></div><div class="vt-i"></div></div><aside class="vt-q" aria-label="Up next"></aside></div>`;
    document.body.appendChild(T);
    T.addEventListener('click', e => { const b = e.target.closest('[data-vt]'); if (b) { const a = b.dataset.vt; if (a === 'close') close(); else if (a === 'mini') mini(true); else if (a === 'big') mini(false); else if (a === 'prev') play(step(-1)); else if (a === 'next') play(step(1)); else if (a === 'stay') { clearInterval(nx); nx = 0; info(); } else if (a === 'share') { const x = Q[at]; SHARE.link({ title: x.t, text: `${x.t} (${x.ch})`, url: link(x) }); } else if (a === 'save') { savev(Q[at]); info(); } return; } const v = e.target.closest('[data-vq]'); if (v) play(+v.dataset.vq); });
    T.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); T.classList.contains('mini') ? close() : close(); } if (e.key === 'Tab' && !T.classList.contains('mini')) { const f = [...T.querySelectorAll('button,a[href],iframe')].filter(x => x.offsetParent && !x.disabled); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } } });
  }
  const lock = v => document.documentElement.classList.toggle('kx-lock', v);
  function open(x, L, o = {}) {
    if (typeof x === 'string') x = R.get(x); if (!x) return; keep(x); if (HOST) { const w = window.open(link(x), '_blank', 'noopener'); return w; } if (!T) build(); last = document.activeElement; Q = (L && L.length ? L : [x]).map(keep); at = Math.max(0, Q.findIndex(y => y.id === x.id)); SUITE.closeSheet(); if (window.LEARN) LEARN.shut();
    T.hidden = false; T.classList.remove('mini'); T.setAttribute('aria-modal', 'true'); requestAnimationFrame(() => T.classList.add('on')); lock(true); play(at, o); $('[data-vt="close"]').focus({ preventScroll: true }); if (window.HAPTIC && !o.link) HAPTIC.tap();
  }
  let sk = null;   // the clip that was passed over, so that the viewer can say so
  function play(i, o = {}) {
    if (i < 0 || i >= Q.length) return; clearInterval(nx); nx = 0; ended = false; at = i; sk = o.sk || null; const x = Q[i], p = $('.vt-p'); let got = false, std = false;
    const start = () => { if (F) F.off(); p.innerHTML = ''; F = frame(x.id, { title: x.t, start: o.start, std, cb: (e, a, b) => {
      if (e === 'state' && a === 1) { got = true; $('.vt-i').classList.remove('slow'); } if (e === 'state' && a === 0 && !ended) { ended = true; if (window.LEARN) LEARN.watched(x.id); after(); } if (e === 'time' && b && a / b > 0.85 && x.k === 'lesson' && !done(x)) { LEARN.watched(x.id); }
      if (e === 'error') { if (!std && !HARD.has(+a)) { std = true; start(); } else refuse(x); } else if (e === 'silent' && !got) { if (!std) { std = true; start(); } else $('.vt-i').classList.add('slow'); }
    } }); p.append(F.el); };
    p.classList.toggle('tall', !!x.s); T.style.cssText = SUITE.vars((x.m || ['home'])[0]); $('.vt-n').textContent = Q.length > 1 ? `${i + 1} of ${Q.length}` : x.ch; $('.vt-bar b').textContent = x.t; T.querySelectorAll('[data-vt="prev"]').forEach(b => { b.disabled = step(-1) < 0; }); T.querySelectorAll('[data-vt="next"]').forEach(b => { b.disabled = step(1) < 0; }); info(); queue(); start();
  }
  const step = d => { for (let k = at + d; k >= 0 && k < Q.length; k += d) if (!off(Q[k].id)) return k; return -1; };
  /* clips about the same thing that are not in the queue yet: the same league first, then the same subject */
  function others(x) { if (!N) return []; const m = (x.m || [])[0], A = N.m[m] ? N.m[m].v.concat(N.m[m].s) : N.home.v, h = new Set(Q.map(y => y.id)), T_ = new Set(Q.concat(x).map(y => y.t)), L = A.filter(y => !h.has(y.id) && !off(y.id) && !T_.has(y.t)); return L.filter(y => x.lg && y.lg === x.lg).concat(L.filter(y => !x.lg || y.lg !== x.lg)).slice(0, 8); }
  function refuse(x) {
    ban(x.id); if (x.k !== 'lesson') { let n = step(1); if (n < 0) { const o = others(x); if (o.length) { n = Q.length; Q = Q.concat(o.map(keep)); } } if (n < 0) n = step(-1); if (n >= 0) { play(n, { sk: x }); return; } }
    fail(x);
  }
  const kindOf = x => x.k === 'lesson' ? 'Lesson' : x.k === 'learn' ? CW.learn : CW.one;
  function info(n) {
    const x = Q[at], tt = x.terms && x.terms.length ? x.terms : window.LEARN && LEARN.G ? LEARN.inText(x.t, 5) : [], sv = saved(x), y = Q[step(1)];
    $('.vt-i').className = 'vt-i'; $('.vt-i').innerHTML = `${n != null && y ? `<div class="vt-nx"><span>Next in ${n}: <b>${esc(y.t)}</b></span><button type="button" class="ag-btn sm" data-vt="stay">Stay here</button><button type="button" class="ag-btn sm pri" data-vt="next">Play now</button></div>` : ''}${sk ? `<p class="vt-sk">“${esc(sk.t)}” may only be shown on YouTube, so this is the next clip. <a href="${esc(url(sk))}" target="_blank" rel="noopener">Watch that one on YouTube</a></p>` : ''}<h2>${esc(x.t)}</h2><p class="vt-m">${esc(kindOf(x))} from ${esc(x.ch)}${x.d && x.k !== 'lesson' ? `, ${esc(ago(x.d))}` : ''}${x.dur ? `, ${time(x.dur)}` : ''}</p>
      ${tt.length && window.LEARN && LEARN.G ? `<div class="vt-t"><h3>Words in this video</h3><div class="gl-cs">${tt.map(LEARN.chip).join('')}</div></div>` : ''}
      <div class="vt-a"><button type="button" class="ag-btn sm" data-ask="${esc(x.k === 'lesson' ? `Explain the main idea of "${x.t}" and what the data says today` : `What does this mean: "${x.t}" (${x.ch})?`)}">${SUITE.face('sm')}${esc(GUIDE.ask)}</button><button type="button" class="ag-btn sm${sv ? ' on' : ''}" data-vt="save" aria-pressed="${sv}">${SUITE.ui('heart')}${sv ? 'Saved' : 'Save'}</button><button type="button" class="ag-btn sm" data-vt="share">${SUITE.ui('share')}Share</button><a class="ag-btn sm" href="${esc(url(x))}" target="_blank" rel="noopener">${SUITE.ui('open')}Open on YouTube</a></div><p class="vt-slow">Not playing? Open it on YouTube instead.</p><p class="vt-s">The video belongs to ${esc(x.ch)} and plays in YouTube's player, which may show its own ads.</p>`;
  }
  function queue() { const q = $('.vt-q'); if (Q.length < 2) { q.hidden = true; return; } q.hidden = false; q.innerHTML = `<h3>${Q.every(x => x.k === 'lesson') ? 'In this course' : 'Up next'}</h3><div class="vt-l">${Q.map((x, i) => off(x.id) && i !== at ? '' : `<button type="button" class="vd-r${i === at ? ' on' : ''}" data-vq="${i}"${i === at ? ' aria-current="true"' : ''}>${thumb(x)}<span class="vd-x"><b>${esc(x.t)}</b><small>${meta(x)}</small></span></button>`).join('')}</div>`; const c = q.querySelector('.on'), l = q.querySelector('.vt-l'); if (c && l) l.scrollTo({ top: c.offsetTop - 8, left: c.offsetLeft - 8, behavior: 'smooth' }); }
  function after() { queue(); if (step(1) < 0) { info(); return; } let n = 6; info(n); nx = setInterval(() => { n--; if (n <= 0) { clearInterval(nx); play(step(1)); } else { const s = $('.vt-nx span'); if (s) s.firstChild.textContent = `Next in ${n}: `; } }, 1000); }
  function fail(x) { const p = $('.vt-p'); if (F) { F.off(); F = null; } p.innerHTML = `<div class="vt-err"><b>This one may only be shown on YouTube</b><p>${esc(x.ch)} or YouTube keeps it off other sites, and no site can change that.</p><a class="ag-btn sm" href="${esc(url(x))}" target="_blank" rel="noopener">Open on YouTube</a>${step(1) >= 0 ? '<button type="button" class="ag-btn sm" data-vt="next">Next video</button>' : ''}</div>`; queue(); }
  function mini(v) { T.classList.toggle('mini', v); T.toggleAttribute('aria-modal', false); if (!v) T.setAttribute('aria-modal', 'true'); lock(!v); if (v && last && last.focus) try { last.focus({ preventScroll: true }); } catch (e) { /* gone */ } }
  function close() { if (!T || T.hidden) return; clearInterval(nx); if (F) { F.off(); F = null; } T.classList.remove('on', 'mini'); T.hidden = true; lock(false); if (last && last.focus) try { last.focus({ preventScroll: true }); } catch (e) { /* gone */ } document.dispatchEvent(new CustomEvent('atlas:learn')); }
  /* kept for later on this device */
  const SK = (SUITE.CF.ns || 'atlas') + '-watch', list = () => { try { return JSON.parse(localStorage.getItem(SK)) || []; } catch (e) { return []; } }, saved = x => list().some(y => y.id === x.id), savev = x => { const l = list(), i = l.findIndex(y => y.id === x.id); if (i >= 0) l.splice(i, 1); else l.unshift({ id: x.id, t: x.t, ch: x.ch, m: x.m, k: x.k, s: x.s, dur: x.dur, d: x.d }); try { localStorage.setItem(SK, JSON.stringify(l.slice(0, 80))); } catch (e) { /* storage blocked */ } if (window.HAPTIC) HAPTIC.tick(); };
  /* clips that share the most words with a headline */
  function related(t, n = 2) { if (!N) return []; const W = LEARN.norm(t).split(' ').filter(w => w.length > 4), S = new Map(); if (W.length < 2) return []; for (const m in N.m) N.m[m].v.concat(N.m[m].s).forEach(x => { if (x.k !== 'news' || S.has(x.id)) return; const q = ' ' + LEARN.norm(x.t) + ' ', c = W.filter(w => q.includes(' ' + w)).length; if (c >= 2 && c / W.length > 0.24) S.set(x.id, [c, x]); }); return [...S.values()].sort((a, b) => b[0] - a[0]).slice(0, n).map(a => a[1]); }

  /* a link to one clip: ?watch=<its number at YouTube>. The page opens with the clip in the player and more about the same thing after it */
  const wq = !HOST && typeof location !== 'undefined' && /[?&]watch=([\w-]{11})(?:&|$)/.exec(location.search);
  if (wq) {
    try { sessionStorage.setItem((SUITE.CF.ns || 'atlas') + '-open', '1'); } catch (e) { /* storage blocked */ }
    const go = () => Promise.allSettled([load(), window.LEARN ? LEARN.lessons() : null]).then(() => {
      const id = wq[1], les = window.LEARN && LEARN.V ? LEARN.V.l.find(x => x.id === id) : null, x = R.get(id) || les || { id, t: 'A shared video', ch: 'YouTube', m: ['home'], k: 'news' };
      try { history.replaceState(history.state, '', location.pathname + location.hash); } catch (e) { /* the address stays */ }
      open(x, [x].concat(les ? LEARN.V.l.filter(y => y.id !== id && y.m.some(m => x.m.includes(m))).slice(0, 8) : others(x)), { link: 1 });
    });
    if (document.readyState === 'complete') setTimeout(go, 400); else addEventListener('load', () => setTimeout(go, 400));
  }

  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('click', e => {
    const t = e.target; if (!t.closest) return; const v = t.closest('[data-vd]'); if (v) { e.preventDefault(); const l = v.closest('[data-vl]'), L = l ? [...l.querySelectorAll('[data-vd]')].map(b => R.get(b.dataset.vd)).filter(Boolean) : null; open(R.get(v.dataset.vd), L); return; }
    const a = t.closest('[data-vsa]'); if (a) { const s = a.parentNode.querySelector('.vs-s,.rs-row'); s.scrollBy({ left: +a.dataset.vsa * Math.max(280, s.clientWidth * 0.82), behavior: 'smooth' }); return; }
    const k = t.closest('[data-vkind]'); if (k) { const el = k.closest('[data-vs]'); ST[el.dataset.vs + el.dataset.vk] = k.dataset.vkind; fillOne(el); return; }
    const r = t.closest('[data-reels]'); if (r) { e.preventDefault(); REELS.open({ mod: r.dataset.reels || null, start: r.dataset.reelat || null }); }
  });
  return { load, off, ban, HARD, open, close, row, card, shelf, section, fill, arrows, frame, src, still, url, link, time, keep, get: id => R.get(id), related, saved: list, isSaved: saved, save: savev, both, get N() { return N; }, HOST, meta };
})();
window.VID = VID;

/* Reels: the strip on the pages, and the door to the full-screen feed (kit/reels.js) */
const REELS = (() => {
  const KIT = () => window.ATLAS_KIT_URL || (window.ATLAS_ROOT != null ? window.ATLAS_ROOT : '../') + 'kit/', NAMES = SUITE.CF.concepts || __CONCEPTS__, CON = new Set(NAMES); let p = null;
  const need = () => window.REELX ? Promise.resolve(window.REELX) : p || (p = new Promise((res, rej) => { const s = document.createElement('script'); s.src = KIT() + 'reels.js?v=' + (SUITE.CF.reelsVer || '__REELS_VER__'); s.onload = () => res(window.REELX); s.onerror = () => { p = null; rej(new Error('reels.js')); }; document.head.append(s); }));
  const oops = () => { if (window.ALERT) ALERT.toast({ title: 'Reels did not load', body: 'Check your connection and try again.', tone: 'down' }); };
  const open = o => (VOICE.unlock(), need()).then(X => X.open(o || {})).catch(e => { console.warn(e); oops(); }), concept = n => (VOICE.unlock(), need()).then(X => X.concept(n)).catch(oops), film = id => (VOICE.unlock(), need()).then(X => X.film(id)).catch(oops);
  /* the strip fills itself when it comes near the screen: data-rs="module" */
  const strip = (m = 'home', o = {}) => `<section class="rs" data-rs="${m}"${o.bare ? ' data-bare' : ''} data-nogl></section>`;
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(E => E.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); one(e.target); } }), { rootMargin: '500px' }) : null;
  function one(el) { need().then(X => X.strip(el)).catch(() => el.remove()); }
  /* explainer tiles show a frame of their own film once they are near the screen */
  const draw = cv => need().then(X => X.still(cv, cv.dataset.still)).catch(() => 0), so = 'IntersectionObserver' in window ? new IntersectionObserver(E => E.forEach(e => { if (e.isIntersecting) { so.unobserve(e.target); draw(e.target); } }), { rootMargin: '200px' }) : null;
  function stills(root = document) { root.querySelectorAll('canvas[data-still]:not([data-on])').forEach(cv => { cv.dataset.on = 1; so ? so.observe(cv) : draw(cv); }); }
  function fill(root = document) { root.querySelectorAll('[data-rs]:not([data-on])').forEach(el => { el.dataset.on = 1; io ? io.observe(el) : one(el); }); stills(root); }
  return { open, concept, film, strip, fill, stills, need, names: NAMES, has: n => CON.has(n) };
})();
window.REELS = REELS;
