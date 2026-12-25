"""Turn the renders into the files the app ships: pics/<id>-d.webp and -n.webp (day and night), -ds and -ns (small),
-z (depth), and src/pics.js with a tiny blurred copy of each, which shows at once and doubles as frosted glass.
Usage: pack.py <render_dir> <app_dir> [fallback_dir]"""
import base64, io, os, sys
from PIL import Image, ImageFilter, ImageChops, ImageEnhance
R, APP, FB = sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else None
OUT = os.path.join(APP, "pics"); SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "src"); os.makedirs(OUT, exist_ok=True)
find = lambda n: next((os.path.join(d, n) for d in (R, FB) if d and os.path.exists(os.path.join(d, n))), None)
names = sorted({f[:-8] for d in (R, FB) if d and os.path.isdir(d) for f in os.listdir(d) if f.endswith("_day.png")} - {"icon"})
def finish(im):   # a breath of bloom on the highlights, a touch of clarity
    b = im.filter(ImageFilter.GaussianBlur(im.width / 60)); hi = b.point(lambda v: max(0, int((v - 176) * 1.15))); im = ImageChops.screen(im, hi.point(lambda v: int(v * .34)))
    return im.filter(ImageFilter.UnsharpMask(1.2, 46, 2))
def enc(im, q): b = io.BytesIO(); im.save(b, "WEBP", quality=q, method=6); return b.getvalue()
js, tot, low = [], 0, []
for n in names:
    hero = n.startswith("hero"); blur = []
    for md, k in (("day", "d"), ("night", "n")):
        p = find(f"{n}_{md}.png")
        if not p: p = find(f"{n}_day.png")
        if not p.startswith(R): low.append(f"{n}-{k}")
        im = finish(Image.open(p).convert("RGB")); W = {"hero_w": 1600, "hero_p": 1000}.get(n, 800)
        big = im if im.width == W else im.resize((W, round(im.height * W / im.width)), Image.LANCZOS)
        d = enc(big, 80 if hero else 82); open(f"{OUT}/{n}-{k}.webp", "wb").write(d); tot += len(d)
        if not hero: s = enc(im.resize((420, round(im.height * 420 / im.width)), Image.LANCZOS), 80); open(f"{OUT}/{n}-{k}s.webp", "wb").write(s); tot += len(s)
        t = im.resize((160, round(160 * im.height / im.width)), Image.LANCZOS).filter(ImageFilter.GaussianBlur(9)).resize((20, round(20 * im.height / im.width)), Image.LANCZOS)
        blur.append("data:image/webp;base64," + base64.b64encode(enc(ImageEnhance.Color(t).enhance(1.12), 46)).decode())
    z = Image.open(find(f"{n}_z.png")).convert("L"); z = z.resize((320, round(z.height * 320 / z.width)), Image.LANCZOS).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.GaussianBlur(1.1)); d = enc(z.convert("RGB"), 84); open(f"{OUT}/{n}-z.webp", "wb").write(d); tot += len(d)
    js.append(f"{n}:{blur!r}")
open(os.path.join(SRC, "pics.js"), "w").write("/* Tiny blurred copies of every picture, day and night, made by tools/pics/pack.py */\nconst PICS = {" + ",\n".join(js) + "};\n")
print(f"{len(names)} pictures, {tot/1048576:.1f} MB" + (f"; still previews: {' '.join(low)}" if low else ""))
