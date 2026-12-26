/* Probable Atlas · the insights reel. On the page it is a strip of picture cards, each one reading that matters now, with arrows at both
   ends, a line that shows where you are, and a first-visit hint to swipe. It turns by itself until you touch it. Tap a card and it opens
   full screen in the viewer (kit-deck.js): swipe left for the next, right to go back. Saved insights stay on this device. */
const REELVIZ = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let n = 0;
  function spark(data, o = {}) {
    const d = (data || []).filter(v => v != null && isFinite(v)); if (d.length < 2) return ''; const W = o.w || 240, H = o.h || 56, p = o.pad || 4, lo = Math.min(...d), hi = Math.max(...d), id = 'rz' + (++n);
    const X = i => p + i * (W - 2 * p) / (d.length - 1), Y = v => H - p - (hi > lo ? (v - lo) / (hi - lo) : 0.5) * (H - 2 * p), pts = d.map((v, i) => `${X(i).toFixed(1)} ${Y(v).toFixed(1)}`), e = pts[pts.length - 1].split(' ');
    return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(o.label || 'Trend')}"><defs><linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".42"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></linearGradient></defs><path d="M${pts[0].split(' ')[0]} ${H}L${pts.join('L')}L${e[0]} ${H}Z" fill="url(#${id})"/><path d="M${pts.join('L')}" fill="none" stroke="currentColor" stroke-width="${o.sw || 2.2}" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/><circle cx="${e[0]}" cy="${e[1]}" r="${o.r || 3.2}" fill="#fff"/></svg>`;
  }
  function bars(data, o = {}) {
    const d = (data || []).filter(b => b && isFinite(b.v)).slice(0, 12); if (!d.length) return ''; const W = 240, H = o.h || 66, lab = d.some(b => b.label), room = W / d.length / (d.length > 8 ? 4.7 : 5.5), only = d.some(b => String(b.label || '').length > room), h0 = lab ? H - 15 : H, lo = Math.min(0, ...d.map(b => b.v)), hi = Math.max(0, ...d.map(b => b.v)), s = (hi - lo) || 1, z = h0 - 2 - (0 - lo) / s * (h0 - 4), bw = W / d.length;
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || 'Bars')}">${d.map((b, i) => { const h = Math.max(2, Math.abs(b.v) / s * (h0 - 4)); return `<rect x="${(i * bw + bw * 0.16).toFixed(1)}" y="${(b.v >= 0 ? z - h : z).toFixed(1)}" width="${(bw * 0.68).toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(4, bw * 0.2).toFixed(1)}" fill="currentColor" opacity="${b.hot || (i === d.length - 1 && !d.some(x => x.hot)) ? 1 : 0.46}"/>${lab && (!only || b.hot || (i === d.length - 1 && !d.some(x => x.hot))) ? `<text x="${(only ? (i < d.length / 3 ? i * bw + bw * 0.16 : i > d.length * 2 / 3 - 1 ? (i + 1) * bw - bw * 0.16 : i * bw + bw / 2) : i * bw + bw / 2).toFixed(1)}" y="${H - 2}" text-anchor="${only ? (i < d.length / 3 ? 'start' : i > d.length * 2 / 3 - 1 ? 'end' : 'middle') : 'middle'}" font-size="${only ? 11.5 : d.length > 8 ? 9 : 10.5}" fill="rgba(255,255,255,.85)">${esc(String(b.label))}</text>` : ''}`; }).join('')}</svg>`;
  }
  function ring(p, o = {}) { const c = 2 * Math.PI * 24, q = Math.max(0, Math.min(1, p)); return `<svg viewBox="0 0 60 60" width="60" height="60" style="width:60px" role="img" aria-label="${esc(o.label || Math.round(p * 100) + '%')}"><circle cx="30" cy="30" r="24" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="7"/><circle cx="30" cy="30" r="24" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(q * c).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 30 30)"/></svg>`; }
  function scale(o) {   // where a reading sits between its lowest and highest
    const q = Math.max(0, Math.min(1, (o.v - o.lo) / ((o.hi - o.lo) || 1))); return `<svg viewBox="0 0 240 34" role="img" aria-label="${esc(o.label || '')}"><rect x="0" y="6" width="240" height="7" rx="3.5" fill="rgba(255,255,255,.22)"/><rect x="0" y="6" width="${(q * 240).toFixed(1)}" height="7" rx="3.5" fill="currentColor"/><circle cx="${(4 + q * 232).toFixed(1)}" cy="9.5" r="7" fill="#fff"/><text x="0" y="31" font-size="11" fill="rgba(255,255,255,.8)">${esc(o.loT)}</text><text x="240" y="31" font-size="11" text-anchor="end" fill="rgba(255,255,255,.8)">${esc(o.hiT)}</text></svg>`;
  }
  function split(c) { const P = [c.a, c.d, c.h].filter(p => p && p.p > 0.001), t = P.reduce((s, p) => s + p.p, 0) || 1; let x = 0; return `<svg viewBox="0 0 240 34" role="img" aria-label="${esc(P.map(p => p.label + ' ' + Math.round(p.p * 100) + '%').join(', '))}">${P.map((p, i) => { const w = p.p / t * 240, r = `<rect x="${x.toFixed(1)}" y="4" width="${Math.max(1, w - 2).toFixed(1)}" height="11" rx="3" fill="currentColor" opacity="${[1, .4, .62][i]}"/>`; x += w; return r; }).join('')}<text x="0" y="31" font-size="11" fill="rgba(255,255,255,.85)">${esc(P[0].label)}</text><text x="240" y="31" font-size="11" text-anchor="end" fill="rgba(255,255,255,.85)">${esc(P[P.length - 1].label)}</text></svg>`; }
  function draw(c, o = {}) { if (!c) return ''; if (c.type === 'spark') return spark(c.data, Object.assign({ label: c.label }, o)); if (c.type === 'bars') return bars(c.data, Object.assign({ label: c.label }, o)); if (c.type === 'ring') return ring(c.p, c); if (c.type === 'scale') return scale(c); if (c.type === 'split') return split(c); return ''; }
  return { spark, bars, ring, scale, draw };
})();
window.REELVIZ = REELVIZ;

const SAVED = (() => {   // insights kept for later, on this device
  const K_ = 'atlas-saved', get = () => { try { return JSON.parse(localStorage.getItem(K_) || '[]') || []; } catch (e) { return []; } }, put = l => { try { localStorage.setItem(K_, JSON.stringify(l.slice(0, 60))); } catch (e) { /* storage blocked */ } }, key = s => s.mod + ':' + s.id;
  const has = s => get().some(x => key(x) === key(s));
  function toggle(s) { const l = get(), i = l.findIndex(x => key(x) === key(s)); if (i >= 0) l.splice(i, 1); else l.unshift({ id: s.id, mod: s.mod, kicker: s.kicker, title: s.title, value: s.value, tone: s.tone, sub: s.sub, ask: s.ask, chart: s.chart, at: Date.now() }); put(l); document.dispatchEvent(new CustomEvent('atlas:saved')); return i < 0; }
  return { list: get, has, toggle, key };
})();
window.SAVED = SAVED;

const REEL = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches, fine = () => matchMedia('(hover:hover) and (pointer:fine)').matches;
  const DUR = 9000; let O = {}, L = [], host = null, timer = 0, at = 0, touched = false, vis = false, hold = false, taught = 0;
  /* an insight from any page ({id, tag, tone, text, val, ask, go, story}) becomes a slide */
  function norm(it, i, mod) {
    const s = it.story || {}, k = it.mod || mod, m = SUITE.get(k), f = it.f || m.f[i % m.f.length];
    return { id: it.id, mod: k, kicker: s.kicker || it.kicker || it.tag || m.name, title: s.title || it.title || it.text, text: it.text, value: s.value != null ? s.value : it.value != null ? it.value : it.val, tone: it.tone === 'info' || it.tone === 'live' ? '' : it.tone || '', sub: s.sub || it.sub || '', chart: s.chart || it.chart, ask: it.ask || `Explain this: ${s.title || it.text || it.title} (${it.val || s.value || it.value || ''})`, go: it.go, href: it.href, f };
  }
  const val = s => s.value != null && s.value !== '' ? `<b class="rl-v ${esc(s.tone)}">${esc(s.value)}</b>` : '';
  const card = (s, i) => `<article class="rl-c" data-i="${i}" style="${SUITE.vars(s.mod)};--fx:${s.f[0]}%;--fy:${s.f[1]}%;--fz:${s.f[2]}">${SUITE.pic(s.mod, { sizes: '(max-width:760px) 110vw, 420px', shape: 'wide' })}
    <button type="button" class="rl-o" data-rl="${i}" aria-label="${esc(`${s.kicker}: ${s.title} ${s.value || ''}. Open full screen`)}"><span class="rl-p"><span class="rl-k">${SUITE.icon(s.mod)}${esc(s.kicker)}</span>${val(s)}<span class="rl-t">${esc(s.title)}</span>${s.chart ? `<span class="rl-z">${REELVIZ.draw(s.chart, { h: s.chart.type === 'bars' ? 58 : 44 })}</span>` : ''}</span></button>
    <span class="rl-s"><button type="button" data-sv="${i}" class="${SAVED.has(s) ? 'on' : ''}" aria-pressed="${SAVED.has(s)}" aria-label="Save this insight">${SUITE.ui('heart')}</button></span><span class="rl-g" aria-hidden="true"><i></i></span></article>`;
  const track = () => host && host.querySelector('.rl-track');
  function paint() {
    if (!host) return; host.hidden = !L.length; if (!L.length) return;
    host.innerHTML = `<div class="rl-h wrap"><div><h2>${esc(O.title || 'Insights')}</h2>${O.lede ? `<p>${esc(O.lede)}</p>` : ''}</div><div class="rl-ctl">${O.more || ''}<button type="button" class="ag-btn sm" data-rlc="play">${SUITE.ui('play')}Play full screen</button></div></div>${O.chips || ''}<div class="rl-w"><div class="rl-track" tabindex="0" role="region" aria-roledescription="carousel" aria-label="Insight cards. Swipe or use the arrow keys to move">${L.map(card).join('')}</div>
      <button type="button" class="rl-ar l" data-rlc="prev" aria-label="Back">${SUITE.ui('left')}</button><button type="button" class="rl-ar r" data-rlc="next" aria-label="Next">${SUITE.ui('right')}</button><div class="rl-hint" aria-hidden="true">${SWIPE.HAND}<span>${fine() ? 'More this way' : 'Swipe left or right'}</span></div></div>
      <div class="rl-nav wrap"><button type="button" class="rl-au" data-rlc="auto"></button><div class="rl-bar" role="presentation"><i></i></div><span class="rl-say" aria-live="off"></span></div>`;
    const t = track(); t.style.setProperty('--rl', '6.5s'); auto();
    t.addEventListener('pointerdown', stop, { passive: true }); t.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) stop(); }, { passive: true }); t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); stop(); step(e.key === 'ArrowRight' ? 1 : -1); } });
    t.addEventListener('mouseenter', () => { hold = true; t.classList.add('rl-hold'); clearTimeout(timer); }); t.addEventListener('mouseleave', () => { hold = false; t.classList.remove('rl-hold'); tick(); });
    let q = 0; t.addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; where(); }); }, { passive: true }); where(); requestAnimationFrame(where);
    host.querySelector('.rl-bar').addEventListener('pointerdown', slide);
  }
  /* where you are: the line, the count, and arrows that switch off at either end */
  function where() {
    const t = track(); if (!t) return; const C_ = t.children, w = C_.length > 1 ? C_[1].offsetLeft - C_[0].offsetLeft : C_[0].offsetWidth, max = t.scrollWidth - t.clientWidth, x = t.scrollLeft, a = Math.min(L.length - 1, Math.round(x / w)), vw = t.clientWidth - (C_[0].offsetLeft - t.offsetLeft) * 2, see = Math.max(1, Math.floor((vw + 20) / w)), first = x >= max - 4 ? Math.max(0, L.length - see) : a, b = Math.min(L.length, first + see), i = host.querySelector('.rl-bar i');
    i.style.width = (Math.min(1, see / L.length) * 100).toFixed(1) + '%'; i.style.left = ((max > 0 ? x / max : 0) * (1 - Math.min(1, see / L.length)) * 100).toFixed(1) + '%';
    host.querySelector('.rl-say').textContent = max < 8 ? `${L.length} insights` : see > 1 ? `${first + 1} to ${b} of ${L.length}` : `${first + 1} of ${L.length}`;
    host.querySelector('.rl-ar.l').disabled = x < 6; host.querySelector('.rl-ar.r').disabled = x >= max - 6; host.classList.toggle('rl-fits', max < 8);
    if (touched && x > w * 0.6 && !SWIPE.seen('strip')) learned();
  }
  function slide(e) {   // the line can be dragged or tapped too
    const b = e.currentTarget, t = track(), mv = ev => { const r = b.getBoundingClientRect(); t.scrollTo({ left: Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * (t.scrollWidth - t.clientWidth), behavior: 'instant' }); }; stop(); b.setPointerCapture(e.pointerId); t.style.scrollSnapType = 'none'; mv(e); const up = () => { t.style.scrollSnapType = ''; b.removeEventListener('pointermove', mv); }; b.addEventListener('pointermove', mv); b.addEventListener('pointerup', up, { once: true }); b.addEventListener('pointercancel', up, { once: true });
  }
  const learned = () => { SWIPE.mark('strip'); const h = host.querySelector('.rl-hint'); if (h) h.classList.remove('on'); track().classList.remove('rl-nudge'); };
  function stop() { touched = true; clearTimeout(timer); host.querySelectorAll('.now').forEach(x => x.classList.remove('now')); const h = host.querySelector('.rl-hint'); if (h) h.classList.remove('on'); track().classList.remove('rl-nudge'); auto(); }
  function auto() { const b = host && host.querySelector('.rl-au'); if (!b) return; const on = !touched && !calm(); b.innerHTML = SUITE.ui(on ? 'pause' : 'play'); b.setAttribute('aria-label', on ? 'Stop the cards turning by themselves' : 'Let the cards turn by themselves'); }
  function step(d) { const t = track(); if (!t) return; const w = t.querySelector('.rl-c').offsetWidth + 14; t.scrollBy({ left: d * Math.max(w, Math.floor(t.clientWidth / w - 0.3) * w), behavior: calm() ? 'instant' : 'smooth' }); }
  /* the first visit: the cards lean to the left once or twice and a hand shows the way */
  function teach() { if (taught || touched || SWIPE.seen('strip') || !vis || DECK.isOpen) return; taught = 1; setTimeout(() => { const t = track(), h = host.querySelector('.rl-hint'); if (!t || touched || t.scrollWidth - t.clientWidth < 8) return; h.classList.add('on'); if (!calm()) t.classList.add('rl-nudge'); setTimeout(() => { h.classList.remove('on'); t.classList.remove('rl-nudge'); }, 5200); }, 900); }
  function tick() {   // the strip turns one card at a time while it is on screen and untouched
    clearTimeout(timer); if (touched || hold || !vis || calm() || DECK.isOpen || document.hidden || L.length < 2) return; const t = track(), C_ = [...t.querySelectorAll('.rl-c')]; C_.forEach((c, i) => c.classList.toggle('now', i === at));
    timer = setTimeout(() => { at = (at + 1) % L.length; const c = C_[at], pad = parseFloat(getComputedStyle(t).scrollPaddingLeft) || 0; t.scrollTo({ left: at === 0 ? 0 : c.offsetLeft - pad, behavior: 'smooth' }); tick(); }, 6500);
  }
  function mount(el, o) {
    host = typeof el === 'string' ? document.querySelector(el) : el; if (!host) return; O = o || {}; host.classList.add('rl'); host.setAttribute('aria-label', O.title || 'Insights');
    host.addEventListener('click', e => {
      const sv = e.target.closest('[data-sv]'); if (sv) { save(L[+sv.dataset.sv], sv); return; }
      const c = e.target.closest('[data-rlc]'); if (c) { const a = c.dataset.rlc; if (a === 'play') open(L, 0); else if (a === 'auto') { if (touched) { touched = false; at = Math.round(track().scrollLeft / (track().querySelector('.rl-c').offsetWidth + 14)); auto(); hold = false; tick(); } else stop(); } else { stop(); if (a === 'next') SWIPE.mark('strip'); step(a === 'next' ? 1 : -1); } return; }
      const b = e.target.closest('[data-rl]'); if (b) open(L, +b.dataset.rl);
    });
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis) { tick(); teach(); } else clearTimeout(timer); }, { threshold: 0.35 }).observe(host);
    document.addEventListener('visibilitychange', tick); addEventListener('resize', () => { if (host && track()) where(); });
  }
  let sig = ''; function chips(h) { O.chips = h; const c = host && host.querySelector('.rl-chips'); if (c) c.outerHTML = h; }
  function set(items, mod) { const n = (items || []).filter(x => x && (x.text || x.title || x.story)).map((x, i) => norm(x, i, mod)), s = JSON.stringify(n.map(x => [x.id, x.value, x.title])); if (s === sig) return; sig = s; L = n; at = 0; paint(); if (vis) { tick(); teach(); } }
  function save(s, b) { const on = SAVED.toggle(s); if (b) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); } if (window.HAPTIC) HAPTIC[on ? 'success' : 'tick'](); if (window.ALERT && ALERT.toast) ALERT.toast({ title: on ? 'Saved' : 'Removed from saved', body: on ? 'Find it on the Atlas home.' : '' }); }

  /* ---------- full screen ---------- */
  let F = [];
  const rail = b => `<div class="rf-r">${b.map(([a, l, ic, on]) => `<div><button type="button" class="rf-b${on ? ' on' : ''}" data-dk="${a}" aria-label="${esc(l)}">${ic}</button><span>${esc(l)}</span></div>`).join('')}</div>`;
  const slideHTML = s => `${SUITE.pic(s.mod, { shape: 'tall', sizes: '(max-width:760px) 100vw, 430px', eager: true })}<div class="rf-p"><span class="rl-k">${SUITE.icon(s.mod)}${esc(s.kicker)}</span>${val(s)}<h3>${esc(s.title)}</h3>${s.sub ? `<p>${esc(s.sub)}</p>` : ''}${s.chart ? `<div class="rl-z">${REELVIZ.draw(s.chart, { h: 74 })}</div>` : ''}</div>${rail([['save', 'Save', SUITE.ui('heart'), SAVED.has(s)], ['share', 'Share', SUITE.ui('share')], ['ask', 'Ask', SUITE.face()], ['go', 'Open', SUITE.ui('open')]])}`;
  function open(list, i) {
    F = (list && list.length ? list : L).map((x, j) => x.f && x.kicker != null ? x : norm(x, j, SUITE.cur)); if (!F.length) return; clearTimeout(timer);
    DECK.open({ label: 'Insights', n: F.length, start: i || 0, mod: j => F[j].mod, title: j => F[j].kicker, slide: j => slideHTML(F[j]), dur: () => DUR, top: `<button type="button" class="rf-b" data-dk="say" aria-label="Read aloud">${SUITE.ui('sound')}</button>`, act, hide: hush,
      end: { title: 'You are up to date', text: F.length > 1 ? `That was all ${F.length} insights. They refresh through the day.` : 'Insights refresh through the day.', html: `<div class="dk-end-b"><button type="button" class="ag-btn pri" data-dk="again">${SUITE.ui('hist')}Start again</button>${O.end || ''}<button type="button" class="ag-btn" data-dk="close">Close</button></div>` }, closed: () => { hush(); if (host && L.length) { paintSaved(); tick(); } } });
  }
  function act(a, b, i) {
    const s = F[i]; if (!s) return; if (a === 'save') return save(s, b); if (a === 'say') return say(s);
    if (a === 'share') { DECK.pause(true); if (window.SHARE) SHARE.share({ kicker: s.kicker, title: s.title, value: s.value, tone: s.tone, sub: s.sub, chart: s.chart, mod: s.mod }, { file: 'probable-atlas-insight' }); return; }
    if (a === 'ask') { DECK.close(); setTimeout(() => { if (typeof CH !== 'undefined' && (s.mod === SUITE.cur || SUITE.cur === 'home')) CH.open(s.ask); else SUITE.go(s.mod, { ask: s.ask }); }, 80); return; }
    if (a === 'go') { DECK.close(); if (typeof s.go === 'function') setTimeout(s.go, 60); else if (s.href) location.href = s.href; else if (s.mod !== SUITE.cur) SUITE.go(s.mod); }
  }
  let said = null; function hush() { if (said) { said = null; try { speechSynthesis.cancel(); } catch (e) { /* none */ } } }
  function say(s) { if (!('speechSynthesis' in window)) return; if (said) { hush(); DECK.pause(false); return; } DECK.pause(true); const u = said = new SpeechSynthesisUtterance([s.kicker, s.title, s.value, s.sub].filter(Boolean).join('. ')); u.onend = () => { if (said === u) { said = null; if (DECK.isOpen) DECK.next(); setTimeout(() => DECK.pause(false), 500); } }; speechSynthesis.speak(u); }
  function paintSaved() { host.querySelectorAll('[data-sv]').forEach(b => { const v = SAVED.has(L[+b.dataset.sv]); b.classList.toggle('on', v); b.setAttribute('aria-pressed', v); }); }
  return { mount, set, chips, open, close: () => DECK.close(), norm, rail, get items() { return L; }, get isOpen() { return DECK.isOpen; } };
})();
window.REEL = REEL;
/* pages that used the daily stories now open the reel */
window.STORY = { mount() { return { open: () => REEL.open() }; }, open: () => REEL.open(), close: () => REEL.close() };
