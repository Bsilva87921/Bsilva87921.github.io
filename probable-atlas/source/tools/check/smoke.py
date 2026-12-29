"""Every section of every page in one size and theme: script errors, sideways scroll, NaN, empty sections, cards with no plain explanation.
smoke.py <d|m><l|d> [keys]. SHIFT=10 in the environment runs the pages ten days from now, to see a new year coming."""
import asyncio, os, sys
import h
from playwright.async_api import async_playwright
from h import P
LATER = "(()=>{const O=Date,s=%d*864e5;window.Date=class extends O{constructor(...a){if(a.length)super(...a);else super(O.now()+s)}static now(){return O.now()+s}}})()" % int(os.environ['SHIFT']) if os.environ.get('SHIFT') else ''
async def main(mode, keys):
    h.serve(); mob = 'm' == mode[0]; th = 'light' if mode[1] == 'l' else 'dark'
    async with async_playwright() as p:
        for k in keys:
            b, pg = await h.page(p, '/probable-atlas/' + P[k], 390 if mob else 1360, 844 if mob else 900, th, 1, mob, init=f"try{{sessionStorage.setItem('atlas-open','1');localStorage.setItem('atlas-theme','{th}')}}catch(e){{}}" + LATER)
            await pg.wait_for_timeout(3200); out = []; nopl = []
            tabs = await pg.evaluate("[...document.querySelectorAll('#tabs [data-tab]')].map(b=>b.dataset.tab)") or ['']
            for t in tabs:
                if t: await pg.evaluate(f"document.querySelector('#tabs [data-tab={t}]').click()"); await pg.wait_for_timeout(900)
                d = await pg.evaluate("(()=>{const t=document.getElementById('main').innerText;return [document.documentElement.scrollWidth-innerWidth,(t.match(/.{0,24}(NaN|undefined|\\[object|Infinity|Something went wrong|\\{\\??n).{0,24}/g)||[]).slice(0,2),t.length,[...document.querySelectorAll('#main .card h3:not([data-pl=\"1\"])')].filter(h=>h.getClientRects().length&&!h.closest('.reco,.kx-news,[data-nogl],.lw,.rg,.st0')).map(h=>h.textContent.trim().slice(0,34))]})()"); nopl += [f'{t}: {x}' for x in d[3]]
                if d[0] > 1 or d[1] or d[2] < 200: out.append((t, d))
            f = await pg.evaluate("[document.getElementById('agFind')&&agFind.innerText, document.querySelectorAll('.ag-rd:not(.sk)').length, window.REEL?REEL.items.length:0]")
            print(f"{k:9s} {len(tabs)} tabs, readings {f[1]}, cards {f[2]} | {str(f[0])[:80]} | issues {out} | not explained {len(nopl)} {nopl[:5]} | errors {[e[:120] for e in pg._errs if 'aborted' not in e][:3]} | bad {sorted(set(x[:90] for x in pg._bad if 'favicon' not in x and 'open-meteo' not in x and 'weather.gov' not in x))[:3]}", flush=True); await b.close()
a = sys.argv; asyncio.run(main(a[1], a[2].split(',') if len(a) > 2 else list(P)))
