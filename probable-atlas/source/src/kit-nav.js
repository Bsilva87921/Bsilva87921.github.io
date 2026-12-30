/* Probable Atlas · finding the way. Past the cover picture the header turns into a "you are here" bar: a way back, the subject and section, and
   the card on the screen now. Tapping it opens one menu with every card on the page, every section, every subject and the settings. Each
   section ends with buttons to the next and the one before. Changing sections adds to the browser's history, so Back returns to the
   place it left, scroll and all. Links can name a card: #models~correction-and-bear-market-risk, with ~usa for the United States view in
   Economics. The guided tour is here too. */
const NAV = (() => {
  const esc = K.esc, ui = (n, c) => SUITE.ui(n, c), $ = i => document.getElementById(i), ss = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) { /* storage blocked */ } } };
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, HOST = !!window.ATLAS_HOSTED;
  let tab = '', ext = '', at = null, heads = [], y = 0, moving = false, back = null, depth = 0, mem = [], q = 0, prev = null, own = '', popped = 0;

  /* ---------- links that name a card ---------- */
  function take(h) { let s = h || ''; try { s = decodeURIComponent(s); } catch (e) { /* as it is */ } const m = /^#?([a-z]+)~([a-z-]+)(?:~([a-z]+))?$/.exec(s); return m ? { tab: m[1], slug: m[2], scope: m[3] || '' } : null; }
  let want = typeof location !== 'undefined' ? take(location.hash) : null; if (want) try { history.replaceState(history.state, '', location.pathname + location.search + '#' + want.tab); } catch (e) { /* sandboxed */ }

  /* ---------- the cards on the page, and which one is on the screen ---------- */
  const NO = '[data-nonav],.gl-d,.gl-what,.pl-x,.lu-q,.kx-n-list,.kx-n-card,.tl,.lw,.lg,.vs-s,.rs-row,.nx,.pcard:not(.keep),.lu-ls';
  function list() { const m = $('main'); if (!m) return []; return [...m.querySelectorAll('h2,h3' + (SUITE.CF.heads || ''))].filter(h => h.getClientRects().length && !h.closest(NO) && !(h.tagName === 'H3' && h.closest('.st0'))).map(h => ({ h, t: PLAIN.own(h), s: PLAIN.slug(PLAIN.title(h)), sec: h.tagName === 'H2' })).filter(x => x.t); }
  /* how much of the top of the screen the header and the sticky tab bar cover */
  function cover() { const t = document.querySelector('.ag-top-in'), b = document.querySelector('.bar'), a = t ? t.getBoundingClientRect() : { bottom: 0 }, st = b && getComputedStyle(b).position === 'sticky'; return Math.max(a.bottom, st ? (parseFloat(getComputedStyle(b).top) || 0) + b.offsetHeight : 0) + 12; }
  function spot() {
    const off = Math.min(innerHeight * 0.42, cover() + 90); let c = null, top = -1e9; for (const x of heads) { if (!x.h.isConnected) continue; const r = x.h.getBoundingClientRect(); if (!r.height) continue; if (r.top <= off && r.top > top + 12) { c = x; top = r.top; } } return c || heads[0] || null;
  }
  const label = () => { const T = SUITE.parts.find(t => t[0] === tab); return T ? T[1] : ''; }, home = () => SUITE.cur === 'home', name = () => home() ? SUITE.WORD.home : SUITE.get(SUITE.cur).name;
  function paint() {
    const w = $('agWay'); if (!w) return; const x = spot(); at = x; const tr = v => window.LANG ? LANG.t(v) : v, a = `${tr(name())}${label() ? ', ' + tr(label()) : ''}`, b = x ? x.t : tr(label() || 'Top of the page'), s = w.querySelector('small'), t = w.querySelector('b'), bk = w.querySelector('[data-nav="back"]'); if (s.textContent !== a) s.textContent = a; if (t.textContent !== b) t.textContent = b; if (bk) bk.hidden = !can();
  }
  /* where the reader was: at the last scroll, or at the click that led away, whichever says it better */
  let raf = 0, keep_ = 0, cy = 0, ct = -1e9; const onScroll = () => { if (!moving) { y = scrollY; clearTimeout(keep_); keep_ = setTimeout(store, 420); } if (raf) return; raf = setTimeout(() => { raf = 0; paint(); }, 90); }, left = () => performance.now() - ct < 1600 ? cy : y;
  const store = () => { try { const s = history.state; if (s && s.atlas && s.tab === tab && !s.kxReader && Math.abs((s.y || 0) - scrollY) > 8) history.replaceState(Object.assign({}, s, { y: Math.round(scrollY) }), ''); } catch (e) { /* sandboxed */ } };
  function queue() { clearTimeout(q); q = setTimeout(() => { heads = list(); paint(); settle(); wide(); }, 160); }

  /* ---------- tables wider than the screen: a button that says there is more, and takes you there ---------- */
  function edge(e) { const b = e.nextElementSibling, end = e.scrollLeft + e.clientWidth >= e.scrollWidth - 8; e.classList.toggle('xw-e', end); if (!b || !b.matches('.xw-b') || b.dataset.end === String(end)) return; b.dataset.end = end; b.innerHTML = end ? `${ui('left')}<span>Back to the first columns</span>` : `<span>More columns this way</span>${ui('right')}`; }
  function wide(root) {
    const r = root || $('main'); if (!r) return; const L = [...r.querySelectorAll('.tbl-wrap,.hb-scroll,.mtx-wrap,.pq-wrap,.mg-wrap')].filter(e => e.getClientRects().length).map(e => { const c = getComputedStyle(e.parentNode); return [e, e.scrollWidth - e.clientWidth, /grid/.test(c.display) || (/flex/.test(c.display) && !/column/.test(c.flexDirection))]; });
    r.querySelectorAll('.seg').forEach(s => { if (s.scrollWidth <= s.clientWidth + 4) return; const b = s.querySelector('[aria-pressed="true"],[aria-selected="true"]'); if (!b) return; const a = s.getBoundingClientRect(), c = b.getBoundingClientRect(); if (c.left < a.left || c.right > a.right) s.scrollLeft += c.left - a.left - (a.width - c.width) / 2; });   /* the chosen button is never out of sight */
    L.forEach(([e, more, d]) => { const n = e.nextElementSibling, b = n && n.matches('.xw-b') ? n : null; if (more <= 14) { e.classList.remove('xw', 'xw-e'); if (b) b.remove(); return; } if (!e.classList.contains('xw')) { e.classList.add('xw'); e.addEventListener('scroll', () => edge(e), { passive: true }); } if (!b && !d) { const x = document.createElement('button'); x.type = 'button'; x.className = 'xw-b'; e.after(x); } edge(e); });
  }

  /* ---------- going to a card ---------- */
  function jump(h, o = {}) {
    const el = h.closest('.card,.st0') || h.closest('.sec-h') || h, far = Math.abs(el.getBoundingClientRect().top - cover()) > innerHeight * 2.4, go = i => scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - cover()), behavior: i || calm() ? 'auto' : 'smooth' }); go(o.now || far);
    /* what lies above may still be growing, so look again unless the reader has moved */
    let last = null; [o.now || far ? 200 : 750, 1200, 1900].forEach(t => setTimeout(() => { const d = el.getBoundingClientRect().top - cover(); if (el.isConnected && Math.abs(d) > 24 && (last == null || Math.abs(scrollY - last) < 4) && !user) go(true); last = scrollY; }, t)); user = false;
    document.querySelectorAll('.nv-on').forEach(x => x.classList.remove('nv-on')); el.classList.add('nv-on'); setTimeout(() => el.classList.remove('nv-on'), 3200); h.tabIndex = -1; h.focus({ preventScroll: true });
  }
  let user = false; ['wheel', 'touchmove', 'keydown'].forEach(e => addEventListener(e, () => { user = true; }, { passive: true }));
  const seek = s => { const L = list(); return L.find(x => x.s === s) || L.find(x => x.s.startsWith(s + '-')) || L.find(x => x.s.startsWith(s)); };
  let tries = 0, tm = 0; function settle() { if (!want || (want.tab && want.tab !== tab)) return; const x = seek(want.slug); if (x) { want = null; tries = 0; jump(x.h, { now: true }); return; } clearTimeout(tm); if (tries++ < 14) tm = setTimeout(settle, 250); else { want = null; tries = 0; } }
  function to(w) {
    if (w.k && w.k !== SUITE.cur) { SUITE.go(w.k, { at: `${w.tab}~${w.slug}${w.scope ? '~' + w.scope : ''}` }); return; } SUITE.closeSheet(); if (K.drawer && K.drawer.isOpen) K.drawer.close(); if (window.SRCH && SRCH.close) SRCH.close(); if (window.CH && CH.isOpen && CH.isOpen()) CH.close(); want = { tab: w.tab, slug: w.slug, scope: w.scope || '' }; tries = 0; user = false;
    const o = SUITE.opts || {}; if (o.onPlace) o.onPlace(want); else if (w.tab !== tab && o.onTab) o.onTab(w.tab); setTimeout(settle, 60);
  }
  let top = false; function section(t) { const o = SUITE.opts || {}; if (!o.onTab) return; if (t === tab) { SUITE.toTop(true); return; } top = true; o.onTab(t); }

  /* ---------- history: every section is a step that Back can undo ---------- */
  /* extra: what else says where the reader is, such as the country in Economics */
  const extra = () => { const o = SUITE.opts || {}; return o.state ? JSON.stringify(o.state()) : ''; }, mark = o => Object.assign({ atlas: 1, tab, x: ext, d: depth }, o), path = t => HOST ? location.href : location.pathname + location.search.replace(/[?&]ask=[^&]*/, '') + (t && SUITE.tabs && t !== SUITE.tabs[0][0] ? '#' + t : '');
  const foreign = () => { const h = location.hash.slice(1), T = SUITE.tabs || []; return h && !HOST && !take(h) && !T.some(t => t[0] === h) ? h : ''; };
  const can = () => depth > 0 || mem.length > 0 || !!prev;
  function sync(t) {
    const e = extra(); if (t === tab && e === ext) { queue(); return; } const from = tab, was_ = ext, first = !from; tab = t; ext = e;
    if (first) { const s = history.state; if (s && s.atlas && s.tab === t && (s.x || '') === ext) { depth = s.d || 0; if (s.y > 80 && !want) restore(s.y); } try { history.replaceState(mark({ y: (s && s.y) || 0 }), '', want || HOST ? location.href : path(t)); } catch (e) { /* sandboxed */ } }
    else if (back != null) { const b = back; back = null; restore(b); } else if (popped && performance.now() - popped < 1500) popped = 0;   /* the page's own links bring this step back */
    else if (foreign() && foreign() !== own) { own = foreign(); depth++; try { history.replaceState(mark({ y: 0 }), ''); } catch (e) { /* sandboxed */ } }   /* a link such as #term-12 has already added the step */
    else { own = ''; const yy = left(), was = { tab: from, x: was_, y: yy }; try { history.replaceState(Object.assign({}, history.state, { atlas: 1, tab: from, x: was_, y: yy, d: depth }), ''); depth++; history.pushState(mark({ y: 0 }), '', path(t)); } catch (e) { mem.push(was); } }
    if (top) { top = false; moving = true; [0, 90, 320].forEach((t_, i) => setTimeout(() => { if (!user || !i) SUITE.toTop(true); if (i === 2) { moving = false; y = scrollY; } }, t_)); user = false; }
    foot(); queue();
  }
  function restore(p) { moving = true; user = false; const go = () => { if (!user) scrollTo({ top: p, behavior: 'auto' }); }; [0, 60, 220, 520, 1100].forEach((t, i, L) => setTimeout(() => { go(); if (i === L.length - 1) { moving = false; y = scrollY; } }, t)); }
  const visit = (t, x) => { let o = null; try { o = x ? JSON.parse(x) : null; } catch (e) { /* none */ } SUITE.opts.onTab(t, o); };
  function goBack() { SUITE.closeSheet(); if (window.HAPTIC) HAPTIC.tick(); if (mem.length) { const m = mem.pop(); back = m.y; visit(m.tab, m.x); return; } if (depth > 0) { history.back(); return; } if (prev) { if (HOST) { const T = trail(); T.pop(); const l = T[T.length - 1]; keep(T.slice(0, -1)); SUITE.go(l.k, l.t ? { tab: l.t } : {}); } else history.back(); } }
  function pop(e) { const s = e.state, T = SUITE.tabs; if (!T) return; if (foreign()) { own = foreign(); popped = performance.now(); depth = (s && s.d) || depth; return; } const t = s && s.tab ? s.tab : (T.find(x => x[0] === location.hash.slice(1)) || T[0])[0]; depth = (s && s.d) || 0; if (t === tab && (!s || s.x == null || s.x === ext)) { paint(); return; } back = (s && s.y) || 0; visit(t, s && s.x); }
  /* the pages visited in this tab, for the way back to the subject before */
  const trail = () => { try { return JSON.parse(ss.get('atlas-trail')) || []; } catch (e) { return []; } }, keep = T => ss.set('atlas-trail', JSON.stringify(T.slice(-20)));
  function arrive(k) { const T = trail(), l = T[T.length - 1]; if (HOST) { if (!l || l.k !== k) { T.push({ k, t: '' }); keep(T); } prev = T.length > 1 ? T[T.length - 2] : null; } else { let r = ''; try { r = new URL(document.referrer); } catch (e) { r = ''; } prev = r && r.origin === location.origin && /probable-atlas|live-sports-lab|index\.html|\/app\//.test(r.pathname) && r.pathname !== location.pathname ? { k: '' } : null; } }

  /* ---------- the menu ---------- */
  const row = (o) => `<${o.href ? `a href="${esc(o.href)}"${SUITE.ext()}` : 'button type="button"'} class="nv-r${o.on ? ' on' : ''}${o.in ? ' in' : ''}" ${o.at || ''}>${o.ic || ''}<span class="nv-t"><b>${esc(o.t)}</b>${o.d ? `<small>${esc(o.d)}</small>` : ''}</span>${o.on ? '<em>You are here</em>' : ui('right')}</${o.href ? 'a' : 'button'}>`, one = s => String(s || '').split(/(?<=[.!?]) /)[0];
  const VIEWS = {
    page: ['This page', () => { heads = list(); at = spot(); const L = heads; let grp = false; return L.length ? `<div class="nv-l">${L.map((x, i) => { if (x.sec) grp = true; return row({ t: x.t, d: x.sec ? '' : one(PLAIN.line(x.h)), on: at && at.h === x.h, in: grp && !x.sec, at: `data-nvh="${i}"` }).replace('class="nv-r', `class="nv-r${x.sec ? ' g' : ''}`); }).join('')}</div>` : '<p class="muted">Nothing here yet. The page is still loading.</p>'; }],
    sections: ['Sections', () => `<div class="nv-l">${SUITE.parts.map(([t, l]) => row({ t: l, d: PLAIN.tabLine(SUITE.cur, t), on: t === tab, ic: ui(SUITE.TABIC[t] || 'now'), at: `data-nvt="${t}"` })).join('')}</div>`],
    subjects: [SUITE.WORD.subjects, () => `<div class="nv-l">${row({ t: SUITE.WORD.home, d: SUITE.WORD.homeLine, on: home(), ic: ui('home'), href: SUITE.url('home') })}</div>${SUITE.wall()}`],
    settings: ['Settings', () => { const m = PLAIN.mode, th = U.current(), seg = (a, L, c) => `<div class="seg" role="group">${L.map(([v, l]) => `<button type="button" data-nvs="${a}:${v}" aria-pressed="${v === c}">${esc(l)}</button>`).join('')}</div>`;
      return `<div class="nv-s lg-s"><h3>Language</h3><p>Choose the language you read best.</p>${LANG.picker()}</div><div class="nv-s"><h3>Explanations</h3><p>Simple shows one plain sentence on each card. Open shows everything at once. Original brings back the wording and headings the experts use.</p>${seg('plain', [['simple', 'Simple'], ['all', 'Open'], ['off', 'Original']], m)}</div><div class="nv-s"><h3>Underlined words</h3><p>Tap one to see what it means.</p>${seg('words', [['on', 'Show'], ['off', 'Hide']], LEARN.on ? 'on' : 'off')}</div><div class="nv-s"><h3>Narrator</h3><p>An AI voice, chosen to sound like a person, reads the films, lessons and explanations. Lines he has not recorded yet are read by your device.</p>${VOICE.settings()}</div><div class="nv-s"><h3>Colors</h3><p>Light is easier in the sun, dark at night.</p>${seg('theme', [['light', 'Light'], ['dark', 'Dark']], th)}</div>`; }]
  };
  function menu(v) {
    const V_ = Object.keys(VIEWS).filter(x => x !== 'sections' || (SUITE.tabs || []).length); if (!V_.includes(v)) v = V_[0];
    const crumb = [`<a href="${esc(SUITE.url('home'))}"${SUITE.ext()}>${ui('home')}${esc(SUITE.WORD.home)}</a>`].concat(home() ? [] : [`<button type="button" data-nvv="sections">${esc(name())}</button>`, label() ? `<button type="button" data-nvv="page">${esc(label())}</button>` : '']).filter(Boolean).join(ui('right'));
    const html = `<nav class="nv-c" aria-label="Where you are">${crumb}</nav><div class="seg nv-seg" role="tablist">${V_.map(x => `<button type="button" role="tab" data-nvv="${x}" aria-selected="${x === v}" aria-pressed="${x === v}">${VIEWS[x][0]}</button>`).join('')}</div><div class="nv-b">${VIEWS[v][1]()}</div><div class="ag-sh-row nv-f"><button type="button" class="ag-btn" data-suite="search" data-shut>${ui('search')}Search</button><button type="button" class="ag-btn lg-b" data-suite="lang">${ui('lang')}<span translate="no">${esc(LANG.name())}</span></button><button type="button" class="ag-btn" data-tour="1" data-shut>${ui('way')}Take the tour</button><button type="button" class="ag-btn" data-reels="" data-shut>${ui('reel')}Reels</button></div>`;
    const open = document.querySelector('.ag-sheet.nv .ag-sb'); if (open) { open.innerHTML = html; const b = open.querySelector('.nv-seg [aria-selected="true"]'); if (b) b.focus({ preventScroll: true }); } else SUITE.sheet(html, { title: 'Menu', label: 'Menu', cls: 'nv' });
    const s = document.querySelector('.ag-sheet.nv .ag-sb'), on = s && s.querySelector('.nv-r.on'); if (s) s.scrollTop = on && v === 'page' ? Math.max(0, on.offsetTop - s.clientHeight / 2) : 0;
  }

  /* ---------- where a section ends ---------- */
  function foot() {
    const m = $('main'), T = SUITE.parts; if (!m || !T.length || home()) return; let n = $('agNext'); if (!n) { n = document.createElement('nav'); n.id = 'agNext'; n.className = 'nx wrap'; n.setAttribute('aria-label', 'Next and previous sections'); m.after(n); }
    const i = T.findIndex(t => t[0] === tab), p = T[i - 1], x = T[i + 1], k = SUITE.cur, A = SUITE.CF.order || SUITE.MODS.map(s => s.k).concat('hub', 'learn'), o = SUITE.get(A[(A.indexOf(k) + 1) % A.length]), c = (cls, l, t, d, a, ic) => `<${a.startsWith('href') ? 'a' : 'button type="button"'} class="nx-c ${cls}" ${a}>${cls === 'p' ? ui('left') : ''}<span><small>${esc(l)}</small><b>${esc(t)}</b><i>${esc(d)}</i></span>${cls === 'p' ? '' : ui('right')}</${a.startsWith('href') ? 'a' : 'button'}>`;
    n.innerHTML = `${x ? c('n', 'Next', x[1], PLAIN.tabLine(k, x[0]), `data-nvt="${x[0]}"`) : c('n', `Next ${SUITE.CF.order ? 'page' : 'subject'}`, o.name, o.blurb, `href="${esc(SUITE.url(o.k))}"${SUITE.ext()}`)}${p ? c('p', 'Before this', p[1], PLAIN.tabLine(k, p[0]), `data-nvt="${p[0]}"`) : ''}<div class="nx-b"><button type="button" class="ag-btn" data-nav="top">${ui('up')}Back to the top</button><button type="button" class="ag-btn" data-nav="subjects">${ui('grid')}${esc(SUITE.WORD.all)}</button></div>`;
  }

  /* ---------- wiring ---------- */
  function mount(k) {
    arrive(k); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); addEventListener('popstate', pop);
    const save = () => { try { if (history.state && history.state.atlas) history.replaceState(Object.assign({}, history.state, { y: scrollY }), ''); } catch (e) { /* sandboxed */ } }; addEventListener('pagehide', save); document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });
    document.addEventListener('click', () => { cy = scrollY; ct = performance.now(); }, true); let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => wide(), 220); });
    document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.xw-b'); if (!b) return; const w = b.previousElementSibling, end = b.dataset.end === 'true'; w.scrollTo({ left: end ? 0 : w.scrollLeft + w.clientWidth * 0.72, behavior: calm() ? 'auto' : 'smooth' }); if (window.HAPTIC) HAPTIC.tick(); });
    document.addEventListener('click', e => {
      const t = e.target; if (!t.closest) return; const n = t.closest('[data-nav]'); if (n) { const a = n.dataset.nav; if (window.HAPTIC) HAPTIC.tick(); if (a === 'back') goBack(); else if (a === 'where') menu('page'); else if (a === 'top') { scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' }); } else menu(a); return; }
      const v = t.closest('[data-nvv]'); if (v) { menu(v.dataset.nvv); return; } const h = t.closest('[data-nvh]'); if (h) { const x = heads[+h.dataset.nvh]; SUITE.closeSheet(); if (x) setTimeout(() => jump(x.h), 60); return; }
      const s = t.closest('[data-nvt]'); if (s) { SUITE.closeSheet(); section(s.dataset.nvt); return; } const g = t.closest('[data-nvs]'); if (g) { const [a, b] = g.dataset.nvs.split(':'); if (a === 'plain') PLAIN.set(b); else if (a === 'words') LEARN.toggle(b === 'on'); else if (a === 'theme' && U.current() !== b) { const T = $('themeBtn'); if (T) T.click(); } menu('settings'); return; }
      const u = t.closest('[data-tour]'); if (u) { SUITE.closeSheet(); setTimeout(() => TOUR.start(), 120); }
    }); if (home()) queue();
  }
  /* the cards of this page, for the search box */
  const entries = () => list().map((x, i) => ({ id: `h:${SUITE.cur}:${tab}:${x.s}`, kind: 'On this page', title: x.t, sub: one(PLAIN.line(x.h)), kw: x.h.dataset.was || '', iconHTML: ui('table'), boost: 3, go: () => jump(x.h) }));
  return { entries, mount, sync, queue, wide, to, jump, menu, section, back: goBack, get want() { return want; }, get at() { return at; }, get tab() { return tab; }, list, cover, take };
})();
window.NAV = NAV;

/* ================= the guided tour: a light on one thing at a time ================= */
const TOUR = (() => {
  const esc = K.esc, ph = () => innerWidth <= 760; let el = null, L = [], i = 0, tm = 0, talk = false;
  const vis = s => [...document.querySelectorAll(s)].find(e => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden');
  const steps = () => { const H = SUITE.cur === 'home', G = GUIDE.name; if (SUITE.CF.tour && SUITE.CF.tour[SUITE.cur]) return SUITE.CF.tour[SUITE.cur](ph(), G); return [
    ['#agFind', 'Start with the headline', 'This sentence is the main thing to know today. The boxes under it are the key numbers.'],
    ['#agReel', 'One fact on each card', 'Swipe left or right, or use the arrows. Tap a card to see it big.'],
    [H ? '#hmAsk .st-l' : '#plStart', H ? 'Start with a question' : 'The subject in one minute', H ? 'Tap a question and you land on the chart that answers it.' : 'What this is, why it matters, and the questions people ask. Tap one to go straight to the answer.'],
    ['#tabs', 'Every subject has the same sections', 'Now is today. Forecasts look ahead. What if lets you try things. You can always start with Now.'],
    ['#main .card .head:has(.pl)', 'Every chart is explained', 'Read this line first. Tap "How to read this" when you want to know more.'],
    ['#main .gl-t', 'Tap an underlined word', 'You see what it means, today\'s number and a short lesson.'],
    ['#agWay .ag-wb', 'You always know where you are', 'This names the subject and the card you are on. Tap it to jump to any other.'],
    [ph() ? '.ag-dock .ask' : '.ag-ask', `Ask ${G} anything`, 'Use your own words. "Explain this page" works too.', ph() ? 22 : 0],
    [ph() ? '.ag-dock [data-dock="more"],.ag-dock [data-dock="search"]' : '.ag-switch', ph() && H ? 'Search everything' : 'The menu goes everywhere', ph() && H ? 'Type any word, country or number.' : 'Every section, every subject and the settings. Home is always one tap away.']]; };
  function start() { stop(); if (window.HAPTIC) HAPTIC.tap(); L = steps(); VOICE.note('tour', L.flatMap(s => [`${s[1]}.`, s[2]])); i = 0; el = document.createElement('div'); el.className = 'tr'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', 'Guided tour'); el.innerHTML = '<div class="tr-h" aria-hidden="true"></div><div class="tr-c" tabindex="-1"></div>'; document.body.appendChild(el); document.documentElement.classList.add('tr-on');
    el.addEventListener('click', e => { const b = e.target.closest('[data-tr]'); if (!b) return; const a = b.dataset.tr; if (a === 'v') { talk = !talk; VOICE.unlock(); if (!talk) VOICE.stop(); show(0); return; } if (a === 'x') stop(true); else step(a === 'b' ? -1 : 1); }); document.addEventListener('keydown', keys, true); addEventListener('resize', put); addEventListener('scroll', put, { passive: true }); show(1); }
  const keys = e => { if (e.key === 'Escape') { e.stopPropagation(); stop(true); } else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); step(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } else if (e.key === 'Tab') { const f = [...el.querySelectorAll('button')], a = document.activeElement; if (!el.contains(a) || (e.shiftKey ? a === f[0] : a === f[f.length - 1])) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); } } };
  function step(d) { i += d; if (i < 0) i = 0; if (i >= L.length) { stop(true); return; } if (window.HAPTIC) HAPTIC.tick(); show(d); }
  let tgt = null; function show(d) {
    clearTimeout(tm); let s = L[i]; tgt = vis(s[0]); const fixed = tgt && tgt.closest('.ag-dock,.ag-top'); if (!tgt && !(s[0].startsWith('#agWay') && document.documentElement.classList.contains('ag-past'))) { i += d; if (i < 0 || i >= L.length) { if (i >= L.length) stop(true); else { i = 0; show(1); } return; } show(d); return; }
    if (tgt && !fixed) { const r = tgt.getBoundingClientRect(), h = Math.min(r.height, innerHeight * 0.5); scrollTo({ top: Math.max(0, r.top + scrollY - Math.max(tgt.closest('.bar') ? 96 : NAV.cover() + 12, (innerHeight - h) * (ph() ? 0.22 : 0.36))), behavior: 'auto' }); }
    const n = L.filter(x => vis(x[0]) || x[0].startsWith('#agWay')).length, at = L.slice(0, i + 1).filter(x => vis(x[0]) || x[0].startsWith('#agWay')).length, last = i === L.length - 1, c = el.querySelector('.tr-c');
    if (talk) VOICE.say([`${s[1]}.`, s[2]]); c.innerHTML = `<button type="button" class="ag-ib tr-v" data-tr="v" aria-pressed="${talk}" aria-label="Read the tour aloud">${SUITE.ui(talk ? 'sound' : 'mute')}</button><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p><div class="tr-d" role="img" aria-label="Step ${at} of ${n}">${Array.from({ length: n }, (_, j) => `<i class="${j < at ? 'on' : ''}"></i>`).join('')}</div><div class="tr-b">${i ? '<button type="button" class="ag-btn sm" data-tr="b">Back</button>' : '<button type="button" class="ag-btn sm" data-tr="x">Skip</button>'}<button type="button" class="ag-btn sm pri" data-tr="n">${last ? 'Done' : 'Next'}</button></div>`;
    put(); [120, 380].forEach(t => setTimeout(put, t)); const f = c.querySelector('.pri'); if (f) f.focus({ preventScroll: true });
  }
  function put() {
    if (!el || !tgt || !tgt.isConnected) return; const r = tgt.getBoundingClientRect(), p = 8, x0 = Math.max(6, r.left - p), y0 = Math.max(6, r.top - p - (L[i][3] || 0)), x1 = Math.min(innerWidth - 6, r.right + p), y1 = Math.min(innerHeight - 6, r.bottom + p, y0 + innerHeight * 0.56), h = el.querySelector('.tr-h'), c = el.querySelector('.tr-c'), cs = getComputedStyle(tgt);
    h.style.cssText = `left:${x0}px;top:${y0}px;width:${Math.max(0, x1 - x0)}px;height:${Math.max(0, y1 - y0)}px;border-radius:${Math.min(28, (parseFloat(cs.borderTopLeftRadius) || 10) + p)}px`; const w = c.offsetWidth, ch = c.offsetHeight, below = innerHeight - y1 - 14 > ch + 8, above = y0 - 14 > ch + 8;
    c.style.left = Math.max(12, Math.min(innerWidth - w - 12, (x0 + x1) / 2 - w / 2)) + 'px'; c.style.top = (below ? y1 + 14 : above ? y0 - ch - 14 : innerHeight - ch - 16) + 'px';
  }
  function stop(done) { clearTimeout(tm); if (!el) return; if (talk) VOICE.stop(); el.remove(); el = null; tgt = null; document.documentElement.classList.remove('tr-on'); document.removeEventListener('keydown', keys, true); removeEventListener('resize', put); removeEventListener('scroll', put); if (done) try { localStorage.setItem((SUITE.CF.ns || 'atlas') + '-tour', '1'); } catch (e) { /* storage blocked */ } }
  return { start, stop, get on() { return !!el; } };
})();
window.TOUR = TOUR;
