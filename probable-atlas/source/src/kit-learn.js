/* Probable Atlas · the glossary behind every page. It finds the words worth explaining in the running text and underlines them (tap one
   for its definition, a live figure and a lesson), puts a question mark beside headings that name a term, explains every measure in the
   data hub, and answers "what is…" for Mercator. The words live in source/learn; build_learn.py turns them into kit/glossary.json and
   kit/lessons.json, which are fetched once, when the page has settled. Underlining can be switched off and stays off on that device. */
const LEARN = (() => {
  const esc = K.esc, CFS = (typeof window !== 'undefined' && window.SUITE_CONF) || {}, VER = CFS.learnVer || '__LEARN_VER__', KIT = () => window.ATLAS_KIT_URL || (window.ATLAS_ROOT != null ? window.ATLAS_ROOT : '../') + 'kit/', DATA = () => window.ATLAS_DATA_BASE || (window.ATLAS_ROOT != null ? window.ATLAS_ROOT : '../') + 'data/';
  let G = null, V = null, gp = null, vp = null, H = null, hp = null; const NAMES = Object.assign({ all: 'Statistics', hub: 'Statistics' }, CFS.names), modOf = m => m === 'all' ? 'hub' : m;
  const get = f => fetch(KIT() + f + '?v=' + VER).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/₂/g, '2').replace(/[’']/g, "'").replace(/[^a-z0-9&%/'+.\- ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const WORD = /[A-Za-z0-9&][A-Za-z0-9&₂]*/g, first = w => (w.match(WORD) || [''])[0].toLowerCase();

  /* ================= other languages ================= */
  /* the words of the glossary in the reader's language, longest first; Chinese, Japanese and Korean words are found without spaces around them */
  let TR = null; const await0 = t => { const M = new Map(); t.forEach(x => { [x.n, x.n.replace(/\s*\(.*?\)/, '')].concat(x.a.slice(0, 2)).forEach(w => { const o = LANG.t(w); if (o === w || o.length < 2) return; const k = o.replace(/\s*[(（].*?[)）]/g, '').trim().toLowerCase(); if (k.length > 1 && !M.has(k)) M.set(k, x); }); }); if (!M.size) return; const L = [...M.keys()].sort((a, b) => b.length - a.length).map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')), tight = /^(zh|ja|ko)$/.test(LANG.cur); TR = { M, rx: new RegExp(tight ? L.filter(w => w.length > 2 || LANG.cur !== 'ja').join('|') : `(?<![\\p{L}\\p{N}])(?:${L.join('|')})(?![\\p{L}\\p{N}])`, 'giu') }; };
  function hitsIn(s, m) { const out = []; TR.rx.lastIndex = 0; let q; while ((q = TR.rx.exec(s))) { const x = TR.M.get(q[0].toLowerCase()); if (x && !(x.own && x.own !== m)) out.push([q.index, q.index + q[0].length, x.i]); } return out; }

  /* ================= loading ================= */
  function load() {
    return gp || (gp = Promise.all([get('glossary.json'), window.LANG ? LANG.more('gloss') : null]).then(([j]) => {
      const t = j.t.map((r, i) => ({ i, n: r[0], m: r[1], g: r[2], a: r[3].map(x => x.replace(/^\*/, '')), d: r[4], w: r[5], r: r[6], wp: r[7] || '' })), by = new Map(), F = new Map();
      t.forEach(x => { const k = norm(x.n); if (k && !by.has(k)) by.set(k, x.i); }); t.forEach(x => { [x.n.replace(/\s*\(.*?\)/, '')].concat(x.a).forEach(w => { const k = norm(w); if (k && !by.has(k)) by.set(k, x.i); }); });
      j.k.forEach(([w, i, own, ac]) => { const f = first(w); if (!F.has(f)) F.set(f, []); F.get(f).push({ w, i, own, ac, l: w.length }); }); F.forEach(L => L.sort((a, b) => b.l - a.l));
      if (window.LANG && LANG.on) await0(t);
      return (G = { t, by, F, x: j.x.map(([m, rx, tt, s]) => ({ m, rx: new RegExp(rx), t: tt, s })), p: j.p || {} });
    }).catch(e => { gp = null; throw e; }));
  }
  function lessons() {
    return vp || (vp = Promise.all([get('lessons.json'), load(), window.VID ? VID.load().catch(() => null) : null]).then(([j, , n]) => {
      const bad = new Set((n && n.bad) || []), l = j.l.filter(r => !bad.has(r[0])).map(([id, m, t, c, tt, core, dur]) => ({ id, m: m.split(' '), t, ch: j.ch[c] || c, terms: tt, core, dur, k: 'lesson' })), byT = new Map(); l.forEach(x => x.terms.forEach((q, n_) => { if (!byT.has(q)) byT.set(q, []); byT.get(q).push([x, n_]); }));
      byT.forEach((L, q) => byT.set(q, L.sort((a, b) => (a[1] - b[1]) || (b[0].core - a[0].core) || ((a[0].dur || 600) - (b[0].dur || 600))).map(x => x[0]))); return (V = { l, by: new Map(l.map(x => [x.id, x])), byT });
    }).catch(e => { vp = null; throw e; }));
  }
  /* what the narrator says about each number (tell.txt), for the films and for the box on a measure's page */
  let tp = null, TL = null; const tells = () => tp || (tp = get('tell.json').then(j => { for (const m in j.m) j.m[m].forEach(e => { e.rx = new RegExp(e.r, 'i'); }); return (TL = j); }).catch(e => { tp = null; throw e; })), tell = (m, n) => TL ? (TL.m[m] || []).concat(TL.m['*'] || []).find(e => e.rx.test(n)) || null : null;
  /* the short list of every measure and its latest value */
  const live = () => hp || (hp = fetch(DATA() + 'hub-s.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject(new Error(r.status))).then(j => { H = []; for (const m in j.m) j.m[m].forEach(r => H.push({ id: m + '.' + r[0], m, n: r[1], v: r[3], d: r[4], c: r[5], y: r[6], w: r[7] })); return H; }).catch(e => { hp = null; throw e; }));

  /* ================= what a measure means ================= */
  const MC = new Map();
  function metric(m, name) { if (!G) return null; const k = m + '|' + name; if (MC.has(k)) return MC.get(k); let o = null; for (const r of G.x) { if (r.m !== m && r.m !== '*') continue; const q = r.rx.exec(name); if (q) { o = { t: r.t, s: r.s.replace(/\$1(?!\d)/g, q[1] || ''), any: r.m === '*' }; break; } } MC.set(k, o); return o; }
  const UNIT = u => { let q; if (!u) return ''; if ((q = /^(\d{4}(?:–\d\d(?:\d\d)?)?) = 100/.exec(u))) return `100 is the average of ${q[1]}.`; if (/^\$\/mt|^\$\/t$/.test(u)) return 'The price is for one metric ton.'; if (u === 'ppm') return 'Parts per million: out of a million molecules of air, how many are this gas.'; if (u === 'ppb') return 'Parts per billion: out of a billion molecules of air, how many are this gas.'; if (/PPP|intl/.test(u)) return 'In dollars that buy the same in every country.'; if (/std/.test(u)) return 'Counted in standard deviations from the average.'; return ''; };
  const chip = i => { const t = G.t[i]; return `<button type="button" class="gl-c" data-gl="${i}" style="${SUITE.vars(modOf(t.m))}">${esc(t.n)}</button>`; };
  /* a card for a measure's own page and its drawer; empty until the glossary is here, then filled in place. With a script for it: what it is,
     today's figure in a plain sentence, how to read the line, why it matters, and the film. o.id: the measure, such as econ.UNRATE. o.key and
     o.film: its name in the scripts and its film, where they differ (Sports Lab) */
  function what(m, name, u, o = {}) {
    const flat = s => esc(s.replace(/ \/ /g, ' ')), part = (h, s) => s ? `<div><h4>${h}</h4><p>${s}</p></div>` : '';
    const inner = () => { const q = metric(m, name) || { t: [], s: '' }, t = tell(m, o.key || name), e = o.id && H ? H.find(x => x.id === o.id) : null; if (o.only ? !t : !q.s && !t) return ''; const L = V && q.t.map(i => (V.byT.get(i) || [])[0]).filter((x, i, a) => x && a.indexOf(x) === i).slice(0, 1); return `<h3>What it means</h3><p>${t ? flat(t.hook) : esc(q.s)}${UNIT(u) ? ' ' + esc(UNIT(u)) : ''}</p>${t ? `<div class="gl-3">${part('Right now', e && e.w ? esc(e.w) : '')}${part('How to read the line', flat(t.read))}${part('Why it matters', flat(t.why).replace(/^Why care\? (.)/, (_, c) => c.toUpperCase()))}</div>` : ''}<div class="gl-cs">${t && e && e.w ? `<button type="button" class="ag-btn sm" data-reels="${m}" data-reelat="d:${esc(o.film || o.id)}">${SUITE.ui('play')}Watch it explained</button>` : ''}${q.t.map(chip).join('')}</div>${L && L.length && window.VID ? `<div class="gl-l">${L.map(x => VID.row(x)).join('')}</div>` : ''}`; };
    const id = K.uid('glw'), need = [!G || !V ? lessons() : 0, TL ? 0 : tells(), o.id && !H ? live() : 0].filter(Boolean); if (need.length) Promise.allSettled(need).then(() => { const el = document.getElementById(id); if (el) { el.innerHTML = inner(); el.hidden = !el.innerHTML; } }); const h = G ? inner() : ''; return `<section class="gl-what ${o.cls || ''}" id="${id}"${h || !G ? '' : ' hidden'} data-nogl>${h}</section>`;
  }

  /* the same for a measure known only by its id */
  function whatId(m, id, o = {}) { const k = K.uid('glx'), put_ = () => { const el = document.getElementById(k), e = H && H.find(x => x.id === m + '.' + id); if (!el) return; if (e) el.outerHTML = what(m, e.n, '', Object.assign({ id: m + '.' + id }, o)); else el.remove(); }; live().then(put_, put_); return `<div id="${k}"></div>`; }

  /* ================= underlining ================= */
  let on = true; try { on = localStorage.getItem('atlas-gl') !== 'off'; } catch (e) { /* storage blocked */ }
  const SKIP = (CFS.glSkip ? CFS.glSkip + ',' : '') + 'a,button,svg,input,select,textarea,label,summary,h1,h2,h3,h4,h5,th,td,nav,.gl-t,[data-nogl],.kx-news,.kx-n-list,.chart,.legend,.map,.tile,.ag-rd,.src,.rl,.dk,.vt,.ag-hero,.ag-top,.ag-dock,.foot,.hm,.rgs,[role="button"],[data-act],[data-asset],[data-country],[data-series],.kx-search,.ag-reads,.loading,.meta,.sugg,.eng,.hb-bar,output,.gl-d,.px3d,.pl-b,.pl-f,.st-l,.nx';
  const CARD = '.card,.callout,.sec-h,.msg,.pcard,.gl-ok,section,article', done = new WeakSet();
  function hits(s, m) {   // every term in a stretch of text: [start, end, term]
    const out = []; if (!G) return out; if (TR) return hitsIn(s, m); WORD.lastIndex = 0; let q, end = 0; const lo = s.toLowerCase();
    while ((q = WORD.exec(s))) { if (q.index < end) continue; const L = G.F.get(q[0].toLowerCase()) || (q[0].length > 3 && /s$/i.test(q[0]) ? G.F.get(q[0].slice(0, -1).toLowerCase()) : null); if (!L) continue; const at = q.index;
      for (const c of L) { if (c.own && c.own !== 'all' && c.own !== m) continue; if (!(c.ac ? s.startsWith(c.w, at) : lo.startsWith(c.w, at))) continue; let e = at + c.l; if (!c.ac && /[a-z]$/.test(c.w) && s[e] === 's' && !/[A-Za-z0-9]/.test(s[e + 1] || '')) e++; if (/[A-Za-z0-9]/.test(s[e] || '') || (s[e] === '-' && /[a-z]/i.test(s[e + 1] || ''))) continue; if (at && /[\w$€£.,\-]/.test(s[at - 1]) && s[at - 1] !== '.') continue; out.push([at, e, c.i]); end = e; break; } }
    return out;
  }
  function scan(root, m) {
    if (!G || !on || !root) return; const W = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => done.has(n) || n.nodeValue.length < (TR ? 6 : 14) || !(TR ? /\p{L}{2}/u : /[a-z]{3}/).test(n.nodeValue) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }), T = []; while (W.nextNode()) T.push(W.currentNode);
    for (const n of T) {
      done.add(n); const p = n.parentElement; if (!p || p.closest(SKIP)) continue; const box = p.closest(CARD) || root, had = [...box.querySelectorAll('.gl-t')]; if (had.length >= 4) continue; const used = new Set(had.map(x => +x.dataset.gl)), A = hits(n.nodeValue, m).filter(h => !used.has(h[2]) && used.size < 4 && used.add(h[2])); if (!A.length) continue;
      const f = document.createDocumentFragment(); let at = 0; for (const [a, b, i] of A) { if (a > at) { const t = document.createTextNode(n.nodeValue.slice(at, a)); done.add(t); f.append(t); } const s = document.createElement('span'); s.className = 'gl-t'; s.dataset.gl = i; s.tabIndex = 0; s.setAttribute('role', 'button'); s.setAttribute('aria-label', `${n.nodeValue.slice(a, b)}: what it means`); s.textContent = n.nodeValue.slice(a, b); f.append(s); at = b; } if (at < n.nodeValue.length) { const t = document.createTextNode(n.nodeValue.slice(at)); done.add(t); f.append(t); } n.replaceWith(f);
    }
  }
  /* a question mark beside a heading that names a term */
  function heads(root, m) {
    if (!G || !root) return; root.querySelectorAll('.card .head h3:not([data-glh]),.sec-h h2:not([data-glh])').forEach(h => { h.dataset.glh = 1; if (h.closest('[data-nogl],.kx-news')) return; const q = hits(h.textContent, m)[0]; if (!q) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'gl-q'; b.dataset.gl = q[2]; b.setAttribute('aria-label', 'What it means: ' + G.t[q[2]].n); b.title = 'What it means'; b.innerHTML = SUITE.ui('help'); h.append(' ', b); });
  }
  let qd = 0; const cur = () => { const x = CFS.lm && CFS.lm(); if (x) return x; const k = SUITE.cur; return k === 'hub' || k === 'learn' || k === 'home' ? '' : k; };
  function paint() { clearTimeout(qd); qd = setTimeout(() => { const go = () => { const m = cur(); ['main', 'drawer', 'chatMsgs'].concat((CFS.plain || {}).panel || []).forEach(id => { const r = document.getElementById(id); if (r && !r.hidden) { scan(r, m); if (id === 'main') heads(r, m); } }); }; window.requestIdleCallback ? requestIdleCallback(go, { timeout: 900 }) : go(); }, 260); }
  function watch() { if (!window.MutationObserver) return; new MutationObserver(L => { for (const q of L) { const t = q.target; if (t.nodeType === 1 && t.closest && t.closest('#main,#drawer,#chatMsgs' + ((CFS.plain || {}).panel ? ',#' + CFS.plain.panel : '')) && !t.closest('.gl-t')) { paint(); return; } } }).observe(document.body, { childList: true, subtree: true }); paint(); }
  function toggle(v) { on = v == null ? !on : v; try { localStorage.setItem('atlas-gl', on ? 'on' : 'off'); } catch (e) { /* storage blocked */ } document.documentElement.classList.toggle('gl-off', !on); if (on) paint(); return on; }

  /* ================= the definition ================= */
  let pop = null, trail = [];
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-glsay]'); if (!b || !G) return; e.preventDefault(); e.stopPropagation(); const t = G.t[+b.dataset.glsay]; PLAIN.speak(b, [t.d, t.w]); }, true);
  /* the live figures that show a word best */
  function best(i, n = 2) { if (!H || !G) return []; const p = (G.p[i] || []).map(([m, q]) => H.find(e => e.m === m && e.n === q)).filter(Boolean); if (p.length) return p.slice(0, n); const m = cur(); return H.filter(e => { const q = metric(e.m, e.n); return q && !q.any && q.t[0] === i; }).sort((a, b) => ((b.m === m) - (a.m === m)) || (a.y - b.y)).slice(0, n); }
  const since = e => `${e.c ? (/^world/.test(e.c) ? 'World' : 'The country in the middle') : ''}${e.c && e.d ? ', ' : ''}${e.d ? `${/^[+−-]?0(\.0\d*)?( ?(pts|%))?$/.test(e.d) ? 'little changed' : e.d} ${e.c ? 'in ten years' : 'in a year'}` : ''}`;
  function liveRow(i) {
    const L = best(i); if (!L.length) return '';
    return `<div class="gl-now"><h4>Right now</h4>${L.map(e => `<a class="gl-n" href="${esc(SUITE.url('hub', { at: e.id }))}"${SUITE.ext()}><span>${esc(e.n)}</span><b>${esc(e.v)}</b>${since(e) ? `<small>${esc(since(e))}</small>` : ''}</a>`).join('')}</div>`;
  }
  function body(i, o = {}) {
    const t = G.t[i], L = V ? (V.byT.get(i) || []).slice(0, o.full ? 3 : 1) : [], k = known(t.n), f = window.REELS && REELS.has && REELS.has(t.n);
    return `<div class="gl-d" style="${SUITE.vars(modOf(t.m))}">${trail.length > 1 ? `<button type="button" class="gl-b" data-gla="back">${SUITE.ui('left')}${esc(G.t[trail[trail.length - 2]].n)}</button>` : ''}
      <div class="gl-h"><h3>${esc(t.n)}</h3><a class="gl-m" href="${esc(SUITE.url('learn', { at: 'term-' + i }))}"${SUITE.ext()}>${SUITE.icon(modOf(t.m))}${esc(NAMES[t.m] || SUITE.get(t.m).name)}</a></div>
      <p class="gl-p">${esc(t.d)}</p>${t.w ? `<p class="gl-w">${esc(t.w)}</p>` : ''}<button type="button" class="pl-l gl-s" data-glsay="${i}">${SUITE.ui('sound')}<span>Listen</span></button>${liveRow(i)}
      ${L.length || f ? `<div class="gl-l"><h4>Watch</h4>${f ? `<button type="button" class="vd-r" data-gla="film" data-i="${i}"><span class="vd-t film" style="${SUITE.vars(modOf(t.m))}">${SUITE.pic(modOf(t.m), { sizes: '130px' })}${SUITE.ui('play')}</span><span class="vd-x"><b>${esc(t.n)} in about a minute</b><small>${esc(SUITE.CF.explainer || 'Atlas explainer')}</small></span></button>` : ''}${window.VID ? L.map(x => VID.row(x)).join('') : ''}</div>` : ''}
      ${t.wp ? `<div class="gl-rd"><h4>Read more</h4><button type="button" class="gl-wk" data-wiki="${esc(t.wp)}" data-n="${esc(t.n.replace(/ \(.*\)/, ''))}">${SUITE.ui('book')}<span><b translate="no">${esc(t.wp)}</b><small>The Wikipedia article, right here</small></span></button></div>` : ''}
      ${t.r.length ? `<div class="gl-rl"><h4>Related</h4><div class="gl-cs">${t.r.map(chip).join('')}</div></div>` : ''}
      <div class="gl-f"><button type="button" class="ag-btn sm" data-ask="${esc(`What is ${/^[A-Z]{2,}|^(The|Moore|Sen|Bayes|Mann|Alz)/.test(t.n) ? t.n : t.n.toLowerCase()}, and what does it say right now?`)}" data-shut>${SUITE.face('sm')}${esc(GUIDE.ask)}</button><button type="button" class="ag-btn sm${k ? ' on' : ''}" data-gla="know" data-i="${i}" aria-pressed="${k}">${SUITE.ui('check')}${k ? 'You know this' : 'I know this'}</button><button type="button" class="ag-btn sm" data-gla="off">${on ? 'Stop underlining terms' : 'Underline terms on pages'}</button></div></div>`;
  }
  const fine = () => matchMedia('(min-width:761px) and (hover:hover)').matches;
  function shut() { if (pop) { pop.remove(); pop = null; } trail = []; }
  function open(i, anchor) {
    if (!G) { load().then(() => open(i, anchor)); return; } if (typeof i === 'string') { const q = G.by.get(norm(i)); if (q == null) return; i = q; } trail.push(i); if (trail.length > 12) trail.shift(); saw(G.t[i].n);
    const show = () => { const h = body(i); if (pop) { pop.innerHTML = h + X; place(anchor); return; } const s = document.querySelector('.ag-sheet.gl .ag-sb'); if (s) { s.innerHTML = h; s.scrollTop = 0; return; }
      if (fine() && anchor && !document.querySelector('.dk,.vt.on:not(.mini)')) { pop = document.createElement('div'); pop.className = 'gl-pop glass'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Definition'); pop.innerHTML = h + X; document.body.appendChild(pop); place(anchor); pop.querySelector('.gl-x').focus({ preventScroll: true }); } else SUITE.sheet(h, { label: 'Definition', cls: 'gl over' }); };
    const X = `<button type="button" class="ag-ib gl-x" data-gla="shut" aria-label="Close">${SUITE.ui('x')}</button>`; show(); if (window.HAPTIC) HAPTIC.tick();
    Promise.allSettled([lessons(), live()]).then(() => { if (trail[trail.length - 1] === i && (pop || document.querySelector('.ag-sheet.gl'))) show(); });
  }
  let anc = null; function place(a) { if (a && a.isConnected !== false) anc = a; if (!pop || !anc) return; const r = anc.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, top = r.bottom + 10 + h > innerHeight - 10 && r.top - 10 - h > 70 ? r.top - 10 - h : Math.max(70, Math.min(innerHeight - h - 10, r.bottom + 10)); pop.style.left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2)) + 'px'; pop.style.top = top + 'px'; }

  /* ================= what this device has learned ================= */
  const KEY = (CFS.ns || 'atlas') + '-learn'; let P = null; const st = () => { if (!P) { try { P = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { P = {}; } P.t = P.t || {}; P.w = P.w || {}; P.s = P.s || {}; P.q = P.q || { r: 0, n: 0 }; P.d = P.d || []; } return P; }, put = () => { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* storage blocked */ } document.dispatchEvent(new CustomEvent('atlas:learn')); };
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; }, active = () => { const s = st(), t = today(); if (s.d[s.d.length - 1] !== t) { s.d.push(t); s.d = s.d.slice(-400); } };
  const known = n => (st().t[n] || 0) >= 2, level = n => st().t[n] || 0;
  function grade(n, v) { active(); st().t[n] = v; put(); } function saw(n) { const s = st(); if (!s.s[n]) { s.s[n] = 1; put(); } } function watched(id) { active(); st().w[id] = Date.now(); put(); } const seen = id => !!st().w[id];
  function score(ok) { active(); st().q.n++; if (ok) st().q.r++; put(); }
  score.save = put;
  function streak() { const D = new Set(st().d), d = new Date(); let n = 0; const f = q => `${q.getFullYear()}-${String(q.getMonth() + 1).padStart(2, '0')}-${String(q.getDate()).padStart(2, '0')}`; if (!D.has(f(d))) d.setDate(d.getDate() - 1); while (D.has(f(d))) { n++; d.setDate(d.getDate() - 1); } return n; }

  /* ================= finding a term by name ================= */
  function find(q) {
    if (!G) return null; let s = norm(q).replace(/^(the|a|an) /, ''); if (!s) return null; for (const w of [s, s.replace(/s$/, ''), s.replace(/ies$/, 'y'), s + 's', s.replace(/ rates?$/, ''), s + ' rate']) if (G.by.has(w)) return G.by.get(w);
    let b = null; for (const [k, i] of G.by) if (k.length > 3 && s.length > 3 && (k.startsWith(s) || (' ' + s + ' ').includes(' ' + k + ' '))) { const sc = Math.min(k.length, s.length) / Math.max(k.length, s.length); if (!b || sc > b[0]) b = [sc, i]; } return b && b[0] > 0.45 ? b[1] : null;
  }
  const search = q => { const s = norm(q); if (!s || !G) return []; const T = s.split(' '); return G.t.map(t => { const n = norm(t.n), a = t.a.map(norm); let k = n === s || a.includes(s) ? 100 : n.startsWith(s) ? 80 : a.some(x => x.startsWith(s)) ? 70 : (' ' + n).includes(' ' + s) ? 60 : T.every(w => n.includes(w)) ? 50 : s.length > 2 && T.every(w => norm(t.d).includes(w)) ? 20 : 0; return [k, t]; }).filter(x => x[0]).sort((a, b) => b[0] - a[0] || a[1].n.localeCompare(b[1].n)).map(x => x[1]); };
  /* entries for the search box of any page */
  let EN = null; function entries() { if (!G) return []; if (EN && EN.v === !!V) return EN.l; const l = G.t.map(t => ({ id: 'g:' + t.i, kind: 'Term', title: t.n, sub: t.d.length > 96 ? t.d.slice(0, 94).replace(/ \S*$/, '') + '…' : t.d, kw: t.a.join(' '), iconHTML: SUITE.ui('book'), boost: -3, go: () => open(t.i) })); if (V && window.VID) V.l.forEach(x => l.push({ id: 'v:' + x.id, kind: 'Lesson', title: x.t, sub: x.ch + (x.dur ? ', ' + VID.time(x.dur) : ''), kw: x.terms.map(i => G.t[i].n).join(' ') + ' video lesson', iconHTML: SUITE.ui('video'), boost: -8, go: () => VID.open(x) })); EN = { v: !!V, l }; return l; }

  /* ================= answers for Mercator ================= */
  const ASK = /^\s*(?:hey |hi |hello |ok |okay |please )*(?:mercator[, ]+)?(?:can you |could you |would you )?(?:please )?(?:tell me |explain (?:to me )?|define |what(?:'s|’s| is| are| does| do)? |whats |meaning of |definition of |describe )(?:the (?:meaning|definition) of |what )?(.+?)(?: mean| means| stand for| is| are)?(?: in (?:simple|plain) (?:words|english|terms))?\s*[?.!]*\s*$/i, SEE = /\b(videos?|lessons?|watch|clips?|courses?|teach me|learn(?: about)?|show me how)\b/i;
  const lessonHTML = L => window.VID && L.length ? `<div class="gl-l in">${L.map(x => VID.row(x)).join('')}</div>` : '';
  async function answer(q) {   // null: not a question about words or lessons
    const see = SEE.test(q), m = ASK.exec(q); if (!see && !m) return null; try { await load(); } catch (e) { return null; } await Promise.allSettled([lessons(), live()]);
    if (see) {
      const s = norm(q).replace(/\b(can|could|you|please|show|me|a|an|the|some|any|find|give|play|open|videos?|lessons?|watch|clips?|courses?|teach|learn|about|on|for|of|how|to|i|want|would|like|is|are|there|do|have|explaining|that|explains?|good)\b/g, ' ').replace(/\s+/g, ' ').trim(), i = s ? find(s) : null, T = s.split(' ').filter(w => w.length > 2); if (!V) return null;
      let L = i != null ? (V.byT.get(i) || []).slice() : []; if (s) V.l.map(x => [T.filter(w => norm(x.t).includes(w)).length, x]).filter(x => x[0] && x[0] >= Math.min(2, T.length)).sort((a, b) => b[0] - a[0]).forEach(x => { if (!L.includes(x[1])) L.push(x[1]); }); if (!s) L = V.l.filter(x => x.core && (!cur() || x.m.includes(cur()))).slice(0, 4); if (!L.length) return null;
      return { html: `<p>${s ? `Here is what the library has on <b>${esc(i != null ? G.t[i].n.toLowerCase() : s)}</b>.` : 'Good places to start.'} They play right here.</p>${lessonHTML(L.slice(0, 4))}${i != null ? `<div class="gl-cs">${chip(i)}</div>` : ''}`, follow: i != null ? [`What is ${G.t[i].n}?`] : [] };
    }
    const w = m[1].replace(/^(?:a|an|the) /i, '').trim(), k = norm(w); if (k.split(' ').length > 6 || /\b(right now|today|now|latest|current|currently|this (?:year|month|week)|in 20\d\d|going to|will|should|happening|biggest|most|highest|lowest|risk of|chance|odds|forecast for|outlook|doing)\b/.test(k)) return null;
    let i = null; for (const x of [k, k.replace(/s$/, ''), k.replace(/ies$/, 'y'), k + ' rate']) if (G.by.has(x)) { i = G.by.get(x); break; } if (i == null) return null; const t = G.t[i], L = V ? (V.byT.get(i) || []).slice(0, 2) : []; saw(t.n);
    return { html: `<p><b>${esc(t.n)}.</b> ${esc(t.d)}</p>${t.w ? `<p>${esc(t.w)}</p>` : ''}${liveRow(i)}${lessonHTML(L)}${t.r.length ? `<div class="gl-cs">${t.r.slice(0, 5).map(chip).join('')}</div>` : ''}`, follow: t.r.slice(0, 2).map(r => `What is ${G.t[r].n}?`).concat([`Show me a video about ${t.n}`]) };
  }
  /* the same two abilities as tools for Claude */
  const tools = () => [
    { name: 'define_term', description: 'The site\'s glossary: a plain-language definition of an economic, financial, scientific, political or statistical term, why it matters and related terms. Use it whenever the user asks what a word means.', inputSchema: { type: 'object', properties: { term: { type: 'string' } }, required: ['term'] }, execute: async a => { await load(); const i = find(a.term); if (i == null) return 'Not in the glossary. Close matches: ' + search(a.term).slice(0, 6).map(t => t.n).join('; '); const t = G.t[i]; return JSON.stringify({ term: t.n, definition: t.d, matters: t.w, related: t.r.map(r => G.t[r].n) }); } },
    { name: 'find_lessons', description: 'Video lessons in the Atlas library (Khan Academy, CrashCourse, TED-Ed, central banks, NASA and others) on a topic. Returns titles and publishers; the user can open them under Learn.', inputSchema: { type: 'object', properties: { topic: { type: 'string' } }, required: ['topic'] }, execute: async a => { await lessons(); const i = find(a.topic), s = norm(a.topic).split(' '), L = (i != null ? V.byT.get(i) || [] : []).concat(V.l.filter(x => s.some(w => w.length > 3 && norm(x.t).includes(w)))); return JSON.stringify([...new Set(L)].slice(0, 6).map(x => ({ title: x.t, from: x.ch, minutes: x.dur ? Math.round(x.dur / 60) : null }))) || 'Nothing on that.'; } }];

  /* ================= wiring ================= */
  function bind() {
    document.documentElement.classList.toggle('gl-off', !on);
    document.addEventListener('click', e => {
      const a = e.target.closest('[data-gla]'); if (a) { e.preventDefault(); e.stopPropagation(); const n = a.dataset.gla; if (n === 'shut') { const b = anc; shut(); if (b && b.focus) b.focus({ preventScroll: true }); } else if (n === 'back') { trail.pop(); const i = trail.pop(); open(i); } else if (n === 'off') { toggle(); const i = trail.pop(); if (i != null) open(i); } else if (n === 'know') { const t = G.t[+a.dataset.i]; grade(t.n, known(t.n) ? 0 : 3); const i = trail.pop(); if (i != null) open(i); } else if (n === 'film') { const i = +a.dataset.i; shut(); SUITE.closeSheet(); REELS.concept(G.t[i].n); } return; }
      const g = e.target.closest('[data-gl]'); if (g) { e.preventDefault(); e.stopPropagation(); if (!pop && !document.querySelector('.ag-sheet.gl')) trail = []; else if (!g.closest('.gl-pop,.ag-sheet.gl')) { shut(); } open(+g.dataset.gl, g.closest('.gl-pop') ? null : g); return; } if (pop && !e.target.closest('.gl-pop')) shut(); if (pop && e.target.closest('.gl-pop [data-ask],.gl-pop a')) shut();
    }, true);
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && pop) { e.stopPropagation(); const b = anc; shut(); if (b && b.focus) b.focus({ preventScroll: true }); } if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('gl-t')) { e.preventDefault(); e.target.click(); } }, true);
    addEventListener('scroll', () => { if (pop) place(); }, { passive: true }); addEventListener('resize', () => place()); let tip = 0;
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) { document.addEventListener('mouseover', e => { const t = e.target.closest && e.target.closest('.gl-t'); clearTimeout(tip); if (!t || !G || pop) return; tip = setTimeout(() => { const x = G.t[+t.dataset.gl]; K.tip.show(`<b>${esc(x.n)}</b><div class="gl-tip">${esc(x.d)}</div>`, e); }, 260); }); document.addEventListener('mouseout', e => { if (e.target.closest && e.target.closest('.gl-t')) { clearTimeout(tip); K.tip.hide(); } }); }
    const go = () => load().then(watch).catch(() => { }); (document.readyState === 'complete' ? Promise.resolve() : new Promise(r => addEventListener('load', r, { once: true }))).then(() => setTimeout(go, 700));
  }
  if (typeof document !== 'undefined' && document.addEventListener && typeof window !== 'undefined' && window.fetch) bind();
  /* terms used in a longer text, most used first: for the end of a news article, whose own text is never changed */
  function inText(s, n = 6) { const c = new Map(); hits(s, '').forEach(h => c.set(h[2], (c.get(h[2]) || 0) + 1)); return [...c].sort((a, b) => b[1] - a[1]).slice(0, n).map(x => x[0]); }
  return { load, lessons, live, tells, tell, metric, best, since, what, whatId, open, find, search, entries, answer, tools, chip, toggle, paint, hits, inText, known, level, grade, saw, watched, seen, score, streak, norm, get on() { return on; }, get G() { return G; }, get V() { return V; }, get H() { return H; }, get state() { return st(); }, NAMES, modOf, shut };
})();
window.LEARN = LEARN;
