#!/usr/bin/env python3
"""Reads every sentence the site can show, for the translation job. It opens each page with the language kit in its collecting mode
(window.LANG_COLLECT), goes through every section, side panel, menu, the tour, the guide's answers and the films, and writes the
sentences with where they were seen, and next to it (narr-<out.json>) the lines the narrator reads. The words that live in files (the
glossary) are added from the files.

  crawl.py <address of the site root> <atlas|sports> <out.json> [page ...]"""
import asyncio, json, os, re, sys
from playwright.async_api import async_playwright
BASE, APP, OUT = sys.argv[1].rstrip('/'), sys.argv[2], sys.argv[3]; ONLY = sys.argv[4:]
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')
ATLAS = dict(econ='', fin='finance/', comm='commodities/', wx='weather/', ag='agriculture/', hunger='hunger/', wealth='wealth/', tech='tech/', conflict='conflict/', pol='politics/', health='health/', pulse='pulse/', hub='hub/', learn='learn/', home='app/')
INIT = "window.LANG_COLLECT=true;try{sessionStorage.setItem('atlas-open','1');localStorage.setItem('atlas-lang-asked','1');localStorage.setItem('atlas-theme','light');localStorage.setItem('atlas-gl','off')}catch(e){}"
OPEN = '''(n)=>{const S={};let k=0;for(const e of document.querySelectorAll('#main [data-country],#main [data-series],#main [data-asset],#main [data-act],#main [data-goto],#main [data-open]')){if(!e.getClientRects().length)continue;const a=[...e.attributes].filter(x=>/^data-/.test(x.name)).map(x=>x.name).join();S[a]=(S[a]||0)+1;if(S[a]>2)continue;if(k++===n){e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));return a}}return null}'''
FILMS = '''async()=>{const out=[];try{await REELS.need()}catch(e){}const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const see=(F,L)=>{const E=FILM.env(cv,F,null);let T=0;for(const s of F.scenes){for(const q of L){try{FILM.paint(E,F,T+s.d*q)}catch(e){}}T+=s.d}};
const all=F=>{LANG.t(F.title);if(F.sub)LANG.t(F.sub);for(const s of F.scenes)for(const q of [].concat(s.say||[]))LANG.t(q)};
try{await METRIC.load();const d=await fetch((window.ATLAS_ROOT||'../')+'data/hub-reels.json').then(r=>r.json());let n=0;for(const r of d.f){const F=METRIC.film(r);if(!F)continue;n++;all(F);see(F,[0.3,0.62,0.98])}for(const q of METRIC.lines())LANG.t(q);out.push(n)}catch(e){out.push(String(e))}
try{await LEARN.load();await LEARN.live();for(const n of CONCEPTS.list){const F=CONCEPTS.film(n);if(!F)continue;all(F);see(F,[0.3,0.62,0.98])}out.push(CONCEPTS.list.length);for(const t of LEARN.G.t)VOICE.note('term',[t.d,t.w||'']);for(const m of SUITE.MODS)FILM.brief(m.k,[{t:'x',s:'x'}]);FILM.brief('home',[{t:'x',s:'x'}])}catch(e){out.push(String(e))}return out}'''

# the Sports Lab's own switches: every league in every view and every switch in each, a few games, and the data hub for one league of each kind
Z = "const z=ms=>new Promise(r=>setTimeout(r,ms)),vis=e=>e.getClientRects().length>0,T0=Date.now(),late=m=>Date.now()-T0>m*6e4;"   # late: the minutes it may take
DEEP = dict(lab='async()=>{' + Z + '''const go=async t=>{SUITE.opts.onTab(t);await z(900)};for(const t of ['standings','stats','lab','method']){await go(t);const L=t==='method'?['all']:[...document.querySelectorAll('#rail .chip[data-lg]')].map(b=>b.dataset.lg);for(const l of L){if(late(27))break;LANG.at('lab, '+t+', '+l);const b=document.querySelector('#rail .chip[data-lg="'+l+'"]');if(b)b.click();await z(t==='stats'?3000:900);const seen=new Set();for(let i=0;i<34;i++){const c=[...document.querySelectorAll('#view-'+t+' :is(.seg button,[role=tab],.ptool button)')].filter(vis).find(e=>{const g=e.closest('.seg,[role=tablist],.ptool'),k=[...document.querySelectorAll('.seg,[role=tablist],.ptool')].indexOf(g)+e.textContent;if(seen.has(k))return false;seen.add(k);return true});if(!c)break;c.click();await z(t==='stats'?1000:260)}document.querySelectorAll('#view-'+t+' details').forEach(d=>{d.open=true});await z(200)}}
await go('board');for(let i=0;i<8;i++){const g=[...document.querySelectorAll('#view-board .card')][i*3];if(!g)break;LANG.at('lab, one game');g.click();await z(1800);document.querySelectorAll('#spDrawer details').forEach(d=>{d.open=true});for(const q of [...document.querySelectorAll('#spDrawer [role=tab],#spDrawer .seg button')].slice(0,14)){q.click();await z(420)}const x=document.querySelector('#spDrawer [data-close]');if(x)x.click();await z(300)}return 1}''',
  hub='async()=>{' + Z + '''if(typeof SHUB==='undefined')return 0;for(const l of ['nfl','epl','mlb','nba','nhl','pga','atp','wta','ufc','ucl','ncaaf','mls','wnba']){if(late(27))break;ATL.setv('lg',l);await z(1300);for(const b of [...document.querySelectorAll('#tabs button:not([hidden])')].map(b=>b.dataset.tab)){LANG.at('hub, '+b);ATL.go(b);await z(550);for(const a of document.querySelectorAll('#main [data-act^="all:"],#main [data-act^="wall:"],#main [data-act^="call:"],#main [data-act^="nall:"]'))a.click();await z(500);document.querySelectorAll('#main details').forEach(d=>{d.open=true});for(const g of [...document.querySelectorAll('#main .seg button')].slice(0,9)){g.click();await z(260)}}}return 1}''')
FEEDS = ('https://site.web.api.espn.com/', 'https://site.api.espn.com/', 'https://sports.core.api.espn.com/') if APP == 'sports' and os.environ.get('GITHUB_ACTIONS') else ()   # the same public feeds the page itself reads; only on GitHub's machines

KNOWN = set()   # names of teams and people the pages know


async def visit(b, k, path, R, N, phone=False):
    cx = await b.new_context(**(dict(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True) if phone else dict(viewport={'width': 1360, 'height': 1000}, reduced_motion='reduce')), service_workers='block'); await cx.add_init_script(INIT)
    await cx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(BASE) or r.request.url.startswith(('data:', 'blob:') + FEEDS) else r.abort()); pg = await cx.new_page(); err = []; pg.on('pageerror', lambda e: err.append(str(e)[:160]))
    await pg.goto(BASE + path, wait_until='load'); await pg.wait_for_timeout(3500)
    async def at(w): await pg.evaluate('w=>LANG.at(w)', w)
    async def js(s, a=None, ms=350):
        try: r = await pg.evaluate(s, a) if a is not None else await pg.evaluate(s)
        except Exception as e: err.append(str(e)[:160]); r = None
        await pg.wait_for_timeout(ms); return r
    async def home():   # some tabs are links to another page of the site, which has its own visit
        if pg.url.split('#')[0].split('?')[0].rstrip('/') == (BASE + path).rstrip('/'): return False
        await pg.goto(BASE + path, wait_until='load'); await pg.wait_for_timeout(3000); return True
    tabs = await js("(SUITE.tabs||[]).map(t=>t[0])") or ['']
    for t in tabs:
        await at(f'{k}, {t}' if t else k)
        if t: await js('t=>SUITE.opts.onTab(t)', t, 1300)
        if await home(): continue
        await js("document.querySelectorAll('[data-plst=\"more\"]').forEach(b=>b.click());document.querySelectorAll('details').forEach(d=>{d.open=true});")
        for w in range(3): await js("scrollTo(0,document.body.scrollHeight*%s)" % ((w + 1) / 3), None, 160)
        for n in range(0 if phone else 12):
            u = pg.url; a = await js(OPEN, n, 420)
            if a is None: break
            await js("if(window.K&&K.drawer&&K.drawer.isOpen){document.querySelectorAll('#drawer details').forEach(d=>{d.open=true});setTimeout(()=>K.drawer.close(),120)}SUITE.closeSheet&&SUITE.closeSheet()", None, 240)
            if pg.url.split('#')[0] != u.split('#')[0]: await pg.goto(BASE + path, wait_until='load'); await pg.wait_for_timeout(2500); await js('t=>SUITE.opts.onTab&&SUITE.opts.onTab(t)', t, 900)
            elif await js("NAV.tab", None, 10) != t and t: await js('t=>SUITE.opts.onTab(t)', t, 500)
    await home()
    if APP == 'sports' and k in DEEP and not phone: await js(DEEP[k], None, 400)
    await at(f'{k}, menu'); await js("SUITE.language&&SUITE.language()", None, 400)
    for v in ('page', 'sections', 'subjects', 'settings'): await js("v=>NAV.menu(v)", v, 350)
    await js("SUITE.closeSheet()"); await at(f'{k}, tour'); await js("TOUR.start()", None, 500)
    for _ in range(11): await js("(()=>{const b=document.querySelector('.tr [data-tr=\"n\"]');if(b)b.click()})()", None, 260)
    await at(f'{k}, search'); await js("window.SRCH&&SRCH.open('')", None, 500); await js("window.SRCH&&SRCH.close()")
    await at(f'{k}, guide'); await js("window.CH&&CH.open('')", None, 700); Q = await js("[...document.querySelectorAll('.sugg button,.chat .chip,[data-q]')].map(b=>b.dataset.q||b.textContent).slice(0,8)") or []
    for q in [] if phone else Q + ['Explain this page', 'What is inflation?']: await js("q=>CH.send&&CH.send(q)", q, 1100)
    if k == 'home' and not phone: await at('films'); print('  films', await js(FILMS, None, 500))
    for key, (w, c) in await pg.evaluate('LANG.seen()'): R.setdefault(key, [w, c, set()])[2].add(k)
    KNOWN.update(await pg.evaluate('LANG.known()'))
    for kind, line in await pg.evaluate('window.VOICE?VOICE.lines():[]'): N.setdefault(line, kind)
    print(k, len(tabs), 'sections', len(R), 'sentences so far', err[:3], flush=True); await cx.close()


async def main():
    R, N = {}, {}
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); P = {k: '/probable-atlas/' + v for k, v in ATLAS.items()} if APP == 'atlas' else {'lab': '/live-sports-lab/', 'learn': '/live-sports-lab/learn/', 'hub': '/live-sports-lab/hub/'}
        for k in ONLY or P:
            for _ in range(2):
                try:
                    await asyncio.wait_for(visit(b, k, P[k], R, N), 2700 if APP == 'sports' else 480)
                    if not os.environ.get('DESK'): await asyncio.wait_for(visit(b, k, P[k], R, N, True), 200)
                    break
                except Exception as e: print(k, 'again:', repr(e)[:200], flush=True)
        await b.close()
    # a family name on its own (the label of a dot in a chart) needs no translation, unless it is also a word of the site
    last = {n.split(' ', 1)[1] for n in KNOWN if ' ' in n} | {n.split(' ')[-1] for n in KNOWN if ' ' in n}; words = {w for k in R for w in re.findall(r"[a-z][a-z'’-]+", re.sub(r'\{[a-z]\d+\}|<[^>]*>', ' ', k))}
    gone = [k for k in R if k in last and k.lower() not in words]; [R.pop(k) for k in gone]; print(len(KNOWN), 'names known,', len(gone), 'family names left out')
    out = {k: [w, c, sorted(s)] for k, (w, c, s) in R.items()}; json.dump(out, open(OUT, 'w'), ensure_ascii=False, indent=0); json.dump([[k, s] for s, k in N.items() if len(s) > 3], open(os.path.join(os.path.dirname(OUT), 'narr-' + os.path.basename(OUT)), 'w'), ensure_ascii=False, indent=0); print(len(N), 'lines for the narrator,', len(out), 'sentences,', sum(map(len, out)), 'letters')
asyncio.run(main())
