"""The claude.ai copy (build_suite.py --hosted) under a strict content policy, with a stand-in for Claude. hosted.py <folder> <name>"""
import asyncio, functools, http.server, os, sys, threading
SHOTS = os.environ.get('ATLAS_CHECK', '/tmp/atlas-check') + '/shots/'; os.makedirs(SHOTS, exist_ok=True)
from playwright.async_api import async_playwright
from PIL import Image
CSP = "default-src 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval' blob: https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self' blob: data:; worker-src 'self' blob:; media-src 'self' data: blob:"
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self): self.send_header('Content-Security-Policy', CSP); super().end_headers()
    def log_message(self, *a): pass
async def main(d, out):
    s = http.server.ThreadingHTTPServer(('127.0.0.1', 8131), functools.partial(H, directory=d)); threading.Thread(target=s.serve_forever, daemon=True).start(); U = 'http://127.0.0.1:8131/'; I = []
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'])
        for mob in (False, True):
            c = await b.new_context(viewport={'width': 390 if mob else 1280, 'height': 844 if mob else 800}, is_mobile=mob, has_touch=mob, color_scheme='dark' if mob else 'light'); pg = await c.new_page(); errs, bad = [], []
            pg.on('pageerror', lambda e: errs.append(str(e)[:160])); pg.on('console', lambda m: bad.append(m.text[:170]) if m.type == 'error' else None); pg.on('requestfailed', lambda r: bad.append('FAILED ' + r.url[:110]))
            await pg.add_init_script("try{sessionStorage.setItem('atlas-open','1')}catch(e){};window.claude={use:async n=>n==='sample'?Object.assign(async(i,o)=>{const t='Stand-in answer from Claude. Tools: '+((o&&o.tools)||[]).length;o&&o.onText&&o.onText({text:t,delta:t});return{text:t}},{limits:async()=>({}),json:async()=>({})}):null}")
            await pg.goto(U); await pg.wait_for_timeout(4500); n = 'm' if mob else 'd'
            print(n, 'opens', await pg.evaluate("[SUITE.cur, document.title, agFind.innerText, fresh.innerText, document.documentElement.scrollWidth-innerWidth]")); await pg.screenshot(path=f'{SHOTS}{out}-{n}0.jpg', type='jpeg', quality=80); I.append(f'{out}-{n}0')
            await pg.evaluate("SUITE.switcher()"); await pg.wait_for_timeout(900); await pg.screenshot(path=f'{SHOTS}{out}-{n}1.jpg', type='jpeg', quality=80); I.append(f'{out}-{n}1')
            await pg.evaluate("document.querySelector('.ag-sheet a[href^=\"#pol\"], a[href^=\"#pol\"]').click()"); await pg.wait_for_timeout(4500); print('  link to politics ->', await pg.evaluate("[SUITE.cur, agFind.innerText.slice(0,60), location.hash, !!document.querySelector('.drawer:not([hidden])')]"))
            await pg.evaluate("SUITE.go('home')"); await pg.wait_for_timeout(5000); print('  home ->', await pg.evaluate("[SUITE.cur, agFind.innerText.slice(0,60), document.querySelectorAll('.ho-t').length, document.querySelectorAll('#hmNews a, #hmNews button').length]")); await pg.screenshot(path=f'{SHOTS}{out}-{n}2.jpg', type='jpeg', quality=80); I.append(f'{out}-{n}2')
            await pg.evaluate("SUITE.go('health',{ask:'How bad is the flu season?'})"); await pg.wait_for_timeout(6500); print('  asked health ->', await pg.evaluate("[SUITE.cur, document.querySelector('.chat').innerText.replace(/\\n+/g,' / ').slice(0,260)]")); await pg.screenshot(path=f'{SHOTS}{out}-{n}3.jpg', type='jpeg', quality=80); I.append(f'{out}-{n}3')
            await pg.evaluate("SUITE.go('fin',{tab:'whatif'})"); await pg.wait_for_timeout(5500); print('  finance lab ->', await pg.evaluate("[SUITE.cur, location.hash, document.querySelector('#tabs [aria-selected=true]').innerText]"))
            print('  errors', sorted(set(errs))[:5]); print('  blocked', sorted(set(bad))[:8]); await c.close()
        await b.close()
    J = [Image.open(f'{SHOTS}{x}.jpg') for x in I]; S = Image.new('RGB', (sum(int(j.size[0] * .62) + 8 for j in J), 524), 'white'); x = 0
    for j in J: k = 524 / j.size[1]; j = j.resize((int(j.size[0] * k), 524), Image.LANCZOS); S.paste(j, (x, 0)); x += int(j.size[0]) + 8
    S.crop((0, 0, min(x, S.size[0]), 524)).save(f'{SHOTS}{out}.jpg', quality=82)
asyncio.run(main(sys.argv[1], sys.argv[2]))
