/* Probable Atlas · plain words. Every card, chart and number gets a sentence anyone can follow, a simpler heading where the page's own is a
   technical one, and "How to read this", which opens how the chart works, why it matters and the exact original description. Nothing is
   taken away: the page's own words move into that panel and its own heading stays beside the simple one. The sentences live in
   source/learn/plain; build_plain.py checks them and puts each page's set at the top of that page's script. The menu switches between
   simple words, everything open, and the original wording. The start box at the top of each subject comes from the same files. */
const PLAIN = (() => {
  const esc = K.esc, KEY = 'atlas-plain'; let P = null, BOOK = {}, mode = 'simple', want = 0; const opened = new Set(), back = new Map();
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } };
  if (['simple', 'all', 'off'].includes(get(KEY))) mode = get(KEY); const flag = () => document.documentElement.classList.toggle('pl-off', mode === 'off'); if (typeof document !== 'undefined' && document.documentElement) flag();
  /* a heading as it appears in a link: letters only, so next year's heading still matches */
  const slug = s => String(s || '').toLowerCase().replace(/[$'’]/g, '').replace(/[^a-z]+/g, '-').replace(/^-+|-+$/g, '');
  const squeeze = s => String(s || '').replace(/\s+/g, ' ').trim(), own = h => squeeze([...h.childNodes].filter(n => n.nodeType === 3 || (n.nodeType === 1 && !n.matches('button,.gl-q,.badge'))).map(n => n.textContent).join('')), title = h => h.dataset.was || (window.LANG && LANG.orig(h)) || own(h);
  const rows = L => L.map(r => ({ tab: r[0], rx: r[1][0] === '/' && r[1].length > 2 && r[1].endsWith('/') ? new RegExp(r[1].slice(1, -1)) : null, s: r[1].toLowerCase(), r }));
  const data = j => { P = { h: rows(j.h), t: rows(j.t), a: rows(j.a || []), c: rows(j.c || []), k: rows(j.k || []), v: rows(j.v || []), s: j.s || {} }; }, book = j => { BOOK = j; };
  /* the best rule for a text: this tab's own first, then the shared ones; any tab at all inside a side panel */
  function find(L, tab, text) { const t = squeeze(text), lo = t.toLowerCase(); let any = null; for (const x of L) { if (tab && x.tab !== tab && x.tab !== '*') continue; const q = x.rx ? x.rx.exec(t) : x.s === lo ? [t] : null; if (!q) continue; if (!tab || x.tab === tab) return [x.r, q]; any = any || [x.r, q]; } return any; }

  const put_ = (s, q) => q && q.length > 1 ? s.replace(/\$(\d)(?![\d,])/g, (_, i) => q[i] || '') : s;   /* $1 is a part of the heading only where the pattern has one; elsewhere it is a dollar */

  /* ---------- numbers inside a sentence ---------- */
  const num = s => { const m = /([−-]?)\s*\$?\s*(\d[\d,]*\.?\d*|\.\d+)/.exec(String(s)); return m ? (m[1] ? -1 : 1) * parseFloat(m[2].replace(/,/g, '')) : null; };
  const whole = v => { const r = Math.round(v); return r ? String(r) : String(+v.toFixed(1)); }, cents = v => Number.isInteger(v) ? String(v) : v.toFixed(2);
  const mort = r => { const i = r / 1200, n = 360; return Math.round(300000 * i / (1 - Math.pow(1 + i, -n)) / 10 * 10).toLocaleString('en-US'); };   /* 30 years, $300,000 */
  function fill(t, v) {
    let bad = false; const s = t.replace(/\{\?n([<>])(-?[\d.]+):([^|}]*)\|([^}]*)\}/g, (_, o, b, y, z) => v == null ? '' : (o === '<' ? v < +b : v > +b) ? y : z).replace(/\{([^}]+)\}/g, (_, e) => {
      if (v == null) { bad = true; return ''; } let q; if (e === 'n') return whole(v); if (e === 'n1') return String(v); if (e === 'mort') return mort(v); if ((q = /^(\d+)\+n$/.exec(e))) return cents(+(+q[1] + v).toFixed(2)); if ((q = /^(\d+)%n$/.exec(e))) return Math.round(Math.abs(v) / 100 * +q[1]).toLocaleString('en-US'); bad = true; return '';
    }); return bad ? '' : squeeze(s);
  }

  /* ---------- how to use each kind of chart ---------- */
  const fine = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
  /* what the sentence above has already said is not said again */
  const said = (how, w) => new RegExp(`\\b(tap|click|point|drag|move|slide|press)\\b[^.]*\\b${w}`, 'i').test(how);
  function touch(card, how = '') {
    const T = new Set(); card.querySelectorAll('.chart[data-cid]').forEach(c => { const r = C.REG.get(c.dataset.cid); if (r) T.add(r.type); }); if (card.querySelector('.hbars')) T.add('hbars'); if (card.querySelector('table.tbl')) T.add('table'); if (card.querySelector('input[type=range][data-range],input[type=range][data-wi]')) T.add('slider'); const m = fine(), o = [];
    if (T.has('line') && !said(how, 'line')) o.push(m ? 'Move the mouse along the lines to see the number for any date.' : 'Slide a finger along the lines to see the number for any date.');
    if (T.has('map') && !said(how, 'country')) o.push(m ? 'Point at a country to see its number. Click it for its own page.' : 'Tap a country to see its number.');
    if (T.has('scatter') && !said(how, 'dot')) o.push(m ? 'Point at a dot to see its name.' : 'Tap a dot to see its name.'); if (T.has('bars') && !said(how, 'bar')) o.push(m ? 'Point at a bar to see its exact number.' : 'Tap a bar to see its exact number.');
    if (T.has('hbars') && !T.has('bars')) o.push('A longer bar means a bigger number.'); if (T.has('table') && !said(how, '(heading|column)')) o.push(`${m ? 'Click' : 'Tap'} a column heading to sort the table.`); if (T.has('slider') && !said(how, 'slider')) o.push('Move a slider and the answer changes right away.'); return o.slice(0, 3).join(' ');
  }

  /* ---------- the sentence under a heading, and the panel behind it ---------- */
  const X = SUITE.CF.plain || {}, place = () => SUITE.tab || '', key = h => `${SUITE.cur}|${place()}|${slug(title(h))}`;
  const SKIP = (X.skip ? X.skip + ',' : '') + '[data-nogl],.kx-news,.kx-n-list,.gl-d,.gl-what,.pl-x,.st0,.lu-q,.pcard,.tl,.reco,.lw,.vs,.rs,.nx,.hb-one,.ag-hero';
  function part(hd, html, cls = '') { return html ? `<div class="${cls}"><h4>${hd}</h4>${html}</div>` : ''; }
  function dress(h, hit) {
    const [r, q] = hit, sub = s => put_(s, q), sec = h.tagName === 'H2', was = own(h); let nice = r[5] ? sub(r[5]) : ''; if (nice.toLowerCase() === was.toLowerCase()) nice = ''; const what = sub(r[2]), how = sub(r[3]), why = sub(r[4]);
    const note = X.note && h.closest('.sp') ? X.note(h) : sec ? (h.nextElementSibling && h.nextElementSibling.tagName === 'P' ? h.nextElementSibling : null) : h.parentElement.querySelector(':scope > .note'), card = h.closest('.card,.rg'), act = !sec && card && h.tagName !== 'H4' ? touch(card, how) : '', full = note && squeeze(note.textContent), id = K.uid('pl'), k = key(h), on = mode === 'all' || opened.has(k);
    const b = document.createElement('div'); b.className = 'pl' + (sec ? ' sec' : ''); const more = how || why || full || act;
    b.innerHTML = `${nice ? `<p class="pl-n">${esc(was)}</p>` : ''}<p class="pl-s">${esc(what)}</p>${more ? `<button type="button" class="pl-b" data-plb="${id}" aria-expanded="${on}" aria-controls="${id}">${SUITE.ui('book')}<span>${how || act ? 'How to read this' : 'More about this'}</span>${SUITE.ui('chev', 'c')}</button>` : ''}`;
    const spot = X.after && h.closest('.sp') ? X.after(h) : null, host = spot ? b : sec ? h.closest('.sec-h') || h.parentElement : (innerWidth > 760 && h.closest('.head')) || b,   /* on a phone the panel opens right under its button */
      x = more ? document.createElement('div') : null, st = { h, was, en: [what, how, why].filter(Boolean), note, note0: note && note.parentNode, next: note && note.nextSibling, b, x };
    if (nice) { h.dataset.was = was; const t = [...h.childNodes].find(n => n.nodeType === 3 && squeeze(n.nodeValue)); if (t) t.nodeValue = nice + (h.childNodes.length > 1 ? ' ' : ''); }
    (spot || h).after(b); if (x) {
      x.className = 'pl-x' + (sec ? ' sec' : ''); x.id = id; x.hidden = !on; x.dataset.k = k;
      x.innerHTML = part('How to read it', how || act ? `<p>${esc(how)}${how && act ? ' ' : ''}${esc(act)}</p>` : '') + part('Why it matters', why ? `<p>${esc(why)}</p>` : '') + (full ? '<div class="pl-e"><h4>The exact details</h4></div>' : '') + `<div class="pl-f">${say.ok ? `<button type="button" class="pl-l" data-plsay>${SUITE.ui('sound')}<span>Listen</span></button>` : ''}<button type="button" class="pl-l" data-ask="${esc(`Explain "${nice || was}" in simple words`)}">${SUITE.ui('ask')}<span>Ask ${esc(GUIDE.name)}</span></button><button type="button" class="pl-l" data-cite="${esc(nice || was)}">${SUITE.ui('quote')}<span>Sources</span></button></div>`;
      if (full) x.querySelector('.pl-e').append(note); (host === b ? b : host).after(x); if (h.tagName === 'H4') b.classList.add('h4');
    }
    VOICE.note('panel', st.en); h.dataset.pl = '1'; back.set(h, st);
  }
  function undress() { back.forEach(s => { if (!s.h.isConnected) return; if (s.note) { if (s.next && s.next.parentNode === s.note0) s.note0.insertBefore(s.note, s.next); else s.h.after(s.note); } s.b.remove(); if (s.x) s.x.remove(); if (s.h.dataset.was) { const t = [...s.h.childNodes].find(n => n.nodeType === 3 && squeeze(n.nodeValue)); if (t) t.nodeValue = s.was + ' '; delete s.h.dataset.was; } }); back.clear(); document.querySelectorAll('.pl-t').forEach(e => e.remove()); document.querySelectorAll('.pl-on').forEach(e => e.classList.remove('pl-on')); document.querySelectorAll('[data-pl]').forEach(e => { delete e.dataset.pl; }); }

  /* ---------- the line under a number ---------- */
  /* in a side panel, a measure with no line of its own takes its meaning from the glossary */
  let need = false; const mean = (e, l) => { if (!LEARN.G) { need = true; e.dataset.plw = 1; return ''; } const q = LEARN.metric(SUITE.cur, squeeze(l)); return q && !q.any ? q.s : ''; };
  function tile(el, tab) {
    el.dataset.pl = '1'; const lab = el.querySelector('.lab,.kicker'), val = el.querySelector('.val,.big,.gauge,.v'); if (!lab) return false; const hit = find(P.t, tab, lab.textContent), s = hit ? fill(put_(hit[0][2], hit[1]), val ? num(val.textContent) : null) : tab ? '' : mean(el, lab.textContent); if (!s) return false;
    const p = document.createElement('span'); p.className = 'pl-t'; p.textContent = s; const sub = el.querySelector(':scope > .sub,:scope > .note'); if (sub) sub.before(p); else if (val && val.parentNode === el) val.after(p); else el.append(p); return true;
  }

  /* ---------- over the whole page, before the browser paints it ---------- */
  function apply(root) {
    if (!P || mode === 'off' || !root) return; const tab = X.tab && X.tab(root) || (root.id === 'drawer' ? null : place()); let wait = false;
    root.querySelectorAll('h2:not([data-pl]),h3:not([data-pl]),h4:not([data-pl])' + (X.heads || '')).forEach(h => {
      h.dataset.pl = ''; if (h.closest(SKIP)) return; const t = own(h); if (!t) return; let hit = find(P.h, tab, t); if (hit) { if (hit[0][2]) dress(h, hit); return; }
      if (h.tagName !== 'H3' || !h.closest('.card .head') || h.closest('.card').querySelector('.gl-what')) return;   /* a card named after a measure: its meaning is in the glossary */
      if (!LEARN.G) { wait = true; h.dataset.plw = 1; return; } const q = LEARN.metric(SUITE.cur, t); if (q && !q.any) dress(h, [['', '', q.s, '', '', ''], []]);
    });
    for (const [q, l, v, how] of X.tiles || []) root.querySelectorAll(q).forEach(e => { if (e.dataset.pl) return; e.dataset.pl = '1'; const a = l ? e.querySelector(l) : e, w = v && e.querySelector(v), hit = a && find(P.t, tab, own(a)), s = hit ? fill(put_(hit[0][2], hit[1]), w ? num(w.textContent) : null) : ''; if (!s) return; const p = document.createElement('span'); p.className = 'pl-t'; p.textContent = s; if (how === 'end' || !w) e.append(p); else w.after(p); });
    root.querySelectorAll('.tiles').forEach(g => { const L = [...g.querySelectorAll('.tile:not([data-pl])')]; if (!L.length) return; const n = L.filter(e => tile(e, tab)).length; if (n * 2 >= L.length) g.classList.add('pl-on'); }); root.querySelectorAll('.tile:not([data-pl]),.sigc:not([data-pl])').forEach(e => tile(e, tab));
    if (P.a.length) root.querySelectorAll('.alerts li:not([data-pl])').forEach(li => { li.dataset.pl = '1'; const t = li.querySelector('b'), hit = t && find(P.a, tab, t.textContent), y = li.querySelector('.why'); if (!hit) return; const p = document.createElement('p'); p.className = 'pl-t'; p.textContent = put_(hit[0][2], hit[1]); if (y) y.before(p); else t.parentNode.append(p); });
    if (P.a.length) root.querySelectorAll('.reco:not([data-pl])').forEach(r => { r.dataset.pl = '1'; const t = r.querySelector('h3'), top = r.querySelector('.top'), hit = t && top && find(P.a, tab, [...t.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join('')); if (!hit) return; const p = document.createElement('p'); p.className = 'pl-t'; p.textContent = hit[0][2]; top.after(p); });
    if (P.v.length) root.querySelectorAll('.rec>div:not([data-pl]),.hb-st>div:not([data-pl]),.card .kv>dt:not([data-pl])').forEach(e => { e.dataset.pl = '1'; const box = e.tagName === 'DIV', l = box ? e.querySelector('dt') : e, hit = l && find(P.v, tab, l.textContent), s = hit ? hit[0][2] : l && !tab ? mean(e, l.textContent) : ''; if (!s) return; const p = document.createElement(box ? 'span' : 'small'); p.className = 'pl-t'; p.textContent = s; if (box) e.querySelector('dd').after(p); else e.append(p); });
    if (P.k.length) root.querySelectorAll('.card .kicker:not([data-pl])').forEach(c => { c.dataset.pl = '1'; const hit = !c.closest('.sigc,.read,.chat') && find(P.k, tab, c.textContent); if (!hit) return; const p = document.createElement('p'); p.className = 'pl-t'; p.textContent = hit[0][2]; c.after(p); });
    if (P.c.length) root.querySelectorAll('.ctrl:not([data-pl])').forEach(c => { c.dataset.pl = '1'; const l = c.querySelector('label span,label,.lab'), hit = l && find(P.c, tab, [...l.childNodes].filter(n => !(n.matches && n.matches('output'))).map(n => n.textContent).join('')); if (!hit) return; const p = document.createElement('span'), y = c.querySelector('.hint'); p.className = 'pl-t'; p.textContent = hit[0][2]; if (y) y.before(p); else c.append(p); });
    if ((wait || need) && !want) { want = 1; need = false; LEARN.load().then(() => { want = 0; document.querySelectorAll('[data-plw]').forEach(h => { delete h.dataset.plw; delete h.dataset.pl; }); apply(document.getElementById('main')); apply(document.getElementById('drawer')); }).catch(() => { want = 0; }); }
  }
  function toggle(id, on) { const x = document.getElementById(id), b = document.querySelector(`[data-plb="${id}"]`); if (!x) return; on = on == null ? x.hidden : on; x.hidden = !on; if (b) b.setAttribute('aria-expanded', String(on)); if (on) opened.add(x.dataset.k); else opened.delete(x.dataset.k); if (window.HAPTIC) HAPTIC.tick(); }
  function set(m) { if (!['simple', 'all', 'off'].includes(m) || m === mode) return mode; const old = mode; mode = m; put(KEY, m); flag(); opened.clear(); if (m === 'off') { undress(); const b = document.getElementById('plStart'); if (b) b.remove(); } else if (old === 'off') { run(); apply(document.getElementById('drawer')); } document.querySelectorAll('.pl-x').forEach(x => toggle(x.id, m === 'all')); document.dispatchEvent(new CustomEvent('atlas:plain', { detail: m })); return m; }

  /* ---------- reading aloud, where the device can ---------- */
  const say = { ok: VOICE.ok, on: null, stop() { VOICE.stop(); if (say.on) { say.on.classList.remove('on'); const s = say.on.querySelector('span'); if (s) s.textContent = 'Listen'; } say.on = null; } };
  function speak(b, parts) { if (!say.ok) return; const same = say.on === b; say.stop(); if (same || !parts || !parts.length) return; VOICE.unlock(); say.on = b; b.classList.add('on'); const s = b.querySelector('span'); if (s) s.textContent = 'Stop'; VOICE.say(parts, { end: () => { if (say.on === b) say.stop(); } }); }

  /* ---------- the start box: a subject in one minute ---------- */
  const SHORT = { 'Integrated Food Security Phase Classification': 'Hunger scale', 'Internally displaced person': 'Displaced person', 'Stocks-to-use ratio': 'Stocks in store', 'Composite index': 'Blended score', 'Training compute': 'Computing power' };
  const seenKey = () => (SUITE.CF.ns || 'atlas') + '-start-' + SUITE.cur, links = (q, i, k) => `<button type="button" data-plq="${i}" data-m="${k}"><span>${esc(q[0])}</span>${SUITE.ui('right')}</button>`;
  function box(k = SUITE.cur) {
    const s = P && P.s; if (!s || !s.what) return ''; VOICE.note('start', [s.what, s.why]); const nm = SUITE.get(k).name, shut = get(seenKey()) === 'shut', Q = s.q || [], full = k === 'pulse' ? 'The World Pulse' : k === 'hub' ? 'The data hub' : nm, n = 5;
    if (shut) return `<section class="st0 shut" id="plStart"><button type="button" data-plst="open">${SUITE.ui('book')}<span><b>${esc(full)} in one minute</b><small>What this is, why it matters and what people ask</small></span>${SUITE.ui('chev')}</button></section>`;
    return `<section class="st0" id="plStart" aria-label="${esc(full)} in one minute"><div class="st-a"><h2>${esc(full)} in one minute</h2><p class="st-w">${esc(s.what)}</p><p class="st-y">${esc(s.why || '')}</p>
      ${s.words ? `<div class="st-k"><h3>Words worth knowing</h3><div class="gl-cs">${s.words.map(w => `<button type="button" class="gl-c" data-word="${esc(w)}">${esc(SHORT[w] || w.replace(/^.*\(([A-Z]{2,})\)$/, '$1'))}</button>`).join('')}</div></div>` : ''}
      <div class="st-b"><button type="button" class="ag-btn pri" data-tour="1">${SUITE.ui('way')}Show me around</button>${say.ok ? `<button type="button" class="ag-btn" data-plsay="start">${SUITE.ui('sound')}<span>Listen</span></button>` : ''}<button type="button" class="ag-btn" data-plst="shut">Hide this</button></div></div>
      ${Q.length ? `<div class="st-q"><h3>What people ask</h3><div class="st-l" id="plQs">${Q.map((q, i) => links(q, i, k).replace('<button', i >= n ? '<button hidden' : '<button')).join('')}</div>${Q.length > n ? `<button type="button" class="st-m" data-plst="more">Show all ${Q.length} questions</button>` : ''}</div>` : ''}</section>`;
  }
  function start(main) { const T = SUITE.tabs; if (!P || mode === 'off' || !T || !T.length || place() !== T[0][0] || SUITE.cur === 'home' || document.getElementById('plStart')) return; const h = box(); if (h) main.insertAdjacentHTML('afterbegin', h); }

  /* ---------- questions: from any page to the card that answers them ---------- */
  const questions = k => (BOOK[k] && BOOK[k].q) || [];
  function ask(k, i) { const q = questions(k)[i]; if (!q) return; if (window.HAPTIC) HAPTIC.tap(); if (q[1].startsWith('word:')) { LEARN.open(q[1].slice(5).trim()); return; } NAV.to({ k, tab: q[1], slug: q[2], scope: q[3] || '' }); }
  const href = (k, q) => q[1].startsWith('word:') ? SUITE.url('learn') : SUITE.url(k, { at: `${q[1]}~${q[2]}${q[3] ? '~' + q[3] : ''}` });
  let EN = null; const entries = () => EN || (EN = Object.keys(BOOK).flatMap(k => questions(k).map((q, i) => ({ id: `q:${k}:${i}`, kind: 'Question', title: q[0], sub: SUITE.get(k).name, kw: k === 'home' ? '' : SUITE.get(k).full, iconHTML: SUITE.ui('help'), boost: k === SUITE.cur ? 5 : 2, go: () => ask(k, i) }))));
  const about = k => BOOK[k] || {}, tabLine = (k, t) => ((BOOK[k] || {}).tab || {})[t] || '';

  /* ---------- "explain this page" for the guide ---------- */
  const PAGE = /\b(?:explain|describe|summari[sz]e|what(?:'s|’s| is| does| am i| are)|tell me about|help me (?:read|understand)|how do i (?:read|use)|walk me through)\b[^?]*\b(?:this|the|that) (?:page|screen|section|tab|site|app|chart|graph|card|dashboard)\b|\bwhat am i (?:looking at|seeing|reading)\b|\b(?:i'?m|i am) (?:lost|confused|new here|a beginner)\b|\bwhere am i\b|\b(?:i )?(?:don'?t|do not) (?:understand|get)(?: (?:this|it|anything|any of this))?\s*[.!?]*$|\bwhere (?:do|should) i (?:start|begin)\b/i, ONE = /^explain "(.+)" in simple words$/i;
  function answer(q) {
    if (!P) return null; const m = ONE.exec(q.trim()), md = (k, i) => `<button type="button" class="gl-c" data-plq="${i}" data-m="${k}">${esc(questions(k)[i][0])}</button>`;
    if (m) { const s = slug(m[1]), h = [...document.querySelectorAll('#main [data-pl="1"],#drawer [data-pl="1"]' + (X.panel ? `,#${X.panel} [data-pl="1"]` : ''))].find(x => slug(own(x)) === s || slug(title(x)) === s), st = h && back.get(h); if (!st) return null; const x = st.x, pick = c => { const e = x && [...x.children].find(d => d.querySelector('h4') && d.querySelector('h4').textContent === c); return e ? squeeze([...e.children].slice(1).map(p => p.textContent).join(' ')) : ''; }, S_ = [st.b.querySelector('.pl-s').textContent, pick('How to read it'), pick('Why it matters')].filter(Boolean), ex = pick('The exact details'); return { html: `<p><b>${esc(own(h))}.</b> ${esc(S_[0])}</p>${S_.slice(1).map(t => `<p>${esc(t)}</p>`).join('')}${ex ? `<p class="muted">The exact description: ${esc(ex)}</p>` : ''}`, follow: ['Explain this page'] }; }
    if (!PAGE.test(q)) return null; const k = SUITE.cur, s = P.s, L = [...document.querySelectorAll('#main h3[data-pl="1"]')].map(h => [own(h), (back.get(h) || {}).b]).filter(x => x[1]).slice(0, 7), T = (SUITE.tabs || []).find(t => t[0] === place()), line = T && tabLine(k, T[0]), Q = questions(k);
    return { html: `<p><b>You are in ${esc(k === 'home' ? 'the home page' : SUITE.get(k).name)}${T ? `, ${esc(T[1])}` : ''}.</b> ${esc(line || '')}</p><p>${esc(s.what || '')} ${esc(s.why || '')}</p>${L.length ? `<p>On this page:</p><ul>${L.map(([t, b]) => `<li><b>${esc(t)}.</b> ${esc(b.querySelector('.pl-s').textContent.split(/(?<=[.!?]) /)[0])}</li>`).join('')}</ul>` : ''}${Q.length ? `<p>People often ask:</p><div class="gl-cs">${Q.slice(0, 5).map((_, i) => md(k, i)).join('')}</div>` : ''}`, follow: s.words ? s.words.slice(0, 2).map(w => `What is ${w.replace(/ \(.*\)/, '')}?`) : [] };
  }
  const tools = () => [{ name: 'plain_words', description: 'What the user has on the screen right now, in plain words: the subject, the section, and each card with what it shows, how to read it and why it matters. Use it when the user asks to explain the page or a chart simply, or seems lost.', inputSchema: { type: 'object', properties: {} }, execute: async () => JSON.stringify({ subject: SUITE.get(SUITE.cur).name, section: ((SUITE.tabs || []).find(t => t[0] === place()) || [])[1], about: P && P.s.what, cards: [...back.values()].filter(s => s.h.isConnected).slice(0, 24).map(s => ({ card: own(s.h), technical_name: s.h.dataset.was, shows: s.b.querySelector('.pl-s').textContent, more: s.x ? squeeze(s.x.textContent).slice(0, 420) : '' })) }) }];

  /* ---------- wiring ---------- */
  function run() { const m = document.getElementById('main'); if (!m) return; start(m); apply(m); CITE.mark(m); NAV.queue(); }
  function bind() {
    if (window.MutationObserver) new MutationObserver(L => { let m = false, d = false; for (const q of L) { for (const n of q.addedNodes) if (n.nodeType === 1 && !n.matches('.pl,.pl-x,.pl-t,.st0,.gl-t,.gl-q,.xw-b')) { const t = q.target; if (t.closest('#drawer')) d = 'drawer'; else if (X.panel && t.closest('#' + X.panel)) d = X.panel; else if (t.closest('#main')) m = true; break; } if (m && d) break; } if (m) run(); if (d) { const w = document.getElementById(d); apply(w); CITE.mark(w); setTimeout(() => NAV.wide(w), 200); } }).observe(document.body, { childList: true, subtree: true });
    document.addEventListener('click', e => {
      const t = e.target; if (!t.closest) return; const b = t.closest('[data-plb]'); if (b) { e.preventDefault(); e.stopPropagation(); toggle(b.dataset.plb); return; }
      const q = t.closest('[data-plq]'); if (q) { e.preventDefault(); e.stopPropagation(); ask(q.dataset.m, +q.dataset.plq); return; } const w = t.closest('[data-word]'); if (w) { e.preventDefault(); e.stopPropagation(); LEARN.load().then(() => LEARN.open(w.dataset.word, w)); return; }
      const s = t.closest('[data-plsay]'); if (s) { e.preventDefault(); e.stopPropagation(); const x = s.closest('.pl-x'), c = x && [...back.values()].find(o => o.x === x), L = c ? c.en : P ? [P.s.what, P.s.why] : []; speak(s, L); return; }
      const a = t.closest('[data-plst]'); if (a) { e.preventDefault(); const v = a.dataset.plst, el = document.getElementById('plStart'); if (v === 'more') { document.querySelectorAll('#plQs [hidden]').forEach(x => { x.hidden = false; }); a.remove(); return; } put(seenKey(), v === 'shut' ? 'shut' : ''); say.stop(); if (el) { const y = el.getBoundingClientRect().height; el.outerHTML = box(); const n = document.getElementById('plStart'), f = n && n.querySelector('button'); if (f) f.focus({ preventScroll: true }); if (n && n.getBoundingClientRect().top < 0) scrollBy(0, n.getBoundingClientRect().height - y); } }
    }, true); addEventListener('pagehide', () => say.stop());
  }
  if (typeof document !== 'undefined' && document.addEventListener) bind();
  return { data, book, apply, run, set, get mode() { return mode; }, slug, own, title, find, fill, ask, href, questions, entries, about, tabLine, answer, tools, links, say, speak, get P() { return P; }, line: h => { const s = back.get(h); return s ? s.b.querySelector('.pl-s').textContent : ''; } };
})();
window.PLAIN = PLAIN;
