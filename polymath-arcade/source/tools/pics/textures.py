"""Printed surfaces for the still lifes, drawn with Pillow: a stopwatch dial, a price tag, a world map, dictionary pages,
a chalkboard, awning stripes. All of the wording and artwork is original to this project."""
import json, math, os, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from rig import font_path

HERE = os.path.dirname(os.path.abspath(__file__))
def F(name, size): return ImageFont.truetype(font_path(name), size)
def ctext(d, xy, s, f, fill, anchor="mm"): d.text(xy, s, font=f, fill=fill, anchor=anchor)

def dial(path, n=1024):
    k = 2; N = n * k; im = Image.new("RGB", (N, N), "#f4efe3"); d = ImageDraw.Draw(im); c = N / 2
    d.ellipse((c - .49 * N, c - .49 * N, c + .49 * N, c + .49 * N), fill="#f7f3e9", outline="#1d2b45", width=int(.006 * N))
    for i in range(300):
        a = math.radians(i * 1.2 - 90); big = i % 25 == 0; mid = i % 5 == 0
        r1, r2 = .465, .465 - (.05 if big else .03 if mid else .016)
        d.line((c + r1 * N * math.cos(a), c + r1 * N * math.sin(a), c + r2 * N * math.cos(a), c + r2 * N * math.sin(a)), fill="#1d2b45", width=int((.009 if big else .005 if mid else .0022) * N))
    f = F("InterDisplay-Bold", int(.082 * N))
    for i in range(12):
        a = math.radians(i * 30 - 90); ctext(d, (c + .355 * N * math.cos(a), c + .355 * N * math.sin(a)), str(60 if i == 0 else i * 5), f, "#1d2b45")
    # a small minutes dial
    sx, sy, sr = c, c + .17 * N, .105 * N
    d.ellipse((sx - sr, sy - sr, sx + sr, sy + sr), outline="#7a3341", width=int(.004 * N), fill="#efe8d8")
    for i in range(30):
        a = math.radians(i * 12 - 90); L = .02 if i % 5 == 0 else .01
        d.line((sx + (sr - .006 * N) * math.cos(a), sy + (sr - .006 * N) * math.sin(a), sx + (sr - .006 * N - L * N) * math.cos(a), sy + (sr - .006 * N - L * N) * math.sin(a)), fill="#7a3341", width=int(.003 * N))
    ctext(d, (c, c - .17 * N), "POLYMATH", F("InterDisplay-Bold", int(.034 * N)), "#1d2b45")
    ctext(d, (c, c - .125 * N), "1/5 SEC", F("Inter-Medium", int(.022 * N)), "#7a3341")
    im.resize((n, n), Image.LANCZOS).save(path); return path

def tag(path, big="−25%", small="THIS WEEK", w=600, h=900):
    im = Image.new("RGB", (w, h), "#f5ecd6"); d = ImageDraw.Draw(im)
    d.rounded_rectangle((26, 26, w - 26, h - 26), 34, outline="#7a3341", width=7)
    ctext(d, (w / 2, h * .36), small, F("InterDisplay-Bold", 46), "#7a3341")
    ctext(d, (w / 2, h * .53), big, F("InterDisplay-Black", 172), "#7a3341")
    d.line((110, h * .665, w - 110, h * .665), fill="#7a3341", width=5)
    ctext(d, (w / 2, h * .76), "$4.99", F("InterDisplay-Medium", 74), "#6a5a4a"); bb = d.textbbox((w / 2, h * .76), "$4.99", font=F("InterDisplay-Medium", 74), anchor="mm")
    d.line((bb[0] - 14, h * .765, bb[2] + 14, h * .745), fill="#7a3341", width=8)
    ctext(d, (w / 2, h * .87), "$3.74", F("InterDisplay-Black", 104), "#2a2018"); im.save(path); return path

def chalk(path, lines, w=640, h=760):
    im = Image.new("RGB", (w, h), "#23292b"); d = ImageDraw.Draw(im); rnd = random.Random(4)
    for _ in range(60):
        x, y = rnd.randrange(w), rnd.randrange(h); d.line((x, y, x + rnd.randrange(-90, 90), y + rnd.randrange(-20, 20)), fill="#2b3234", width=rnd.randrange(8, 26))
    im = im.filter(ImageFilter.GaussianBlur(7)); d = ImageDraw.Draw(im)
    for s, y, f, sz, col in lines: ctext(d, (w / 2, y * h), s, F(f, sz), col)
    im.save(path); return path

def stripes(path, a="#7a3341", b="#f3ead8", n=9, w=1152, h=64):
    im = Image.new("RGB", (w, h), b); d = ImageDraw.Draw(im)
    for i in range(0, n, 2): d.rectangle((i * w / n, 0, (i + 1) * w / n, h), fill=a)
    im.save(path); return path

def worldmap(path, mask_path, ocean="#13243f", land="#d9a441", line="#2e4568", W=4096):
    """land in gold leaf on a lacquered sea, from the public-domain Natural Earth 1:110m coastline"""
    H = W // 2; src = json.load(open(os.path.join(HERE, "coast.json"))); S = 1
    X = lambda lon: (lon + 180) / 360 * W; Y = lambda lat: (90 - lat) / 180 * H
    m = Image.new("L", (W, H), 0); d = ImageDraw.Draw(m)
    L = [[(ln[i] / 10, ln[i + 1] / 10) for i in range(0, len(ln), 2)] for ln in src["lines"]]
    rings, rest = [l for l in L if l[0] == l[-1]], [l for l in L if l[0] != l[-1]]
    while rest:   # join the open pieces end to end (the Americas meet at Panama), then close them along the 180 degree edge
        c = rest.pop(0); hit = True
        while hit and c[0] != c[-1]:
            hit = False
            for l in rest:
                for a in (l, l[::-1]):
                    if a[0] == c[-1]: c = c + a[1:]; hit = True
                    elif a[-1] == c[0]: c = a + c[1:]; hit = True
                    if hit: break
                if hit: rest.remove(l); break
        rings.append(c)
    for p in rings:
        if len(p) < 3: continue
        q = [(X(a), Y(b)) for a, b in p]
        if abs(p[0][0] - p[-1][0]) > 300 and max(b for _, b in p) < -50: q += [(q[-1][0], H), (q[0][0], H)]   # Antarctica
        d.polygon(q, fill=255)
    lakes = [[(46.7, 44.6), (47.5, 45.6), (51, 46.9), (53, 46.6), (53, 45.3), (51.3, 44.5), (50.3, 44.3), (52.7, 42.6), (53, 41.5), (53.8, 39), (53.9, 37), (51, 36.8), (49, 37.6), (49.2, 39.2), (50.2, 40.4), (48.5, 41.8), (47.5, 43)]]
    for L in lakes: d.polygon([(X(a), Y(b)) for a, b in L], fill=0)
    m = m.filter(ImageFilter.GaussianBlur(1.2)).point(lambda v: 255 if v > 128 else 0).filter(ImageFilter.GaussianBlur(0.8))
    base = Image.new("RGB", (W, H), ocean); g = ImageDraw.Draw(base)
    for lon in range(-180, 181, 15): g.line((X(lon), 0, X(lon), H), fill=line, width=4 if lon % 90 else 7)
    for lat in range(-75, 90, 15): g.line((0, Y(lat), W, Y(lat)), fill=line, width=4 if lat else 8)
    shore = m.filter(ImageFilter.MaxFilter(9)); base.paste(Image.new("RGB", (W, H), "#0c182b"), (0, 0), shore)
    base.paste(Image.new("RGB", (W, H), land), (0, 0), m); base.save(path); m.save(mask_path); return path, mask_path

ENTRIES = [
    ("polymath", "n.", "a person who knows a great deal about many different subjects; someone who enjoys connecting them."),
    ("pattern", "n.", "something that repeats in a way you can predict, such as a rhythm or a row of numbers."),
    ("ponder", "v.", "to think about something slowly and with care before deciding."),
    ("prism", "n.", "a clear solid with flat faces that bends light and spreads it into colours."),
    ("profit", "n.", "what is left of the money coming in after every cost has been paid."),
    ("puzzle", "n.", "a problem made for the pleasure of working it out."),
    ("quest", "n.", "a long search for something that matters to you."),
    ("quotient", "n.", "the answer you get when one number is divided by another."),
    ("ratio", "n.", "how two amounts compare, such as three parts to one."),
    ("reason", "v.", "to work from what you know to something you did not know before."),
    ("resilient", "adj.", "able to recover and carry on after difficulty."),
    ("riddle", "n.", "a question worded so that its answer hides in plain sight."),
    ("scarcity", "n.", "having less of something than people would like."),
    ("sequence", "n.", "a set of things in a particular order, one after another."),
    ("skill", "n.", "the ability to do something well, earned with practice."),
]
def page(path, right=False, w=1100, h=1500, first=0):
    im = Image.new("RGB", (w, h), "#f3ead6"); d = ImageDraw.Draw(im); rnd = random.Random(3 + right)
    ink = "#2c231b"; fb, fr, fi = F("Lora-Variable", 34), F("CrimsonText-Regular", 31), F("CrimsonText-Italic", 31)
    d.line((70, 118, w - 70, 118), fill=ink, width=3)
    ctext(d, (w - 80 if right else 80, 84), "quest" if right else "polymath", F("CrimsonText-Bold", 44), ink, "rm" if right else "lm")
    ctext(d, (80 if right else w - 80, 84), "413" if right else "412", F("CrimsonText-Regular", 38), ink, "lm" if right else "rm")
    colw = (w - 70 * 2 - 50) // 2; k = first
    for col in range(2):
        x0 = 70 + col * (colw + 50); y = 150
        while y < h - 240:
            hw, pos, df = ENTRIES[k % len(ENTRIES)]; k += 1
            f = F("CrimsonText-Bold", 38); d.text((x0, y), hw, font=f, fill="#7a2531"); x = x0 + d.textlength(hw + " ", font=f)
            d.text((x, y + 5), pos, font=fi, fill=ink); y += 44; words, line = df.split(), ""
            for wd in words + [None]:
                t = (line + " " + (wd or "")).strip()
                if wd is None or d.textlength(t, font=fr) > colw - 16:
                    d.text((x0 + 16, y), line, font=fr, fill=ink); y += 35; line = wd or ""
                else: line = t
            y += 16
        if col == 0: d.line((x0 + colw + 25, 150, x0 + colw + 25, h - 110), fill="#b9a98c", width=2)
    im.save(path); return path
