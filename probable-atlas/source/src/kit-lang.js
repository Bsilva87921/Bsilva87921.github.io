/* Probable · languages. The pages are written in English; this turns whatever is on the screen into the reader's language, before the
   browser paints it. Every sentence is looked up in a pack made ahead of time (lang/<code>/<page>.json, see pipeline/lang). Numbers, dates,
   months and countries are taken out first and put back in the reader's own format, so one translation serves every day's figures.
   Sentences that are not in the pack yet stay in English, and the nightly job adds them. Quotations, headlines, names of teams, companies
   and videos are left as they are. The same key is worked out here and in the job, by this very file. */
const LANG = (() => {
  const LIST = [['en', 'English', 'English'], ['es', 'Español', 'Spanish'], ['pt', 'Português', 'Portuguese'], ['fr', 'Français', 'French'], ['de', 'Deutsch', 'German'], ['it', 'Italiano', 'Italian'], ['ru', 'Русский', 'Russian'], ['zh', '中文', 'Chinese'], ['ja', '日本語', 'Japanese'], ['ko', '한국어', 'Korean'], ['hi', 'हिन्दी', 'Hindi'], ['ar', 'العربية', 'Arabic']];
  const TAG = { es: 'es-419', pt: 'pt-BR', zh: 'zh-CN', ar: 'ar-u-nu-latn', hi: 'hi-IN-u-nu-latn' }, SEPS = { pt: ['.', ','], de: ['.', ','], it: ['.', ','], fr: ['\u202f', ','], ru: ['\u00a0', ','] };
  const CF = (typeof window !== 'undefined' && window.LANG_CONF) || {}, KEY = CF.key || 'atlas-lang', get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } };
  const has = c => LIST.some(l => l[0] === c), COLLECT = typeof window !== 'undefined' && !!window.LANG_COLLECT;
  let cur = 'en'; const ask = typeof location !== 'undefined' && /[?&]lang=([a-z]{2})\b/.exec(location.search); if (ask && has(ask[1])) put(KEY, ask[1]); if (has(get(KEY))) cur = get(KEY);
  const tag = () => TAG[cur] || cur; let P = null, ready = null;
  /* the languages on offer: the nightly job lists one in lang/ready.json once its translations have been compared with the English */
  const HOST = typeof window !== 'undefined' && (CF.off || window.ATLAS_HOSTED), ONK = KEY + '-on'; let ON = HOST ? [] : (get(ONK) || '').split(' ').filter(c => c && has(c));
  const shown = () => { if (typeof document !== 'undefined' && document.documentElement) document.documentElement.classList.toggle('lg-off', !ON.length && cur === 'en'); }; shown();
  const list = () => LIST.filter(([c]) => c === 'en' || c === cur || ON.includes(c));

  /* ---------- a short, steady name for a sentence ---------- */
  function id(s) { let a = 0x811c9dc5, b = 0x9e3779b9; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 0x01000193); b = Math.imul(b ^ c, 0x5bd1e995); b ^= b >>> 13; } const h = n => (n >>> 0).toString(36).padStart(7, '0'); return (h(a) + h(b)).slice(3, 12); }

  /* ---------- countries ---------- */
  const ISO = 'AF AL DZ AS AD AO AG AR AM AW AU AT AZ BS BH BD BB BY BE BZ BJ BM BT BO BA BW BR BN BG BF BI CV KH CM CA KY CF TD CL CN CO KM CD CG CR CI HR CU CW CY CZ DK DJ DM DO EC EG SV GQ ER EE SZ ET FO FJ FI FR PF GA GM GE DE GH GI GR GL GD GU GT GN GW GY HT HN HK HU IS IN ID IR IQ IE IM IL IT JM JP JO KZ KE KI KP KR KW KG LA LV LB LS LR LY LI LT LU MO MG MW MY MV ML MT MH MR MU MX FM MD MC MN ME MA MZ MM NA NR NP NL NC NZ NI NE NG MK MP NO OM PK PW PS PA PG PY PE PH PL PT PR QA RO RU RW WS SM ST SA SN RS SC SL SG SX SK SI SB SO ZA SS ES LK KN LC VC SD SR SE CH SY TW TJ TZ TH TL TG TO TT TN TR TM TC TV UG UA AE GB US UY UZ VU VE VN VG VI YE ZM ZW XK EH'.split(' ');
  const ALSO = { 'Turkey': 'TR', 'Turkiye': 'TR', 'Czech Republic': 'CZ', 'DR Congo': 'CD', 'Democratic Republic of the Congo': 'CD', 'Democratic Republic of Congo': 'CD', 'Dem. Rep. of Congo': 'CD', 'Congo': 'CG', 'Congo Republic': 'CG', 'Republic of the Congo': 'CG', 'Ivory Coast': 'CI', "Cote d'Ivoire": 'CI', 'Hong Kong': 'HK', 'Macao': 'MO', 'Macau': 'MO', 'Myanmar': 'MM', 'Palestine': 'PS', 'West Bank and Gaza': 'PS', 'Bosnia and Herzegovina': 'BA', 'Trinidad and Tobago': 'TT', 'Sao Tome and Principe': 'ST', 'Antigua and Barbuda': 'AG', 'St. Lucia': 'LC', 'Saint Lucia': 'LC', 'St. Vincent and the Grenadines': 'VC', 'St. Kitts and Nevis': 'KN', 'Swaziland': 'SZ', 'Cape Verde': 'CV', 'Cabo Verde': 'CV', 'East Timor': 'TL', 'Vatican City': 'VA', 'Brunei': 'BN', 'Micronesia': 'FM', 'Gambia': 'GM', 'The Gambia': 'GM', 'Bahamas': 'BS', 'The Bahamas': 'BS', 'North Macedonia': 'MK', 'Reunion': 'RE', 'Curacao': 'CW', 'Great Britain': 'GB' };
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/’/g, "'"), CC = new Map(); let CR = '';
  (() => { let D = null; try { D = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) { return; } for (const c of ISO) { const n = D.of(c); if (n && n !== c) { CC.set(n, c); CC.set(plain(n), c); if (/ & /.test(n)) CC.set(n.replace(/ & /g, ' and '), c); } } for (const n in ALSO) CC.set(n, ALSO[n]); if (CF.names) for (const n in CF.names) CC.set(n, CF.names[n]); CR = [...CC.keys()].sort((a, b) => b.length - a.length).map(n => n.replace(/[.()]/g, '\\$&')).join('|'); })();
  let DN = null; const land = n => { const c = CC.get(n); if (!c) return n; try { DN = DN || new Intl.DisplayNames([tag()], { type: 'region' }); return DN.of(c) || n; } catch (e) { return n; } };

  /* ---------- names of teams and people {p}: the sports pages register them; they are taken out and put back as they are, so that one
     translation serves every team. A name of one word only counts where a name can stand ("Bills to win", not "Heat waves"). Cities {g} work
     the same way, but their own names are translated as well ---------- */
  const NM = new Map(), NW = /(?<![\p{L}\p{N}_’'-])[\p{Lu}\p{N}][\p{L}\p{N}.’'&-]*/gu, NOT = new Set('NFL NBA WNBA MLB NHL MLS UFC PGA ATP WTA EPL UCL NCAAF NCAA ESPN MVP CSV USA TV AI OK ID'.split(' ')), AFTER = /^(?:$|\s*[:,.;)–—|]|['’]s?\b| (?:at|vs\.?|v\.?|over|beat|beats|won|win|wins|lead|leads|to win|and|or|by|has|have|had|is|are|was|were|will|should|did|got|\d|[-–+−])(?![\p{L}])| ?<|\s*\{|\?| \()/u, BEFORE = /(?:^|[(“"|:,] ?|(?<![\p{L}])(?:the|The|at|vs\.?|v\.?|over|beat|beats|for|and|or|by|than|of|from|with|to|against|Take|in|is|\d) |> ?)$/u, GEO = new Set();
  function names(L, geo) { if (cur === 'en' && !COLLECT && typeof document !== 'undefined') return; let n = 0; for (const x of L || []) { const s = typeof x === 'string' ? x.replace(/\s+/g, ' ').trim() : ''; if (s.length < 2 || s.length > 60 || !/^[\p{Lu}\p{N}]/u.test(s) || !/\p{L}/u.test(s) || NOT.has(s)) continue; if (geo) GEO.add(s); const w = s.split(' ')[0], a = NM.get(w); if (a && a.includes(s)) continue; if (a) { a.push(s); a.sort((p, q) => q.length - p.length); } else NM.set(w, [s]); n++; } if (n) memo.clear(); }
  /* every name in an answer of a sports feed */
  function scan(o, d = 0) { if ((cur === 'en' && !COLLECT) || !o || typeof o !== 'object' || d > 10) return; if (Array.isArray(o)) { for (const x of o) scan(x, d + 1); return; } for (const k of ['athlete', 'team', 'competitor', 'player', 'opponent']) { const x = o[k]; if (x && typeof x === 'object' && !Array.isArray(x)) names([x.displayName, x.fullName, x.shortDisplayName, x.shortName, x.name, x.nickname, x.location, x.abbreviation]); } for (const k in o) if (o[k] && typeof o[k] === 'object') scan(o[k], d + 1); }
  function take(s, v) {
    if (!NM.size) return s; let o = '', at = 0, m; NW.lastIndex = 0;
    while ((m = NW.exec(s))) { const L = NM.get(m[0]) || NM.get(m[0].replace(/['’]s?$|\.$/, '')); if (!L) continue; const i = m.index, n = L.find(x => s.startsWith(x, i) && !/[\p{L}\p{N}]/u.test(s[i + x.length] || '') && ((x.includes(' ') && !GEO.has(x)) || /^[A-Z]{2,5}$/.test(x) || (AFTER.test(s.slice(i + x.length)) && BEFORE.test(s.slice(0, i))))); if (!n) continue; o += s.slice(at, i) + '\uE000' + String.fromCharCode(0xE100 + v.length); v.push([GEO.has(n) ? 'g' : 'p', n]); at = i + n.length; NW.lastIndex = at; }
    return o + s.slice(at);
  }
  const back = (x, v) => x.replace(/\uE000(.)/g, (_, c) => v[c.charCodeAt(0) - 0xE100][1]);

  /* ---------- what changes from day to day is taken out: numbers {n}, dates {d}, months {m}, weekdays {w}, times {t}, countries {c}, quoted names {q} ---------- */
  const MS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], DS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], M_ = MS.concat(MS.map(m => m.slice(0, 3)), 'Sept').join('|'), D_ = DS.concat(DS.map(d => d.slice(0, 3))).join('|');
  const RX = [`(?<z></?\\d+/?>)`, `(?<q>["“][^"“”]{2,90}["”])`, `(?<t>\\b\\d{1,2}:\\d{2}(?::\\d{2})? ?(?:AM|PM)\\b)`, `(?<d>\\b(?:(?:${D_}),? )?(?:${M_})\\.? \\d{1,2}(?:, (?:19|20)\\d\\d)?(?![\\d%]|[.,]\\d))`, `(?<m>\\b(?:${M_}) (?:19|20)\\d\\d\\b|(?<=\\b(?:in|since|by|until|from|to|of|for|last|next|and|through|before|after|the|this) )(?:${M_})\\b|^(?:${M_})$)`, `(?<w>\\b(?:${DS.join('|')})\\b|^(?:${D_})$)`, CR && !CF.nocountry ? `(?<c>(?<![\\w-])(?:${CR})(?![\\w-]))` : '', `(?<n>\\d[\\d,]*(?:\\.\\d+)?)`].filter(Boolean).join('|'), RE = new RegExp(RX, 'g');
  function split(s, raw) { const v = []; const k = (raw ? s : take(s, v)).replace(RE, (x, ...a) => { const g = a[a.length - 1]; if (g.z) return x; for (const t in g) if (g[t] != null) { if (t === 'n' && /,$/.test(x)) { v.push(['n', x.slice(0, -1)]); return `{n${v.length - 1}},`; } v.push([t, back(x, v)]); return `{${t}${v.length - 1}}`; } return x; }).replace(/\uE000(.)/g, (_, c) => `{${v[c.charCodeAt(0) - 0xE100][0]}${c.charCodeAt(0) - 0xE100}}`); return [k, v]; }
  const fmt = (o, d) => { try { return new Intl.DateTimeFormat(tag(), o).format(d); } catch (e) { return ''; } }, mi = s => MS.findIndex(m => m.slice(0, 3) === s.slice(0, 3));
  function num(x) { const q = SEPS[cur]; return q ? x.replace(/[,.]/g, c => c === ',' ? q[0] : q[1]) : x; }
  function val(t, x) {
    if (t === 'n') return num(x); if (t === 'c') return land(x); if (t === 'g') return (P && P[id(x)]) || x; if (t === 'q') { const a = x[0], b = x[x.length - 1]; return a + (say(x.slice(1, -1)) || x.slice(1, -1)) + b; }
    if (t === 't') { const m = /(\d+):(\d+)(?::\d+)? ?(AM|PM)/.exec(x), d = new Date(2024, 0, 1, (+m[1] % 12) + (m[3] === 'PM' ? 12 : 0), +m[2]); return fmt({ hour: 'numeric', minute: '2-digit' }, d) || x; }
    if (t === 'w') { const i = DS.findIndex(d => d.slice(0, 3) === x.slice(0, 3)); return fmt({ weekday: x.length > 3 ? 'long' : 'short' }, new Date(2024, 0, 7 + i)) || x; }
    if (t === 'm') { const m = /^([A-Z][a-z]+)\.?(?: (\d{4}))?$/.exec(x); if (!m) return x; const long = m[1].length > 4 || m[1] === 'June' || m[1] === 'July' || m[1] === 'May'; return fmt(Object.assign({ month: long ? 'long' : 'short' }, m[2] ? { year: 'numeric' } : {}), new Date(+(m[2] || 2024), mi(m[1]), 1)) || x; }
    if (t === 'd') { const m = /^(?:([A-Z][a-z]+),? )?([A-Z][a-z]+)\.? (\d{1,2})(?:, (\d{4}))?$/.exec(x); if (!m) return x; const y = +(m[4] || new Date().getFullYear()), o = { month: m[2].length > 4 ? 'long' : 'short', day: 'numeric' }; if (m[4]) o.year = 'numeric'; if (m[1]) o.weekday = m[1].length > 3 ? 'long' : 'short'; return fmt(o, new Date(y, mi(m[2]), +m[3])) || x; }
    return x;
  }
  const fill = (s, v) => s.replace(/\{([a-z])(\d+)\}/g, (_, t, i) => v[i] ? val(v[i][0], v[i][1]) : '');

  /* ---------- one stretch of text ---------- */
  const SEEN = COLLECT ? new Map() : null, word = s => /[A-Za-z]{2}/.test(s), memo = new Map(); let where = '', from = '';
  function note(k) { if (!SEEN.has(k)) SEEN.set(k, [where, from]); }
  const bare = k => !/[A-Za-z]{2}/.test(k.replace(/\{[a-z]\d+\}/g, '').replace(/<\/?\d+\/?>/g, ''));
  function look(s) {   // a sentence without outer spaces; null when there is nothing to say
    let [k, v] = split(s); if (COLLECT) v.forEach(x => { if (x[0] === 'g') note(x[1]); }); if (bare(k)) return fill(k, v); if (COLLECT) { note(k); return null; }
    let r = P && P[id(k)]; if (!r && P && /\{[pg]\d/.test(k)) { [k, v] = split(s, 1); r = P[id(k)]; } return r ? fill(r, v) : null;   // a sentence may also be stored with its names in it
  }
  /* a full stop after an initial or a short form (St. Louis, U.S. dollar, No. 1) does not end a sentence */
  const SENT = /(?<=[.!?][”"’)]?)(?<!(?:^|[\s(“"<>.])(?:vs|v|St|Mr|Mrs|Dr|Jr|Sr|U\.S|U\.K|[A-Z]|No(?=\. \d))\.) (?=[A-Z0-9$“"(<])/;
  function say(s) {   // English in, the reader's language out; null when it is not known
    const t = s.replace(/\s+/g, ' ').trim(); if (!t) return null; if (!COLLECT && cur === 'en') return null; if (memo.has(t)) return memo.get(t); let o = null;
    if (/ · /.test(t) && !/<\d/.test(t)) { const L = t.split(' · '), T = L.map(x => say(x)); o = T.some(x => x != null) ? T.map((x, i) => x == null ? L[i] : x).join(' · ') : null; }
    else { const L = t.split(SENT); if (L.length > 1 && !(P && P[id(split(t)[0])])) { const T = L.map(look); o = T.every(x => x != null) ? T.join(cur === 'zh' || cur === 'ja' ? '' : ' ') : null; } else o = look(t); }
    if (memo.size > 9000) memo.clear(); memo.set(t, o); return o;
  }
  if (!CF.nocountry) names('Orlando|New York|Los Angeles|Chicago|Houston|Miami|Phoenix|Seattle|Denver|Anchorage|Honolulu|Toronto|Vancouver|Mexico City|Havana|San Juan|Bogotá|Lima|Quito|São Paulo|Rio de Janeiro|Manaus|Buenos Aires|Santiago|Ushuaia|London|Paris|Lisbon|Madrid|Rome|Berlin|Amsterdam|Stockholm|Oslo|Reykjavik|Warsaw|Kyiv|Athens|Istanbul|Moscow|Yakutsk|Cairo|Bissau|Dakar|Accra|Lagos|Addis Ababa|Nairobi|Kinshasa|Luanda|Johannesburg|Cape Town|Casablanca|Khartoum|Antananarivo|Maputo|Dubai|Riyadh|Tehran|Baghdad|Jerusalem|Karachi|Delhi|Mumbai|Kolkata|Bengaluru|Dhaka|Kathmandu|Tashkent|Almaty|Bangkok|Hanoi|Singapore|Jakarta|Manila|Hong Kong|Shanghai|Beijing|Chengdu|Ulaanbaatar|Seoul|Tokyo|Sapporo|Sydney|Melbourne|Perth|Darwin|Auckland|Suva|Nuuk|Longyearbyen|McMurdo Station|Washington|Boston|Atlanta|San Francisco|Philadelphia|Dallas|Montreal|Zurich|Vienna|Brussels|Copenhagen|Helsinki|Dublin|Prague|Budapest|Milan|Barcelona|Munich|Frankfurt|Geneva|Osaka|Kabul|Damascus|Beirut|Gaza City|Islamabad|Lahore|Colombo|Kuala Lumpur|Ho Chi Minh City|Taipei|Shenzhen|Guangzhou|Brisbane|Wellington|Algiers|Tunis|Tripoli|Abuja|Kampala|Harare|Lusaka|Caracas|Montevideo|La Paz|Guatemala City'.split('|'), 1);
  const t = s => { const o = say(String(s)); return o == null ? s : o; };

  /* ---------- the page: whole sentences, with the bold and linked parts inside them kept as <0>…</0> ---------- */
  const INL = /^(B|STRONG|I|EM|A|SPAN|SMALL|SUP|SUB|MARK|ABBR|BR|U|CITE|TIME|CODE)$/i, SKIP = 'script,style,code,pre,kbd,textarea,noscript,[translate="no"],.notranslate,.kx-n-h,.kx-n-x,.kx-r-h,.kx-r-dek,.kx-r-body,.kx-r-text,.kx-r-srcs,.kx-r-fig,.vd-c>b,.vd-x>b,.rs-c.yt em,.rs-c.yt b,.kx-n-list b,.fl-yt' + (CF.skip ? ',' + CF.skip : ''), ATT = ['aria-label', 'title', 'placeholder', 'alt', 'label'], OWN = new WeakMap(), ORIG = new WeakMap();
  const apart = e => e.matches('button,.badge,.chip,.btn,.pl-t,.pl-b,.sub,.val,.lab,svg,[data-split]') || !!e.querySelector('button,svg,img,input,select');
  function mixed(e) { let tx = false, ch = false; for (const n of e.childNodes) { if (n.nodeType === 3) { if (/[A-Za-z]/.test(n.nodeValue)) tx = true; } else if (n.nodeType === 1) { if (!INL.test(n.tagName) || apart(n)) return false; if (/\S/.test(n.textContent)) ch = true; } } return tx && ch; }
  function pack(e, K_) { let s = ''; for (const n of e.childNodes) { if (n.nodeType === 3) s += n.nodeValue; else if (n.nodeType === 1) { const i = K_.length; K_.push(n); const q = pack(n, K_); s += q || n.tagName !== 'BR' ? `<${i}>${q}</${i}>` : `<${i}/>`; } } return s; }
  function unpack(e, s, K_) {
    const T = s.split(/(<\/?\d+\/?>)/), need = new Set(K_.map((_, i) => i)); for (const x of T) { const m = /^<(\d+)\/?>$/.exec(x); if (m) need.delete(+m[1]); } if (need.size) return false; const st = [document.createDocumentFragment()]; K_.forEach(k => { k.textContent = ''; });
    for (const x of T) { if (!x) continue; let m; if ((m = /^<(\d+)>$/.exec(x))) { const k = K_[+m[1]]; st[st.length - 1].append(k); st.push(k); } else if ((m = /^<(\d+)\/>$/.exec(x))) st[st.length - 1].append(K_[+m[1]]); else if (/^<\/\d+>$/.test(x)) { if (st.length > 1) st.pop(); } else { const n = document.createTextNode(x); OWN.set(n, x); st[st.length - 1].append(n); } } e.replaceChildren(st[0]); return true;
  }
  function text(n) { const s = n.nodeValue; if (OWN.get(n) === s || !/[A-Za-z0-9]/.test(s)) return; const o = say(s); if (o == null || COLLECT) return; const r = /^\s*/.exec(s)[0] + o + /\s*$/.exec(s)[0]; if (r === s) return; const p = n.parentElement; if (p && !ORIG.has(p) && /^H[1-4]$/.test(p.tagName)) ORIG.set(p, [...p.childNodes].filter(x => x.nodeType === 3).map(x => x.nodeValue).join('').replace(/\s+/g, ' ').trim()); OWN.set(n, r); n.nodeValue = r; }
  function attrs(e) { for (const a of ATT) { const s = e.getAttribute(a); if (!s || !word(s)) continue; const k = 'a:' + a, was = OWN.get(e) || {}; if (was[k] === s) continue; const o = say(s); if (o == null || COLLECT || o === s) continue; was[k] = o; OWN.set(e, was); e.setAttribute(a, o); } }
  const cls = e => e && e.getAttribute ? `${e.tagName.toLowerCase()}.${e.getAttribute('class') || ''}` : '';
  function walk(e) {
    if (COLLECT) { const q = e.nodeType === 3 ? e.parentElement : e; from = `${cls(q)} < ${cls(q && q.parentElement)}`; }
    if (e.nodeType === 3) { if (e.parentElement && !e.parentElement.closest(SKIP)) text(e); return; } if (e.nodeType !== 1 || e.matches(SKIP)) return; if (e.hasAttributes()) attrs(e); if (!e.firstChild) return;
    if (/^(P|LI|TD|TH|DD|DT|DIV|SPAN|H1|H2|H3|H4|LABEL|FIGCAPTION|SUMMARY|SMALL|B|A|BUTTON)$/.test(e.tagName) && mixed(e)) { const K_ = [], s = pack(e, K_), k = s.replace(/\s+/g, ' ').trim(); const o = say(k); if (COLLECT) return; if (o != null) { if (/^H[1-4]$/.test(e.tagName) && !ORIG.has(e)) ORIG.set(e, e.textContent); if (unpack(e, o, K_)) return; } }
    for (const c of [...e.childNodes]) walk(c);
  }
  function apply(root) { if (cur === 'en' && !COLLECT) return; if (!root) return; if (root.closest && root.closest(SKIP)) return; walk(root); }

  /* ---------- packs ---------- */
  const base = () => window.LANG_BASE || ((CF.root != null ? CF.root : window.ATLAS_ROOT != null ? window.ATLAS_ROOT : '../') + 'lang/');
  async function load() {
    if (cur === 'en' || ready) return ready; const pg = CF.page || document.documentElement.dataset.mod || 'home';
    ready = Promise.all(['common', pg].map(f => window.LANG_PACKS && window.LANG_PACKS[cur + '/' + f] ? window.LANG_PACKS[cur + '/' + f] : fetch(`${base()}${cur}/${f}.json`, { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({})))).then(L => { P = Object.assign({}, ...L); return P; }); return ready;
  }
  const extra = {}; const more = f => cur === 'en' || COLLECT ? Promise.resolve() : extra[f] || (extra[f] = (window.LANG_PACKS && window.LANG_PACKS[cur + '/' + f] ? Promise.resolve(window.LANG_PACKS[cur + '/' + f]) : fetch(`${base()}${cur}/${f}.json`, { cache: 'no-cache' }).then(r => r.ok ? r.json() : {}).catch(() => ({}))).then(j => load().then(() => { Object.assign(P, j); memo.clear(); })));
  async function offered() { if (HOST || window.LANG_PACKS) return; try { const j = await fetch(base() + 'ready.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : null); if (!j) return; ON = (j.on || []).filter(c => c !== 'en' && has(c)); put(ONK, ON.join(' ')); shown(); document.querySelectorAll('.lg-l').forEach(e => { e.outerHTML = picker(); }); } catch (e) { /* offline: the last list stays */ } }
  let obs = null;
  function watch() {
    if (!window.MutationObserver || obs) return; obs = new MutationObserver(L => { for (const q of L) { if (q.type === 'characterData') { const n = q.target; if (n.parentElement && OWN.get(n) !== n.nodeValue && !n.parentElement.closest(SKIP)) COLLECT ? walk(n) : text(n); continue; } if (q.type === 'attributes') { if (!q.target.closest(SKIP)) attrs(q.target); continue; } for (const n of q.addedNodes) { if (!n.isConnected || (n.nodeType === 3 && OWN.has(n))) continue; if (n.nodeType === 1 || n.nodeType === 3) { const p = n.parentElement; if (p && p.closest(SKIP)) continue; if (n.nodeType === 3 && p && mixed(p)) { walk(p); continue; } walk(n); } } } });
    obs.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATT });
  }
  async function start() {
    const h = document.documentElement; if (COLLECT) { apply(document.body); watch(); return; } if (cur === 'en') { offered().then(offer); return; } offered(); h.lang = tag().split('-u-')[0]; h.dataset.lang = cur; const T0 = setTimeout(() => h.classList.remove('lg-wait'), 2500);
    await load(); apply(document.body); const ti = say(document.title); if (ti) document.title = ti; watch(); clearTimeout(T0); h.classList.remove('lg-wait'); document.dispatchEvent(new CustomEvent('atlas:lang', { detail: cur }));
  }

  /* ---------- choosing one ---------- */
  function set(c) { if (!has(c) || c === cur) return; put(KEY, c); put(KEY + '-asked', '1'); const u = new URL(location.href); u.searchParams.delete('lang'); if (window.ATLAS_HOSTED) { location.reload(); return; } location.replace(u.href); setTimeout(() => location.reload(), 60); }
  const OFFER = { es: ['¿Prefieres leer en español?', 'Sí, en español'], pt: ['Prefere ler em português?', 'Sim, em português'], fr: ['Lire cette page en français ?', 'Oui, en français'], de: ['Lieber auf Deutsch lesen?', 'Ja, auf Deutsch'], it: ['Preferisci leggere in italiano?', 'Sì, in italiano'], ru: ['Читать на русском?', 'Да, на русском'], zh: ['要用中文阅读吗？', '切换到中文'], ja: ['日本語で読みますか？', '日本語にする'], ko: ['한국어로 볼까요?', '한국어로 보기'], hi: ['हिन्दी में पढ़ना चाहेंगे?', 'हाँ, हिन्दी में'], ar: ['هل تفضّل القراءة بالعربية؟', 'نعم، بالعربية'] };
  /* on a first visit from a phone set to another language, one small question, in that language */
  function offer() {
    if (HOST || get(KEY) || get(KEY + '-asked') || typeof navigator === 'undefined') return; const w = (navigator.languages || [navigator.language || 'en']).map(x => String(x).slice(0, 2).toLowerCase()), c = w[0]; if (!OFFER[c] || !ON.includes(c)) return;
    const d = document.createElement('div'); d.className = 'lg-ask'; d.lang = c; d.dir = c === 'ar' ? 'rtl' : 'ltr'; d.setAttribute('role', 'dialog'); d.innerHTML = `<p>${OFFER[c][0]}</p><button type="button" class="lg-y">${OFFER[c][1]}</button><button type="button" class="lg-n" lang="en" dir="ltr">English</button>`; document.body.append(d); d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; put(KEY + '-asked', '1'); d.remove(); if (b.matches('.lg-y')) set(c); });
  }
  const picker = () => `<div class="lg-l" role="group" aria-label="Language" translate="no">${list().map(([c, n, e]) => `<button type="button" lang="${c}" data-lang="${c}" aria-pressed="${c === cur}"><b>${n}</b>${n !== e ? `<small>${e}</small>` : ''}</button>`).join('')}</div>`;
  if (typeof document !== 'undefined' && document.addEventListener) document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-lang]'); if (b && b.matches('button')) { e.preventDefault(); set(b.dataset.lang); } });
  return { LIST, get list() { return list(); }, names, scan, known: () => [...NM.values()].flat(), get cur() { return cur; }, get on() { return cur !== 'en'; }, tag, t, say, num, apply, load, more, start, set, picker, id, split, SENT, land, orig: h => ORIG.get(h) || null, name: c => (LIST.find(l => l[0] === (c || cur)) || LIST[0])[1], english: c => (LIST.find(l => l[0] === (c || cur)) || LIST[0])[2], at: w => { where = w; }, seen: () => [...SEEN], collect: COLLECT, get P() { return P; }, use: p => { P = p; }, as: c => { cur = c; DN = null; memo.clear(); } };
})();
window.LANG = LANG;
