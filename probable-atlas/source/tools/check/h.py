"""Serves the site from this folder with the data from data.sh, and opens pages in headless Chromium (pip install playwright)."""
import asyncio, functools, http.server, os, socketserver, threading, urllib.parse
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(HERE, '../../../..')); WORK = os.environ.get('ATLAS_CHECK', '/tmp/atlas-check')
SHOTS = WORK + '/shots/'; os.makedirs(SHOTS, exist_ok=True); PORT = int(os.environ.get('PORT', '8780'))
MAP = [('/probable-atlas/data/', WORK + '/data/'), ('/live-sports-lab/data/', WORK + '/sports/')]
P = {'home': 'app/', 'econ': '', 'fin': 'finance/', 'comm': 'commodities/', 'wx': 'weather/', 'ag': 'agriculture/', 'hunger': 'hunger/', 'wealth': 'wealth/', 'tech': 'tech/', 'conflict': 'conflict/', 'pol': 'politics/', 'health': 'health/', 'pulse': 'pulse/', 'hub': 'hub/'}
class H(http.server.SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    def log_message(self, *a): pass
    def translate_path(self, path):
        p = urllib.parse.unquote(path.split('?')[0].split('#')[0])
        for a, b in MAP:
            if p == a: return b
            if a.endswith('/') and p.startswith(a): return b + p[len(a):]
        return super().translate_path(path)
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store'); super().end_headers()
class S(socketserver.ThreadingTCPServer):
    allow_reuse_address = True; daemon_threads = True
def serve(port=PORT):
    s = S(('127.0.0.1', port), functools.partial(H, directory=REPO)); threading.Thread(target=s.serve_forever, daemon=True).start(); return s
URL = f'http://127.0.0.1:{PORT}'
ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
async def page(p, path, w=1360, h=900, theme='dark', dsf=1, mobile=False, init=None, reduced=False, block=True, args=None):
    b = await p.chromium.launch(args=args if args is not None else ARGS)
    ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dsf, color_scheme=theme, is_mobile=mobile, has_touch=mobile, reduced_motion='reduce' if reduced else 'no-preference', service_workers='block')
    if block:
        async def route(r):
            u = r.request.url
            if u.startswith(URL) or u.startswith('data:') or u.startswith('blob:'): await r.continue_()
            else: await r.abort()
        await ctx.route('**/*', route)
    if init: await ctx.add_init_script(init)
    pg = await ctx.new_page(); pg._errs = []; pg._bad = []
    pg.on('pageerror', lambda e: pg._errs.append('PAGEERROR ' + str(e)[:400]))
    pg.on('console', lambda m: pg._errs.append(m.type + ': ' + m.text[:260]) if m.type == 'error' and 'net::' not in m.text and 'ERR_FAILED' not in m.text else None)
    pg.on('response', lambda r: pg._bad.append(f'{r.status} {r.url[-90:]}') if r.status >= 400 else None)
    await pg.goto(URL + path, wait_until='load')
    return b, pg
