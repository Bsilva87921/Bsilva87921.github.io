"""Serves the site from this folder with the data from data.sh, and opens pages in headless Chromium (pip install playwright)."""
import asyncio, functools, http.server, os, socketserver, threading, urllib.parse
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); REPO = os.path.abspath(os.path.join(HERE, '../../../..')); WORK = os.environ.get('ATLAS_CHECK', '/tmp/atlas-check')
SHOTS = WORK + '/shots/'; os.makedirs(SHOTS, exist_ok=True); PORT = int(os.environ.get('PORT', '8780'))
MAP = [('/probable-atlas/data/', WORK + '/data/'), ('/live-sports-lab/data/', WORK + '/sports/'), ('/probable-atlas/lang/', WORK + '/lang/atlas/'), ('/live-sports-lab/lang/', WORK + '/lang/sports/')]
P = {'home': 'app/', 'econ': '', 'fin': 'finance/', 'comm': 'commodities/', 'wx': 'weather/', 'ag': 'agriculture/', 'hunger': 'hunger/', 'wealth': 'wealth/', 'tech': 'tech/', 'conflict': 'conflict/', 'pol': 'politics/', 'health': 'health/', 'pulse': 'pulse/', 'learn': 'learn/', 'hub': 'hub/'}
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
# stand-ins for YouTube's player (it plays a twelve-second "video" and talks to the page like the real one) and for its thumbnails
YT = '''<!doctype html><body style="margin:0;background:#1a2230;color:#dfe6ef;font:600 18px sans-serif;display:grid;place-items:center;height:100vh"><div>player <span id=t></span></div><script>
let on=location.search.includes('autoplay=1'),t=0,D=12,st=-1;const say=(e,i)=>parent.postMessage(JSON.stringify({event:e,info:i}),'*');
addEventListener('message',m=>{let j;try{j=JSON.parse(m.data)}catch(e){return}if(j.event==='listening'){say('onReady');say('initialDelivery',{duration:D})}if(j.func==='pauseVideo'){on=false;say('onStateChange',2)}if(j.func==='playVideo'){on=true;say('onStateChange',1)}if(j.func==='seekTo')t=j.args[0]});
setInterval(()=>{if(on){t+=.25;if(st!==1){st=1;say('onStateChange',1)}if(t>=D){on=false;st=0;say('onStateChange',0)}}document.getElementById('t').textContent=t.toFixed(1);say('infoDelivery',{currentTime:t,duration:D})},250)</script>'''
def thumb(u):
    import io, hashlib
    from PIL import Image, ImageDraw
    q = int(hashlib.md5(u.encode()).hexdigest()[:6], 16); tall = 'oardefault' in u; im = Image.new('RGB', (360, 640) if tall else (320, 180), (40 + q % 90, 60 + q // 90 % 80, 80 + q // 9000 % 80)); ImageDraw.Draw(im).ellipse((60, 40, 260, 160), fill=(200, 190, 170)); b = io.BytesIO(); im.save(b, 'JPEG'); return b.getvalue()
ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
async def page(p, path, w=1360, h=900, theme='dark', dsf=1, mobile=False, init=None, reduced=False, block=True, args=None):
    b = await p.chromium.launch(args=args if args is not None else ARGS)
    ctx = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dsf, color_scheme=theme, is_mobile=mobile, has_touch=mobile, reduced_motion='reduce' if reduced else 'no-preference', service_workers='block')
    if block:
        async def route(r):
            u = r.request.url
            if 'youtube-nocookie.com/embed/' in u: await r.fulfill(status=200, content_type='text/html', body=YT); return
            if '//i.ytimg.com/' in u: await r.fulfill(status=200, content_type='image/jpeg', body=thumb(u)); return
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
