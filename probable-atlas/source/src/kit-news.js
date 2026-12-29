/* Probable kit: the News section. Stories come from the site's news file (refreshed by a scheduled job from public feeds of
   established publishers and official bodies) and, where a site offers it, a live refresh in the browser. Each story shows its
   source, time and summary; there are filters by topic and source, a search box, related stories for any team, country or market,
   and "What it means" hands the headline to the guide.
   Tapping a story opens it in the reader on the page. Publishers that allow it are shown whole: the article's text, its byline,
   the credit and licence they ask for, and links to the original. For everyone else the reader shows the publisher's summary and
   the full article is one tap away: inside the app in the installed apps, on the publisher's site in a browser.
   Article text arrives as plain blocks (see pipeline/fulltext.py) and is drawn here, so no publisher HTML ever reaches the page. */
const NEWS = (() => {
  let O = {}, items = [], byId = new Map(), asOf = null, sources = [], loaded = null, filt = 'all', srcF = '', query = '', shown = 24, liveAt = 0;
  const whole = it => !!it.fx, nWhole = () => items.reduce((n, it) => n + (it.fx ? 1 : 0), 0);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const key = it => String(it.id || it.u);
  function ago(iso) {
    const t = +new Date(iso); if (!t) return '';
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 2) return 'just now'; if (m < 60) return m + ' min ago'; if (m < 24 * 60) return Math.round(m / 60) + ' h ago';
    if (m < 48 * 60) return 'Yesterday';
    return new Date(t).toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  /* the order of a short list: newest first, with a head start of most of a day for stories that can be read right here */
  const rank = it => (+new Date(it.d) || 0) + (it.fx ? 20 * 36e5 : 0);
  /* the order of the page: two recent stories that open here for every headline that opens elsewhere, newest first in each,
     publishers taking turns; when either runs out, the rest follows by date */
  function arrange(L) {
    const at = x => +new Date(x.d) || 0, by = (a, b) => at(b) - at(a), A = L.slice().sort(by), cut = (A.length ? at(A[0]) : 0) - 5 * 864e5;
    const W = A.filter(x => x.fx && at(x) >= cut), H = A.filter(x => !x.fx), out = []; if (!W.length || !H.length) return A;
    const turn = (Q, last) => { const i = Q.slice(0, 6).findIndex(x => !last.includes(x.s)); return Q.splice(i < 0 ? 0 : i, 1)[0]; };
    while (W.length && H.length) for (const Q of [W, W, H]) if (Q.length) out.push(turn(Q, out.slice(-3).map(x => x.s)));
    return out.concat(A.filter(x => !out.includes(x)));
  }
  function merge(list) {
    const seen = new Set(), out = [];
    for (const it of list) {
      if (!it || !it.t || !it.u) continue;
      const k = norm(it.t).replace(/[^a-z0-9]+/g, '').slice(0, 80);
      if (seen.has(it.u) || seen.has(k)) continue; seen.add(it.u); seen.add(k); out.push(it);
    }
    out.sort((a, b) => (+new Date(b.d) || 0) - (+new Date(a.d) || 0));
    byId = new Map(out.map(it => [key(it), it]));
    return out;
  }
  async function load() {
    if (loaded) return loaded;
    loaded = (async () => {
      let j = O.embed ? window[O.embed] : null;
      if (!j && O.url) {
        for (const u of [].concat(O.url)) { try { const r = await fetch(u, { cache: 'no-cache' }); if (r.ok) { j = await r.json(); break; } } catch (e) { /* try the next */ } }
      }
      if (j) { items = merge((j.items || []).map(O.mapItem || (x => x))); asOf = j.asOf || null; sources = j.sources || []; }
      return items;
    })();
    return loaded;
  }
  /* the article texts of a list, fetched once, when the first one is opened */
  const TX = {};
  const base = () => { const u = [].concat(O.url || [])[0] || ''; return u.replace(/[^/]*$/, ''); };
  async function textOf(it) {
    const k = it.ff || O.full; if (!it.fx || !k) return null;
    if (!TX[k]) TX[k] = fetch(`${base()}news-full-${k}.json`, { cache: /^gu-/.test(k) ? 'no-store' : 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject(new Error(r.status))).then(j => j.a || {}).catch(() => { delete TX[k]; return {}; });
    const r = (await TX[k])[it.id]; return r && !(r.exp && new Date(r.exp) < new Date()) ? r : null;
  }
  async function refreshLive() {
    if (!O.live || Date.now() - liveAt < 5 * 60e3) return false;
    liveAt = Date.now();
    try { const fresh = await O.live(); if (fresh && fresh.length) { items = merge(fresh.concat(items)); asOf = new Date().toISOString(); return true; } } catch (e) { /* keep the file */ }
    return false;
  }
  const topics = () => O.topics ? O.topics() : [];
  function match(it) {
    if (filt === 'whole') { if (!it.fx) return false; } else if (filt !== 'all') { const T = topics().find(t => t.id === filt); if (T && !T.test(it)) return false; }
    if (srcF && it.s !== srcF) return false;
    if (query) { const q = norm(query); if (!norm(it.t + ' ' + (it.x || '') + ' ' + (it.s || '')).includes(q)) return false; }
    return true;
  }
  function img(it, cls) {
    const ini = esc((it.s || '?').trim().replace(/^The /, '').charAt(0).toUpperCase());
    return it.img ? `<span class="${cls} kx-n-ph" data-ini="${ini}"><img src="${esc(it.img)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.remove()"></span>` : `<span class="${cls} kx-n-ph" data-ini="${ini}" aria-hidden="true"></span>`;
  }
  function tags(it) { return (O.tagOf ? O.tagOf(it) : []).slice(0, 2).map(t => `<span class="kx-n-tag">${esc(t)}</span>`).join(''); }
  const nid = it => `data-nid="${esc(key(it))}"`;
  const I = { book: '<svg class="kx-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6.2C10 4.800 7.400 4.300 4 4.500v13.600c3.400-.2 6 .3 8 1.700 2-1.400 4.600-1.900 8-1.700V4.500c-3.400-.2-6 .3-8 1.700zM12 6.200v13.600"/></svg>', out: '<svg class="kx-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h10v10M18 6 6.500 17.500"/></svg>', aa: '<span class="kx-aa" aria-hidden="true">A<b>A</b></span>' };
  const badge = it => it.fx ? `<span class="kx-n-full">${I.book}Full article${it.rt ? `, ${it.rt} min` : ''}</span>` : '';
  function cardHTML(it, k, lead) {
    // stories without a picture get a compact text card with an accent edge instead of an empty frame
    return `<article class="kx-n-card${lead ? ' lead' : ''}${it.img ? '' : ' noimg'}" data-n="${k}">
      ${it.img ? `<a class="kx-n-media" href="${esc(it.u)}" ${nid(it)} target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">${img(it, 'kx-n-img')}</a>` : ''}
      <div class="kx-n-body"><div class="kx-n-meta"><span class="kx-n-src">${esc(it.s || host(it.u))}</span><span class="kx-n-dot" aria-hidden="true">·</span><time datetime="${esc(it.d || '')}">${esc(ago(it.d))}</time>${tags(it)}${badge(it)}</div>
      <h3 class="kx-n-h"><a href="${esc(it.u)}" ${nid(it)} target="_blank" rel="noopener">${esc(it.t)}</a></h3>
      ${it.x && norm(it.x) !== norm(it.t) ? `<p class="kx-n-x">${esc(it.x)}</p>` : ''}
      <div class="kx-n-acts">${O.ask ? `<button type="button" class="kx-n-btn" data-nask="${k}">✦ What it means</button>` : ''}<button type="button" class="kx-n-btn kx-ico" data-nshare="${k}" aria-label="Share this story">${window.SHARE ? SHARE.ICON : '↗'}</button></div></div>
    </article>`;
  }
  let view = [], target = null;
  function paint() {
    if (!target) return;
    view = arrange(items.filter(match));
    const T = topics(), counts = {}; T.forEach(t => { counts[t.id] = items.filter(t.test).length; });
    const chips = `<button type="button" class="kx-chip${filt === 'all' ? ' on' : ''}" data-nf="all">All <span>${items.length}</span></button>` + (nWhole() ? `<button type="button" class="kx-chip${filt === 'whole' ? ' on' : ''}" data-nf="whole">${I.book}Full articles <span>${nWhole()}</span></button>` : '') + T.filter(t => counts[t.id] || t.always).map(t => `<button type="button" class="kx-chip${filt === t.id ? ' on' : ''}" data-nf="${esc(t.id)}">${esc(t.label)} <span>${counts[t.id] || 0}</span></button>`).join('');
    // a source picker once the stories come from three or more publishers
    const pubs = {}; items.forEach(it => { if (it.s) pubs[it.s] = (pubs[it.s] || 0) + 1; });
    const pubList = Object.entries(pubs).sort((a, b) => b[1] - a[1]);
    const picker = pubList.length >= 3 ? `<label class="kx-n-from"><span class="kx-sr">Show stories from</span><select data-nsrc><option value="">All sources</option>${pubList.map(([n, c]) => `<option value="${esc(n)}"${n === srcF ? ' selected' : ''}>${esc(n)} (${c})</option>`).join('')}</select></label>` : '';
    const near = view.slice(0, 14).findIndex(it => it.img && it.fx), lead = near >= 0 ? near : view.findIndex(it => it.img);   // the big story: one that opens here, when a recent one has a picture
    const order = lead > 0 ? [view[lead], ...view.slice(0, lead), ...view.slice(lead + 1)] : view;
    view = order;
    target.innerHTML = `<div class="kx-n-head"><div><h2 class="kx-n-title">${esc(O.title || 'News')}</h2><p class="kx-n-sub">${esc(O.lede || '')}${asOf ? ` Updated ${esc(ago(asOf))}.` : ''}</p></div>
      <div class="kx-n-tools">${picker}<label class="kx-n-search"><span class="sr kx-sr">Search the news</span><input type="search" placeholder="Search headlines" value="${esc(query)}" data-nq></label></div></div>
      <div class="kx-chips" role="group" aria-label="Filter the news">${chips}</div>
      ${view.length ? `<div class="kx-n-grid" data-ngrid>${view.slice(0, shown).map((it, k) => cardHTML(it, k, k === 0 && !!it.img && !query && filt === 'all' && !srcF)).join('')}</div>${view.length > shown ? `<button type="button" class="kx-btn kx-n-more" data-nmore>Show more (${view.length - shown})</button>` : ''}` : `<p class="kx-n-empty">${items.length ? 'No headlines match. Try another filter, source or search.' : esc(O.empty || 'Headlines are on their way: the news job refreshes several times an hour.')}</p>`}
      ${pubList.length > 3 ? `<p class="kx-n-src-note">${nWhole() ? `${nWhole()} of these ${items.length} stories open in full right here. ` : ''}<button type="button" class="kx-lk" data-nabout>About our ${pubList.length} sources</button></p>` : ''}`;
  }
  function bind(el) {
    el.addEventListener('click', ev => {
      const f = ev.target.closest('[data-nf]'); if (f) { const x = target.querySelector('.kx-chips').scrollLeft; filt = f.dataset.nf; shown = 24; paint(); const row = target.querySelector('.kx-chips'), on = row && row.querySelector('.on'); if (row) { row.scrollLeft = x; if (on && row.scrollWidth > row.clientWidth) row.scrollTo({ left: on.offsetLeft - row.offsetLeft - (row.clientWidth - on.offsetWidth) / 2, behavior: 'smooth' }); } if (window.HAPTIC) HAPTIC.tick(); return; }
      if (ev.target.closest('[data-nmore]')) { shown += 24; paint(); return; }
      if (ev.target.closest('[data-nabout]')) { about(); return; }
      const a = ev.target.closest('[data-nask]'); if (a) { const it = view[+a.dataset.nask]; if (it && O.ask) O.ask(O.askText ? O.askText(it) : `What does this news mean: "${it.t}"?`, it); return; }
      const s = ev.target.closest('[data-nshare]'); if (s) { const it = view[+s.dataset.nshare]; if (!it) return; if (window.SHARE) SHARE.link({ title: it.t, text: `${it.t} (${it.s})`, url: it.u }); return; }
      // anywhere else on a card opens it in the reader
      const card = ev.target.closest('.kx-n-card'); if (card && !ev.target.closest('a,button')) open(view[+card.dataset.n], view);
    });
    el.addEventListener('change', ev => { if (ev.target.matches('[data-nsrc]')) { srcF = ev.target.value; shown = 24; paint(); } });
    el.addEventListener('input', ev => { if (ev.target.matches('[data-nq]')) { query = ev.target.value; shown = 24; const pos = ev.target.selectionStart; paint(); const i2 = target.querySelector('[data-nq]'); if (i2) { i2.focus(); try { i2.setSelectionRange(pos, pos); } catch (e) { /* ignore */ } } } });
  }
  async function render(el) {
    target = el; if (!el._kxn) { bind(el); el._kxn = 1; }
    if (!items.length) el.innerHTML = `<div class="kx-n-head"><h2 class="kx-n-title">${esc(O.title || 'News')}</h2></div><div class="kx-n-grid">${'<div class="kx-n-skel"></div>'.repeat(6)}</div>`;
    await load(); paint();
    if (await refreshLive()) paint();
  }
  // a compact list for side panels and drawers: the newest stories matching a test
  function listHTML(test, n, opts) {
    const L = items.filter(test || (() => true)).sort((a, b) => rank(b) - rank(a)).slice(0, n || 5);
    if (!L.length) return opts && opts.empty ? `<p class="kx-n-empty sm">${esc(opts.empty)}</p>` : '';
    const pics = L.some(it => it.img);   // thumbnails only when the list has pictures, so the rows stay aligned
    return `<ul class="kx-n-list${pics ? '' : ' nopics'}" data-nlist>${L.map(it => `<li><a href="${esc(it.u)}" ${nid(it)} target="_blank" rel="noopener">${pics ? img(it, 'kx-n-thumb') : ''}<span><b>${esc(it.t)}</b><small>${esc(it.s || host(it.u))}, ${esc(ago(it.d))}${it.fx ? ', full article' : ''}</small></span></a></li>`).join('')}</ul>`;
  }

  /* ---------- the reader ---------- */
  let R = null, rList = [], rIdx = 0, rLast = null, rPushed = false, rTok = 0;
  const STOP = new Set('the and for with from after over into this that have will says said what when your more than their they about could would been were just also into amid ahead against first last week weeks year years make makes made gets take takes back down here there where which while being still how why who its it’s it\'s new news live report reports update updates'.split(' '));
  const words = t => new Set(norm(t).replace(/[^a-z0-9 ]+/g, ' ').split(' ').filter(w => w.length > 3 && !STOP.has(w)));
  function related(it, n) {
    const W = words(it.t + ' ' + (it.x || '')), tm = new Set(it.tm || []), tp = new Set(it.tp || []);
    return items.filter(x => x !== it && x.u !== it.u).map(x => {
      let s = 0;
      if (it.lg && x.lg === it.lg) s += 1.5;
      for (const t of x.tm || []) if (tm.has(t)) s += 4;
      for (const t of x.tp || []) if (tp.has(t)) s += 0.5;
      for (const w of words(x.t)) if (W.has(w)) s += 2;
      return { x, s };
    }).filter(o => o.s >= 4).sort((a, b) => b.s - a.s || (+new Date(b.x.d) || 0) - (+new Date(a.x.d) || 0)).slice(0, n || 4).map(o => o.x);
  }
  const inApp = () => !!(window.KXP && window.KXP('Browser'));
  const day = d => d ? new Date(d).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '';
  const link = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
  /* text size, kept on this device */
  const SIZES = [['Small', .9], ['Regular', 1], ['Large', 1.14], ['Largest', 1.3]];
  let size = 1; try { const v = localStorage.getItem('kx-read-size'); if (v != null && SIZES[+v]) size = +v; } catch (e) { /* storage blocked */ }
  /* article blocks to markup: every string is escaped, links are web addresses only */
  const piece = p => typeof p === 'string' ? esc(p) : p[0] === 'a' ? (/^https?:\/\//.test(p[2]) ? link(p[2], esc(p[1])) : esc(p[1])) : p[0] === 'b' ? `<strong>${esc(p[1])}</strong>` : p[0] === 'i' ? `<em>${esc(p[1])}</em>` : esc(p[1] || '');
  const line = x => typeof x === 'string' ? esc(x) : x.map(piece).join('');
  function block(b) {
    if (typeof b === 'string') return `<p>${esc(b)}</p>`;
    const [t, ...c] = b;
    if (t === 'p') return `<p>${c.map(piece).join('')}</p>`;
    if (t === 'h') return `<h3>${esc(c[0])}</h3>`;
    if (t === 'q') return `<blockquote>${c.map(piece).join('')}</blockquote>`;
    if (t === 'ul' || t === 'ol') return `<${t}>${c.map(x => `<li>${line(x)}</li>`).join('')}</${t}>`;
    if (t === 't') return `<div class="kx-r-tw" tabindex="0"><table><thead><tr>${c[0].map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${c.slice(1).map(r => `<tr>${r.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    return '';
  }
  /* the credit each publisher asks for, in one form that satisfies them all: who wrote it, where it first appeared, the licence */
  function credit(it, r) {
    const name = link(it.u, esc(it.s)), on = it.d ? ` on ${esc(day(it.d))}` : '', lic = r.lu ? link(r.lu, esc(r.lic)) : esc(r.lic);
    if (/public domain/i.test(r.lic)) return `Published by ${name}${on}. A US government text, free for anyone to reuse.`;
    if (/Open Government/i.test(r.lic)) return `Published by ${name}${on}. Contains public sector information licensed under the ${lic}.`;
    if (/Guardian/.test(r.lic)) return `Published by ${name}${on}. Shown here through the ${lic}.`;
    if (/permission/i.test(r.lic)) return `Published by ${name}${on}. Reproduced with ${esc(it.s)} credited as the source.`;
    return `This article was originally published on ${name}${on}${r.by && r.by.length < 90 ? ` and written by ${esc(r.by)}` : ''}. Republished here under a Creative Commons license, ${lic}.`;
  }
  const loads = new Set();
  function bodyHTML(it, r) {
    // some publishers ask that their reading counter stays with the article; it loads once, when the article is opened
    const px = r.px && !window.ATLAS_HOSTED ? (loads.has(it.id) ? '' : `<img class="kx-r-px" src="${esc(r.px)}" width="1" height="1" alt="" referrerpolicy="strict-origin-when-cross-origin">`) : ''; loads.add(it.id);
    return `${r.by ? `<p class="kx-r-by">By ${esc(r.by)}</p>` : ''}<p class="kx-r-cr">${credit(it, r)}</p><div class="kx-r-body">${r.b.map(block).join('')}</div><div class="kx-r-end">${(r.end || []).map(x => `<p>${esc(x).replace(/(https?:\/\/[^\s<]+)/g, m => link(m, m))}</p>`).join('')}<p>Pictures, charts and video stay with the publisher. ${link(it.u, `See the original at ${esc(it.s)}`)}.</p></div>${px}`;
  }
  function readerHTML(it) {
    const pos = rList.length > 1 ? `${rIdx + 1} of ${rList.length}` : '', app = inApp(), name = esc(it.s || host(it.u));
    const dek = it.x && norm(it.x) !== norm(it.t) ? `<p class="kx-r-dek">${esc(it.x)}</p>` : '', more = related(it, 4), nx = rList[rIdx + 1];
    const note = it.fx ? '' : `<p class="kx-r-note">${name} does not allow its articles to be shown inside other apps, so this is its own summary. ${app ? 'The full article opens here in the app.' : `The full article opens on its site.`}${it.pw ? ` ${name} may ask you to subscribe.` : ''}</p>`;
    return `<header class="kx-r-bar"><span class="kx-r-src"><span class="kx-r-ini" aria-hidden="true">${esc((it.s || '?').trim().replace(/^The /, '').charAt(0).toUpperCase())}</span><span><b>${name}</b><small><span class="kx-r-when">${esc(ago(it.d))}</span>${it.rt && it.fx ? `<span>, ${it.rt} min read</span>` : ''}</small></span></span>
        <span class="kx-r-nav">${it.fx ? `<button type="button" class="kx-r-b" data-rsize aria-label="Text size: ${SIZES[size][0]}. Tap to change" title="Text size">${I.aa}</button>` : ''}${rList.length > 1 ? `<button type="button" class="kx-r-b" data-rprev aria-label="Previous story"${rIdx ? '' : ' disabled'}>‹</button><span class="kx-r-pos">${pos}</span><button type="button" class="kx-r-b" data-rnext aria-label="Next story"${rIdx < rList.length - 1 ? '' : ' disabled'}>›</button>` : ''}</span>
        <button type="button" class="kx-r-b kx-r-x" data-rclose aria-label="Close the story">×</button><i class="kx-r-prog" aria-hidden="true"></i></header>
      <article class="kx-r-in" style="--kx-rs:${SIZES[size][1]}">
        <div class="kx-r-tags">${tags(it)}${it.pw && !it.fx ? '<span class="kx-n-tag kx-r-pw">Subscription</span>' : ''}</div>
        <h2 class="kx-r-h" id="kxrH">${esc(it.t)}</h2>
        ${dek}
        ${it.img && !it.fx ? `<figure class="kx-r-fig"><img src="${esc(it.img)}" alt="" referrerpolicy="no-referrer" onerror="this.parentNode.remove()"><figcaption>Image: ${name}</figcaption></figure>` : ''}
        ${it.fx ? '<div class="kx-r-text" data-rtext><div class="kx-r-sk" aria-label="Loading the article"><i></i><i></i><i></i><i></i><i></i></div></div>' : ''}
        <div class="kx-r-cta"><a class="kx-btn${it.fx ? '' : ' pri'}" href="${esc(it.u)}" target="_blank" rel="noopener" data-rout>${it.fx ? `Original at ${name}` : app ? 'Read the full article' : `Read it at ${name}`} ${I.out}</a>${O.ask ? '<button type="button" class="kx-btn" data-rask>✦ What it means</button>' : ''}<button type="button" class="kx-btn kx-ico" data-rshare aria-label="Share this story">${window.SHARE ? SHARE.ICON : '↗'}</button></div>
        ${note}<div class="kx-r-terms" data-rterms></div>
        ${nx ? `<button type="button" class="kx-r-nx" data-rnext><small>Next story</small><b>${esc(nx.t)}</b><span>${esc(nx.s)}${nx.fx ? `, full article, ${nx.rt || 1} min` : ''}</span></button>` : ''}
        ${more.length ? `<section class="kx-r-more"><h3>More on this</h3><ul class="kx-n-list${more.some(x => x.img) ? '' : ' nopics'}">${more.map(x => `<li><a href="${esc(x.u)}" data-rrel="${esc(key(x))}">${more.some(y => y.img) ? img(x, 'kx-n-thumb') : ''}<span><b>${esc(x.t)}</b><small>${esc(x.s || host(x.u))}, ${esc(ago(x.d))}${x.fx ? ', full article' : ''}</small></span></a></li>`).join('')}</ul></section>` : ''}
      </article>`;
  }
  /* words worth explaining and clips on the same story, below the article: the publisher's own text is never touched */
  function helps(it, r, tok) { if (!window.LEARN || !window.VID) return; Promise.allSettled([LEARN.load(), VID.load()]).then(() => { const el = R && R.querySelector('[data-rterms]'); if (!el || tok !== rTok || !LEARN.G) return; const flat = r ? r.b.map(x => { try { return line(typeof x === 'string' ? x : x.slice(1)).replace(/<[^>]+>/g, ' '); } catch (e) { return ''; } }).join(' ') : '', t = LEARN.inText(`${it.t}. ${it.x || ''} ${flat}`, 6), v = VID.related(it.t, 2); el.innerHTML = (t.length ? `<h3>Words in this story</h3><div class="gl-cs">${t.map(LEARN.chip).join('')}</div>` : '') + (v.length ? `<h3>Watch</h3><div data-vl>${v.map(VID.row).join('')}</div>` : ''); }); }
  async function paintReader() {
    const it = rList[rIdx]; if (!R || !it) return;
    const panel = R.querySelector('.kx-r-panel'), tok = ++rTok; panel.innerHTML = readerHTML(it); panel.scrollTop = 0; prog();
    R.setAttribute('aria-label', it.t);
    const c = R.querySelector('.kx-r-x'); if (c) c.focus({ preventScroll: true });
    if (!it.fx) { helps(it, null, tok); return; }
    const r = await textOf(it); if (tok !== rTok) return; const el = panel.querySelector('[data-rtext]'); if (!el) return;
    if (r) { const d = panel.querySelector('.kx-r-dek'), first = r.b.length ? line(typeof r.b[0] === 'string' ? r.b[0] : r.b[0].slice(1)).replace(/<[^>]+>/g, '') : ''; if (d && norm(first).startsWith(norm(d.innerHTML).slice(0, 60))) d.remove(); el.innerHTML = bodyHTML(it, r); prog(); }
    else el.innerHTML = `<p class="kx-r-note">The article did not load. Check your connection, or read it at ${link(it.u, esc(it.s))}.</p>`;
    helps(it, r, tok);
  }
  function prog() { const p = R && R.querySelector('.kx-r-panel'), b = p && p.querySelector('.kx-r-prog'); if (b) { const t = p.querySelector('[data-rtext]'), end = t ? t.offsetTop + t.offsetHeight - p.clientHeight * .7 : 0; b.style.transform = `scaleX(${t && end > 200 ? Math.max(0, Math.min(1, p.scrollTop / end)).toFixed(3) : 0})`; } }
  /* who the stories come from, and which publishers let us show whole articles */
  function about() {
    if (!R) build(); const P = {}; sources.forEach(s => { if (s.ok !== false && s.n) P[s.name] = Object.assign(P[s.name] || { n: 0 }, { about: s.about || '', full: s.full }); }); items.forEach(it => { if (it.s) { P[it.s] = P[it.s] || { n: 0, about: '' }; P[it.s].n++; if (it.fx) P[it.s].w = (P[it.s].w || 0) + 1; } });
    const L = Object.entries(P).filter(([, v]) => v.n).sort((a, b) => a[0].replace(/^The /, '').localeCompare(b[0].replace(/^The /, ''))), W = L.filter(([, v]) => v.w), H = L.filter(([, v]) => !v.w);
    const col = (t, q, a) => a.length ? `<h3>${t}</h3><p>${q}</p><ul class="kx-r-srcs">${a.map(([n, v]) => `<li><button type="button" data-rsrc="${esc(n)}"><b>${esc(n)}</b><small>${esc(v.about)}</small><span>${v.n}</span></button></li>`).join('')}</ul>` : '';
    const panel = R.querySelector('.kx-r-panel'); rTok++; rList = [];
    panel.innerHTML = `<header class="kx-r-bar"><span class="kx-r-src"><span class="kx-r-ini" aria-hidden="true">${I.book}</span><span><b>Our sources</b><small>${L.length} publishers</small></span></span><button type="button" class="kx-r-b kx-r-x" data-rclose aria-label="Close">×</button></header>
      <div class="kx-r-in kx-r-ab"><h2 class="kx-r-h" id="kxrH">Where this news comes from</h2><p class="kx-r-dek">Established news organisations, official bodies, universities and nonprofit newsrooms. One rule for all of them, whatever their politics: named editors, a public corrections policy, and news pages only. Opinion pieces are left out.</p>
      ${col('Whole articles, readable here', 'These publishers allow their articles to be shown elsewhere, with credit.', W)}${col('Headlines and summaries', 'These publishers keep the full article on their own site, so it opens there.', H)}</div>`;
    show(); panel.scrollTop = 0; const c = R.querySelector('.kx-r-x'); if (c) c.focus({ preventScroll: true });
  }
  function build() {
    R = document.createElement('div'); R.className = 'kx-reader'; R.hidden = true; R.setAttribute('role', 'dialog'); R.setAttribute('aria-modal', 'true');
    R.innerHTML = '<div class="kx-r-scrim" data-rclose></div><div class="kx-r-panel" aria-labelledby="kxrH"></div>';
    document.body.appendChild(R); R.querySelector('.kx-r-panel').addEventListener('scroll', prog, { passive: true });
    R.addEventListener('click', ev => {
      const t = ev.target;
      const sz = t.closest('[data-rsize]'); if (sz) { size = (size + 1) % SIZES.length; try { localStorage.setItem('kx-read-size', size); } catch (e) { /* storage blocked */ } const a = R.querySelector('.kx-r-in'); if (a) a.style.setProperty('--kx-rs', SIZES[size][1]); sz.setAttribute('aria-label', `Text size: ${SIZES[size][0]}. Tap to change`); if (window.HAPTIC) HAPTIC.tick(); return; }
      const sr = t.closest('[data-rsrc]'); if (sr) { close(); srcF = sr.dataset.rsrc; filt = 'all'; shown = 24; paint(); if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
      if (t.closest('[data-rclose]')) { close(); return; }
      if (t.closest('[data-rprev]')) { step(-1); return; }
      if (t.closest('[data-rnext]')) { step(1); return; }
      const rel = t.closest('[data-rrel]'); if (rel && !ev.metaKey && !ev.ctrlKey && !ev.shiftKey) { ev.preventDefault(); const x = byId.get(rel.dataset.rrel); if (x) { rList = [x].concat(related(x, 8)); rIdx = 0; paintReader(); if (window.HAPTIC) HAPTIC.tick(); } return; }
      const it = rList[rIdx];
      if (t.closest('[data-rask]') && it && O.ask) { close(); setTimeout(() => O.ask(O.askText ? O.askText(it) : `What does this news mean: "${it.t}"?`, it), 80); return; }
      if (t.closest('[data-rshare]') && it && window.SHARE) { SHARE.link({ title: it.t, text: `${it.t} (${it.s})`, url: it.u }); return; }
    });
    document.addEventListener('keydown', ev => {   // the whole page while a story is open, wherever focus is
      if (!R || R.hidden) return;
      if (ev.key === 'Escape') { ev.preventDefault(); close(); return; }
      if ((ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') && !/^(input|textarea|select)$/i.test(ev.target.tagName)) { ev.preventDefault(); step(ev.key === 'ArrowRight' ? 1 : -1); return; }
      if (ev.key === 'Tab') {   // keep focus inside the story
        const f = [...R.querySelectorAll('.kx-r-panel button:not([disabled]), .kx-r-panel a[href]')]; if (!f.length) return;
        const a = f[0], b = f[f.length - 1];
        if (ev.shiftKey && document.activeElement === a) { ev.preventDefault(); b.focus(); } else if (!ev.shiftKey && document.activeElement === b) { ev.preventDefault(); a.focus(); }
      }
    });
    // swipe left or right on a phone for the next or previous story
    let x0 = null, y0 = 0;
    R.addEventListener('touchstart', ev => { const p = ev.touches[0]; x0 = p.clientX; y0 = p.clientY; }, { passive: true });
    R.addEventListener('touchend', ev => { if (x0 == null) return; const p = ev.changedTouches[0], dx = p.clientX - x0, dy = p.clientY - y0; x0 = null; if (Math.abs(dx) > 70 && Math.abs(dy) < 45) step(dx < 0 ? 1 : -1); }, { passive: true });
    addEventListener('popstate', () => { if (R && !R.hidden) { rPushed = false; close(true); } });
  }
  function step(d) { const k = rIdx + d; if (k < 0 || k >= rList.length) return; rIdx = k; paintReader(); if (window.HAPTIC) HAPTIC.tick(); }
  function open(it, list) {
    if (typeof it === 'string') it = byId.get(it) || items.find(x => x.u === it);
    if (!it) return;
    if (!R) build();
    rList = (list && list.length ? list : [it].concat(related(it, 8))).filter(Boolean);
    rIdx = Math.max(0, rList.indexOf(it)); if (rList[rIdx] !== it) { rList.unshift(it); rIdx = 0; }
    show(); paintReader(); if (window.HAPTIC) HAPTIC.tap();
  }
  function show() {
    if (!R.hidden) return;
    rLast = document.activeElement; R.hidden = false; document.documentElement.classList.add('kx-lock', 'kx-reading');
    // the phone's back button (and the browser's) closes the story instead of leaving the page
    try { history.pushState(Object.assign({}, history.state, { kxReader: 1 }), ''); rPushed = true; } catch (e) { rPushed = false; }
  }
  function close(fromHistory) {
    if (!R || R.hidden) return;
    R.hidden = true; document.documentElement.classList.remove('kx-lock', 'kx-reading');
    if (!fromHistory && rPushed) { rPushed = false; try { history.back(); } catch (e) { /* ignore */ } }
    if (rLast && rLast.focus) try { rLast.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  // any headline link the kit draws (cards, drawer lists, side panels) opens in the reader;
  // a middle-click or Ctrl/⌘-click still opens the publisher in a new tab
  let wired = false;
  function wire() {
    if (wired) return; wired = true;
    document.addEventListener('click', ev => {
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      const a = ev.target.closest && ev.target.closest('a[data-nid]'); if (!a) return;
      const it = byId.get(a.dataset.nid); if (!it) return;
      ev.preventDefault();
      let list = null;
      if (a.closest('[data-ngrid]')) list = view;
      else { const ul = a.closest('[data-nlist]'); if (ul) list = [...ul.querySelectorAll('a[data-nid]')].map(x => byId.get(x.dataset.nid)).filter(Boolean); }
      open(it, list);
    }, true);
  }
  function init(o) { O = o || {}; if (O.page) shown = O.page; wire(); return { load, render }; }
  return { init, load, render, listHTML, ago, open, close, related, get items() { return items; }, get asOf() { return asOf; }, refresh: refreshLive, repaint: paint };
})();

window.NEWS = NEWS;
