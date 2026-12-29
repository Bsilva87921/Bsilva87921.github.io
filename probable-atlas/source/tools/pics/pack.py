#!/usr/bin/env python3
"""Pack the rendered pictures for the web: AVIF and WebP at two widths each, a tiny blurred copy for instant paint, and the
guide's portrait. Usage: pack.py <renders dir> [fallback dir]  ->  ../../../pics/ and ../../src/kit-pics.js
ONLY="learn hub" packs just those and keeps the rest."""
import base64, io, json, os, sys
from PIL import Image, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '..', '..', '..', 'pics'); JS = os.path.join(H, '..', '..', 'src', 'kit-pics.js')
NAMES = 'econ fin comm wx ag hunger wealth tech conflict pol health pulse home hub learn mercator'.split(); ONLY = os.environ.get('ONLY', '').split()
dirs = sys.argv[1:]; os.makedirs(OUT, exist_ok=True); blur, tot, missing = {}, 0, []
if ONLY: t = open(JS).read(); blur = json.loads(t[t.index('= ') + 2:].strip().rstrip(';')); NAMES = ONLY
def find(k, s):
    for d in dirs:
        p = os.path.join(d, f'{k}-{s}.png')
        if os.path.exists(p): return p, d
    return None, None
def save(im, name, qa, qw):
    global tot
    im.save(os.path.join(OUT, name + '.avif'), quality=qa, speed=4); im.save(os.path.join(OUT, name + '.webp'), quality=qw, method=6)
    tot += os.path.getsize(os.path.join(OUT, name + '.avif')) + os.path.getsize(os.path.join(OUT, name + '.webp'))
for k in NAMES:
    for s, sizes in (('wide', ((1600, 1000, 'w', 58, 80), (800, 500, 'w8', 54, 76))), ('tall', ((960, 1440, 't', 56, 78), (480, 720, 't5', 52, 74)))):
        p, d = find(k, s)
        if not p: missing.append(f'{k}-{s}'); continue
        if d != dirs[0]: missing.append(f'{k}-{s} (preview)')
        im = Image.open(p).convert('RGB')
        for w, h, suf, qa, qw in sizes: save(im.resize((w, h), Image.LANCZOS) if im.size != (w, h) else im, f'{k}-{suf}', qa, qw)
        if s == 'wide':
            g = im.resize((1200, 750), Image.LANCZOS).crop((0, 60, 1200, 690)); g.save(os.path.join(OUT, f'{k}-og.jpg'), quality=80, optimize=False, progressive=True)   # link previews: LinkedIn wants a JPEG
            t = im.resize((32, 20), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.1)); b = io.BytesIO(); t.save(b, 'WEBP', quality=52); blur[k] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
        if k == 'mercator' and s == 'tall':   # the guide's face: a square crop around the globe
            W, Hh = im.size; c = json.load(open(os.path.join(H, 'face.json'))) if os.path.exists(os.path.join(H, 'face.json')) else {'x': .5, 'y': .4, 'r': .3}; r = c['r'] * W
            f = im.crop((int(c['x'] * W - r), int(c['y'] * Hh - r), int(c['x'] * W + r), int(c['y'] * Hh + r))).resize((192, 192), Image.LANCZOS); f.save(os.path.join(OUT, 'mercator-face.webp'), quality=82, method=6)
open(JS, 'w').write('/* Tiny blurred copies of the module pictures, painted before the real ones arrive. Made by tools/pics/pack.py. */\nconst ATLAS_BLUR = ' + json.dumps(blur, separators=(',', ':')) + ';\n')
print('packed', len(blur), 'pictures,', round(tot / 1e6, 1), 'MB; not final:', missing or 'none')
