/* Probable Atlas, the home screen: today's insights from every module, the module launcher, one country across the whole Atlas
   (3D globe and card), the daily five, what you follow and saved, and the news. Everything here reads insights.json, one small
   file built from all twelve modules. */
const HOME = (() => {
  const { esc, ok, num } = K, { fv } = ATL, $ = s => document.querySelector(s);
  const ST = K.store('atlas-home', { lay: 'g', iso: '', vs: '', all: false, pins: [] }, ['lay', 'iso', 'vs', 'pins']);
  let S_ = { mods: {} }, CT = {}, P = null, filt = 'today';
  const BASE = () => window.ATLAS_DATA_BASE || (window.ATLAS_ROOT != null ? window.ATLAS_ROOT : '../') + 'data/';
  const ask = q => CH.open(q), go = (k, o) => SUITE.go(k, o), nm = i => (CT[i] && CT[i][0]) || i;
  const head = (t, p, r = '') => `<div class="sec-h ho-h"><div><h2>${esc(t)}</h2>${p ? `<p>${p}</p>` : ''}</div>${r}</div>`;
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);

  /* ---------- today's reel: one insight from each module, or a filter over all of them ---------- */
  const every = () => SUITE.MODS.flatMap(m => ((S_.mods[m.k] || {}).items || []).map(x => ({ ...x, mod: m.k, href: SUITE.url(m.k) })));
  const FILT = { today: ['Today', () => SUITE.MODS.map((m, j) => { const L = (S_.mods[m.k] || {}).items || [], x = L[(day + j) % Math.min(3, L.length)]; return x && { ...x, mod: m.k, href: SUITE.url(m.k) }; }).filter(Boolean)], up: ['Getting better', () => every().filter(x => x.tone === 'up')], down: ['Needs watching', () => every().filter(x => x.tone === 'down' || x.tone === 'warn')], saved: ['Saved', () => SAVED.list().map(s => ({ ...s, text: s.title, val: s.value, tag: s.kicker, href: SUITE.url(s.mod) }))] };
  const chips = () => `<div class="wrap rl-chips" role="group" aria-label="Choose insights">${Object.entries(FILT).filter(([k]) => k !== 'saved' || SAVED.list().length).map(([k, [l]]) => `<button type="button" class="chip" data-hf="${k}" aria-pressed="${k === filt}">${esc(l)}</button>`).join('')}</div>`;
  function reel(f) { filt = f && (f !== 'saved' || SAVED.list().length) ? f : 'today'; REEL.chips(chips()); REEL.set(FILT[filt][1](), 'home', true); }

  /* ---------- what moved since the last visit ---------- */
  function since() {
    const key = 'atlas-seen', now = {}, host = $('#hmSince'); let old = null; SUITE.MODS.forEach(m => { ((S_.mods[m.k] || {}).reads || []).forEach(r => { now[m.k + '|' + r.lab] = r.val; }); });
    try { old = JSON.parse(localStorage.getItem(key) || 'null'); if (!old || Date.now() - old.t > 5 * 36e5) localStorage.setItem(key, JSON.stringify({ t: Date.now(), v: now, p: old && old.v, pt: old && old.t })); else if (old.p) old = { t: old.pt, v: old.p }; } catch (e) { old = null; }
    const L = old ? Object.keys(now).filter(k => old.v[k] != null && old.v[k] !== now[k]).slice(0, 10) : []; if (L.length < 2) return; const h = Math.round((Date.now() - old.t) / 36e5);
    host.hidden = false; host.innerHTML = `<div class="ho-since-in glass"><b>Since your last visit, ${h < 36 ? `${h} hour${h === 1 ? '' : 's'}` : `${Math.round(h / 24)} days`} ago</b><div class="ho-since-l">${L.map(k => { const [m, l] = k.split('|'); return `<a href="${esc(SUITE.url(m))}"${SUITE.ext()} style="${SUITE.vars(m)}">${SUITE.icon(m)}<span>${esc(l)}</span><b>${esc(now[k])}</b><small>was ${esc(old.v[k])}</small></a>`; }).join('')}</div></div>`;
  }

  /* ---------- the twelve modules ---------- */
  const DEF_ORDER = ['pulse', 'econ', 'fin', 'comm', 'wx', 'ag', 'hunger', 'wealth', 'tech', 'conflict', 'pol', 'health'];
  function mods() {
    const O = [...ST.pins, ...DEF_ORDER.filter(k => !ST.pins.includes(k))].map(SUITE.get);
    $('#hmMods').innerHTML = head('Twelve modules', 'Pin the ones you use most and they move to the front.') + `<div class="ho-grid">${O.map((m, i) => {
      const r = S_.mods[m.k] || { reads: [] }, R = r.reads[0], pin = ST.pins.includes(m.k), f = m.f[0];
      return `<article class="ho-t ag-mt" style="${SUITE.vars(m.k)};--fx:${f[0]}%;--fy:${f[1]}%" data-tilt><a class="ho-a" href="${esc(SUITE.url(m.k))}"${SUITE.ext()} data-mt="${m.k}">${SUITE.pic(m.k, { sizes: i ? (i === 1 ? '(max-width:760px) 100vw, 640px' : '(max-width:760px) 80vw, 480px') : '(max-width:760px) 130vw, 900px', pos: `${f[0]}% ${f[1]}%`, eager: i < 2 })}<span class="ho-p"><span class="rl-k">${SUITE.icon(m.k)}${esc(m.name)}</span>${i > 1 && R ? `<b class="ho-v">${esc(R.val)}</b><span class="ho-l">${esc(R.lab)}</span>` : `<span class="ho-f">${esc(r.find || m.blurb)}</span>`}${i < 2 && r.reads.length ? `<span class="ho-rs">${r.reads.slice(0, i ? 2 : 4).map(x => `<span><small>${esc(x.lab)}</small><b>${esc(x.val)}</b></span>`).join('')}</span>` : ''}</span></a><button type="button" class="ho-pin${pin ? ' on' : ''}" data-pin="${m.k}" aria-pressed="${pin}" aria-label="${pin ? 'Unpin' : 'Pin'} ${esc(m.name)}">${PIN}</button></article>`;
    }).join('')}</div>`;
  }
  const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3.5h6l-.8 6.2 3.300 3.300v1.500H6.500V13l3.300-3.300zM12 14.500V21"/></svg>';

  /* ---------- the data hub: a square for every metric in the Atlas, colored by where it stands in its own past ---------- */
  let HB = null, hbWait = null; const HX = [], HM = new Map();
  const hubData = () => HB ? Promise.resolve(HB) : hbWait || (hbWait = ATL.json('hub-s.json').then(j => { SUITE.MODS.forEach(m => (j.m[m.k] || []).forEach(r => { const e = { id: m.k + '.' + r[0], m: m.k, n: r[1], t: r[2] < 0 ? null : r[2] / 100, v: r[3], d: r[4], c: r[5], y: r[6] }; HX.push(e); HM.set(e.id, e); })); return (HB = j); }).catch(() => { hbWait = null; return null; }));
  async function hub() {
    const j = await hubData(), el = $('#hmHub'); if (!j || !el) return; const n = j.n, tot = n.s + n.p; el.hidden = false;
    el.innerHTML = head('The data hub', `Each of these ${num(tot, 0)} squares is a metric, colored by where it stands in its own history.`) + `<div class="ho-hub" style="${SUITE.vars('hub')}"><a class="ag-mt ho-hbt" href="${esc(SUITE.url('hub'))}"${SUITE.ext()} data-tilt>${SUITE.pic('hub', { sizes: '(max-width:760px) 130vw, 640px', pos: '50% 46%' })}<span class="ho-p"><span class="ho-f">Every number in the Atlas, in one place</span><span class="ho-rs">${[['Values', K.big(n.pts + n.cells, 2)], ['Sources', num(n.src, 0)], ['Tested forecasts', num(n.fc, 0)], ['Links between metrics', num(n.found, 0)]].map(([l, v]) => `<span><small>${l}</small><b>${v}</b></span>`).join('')}</span><span class="ag-btn pri ho-hbo">Open the data hub</span></span></a>
      <section class="card ho-hbw"><div class="ho-wall" id="hmWall">${SUITE.MODS.map(m => { const L = HX.filter(e => e.m === m.k); return L.length ? `<div class="b" style="${SUITE.vars(m.k)}"><a class="w-h" href="${esc(SUITE.url('hub', { at: 'mod:' + m.k }))}"${SUITE.ext()}>${SUITE.icon(m.k)}<b>${esc(m.name)}</b><small>${L.length}</small></a><div class="w-c">${L.map(e => `<i data-w="${esc(e.id)}"${ok(e.t) ? ` style="background:${C.div(K.clamp((e.t - 0.5) * 2, -1, 1))}"` : ''}></i>`).join('')}</div></div>` : ''; }).join('')}</div>
      <div class="ho-wk"><span>Near its record low</span><i style="background:linear-gradient(90deg,${[-1, -0.5, 0, 0.5, 1].map(t => C.div(t)).join(',')})"></i><span>Near its record high</span></div><div class="ho-wp" id="hmPeek" aria-live="polite"></div></section></div>`;
    const w = $('#hmWall'), at = ev => { const x = document.elementFromPoint(ev.clientX, ev.clientY), i = x && x.closest && x.closest('[data-w]'); return i ? HM.get(i.dataset.w) : null; }, mv = ev => { const e = at(ev); if (e) peek(e); };
    w.addEventListener('pointermove', mv, { passive: true }); w.addEventListener('pointerdown', mv, { passive: true }); w.addEventListener('click', ev => { const e = at(ev); if (e && matchMedia('(hover:hover)').matches) SUITE.go('hub', { at: e.id }); });
    /* open on a metric people know, a different one each day */
    const st = ['comm.p_crude_oil', 'econ.UNRATE', 'wx.oni', 'fin.GC=F', 'health.le', 'conflict.n_interstate', 'ag.ffpi'].map(i => HM.get(i)).filter(Boolean); peek(st.length ? st[day % st.length] : HX[0]);
  }
  function peek(e) {
    const el = $('#hmPeek'); if (!el || !e || el.dataset.id === e.id) return; el.dataset.id = e.id; const old = document.querySelector('#hmWall i.on'), now = document.querySelector(`#hmWall [data-w="${CSS.escape(e.id)}"]`); if (old) old.classList.remove('on'); if (now) now.classList.add('on');
    el.innerHTML = `<span class="t"><b>${esc(e.n)}</b><small>${esc(SUITE.get(e.m).name)}</small></span><span class="v"><b>${esc(e.v)}</b>${e.d ? `<small>${esc(e.d)} ${e.c ? 'in ten years' : 'in a year'}</small>` : ''}</span><a class="btn sm" href="${esc(SUITE.url('hub', { at: e.id }))}"${SUITE.ext()}>Open</a>`;
  }

  /* ---------- one country, every module ---------- */
  // id: [name, unit words, better: 1 higher, -1 lower, 0 neither, decimals, main reading of its module, the daily-five question]
  const COL = {
    g: ['Economic growth this year', '%', 1, 1, 1, 'Which economy is growing faster this year?'], inf: ['Inflation this year', '%', -1, 1, 0, 'Where are prices rising faster this year?'], gdppc: ['Output per person', '$', 1, 0, 0, 'Which country produces more per person?'], unemp: ['Unemployment', '%', -1, 1, 0, 'Which has higher unemployment?'], debt: ['Government debt, share of GDP', '%', -1, 0, 0, 'Which government owes more for the size of its economy?'],
    stk: ['Main stock index this year', '%', 1, 1, 1], water: ['Renewable water used each year', '%', -1, 0, 1, 'Which uses more of its renewable water?'], e_lce: ['Low-carbon share of electricity', '%', 1, 0, 0, 'Which makes more of its electricity without carbon?'], tanom: ['Last year against the 1991 to 2020 average', '°C', -1, 2, 1, 'Where was last year further above its usual temperature?'], empc: ['CO₂ per person a year', ' t', -1, 1, 0, 'Where does the average person emit more CO₂?'],
    cyield: ['Grain harvested per hectare', ' t', 1, 1, 1, 'Whose farmers get more grain from each hectare?'], foodimp: ['Food, share of goods imports', '%', 0, 0, 0, 'Where does food make up more of what is imported?'], pou: ['People undernourished', '%', -1, 1, 1], stunt: ['Children under 5 stunted', '%', -1, 1, 0], pov3: ['Living on less than $3 a day', '%', -1, 1, 1], gini: ['Income inequality (Gini, 0 to 100)', '', -1, 1, 0, 'Where is income shared less equally?'],
    net: ['People who use the internet', '%', 1, 0, 1, 'Where do more people use the internet?'], rd: ['Research and development, share of GDP', '%', 1, 1, 0, 'Which spends more of its economy on research?'], deaths: ['Deaths in organized violence last year', '', -1, 0, 1], mil: ['Military spending, share of GDP', '%', 0, 1, 0, 'Which spends more of its economy on the military?'], edi: ['Electoral democracy index (V-Dem, 0 to 1)', '', 1, 2, 1, 'Which scores higher on the V-Dem electoral democracy index?'], wip: ['Women in parliament', '%', 1, 0, 0, 'Which has more women in parliament?'],
    le: ['Life expectancy', ' years', 1, 1, 1, 'Where do people live longer?'], u5: ['Deaths before age 5, per 1,000 births', '', -1, 1, 0], wgi: ['Political stability (−2.5 to 2.5)', '', 1, 1, 1]
  };
  const LAYERS = [['g', 'Growth'], ['inf', 'Inflation'], ['le', 'Life expectancy'], ['pou', 'Hunger'], ['tanom', 'Heat'], ['edi', 'Democracy'], ['deaths', 'Violence'], ['net', 'Internet']];
  const cix = id => P.c.findIndex(c => c.id === id), val = (i, id) => { const r = P.r[i], j = cix(id); return r && j >= 0 && ok(r[j]) ? (id === 'cyield' ? r[j] / 1000 : r[j]) : null; };
  const fmt = (id, v) => { const c = COL[id]; if (!ok(v)) return 'No data'; if (id === 'gdppc') return K.money(v, 0); const s = num(v, c[3]) + c[1]; return ['g', 'stk', 'tanom'].includes(id) && v > 0 ? '+' + s : id === 'deaths' ? K.big(v, v >= 1e4 ? 0 : 1).replace('.0', '') : s; };
  const RK = {}; function ranks(id) { if (RK[id]) return RK[id]; const L = Object.keys(P.r).map(i => [i, val(i, id)]).filter(x => ok(x[1])), g = COL[id][2]; L.sort((a, b) => g < 0 ? a[1] - b[1] : b[1] - a[1]); const v = L.map(x => x[1]); return (RK[id] = { n: L.length, of: i => { const x = val(i, id); return ok(x) ? v.findIndex(q => q === x) + 1 : null; }, L }); }
  const names = () => Object.keys(P.r).map(i => [i, nm(i)]).sort((a, b) => a[1].localeCompare(b[1]));
  function guess() { try { const r = (navigator.language || '').split('-')[1], n = r && new Intl.DisplayNames(['en'], { type: 'region' }).of(r.toUpperCase()), h = n && names().find(x => x[1] === n); return h ? h[0] : 'USA'; } catch (e) { return 'USA'; } }
  function card() {
    const a = ST.iso, b = ST.vs, ids = P.c.map(c => c.id).filter(id => COL[id]), by = SUITE.MODS.map(m => [m, ids.filter(id => P.c[cix(id)].k === m.k).filter(id => (ok(val(a, id)) || ok(val(b, id))) && (ST.all || COL[id][4]))]).filter(x => x[1].length), c = CT[a];
    const row = (m, id) => { const R = ranks(id), ra = R.of(a), rb = b ? R.of(b) : null, x = r => (100 - (r - 1) / Math.max(1, R.n - 1) * 100).toFixed(1); return `<button type="button" class="ho-row" data-ly="${id}" style="${SUITE.vars(m.k)}">${SUITE.icon(m.k)}<span class="n">${esc(COL[id][0])}</span><span class="v"><b>${esc(fmt(id, val(a, id)))}</b>${b ? `<i>${esc(fmt(id, val(b, id)))}</i>` : ''}</span><span class="t"><span class="tk">${rb ? `<u class="b" style="left:${x(rb)}%"></u>` : ''}${ra ? `<u style="left:${x(ra)}%"></u>` : ''}</span><small>${ra ? `${K.ord(ra)} of ${R.n}` : ''}</small></span></button>`; };
    $('#hmCard').innerHTML = `<div class="ho-c-h"><div><h3>${esc(nm(a))}</h3><p>${esc([c && c[5] ? fv(c[5], 'people') + ' people' : '', ok(val(a, 'gdppc')) ? `${fmt('gdppc', val(a, 'gdppc'))} of output each` : ''].filter(Boolean).join(', '))}</p></div>${FAV.btn('cty:' + a, nm(a), 'sm')}</div>
      <div class="ho-c-p"><label class="picker"><span class="sr">Country</span><select id="hmIso">${names().map(([i, n]) => `<option value="${i}"${i === a ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label><label class="picker"><span class="sr">Compare with</span><select id="hmVs"><option value="">Compare with</option>${names().filter(x => x[0] !== a).map(([i, n]) => `<option value="${i}"${i === b ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></label><button type="button" class="ag-ib" data-hm="dice" aria-label="Surprise me" title="Surprise me"><svg class="ag-i" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01" stroke-width="2.600"/></svg></button></div>
      ${b ? `<p class="ho-key"><span><u></u>${esc(nm(a))}</span><span><u class="b"></u>${esc(nm(b))}</span></p>` : ''}<div class="ho-rows">${by.map(([m, L]) => L.map(id => row(m, id)).join('')).join('')}</div><p class="src">Dots further to the right are better, where better is clear. Tap a reading to put it on the globe.</p>
      <div class="pill-row"><button type="button" class="btn sm" data-hm="all">${ST.all ? 'Show the main twelve' : `Show all ${ids.length} readings`}</button><a class="btn sm" href="${esc(SUITE.url('econ', { tab: a }))}"${SUITE.ext()}>Open its economy</a><button type="button" class="btn sm" data-hm="cask">${esc(GUIDE.ask)}</button></div>`;
  }
  let ctl = null, busy = false, geo = null;
  const land = () => { if (geo) return geo; const bin = atob(GLOBE_GEO.land), n = bin.length / 2, o = new Float32Array(n); for (let i = 0; i < n; i++) { let v = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8); if (v > 32767) v -= 65536; o[i] = v / 100; } return (geo = o); };
  function globe() {
    const id = ST.lay, c = COL[id], R = ranks(id), g = c[2], L = R.L.map(([iso, v]) => ({ iso, v, p: GLOBE_GEO.cent[iso] })).filter(x => x.p), sv = L.map(x => x.v).sort((x, y) => x - y), med = ['g', 'tanom', 'deaths'].includes(id) ? 0 : sv[Math.floor(sv.length / 2)], B = '#8fb4de', A = '#d99680';
    return { land: land(), countries: L.map(x => ({ iso: x.iso, name: nm(x.iso), lat: x.p[0], lon: x.p[1], value: x.v, text: fmt(id, x.v), rank: R.of(x.iso), of: R.n })), metric: { label: c[0], center: med, pos: g < 0 ? A : B, neg: g < 0 ? B : A } };
  }
  function layer(id) { if (!COL[id]) return; ST.lay = id; ST.save(); const c = COL[id], zero = ['g', 'tanom', 'deaths'].includes(id); $('#hmCap').innerHTML = `<b>${esc(c[0])}</b><span>${zero ? 'Spikes rise from zero.' : 'Spikes rise from the middle country.'} ${c[2] < 0 ? 'Coral is worse, blue is better.' : c[2] > 0 ? 'Blue is better, coral is worse.' : 'Blue is higher, coral is lower.'}</span>`; document.querySelectorAll('[data-hl]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.hl === id))); if (ctl) ctl.update(globe()); }
  function pick(iso, fly = true) { if (!P.r[iso]) return; ST.iso = iso; if (ST.vs === iso) ST.vs = ''; ST.save(); card(); const c = GLOBE_GEO.cent[iso]; if (fly && ctl && ctl.focus && c) ctl.focus(c[0], c[1]); if (window.HAPTIC) HAPTIC.tick(); }
  function world() {
    if (!P) { $('#hmWorld').remove(); return; } if (!P.r[ST.iso]) ST.iso = guess(); if (ST.vs && !P.r[ST.vs]) ST.vs = ''; if (!COL[ST.lay] || cix(ST.lay) < 0) ST.lay = 'g';
    $('#hmWorld').innerHTML = head('One country, every module', 'Turn the globe, tap a country and see where it stands from growth to life expectancy.') + `<div class="ho-world"><section class="stage3 px3d" id="hmGlobe" aria-label="3D globe of one reading for every country"><div class="m3-cap" id="hmCap"></div><div class="px3d-fallback">Loading the globe</div><div class="m3-chips" role="group" aria-label="Reading on the globe">${LAYERS.filter(([id]) => cix(id) >= 0).map(([id, l]) => `<button type="button" data-hl="${id}">${esc(l)}</button>`).join('')}</div></section><section class="card" id="hmCard"></section></div>`;
    card(); layer(ST.lay); const el = $('#hmGlobe'), mount = async () => { if (busy) return; busy = true; try { const c = GLOBE_GEO.cent[ST.iso] || [20, -40]; ctl = await PX3D.mount(el, 'globe', globe(), { bg: '#0b1420', accent: getComputedStyle(document.documentElement).getPropertyValue('--ad').trim() || '#b1c6e2', centerLon: c[1], onPick: x => { if (x && x.iso) pick(x.iso, false); } }); PX3D.motionToggle(el, ctl); el.classList.add('on'); } catch (e) { el.classList.add('off'); } };
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); PX3D.idle(mount); } }, { rootMargin: '400px' }); io.observe(el); } else PX3D.idle(mount);
  }

  /* ---------- the daily five: which country has more? The same five for everyone each day ---------- */
  const G = { n: 0, qs: [], a: [], free: false }, rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const book = () => { try { return JSON.parse(localStorage.getItem('atlas-five') || '{}') || {}; } catch (e) { return {}; } }, keep = o => { try { localStorage.setItem('atlas-five', JSON.stringify(o)); } catch (e) { /* storage blocked */ } };
  function deal(seed) {
    const r = rng(seed), ids = Object.keys(COL).filter(id => COL[id][5] && cix(id) >= 0), out = [], used = new Set(), big = i => CT[i] && CT[i][5] > 9e6;
    while (out.length < 5 && ids.length) { const id = ids.splice(Math.floor(r() * ids.length), 1)[0], L = ranks(id).L.filter(x => big(x[0]) && !used.has(x[0])), n = L.length; if (n < 20) continue; const a = Math.floor(r() * n), gap = Math.floor(n * (0.12 + r() * 0.4)), b = a + gap < n ? a + gap : a - gap; if (b < 0 || L[a][1] === L[b][1]) continue; const pr = r() < 0.5 ? [L[a], L[b]] : [L[b], L[a]]; used.add(pr[0][0]); used.add(pr[1][0]); out.push({ id, o: pr, w: pr[0][1] > pr[1][1] ? 0 : 1 }); }
    return out;
  }
  const streak = b => { let n = 0; for (let d = b[day] != null ? day : day - 1; b[d] != null; d--) n++; return n; };
  function five() {
    const h = $('#hmFive'); if (!P) { h.remove(); return; } const b = book(), done = !G.free && b[day] != null, q = G.qs[G.n], S = streak(b), over = done || G.n >= 5, sc = done && !G.a.length ? b[day] : G.a.filter(Boolean).length;
    const dots = `<div class="ho5-d" aria-hidden="true">${[0, 1, 2, 3, 4].map(i => `<i class="${G.a[i] == null ? (i === G.n && !over ? 'now' : '') : G.a[i] ? 'y' : 'n'}"></i>`).join('')}</div>`;
    let body; if (over) body = `<div class="ho5-end"><b class="ho5-s">${sc} of 5</b><p>${['The world is full of surprises. A new five comes tomorrow.', 'A tough set. A new five comes tomorrow.', 'Not bad for a hard set. A new five comes tomorrow.', 'Good. You know your way around the numbers.', 'Very good. One slip kept you from a perfect day.', 'Perfect. You read the world well.'][sc]}</p><p class="muted">${S > 1 ? `${S} days in a row.` : ''}</p><div class="pill-row"><button type="button" class="btn pri" data-h5="share">Share the score</button><button type="button" class="btn" data-h5="again">Play a practice round</button></div></div>`;
    else { const m = SUITE.get(P.c[cix(q.id)].k), shown = G.sel != null, mx = Math.max(...q.o.map(x => Math.abs(x[1]))) || 1; body = `<p class="ho5-k" style="${SUITE.vars(m.k)}">${SUITE.icon(m.k)}${esc(m.name)}</p><h3>${esc(COL[q.id][5])}</h3><div class="ho5-o">${q.o.map((x, i) => `<button type="button" class="ho5-b${shown ? (i === q.w ? ' y' : G.sel === i ? ' n' : ' z') : ''}" data-pick="${i}"${shown ? ' disabled' : ''}><b>${esc(nm(x[0]))}</b>${shown ? `<span class="v">${esc(fmt(q.id, x[1]))}</span><span class="tk"><i style="width:${Math.max(3, Math.abs(x[1]) / mx * 100).toFixed(0)}%"></i></span>` : '<span class="v">Tap to choose</span>'}</button>`).join('')}</div><div class="ho5-f" aria-live="polite">${shown ? `<span>${G.sel === q.w ? 'Right.' : `It is ${esc(nm(q.o[q.w][0]))}.`} ${esc(COL[q.id][0])}.</span><button type="button" class="btn pri" data-h5="next">${G.n === 4 ? 'See your score' : 'Next'}</button>` : `<span>Question ${G.n + 1} of 5</span>`}</div>`; }
    h.innerHTML = head('The daily five', G.free ? 'Practice round. It does not change your score for the day.' : 'Two countries, one question. The same five for everyone, new every day.', S > 1 && !over ? `<span class="ho-streak">${S} days in a row</span>` : '') + `<section class="card ho5" style="${SUITE.vars('home')}">${dots}${body}</section>`;
  }

  /* ---------- the guide, what you follow, the news ---------- */
  function guide() {
    $('#hmGuide').innerHTML = `<section class="ho-guide" style="${SUITE.vars('mercator')}">${SUITE.pic('mercator', { sizes: '(max-width:760px) 130vw, 1200px', pos: '70% 50%' })}<div class="glass ho-gp"><h2>Meet ${esc(GUIDE.name)}</h2><p>The guide to the whole Atlas. ${esc(GUIDE.name)} reads all twelve modules, answers with the numbers behind them and says where they come from. ${esc(GUIDE.who)}</p><div class="ho-qs">${['What matters most right now?', 'What is getting better?', ...SUITE.MODS.map(m => m.q).filter((_, i) => (i + day) % 4 === 0)].slice(0, 5).map(q => `<button type="button" class="chip" data-ask="${esc(q)}">${esc(q)}</button>`).join('')}</div><button type="button" class="ag-btn pri" data-ask="">${SUITE.face('sm')}<span>${esc(GUIDE.ask)}</span></button></div></section>`;
  }
  function mine() {
    const h = $('#hmMine'), F = FAV.list(), sv = SAVED.list(); h.hidden = !F.length && !sv.length; if (h.hidden) return; const mk = f => f.key.startsWith('mkt:') ? SUITE.url('fin') + (SUITE.url('fin').includes('?') ? '&' : '?') + 'asset=' + encodeURIComponent(f.key.slice(4)) : f.key.startsWith('hub:') ? SUITE.url('hub', { at: f.key.slice(4) }) : '';
    h.innerHTML = head('Following and saved', 'Kept on this device.') + `<div class="ho-mine">${F.map(f => { const i = f.key.slice(4), c = f.key.startsWith('cty:'); return c && P && P.r[i] ? `<button type="button" class="ho-mi" data-hc="${esc(i)}"><b>${esc(f.label)}</b><small>${esc(fmt('g', val(i, 'g')))} growth, ${esc(fmt('inf', val(i, 'inf')))} inflation</small></button>` : `<a class="ho-mi" href="${esc(mk(f) || SUITE.url('econ', { tab: i }))}"${SUITE.ext()}><b>${esc(f.label)}</b><small>${c ? 'Country' : f.key.startsWith('hub:') ? esc((HM.get(f.key.slice(4)) || { v: 'Open it in the data hub' }).v) : 'Open its chart in Finance'}</small></a>`; }).join('')}${sv.length ? `<button type="button" class="ho-mi" data-hm="saved"><b>${sv.length} saved insight${sv.length === 1 ? '' : 's'}</b><small>Play them as a reel</small></button>` : ''}</div>`;
  }
  function news() {
    NEWS.init({ url: [BASE() + 'news-suite.json', BASE() + 'news.json'], embed: 'ATLAS_NEWS', page: 9, title: 'News across the Atlas', lede: 'The latest from every module, from established newsrooms, universities and official bodies. Stories marked Full article open right here.', empty: 'No headlines yet. They refresh every half hour.', topics: () => SUITE.MODS.filter(m => m.k !== 'pulse').map(m => ({ id: m.k, label: m.name, test: it => it.mod === m.k })), tagOf: it => { const m = SUITE.MODS.find(x => x.k === it.mod); return (it.k === 'official' ? ['Official'] : []).concat(m ? [m.name] : []); }, ask, askText: it => `What does this mean: "${it.t}" (${it.s})?` });
    const el = $('#hmNews'); el.classList.add('kx-news'); NEWS.render(el);
  }

  /* ---------- learning: a word for today, a quick check, the explainers ---------- */
  function learn() {
    LEARN.lessons().then(() => { const el = $('#hmLearn'), T = LEARN.G.t.filter(t => t.w && t.d.length < 190 && LEARN.G.p[t.i]),   /* everyday words with a live figure behind them */
      t = T[(day * 131) % T.length], m = LEARN.modOf(t.m), f = SUITE.get('learn').f[0]; if (!el) return; el.hidden = false;
      el.innerHTML = head('Learn', `${num(LEARN.G.t.length, 0)} words explained, ${num(LEARN.V.l.length, 0)} lessons and ${REELS.names.length} explainers. Tap any underlined word on the site to see what it means.`) + `<div class="ho-learn"><a class="ag-mt ho-hbt" href="${esc(SUITE.url('learn'))}"${SUITE.ext()} style="${SUITE.vars('learn')}" data-tilt>${SUITE.pic('learn', { sizes: '(max-width:760px) 130vw, 640px', pos: `${f[0]}% ${f[1]}%` })}<span class="ho-p"><span class="ho-f">Every word, explained and shown</span><span class="ag-btn pri ho-hbo">Open Learn</span></span></a>
        <section class="card ho-word" style="${SUITE.vars(m)}"><p class="lu-k">Word of the day</p><h3>${esc(t.n)}</h3><p>${esc(t.d)}</p><p class="muted">${esc(t.w)}</p><button type="button" class="btn" data-gl="${t.i}">See it in today's numbers</button></section><section class="card">${LUI.quiz('', 3)}</section></div>${LUI.films(REELS.names.slice(day % 7).concat(REELS.names.slice(0, day % 7)).slice(0, 16))}`; VID.arrows(el); REELS.fill(el);
    }).catch(() => { const el = $('#hmLearn'); if (el) el.remove(); });
  }

  /* ---------- search ---------- */
  function index() {
    const o = SUITE.MODS.map(m => ({ id: 'm:' + m.k, kind: 'Module', title: m.name, sub: m.blurb, icon: '◆', boost: 6, go: () => go(m.k) }));
    if (P) names().forEach(([i, n]) => o.push({ id: 'c:' + i, kind: 'Country', title: n, sub: 'Every module', kw: i, icon: '◎', go: () => { pick(i); $('#hmWorld').scrollIntoView({ behavior: 'smooth', block: 'start' }); } }));
    HX.forEach(e => o.push({ id: 'd:' + e.id, kind: 'Metric', title: e.n, sub: SUITE.get(e.m).name, kw: 'data', icon: e.c ? '▥' : '◷', badge: e.v, go: () => SUITE.go('hub', { at: e.id }) }));
    every().forEach(x => o.push({ id: 'i:' + x.mod + x.id, kind: 'Insight', title: x.title || x.text, sub: SUITE.get(x.mod).name, icon: '✦', badge: String(x.val), go: () => REEL.open([x]) }));
    SUITE.MODS.forEach(m => [['whatif', 'What-if lab'], ['models', 'Models'], ['recs', 'What works']].forEach(([t, l]) => o.push({ id: `t:${m.k}:${t}`, kind: 'Section', title: `${m.name}: ${l}`, icon: '▤', go: () => go(m.k, { tab: t }) })));
    NEWS.items.slice(0, 60).forEach(it => o.push({ id: 'n:' + it.u, kind: 'News', title: it.t, sub: `${it.s}, ${NEWS.ago(it.d)}`, icon: '✉', go: () => NEWS.open(it) }));
    return o.concat(LEARN.entries(), [{ id: 'm:learn', kind: 'Module', title: 'Learn', sub: SUITE.LEARN.blurb, kw: 'glossary videos courses quiz flash cards', icon: '◆', boost: 6, go: () => go('learn') }, { id: 'a:reels', kind: 'Action', title: 'Open Reels', kw: 'videos shorts films clips swipe', icon: '▶', go: () => REELS.open({}) }, { id: 'm:hub', kind: 'Module', title: 'Data hub', sub: SUITE.HUB.blurb, icon: '▦', boost: 6, go: () => go('hub') }, { id: 'a:reel', kind: 'Action', title: 'Play the insights reel', icon: '▶', go: () => REEL.open() }, { id: 'a:five', kind: 'Action', title: 'Play the daily five', kw: 'game quiz', icon: '◈', go: () => $('#hmFive').scrollIntoView({ behavior: 'smooth' }) }, { id: 'a:theme', kind: 'Action', title: 'Switch light or dark theme', kw: 'dark mode light mode', icon: '◐', go: () => $('#themeBtn').click() }]);
  }

  function bind() {
    document.addEventListener('click', e => {
      const t = e.target, a = (s, f) => { const b = t.closest(s); if (b) { f(b); return true; } return false; };
      if (a('[data-pin]', b => { const k = b.dataset.pin, on = ST.pins.includes(k), f = () => { ST.pins = on ? ST.pins.filter(x => x !== k) : [...ST.pins, k]; ST.save(); mods(); }; if (window.HAPTIC) HAPTIC.tap(); if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) { const G_ = [...document.querySelectorAll('.ho-t')]; G_.forEach(x => { x.style.viewTransitionName = 'ho-' + x.querySelector('[data-pin]').dataset.pin; }); const v = document.startViewTransition(() => { f(); document.querySelectorAll('.ho-t').forEach(x => { x.style.viewTransitionName = 'ho-' + x.querySelector('[data-pin]').dataset.pin; }); }); v.finished.finally(() => document.querySelectorAll('.ho-t').forEach(x => { x.style.viewTransitionName = ''; })); } else f(); })) return;
      if (a('[data-hf]', b => reel(b.dataset.hf)) || a('[data-hl]', b => layer(b.dataset.hl)) || a('[data-hc]', b => { pick(b.dataset.hc); $('#hmWorld').scrollIntoView({ behavior: 'smooth' }); }) || a('[data-ly]', b => { layer(b.dataset.ly); if (innerWidth <= 1000) $('#hmGlobe').scrollIntoView({ behavior: 'smooth', block: 'center' }); })) return;
      if (a('[data-pick]', b => { if (G.sel != null) return; const q = G.qs[G.n]; G.sel = +b.dataset.pick; G.a[G.n] = G.sel === q.w; if (window.HAPTIC) HAPTIC[G.a[G.n] ? 'success' : 'tap'](); five(); const nx = $('[data-h5="next"]'); if (nx) nx.focus({ preventScroll: true }); })) return;
      if (a('[data-h5]', b => { const k = b.dataset.h5; if (k === 'next') { G.n++; G.sel = null; if (G.n >= 5 && !G.free) { const o = book(); if (o[day] == null) { o[day] = G.a.filter(Boolean).length; keep(Object.fromEntries(Object.entries(o).slice(-400))); } } five(); } else if (k === 'again') { G.free = true; G.n = 0; G.a = []; G.sel = null; G.qs = deal(Math.floor(Math.random() * 1e9)); five(); } else if (k === 'share') { const s = G.a.length ? G.a.filter(Boolean).length : book()[day] || 0; SHARE.share({ kicker: 'The daily five', title: 'I read the world in five questions', value: `${s} of 5`, sub: K.isoLab(new Date().toISOString().slice(0, 10)), chart: { type: 'ring', p: s / 5 }, mod: 'home' }, { file: 'probable-atlas-daily-five' }); } })) return;
      a('[data-hm]', b => { const k = b.dataset.hm; if (k === 'dice') { const L = names().filter(x => CT[x[0]] && CT[x[0]][5] > 2e6); pick(L[Math.floor(Math.random() * L.length)][0]); } if (k === 'all') { ST.all = !ST.all; card(); } if (k === 'cask') ask(ST.vs ? `Compare ${nm(ST.iso)} and ${nm(ST.vs)}` : `How is ${nm(ST.iso)} doing?`); if (k === 'saved') REEL.open(FILT.saved[1]()); if (k === 'reel') REEL.open(); });
    });
    document.addEventListener('change', e => { if (e.target.id === 'hmIso') pick(e.target.value); if (e.target.id === 'hmVs') { ST.vs = e.target.value; ST.save(); card(); } });
    document.addEventListener('atlas:saved', () => { mine(); REEL.chips(chips()); }); FAV.on(() => mine()); document.addEventListener('atlas:country', e => pick(e.detail));
  }
  /* the guide's country table, used by its answers */
  function country(i, j) { if (!P || !P.r[i]) return null; return SUITE.MODS.flatMap(m => P.c.filter(c => c.k === m.k).map(c => c.id)).filter(id => COL[id] && ok(val(i, id))).map(id => ({ k: P.c[cix(id)].k, id, n: COL[id][0], v: fmt(id, val(i, id)), w: j ? fmt(id, val(j, id)) : null, r: ranks(id).of(i), of: ranks(id).n, main: COL[id][4] })); }

  const rank = id => COL[id] && cix(id) >= 0 ? { k: P.c[cix(id)].k, n: COL[id][0], good: COL[id][2], L: ranks(id).L, fmt: v => fmt(id, v) } : null;

  async function start() {
    SUITE.mount('home', { title: 'Probable Atlas', cls: 'ho-hero', onTab: t => { const el = $(t === 'news' ? '#hmNews' : '#hmMods'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); } }); U.theme(); C.init(); bind();
    ALERT.init({ app: 'Probable Atlas', key: 'atlas-econ' }); FAV.init({ key: 'atlas-favs', followNote: 'It shows here on the Atlas home and in search.' });
    REEL.mount('#agReel', { title: 'Today\'s insights', lede: 'One from each module. Tap a card to play them full screen.' });
    const get = async f => { const r = await fetch(BASE() + f, { cache: 'no-cache' }); if (!r.ok) throw new Error(f); return r.json(); };
    try { [S_, CT] = window.ATLAS_BRIEF ? [window.ATLAS_BRIEF, window.ATLAS_COUNTRIES || {}] : await Promise.all([ATL.suite(), get('countries.json').catch(() => ({}))]); } catch (e) { S_ = { mods: {} }; }
    P = S_.places && Object.keys(CT).length ? S_.places : null; const M = S_.mods, rd = (k, j) => { const r = M[k] && M[k].reads[j]; return r ? { ...r, go: () => go(k) } : null; };
    SUITE.find(M.pulse ? M.pulse.find : 'The world in twelve modules'); SUITE.readings([rd('pulse', 0), rd('econ', 0), rd('fin', 0), rd('wx', 0)]);
    $('#fresh').innerHTML = `<span><span class="dot"></span>${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}. ${S_.at ? (SUITE.SNAP ? 'Saved copy from ' + esc(K.isoLab(S_.at.slice(0, 10))) : 'Updated ' + esc(K.ago(S_.at.replace(/Z$/, ':00Z')))) : 'The readings did not load, so this page shows what it can'}.</span>`;
    $('#agCta').insertAdjacentHTML('beforeend', `<button type="button" class="ag-btn" data-hm="reel">${SUITE.ui('play')}Play today's insights</button><button type="button" class="ag-btn" data-reels="">${SUITE.ui('reel')}Reels</button>`);
    CH.init(GUIDEA.home({ suite: async () => S_, country: P && country, rank, CT: () => CT, hub: async () => { await hubData(); return HX; } }), ST);
    since(); reel('today'); mods(); $('#hmReels').outerHTML = REELS.strip('home'); $('#hmWatch').outerHTML = VID.section('home', 'home'); VID.fill(); REELS.fill(); learn(); hub().then(() => mine()); world(); G.qs = P ? deal(day * 7919) : []; five(); guide(); mine(); news();
    const tick = FILT.today[1](); INS.mount({ parent: $('#agTick'), ask }); INS.set(tick.map((x, i) => ({ id: x.mod + x.id, tag: SUITE.get(x.mod).name, tone: x.tone, text: x.title || x.text, val: String(x.val), go: () => REEL.open(tick.map(y => y), i) })));
    SRCH.mount({ key: 'atlas-home', placeholder: 'Search data, words, lessons, countries', source: index, suggest: () => index().filter(x => x.kind === 'Module').concat(index().filter(x => x.kind === 'Action')), groups: ['Module', 'Metric', 'Term', 'Lesson', 'Country', 'Insight', 'Section', 'News', 'Action'], ask, host: '#agActs', prepend: true });
    PAPP.init({ sw: '../sw.js', scope: '/probable-atlas/', host: '#agActs', before: $('#themeBtn'), name: 'Probable Atlas' }); PAPP.ask(ask);
    SHARE.brand({ name: 'Probable Atlas', url: 'https://bsilva87921.github.io/probable-atlas/app/', accent: '#b1c6e2', bg: ['#0b1420', '#293747'], ink: '#f2f5f9', muted: '#b4c0cf', up: '#a5dcbf', down: '#f0b5ae', fd: '"Libre Caslon Condensed",Georgia,serif', fb: '"Public Sans",system-ui,sans-serif', fm: '"Public Sans",system-ui,sans-serif' });
    UX.key('m', 'Switch module', () => SUITE.switcher()); UX.key('a', GUIDE.ask, () => ask('')); UX.key('r', 'Play the insights reel', () => REEL.open()); UX.key('v', 'Open Reels', () => REELS.open({})); UX.key('t', 'Switch light or dark theme', () => $('#themeBtn').click()); UX.ptr({ onRefresh: async () => location.reload() });
    const x0 = (location.hash || '').slice(1).toUpperCase(); if (P && P.r[x0]) { pick(x0); $('#hmWorld').scrollIntoView(); }
  }

  return { start, pick, country, deal, get P() { return P; } };
})();
document.addEventListener('DOMContentLoaded', () => HOME.start());
