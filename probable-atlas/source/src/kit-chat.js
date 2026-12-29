/* Probable kit: the "Ask AI" chat shared by the Probable sites. A built-in analyst answers from the page's own data and
   models; when Claude is available (the Claude-hosted copy, a site proxy, or the visitor's own API key) it gets the same
   data and models as tools. A site plugs in with CH.init(adapter, state). */
const CH = (() => {
  const esc = (typeof K !== 'undefined' && K.esc) || (s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
  const mountCharts = el => { if (A && A.mount) A.mount(el); else if (typeof C !== 'undefined' && C.mount) { C.mount(el); if (C.gc) C.gc(); } };
  const SR = typeof window !== 'undefined' && !window.PROBABLE_NATIVE && !window.ATLAS_HOSTED && (window.SpeechRecognition || window.webkitSpeechRecognition); let rec = null;
  function mic(b) {   // speak a question instead of typing it, where the browser offers it
    if (rec) { rec.stop(); return; } rec = new SR(); rec.lang = navigator.language || 'en-US'; rec.interimResults = true; b.classList.add('on'); const t = document.getElementById('chatIn');
    rec.onresult = e => { t.value = [...e.results].map(r => r[0].transcript).join(' '); grow(t); }; rec.onend = () => { rec = null; b.classList.remove('on'); if (t.value.trim()) document.getElementById('chatForm').requestSubmit(); }; rec.onerror = () => { b.classList.remove('on'); }; rec.start();
  }
  function say(b) { if (!('speechSynthesis' in window)) return; if (speechSynthesis.speaking) { speechSynthesis.cancel(); return; } const m = b.closest('.msg').cloneNode(true); m.querySelectorAll('.meta,.sugg,.src,.stat,svg,table,.chart,.hbars,.pill-row,button,.tiles').forEach(x => x.remove()); speechSynthesis.speak(new SpeechSynthesisUtterance(m.textContent.replace(/\s+/g, ' ').trim())); }
  let A = null, ST = null, built = false, opened = false, busy = false, ctl = null;
  let engine = 'analyst', sample = null, sampleTools = false, sampleChecked = false;
  const turns = []; // LLM conversation (role/content strings)
  const cfg = window.ATLAS_AI || {};
  let SNAP = !!(window.ATLAS_HOSTED || window.ATLAS_FIN_DATA || window.ATLAS_DATA);
  const KEYS = { key: 'atlas-ai-key', model: 'atlas-ai-model', engine: 'atlas-ai-engine' };
  const MODELS = [['claude-sonnet-5-6', 'Claude Sonnet 5.6'], ['claude-haiku-5-5', 'Claude Haiku 5.5 (fastest)'], ['claude-opus-5-6', 'Claude Opus 5.6 (most capable)']];
  const store = { get(k, s) { try { return (s ? sessionStorage : localStorage).getItem(k); } catch (e) { return null; } }, set(k, v, s) { try { (s ? sessionStorage : localStorage).setItem(k, v); } catch (e) { /* blocked */ } }, del(k) { try { localStorage.removeItem(k); sessionStorage.removeItem(k); } catch (e) { /* blocked */ } } };
  const apiKey = () => store.get(KEYS.key, true) || store.get(KEYS.key);
  const ENG = { analyst: 'Built-in analyst', claude: 'Claude, on your Claude account', endpoint: 'Claude', key: 'Claude, with your API key' };
  // the site's Claude service: checked quietly in the background so a question never waits on a service that is down
  const EP = { up: null, at: 0, model: '' };
  const LIVE_CFG = 'https://bsilva87921.github.io/probable-atlas/ai-config.json';
  const base = () => String(cfg.endpoint || '').replace(/\/+$/, '');
  const withTimeout = ms => { const c = new AbortController(); setTimeout(() => c.abort(), ms); return c.signal; };

  /* ---------------- tiny safe markdown ---------------- */
  function md(src) {
    const inline = s => esc(s)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/(^|[\s(])\*([^*\s][^*]*?)\*(?=[\s).,;:!?]|$)/g, '$1<i>$2</i>')
      .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    const lines = String(src || '').replace(/\r/g, '').split('\n'); let out = '', list = null, para = [], table = [];
    const flushP = () => { if (para.length) { out += `<p>${inline(para.join(' '))}</p>`; para = []; } };
    const flushL = () => { if (list) { out += `<${list.t}>${list.items.map(i => `<li>${inline(i)}</li>`).join('')}</${list.t}>`; list = null; } };
    const flushT = () => { if (table.length) { const rows = table.filter(r => !/^\s*\|?\s*:?-{2,}/.test(r)).map(r => r.replace(/^\s*\||\|\s*$/g, '').split('|').map(c => c.trim())); out += `<table>${rows.map((r, k) => `<tr>${r.map(c => k ? `<td>${inline(c)}</td>` : `<th>${inline(c)}</th>`).join('')}</tr>`).join('')}</table>`; table = []; } };
    for (const ln of lines) {
      if (/^\s*\|.*\|\s*$/.test(ln)) { flushP(); flushL(); table.push(ln); continue; } else flushT();
      const h = ln.match(/^\s*#{1,4}\s+(.*)$/); if (h) { flushP(); flushL(); out += `<h4>${inline(h[1])}</h4>`; continue; }
      const ul = ln.match(/^\s*[-*•]\s+(.*)$/), ol = ln.match(/^\s*\d+[.)]\s+(.*)$/);
      if (ul || ol) { flushP(); const t = ul ? 'ul' : 'ol'; if (!list || list.t !== t) { flushL(); list = { t, items: [] }; } list.items.push((ul || ol)[1]); continue; }
      if (!ln.trim()) { flushP(); flushL(); continue; }
      if (list && /^\s{2,}/.test(ln)) { list.items[list.items.length - 1] += ' ' + ln.trim(); continue; }
      flushL(); para.push(ln.trim());
    }
    flushP(); flushL(); flushT();
    return out;
  }

  /* ---------------- UI ---------------- */
  function build() {
    if (built) return; built = true;
    const root = document.getElementById('chatRoot') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'chatRoot' }));
    const title = A.title || 'Ask AI';
    root.innerHTML = `<button type="button" class="askfab" id="askFab" aria-label="${esc(A.ask || title)}: ask a question about this page">${A.face ? A.face.replace(' lg', '') : '<b aria-hidden="true">✦</b>'}${esc(A.ask || title)}</button>
      <aside class="chat" id="chat" hidden role="dialog" aria-modal="false" aria-labelledby="chatTitle">
        <div class="chd">${A.face ? `<div class="who">${A.face}<div><h2 id="chatTitle">${esc(title)}</h2><div class="eng" id="chatEng"></div></div></div>` : `<div><div class="eng" id="chatEng"></div><h2 id="chatTitle">${esc(title)}</h2></div>`}<div class="acts"><button type="button" data-chat="settings" aria-label="Chat settings" title="Settings">⚙</button><button type="button" data-chat="new" aria-label="New conversation" title="New conversation">⟲</button><button type="button" data-chat="close" aria-label="Close chat">×</button></div></div>
        <div class="set" id="chatSet" hidden></div>
        <div class="msgs" id="chatMsgs" aria-live="polite"></div>
        <form id="chatForm"><textarea id="chatIn" rows="1" placeholder="${esc(A.placeholder || 'Ask about the data, models, forecasts or your own scenario…')}" aria-label="Your question"></textarea>${A.face && SR ? `<button type="button" class="mic" data-chat="mic" aria-label="Ask by voice" title="Ask by voice"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0v-5a3 3 0 0 0-3-3zM6 11.5a6 6 0 0 0 12 0M12 17.5V21"/></svg></button>` : ''}<button type="submit" id="chatSend">Ask</button></form>
        <div class="foot">${esc(A.footer || 'Answers come from this page\'s data and models. Educational, not investment advice.')}</div>
      </aside>`;
    document.getElementById('askFab').addEventListener('click', () => open(''));
    document.getElementById('chatForm').addEventListener('submit', ev => { ev.preventDefault(); if (busy) { if (ctl) ctl.abort(); return; } const t = document.getElementById('chatIn'); const q = t.value.trim(); if (q) { t.value = ''; grow(t); send(q); } });
    const ta = document.getElementById('chatIn');
    ta.addEventListener('keydown', ev => { if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); document.getElementById('chatForm').requestSubmit(); } });
    ta.addEventListener('input', () => grow(ta));
    document.getElementById('chat').addEventListener('click', onClick);
    document.getElementById('chat').addEventListener('change', onChange);
    welcome(); paintEng();
  }
  const grow = t => { t.style.height = 'auto'; t.style.height = Math.min(140, t.scrollHeight) + 'px'; };
  function paintEng() { const e = document.getElementById('chatEng'); if (e) e.textContent = ENG[engine]; }
  function welcome() {
    const m = document.getElementById('chatMsgs'); if (!m) return;
    m.innerHTML = `<div class="welcome">${A.welcome()}<div class="sugg">${A.suggestions(ST).map(q => `<button type="button" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div></div>`;
  }
  function open(q) {
    build(); opened = true;
    document.getElementById('chat').hidden = false; document.getElementById('askFab').hidden = true;
    checkSample(); probe();
    if (q) send(q); else setTimeout(() => document.getElementById('chatIn').focus(), 30);
  }
  function close() { if (!built) return; opened = false; document.getElementById('chat').hidden = true; document.getElementById('askFab').hidden = false; if (ctl) ctl.abort(); }
  const isOpen = () => opened;
  function settings() {
    const s = document.getElementById('chatSet'); if (!s.hidden) { s.hidden = true; return; }
    const opts = [['analyst', 'Built-in analyst: instant, free, answers from this page\'s data and models', true], ['claude', 'Claude, using your Claude account (in the Claude app)', !!sample], ['endpoint', 'Claude through this site\'s service', !!cfg.endpoint && !SNAP], ['key', 'Claude with your own Anthropic API key', !SNAP]];
    s.innerHTML = opts.filter(o => o[2]).map(([v, l]) => `<label><input type="radio" name="eng" value="${v}" ${engine === v ? 'checked' : ''} data-eng> <span>${esc(l)}</span></label>`).join('') +
      (!SNAP ? `<div id="keyBox" ${engine === 'key' ? '' : 'hidden'}><input type="password" id="apiKey" placeholder="sk-ant-…" value="${esc(apiKey() || '')}" autocomplete="off" aria-label="Anthropic API key"><div class="acts2"><select id="apiModel" aria-label="Model">${MODELS.map(([v, l]) => `<option value="${v}" ${(store.get(KEYS.model) || MODELS[0][0]) === v ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select></div><label><input type="checkbox" id="keyKeep" ${store.get(KEYS.key) ? 'checked' : ''}> <span>Remember on this device (otherwise only for this tab)</span></label><div class="acts2"><button type="button" class="btn sm pri" data-chat="savekey">Use this key</button><button type="button" class="btn sm" data-chat="forget">Forget key</button></div><div class="note">Your key is sent only to api.anthropic.com from your browser and usage is billed to your account. Use a key with a spending limit.</div></div>` : '') +
      (sample ? '' : SNAP ? '<div class="note">Claude answers appear here when this page is opened in the Claude app and you allow it to use Claude.</div>' : '');
    s.hidden = false;
  }
  function onChange(ev) {
    if (ev.target.matches('[data-eng]')) { engine = ev.target.value; store.set(KEYS.engine, engine); paintEng(); const kb = document.getElementById('keyBox'); if (kb) kb.hidden = engine !== 'key'; if (engine === 'key' && !apiKey()) document.getElementById('apiKey').focus(); }
    if (ev.target.id === 'apiModel') store.set(KEYS.model, ev.target.value);
  }
  function onClick(ev) {
    const b = ev.target.closest('[data-chat]'), q = ev.target.closest('[data-q]:not([data-game])');
    if (q) { send(q.dataset.q); return; }
    if (!b) { const lnk = ev.target.closest('[data-goto],[data-asset],[data-anchor],[data-game],[data-tabgo],[data-act],[data-country],[data-series]'); if (lnk && window.matchMedia('(max-width:900px)').matches) close(); return; }
    const a = b.dataset.chat;
    if (a === 'close') close();
    if (a === 'new') { turns.length = 0; welcome(); }
    if (a === 'settings') settings();
    if (a === 'mic') mic(b);
    if (a === 'say') say(b);
    if (a === 'savekey') { const v = document.getElementById('apiKey').value.trim(); if (!/^sk-ant-/.test(v)) { alertMsg('That does not look like an Anthropic API key (it should start with sk-ant-).'); return; } store.del(KEYS.key); store.set(KEYS.key, v, !document.getElementById('keyKeep').checked); engine = 'key'; store.set(KEYS.engine, 'key'); paintEng(); document.getElementById('chatSet').hidden = true; alertMsg('Key saved. Questions now go to Claude with this page\'s data and models as tools.'); }
    if (a === 'forget') { store.del(KEYS.key); if (engine === 'key') engine = 'analyst'; paintEng(); document.getElementById('chatSet').hidden = true; alertMsg('Key removed from this browser.'); }
  }
  function alertMsg(t) { bubble('bot', `<div class="meta">Note</div><p>${esc(t)}</p>`); }
  function bubble(role, html) {
    const m = document.getElementById('chatMsgs'), d = document.createElement('div'); d.className = 'msg ' + role; d.innerHTML = html; m.appendChild(d);
    d.scrollIntoView({ block: 'end', behavior: 'smooth' }); return d;
  }
  function toAnswer(d) { const m = document.getElementById('chatMsgs'), u = d.previousElementSibling && d.previousElementSibling.classList.contains('user') ? d.previousElementSibling : d; m.scrollTo({ top: m.scrollTop + u.getBoundingClientRect().top - m.getBoundingClientRect().top - 14, behavior: 'smooth' }); }
  function scrollEnd() { const m = document.getElementById('chatMsgs'); m.scrollTop = m.scrollHeight; }
  function setBusy(v) { busy = v; const b = document.getElementById('chatSend'); b.textContent = v ? 'Stop' : 'Ask'; }

  /* ---------------- engines ---------------- */
  function checkSample() {
    if (sampleChecked || !window.claude || typeof window.claude.use !== 'function') return; sampleChecked = true;
    window.claude.use('sample').then(s => { if (!s) return; sample = s; s.limits().then(l => { sampleTools = !!(l && l.tools); }).catch(() => {}); if (engine === 'analyst' && store.get(KEYS.engine) !== 'analyst') { engine = 'claude'; paintEng(); } }).catch(() => {});
  }
  function initEngine() {
    const saved = store.get(KEYS.engine);
    if (saved === 'key' && apiKey() && !SNAP) engine = 'key';
    else if (cfg.endpoint && !SNAP && saved !== 'analyst') engine = 'endpoint';
    else engine = 'analyst';
    liveConfig().then(() => probe());
  }
  // the apps read the current setting from the website, so turning Claude on needs no app update
  function liveConfig() {
    if (cfg.endpoint || SNAP || !window.PROBABLE_NATIVE) return Promise.resolve();
    return fetch(LIVE_CFG, { cache: 'no-cache', signal: withTimeout(6000) }).then(r => r.ok ? r.json() : null).then(j => {
      if (j && /^https:\/\//.test(j.endpoint || '')) { cfg.endpoint = j.endpoint; if (engine === 'analyst' && store.get(KEYS.engine) !== 'analyst') engine = 'endpoint'; paintEng(); }
    }).catch(() => {});
  }
  function probe(force) {
    if (!cfg.endpoint || SNAP || (!force && Date.now() - EP.at < 4 * 60e3)) return Promise.resolve(EP.up);
    EP.at = Date.now();
    try { if (!document.querySelector('link[data-ai-pre]')) { const l = document.createElement('link'); l.rel = 'preconnect'; l.href = new URL(base()).origin; l.crossOrigin = 'anonymous'; l.dataset.aiPre = '1'; document.head.appendChild(l); } } catch (e) { /* bad URL */ }
    return fetch(base() + '/health', { cache: 'no-store', signal: withTimeout(6000) }).then(r => r.ok ? r.json() : { ok: false }).then(j => { EP.up = !!(j && j.ok); EP.model = (j && j.model) || ''; return EP.up; }).catch(() => { EP.up = false; return false; });
  }
  const followHTML = list => list && list.length ? `<div class="sugg">${list.map(q => `<button type="button" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>` : '';
  /* someone in distress gets a person's number at once, whichever engine is on */
  const CRISIS = /\b(kill(ing)? myself|end(ing)? (it all|my (own )?life)|suicidal|want(ed)? to die|don'?t want to (live|be alive|be here)|wish i (was|were) dead|better off dead|hurt(ing)? myself|harm(ing)? myself|cut(ting)? myself|take my (own )?life)\b/i;
  const CARE = `<p><b>I am glad you wrote that, and I am sorry it hurts this much.</b> I am only a guide to data. You deserve a person right now.</p><p>If you might act on this, call your local emergency number. In the US you can <a href="tel:988">call</a> or <a href="sms:988">text 988</a> at any hour. In other countries, <a href="https://findahelpline.com" target="_blank" rel="noopener">findahelpline.com</a> lists who to call.</p><p>If someone you trust is near, please tell them, and stay with them while you call.</p>`;
  function send(q) {
    if (!built) build();
    if (!opened) { opened = true; document.getElementById('chat').hidden = false; document.getElementById('askFab').hidden = true; }
    bubble('user', esc(q));
    if (CRISIS.test(q)) { bubble('bot', CARE); return scrollEnd(); }
    if (engine === 'analyst') return analyst(q);
    if (engine === 'endpoint' && EP.up === false) { probe(); return analyst(q, 'Claude is unavailable right now'); }
    return llm(q);
  }
  async function analyst(q, note) {
    let res;
    try { res = A.answer(q, ST); if (res && typeof res.then === 'function') { const w = bubble('bot', '<span class="think"><i></i><i></i><i></i></span>'); scrollEnd(); try { res = await res; } finally { w.remove(); } } } catch (e) { console.error(e); res = { html: `<p class="err">Sorry, that question tripped up the built-in analyst (${esc(e.message)}).</p>`, follow: A.suggestions(ST).slice(0, 3) }; }
    const d = bubble('bot', `<div class="meta"><span>${A.face ? 'From the page\'s data' : 'Built-in analyst'}${note ? '. ' + esc(note) : ''}</span>${A.face && 'speechSynthesis' in window ? '<button type="button" class="say" data-chat="say" aria-label="Read this answer aloud"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.500L12 18.5v-13L7.500 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.600 7.600 0 0 1 0 11"/></svg></button>' : ''}</div>${res.html}${followHTML(res.follow)}`);
    mountCharts(d); if (A.face) toAnswer(d); else scrollEnd();
  }
  function toolList(attach) { // the adapter's tools plus a chart tool that draws into the current answer
    const tools = A.tools(ST).slice();
    if (A.chart) tools.push(A.chartTool || { name: 'show_chart', description: 'Draw a chart in the chat for the user. kind: "price" (a market over a range), "compare" (several markets rebased to 100), or a model chart name from list_charts. Returns a short confirmation.', inputSchema: { type: 'object', properties: { kind: { type: 'string' }, ids: { type: 'array', items: { type: 'string' } }, range: { type: 'string', enum: ['1M', '3M', '6M', 'YTD', '1Y', '3Y', '5Y', '10Y', 'MAX'] } }, required: ['kind'] } });
    const ct = tools[tools.length - 1]; if (A.chart && !ct.execute) ct.execute = input => { const h = A.chart(input || {}); if (!h) throw new Error('Unknown chart. Use a kind or name from list_charts.'); attach(h); return 'Chart shown to the user.'; };
    return tools;
  }
  async function llm(q) {
    const d = bubble('bot', `<div class="meta">${esc(ENG[engine])}</div><div class="att"></div><div class="body"><span class="think"><i></i><i></i><i></i> Thinking…</span></div><div class="stat src"></div>`);
    const body = d.querySelector('.body'), att = d.querySelector('.att'), stat = d.querySelector('.stat');
    const attach = h => { const w = document.createElement('div'); w.innerHTML = h; att.appendChild(w); mountCharts(w); scrollEnd(); };
    const tools = toolList(attach), looked = [];
    const wrap = tools.map(t => Object.assign({}, t, { execute: async (inp, cx) => { looked.push(t.name.replace(/_/g, ' ')); stat.textContent = 'Looked up: ' + Array.from(new Set(looked)).join(', '); return t.execute(inp || {}, cx); } }));
    /* the guide writes the way the page does: plainly, unless the reader has chosen the original wording */
    const system = A.system(ST) + (window.LANG && LANG.on ? `\nThe visitor reads ${LANG.english()}. Write every answer in ${LANG.english()}, whatever language the page data is in.` : '') + (window.PLAIN && PLAIN.mode !== 'off' ? '\nWrite for someone with no background in this subject: the answer first, short sentences, everyday words. Keep the numbers, and say in a few words what a technical term means the first time you use it. Never talk down to the reader. If the user asks what the page or a chart shows, or seems lost, call plain_words first.' : '');
    turns.push({ role: 'user', content: q });
    while (turns.length > 12) turns.shift();
    if (turns[0].role !== 'user') turns.shift();
    setBusy(true); ctl = new AbortController();
    let text = '';
    let raf = 0;
    const show = t => { text = t; if (raf) return; raf = requestAnimationFrame(() => { raf = 0; body.innerHTML = md(text); scrollEnd(); }); };
    try {
      if (engine === 'claude') {
        if (!sample) throw { code: 'not_available' };
        const input = [{ role: 'user', content: system }].concat(turns);
        const opts = { signal: ctl.signal, onText: ({ text: t }) => show(t), cache: false };
        if (sampleTools) opts.tools = wrap;
        const r = await sample(input, opts); show(r.text);
      } else {
        const send = engine === 'key' ? payload => fetch('https://api.anthropic.com/v1/messages', { method: 'POST', signal: ctl.signal, headers: { 'content-type': 'application/json', 'x-api-key': apiKey(), 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' }, body: JSON.stringify(payload) })
          : payload => fetch(cfg.endpoint, { method: 'POST', signal: ctl.signal, headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) });
        const model = engine === 'key' ? (store.get(KEYS.model) || MODELS[0][0]) : (cfg.model || undefined);
        show(await messagesLoop(send, model, system, turns, wrap, show, true));
        if (!text) throw { code: 'empty' };
      }
      turns.push({ role: 'assistant', content: text || '(no answer)' });
      d.insertAdjacentHTML('beforeend', followHTML(A.suggestions(ST).slice(0, 3)));
    } catch (e) {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      turns.pop();
      const code = e && e.code, msg = e && (e.message || e.code) || String(e);
      if (code === 'cancelled' || (e && e.name === 'AbortError')) { body.innerHTML = text ? md(text) + '<p class="muted">(stopped)</p>' : '<p class="muted">Stopped.</p>'; }
      else {
        d.remove();
        const why = code === 'not_granted' ? 'Claude was not allowed for this page' : code === 'rate_limited' ? 'Claude is busy or your usage limit was reached' : code === 'sampling_disabled' ? 'Claude is not available for this account' : /401|invalid x-api-key|authentication/i.test(msg) ? 'the API key was rejected' : 'Claude could not be reached (' + String(msg).slice(0, 80) + ')';
        if (code === 'not_granted' || code === 'sampling_disabled') { engine = 'analyst'; paintEng(); }
        if (engine === 'endpoint') { EP.up = null; probe(true); analyst(q, code === 'rate_limited' || (e && e.status === 429) ? 'Claude is busy, try again in a minute' : 'Claude was busy, so the built-in analyst answered'); }
        else analyst(q, 'used because ' + why);
      }
    } finally { setBusy(false); ctl = null; }
  }
  const TRANSIENT = new Set([500, 502, 503, 504, 529]);
  async function sendRetry(send, payload) {
    try { const r = await send(payload); if (!TRANSIENT.has(r.status)) return r; } catch (e) { if (e && e.name === 'AbortError') throw e; }
    await new Promise(res => setTimeout(res, 900));
    return send(payload);
  }
  // reads an Anthropic Messages stream (server-sent events) into a message: text, tool calls and thinking blocks,
  // calling onText with the answer so far
  async function readStream(r, onText) {
    const rd = r.body.getReader(), dec = new TextDecoder(), blocks = [];
    let buf = '', stop = null, err = null;
    const textNow = () => blocks.filter(b => b && b.type === 'text').map(b => b.text).join('\n').trim();
    const take = ev => {
      if (ev.type === 'content_block_start') {
        const b = Object.assign({}, ev.content_block);
        if (b.type === 'text') b.text = b.text || '';
        if (b.type === 'tool_use' || b.type === 'server_tool_use') b._j = '';
        if (b.type === 'thinking') { b.thinking = b.thinking || ''; b.signature = b.signature || ''; }
        blocks[ev.index] = b;
      } else if (ev.type === 'content_block_delta') {
        const b = blocks[ev.index], d = ev.delta || {}; if (!b) return;
        if (d.type === 'text_delta') { b.text += d.text || ''; onText(textNow()); }
        else if (d.type === 'input_json_delta') b._j += d.partial_json || '';
        else if (d.type === 'thinking_delta') b.thinking += d.thinking || '';
        else if (d.type === 'signature_delta') b.signature = (b.signature || '') + (d.signature || '');
        else if (d.type === 'citations_delta') (b.citations = b.citations || []).push(d.citation);
      } else if (ev.type === 'content_block_stop') {
        const b = blocks[ev.index]; if (b && '_j' in b) { try { b.input = b._j ? JSON.parse(b._j) : {}; } catch (e) { b.input = {}; } delete b._j; }
      } else if (ev.type === 'message_delta') { if (ev.delta && ev.delta.stop_reason) stop = ev.delta.stop_reason; }
      else if (ev.type === 'error') err = ev.error || { message: 'The answer stopped' };
    };
    for (;;) {
      const { value, done } = await rd.read();
      if (value) buf += dec.decode(value, { stream: true });
      let m;
      while ((m = /\r?\n\r?\n/.exec(buf))) {
        const raw = buf.slice(0, m.index); buf = buf.slice(m.index + m[0].length);
        const data = raw.split(/\r?\n/).filter(l => l.startsWith('data:')).map(l => l.slice(5).replace(/^ /, '')).join('\n');
        if (data && data !== '[DONE]') { try { take(JSON.parse(data)); } catch (e) { /* skip a malformed event */ } }
      }
      if (done) break;
    }
    if (err) { const e = new Error(err.message || 'The answer stopped'); e.code = err.type; throw e; }
    return { content: blocks.filter(Boolean), stop_reason: stop };
  }
  async function messagesLoop(send, model, system, hist, tools, show, stream) {
    const msgs = hist.map(t => ({ role: t.role, content: t.content })); let text = '';
    const toolDefs = tools.map(t => ({ name: t.name, description: t.description, input_schema: t.inputSchema || { type: 'object', properties: {} } }));
    for (let round = 0; round < 6; round++) {
      const payload = { max_tokens: 1400, system, messages: msgs, tools: toolDefs }; if (model) payload.model = model; if (stream) payload.stream = true;
      const r = await sendRetry(send, payload);
      let j = null;
      if (r.ok && /event-stream/i.test(r.headers.get('content-type') || '')) {
        const pre = text;
        j = await readStream(r, t => show(pre + (pre && t ? '\n\n' : '') + t));
      } else {
        try { j = await r.json(); } catch (e) { /* not json */ }
        if (!r.ok || !j || !j.content) { const err = new Error((j && j.error && j.error.message) || ('HTTP ' + r.status)); err.status = r.status; err.code = j && j.error && j.error.type; throw err; }
      }
      msgs.push({ role: 'assistant', content: j.content });
      const tx = j.content.filter(c => c.type === 'text').map(c => c.text).join('\n').trim();
      if (tx) { text += (text ? '\n\n' : '') + tx; show(text); }
      if (j.stop_reason !== 'tool_use') break;
      const results = [];
      for (const u of j.content.filter(c => c.type === 'tool_use')) {
        const t = tools.find(x => x.name === u.name);
        if (!t) { results.push({ type: 'tool_result', tool_use_id: u.id, content: 'Error: unknown tool', is_error: true }); continue; }
        try { const out = await t.execute(u.input || {}); results.push({ type: 'tool_result', tool_use_id: u.id, content: typeof out === 'string' ? out : JSON.stringify(out).slice(0, 30000) }); }
        catch (e) { results.push({ type: 'tool_result', tool_use_id: u.id, content: 'Error: ' + (e.message || e), is_error: true }); }
      }
      msgs.push({ role: 'user', content: results });
    }
    return text;
  }

  /* ---------------- shared language helpers for module analysts ---------------- */
  const NLU = {
    norm: s => ' ' + String(s || '').toLowerCase().replace(/(\d),(?=\d{3}(?!\d))/g, '$1').replace(/[’']/g, "'").replace(/[^a-z0-9%$&+./\- ']/g, ' ').replace(/\s+/g, ' ').trim() + ' ',
    has: (q, words) => words.some(w => w instanceof RegExp ? w.test(q) : q.includes(w)),
    score: (q, words) => words.reduce((s, w) => s + ((w instanceof RegExp ? w.test(q) : q.includes(w)) ? 1 : 0), 0),
    money(q) { // $50k, 50,000, $1.2m, 1 million
      const out = []; const re = /\$?\s?(\d[\d,]*(?:\.\d+)?)\s?(k|thousand|m|mm|million|b|billion)?\b/g; let m;
      while ((m = re.exec(q))) { const raw = m[1].replace(/,/g, ''); let v = parseFloat(raw); const u = m[2]; if (u === 'k' || u === 'thousand') v *= 1e3; else if (u === 'm' || u === 'mm' || u === 'million') v *= 1e6; else if (u === 'b' || u === 'billion') v *= 1e9; const hasDollar = q[m.index] === '$' || /\$\s?$/.test(q.slice(Math.max(0, m.index - 2), m.index + 1)); out.push({ v, i: m.index, len: m[0].length, dollar: hasDollar || !!u, txt: m[0] }); }
      return out;
    },
    pct(q) { const out = []; const re = /([+-]?\d+(?:\.\d+)?)\s?(%|percent|pct|bp|bps|basis points|points|pts|pp)/g; let m; while ((m = re.exec(q))) out.push({ v: parseFloat(m[1]) * (/bp|basis/.test(m[2]) ? 0.01 : 1), unit: m[2], i: m.index }); return out; },
    years(q) { const m = q.match(/(\d{1,2})\s?(?:more\s)?(?:years?|yrs?)\b/); return m ? +m[1] : null; },
    age(q) { const m = q.match(/\b(?:i'?m|i am|age|aged)\s(\d{2})\b/) || q.match(/\b(\d{2})\s?(?:years? old|yo)\b/); return m ? +m[1] : null; },
    retireAge(q) { const m = q.match(/retire (?:at|by)\s?(?:age\s)?(\d{2})/); return m ? +m[1] : null; }
  };

  function init(adapter, state) { A = adapter; if (window.LEARN && A.face) A = Object.assign({}, adapter, { answer: async (q, s) => (window.PLAIN && PLAIN.answer(q)) || (await LEARN.answer(q).catch(() => null)) || adapter.answer(q, s), tools: s => (adapter.tools ? adapter.tools(s) : []).concat(LEARN.tools(), window.PLAIN ? PLAIN.tools() : []) }); ST = state; if (A.snapshot != null) SNAP = !!A.snapshot; initEngine(); build(); checkSample(); }
  function context(state) { ST = state; }
  return { init, open, close, isOpen, context, send, md, NLU, adapter: () => A, state: () => ST };
})();
