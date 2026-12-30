/* Probable Atlas · the suite shell shared by every page: the twelve modules and their colours, the glass header with the
   module switcher, the picture hero, the phone dock, sheets that follow a finger, light that catches the glass edges and
   the short opening. The name of the AI guide lives here too: change GUIDE.name and every page follows. */
/* A sister site made of the same parts (the Probable Sports Lab) says here what is different: its name, guide, subjects, pictures, addresses. */
const SUITE_CF = (typeof window !== 'undefined' && window.SUITE_CONF) || {}, GUIDE = SUITE_CF.guide || { name: 'Mercator', ask: 'Ask Mercator', who: 'Named for Gerardus Mercator, the mapmaker who first called a book of maps an atlas.' };
window.GUIDE = GUIDE;
const SUITE = (() => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // a: accent on dark, on light. t: the picture's own two colours. f: points of interest in the picture (x %, y %, zoom) for close crops
  const CF = SUITE_CF, BRAND = CF.brand || 'Probable Atlas', WORD = Object.assign({ subjects: 'Subjects', subject: 'subject', homeLine: 'Every subject on one page', home: 'Home', opening: 'The world in twelve subjects', all: 'All subjects' }, CF.words);
  const MODS = CF.mods || [
    { k: 'econ', slug: '', name: 'Economics', full: 'Global and national economics', a: ['#a4ccd6', '#1f5865'], t: ['#2a3846', '#0b151e'], blurb: 'Growth, inflation, jobs and debt for 214 economies', q: 'How is the world economy doing?', f: [[62, 38, 1.5], [44, 74, 2.1], [84, 62, 2.0], [60, 22, 2.0]] },
    { k: 'fin', slug: 'finance/', name: 'Finance', full: 'Finance and markets', a: ['#b1c6e2', '#385171'], t: ['#26364f', '#0c1421'], blurb: 'Stocks, bonds, rates and crypto, daily since 1990', q: 'Is a correction likely?', f: [[72, 36, 1.5], [92, 30, 1.9], [44, 60, 1.9], [62, 44, 2.0]] },
    { k: 'comm', slug: 'commodities/', name: 'Commodities', full: 'Commodities, resources and scarcity', a: ['#d8c0a5', '#664a28'], t: ['#32353f', '#11141a'], blurb: 'Metals, energy, crops and what is running short', q: 'Which minerals are most at risk?', f: [[40, 46, 1.8], [66, 58, 1.9], [80, 40, 2.0], [54, 62, 2.2]] },
    { k: 'wx', slug: 'weather/', name: 'Weather', full: 'Weather and climate', a: ['#aac9de', '#2c556e'], t: ['#334a62', '#0b1622'], blurb: 'Forecasts for any city and the planet\'s vital signs', q: 'Will 2027 set a heat record?', f: [[64, 40, 1.6], [70, 26, 2.1], [62, 78, 1.9], [56, 46, 2.3]] },
    { k: 'ag', slug: 'agriculture/', name: 'Agriculture', full: 'Agriculture and food', a: ['#cec4a4', '#5c4f25'], t: ['#4b4238', '#17130e'], blurb: 'Harvests, stocks, prices and the yield gap', q: 'What if the US corn harvest fails?', f: [[58, 26, 1.6], [24, 48, 1.8], [80, 62, 1.8], [44, 66, 2.0]] },
    { k: 'hunger', slug: 'hunger/', name: 'Hunger', full: 'Hunger and food security', a: ['#debcab', '#6c4531'], t: ['#403a38', '#171312'], blurb: 'Who goes hungry, where it is rising and what helps', q: 'Where is hunger rising fastest?', f: [[66, 50, 1.6], [40, 34, 2.0], [74, 80, 2.0], [86, 28, 2.0]] },
    { k: 'wealth', slug: 'wealth/', name: 'Wealth', full: 'Wealth, poverty and inequality', a: ['#acceba', '#2e5a44'], t: ['#2a3743', '#0b151d'], blurb: 'Who owns what, and where your income falls', q: 'Where does my income rank?', f: [[86, 40, 1.6], [62, 66, 1.9], [34, 78, 2.1], [76, 58, 2.2]] },
    { k: 'tech', slug: 'tech/', name: 'Technology', full: 'Technology and innovation', a: ['#c0c1e1', '#4c4b71'], t: ['#2d3549', '#0e1321'], blurb: 'AI, research, patents and how fast things spread', q: 'How fast is AI growing?', f: [[62, 42, 1.4], [24, 18, 1.9], [80, 12, 2.0], [16, 62, 2.0]] },
    { k: 'conflict', slug: 'conflict/', name: 'Conflict', full: 'Global conflict and security', a: ['#e0bab6', '#6e423e'], t: ['#2e3546', '#0f131f'], blurb: 'Wars, displacement, risk and where aid falls short', q: 'Is the world getting more violent?', f: [[64, 42, 1.5], [70, 28, 2.1], [56, 60, 2.1], [66, 84, 2.2]] },
    { k: 'pol', slug: 'politics/', name: 'Politics', full: 'Politics and governance', a: ['#b7c4e2', '#414e72'], t: ['#26364f', '#0c1421'], blurb: 'Democracy, elections, Congress and policy uncertainty', q: 'How polarized is Congress?', f: [[63, 52, 1.6], [40, 50, 2.0], [64, 66, 2.2], [84, 48, 2.0]] },
    { k: 'health', slug: 'health/', name: 'Health', full: 'Healthcare and medicine', a: ['#ddb9c5', '#6b4151'], t: ['#363d49', '#11151d'], blurb: 'Longer lives, outbreaks, drugs and trials', q: 'Who gets the most health per dollar?', f: [[66, 44, 1.5], [78, 18, 2.0], [54, 78, 2.0], [64, 56, 2.3]] },
    { k: 'pulse', slug: 'pulse/', name: 'World Pulse', full: 'World Pulse', a: ['#a7cbdb', '#26566b'], t: ['#27364e', '#0a111d'], blurb: 'One number for how strained the world is', q: 'What is the biggest risk right now?', f: [[62, 48, 1.3], [54, 34, 1.9], [74, 66, 2.0], [30, 52, 1.8]] }
  ];
  const EXTRA = Object.assign({ hub: { k: 'hub', slug: 'hub/', name: 'Data hub', full: 'Data hub', a: ['#bbcaac', '#445732'], t: ['#2c3741', '#0d151c'], blurb: 'Every metric, chart, statistic and forecast in one place', q: 'What is most unusual right now?', f: [[66, 44, 1.4], [44, 40, 1.9], [82, 22, 2.0], [62, 60, 2.2]] },
    learn: { k: 'learn', slug: 'learn/', name: 'Learn', full: 'Learn', a: ['#d8c6a3', '#5e4a20'], t: ['#2f3a48', '#0d151e'], blurb: 'Every word explained, with lessons, explainers and practice', q: 'What is inflation?', f: [[62, 44, 1.4], [40, 56, 1.9], [80, 30, 2.0], [60, 66, 2.1]] }, home: { k: 'home', slug: 'app/', name: 'Home', full: 'Probable Atlas', a: ['#b1c6e2', '#1f3f6b'], t: ['#293747', '#0b1420'], blurb: 'The world in twelve subjects', q: 'What matters most right now?', f: [[60, 60, 1.4]] }, mercator: { k: 'mercator', name: GUIDE.name, a: ['#b1c6e2', '#1f3f6b'], t: ['#293746', '#0b141f'], f: [[62, 44, 1.5]] } }, CF.extra);
  const get = k => MODS.find(m => m.k === k) || EXTRA[k] || EXTRA.home;
  const LIVE = CF.live || 'https://bsilva87921.github.io/probable-atlas/';
  /* HOSTED: the whole suite as one page inside Claude, where links between modules are #names and the data is saved beside it */
  const HOSTED = !!window.ATLAS_HOSTED, LOCAL = () => HOSTED || window.ATLAS_SUITE_LOCAL;
  const SNAP = HOSTED || !!(window.ATLAS_DATA || window.ATLAS_FIN_DATA || window.ATLAS_MOD_DATA);
  const ROOT = () => SNAP && !LOCAL() ? LIVE : (window.ATLAS_ROOT != null ? window.ATLAS_ROOT : '../');
  let cur = 'home';
  const hex = s => [...new TextEncoder().encode(s)].map(b => b.toString(16).padStart(2, '0')).join('');
  function url(k, o = {}) { if (CF.url) return CF.url(get(k), o, ROOT()); if (HOSTED) return '#' + get(k).k + (o.ask ? '--ask-' + hex(o.ask) : o.at ? '--at-' + hex(o.at) : o.tab ? '--tab-' + o.tab : ''); const q = o.ask ? '?ask=' + encodeURIComponent(o.ask) : ''; return ROOT() + get(k).slug + (window.ATLAS_SUITE_LOCAL || window.PROBABLE_NATIVE ? 'index.html' : '') + q + (o.at ? '#' + encodeURIComponent(o.at) : o.tab ? '#' + o.tab : ''); }
  const ext = () => SNAP && !LOCAL() ? ' target="_blank" rel="noopener"' : '';
  const go = (k, o) => { const u = url(k, o); if (HOSTED) window.ATLAS_GO(u); else if (ext()) window.open(u, '_blank', 'noopener'); else location.href = u; };

  /* ---------- pictures: wide for desktops, tall for phones, a tiny blurred copy first ---------- */
  const PB = () => window.ATLAS_PICS_URL || (CF.live ? (window.ATLAS_ROOT != null ? window.ATLAS_ROOT : './') : ROOT()).replace(CF.live || LIVE, CF.live || 'https://bsilva87921.github.io/probable-atlas/') + 'pics/';
  const blur = k => CF.blur ? CF.blur(k) : (typeof ATLAS_BLUR !== 'undefined' && ATLAS_BLUR[k]) || '';
  const fmts = () => window.PROBABLE_MEDIA_FORMATS || ['avif', 'webp'];
  function pic(k, o = {}) { if (CF.pic) return CF.pic(k, o); if (CF.picKey) k = CF.picKey(k);   // shape: 'hero' (wide or tall by screen), 'wide', 'tall'
    const b = PB(), F = fmts(), shape = o.shape || 'wide', sz = o.sizes || '100vw', pos = o.pos ? `object-position:${o.pos}` : '', inl = window.ATLAS_PIC_DATA && window.ATLAS_PIC_DATA[k];
    const set = (s, f) => s === 'tall' ? `${b}${k}-t5.${f} 480w, ${b}${k}-t.${f} 960w` : `${b}${k}-w8.${f} 800w, ${b}${k}-w.${f} 1600w`;
    const src = [];
    if (!inl) for (const f of F) { if (shape === 'hero') src.push(`<source media="(max-width:760px)" type="image/${f}" srcset="${set('tall', f)}" sizes="${sz}">`); src.push(`<source type="image/${f}" srcset="${set(shape === 'tall' ? 'tall' : 'wide', f)}" sizes="${sz}">`); }
    const fb = inl || `${b}${k}-${shape === 'tall' ? 't5' : 'w8'}.webp`;
    return `<picture class="ag-img ${o.cls || ''}" style="background-image:url(${blur(k)})">${src.join('')}<img src="${fb}" alt="${esc(o.alt || '')}" decoding="async" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} style="${pos}" onload="this.classList.add('in')" onerror="this.remove()"></picture>`;
  }
  const vars = k => { const m = get(k); return `--t1:${m.t[0]};--t2:${m.t[1]};--ad:${m.a[0]};--al:${m.a[1]}`; };
  const icon = k => window.MEDIA ? MEDIA.icon(k) : '';
  const UI = {
    copy: '<rect x="8.500" y="8.500" width="11" height="11" rx="2.200"/><path d="M15.500 5.500v-.2a1.800 1.800 0 0 0-1.800-1.800H6.300a1.800 1.800 0 0 0-1.800 1.800v7.400a1.800 1.800 0 0 0 1.800 1.800h.2"/>', quote: '<path d="M5 17.500c2.700-.6 4.300-2.500 4.300-5.200V7H4.500v5.300h2.600c0 1.700-.9 2.900-2.600 3.400zM14.700 17.500c2.700-.6 4.300-2.500 4.300-5.200V7h-4.800v5.300h2.600c0 1.700-.9 2.900-2.600 3.400z"/>', shelf: '<path d="M4 20h16M6 20V6.500h3.200V20M9.200 20V4.500h3.300V20M14 19.600l-1.200-12 3.200-.4 1.700 12.400"/>',
    lang: '<path d="M3.500 6h9M8 4v2M10.700 6c-.8 3.600-3.200 6.300-6.700 7.800M5.600 8.300c1 2 2.900 3.800 5.400 4.900"/><path d="M11.500 20l4.300-10.500L20.200 20M13 16.600h5.700"/>', way: '<circle cx="12" cy="12" r="8.3"/><path d="M15.700 8.300l-2.300 5.100-5.100 2.300 2.300-5.100z"/>', menu: '<path d="M4.500 7h15M4.500 12h15M4.500 17h15"/>',
    mute: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M16 9.500l5 5M21 9.500l-5 5"/>', voice: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.500 8h5M15.500 12h5M15.500 16h3"/>', save: '<path d="M12 4v11M7.500 11 12 15.500 16.500 11M5 19.500h14"/>', cards: '<rect x="4" y="7" width="11" height="13" rx="2"/><path d="M8.500 4h9A2.500 2.500 0 0 1 20 6.500V16"/>', star: '<path d="M12 4.500l2.300 4.700 5.200.7-3.800 3.600.9 5.200L12 16.200l-4.600 2.500.9-5.200L4.500 9.900l5.200-.7z"/>',
    help: '<circle cx="12" cy="12" r="8.3"/><path d="M9.7 9.8a2.4 2.4 0 1 1 3.500 2.100c-.8.4-1.200.9-1.200 1.800M12 16.500v.1"/>', reel: '<rect x="6.500" y="3.500" width="11" height="17" rx="2.500"/><path d="M10.600 9.300v5.400l4.200-2.700z"/>', video: '<rect x="3.500" y="6" width="17" height="12" rx="2.500"/><path d="M10.400 9.300v5.400l4.400-2.700z"/>', cap: '<path d="M3 9.500 12 5.500l9 4-9 4z"/><path d="M7 11.400v4.300c1.400 1.300 3 1.900 5 1.900s3.600-.6 5-1.900v-4.300M21 9.500v5"/>',
    dist: '<path d="M3.5 18.5h17"/><path d="M4 18.5c4.5 0 4.2-12 8-12s3.5 12 8 12"/><path d="M12 6.5v12"/>', up2: '<path d="M4 17l5-6 4 3 7-8"/><path d="M15 6h5v5"/>', net: '<circle cx="6" cy="7" r="2.3"/><circle cx="18" cy="6" r="2.3"/><circle cx="8" cy="18" r="2.3"/><circle cx="17.5" cy="16.5" r="2.3"/><path d="M8.2 6.8l7.5-.6M6.4 9.2l1.2 6.6M10.2 17.7l5-.9M18 8.3l-.3 5.9M7.8 8.5l8 6.5"/>', fan: '<path d="M4 13h6"/><path d="M10 13 20 5.5M10 13h10M10 13l10 6.5"/>', globe: '<circle cx="12" cy="12" r="8.3"/><path d="M3.7 12h16.6M12 3.7c2.5 2.3 3.6 5 3.6 8.3s-1.1 6-3.6 8.3c-2.5-2.3-3.6-5-3.6-8.3s1.1-6 3.6-8.3z"/>', db: '<rect x="4" y="4.5" width="16" height="15" rx="1.8"/><path d="M4 12h16M10.2 8.2h3.6M10.2 15.8h3.6"/>',
    chev: '<path d="M7 10l5 5 5-5"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/>',
    now: '<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>', lab: '<path d="M9.5 3.5h5M10.5 3.5v6L5.4 18a1.7 1.7 0 0 0 1.5 2.5h10.2a1.7 1.7 0 0 0 1.5-2.5l-5.1-8.5v-6"/><path d="M7.8 14.5h8.4"/>', more: '<circle cx="5.5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18.5" cy="12" r="1.5"/>', home: '<path d="M4 11.2 12 4l8 7.2V19a1.4 1.4 0 0 1-1.4 1.4h-3.9v-5.6H9.3v5.6H5.4A1.4 1.4 0 0 1 4 19z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M18.4 5.6 17 7M7 17l-1.4 1.4"/>', moon: '<path d="M19.5 14.2A8 8 0 0 1 9.8 4.5a8 8 0 1 0 9.7 9.7z"/>', heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>', share: '<path d="M12 15V4M8 7.5 12 3.5l4 4M5 13v5.6A1.4 1.4 0 0 0 6.4 20h11.2a1.4 1.4 0 0 0 1.4-1.4V13"/>', ask: '<path d="M4.5 5.5h15v10.5h-8L7 20v-4H4.5z"/><path d="M8.5 9.2h7M8.5 12.4h4.5"/>', open: '<path d="M8 6h10v10M18 6 6.5 17.5"/>', play: '<path d="M8 5.2v13.6L19 12z"/>', pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>', up: '<path d="M6 15l6-6 6 6"/>', down: '<path d="M6 9l6 6 6-6"/>', left: '<path d="M14.5 6 8.5 12l6 6"/>', right: '<path d="M9.5 6l6 6-6 6"/>', sound: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.6 7.6 0 0 1 0 11"/>', search: '<circle cx="11" cy="11" r="6.2"/><path d="M15.7 15.7 20 20"/>', book: '<path d="M12 6.2C10 4.8 7.4 4.3 4 4.5v13.6c3.4-.2 6 .3 8 1.7 2-1.4 4.6-1.9 8-1.7V4.5c-3.4-.2-6 .3-8 1.7zM12 6.2v13.6"/>', news: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><path d="M7 9h6M7 12.5h10M7 16h10M16 9h1"/>', model: '<path d="M4 19V5M4 19h16"/><path d="M7 15c3 0 3-7 6-7s3 4 6 4"/>', check: '<path d="M5 12.5 10 17.5 19.5 7"/>', hist: '<path d="M4.5 12a7.5 7.5 0 1 1 2.4 5.5M4.5 12 3 9.6M4.5 12l2.6-1.4"/><path d="M12 8v4.3l3 1.8"/>', table: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10h16M4 14.5h16M10 5v14"/>'
  };
  const ui = (n, c) => `<svg class="ag-i ${c || ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${UI[n] || ''}</svg>`;
  const TABIC = Object.assign({ reads: 'shelf', learn: 'cap', start: 'star', words: 'book', videos: 'video', courses: 'cap', practice: 'cards', over: 'now', metrics: 'table', charts: 'model', stats: 'dist', analytics: 'up2', adv: 'net', pred: 'fan', places: 'globe', data: 'db', live: 'now', any: 'search', news: 'news', indicators: 'table', markets: 'table', explore: 'table', models: 'model', whatif: 'lab', lab: 'lab', recs: 'check', history: 'hist', how: 'book' }, CF.tabic);
  const mark = CF.mark || `<svg class="ag-mark" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="13.2"/><ellipse cx="16" cy="16" rx="5.6" ry="13.2"/><path d="M3.2 12.4c4 2 21.600 2 25.600 0M3.200 19.600c4-2 21.600-2 25.600 0"/></svg>`;
  const face = c => `<span class="ag-face ${c || ''}" aria-hidden="true"><img src="${window.ATLAS_FACE || CF.face || PB() + 'mercator-face.webp'}" alt="" onerror="this.remove()"></span>`;

  /* ---------- sheets: slide up on phones and follow the finger, settle in the centre on wide screens ---------- */
  let sheetEl = null, back = null;
  function sheet(html, o = {}) {
    closeSheet(true); back = document.activeElement;
    sheetEl = document.createElement('div'); sheetEl.className = 'ag-sheet' + (o.cls ? ' ' + o.cls : ''); sheetEl.setAttribute('role', 'dialog'); sheetEl.setAttribute('aria-modal', 'true'); sheetEl.setAttribute('aria-label', o.label || '');
    sheetEl.innerHTML = `<div class="ag-scrim" data-shut></div><div class="ag-panel glass"><div class="ag-grab" aria-hidden="true"></div>${o.title ? `<div class="ag-sh"><h2>${esc(o.title)}</h2><button type="button" class="ag-ib" data-shut aria-label="Close">${ui('x')}</button></div>` : ''}<div class="ag-sb">${html}</div></div>`;
    document.body.appendChild(sheetEl); document.documentElement.classList.add('kx-lock');
    const p = sheetEl.querySelector('.ag-panel'), body = sheetEl.querySelector('.ag-sb'); let y0 = null, dy = 0, t0 = 0;
    sheetEl.addEventListener('click', e => { if (e.target.closest('[data-shut]')) closeSheet(); });
    p.addEventListener('pointerdown', e => { if (innerWidth > 760 || (body.scrollTop > 0 && body.contains(e.target))) return; y0 = e.clientY; t0 = performance.now(); dy = 0; });
    p.addEventListener('pointermove', e => { if (y0 == null) return; dy = Math.max(0, e.clientY - y0); if (dy > 6) { p.style.transition = 'none'; p.style.transform = `translateY(${dy}px)`; } });
    const end = () => { if (y0 == null) return; const v = dy / Math.max(1, performance.now() - t0); y0 = null; p.style.transition = ''; if (dy > 120 || (v > 0.6 && dy > 30)) closeSheet(); else p.style.transform = ''; };
    p.addEventListener('pointerup', end); p.addEventListener('pointercancel', end);
    sheetEl.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); closeSheet(); } if (e.key === 'Tab') { const f = [...sheetEl.querySelectorAll('button,a[href],input,select')].filter(x => x.offsetParent); if (!f.length) return; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } } });
    requestAnimationFrame(() => { if (sheetEl) sheetEl.classList.add('on'); }); const f = sheetEl.querySelector('.ag-sh .ag-ib, button'); if (f) f.focus({ preventScroll: true });
    if (window.HAPTIC) HAPTIC.tap(); return sheetEl;
  }
  function closeSheet(now) { const s = sheetEl; if (!s) return; sheetEl = null; s.classList.remove('on'); document.documentElement.classList.remove('kx-lock'); setTimeout(() => s.remove(), now ? 0 : 320); if (!now && back && back.focus) try { back.focus({ preventScroll: true }); } catch (e) { /* gone */ } }

  const language = () => sheet(`<p class="lg-p">The words change at once. Numbers and dates follow your language too. Most of the text is translated by computer, so if something reads oddly, English is the original.</p>${LANG.picker()}${LANG.list.length < LANG.LIST.length ? '<p class="lg-p lg-m">More languages appear here as soon as their translations have been checked.</p>' : ''}`, { title: 'Language', label: 'Language', cls: 'lg' });
  const tile = (m, i, o = {}) => `<a class="ag-mt${m.k === cur ? ' on' : ''}" href="${esc(url(m.k))}"${ext()} style="${vars(m.k)}" data-mt="${m.k}"${m.k === cur ? ' aria-current="page"' : ''}>${pic(m.k, { sizes: o.sizes || '(max-width:760px) 45vw, 220px', pos: `${m.f[0][0]}% ${m.f[0][1]}%` })}<span class="ag-mt-t"><b>${esc(m.name)}</b><small>${esc(m.blurb)}</small></span></a>`;
  const hubTile = () => (CF.hub === 0 ? ['learn'] : ['learn', 'hub']).map(k => tile(EXTRA[k], 0, { sizes: '(max-width:760px) 45vw, 460px' }).replace('class="ag-mt', 'class="ag-mt hubt')).join('');
  const reelB = () => `<button type="button" class="ag-btn" data-reels="" data-shut>${ui('reel')}Reels</button>`;
  /* every subject as a picture; the menu itself is in kit-nav.js */
  const wall = () => `<div class="ag-mts sm">${CF.nohub ? '' : hubTile()}${MODS.map((m, i) => tile(m, i, { sizes: '(max-width:760px) 45vw, 220px' })).join('')}</div>`, switcher = () => NAV.menu('subjects'), more = () => NAV.menu('sections');

  /* ---------- header, hero, dock ---------- */
  let O = {};
  const headerHTML = k => { const m = get(k); return `<header class="ag-top" id="agTop"><div class="ag-top-in glass">
    <a class="ag-brand" href="${esc(url('home'))}"${ext()} aria-label="${esc(BRAND)} home">${mark}<span>${esc(BRAND)}</span></a>
    <button type="button" class="ag-switch" data-suite="switch" aria-haspopup="dialog" aria-label="Choose a ${WORD.subject}. Now: ${esc(k === 'home' ? WORD.all.toLowerCase() : m.name)}">${k === 'home' ? ui('grid') : icon(k)}<b>${k === 'home' ? WORD.subjects : esc(m.name)}</b>${ui('chev')}</button>
    <div class="ag-tick" id="agTick"></div>
    <div class="ag-way" id="agWay"><button type="button" class="ag-ib" data-nav="back" aria-label="Back to where you were" title="Back" hidden>${ui('left')}</button><button type="button" class="ag-wb" data-nav="where" aria-haspopup="dialog" aria-label="Where you are. Open the list of this page"><span><small>${esc(m.name)}</small><b></b></span>${ui('chev')}</button></div>
    <div class="ag-acts strip"><span class="r" id="agActs"><button type="button" class="ag-ib ag-lg" data-suite="lang" aria-haspopup="dialog" aria-label="Language" title="Language">${ui('lang')}</button><button type="button" class="ag-ib" id="themeBtn" data-icon>${ui('sun', 'sun')}${ui('moon', 'moon')}</button></span><button type="button" class="ag-ask" data-ask="" aria-label="${esc(GUIDE.ask)}">${face('sm')}<span>${esc(GUIDE.ask)}</span></button></div>
  </div></header>`; };
  const heroHTML = (k, o = {}) => { const m = get(k); return `<section class="ag-hero mast${o.cls ? ' ' + o.cls : ''}" id="agHero" style="${vars(k)}"><div class="ag-pic">${pic(k, { shape: 'hero', eager: true, alt: '' })}</div><div class="ag-shade" aria-hidden="true"></div>
    <div class="ag-hero-in wrap"><div class="ag-pane glass light"><h1>${esc(o.title || m.full)}</h1><p class="ag-find" id="agFind">${esc(o.find || m.blurb + '.')}</p>${PLAIN.P && PLAIN.P.s.head ? `<p class="ag-simple">${esc(PLAIN.P.s.head)}</p>` : ''}<div class="ag-reads" id="agReads" aria-live="off">${'<span class="ag-rd sk"></span>'.repeat(4)}</div><div class="ag-cta" id="agCta"><button type="button" class="ag-btn pri" data-ask="${esc(m.q || '')}">${face('sm')}<span>${esc(m.q || GUIDE.ask)}</span></button></div><p class="ag-fresh" id="fresh">Loading the latest data…</p></div></div></section>`; };
  function readings(list) {   // up to four: {lab, val, d (change text), tone, spark: [..], go}
    const el = document.getElementById('agReads'); if (!el) return; const L = (list || []).filter(Boolean).slice(0, 4); el.hidden = !L.length;
    el.innerHTML = L.map((r, i) => `<button type="button" class="ag-rd${String(r.val).length > 6 && /[a-z]/i.test(r.val) ? ' lv' : ''}" data-rd="${i}"><span class="l">${esc(r.lab)}</span><b class="v" data-count>${esc(r.val)}</b><span class="d ${esc(r.tone || '')}">${esc(r.d || '')}</span>${r.spark ? REELVIZ.spark(r.spark, { w: 96, h: 26 }) : ''}</button>`).join('');
    el.onclick = e => { const b = e.target.closest('[data-rd]'); if (b && L[+b.dataset.rd].go) L[+b.dataset.rd].go(); };
  }
  const find = t => { const el = document.getElementById('agFind'); if (el && t) el.textContent = String(t).replace(/(\d) (°C|°F|km|mm|cm|ppm|tonnes|points|pts)/g, '$1\u00a0$2'); };
  function dockHTML(k) {
    const b = (id, ic, l, x = '') => `<button type="button" class="ag-dk" data-dock="${id}" ${x}>${ic}<span>${esc(l)}</span></button>`, home = k === 'home';
    return `<nav class="ag-dock" id="agDock" aria-label="Main"><a class="ag-dk${home ? ' on' : ''}" href="${esc(url('home'))}"${ext()}${home ? ' aria-current="page"' : ''}>${ui('home')}<span>${esc(WORD.home)}</span></a>${home ? b('reels', ui('reel'), 'Reels') : O.dock ? b(O.dock[0][0], ui(O.dock[0][1]), O.dock[0][2]) : b('live', ui('now'), 'Now')}<button type="button" class="ag-dk ask" data-ask="" aria-label="${esc(GUIDE.ask)}">${face()}<span>${esc(GUIDE.name)}</span></button>${home ? `<a class="ag-dk" href="${esc(url('learn'))}"${ext()}>${ui('cap')}<span>Learn</span></a>` : O.dock ? b(O.dock[1][0], ui(O.dock[1][1]), O.dock[1][2]) : b('whatif', ui('lab'), 'What if')}${home ? b('search', ui('search'), 'Search') : b('more', ui('menu'), 'Menu', 'aria-haspopup="dialog"')}</nav>`;
  }
  let tabNow = ''; function syncTab(t) { tabNow = t; NAV.sync(t); document.querySelectorAll('.ag-dock [data-dock]').forEach(b => { const on = b.dataset.dock === t || (b.dataset.dock === 'more' && t && !(O.dock ? O.dock.map(d => d[0]) : ['live', 'whatif']).includes(t)); b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); }

  /* ---------- light: the edge of the glass brightens towards the pointer; on phones it turns as cards travel ---------- */
  function shine() {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0, ev = null;
    document.addEventListener('pointermove', e => { ev = e; if (raf) return; raf = requestAnimationFrame(() => { raf = 0; const g = ev.target.closest && ev.target.closest('.glass,.card,.tile,.rl-c,.ag-mt'); if (!g) return; const r = g.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height; g.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); g.style.setProperty('--my', (y * 100).toFixed(1) + '%'); g.style.setProperty('--ang', (Math.atan2(y - 0.5, x - 0.5) * 57.3 + 90).toFixed(0) + 'deg'); if (g.dataset.tilt != null) { g.style.setProperty('--rx', ((0.5 - y) * 5).toFixed(2) + 'deg'); g.style.setProperty('--ry', ((x - 0.5) * 7).toFixed(2) + 'deg'); } }); }, { passive: true });
  }
  /* ---------- the opening: a small pane of glass grows into the page (once a visit) ---------- */
  function opening(k) {
    try { if (sessionStorage.getItem((CF.ns || 'atlas') + '-open') || matchMedia('(prefers-reduced-motion: reduce)').matches || document.hidden) return; sessionStorage.setItem((CF.ns || 'atlas') + '-open', '1'); } catch (e) { return; }
    const d = document.createElement('div'); d.className = 'ag-open'; d.setAttribute('aria-hidden', 'true'); d.style.cssText = vars(k) + `;--b:url(${blur(k)})`; d.innerHTML = `<div class="ag-open-bg"></div><div class="ag-open-p"><i></i>${mark}<b>${esc(BRAND)}</b><small>${esc(k === 'home' ? WORD.opening : get(k).full)}</small></div>`;
    document.body.appendChild(d); d.addEventListener('animationend', e => { if (e.target === d) d.remove(); }); setTimeout(() => d.remove(), 1800);
  }
  function scrolling() {
    const top = document.getElementById('agTop'), hero = document.getElementById('agHero'); let y = scrollY, acc = 0;
    const f = () => { const n = scrollY, d = n - y; y = n; acc = Math.sign(d) === Math.sign(acc) ? acc + d : d; const past = n > (hero ? hero.offsetHeight - 90 : 300); document.documentElement.classList.toggle('ag-past', past); /* past the picture the header says where you are, so it stays */ if (n < 80 || acc < -24 || past) top.classList.remove('up'); else if (acc > 40) top.classList.add('up'); };
    addEventListener('scroll', f, { passive: true }); f();
  }

  /* mount(k, opts): opts.tabs [[key,label]], opts.onTab(key), opts.hero false to keep a page's own hero, opts.search() */
  function mount(k, o = {}) {
    cur = k; O = o; const root = document.documentElement; root.style.cssText += ';' + vars(k); root.dataset.mod = k;
    const w = document.createElement('div'); w.className = 'ag-wash'; w.setAttribute('aria-hidden', 'true'); w.style.backgroundImage = `url(${blur(k)})`; document.body.prepend(w);
    const hd = document.getElementById('agHead'); if (hd) hd.outerHTML = headerHTML(k) + (o.hero === false ? '' : heroHTML(k, o));
    if (!document.getElementById('agDock')) document.body.insertAdjacentHTML('beforeend', (CF.dock && CF.dock(k, o)) || dockHTML(k));
    document.addEventListener('click', e => {
      const s = e.target.closest('[data-suite]'); if (s) { const a = s.dataset.suite; if (a === 'switch') switcher(); if (a === 'more') more(); if (a === 'lang') language(); if (a === 'search' && window.SRCH) SRCH.open(''); return; }
      const t = e.target.closest('.ag-sheet [data-tabgo]'); if (t && O.onTab) { O.onTab(t.dataset.tabgo); toTop(); return; }
      const dk = e.target.closest('.ag-dock [data-dock]'); if (dk) { const a = dk.dataset.dock; if (window.HAPTIC) HAPTIC.tick(); if (a === 'more') more(); else if (a === 'modules') switcher(); else if (a === 'reels') REELS.open({}); else if (a === 'search') { if (window.SRCH) SRCH.open(''); } else if (O.onTab) { O.onTab(a); toTop(); } return; }
      const mt = e.target.closest('[data-mt]'); if (mt) { const pc = mt.querySelector('.ag-img'); if (pc) { document.querySelectorAll('.ag-pic').forEach(x => { x.style.viewTransitionName = 'none'; }); pc.style.viewTransitionName = 'mod-pic'; } }
    });
    document.addEventListener('input', e => { if (e.target.type === 'range') fill(e.target); }); if (window.MutationObserver) document.querySelectorAll('#main,#spDrawer').forEach(mn => { let q = 0; new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; mn.querySelectorAll('input[type=range]').forEach(fill); }); }).observe(mn, { childList: true, subtree: true }); });
    shine(); scrolling(); opening(k); NAV.mount(k);
  }
  /* the colored part of a slider follows its thumb */
  const fill = r => r.style.setProperty('--p', ((r.value - (r.min || 0)) / ((r.max || 100) - (r.min || 0)) * 100).toFixed(1) + '%');
  /* a link that named a tab lands on that tab, not on the cover picture */
  function landed(tab) { let x = location.hash.slice(1); try { x = decodeURIComponent(x); } catch (e) { /* not encoded */ } if (x.toLowerCase() !== String(tab).toLowerCase()) return; toTop(true); let y = scrollY; const b = document.querySelector('#tabs [aria-selected="true"]'); if (b) b.parentNode.scrollLeft = b.offsetLeft - b.parentNode.offsetLeft - 16; [200, 600, 1300].forEach(t => setTimeout(() => { if (Math.abs(scrollY - y) < 3) { toTop(true); y = scrollY; } }, t)); /* the page above may still be growing */ }
  function toTop(deep) { /* deep: a link that opens the page at this place */ const b = document.querySelector('.bar'), m = document.getElementById('main'); if (!m) return; /* the tab bar sticks, so its place in the page is read from what follows it */ const cs = b && getComputedStyle(b), hd = document.querySelector('.ag-top-in'), over = cs && cs.position === 'sticky' ? (parseFloat(cs.top) || 0) + b.getBoundingClientRect().height + 4 : (b ? b.offsetHeight : 0) + (hd ? hd.offsetTop + hd.offsetHeight : 0) + 14, y = m.getBoundingClientRect().top + scrollY - over; if (scrollY > y || deep === true) scrollTo({ top: y, behavior: 'instant' }); else if (innerWidth <= 760 && scrollY < y - 60) scrollTo({ top: y, behavior: 'smooth' }); }
  const hubLink = (at, label = 'Every statistic', cls = 'btn') => `<a class="${cls}" href="${esc(url('hub', { at }))}"${ext()}>${icon('hub')}${esc(label)}</a>`;
  /* a soft change of view, where the browser can. One that is cut short, by a turned phone for instance, is no error */
  function swap(fn) { if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) { fn(); return null; } const t = document.startViewTransition(fn); [t.ready, t.finished].forEach(p => p && p.catch(() => { })); return t; }
  return { swap, CF, BRAND, WORD, MODS, HUB: EXTRA.hub, LEARN: EXTRA.learn, hubLink, get, url, go, ext, pic, blur, vars, icon, ui, mark, face, sheet, closeSheet, language, switcher, more, mount, tile, readings, find, syncTab, toTop, landed, headerHTML, heroHTML, dockHTML, wall, TABIC, get cur() { return cur; }, get tab() { return tabNow; }, get tabs() { return O.tabs || null; }, get parts() { /* what the page shows now: a page may hide or rename a part */ return (O.tabs || []).map(t => { const b = document.getElementById('tab-' + t[0]); return !b ? t : b.hidden ? null : [t[0], b.textContent || t[1]]; }).filter(Boolean); }, get opts() { return O; }, SNAP, LIVE };
})();
window.SUITE = SUITE;
