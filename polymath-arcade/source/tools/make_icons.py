#!/usr/bin/env python3
"""App icons and the link-preview card, from the renders made by tools/pics.
   python3 make_icons.py <folder with icon_day.png, icon_night.png and hero_w_day.png> [app folder]"""
import base64, io, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter
R = Path(sys.argv[1]); APP = Path(sys.argv[2]) if len(sys.argv) > 2 else Path(__file__).resolve().parents[2]; SRC = Path(__file__).resolve().parents[1] / "src"
def icon():
    """navy studio, ivory solid, and the brass face from the daylight take (same camera, warmer metal)"""
    n, d = Image.open(R / "icon_night.png").convert("RGB"), Image.open(R / "icon_day.png").convert("RGB"); h, s, v = n.convert("HSV").split()
    m = ImageChops.multiply(ImageChops.multiply(h.point(lambda x: 255 if 28 <= x <= 58 else 0), s.point(lambda x: 255 if x > 78 else 0)), v.point(lambda x: 255 if x > 50 else 0)); box = Image.new("L", n.size, 0)
    ImageDraw.Draw(box).polygon([(258, 572), (556, 392), (572, 746)], fill=255); m = ImageChops.multiply(m, box).filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.MinFilter(7)).filter(ImageFilter.GaussianBlur(1.6))
    face = ImageEnhance.Contrast(ImageEnhance.Color(ImageEnhance.Brightness(d).enhance(.93)).enhance(1.42)).enhance(1.12); return ImageEnhance.Contrast(Image.composite(face, n, m)).enhance(1.04)
def crop(im, k): w = im.width / k; cx, cy = 534, 490; x, y = min(max(0, cx - w / 2), im.width - w), min(max(0, cy - w / 2), im.height - w); return im.crop((round(x), round(y), round(x + w), round(y + w)))
def rounded(im, r=.225):
    S = im.width; a = Image.new("L", (S * 2, S * 2), 0); ImageDraw.Draw(a).rounded_rectangle([0, 0, S * 2 - 1, S * 2 - 1], r * S * 2, fill=255); im = im.convert("RGBA"); im.putalpha(a.resize((S, S), Image.LANCZOS)); return im
def main():
    out = APP / "icons"; out.mkdir(parents=True, exist_ok=True); im = icon(); big = crop(im, 1.34); size = lambda i, n: i.resize((n, n), Image.LANCZOS)
    for n in (192, 512): rounded(size(big, n)).save(out / f"icon-{n}.png"); size(crop(im, 1.06), n).save(out / f"maskable-{n}.png")
    size(big, 180).save(out / "apple-touch-icon.png"); rounded(size(crop(im, 1.62), 32), .2).save(out / "favicon-32.png")
    for old in ("shortcut-daily.png", "shortcut-profile.png", "shortcut-tour.png"): (out / old).unlink(missing_ok=True)
    from playwright.sync_api import sync_playwright
    uri = lambda i, q=90: "data:image/jpeg;base64," + base64.b64encode((lambda b: (i.convert("RGB").save(b, "JPEG", quality=q), b.getvalue())[1])(io.BytesIO())).decode(); hero = Image.open(R / "hero_w_day.png").convert("RGB"); png = io.BytesIO(); rounded(size(big, 128)).save(png, "PNG")
    html = f"""<!DOCTYPE html><style>{(SRC / 'fonts.css').read_text()}*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;overflow:hidden;font-family:"PA Text",sans-serif;color:#1a2230;background:#bbafa0 url({uri(hero)}) 100% 46%/1330px auto no-repeat}}
.p{{position:absolute;left:46px;top:50%;transform:translateY(-50%);width:432px;padding:38px 38px 36px;border-radius:40px;background:rgba(252,251,248,.76);border:1.5px solid rgba(255,255,255,.85);backdrop-filter:saturate(150%) blur(26px);box-shadow:0 30px 70px -26px rgba(26,34,48,.55)}}img{{width:66px;height:66px;display:block}}h1{{margin-top:22px;font-size:56px;line-height:1.02;font-weight:650;letter-spacing:-.036em}}p{{margin-top:18px;font-size:25px;line-height:1.36;color:#434c5c}}small{{display:block;margin-top:24px;font-size:19px;font-weight:600;color:#8a6526}}</style>
<div class="p"><img src="data:image/png;base64,{base64.b64encode(png.getvalue()).decode()}"><h1>Polymath<br>Arcade</h1><p>42 brain games and 2,100 levels in ten subjects.</p><small>A Probable app by Bruno Silva</small></div>"""
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1200, "height": 630}); pg.set_content(html); pg.wait_for_timeout(500); shot = pg.screenshot(); b.close()
    Image.open(io.BytesIO(shot)).convert("RGB").save(APP / "og-image.jpg", quality=88)
    for f in sorted(out.iterdir()) + [APP / "og-image.jpg"]: print(f.name, Image.open(f).size, f"{f.stat().st_size / 1024:.0f} KB")
if __name__ == "__main__": main()
