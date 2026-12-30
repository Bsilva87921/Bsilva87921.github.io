#!/usr/bin/env python3
"""Tone the rendered pictures like the Atlas's and pack them for the web: AVIF and WebP at two widths each, a link preview, and tiny blurred
copies for instant paint. Usage: pack.py <renders dir>  ->  ../../../pics/ and ../../src/sp-pics.js
ONLY="lab hub" packs just those and keeps the rest."""
import base64, io, json, os, sys


def main():
    H = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(H, '..', '..', '..', 'pics'); JS = os.path.join(H, '..', '..', 'src', 'sp-pics.js'); src = sys.argv[1]
    sys.path.insert(0, os.path.join(H, '..', '..', '..', '..', 'probable-atlas', 'source', 'tools', 'pics')); sys.dont_write_bytecode = True
    from PIL import Image, ImageFilter
    from grade import grade
    names = 'lab learn hub football basketball baseball hockey soccer tennis golf ufc scout'.split(); only = os.environ.get('ONLY', '').split(); blur, total, missing = {}, 0, []
    if os.path.exists(JS): t = open(JS).read(); blur = json.loads(t[t.index('= ') + 2:].strip().rstrip(';'))
    os.makedirs(OUT, exist_ok=True)
    for k in only or names:
        for s, sizes in (('wide', ((1600, 1000, 'w', 58, 80), (800, 500, 'w8', 54, 76))), ('tall', ((960, 1440, 't', 56, 78), (480, 720, 't5', 52, 74)))):
            p = os.path.join(src, f'{k}-{s}.png')
            if not os.path.exists(p): missing.append(f'{k}-{s}'); continue
            im = grade(Image.open(p).convert('RGB'), other=0.40, gold=0.7); im = im if isinstance(im, Image.Image) else Image.fromarray(im)
            for w, h, suf, qa, qw in sizes:
                g = im.resize((w, h), Image.LANCZOS) if im.size != (w, h) else im
                for ext, o in (('avif', dict(quality=qa, speed=4)), ('webp', dict(quality=qw, method=6))): f = os.path.join(OUT, f'{k}-{suf}.{ext}'); g.save(f, **o); total += os.path.getsize(f)
            if s == 'wide':
                g = im.resize((1200, 750), Image.LANCZOS).crop((0, 60, 1200, 690)); g.save(os.path.join(OUT, f'{k}-og.jpg'), quality=80, progressive=True)   # link previews want a JPEG
                t = im.resize((32, 20), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.1)); b = io.BytesIO(); t.save(b, 'WEBP', quality=52); blur[k] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
    open(JS, 'w').write('/* Tiny blurred copies of the pictures, painted before the real ones arrive. Made by tools/pics/pack.py. */\nconst SPORTS_BLUR = ' + json.dumps(blur, separators=(',', ':')) + ';\n')
    print('packed', len(blur), 'pictures,', round(total / 1e6, 1), 'MB; missing:', missing or 'none')


if __name__ == '__main__': main()
