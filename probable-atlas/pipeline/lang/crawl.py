#!/usr/bin/env python3
"""Reads every sentence the site can show, for the translation job. It opens each page with the language kit in its collecting mode
(window.LANG_COLLECT), goes through every section, side panel, menu, the tour, the guide's answers and the films, and writes the
sentences with where they were seen, and next to it (narr-<out.json>) the lines the narrator reads. The words that live in files (the
glossary) are added from the files.

  crawl.py <address of the site root> <atlas|sports> <out.json> [page ...]"""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
BASE, APP, OUT = sys.argv[1].rstrip('/'), sys.argv[2], sys.argv[3]; ONLY = sys.argv[4:]
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..')
ATLAS = dict(econ='', fin='finance/', comm='commodities/', wx='weather/', ag='agriculture/', hunger='hunger/', wealth='wealth/', tech='tech/', conflict='conflict/', pol='politics/', health='health/', pulse='pulse/', hub='hub/', learn='learn/', home='app/')
INIT = "window.LANG_COLLECT=true;try{sessionStorage.setItem('atlas-open','1');localStorage.setItem('atlas-lang-asked','1');localStorage.setItem('atlas-theme','light');localStorage.setItem('atlas-gl','off')}catch(e){}"
OPEN = '''(n)=>{const S={};let k=0;for(const e of document.querySelectorAll('#main [data-country],#main [data-series],#main [data-asset],#main [data-act],#main [data-goto],#main [data-open]')){if(!e.getClientRects().length)continue;const a=[...e.attributes].filter(x=>/^data-/.test(x.name)).map(x=>x.name).join();S[a]=(S[a]||0)+1;if(S[a]>2)continue;if(k++===n){e.dispatchEvent(new MouseEvent('click',{bubbles:true,cancelable:true}));return a}}return null}'''
FILMS = '''async()=>{const out=[];try{await REELS.need()}catch(e){}const cv=document.createElement('canvas');cv.width=1080;cv.height=1920;const see=(F,L)=>{const E=FILM.env(cv,F,null);let T=0;for(const s of F.scenes){for(const q of L){try{FILM.paint(E,F,T+s.d*q)}catch(e){}}T+=s.d}};
try{const d=await fetch((window.ATLAS_ROOT||'../')+'data/hub-reels.json').then(r=>r.json());for(const r of d.f){const F=FILM.data(r);LANG.t(F.title);for(const s of F.scenes)LANG.t(s.say);see(F,[0.98])}out.push(d.f.length)}catch(e){out.push(String(e))}
try{await LEARN.load();await LEARN.live();for(const n of CONCEPTS.list){const F=CONCEPTS.film(n);if(!F)continue;LANG.t(F.title);LANG.t(F.sub);for(const s of F.scenes)LANG.t(s.say);see(F,[0.3,0.62,0.98])}out.push(CONCEPTS.list.length);for(const t of LEARN.G.t)VOICE.note('term',[t.d,t.w||'']);for(const m of SUITE.MODS)FILM.brief(m.k,[{t:'x',s:'x'}]);FILM.brief('home',[{t:'x',s:'x'}])}catch(e){out.push(String(e))}return out}'''


async def visit(b, k, path, R, N, phone=False):
    cx = await b.new_context(**(dict(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True) if phone else dict(viewport={'width': 1360, 'height': 1000}, reduced_motion='reduce')), service_workers='block'); await cx.add_init_script(INIT)
    await cx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(BASE) or r.request.url.startswith(('data:', 'blob:')) else r.abort()); pg = await cx.new_page(); err = []; pg.on('pageerror', lambda e: err.append(str(e)[:160]))
    await pg.goto(BASE + path, wait_until='load'); await pg.wait_for_timeout(3500)
    async def at(w): await pg.evaluate('w=>LANG.at(w)', w)
    async def js(s, a=None, ms=350):
        try: r = await pg.evaluate(s, a) if a is not None else await pg.evaluate(s)
        except Exception as e: err.append(str(e)[:160]); r = None
        await pg.wait_for_timeout(ms); return r
    tabs = await js("(SUITE.tabs||[]).map(t=>t[0])") or ['']
    for t in tabs:
        await at(f'{k}, {t}' if t else k)
        if t: await js('t=>SUITE.opts.onTab(t)', t, 1300)
        await js("document.querySelectorAll('[data-plst=\"more\"]').forEach(b=>b.click());document.querySelectorAll('details').forEach(d=>{d.open=true});")
        for w in range(3): await js("scrollTo(0,document.body.scrollHeight*%s)" % ((w + 1) / 3), None, 160)
        for n in range(0 if phone else 12):
            u = pg.url; a = await js(OPEN, n, 420)
            if a is None: break
            await js("if(window.K&&K.drawer&&K.drawer.isOpen){document.querySelectorAll('#drawer details').forEach(d=>{d.open=true});setTimeout(()=>K.drawer.close(),120)}SUITE.closeSheet&&SUITE.closeSheet()", None, 240)
            if pg.url.split('#')[0] != u.split('#')[0]: await pg.goto(BASE + path, wait_until='load'); await pg.wait_for_timeout(2500); await js('t=>SUITE.opts.onTab&&SUITE.opts.onTab(t)', t, 900)
            elif await js("NAV.tab", None, 10) != t and t: await js('t=>SUITE.opts.onTab(t)', t, 500)
    await at(f'{k}, menu'); await js("SUITE.language&&SUITE.language()", None, 400)
    for v in ('page', 'sections', 'subjects', 'settings'): await js("v=>NAV.menu(v)", v, 350)
    await js("SUITE.closeSheet()"); await at(f'{k}, tour'); await js("TOUR.start()", None, 500)
    for _ in range(11): await js("(()=>{const b=document.querySelector('.tr [data-tr=\"n\"]');if(b)b.click()})()", None, 260)
    await at(f'{k}, search'); await js("window.SRCH&&SRCH.open('')", None, 500); await js("window.SRCH&&SRCH.close()")
    await at(f'{k}, guide'); await js("window.CH&&CH.open('')", None, 700); Q = await js("[...document.querySelectorAll('.sugg button,.chat .chip,[data-q]')].map(b=>b.dataset.q||b.textContent).slice(0,8)") or []
    for q in [] if phone else Q + ['Explain this page', 'What is inflation?']: await js("q=>CH.send&&CH.send(q)", q, 1100)
    if k == 'home' and not phone: await at('films'); print('  films', await js(FILMS, None, 500))
    for key, (w, c) in await pg.evaluate('LANG.seen()'): R.setdefault(key, [w, c, set()])[2].add(k)
    for kind, line in await pg.evaluate('window.VOICE?VOICE.lines():[]'): N.setdefault(line, kind)
    print(k, len(tabs), 'sections', len(R), 'sentences so far', err[:3], flush=True); await cx.close()


async def main():
    R, N = {}, {}
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']); P = {k: '/probable-atlas/' + v for k, v in ATLAS.items()} if APP == 'atlas' else {'sports': '/live-sports-lab/'}
        for k in ONLY or P:
            for _ in range(2):
                try:
                    await asyncio.wait_for(visit(b, k, P[k], R, N), 480)
                    if not os.environ.get('DESK'): await asyncio.wait_for(visit(b, k, P[k], R, N, True), 200)
                    break
                except Exception as e: print(k, 'again:', repr(e)[:200], flush=True)
        await b.close()
    out = {k: [w, c, sorted(s)] for k, (w, c, s) in R.items()}; json.dump(out, open(OUT, 'w'), ensure_ascii=False, indent=0); json.dump([[k, s] for s, k in N.items() if len(s) > 3], open(os.path.join(os.path.dirname(OUT), 'narr-' + os.path.basename(OUT)), 'w'), ensure_ascii=False, indent=0); print(len(N), 'lines for the narrator,', len(out), 'sentences,', sum(map(len, out)), 'letters')
asyncio.run(main())
