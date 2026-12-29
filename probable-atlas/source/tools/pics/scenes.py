"""The Atlas picture set: one studio still life per module, plus the cover and Mercator's armillary sphere. Each is shot twice
in the same set, wide (words sit on the left) and tall (words sit on a glass pane at the bottom).
Usage: python scenes.py <out_dir> <scale 1.0 = 1600x1000 / 960x1440> <samples> <wide|tall|both> [names...]"""
import json, math, os, random, sys, time
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from rig import *
import rig
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops
FONT_DIRS += ["/usr/share/fonts"]
SCENES, SHAPE = {}, ["wide"]
TEX = None
EARTH = os.environ.get("EARTH_TEX", "/home/claude/work/tex")
def scene(fn): SCENES[fn.__name__[3:]] = fn; return fn
def tex(name, fn, *a, **k):
    p = os.path.join(TEX, name)
    if not os.path.exists(p): fn(p, *a, **k)
    return p
def shot(s, d=8.6, z=2.5, t=(0, 0, 0.82), lens=70, f=3.4, focus=None, x=0.0, sx=-0.15, sy=0.0, tk=1.22, tsx=0.0, tsy=-0.13, tz=None):
    """wide: the subject stands right of centre. tall: it stands in the upper part, with room for words below"""
    tall = SHAPE[0] == "tall"; k = tk if tall else 1.0
    return camera(s, (x * k, -d * k, (tz if tall and tz is not None else z * (1 + (k - 1) * 0.6))), t, lens, f, focus or (t[0], t[1] - 0.4, t[2]), (tsx, tsy) if tall else (sx, sy))
def wash(color, loc, target, e=500, size=1.2, spot=80):
    """a coloured light on the backdrop, for a two-colour gradient"""
    l = light("SPOT", loc, e, lin(color), target, size, spot, 1.0); l.visible_glossy = False; return l

# ------------------------------------------------------------------ prints
def world_png(path, ocean, land, line, mask=None, W=4096, shore="#0a1420", grid=15, lw=4):
    H = W // 2; src = json.load(open(os.path.join(HERE, "coast.json")))
    X = lambda lon: (lon + 180) / 360 * W; Y = lambda lat: (90 - lat) / 180 * H
    m = Image.new("L", (W, H), 0); d = ImageDraw.Draw(m)
    L = [[(ln[i] / 10, ln[i + 1] / 10) for i in range(0, len(ln), 2)] for ln in src["lines"]]
    rings, rest = [l for l in L if l[0] == l[-1]], [l for l in L if l[0] != l[-1]]
    while rest:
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
        if abs(p[0][0] - p[-1][0]) > 300 and max(b for _, b in p) < -50: q += [(q[-1][0], H), (q[0][0], H)]
        d.polygon(q, fill=255)
    d.polygon([(X(a), Y(b)) for a, b in [(46.7, 44.6), (47.5, 45.6), (51, 46.9), (53, 46.6), (53, 45.3), (51.3, 44.5), (50.3, 44.3), (52.7, 42.6), (53, 41.5), (53.8, 39), (53.9, 37), (51, 36.8), (49, 37.6), (49.2, 39.2), (50.2, 40.4), (48.5, 41.8), (47.5, 43)]], fill=0)
    m = m.filter(ImageFilter.GaussianBlur(1.2)).point(lambda v: 255 if v > 128 else 0).filter(ImageFilter.GaussianBlur(0.8))
    base = Image.new("RGB", (W, H), ocean); g = ImageDraw.Draw(base)
    for lon in range(-180, 181, grid): g.line((X(lon), 0, X(lon), H), fill=line, width=lw)
    for lat in range(-75, 90, grid): g.line((0, Y(lat), W, Y(lat)), fill=line, width=lw)
    if shore: base.paste(Image.new("RGB", (W, H), shore), (0, 0), m.filter(ImageFilter.MaxFilter(9)))
    base.paste(Image.new("RGB", (W, H), land), (0, 0), m); base.save(path)
    if mask: m.save(mask)
    return path

def mercator_pages(pl, pr, W=2600):
    """a double page of the open atlas: a Mercator chart with its graticule, compass roses and rhumb lines"""
    src = os.path.join(TEX, "merc_src.png"); msk = os.path.join(TEX, "merc_msk.png")
    if not os.path.exists(msk): world_png(src, "#dfe6df", "#e9d7ab", "#b9c4bb", msk, 4096, None)
    m = np.array(Image.open(msk)); H = int(W * 0.7); top = 78.0
    merc = lambda la: math.log(math.tan(math.pi / 4 + math.radians(la) / 2)); y1, y0 = merc(top), merc(-60)
    ys = np.linspace(y1, y0, H); lat = np.degrees(2 * np.arctan(np.exp(ys)) - np.pi / 2); lon = np.linspace(-180, 180, W, endpoint=False)
    iy = np.clip(((90 - lat) / 180 * m.shape[0]).astype(int), 0, m.shape[0] - 1); ix = np.clip(((lon + 180) / 360 * m.shape[1]).astype(int), 0, m.shape[1] - 1)
    M = Image.fromarray(m[iy][:, ix]).filter(ImageFilter.GaussianBlur(1.1))
    im = Image.new("RGB", (W, H), "#cfdcd6"); sh = M.filter(ImageFilter.GaussianBlur(16)); im.paste(Image.new("RGB", (W, H), "#a9c3bd"), (0, 0), sh)
    d = ImageDraw.Draw(im)
    for lo in range(-180, 181, 15): x = (lo + 180) / 360 * W; d.line((x, 0, x, H), fill="#8fa9a2", width=2)
    for la in range(-60, 79, 15): y = (y1 - merc(la)) / (y1 - y0) * H; d.line((0, y, W, y), fill="#8fa9a2", width=2 if la else 4)
    for cx, cy in ((0.36, 0.62), (0.86, 0.66)):
        for k in range(16): a = k * math.pi / 8; d.line((cx * W, cy * H, cx * W + 3000 * math.cos(a), cy * H + 3000 * math.sin(a)), fill="#b98f6b" if k % 4 == 0 else "#a7b7a6", width=2)
    im.paste(Image.new("RGB", (W, H), "#ead9ae"), (0, 0), M); edge = ImageChops.subtract(M.filter(ImageFilter.MaxFilter(5)), M.filter(ImageFilter.MinFilter(3))); im.paste(Image.new("RGB", (W, H), "#6d4a2a"), (0, 0), edge)
    rng = np.random.default_rng(3); n = Image.fromarray((rng.normal(0, 1, (H // 3, W // 3)) * 9 + 128).clip(0, 255).astype("uint8")).resize((W, H), Image.BICUBIC); tint = Image.new("RGB", (W, H), "#c98f4a"); im.paste(tint, (0, 0), ImageChops.multiply(M, n.point(lambda v: max(0, v - 118) * 3)))
    d = ImageDraw.Draw(im)
    for cx, cy in ((0.36, 0.62), (0.86, 0.66)):
        for k in range(16):
            a = k * math.pi / 8 - math.pi / 2; r = 92 if k % 4 == 0 else 64 if k % 2 == 0 else 44; c = (cx * W, cy * H); w = 0.2
            tip = (c[0] + r * math.cos(a), c[1] + r * math.sin(a)); l, q = ((c[0] + r * 0.24 * math.cos(a + s * math.pi / 8), c[1] + r * 0.24 * math.sin(a + s * math.pi / 8)) for s in (-1, 1))
            d.polygon([c, l, tip], fill="#7a3b2a"); d.polygon([c, q, tip], fill="#efe2c4")
    pad = 110; full = Image.new("RGB", (W + 2 * pad, H + 2 * pad), "#efe6d2"); full.paste(im, (pad, pad)); d = ImageDraw.Draw(full)
    for o, wd in ((8, 3), (26, 8), (40, 2)): d.rectangle((pad - o, pad - o, pad + W + o, pad + H + o), outline="#5a3d25", width=wd)
    for k in range(72): x = pad + k * W / 72; d.rectangle((x, pad - 26, x + W / 144, pad - 14), fill="#5a3d25"); d.rectangle((x, pad + H + 14, x + W / 144, pad + H + 26), fill="#5a3d25")
    w2 = full.width // 2; full.crop((0, 0, w2, full.height)).save(pl); full.crop((w2, 0, 2 * w2, full.height)).save(pr)

def pcb_png(col, msk, W=2400):
    """circuit traces running out from a chip in the middle"""
    random.seed(11); m = Image.new("L", (W, W), 0); d = ImageDraw.Draw(m); g = Image.new("L", (W, W), 0); e = ImageDraw.Draw(g); c = W / 2; half = W * 0.150; n = 22
    for side in range(4):
        for i in range(n):
            u = (i - (n - 1) / 2) / n * 2 * half * 0.93; pts = [(half, u)]; x, y = half + 26 + abs(i - n / 2) * 7, u; pts.append((x, y)); sg = 1 if u >= 0 else -1
            j = random.uniform(0.35, 1.0) * (W * 0.16) * (abs(u) / half * 0.9 + 0.12); pts.append((x + j, y + sg * j)); x, y = x + j, y + sg * j
            L = random.uniform(0.10, 0.5) * W; pts.append((x + L, y)); x += L
            if random.random() < 0.55: k = random.uniform(30, 150); pts.append((x + k, y + sg * k)); x += k; y += sg * k; L = random.uniform(60, 400); pts.append((x + L, y)); x += L
            rot = lambda p: [(c + p[0], c + p[1]), (c - p[1], c + p[0]), (c - p[0], c - p[1]), (c + p[1], c - p[0])][side]
            q = [rot(p) for p in pts]; d.line(q, fill=255, width=9, joint="curve"); r = 15; ex, ey = q[-1]; d.ellipse((ex - r, ey - r, ex + r, ey + r), fill=255); d.ellipse((ex - 6, ey - 6, ex + 6, ey + 6), fill=0)
            if random.random() < 0.62: e.line(q, fill=int(random.uniform(120, 255)), width=7, joint="curve"); e.ellipse((ex - r, ey - r, ex + r, ey + r), fill=230)
    m.save(msk); g.filter(ImageFilter.GaussianBlur(1.5)).save(col)

# ------------------------------------------------------------------ props
def desk_globe(ocean="#0f4a4d", land="#e0b25a", line="#2b7470", k="econ", wd=("#2c160a", "#6e3f1f")):
    msk = os.path.join(TEX, k + "_m.png"); a = tex(k + "_w.png", lambda p: world_png(p, ocean, land, line, msk)); zc = 1.32
    with group((0, 0, zc), (0, 23.4, 0)):
        ball(0.94, (0, 0, 0), image_mat("map" + k, a, 0.2, 1.0, msk, extension="REPEAT"), 160, rot=(0, 0, -20))
        for s in (-1, 1): cyl(0.035, 0.16, (0, 0, s * 0.99), brass()); ball(0.055, (0, 0, s * 1.09), brass(), 24)
    with group((0, 0, zc), (90, 0, 0)):
        o = torus(1.06, 0.034, (0, 0, 0), brass()); o.scale = (1, 1, 1.7)
        for i in range(36): cyl(0.006, 0.03, (1.08 * math.cos(i * math.pi / 18), 1.08 * math.sin(i * math.pi / 18), 0.0), gunmetal(), (90, 0, i * 10 - 90), 0, 8)
    lathe([(0.0, 0.24), (0.05, 0.24), (0.075, 0.27), (0.05, 0.3), (0.045, zc - 1.07), (0, zc - 1.06)], brass(), smooth_iter=1)
    lathe([(0, 0), (0.62, 0), (0.64, 0.03), (0.62, 0.075), (0.54, 0.1), (0.46, 0.105), (0.4, 0.14), (0.22, 0.185), (0.13, 0.24), (0, 0.24)], wood("gw" + k, wd[0], wd[1], 1.4, coat=0.8), smooth_iter=2)

def coin_mesh(r=0.3, h=0.055, teeth=90):
    """one coin with a raised rim and a milled edge, as a mesh to share between copies"""
    prof = [(0, 0), (r * 0.80, 0), (r * 0.83, h * 0.12), (r * 0.95, h * 0.12), (r, h * 0.02)]; v, f = [], []; seg = teeth * 2
    up = [(a, h / 2 + b) for a, b in prof]; dn = [(a, -h / 2 - b) for a, b in reversed(prof)]; P = up + dn; n = len(P)
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for j, (q, z) in enumerate(P): k = 1 - (0.012 if (i % 2 and j in (4, 5)) else 0); v.append((max(q, 1e-5) * k * math.cos(a), max(q, 1e-5) * k * math.sin(a), z))
    for i in range(seg):
        for j in range(n - 1): f.append((i * n + j, i * n + j + 1, ((i + 1) % seg) * n + j + 1, ((i + 1) % seg) * n + j))
    me = bpy.data.meshes.new("coin"); me.from_pydata(v, [], f); me.update(); rig._smooth(me); return me
def inst(me, loc, rot=(0, 0, 0), scale=1.0, m=None):
    o = bpy.data.objects.new("i", me); rig._link(o); o.location = loc; o.rotation_euler = [R(a) for a in rot]; o.scale = (scale,) * 3 if isinstance(scale, (int, float)) else scale
    if m is not None and not me.materials: me.materials.append(m)
    return o
def coin_stack(me, x, y, n, rnd, h=0.062, jitter=0.012, m=None):
    for i in range(n): inst(me, (x + rnd.uniform(-jitter, jitter), y + rnd.uniform(-jitter, jitter), h / 2 + 0.005 + i * h), (0, 0, rnd.uniform(0, 360)), 1.0, m)

def crystal(h=1.0, r=0.16, m=None, loc=(0, 0, 0), rot=(0, 0, 0), tip=0.32, seed=0):
    rnd = random.Random(seed); n = 6; k = [r * rnd.uniform(0.82, 1.15) for _ in range(n)]; v = [(k[i] * math.cos(i * math.pi / 3), k[i] * math.sin(i * math.pi / 3), 0) for i in range(n)]
    v += [(a * 0.94, b * 0.94, h * (1 - tip) * rnd.uniform(0.92, 1.05)) for a, b, _ in v[:n]]; v.append((rnd.uniform(-.2, .2) * r, rnd.uniform(-.2, .2) * r, h))
    f = [tuple(reversed(range(n)))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [(n + i, n + (i + 1) % n, 2 * n) for i in range(n)]
    return mesh("crystal", v, f, m, loc, rot, smooth=False, bevel=0.006)
def ingot(m, loc=(0, 0, 0), rot=(0, 0, 0), size=(1.25, 0.5, 0.3), stamp=None):
    with group(loc, rot):
        box(size, (0, 0, size[2] / 2), m, 0.045, taper=0.82)
        if stamp:
            for i, t in enumerate(stamp): text(t, 0.13 if i == 0 else 0.075, 0.012, m, (0, 0.05 - i * 0.12, size[2] + 0.001), (0, 0, 0), "Inter-SemiBold", 0.002)

def wheat_mesh(seed=0, bend=0.35, awn=0.85):
    """one stalk of ripe wheat: a bent stem, plump kernels in four rows and long awns"""
    rnd = random.Random(seed); V, F = [], []
    def add(vs, fs): o = len(V); V.extend(vs); F.extend(tuple(o + i for i in q) for q in fs)
    H = rnd.uniform(1.75, 2.15); P = lambda t: np.array([bend * t ** 2.6 * 0.55, 0, H * (t - 0.10 * bend * t ** 3)])
    seg, k = 16, 5
    vs = []
    for i in range(seg + 1):
        p = P(i / seg * 0.8)
        for j in range(k): a = 2 * math.pi * j / k; r = 0.0125 * (1 - 0.35 * i / seg); vs.append(tuple(p + np.array([r * math.cos(a), r * math.sin(a), 0])))
    add(vs, [(i * k + j, i * k + (j + 1) % k, (i + 1) * k + (j + 1) % k, (i + 1) * k + j) for i in range(seg) for j in range(k)])
    n = 11
    for i in range(n):
        t = 0.78 + 0.26 * i / n; p = P(t); q = P(t + 0.02) - p; up = q / np.linalg.norm(q)
        for s in range(4):
            a = s * math.pi / 2 + (i % 2) * math.pi / 4 + rnd.uniform(-.15, .15); out = np.array([math.cos(a), math.sin(a), 0]); out = out - up * out.dot(up); out /= np.linalg.norm(out); side = np.cross(up, out)
            sz = (0.052 - 0.018 * abs(i / n - 0.4)) * rnd.uniform(0.9, 1.08); ax = up * 0.86 + out * 0.52; ax /= np.linalg.norm(ax); nn = np.cross(side, ax); c = p + out * 0.032 + ax * sz * 0.8
            vs, U, W_ = [], 7, 6
            for u in range(U + 1):
                th = math.pi * u / U; z = -math.cos(th); rr = math.sin(th) * (1 - 0.32 * z)
                for w in range(W_): b = 2 * math.pi * w / W_; vs.append(tuple(c + ax * z * sz * 1.35 + (side * math.cos(b) * 0.55 + nn * math.sin(b) * 0.42) * rr * sz))
            add(vs, [(u * W_ + w, u * W_ + (w + 1) % W_, (u + 1) * W_ + (w + 1) % W_, (u + 1) * W_ + w) for u in range(U) for w in range(W_)])
            if awn and i > 0:
                L = awn * rnd.uniform(0.55, 0.8) * (1 - 0.35 * i / n); e = c + ax * sz; d1 = up * 0.92 + out * rnd.uniform(0.22, 0.42); vs = []
                for u in range(5):
                    tt = u / 4; pp = e + d1 * L * tt + out * 0.05 * tt * tt; r = 0.0034 * (1 - tt * 0.85)
                    for w in range(3): b = 2 * math.pi * w / 3; vs.append(tuple(pp + side * math.cos(b) * r + np.cross(d1, side) * math.sin(b) * r))
                add(vs, [(u * 3 + w, u * 3 + (w + 1) % 3, (u + 1) * 3 + (w + 1) % 3, (u + 1) * 3 + w) for u in range(4) for w in range(3)])
    me = bpy.data.meshes.new("wheat"); me.from_pydata([tuple(float(x) for x in v) for v in V], [], F); me.update(); rig._smooth(me); return me

def cloud_obj(m, loc=(0, 0, 0), k=1.0, seed=4):
    """a cumulus built from metaballs, roughened with two sizes of noise"""
    mb = bpy.data.metaballs.new("cl"); mb.resolution = 0.05 * k; mb.render_resolution = 0.028 * k; mb.threshold = 0.4; rnd = random.Random(seed)
    base = [(0, 0, .30, .52), (-.42, .02, .20, .40), (.44, 0, .20, .42), (-.18, .1, .52, .40), (.22, .06, .50, .38), (-.70, 0, .10, .27), (.74, .02, .10, .28), (0.02, -.16, .16, .40), (.05, .02, .70, .26)]
    for x, y, z, r in base + [(rnd.uniform(-.62, .62), rnd.uniform(-.24, .2), rnd.uniform(.08, .5), rnd.uniform(.12, .22)) for _ in range(22)]:
        e = mb.elements.new(); e.co = (x * k, y * k, z * k); e.radius = r * k * 1.35
    o = bpy.data.objects.new("cl", mb); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update()
    dg = bpy.context.evaluated_depsgraph_get(); me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); bpy.data.objects.remove(o)
    rig._smooth(me); ob = rig._obj("cloud", me, m, loc, (0, 0, 0))
    for sc, st in ((0.30, 0.20), (0.11, 0.085), (0.045, 0.03)):
        t = bpy.data.textures.new("n%g" % sc, "CLOUDS"); t.noise_scale = sc * k; t.noise_depth = 3; d = ob.modifiers.new("d", "DISPLACE"); d.texture = t; d.strength = st * k; d.mid_level = 0.45; d.texture_coords = "LOCAL"
    return ob

def band(r, w, th, m, rot=(0, 0, 0), loc=(0, 0, 0), ticks=0, tm=None):
    """a flat metal ring, as on an armillary sphere, with engraved degree marks"""
    with group(loc, rot):
        lathe([(r - th, -w / 2), (r, -w / 2), (r, w / 2), (r - th, w / 2), (r - th, -w / 2)], m, seg=192)
        for i in range(ticks):
            a = 2 * math.pi * i / ticks; big = i % 3 == 0; box((0.004, 0.008, w * (0.62 if big else 0.36)), (r * math.cos(a), r * math.sin(a), w * (0 if big else -0.12)), tm or gunmetal(), 0.0, (0, 0, math.degrees(a)))

def arc_steps(prof, a0, a1, m, seg=120):
    """a stepped profile swept through part of a circle: the tiers of a chamber"""
    n = len(prof); v = []; f = []
    for i in range(seg + 1):
        a = a0 + (a1 - a0) * i / seg; v += [(r * math.cos(a), r * math.sin(a), z) for r, z in prof]
    for i in range(seg):
        for j in range(n - 1): f.append((i * n + j, (i + 1) * n + j, (i + 1) * n + j + 1, i * n + j + 1))
    f += [tuple(range(n)), tuple(reversed(range(seg * n, seg * n + n)))]
    return mesh("arc", v, f, m, smooth=False, bevel=0.012)

# ================================================================== the scenes
@scene
def sc_econ(s):
    stage(s, "#125a5e", env=0.34, depth=3.8, key=1.05); wash("#0a2f52", (-4, 0, 5), (-4, 6, 2), 900); wash("#3fb6a4", (4, 1, 4.5), (3.6, 6, 2.2), 500)
    with group((0.15, 0.35, 0), (0, 0, -8), 1.22): desk_globe()
    me = coin_mesh(0.27, 0.05); rnd = random.Random(2); g = gold()
    for (x, y, n) in ((-1.62, -0.35, 5), (-1.2, -0.95, 9), (-0.62, -1.2, 15), (1.55, -0.55, 21), (2.05, 0.1, 30), (1.02, -1.18, 4)): coin_stack(me, x, y, n, rnd, 0.056, m=g)
    inst(me, (-1.75, -1.42, 0.03), (0, 0, 30), 1, g); inst(me, (0.25, -1.62, 0.03), (0, 0, 80), 1, g); inst(me, (1.72, -1.28, 0.2), (68, 0, 24), 1, g)
    shot(s, 10.4, 3.0, (0.2, 0, 1.22), 62, 4.2, (0.1, -0.7, 1.2), sx=-0.13, tk=1.24)

@scene
def sc_fin(s):
    stage(s, "#1a2d57", env=0.3, depth=4.2, floor_rough=0.16, key=0.9); wash("#0b1230", (-5, 0, 5), (-4, 6, 2), 500); wash("#e0a03a", (4.5, 1.5, 3), (4.4, 6, 1.6), 420, spot=60)
    box((5.6, 1.9, 0.16), (0.1, 0.1, 0.08), marble("mb", "#0c0f16", "#8d8574", 0.08, 0.035, 1.2), 0.03)
    hs = [0.62, 0.86, 0.74, 1.12, 1.36, 1.2, 1.62, 1.98, 2.36]; gd = gold(); gl = mat("smoke", (0.35, 0.45, 0.75), 0.02, trans=1.0, coat=1.0, ior=1.45)
    pts = []
    for i, h in enumerate(hs):
        x = -2.15 + i * 0.555; up = i in (1, 3, 4, 6, 7, 8); box((0.36, 0.36, h), (x, 0.12, 0.16 + h / 2), gd if up else gl, 0.035)
        cyl(0.016, 0.34, (x, 0.12, 0.16 + h + 0.15), gd if up else chrome(), bevel=0.0); pts.append((x, -0.42, 0.16 + h * 0.92 + 0.2))
    tube(pts, 0.034, glow("line", "#ffb84a", 9.0)); ball(0.075, pts[-1], glow("dot", "#ffd58a", 16.0), 32)
    shot(s, 11.6, 2.45, (0.1, 0, 1.38), 62, 4.4, (0.8, -0.3, 1.4), x=1.2, sx=-0.12, tk=1.3)

@scene
def sc_comm(s):
    stage(s, "#4a3a34", env=0.36, depth=3.8, warm=(1.0, 0.88, 0.72)); wash("#141420", (-4, 0, 5), (-4, 6, 2), 700); wash("#f0a050", (4, 1, 4), (3.8, 6, 1.8), 640)
    cu = mat("copper", (0.95, 0.50, 0.30), 0.2, 1.0, smudge=0.2); au = gold(); ag = mat("silver", (0.93, 0.93, 0.95), 0.18, 1.0, smudge=0.16)
    for x, y, r, m, z in ((0.55, 0.1, 6, au, 0), (0.55, 0.68, 6, au, 0), (0.6, 0.4, 6, au, 0.305)): ingot(m, (x, y, z), (0, 0, r), stamp=("999.9", "FINE GOLD") if z else None)
    ingot(cu, (1.75, -0.35, 0), (0, 0, -24)); ingot(ag, (0.5, -0.85, 0), (0, 0, 14), (1.0, 0.42, 0.24), ("999.0", "FINE SILVER"))
    am = mat("amethyst", (0.62, 0.36, 0.95), 0.03, trans=0.92, coat=1.0, ior=1.54); rk = mat("rock", "#4b4038", 0.85, bump=0.9, bscale=9); rnd = random.Random(5)
    with group((-1.05, 0.12, 0), (0, 0, 0), 1.18):
        ball(0.6, (0, 0, 0.02), rk, 48, (1.25, 0.95, 0.42))
        for i in range(17):
            a = rnd.uniform(0, 6.28); q = rnd.uniform(0, 0.42); t = q / 0.42; crystal(rnd.uniform(0.75, 1.55) * (1 - 0.45 * t), rnd.uniform(0.09, 0.17), am, (q * math.cos(a), q * math.sin(a) * 0.75, 0.14), (-math.sin(a) * 34 * t, math.cos(a) * 34 * t, rnd.uniform(0, 60)), seed=i)
    for i in range(5): torus(0.36, 0.034, (1.95, 0.75, 0.05 + i * 0.066), cu, (rnd.uniform(-2, 2), rnd.uniform(-2, 2), 0))
    lathe([(0, 0), (0.5, 0), (0.5, 0.06), (0.53, 0.08), (0.5, 0.1), (0.5, 0.46), (0.535, 0.49), (0.5, 0.52), (0.5, 0.9), (0.535, 0.93), (0.5, 0.96), (0.5, 1.34), (0.53, 1.37), (0.5, 1.4), (0.46, 1.4), (0.45, 1.36), (0, 1.36)], mat("drum", "#17394f", 0.34, 0.0, coat=0.7, smudge=0.2), (1.32, 1.72, 0))
    for i in range(9): ball(rnd.uniform(0.05, 0.11), (-0.3 + rnd.uniform(-1.6, 1.0), -1.15 + rnd.uniform(-0.3, 0.25), 0.05), mat("ore%d" % (i % 3), ("#8a5a2b", "#2d6b5a", "#5b4a7a")[i % 3], 0.5, 0.5, bump=0.8, bscale=12), 16, (1.2, 0.9, 0.8), (rnd.uniform(0, 90), 0, rnd.uniform(0, 90)))
    shot(s, 10.2, 2.9, (0.3, 0, 0.86), 62, 3.6, (0.0, -0.5, 0.7), sx=-0.13, tk=1.22)

@scene
def sc_wx(s):
    stage(s, "#3d77b4", env=0.42, depth=4.0, warm=(1.0, 0.95, 0.9), strips=True); wash("#16264f", (-4, 0, 5), (-4.4, 6, 2.6), 900); wash("#ffb070", (4, 1.6, 2.6), (3.2, 6, 1.4), 520, spot=66)
    lathe([(0, 0), (1.52, 0), (1.55, 0.04), (1.52, 0.1), (1.44, 0.16), (1.40, 0.24), (1.36, 0.27), (0, 0.27)], wood("wxw", "#1e120b", "#5b371f", 1.5, coat=0.9), smooth_iter=1); torus(1.31, 0.032, (0, 0, 0.29), brass())
    p = [(1.26, 0.29)] + [(1.26, z) for z in np.linspace(0.5, 1.55, 8)] + [(1.26 * math.cos(a), 1.55 + 1.26 * math.sin(a)) for a in np.linspace(0.06, math.pi / 2 - 0.02, 26)]
    q = [(r - 0.03 if r > 0.05 else r, z - (0.0 if z < 1.6 else 0.028)) for r, z in reversed(p)]
    lathe(p + q + [p[0]], mat("dome", (1, 1, 1), 0.0, trans=1.0, ior=1.3), seg=128); ball(0.085, (0, 0, 2.88), brass(), 32)
    cloud_obj(mat("cloudm", "#f3f6fb", 0.9, sss=0.35, sheen=0.2), (0, 0, 1.32), 1.0)
    dr = mat("drop", (0.80, 0.92, 1.0), 0.0, trans=1.0, ior=1.33, coat=1.0); rnd = random.Random(8); th = mat("thread", "#dfe9f5", 0.4, alpha=0.5)
    for i in range(34):
        x, y = rnd.uniform(-0.72, 0.72), rnd.uniform(-0.3, 0.32); z = rnd.uniform(0.42, 1.12); lathe([(0, -0.045), (0.026, -0.03), (0.032, -0.008), (0.022, 0.026), (0.006, 0.066), (0, 0.075)], dr, (x, y, z), seg=20, smooth_iter=1); cyl(0.0016, 1.42 - z, (x, y, (1.42 + z) / 2 + 0.03), th, bevel=0, seg=6)
    ball(0.27, (0.62, 0.42, 1.98), glow("sun", "#ffb347", 7.0), 48)
    ball(1.24, (0, 0, 0.12), mat("water", (0.32, 0.62, 0.86), 0.04, trans=0.7, coat=1.0, bump=0.35, bscale=9), 64, (1, 1, 0.16))
    shot(s, 10.0, 2.5, (0, 0, 1.36), 62, 4.0, (0, -0.4, 1.5), tk=1.16)

@scene
def sc_ag(s):
    rnd = random.Random(4); nt = s.world.node_tree; bg = nt.nodes["Background"]; tc = nt.nodes.new("ShaderNodeTexCoord"); sp = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["Generated"], sp.inputs[0])
    col = rig._ramp(nt, sp.outputs[2], [(0.0, lin("#6b4a12")), (0.02, lin("#ffcf7a")), (0.09, lin("#f2a24a")), (0.24, lin("#7f8f7c")), (0.6, lin("#23505a"))]); nt.links.new(col, bg.inputs["Color"]); bg.inputs["Strength"].default_value = 0.62
    straw = []
    for i, c in enumerate(("#e3b04f", "#d99a37", "#efc873", "#c98f33")): m = mat("straw%d" % i, c, 0.5, sss=0.25, sheen=0.25, bump=0.15, bscale=80); m.node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value = 0.12; straw.append(m)
    V = []
    for i in range(8): me = wheat_mesh(i, rnd.uniform(0.15, 0.75)); me.materials.append(straw[i % 4]); V.append(me)
    n = 0
    for y in np.arange(-3.4, 13, 0.24):
        W = 2.3 + (y + 5) * 0.46
        for x in np.arange(-W, W, 0.17 + 0.012 * (y + 4)):
            if rnd.random() < 0.18: continue
            xx, yy = x + rnd.uniform(-.09, .09), y + rnd.uniform(-.1, .1)
            if yy < -2.2 and abs(xx - 0.25) < 0.34 and rnd.random() < 0.4: continue
            inst(V[rnd.randrange(8)], (xx, yy, rnd.uniform(-0.34, 0.02) - (0.30 if yy < -2.6 else 0)), (rnd.uniform(-7, 7), rnd.uniform(-7, 7), rnd.gauss(25, 55)), rnd.uniform(0.88, 1.1)); n += 1
    mesh("soil", [(-30, -8, 0), (30, -8, 0), (30, 60, 0), (-30, 60, 0)], [(0, 1, 2, 3)], mat("soil", "#4a3312", 0.95))
    light("SUN", (3, 12, 3.4), 5.6, lin("#ffc47d"), (0, 0, 1.4), 2.4); light("AREA", (-4, -6, 5), 420, lin("#cfe0ff"), (0, 0, 1.6), 5.0)
    sun = ball(1.0, (4.4, 40, 5.4), glow("sund", "#ffd890", 5.0), 48); sun["nodepth"] = 1
    shot(s, 6.6, 1.95, (0.3, 0, 1.92), 62, 1.9, (0.3, -2.5, 1.9), tk=1.0, tsy=-0.05, sx=0.0)

@scene
def sc_hunger(s):
    stage(s, "#84452f", env=0.24, depth=3.8, key=1.15, warm=(1.0, 0.86, 0.68), strips=False); wash("#2a1016", (-4, 0, 5), (-4, 6, 2.4), 700); wash("#f3a35c", (3.8, 1, 4.2), (3.4, 6, 2.0), 600)
    clay = mat("clay", "#b56a44", 0.72, bump=0.35, bscale=26, coat=0.05); inner = mat("clayin", "#7d3f27", 0.55, bump=0.2, bscale=20)
    lathe([(0, 0.0), (0.52, 0.0), (0.56, 0.05), (0.52, 0.1), (0.78, 0.24), (1.12, 0.52), (1.3, 0.84), (1.36, 1.02), (1.33, 1.06), (1.27, 1.03), (1.2, 0.84), (1.02, 0.55), (0.7, 0.32), (0, 0.24)], clay, seg=140, smooth_iter=2)
    g = bpy.data.meshes.new("grain"); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=7, radius=0.03); bm.to_mesh(g); bm.free(); rig._smooth(g); rnd = random.Random(9)
    mats = [mat("rice%d" % i, c, 0.36, sss=0.3, coat=0.25) for i, c in enumerate(("#f4ead6", "#ecdcbd", "#fbf4e6"))]; gs = []
    for m in mats: q = g.copy(); q.materials.append(m); gs.append(q)
    def grain(x, y, z, flat=False): inst(rnd.choice(gs), (x, y, z), (rnd.uniform(-20, 20) if flat else rnd.uniform(0, 180), rnd.uniform(75, 105) if flat else rnd.uniform(0, 180), rnd.uniform(0, 360)), (0.62, 0.62, 1.55))
    ball(1.0, (0, 0, 0.60), mats[1], 48, (1.12, 1.12, 0.27))
    for i in range(6200):
        a = rnd.uniform(0, 6.283); q = 1.17 * math.sqrt(rnd.random()); grain(q * math.cos(a), q * math.sin(a), 0.60 + 0.30 * math.sqrt(max(0, 1 - (q / 1.2) ** 2)) + rnd.uniform(-0.02, 0.035))
    for i in range(170):
        a = rnd.gauss(-1.2, 0.5); q = 1.0 + abs(rnd.gauss(0, 0.62)); grain(q * math.cos(a) * 1.05, q * math.sin(a), 0.02, True)
    wd = wood("spoon", "#4a2a14", "#a06a3a", 2.6, 0.45, 0.2)
    with group((0.42, -0.1, 0.98), (0, -26, 24)):
        ball(0.3, (0, 0, 0), wd, 40, (1.25, 0.85, 0.34)); tube([(0.26, 0, 0.02), (0.7, 0, 0.06), (1.3, 0, 0.07), (1.95, 0, 0.05)], 0.055, wd, radii=[1.0, 0.75, 0.8, 1.15])
    with group((-1.62, 1.05, 0), (0, 0, 20)):
        sk = mat("sack", "#c9a878", 0.95, bump=0.7, bscale=120, sheen=0.5); lathe([(0, 0), (0.62, 0), (0.72, 0.12), (0.74, 0.5), (0.68, 0.92), (0.6, 1.14), (0.7, 1.24), (0.66, 1.3), (0.55, 1.2), (0.45, 1.1), (0, 1.08)], sk, smooth_iter=2); ball(0.56, (0, 0, 1.02), mats[1], 32, (1, 1, 0.42))
        for i in range(700): a = rnd.uniform(0, 6.283); q = 0.52 * math.sqrt(rnd.random()); grain(q * math.cos(a), q * math.sin(a), 1.03 + 0.21 * math.sqrt(max(0, 1 - (q / 0.56) ** 2)))
    shot(s, 9.0, 3.5, (0.0, 0, 0.74), 62, 3.4, (0, -0.8, 0.9), tk=1.22)

@scene
def sc_wealth(s):
    stage(s, "#155343", env=0.32, depth=4.2, floor_rough=0.2); wash("#06231f", (-5, 0, 5), (-4.4, 6, 2), 500); wash("#d8b55a", (4.4, 1.2, 4), (4.2, 6, 2.4), 380, spot=64)
    me = coin_mesh(0.235, 0.05); rnd = random.Random(3); g = gold(); sv = mat("sv", (0.9, 0.9, 0.92), 0.2, 1.0, smudge=0.16)
    for i, n in enumerate((1, 1, 2, 3, 4, 6, 8, 12, 18, 52)):
        x = -2.45 + i * 0.545; coin_stack(me, x, 0.05 + 0.10 * math.sin(i * 1.9), n, rnd, 0.056, 0.010, sv if i < 5 else g) if False else [inst(me, (x + rnd.uniform(-.01, .01), rnd.uniform(-.01, .01), 0.033 + k * 0.056), (0, 0, rnd.uniform(0, 360)), 1, g) for k in range(n)]
    shot(s, 13.2, 2.5, (0.35, 0, 1.42), 62, 4.6, (0.6, -0.2, 1.0), x=-1.6, sx=-0.10, tk=1.3)

@scene
def sc_tech(s):
    world(s, lin("#1a1440"), 0.5); hdri(s, "studio", 0.22, 40, lin("#8f86ff"))
    col, msk = os.path.join(TEX, "pcb_g.png"), os.path.join(TEX, "pcb_m.png")
    if not os.path.exists(msk): pcb_png(col, msk)
    m, nt, b = rig._new("pcb"); tc = nt.nodes.new("ShaderNodeTexCoord"); T1, T2 = nt.nodes.new("ShaderNodeTexImage"), nt.nodes.new("ShaderNodeTexImage")
    for t, p in ((T1, msk), (T2, col)): t.image = bpy.data.images.load(p); t.image.colorspace_settings.name = "Non-Color"; t.interpolation = "Cubic"; t.extension = "CLIP"; nt.links.new(tc.outputs["UV"], t.inputs["Vector"])
    base = rig._mix(nt, T1.outputs["Color"], lin("#0f0c2b"), (0.72, 0.52, 0.34)); nt.links.new(base, b.inputs["Base Color"]); nt.links.new(T1.outputs["Color"], b.inputs["Metallic"]); b.inputs["Roughness"].default_value = 0.34; b.inputs["Coat Weight"].default_value = 0.5
    nt.links.new(rig._bump(nt, T1.outputs["Color"], 0.5, 0.02), b.inputs["Normal"])
    sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(tc.outputs["UV"], sep.inputs[0]); hue = rig._ramp(nt, sep.outputs[0], [(0.2, lin("#ff5fb0")), (0.45, lin("#8f6bff")), (0.62, lin("#4fa8ff")), (0.85, lin("#5ff0e0"))])
    e = rig._mix(nt, 1.0, hue, T2.outputs["Color"], "MULTIPLY"); nt.links.new(e, b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = 5.5
    quad(15, 15, (0, 0, 0), m); ep = mat("epoxy", "#14141c", 0.42, bump=0.12, bscale=140); lid = mat("lid", (0.80, 0.80, 0.86), 0.24, 1.0, smudge=0.12)
    box((2.35, 2.35, 0.2), (0, 0, 0.1), ep, 0.03); box((1.7, 1.7, 0.16), (0, 0, 0.26), lid, 0.09)
    msk2 = os.path.join(TEX, "chip_m.png"); a = tex("chip_w.png", lambda p: world_png(p, "#c9c9d6", "#4a4668", "#b7b7c8", msk2, 2048, None, 30, 2)); quad(1.3, 0.65, (0, 0.06, 0.342), image_mat("etch", a, 0.28, 0.4)); text("PROBABLE ATLAS", 0.085, 0.004, mat("ink", "#3b3760", 0.4), (0, -0.5, 0.343), (0, 0, 0), "Inter-SemiBold", 0.0)
    rnd = random.Random(6); cer, tin = mat("cer", "#b79a6d", 0.45, coat=0.2), mat("tin", (0.85, 0.85, 0.88), 0.25, 1.0)
    for k in range(62):
        a_ = rnd.uniform(0, 6.283); q = rnd.uniform(1.75, 5.2); x, y = q * math.cos(a_), q * math.sin(a_); rz = rnd.choice((0, 90))
        with group((x, y, 0), (0, 0, rz)):
            if rnd.random() < 0.7: box((0.2, 0.13, 0.11), (0, 0, 0.055), rnd.choice((cer, ep)), 0.012); [box((0.055, 0.135, 0.115), (sx * 0.09, 0, 0.0575), tin, 0.012) for sx in (-1, 1)]
            else: box((0.46, 0.34, 0.14), (0, 0, 0.08), ep, 0.02); [box((0.05, 0.02, 0.05), (-0.16 + 0.08 * i, sy * 0.18, 0.025), tin, 0.004) for i in range(5) for sy in (-1, 1)]
    light("AREA", (-3.4, 2.6, 4.2), 330, lin("#b7b4ff"), (0, 0, 0), 2.2); light("AREA", (4.2, 1.6, 2.2), 260, lin("#ff9ed0"), (0, 0, 0.2), 1.2); light("AREA", (0, -4, 5), 120, (1, 1, 1), (0, 0, 0), 3.0); hidden_strip((0, 3.6, 2.6), (4.0, 0.8), (0, 0, 0.3), 3.2)
    shot(s, 4.5, 2.55, (0, 0, 0.18), 50, 2.6, (0, -0.55, 0.34), x=-1.5, sx=-0.14, tk=1.18, tsy=-0.1)

@scene
def sc_conflict(s):
    stage(s, "#43353f", env=0.26, depth=4.0, key=1.0, warm=(1.0, 0.9, 0.8)); wash("#15131f", (-4, 0, 5), (-4, 6, 2), 500); wash("#a8584a", (4, 1.2, 3.6), (3.6, 6, 1.7), 460, spot=66)
    msk = os.path.join(TEX, "kin_m.png"); tex("kin_w.png", lambda p: world_png(p, "#262a33", "#6f6a66", "#262a33", msk))
    m, nt, b = rig._new("kintsugi"); v = rig._co(nt); vo = nt.nodes.new("ShaderNodeTexVoronoi"); vo.feature = "DISTANCE_TO_EDGE"; vo.inputs["Scale"].default_value = 1.35; n = rig._noise(nt, v, 2.2, 5, 0.55); add = nt.nodes.new("ShaderNodeVectorMath"); add.operation = "ADD"
    sc_ = nt.nodes.new("ShaderNodeVectorMath"); sc_.operation = "SCALE"; sc_.inputs["Scale"].default_value = 0.34; nt.links.new(n.outputs["Color"], sc_.inputs[0]); nt.links.new(v, add.inputs[0]); nt.links.new(sc_.outputs[0], add.inputs[1]); nt.links.new(add.outputs[0], vo.inputs["Vector"])
    crack = rig._range(nt, vo.outputs["Distance"], 0.012, 0.022, 1, 0); tc = nt.nodes.new("ShaderNodeTexCoord"); im = nt.nodes.new("ShaderNodeTexImage"); im.image = bpy.data.images.load(msk); im.image.colorspace_settings.name = "Non-Color"; nt.links.new(tc.outputs["UV"], im.inputs["Vector"])
    g1 = rig._ramp(nt, rig._noise(nt, v, 7, 9, 0.65).outputs["Fac"], [(0.3, lin("#1d222c")), (0.7, lin("#39414f"))]); g2 = rig._ramp(nt, rig._noise(nt, v, 9, 9, 0.7).outputs["Fac"], [(0.3, lin("#8d8379")), (0.7, lin("#cdbfae"))]); st = rig._mix(nt, im.outputs["Color"], g1, g2)
    nt.links.new(rig._mix(nt, crack, st, (1.0, 0.70, 0.28)), b.inputs["Base Color"]); nt.links.new(crack, b.inputs["Metallic"]); nt.links.new(rig._range(nt, crack, 0, 1, 0.62, 0.2), b.inputs["Roughness"])
    hgt = nt.nodes.new("ShaderNodeMath"); hgt.operation = "ADD"; mu = nt.nodes.new("ShaderNodeMath"); mu.operation = "MULTIPLY"; mu.inputs[1].default_value = 0.6; nt.links.new(im.outputs["Color"], mu.inputs[0]); nt.links.new(crack, hgt.inputs[0]); nt.links.new(mu.outputs[0], hgt.inputs[1]); nt.links.new(rig._bump(nt, hgt.outputs[0], 0.75, 0.05), b.inputs["Normal"])
    lathe([(0, 0), (0.74, 0), (0.76, 0.04), (0.74, 0.2), (0.7, 0.24), (0.34, 0.26), (0.3, 0.3), (0.26, 0.3), (0, 0.24)], marble("mk", "#17151b", "#a99c88", 0.14, 0.05, 1.5), smooth_iter=1)
    ball(1.18, (0, 0, 1.42), m, 192, rot=(8, 16, -52))
    shot(s, 9.2, 2.35, (0, 0, 1.30), 62, 3.4, (0, -1.0, 1.4), tk=1.16)

@scene
def sc_pol(s):
    stage(s, "#33457a", env=0.36, depth=4.6, warm=(1.0, 0.95, 0.88)); wash("#121a3c", (-5, 0, 5), (-4.6, 6, 2.4), 700); wash("#c9b48a", (4.4, 1.6, 4), (4, 6, 2.2), 380, spot=66)
    st = marble("mp", "#d9d2c4", "#8f8675", 0.3, 0.03, 0.9); prof, r, z = [(0.92, 0.0)], 0.92, 0.0; rows_ = []
    for i in range(7): prof += [(r, z + 0.13), (r + 0.33, z + 0.13)]; rows_.append((r + 0.165, z + 0.13)); r += 0.33; z += 0.13
    prof += [(r, 0.0)]; arc_steps(prof, R(4), R(176), st)
    seat = bpy.data.meshes.new("seat"); bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=28, v_segments=18, radius=0.088); bm.to_mesh(seat); bm.free(); rig._smooth(seat)
    ms = [mat("seat%d" % i, c, 0.2, mt, coat=0.8 if not mt else 0, smudge=0.08) for i, (c, mt) in enumerate((("#f0e7d6", 0), ("#8b9ac4", 0), ((1.0, 0.72, 0.32), 1.0)))]; me = []
    for m in ms: q = seat.copy(); q.materials.append(m); me.append(q)
    for i, (q, zz) in enumerate(rows_):
        n = int(math.pi * q / 0.235)
        for k in range(n):
            t = (k + 0.5) / n; a = R(8) + R(164) * t; j = 0 if t < 0.44 else 2 if t < 0.52 else 1; inst(me[j], (q * math.cos(a), q * math.sin(a), zz + 0.088))
    box((0.62, 0.3, 0.42), (0, -0.05, 0.21), st, 0.03); box((0.7, 0.38, 0.045), (0, -0.05, 0.44), brass(), 0.012); cyl(0.022, 0.34, (0.02, 0.0, 0.62), brass(), bevel=0); ball(0.04, (0.02, 0, 0.8), brass(), 20)
    lathe([(0, 0), (0.78, 0), (0.78, 0.02), (0, 0.02)], brass(), (0, -0.05, 0))
    shot(s, 12.4, 5.0, (0, 1.0, 0.72), 60, 5.0, (0, 1.0, 0.8), sx=-0.13, tk=1.28, tsy=-0.12)

@scene
def sc_health(s):
    stage(s, "#7d3a52", env=0.36, depth=4.4, warm=(1.0, 0.93, 0.9)); wash("#2b0f2c", (-5, 0, 5), (-4.6, 6, 2.4), 800); wash("#ff9a86", (4.4, 1.4, 4), (4, 6, 2.6), 520, spot=66)
    a = mat("st1", (0.98, 0.62, 0.52), 0.14, 1.0, smudge=0.1); b = mat("st2", (0.94, 0.93, 0.95), 0.1, 1.0, smudge=0.08); G = [mat("ba%d" % i, c, 0.03, trans=0.85, coat=1.0, ior=1.45, emit=c, estr=0.1) for i, c in enumerate((("#ffb3a0"), ("#ff6f8f"), ("#ffe3cf"), ("#c96bd0")))]
    with group((0.05, 0, 1.55), (0, 28, 0)):
        N, L, turns, r = 34, 5.4, 2.15, 0.62; P = [[], []]
        for i in range(N * 3 + 1): t = i / (N * 3); an = turns * 2 * math.pi * t; z = (t - 0.5) * L; [P[k].append((r * math.cos(an + k * math.pi * 0.86), r * math.sin(an + k * math.pi * 0.86), z)) for k in (0, 1)]
        tube(P[0], 0.058, a, res=6); tube(P[1], 0.058, b, res=6); rnd = random.Random(1)
        for i in range(N):
            t = (i + 0.5) / N; an = turns * 2 * math.pi * t; z = (t - 0.5) * L; p, q = (Vector((r * math.cos(an + k * math.pi * 0.86), r * math.sin(an + k * math.pi * 0.86), z)) for k in (0, 1)); mid = (p + q) / 2; j = rnd.randrange(4)
            for u, v, m, bm_ in ((p, mid, G[j], a), (mid, q, G[(j + 1) % 4], b)): d = v - u; o = cyl(0.043, d.length, (u + v) / 2, m, bevel=0.01, seg=20); o.rotation_euler = d.to_track_quat("Z", "Y").to_euler()
            ball(0.098, p, a, 24); ball(0.098, q, b, 24)
    shot(s, 8.8, 2.1, (0, 0, 1.5), 62, 2.6, (0.05, -0.62, 1.5), tk=1.12, tsy=-0.08)

@scene
def sc_pulse(s):
    nt = s.world.node_tree; bg = nt.nodes["Background"]; tc = nt.nodes.new("ShaderNodeTexCoord"); vo = nt.nodes.new("ShaderNodeTexVoronoi"); vo.inputs["Scale"].default_value = 150; nt.links.new(tc.outputs["Generated"], vo.inputs["Vector"])
    st = rig._range(nt, vo.outputs["Distance"], 0.0, 0.055, 1.0, 0.0); ho = nt.nodes.new("ShaderNodeSeparateColor"); nt.links.new(vo.outputs["Color"], ho.inputs[0]); mu = nt.nodes.new("ShaderNodeMath"); mu.operation = "MULTIPLY"; nt.links.new(st, mu.inputs[0]); pw = nt.nodes.new("ShaderNodeMath"); pw.operation = "POWER"; pw.inputs[1].default_value = 5; nt.links.new(ho.outputs[0], pw.inputs[0]); nt.links.new(pw.outputs[0], mu.inputs[1])
    neb = rig._ramp(nt, rig._noise(nt, tc.outputs["Generated"], 1.8, 6, 0.6, 0.6).outputs["Fac"], [(0.40, lin("#04060f")), (0.62, lin("#0d1440")), (0.8, lin("#2a1650"))]); c2 = rig._mix(nt, mu.outputs[0], neb, (3.0, 3.2, 3.6)); nt.links.new(c2, bg.inputs["Color"]); bg.inputs["Strength"].default_value = 1.0
    m, n2, b = rig._new("earth"); t2 = n2.nodes.new("ShaderNodeTexCoord")
    def im(f, nc=False): t = n2.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(os.path.join(EARTH, f)); t.interpolation = "Cubic"; n2.links.new(t2.outputs["UV"], t.inputs["Vector"]); (setattr(t.image.colorspace_settings, "name", "Non-Color") if nc else None); return t
    D, N_, B = im("earth_day_4096.jpg"), im("earth_night_4096.jpg"), im("earth_bump_roughness_clouds_4096.jpg", True); sp = n2.nodes.new("ShaderNodeSeparateColor"); n2.links.new(B.outputs["Color"], sp.inputs[0])
    n2.links.new(rig._mix(n2, sp.outputs[2], D.outputs["Color"], (0.95, 0.97, 1.0)), b.inputs["Base Color"]); n2.links.new(rig._range(n2, sp.outputs[1], 0, 1, 0.32, 0.85), b.inputs["Roughness"]); n2.links.new(rig._bump(n2, sp.outputs[0], 0.5, 0.02), b.inputs["Normal"])
    geo = n2.nodes.new("ShaderNodeNewGeometry"); dot = n2.nodes.new("ShaderNodeVectorMath"); dot.operation = "DOT_PRODUCT"; n2.links.new(geo.outputs["Normal"], dot.inputs[0]); L = Vector((-0.72, -0.52, 0.46)).normalized(); dot.inputs[1].default_value = L
    n2.links.new(rig._mix(n2, 1.0, N_.outputs["Color"], rig._ramp(n2, rig._range(n2, dot.outputs["Value"], -0.12, 0.10, 1, 0), [(0, (0, 0, 0)), (1, (1.0, 0.80, 0.52))]), "MULTIPLY"), b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = 7.0
    ball(1.5, (0, 0, 0), m, 256, rot=(12, -10, 172))
    at = bpy.data.materials.new("atm"); at.use_nodes = True; n3 = at.node_tree; n3.nodes.remove(n3.nodes["Principled BSDF"]); lw = n3.nodes.new("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.5; rim = rig._ramp(n3, lw.outputs["Facing"], [(0.0, (0, 0, 0)), (0.30, (0.0, 0.0, 0.0)), (0.60, (0.42, 0.42, 0.42)), (0.74, (0.13, 0.13, 0.13)), (0.96, (0.0, 0.0, 0.0))])
    g3 = n3.nodes.new("ShaderNodeNewGeometry"); d3 = n3.nodes.new("ShaderNodeVectorMath"); d3.operation = "DOT_PRODUCT"; n3.links.new(g3.outputs["Normal"], d3.inputs[0]); d3.inputs[1].default_value = L; lit = rig._range(n3, d3.outputs["Value"], -0.35, 0.6, 0.12, 1.0); mm = n3.nodes.new("ShaderNodeMath"); mm.operation = "MULTIPLY"; n3.links.new(rim, mm.inputs[0]); n3.links.new(lit, mm.inputs[1])
    em = n3.nodes.new("ShaderNodeEmission"); em.inputs["Color"].default_value = (*lin("#6fb6ff"), 1); em.inputs["Strength"].default_value = 3.4; tr = n3.nodes.new("ShaderNodeBsdfTransparent"); mx = n3.nodes.new("ShaderNodeMixShader"); n3.links.new(mm.outputs[0], mx.inputs[0]); n3.links.new(tr.outputs[0], mx.inputs[1]); n3.links.new(em.outputs[0], mx.inputs[2]); n3.links.new(mx.outputs[0], n3.nodes["Material Output"].inputs[0])
    ball(1.62, (0, 0, 0), at, 128)
    for r, w, c, rot, st_ in ((1.98, 0.0075, "#7fe3ff", (64, 14, 0), 8), (2.26, 0.005, "#b79bff", (71, 6, 0), 6), (2.6, 0.0035, "#ff9ac0", (78, -4, 0), 5)):
        torus(r, w, (0, 0, 0), glow("r" + c, c, st_), rot, 256, 10)
        with group((0, 0, 0), rot): [ball(0.030, (r * math.cos(R(a)), r * math.sin(R(a)), 0), glow("n" + c, c, 18), 16) for a in ((-70, -128, 24) if r < 2 else (-50, -112) if r < 2.4 else (-88,))]
    light("SUN", tuple(L * 10), 5.2, (1.0, 0.96, 0.9), (0, 0, 0), 0.6)
    shot(s, 9.6, 1.0, (0, 0, 0), 62, None, sx=-0.16, tk=1.16, tsy=-0.09)

@scene
def sc_mercator(s):
    stage(s, "#0f4f55", env=0.32, depth=4.0, key=1.0); wash("#07202e", (-4, 0, 5), (-4, 6, 2), 700); wash("#f0b868", (3.8, 1.2, 3.6), (3.2, 6, 1.9), 480, spot=62)
    br = brass(); dk = mat("aged", (0.55, 0.36, 0.17), 0.32, 1.0, smudge=0.2); zc = 1.72
    with group((0, 0, zc), (0, 23.4, 14)):
        band(1.18, 0.13, 0.035, br, (90, 0, 0), ticks=72); band(1.13, 0.10, 0.03, br, (90, 0, 90), ticks=0); band(1.08, 0.16, 0.028, br, (0, 0, 0), ticks=72); band(1.04, 0.20, 0.022, dk, (23.4, 0, 0), ticks=36, tm=br)
        for la in (23.4, -23.4, 66.6, -66.6): rr = 1.12 * math.cos(R(la)); band(rr, 0.055, 0.022, br, loc=(0, 0, 1.12 * math.sin(R(la))))
        cyl(0.013, 2.7, (0, 0, 0), br, bevel=0); [ball(0.05, (0, 0, k * 1.35), br, 24) for k in (-1, 1)]
        ball(0.27, (0, 0, 0), glow("core", "#ffcf7d", 7.5), 64); ball(0.40, (0, 0, 0), mat("halo", (1.0, 0.93, 0.8), 0.02, trans=1.0, ior=1.25), 64)
        for q, a, r, c in ((0.62, 40, 0.055, "#6fd0c4"), (0.80, 200, 0.075, "#e98f5a"), (0.70, 300, 0.045, "#e9e3d5")): ball(r, (q * math.cos(R(a)), q * math.sin(R(a)), 0.02), mat("pl" + c, c, 0.25, coat=1.0), 32); torus(q, 0.004, (0, 0, 0.02), br, seg2=8)
    band(1.36, 0.14, 0.04, br, (0, 0, 0), (0, 0, zc), 72); [tube([(x * 1.33, y * 1.33, zc - 0.05), (x * 1.18, y * 1.18, zc - 0.85), (x * 0.55, y * 0.55, zc - 1.28), (0.1 * x, 0.1 * y, zc - 1.36)], 0.028, br) for x, y in ((1, 0), (-1, 0), (0, 1), (0, -1))]
    lathe([(0, 0), (0.62, 0), (0.64, 0.03), (0.6, 0.08), (0.46, 0.11), (0.2, 0.16), (0.09, 0.24), (0.12, 0.3), (0.09, 0.36), (0, 0.38)], wood("mw", "#2c160a", "#6e3f1f", 1.4, coat=0.8), smooth_iter=2)
    shot(s, 9.0, 2.35, (0, 0, 1.55), 62, 3.4, (0, -0.8, 1.7), tk=1.2)

@scene
def sc_home(s):
    stage(s, "#174b52", env=0.34, depth=4.2, key=1.1, warm=(1.0, 0.9, 0.76)); wash("#0a1c2e", (-5, 0, 5), (-4.6, 6, 2.2), 800); wash("#f0b060", (4.2, 1.4, 4), (3.8, 6, 2.1), 520, spot=66)
    pl, pr = os.path.join(TEX, "atl_l.png"), os.path.join(TEX, "atl_r.png")
    if not os.path.exists(pr): mercator_pages(pl, pr)
    w, hgt = 2.15, 2.75; cov = mat("cover", "#13343a", 0.5, coat=0.15, bump=0.2, bscale=260); edge = mat("edge", (0.95, 0.72, 0.36), 0.35, 0.85, bump=0.5, bscale=200)
    curve = lambda u: 0.05 + 0.27 * math.sin(math.pi * min(1, u * 1.15) ** 0.62) * (1 - u) ** 0.42 + 0.1 * (1 - u)
    with group((0.15, -0.55, 0), (0, 0, 7)):
        for sg, m in ((-1, image_mat("pl", pl, 0.7, sss=0.04)), (1, image_mat("pr", pr, 0.7, sss=0.04))):
            box((w + 0.12, hgt + 0.16, 0.05), (sg * (w + 0.12) / 2, 0, 0.025), cov, 0.012)
            sheet(lambda u, v, sg=sg: ((sg * (1 - u if sg < 0 else u)) * w * 0.985 + sg * 0.01, (v - 0.5) * hgt, curve(1 - u if sg < 0 else u) + 0.05), 60, 8, m)
            n = 28; V, Fc = [], []
            for i in range(n + 1):
                u = i / n; x = sg * u * w * 0.985 + sg * 0.01; z = curve(u) + 0.048
                for y in (-hgt / 2, hgt / 2): V += [(x, y, 0.05), (x, y, z)]
            for i in range(n): a, b = i * 4, (i + 1) * 4; Fc += [(a, b, b + 1, a + 1), (a + 2, a + 3, b + 3, b + 2)]
            e = n * 4; Fc += [(e, e + 2, e + 3, e + 1)]; mesh("edge", V, Fc, edge, smooth=False)
        st = steel(); br = brass()   # a pair of dividers walking across the chart
        with group((0.78, 0.12, 0.42), (0, 0, 28)):
            for sg in (-1, 1): tube([(0, 0, 1.12), (sg * 0.17, 0, 0.62), (sg * 0.30, 0, 0.22)], 0.034, br, smooth=False); cyl(0.024, 0.34, (sg * 0.345, 0, 0.09), st, (0, sg * -18, 0), bevel=0, r2=0.024, seg=20)
            cyl(0.075, 0.1, (0, 0, 1.13), br, (90, 0, 0)); cyl(0.03, 0.24, (0, 0, 1.3), br); ball(0.045, (0, 0, 1.43), br, 24)
    with group((1.35, 1.62, 0), (0, 0, -8), 1.16): desk_globe("#0f3f49", "#e0b25a", "#2a6a70", "home")
    with group((-1.75, 1.35, 0), (0, 0, 12)):
        for i, (c, a, t) in enumerate((("#6d2f35", 4, 0.3), ("#1d3a5a", -6, 0.26), ("#b78a45", 9, 0.22))):
            z = sum((0.3, 0.26, 0.22)[:i]); box((1.55 - i * 0.12, 1.1 - i * 0.06, t), (0, 0, z + t / 2), mat("bk%d" % i, c, 0.5, bump=0.25, bscale=200, coat=0.12), 0.025, (0, 0, a)); box((1.5 - i * 0.12, 1.06 - i * 0.06, t * 0.72), (0.045, -0.035, z + t / 2), mat("pg", "#e9dcc0", 0.8, bump=0.3, bscale=260), 0.008, (0, 0, a))
        with group((0.05, 0, 0.78)):   # a brass compass on the books
            lathe([(0, 0), (0.36, 0), (0.38, 0.03), (0.38, 0.12), (0.35, 0.15), (0.32, 0.13), (0, 0.11)], br, smooth_iter=1); disc(0.32, (0, 0, 0.118), mat("cdial", "#f2ead6", 0.5)); [box((0.008, 0.05 if k % 3 else 0.09, 0.004), (0.27 * math.sin(R(k * 15)), 0.27 * math.cos(R(k * 15)), 0.122), mat("cink", "#3a2a1c", 0.5), 0, (0, 0, -k * 15)) for k in range(24)]
            mesh("n1", [(0, 0.25, 0), (0.035, 0, 0), (-0.035, 0, 0)], [(0, 2, 1)], mat("nr", "#a8322c", 0.35, coat=0.6), (0, 0, 0.135), (0, 0, 32)); mesh("n2", [(0, -0.25, 0), (-0.035, 0, 0), (0.035, 0, 0)], [(0, 2, 1)], mat("nw", "#26343c", 0.35, coat=0.6), (0, 0, 0.135), (0, 0, 32))
    shot(s, 9.6, 3.9, (0.2, 0.35, 0.85), 58, 4.4, (0.3, -0.2, 0.8), sx=-0.13, tk=1.3, tsy=-0.10)

@scene
def sc_hub(s):
    """a reference library's card cabinet: every drawer holds a set of numbers, and one stands open with its glass data plates"""
    stage(s, "#3b5230", env=0.34, depth=4.4, key=1.3, warm=(1.0, 0.9, 0.74)); wash("#0c1710", (-5, 0, 5), (-4.6, 6, 2.2), 900); wash("#cfe07c", (4.0, 1.0, 4.4), (2.4, 6, 2.4), 760, spot=72)
    br, wd, dk = brass(), wood("cab", "#3a1f0d", "#8c5a2b", 1.5, coat=0.55), wood("cabd", "#2a1509", "#6b4220", 1.8, coat=0.4); iv = mat("card", "#f2ead6", 0.7); ink = mat("cink2", "#2b2a24", 0.6); green = mat("shade", (0.05, 0.42, 0.20), 0.08, trans=0.55, ior=1.5, coat=1.0)
    W, H, Dp, nx, nz = 3.3, 1.72, 1.15, 5, 4; dw, dh = (W - 0.16) / nx, (H - 0.16) / nz; rnd = random.Random(7)
    def front(x, y, z):
        box((dw - 0.035, 0.05, dh - 0.035), (x, y, z), wd, 0.012); fw, fh, t = 0.30, 0.125, 0.012; zc = z + 0.055
        for a, b, c, d in ((fw, t, 0, fh / 2), (fw, t, 0, -fh / 2), (t, fh, -fw / 2, 0), (t, fh, fw / 2, 0)): box((a + t, 0.018, b), (x + c, y - 0.032, zc + d), br, 0.004)
        box((fw - 0.01, 0.006, fh - 0.01), (x, y - 0.029, zc), iv, 0); [box((rnd.uniform(0.08, 0.19), 0.003, 0.009), (x - 0.02, y - 0.034, zc + 0.022 - k * 0.026), ink, 0) for k in range(3)]
        ball(0.038, (x, y - 0.075, z - 0.105), br, 32); cyl(0.014, 0.06, (x, y - 0.045, z - 0.105), br, (90, 0, 0), bevel=0, seg=24)
    with group((0.42, 0.9, 0.16), (0, 0, -19)):
        box((W + 0.1, Dp + 0.06, 0.14), (0, 0, 0.0), dk, 0.03); box((W, 0.06, H), (0, Dp / 2 - 0.03, H / 2 + 0.06), dk, 0.01)
        for x in (-W / 2 + 0.03, W / 2 - 0.03): box((0.07, Dp, H), (x, 0, H / 2 + 0.06), dk, 0.015)
        for i in range(nz + 1): box((W - 0.06, Dp - 0.05, 0.028), (0, 0, 0.13 + i * dh), dk, 0.004)
        for i in range(nx + 1): box((0.028, Dp - 0.05, H - 0.1), (-W / 2 + 0.08 + i * dw, 0, H / 2 + 0.06), dk, 0.004)
        box((W + 0.18, Dp + 0.14, 0.09), (0, 0, H + 0.12), wd, 0.03)
        for x in (-W / 2 + 0.2, W / 2 - 0.2):
            for y in (-Dp / 2 + 0.16, Dp / 2 - 0.16): lathe([(0, -0.16), (0.05, -0.16), (0.08, -0.1), (0.07, -0.05), (0, -0.05)], br, (x, y, 0.0))
        op = {(1, 2): 1.0, (3, 3): 0.14, (3, 1): 0.30}
        for i in range(nx):
            for j in range(nz):
                x, z, o = -W / 2 + 0.08 + (i + 0.5) * dw, 0.13 + (j + 0.5) * dh, op.get((i, j), 0); y = -Dp / 2 - o; front(x, y, z)
                if o:
                    for sx in (-1, 1): box((0.02, o + 0.1, dh * 0.62), (x + sx * (dw / 2 - 0.045), y + o / 2, z - 0.06), wd, 0.004)
                    box((dw - 0.09, o + 0.1, 0.02), (x, y + o / 2, z - dh / 2 + 0.05), wd, 0.002)
                    if o < 0.5: [box((dw - 0.13, 0.008, dh * 0.6 + 0.05 * (k % 4 == 0)), (x, y + 0.05 + k * 0.022, z - 0.03), iv, 0) for k in range(int(o / 0.024))]
        # the open drawer: five glass plates, each engraved with a different kind of chart
        x0, z0 = -W / 2 + 0.08 + 1.5 * dw, 0.13 + 2.5 * dh; pw, ph = dw - 0.11, 0.74; pane = glass("pane", (0.86, 1.0, 0.86), 0.01, 1.45)
        for k in range(5):
            y = -Dp / 2 - 0.90 + k * 0.205; up = z0 - dh / 2 + 0.07 + ph / 2 + 0.13 * k; col = ("#d9f58c", "#ffd27a", "#8ff0c4", "#d9f58c", "#ffb58a", "#a9e8ff", "#d9f58c")[k]; g = glow("pl%d" % k, col, 3.6 if k == 0 else 2.6)
            with group((x0, y, up), (-6, 0, 0)):
                box((pw, 0.018, ph), (0, 0, 0), pane, 0.006); L, B = -pw / 2 + 0.05, -ph / 2 + 0.30; ww, hh = pw - 0.1, ph - 0.37
                if k in (0, 3): tube([(L + ww * q / 9, -0.014, B + hh * v) for q, v in enumerate((0.18, 0.3, 0.22, 0.42, 0.36, 0.58, 0.5, 0.74, 0.68, 0.95))], 0.0085, g, smooth=True); [box((ww, 0.002, 0.003), (0, -0.012, B + hh * q), g, 0) for q in (0, 0.5)]
                elif k in (1, 5): [box((ww / 9, 0.004, hh * v), (L + ww * (q + 0.5) / 7, -0.012, B + hh * v / 2), g, 0) for q, v in enumerate((0.35, 0.55, 0.45, 0.72, 0.62, 0.86, 1.0))]
                elif k in (2, 6): [ball(0.013, (L + ww * a, -0.012, B + hh * b), g, 12) for a, b in ((0.08, 0.12), (0.2, 0.34), (0.3, 0.2), (0.42, 0.5), (0.5, 0.38), (0.62, 0.66), (0.72, 0.55), (0.82, 0.84), (0.94, 0.78))]
                else: [tube([(L + ww * (0.5 + r * math.cos(a / 24 * 2 * math.pi) * 0.5), -0.013, B + hh * (0.5 + r * math.sin(a / 24 * 2 * math.pi) * 0.5)) for a in range(24)], 0.005, g, cyclic=True) for r in (1.0, 0.66, 0.33)]
        # a banker's lamp on top, lit
        with group((0.95, 0.05, H + 0.165), (0, 0, 20)):
            lathe([(0, 0), (0.26, 0), (0.27, 0.025), (0.22, 0.05), (0.07, 0.08), (0.035, 0.14), (0, 0.14)], br, smooth_iter=1); cyl(0.024, 0.62, (0, 0, 0.42), br); ball(0.045, (0, 0, 0.75), br, 32)
            for sx in (-1, 1): tube([(sx * 0.03, 0, 0.72), (sx * 0.2, 0, 0.74), (sx * 0.36, 0, 0.66), (sx * 0.38, 0, 0.56)], 0.013, br)
            n, V, Fc = 40, [], []
            for i in range(n + 1):
                a = math.pi * i / n
                for x in (-0.46, 0.46): V.append((x, -0.17 * math.cos(a), 0.50 + 0.17 * math.sin(a)))
            for i in range(n): Fc.append((2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2))
            o = mesh("shade", V, Fc, green); m_ = o.modifiers.new("t", "SOLIDIFY"); m_.thickness = 0.014
            for x in (-0.46, 0.46): torus(0.17, 0.010, (x, 0, 0.50), br, (0, 90, 0), seg2=10)
            cyl(0.03, 0.62, (0, 0, 0.545), glow("bulb", "#ffe2a6", 16), (0, 90, 0), bevel=0)
        light("AREA", (0.95, -0.02, H + 0.60), 16, (1.0, 0.83, 0.55), (0.95, -0.1, H), 0.4)
        # beside the lamp: a brass magnifier over a short stack of plates
        with group((-0.75, -0.1, H + 0.165), (0, 0, -12)):
            for k in range(4): box((0.78, 0.52, 0.02), (0.01 * (k % 2), 0.012 * k, 0.014 + k * 0.026), pane, 0.006, (0, 0, 3 * (k - 1)))
            with group((0.10, -0.05, 0.16), (0, 9, 30)): torus(0.235, 0.022, (0, 0, 0), br); ball(0.225, (0, 0, 0), glass("lens", (1, 1, 1), 0.0, 1.35), 48, (1, 1, 0.12)); cyl(0.03, 0.42, (0.47, 0, 0), dk, (0, 90, 0)); cyl(0.034, 0.06, (0.27, 0, 0), br, (0, 90, 0))
    light("AREA", (-2.6, -4.2, 3.4), 90, (0.86, 1.0, 0.84), (-0.4, -0.4, 1.3), 1.6)
    shot(s, 10.0, 2.9, (0.2, 0.2, 1.36), 60, 4.6, (-0.2, -0.6, 1.4), sx=-0.17, tk=1.12, tsy=-0.17)

# ------------------------------------------------------------------ Learn: a dictionary, a projector and a film of charts
def learn_font(kind, size):
    """the site's own typefaces, unpacked from its web fonts"""
    p = os.path.join(TEX, kind + ".ttf")
    if not os.path.exists(p):
        from fontTools.ttLib import TTFont
        f = TTFont(os.path.join(HERE, "..", "..", "..", "kit", "fonts", kind + ".woff2")); f.flavor = None; f.save(p)
    f = ImageFont.truetype(p, size)
    return f

def dictionary_pages(pl, pr, W=1900):
    """two pages of the Atlas glossary as it stands today, set in two columns"""
    T = json.load(open(os.path.join(HERE, "..", "..", "..", "kit", "glossary.json")))["t"]; T = sorted(((t[0], t[4]) for t in T), key=lambda t: t[0].lower())
    H = int(W * 1.30); hd, tx, big, sm = learn_font("source-serif-4", 40), learn_font("source-serif-4", 32), learn_font("libre-caslon-condensed", 92), learn_font("public-sans", 27)
    start = next(i for i, t in enumerate(T) if t[0].startswith("Inflation")) - 17
    for path, side in ((pl, 0), (pr, 1)):
        im = Image.new("RGB", (W, H), "#e4d9c2"); d = ImageDraw.Draw(im); m, g = int(W * 0.09), int(W * 0.05); cw = (W - 2 * m - g) // 2; d.line((m, 190, W - m, 190), fill="#3b332a", width=4)
        d.text((m, 108) if side == 0 else (W - m, 108), T[start][0], font=hd, fill="#2b241d", anchor="ls" if side == 0 else "rs"); d.text((W // 2, H - 70), str(412 + side), font=sm, fill="#5d5346", anchor="ms")
        for c in range(2):
            x, y = m + c * (cw + g), 262
            if c: d.line((x - g // 2, 230, x - g // 2, H - 170), fill="#cdbfa6", width=2)
            while y < H - 230 and start < len(T):
                n, t = T[start]; start += 1; first = side == 1 and c == 0 and y == 262
                if first: n, t = next(q for q in T if q[0] == "Inflation"); d.text((x, y + 66), n, font=big, fill="#1c1712", anchor="ls"); y += 104
                else: d.text((x, y), n if d.textlength(n, font=hd) <= cw else {"Integrated Food Security Phase Classification": "IPC food security scale"}.get(n, n.split(" (")[0][:30]), font=hd, fill="#1c1712"); y += 50
                line = ""
                for w in t.split():
                    q = (line + " " + w).strip()
                    if d.textlength(q, font=tx) > cw: d.text((x, y), line, font=tx, fill="#1d1813"); y += 41; line = w
                    else: line = q
                    if y > H - 190: break
                if y <= H - 190: d.text((x, y), line, font=tx, fill="#1d1813")
                y += 66
        im.save(path)

def chart_film(path, n=16, w=300, h=330):
    """a strip of film: every frame holds a small chart, lit from behind"""
    im = Image.new("RGB", (n * w, h), "#0b0a09"); d = ImageDraw.Draw(im); rnd = random.Random(5); INKS = ("#ffd9a0", "#bfe3f2", "#f3efe4", "#c9e6c4")
    for i in range(n):
        x0 = i * w; [d.rounded_rectangle((x0 + 18 + k * 75, y, x0 + 18 + k * 75 + 40, y + 26), 7, fill="#cfc6b4") for k in range(4) for y in (10, h - 36)]
        a, b, c, e = x0 + 14, 50, x0 + w - 14, h - 50; d.rounded_rectangle((a, b, c, e), 12, fill="#26303c"); ink = INKS[i % 4]; k = i % 8; ww, hh = c - a - 44, e - b - 50; X, Y = lambda t: a + 22 + t * ww, lambda v: e - 24 - v * hh
        if k in (0, 5):
            v = 0.2 if k == 0 else 0.8; P = []
            for q in range(15): v = min(0.96, max(0.05, v + rnd.uniform(-0.1, 0.17) * (1 if k == 0 else -1))); P.append((X(q / 14), Y(v)))
            d.line(P, fill=ink, width=9, joint="curve"); d.ellipse((P[-1][0] - 11, P[-1][1] - 11, P[-1][0] + 11, P[-1][1] + 11), fill="#ffffff")
        elif k in (1, 6): [d.rounded_rectangle((X(q / 6) + 3, Y((0.25, 0.42, 0.36, 0.62, 0.78, 0.98)[q] if k == 1 else (0.9, 0.7, 0.74, 0.5, 0.4, 0.3)[q]), X((q + 1) / 6) - 3, Y(0)), 5, fill=ink) for q in range(6)]
        elif k == 2: r = hh * 0.5; cx, cy = X(0.5), Y(0.5); d.ellipse((cx - r, cy - r, cx + r, cy + r), outline=ink, width=8); [d.ellipse((cx - r * f, cy - r, cx + r * f, cy + r), outline=ink, width=5) for f in (0.45,)]; [d.line((cx - r * 0.95, cy + g * r, cx + r * 0.95, cy + g * r), fill=ink, width=5) for g in (-0.4, 0, 0.4)]
        elif k == 3:
            for q in range(16): u = q / 15; v = min(0.98, max(0.03, u * 0.85 + rnd.uniform(-0.13, 0.17))); d.ellipse((X(u) - 9, Y(v) - 9, X(u) + 9, Y(v) + 9), fill=ink)
        elif k == 4: r = hh * 0.52; cx, cy = X(0.5), Y(0.5); d.pieslice((cx - r, cy - r, cx + r, cy + r), -90, 130, fill=ink); d.pieslice((cx - r, cy - r, cx + r, cy + r), 134, 214, fill="#7f93aa"); d.pieslice((cx - r, cy - r, cx + r, cy + r), 218, 266, fill="#e2b67e")
        else: d.polygon([(X(q / 40), Y(math.exp(-((q / 40 - 0.5) / 0.17) ** 2 / 2) * 0.95)) for q in range(41)] + [(X(1), Y(0)), (X(0), Y(0))], fill=ink)
    im.save(path)

def beam_mat(color="#ffdcaa", k=0.34):
    """light in dusty air: bright by the lens, gone at the far end, soft at the sides"""
    m = bpy.data.materials.new("beam"); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear(); N, L = nt.nodes.new, nt.links.new; out, mx, tr, em = N("ShaderNodeOutputMaterial"), N("ShaderNodeMixShader"), N("ShaderNodeBsdfTransparent"), N("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*lin(color), 1); em.inputs["Strength"].default_value = 1.0; uv, sp, lw = N("ShaderNodeTexCoord"), N("ShaderNodeSeparateXYZ"), N("ShaderNodeLayerWeight"); lw.inputs["Blend"].default_value = 0.5; L(uv.outputs["UV"], sp.inputs[0])
    a, b, c, e = (N("ShaderNodeMath") for _ in range(4)); a.operation = "POWER"; b.operation = "SUBTRACT"; c.operation = "POWER"; e.operation = "MULTIPLY"; b.inputs[0].default_value = 1.0; L(lw.outputs["Facing"], b.inputs[1]); L(b.outputs[0], c.inputs[0]); c.inputs[1].default_value = 2.1
    L(sp.outputs[0], a.inputs[0]); a.inputs[1].default_value = 2.6; L(a.outputs[0], e.inputs[0]); L(c.outputs[0], e.inputs[1]); f = N("ShaderNodeMath"); f.operation = "MULTIPLY"; f.inputs[1].default_value = k; L(e.outputs[0], f.inputs[0]); L(f.outputs[0], mx.inputs[0]); L(tr.outputs[0], mx.inputs[1]); L(em.outputs[0], mx.inputs[2]); L(mx.outputs[0], out.inputs[0]); return m

@scene
def sc_learn(s):
    """learning, old and new: an open dictionary under a magnifier, and a projector throwing a film of charts"""
    stage(s, "#22364a", env=0.34, depth=4.4, key=1.05, warm=(1.0, 0.92, 0.8)); wash("#0b1726", (-5, 0, 5), (-4.6, 6, 2.2), 760); wash("#e8b873", (4.2, 1.2, 4.2), (3.4, 6, 2.2), 520, spot=68)
    br, gm, st = brass(), mat("body", (0.045, 0.06, 0.075), 0.34, 0.55, coat=0.5, bump=0.12, bscale=320), steel(); dk = mat("filmpack", "#17110d", 0.32, coat=0.6, bump=0.05, bscale=500); rub = mat("rub", "#121417", 0.6)
    pl, pr, fl = (os.path.join(TEX, f) for f in ("dict_l.png", "dict_r.png", "film.png"))
    if not os.path.exists(pr): dictionary_pages(pl, pr)
    if not os.path.exists(fl): chart_film(fl)
    # books under the projector
    with group((0.95, 0.95, 0), (0, 0, 13)):
        for i, (c, a, t) in enumerate((("#5a2a30", 3, 0.30), ("#1f3a58", -4, 0.25))):
            z = (0, 0.30)[i]; box((2.05 - i * 0.14, 1.35 - i * 0.08, t), (0, 0, z + t / 2), mat("lb%d" % i, c, 0.5, bump=0.25, bscale=200, coat=0.12), 0.025, (0, 0, a)); box((2.0 - i * 0.14, 1.31 - i * 0.08, t * 0.74), (0.045, -0.035, z + t / 2), mat("lpg", "#e9dcc0", 0.8, bump=0.3, bscale=260), 0.008, (0, 0, a))
            [box((0.018, 1.352 - i * 0.08, t + 0.004), (q * (1 - i * 0.07), 0, z + t / 2), br, 0.004, (0, 0, a)) for q in (-0.72, -0.62)]
        # the projector: a cast body, a lamp house with fins, two reels on arms, and a brass lens
        with group((0.02, 0, 0.55), (0, 0, 9)):
            box((1.18, 0.60, 0.09), (0.06, 0, 0.055), gm, 0.03); [cyl(0.055, 0.05, (x, y, 0.0), rub) for x in (-0.44, 0.56) for y in (-0.22, 0.22)]
            box((0.62, 0.46, 0.74), (-0.10, 0, 0.47), gm, 0.055); box((0.44, 0.42, 0.58), (0.42, 0, 0.40), gm, 0.05); [box((0.36, 0.45, 0.014), (0.42, 0, 0.26 + k * 0.055), st, 0.004) for k in range(6)]
            cyl(0.115, 0.16, (0.42, 0, 0.76), gm, bevel=0.02); cyl(0.135, 0.03, (0.42, 0, 0.85), br)
            box((0.48, 0.016, 0.56), (-0.10, -0.236, 0.47), mat("door", (0.075, 0.095, 0.115), 0.26, 0.6, coat=0.6), 0.03); torus(0.13, 0.012, (-0.02, -0.25, 0.52), br, (90, 0, 0)); cyl(0.115, 0.02, (-0.02, -0.246, 0.52), glass("port", (1, 0.9, 0.72), 0.0, 1.35), (90, 0, 0)); ball(0.05, (-0.02, -0.21, 0.52), glow("lamp", "#ffcf8a", 9), 24)
            for x, z, r in ((-0.28, 0.24, 0.045), (0.08, 0.24, 0.035), (-0.28, 0.72, 0.03)): cyl(r, 0.05, (x, -0.262, z), br, (90, 0, 0)); cyl(r * 0.5, 0.075, (x, -0.27, z), st, (90, 0, 0))
            with group((0, 0, 0)):   # the lens, pointing left
                zl = 0.50; cyl(0.150, 0.10, (-0.45, 0, zl), gm, (0, 90, 0), bevel=0.012); cyl(0.128, 0.16, (-0.56, 0, zl), br, (0, 90, 0), bevel=0.01); [cyl(0.134, 0.010, (-0.51 - k * 0.026, 0, zl), br, (0, 90, 0), bevel=0.003) for k in range(4)]; cyl(0.146, 0.10, (-0.69, 0, zl), br, (0, 90, 0), bevel=0.012); torus(0.134, 0.016, (-0.745, 0, zl), br, (0, 90, 0)); ball(0.128, (-0.725, 0, zl), glass("front", (1, 0.97, 0.9), 0.0, 1.45), 48, (0.34, 1, 1)); cyl(0.095, 0.01, (-0.69, 0, zl), glow("gate", "#ffe0ae", 14), (0, 90, 0), bevel=0)
            for x, z, sg in ((-0.42, 1.52, -1), (0.62, 1.44, 1)):   # arms and reels
                tube([(-0.16 if sg < 0 else 0.02, 0.10, 0.80), (x * 0.82, 0.10, 1.12), (x, 0.10, z)], 0.040, gm); cyl(0.035, 0.30, (x, 0.0, z), br, (90, 0, 0)); ball(0.045, (x, -0.17, z), br, 32)
                with group((x, 0, z), (0, 18 if sg < 0 else 41, 0)):
                    cyl(0.42 if sg < 0 else 0.30, 0.085, (0, -0.02, 0), dk, (90, 0, 0), bevel=0.004, seg=120); [torus((0.42 if sg < 0 else 0.30) * f, 0.0016, (0, -0.0635, 0), st, (90, 0, 0), seg=96, seg2=6) for f in (0.55, 0.62, 0.70, 0.78, 0.86, 0.94)]
                    for y in (-0.085, 0.045):
                        torus(0.50, 0.018, (0, y, 0), st, (90, 0, 0)); torus(0.13, 0.014, (0, y, 0), st, (90, 0, 0)); cyl(0.10, 0.012, (0, y, 0), st, (90, 0, 0), bevel=0.002)
                        for k in range(5): a = R(k * 72); box((0.40, 0.012, 0.115), (0.31 * math.cos(a), y, 0.31 * math.sin(a)), st, 0.004, (0, -k * 72, 0))
        # the beam
        V, F, U = [], [], []; n = 48; L0, L1 = -0.76, -5.6
        with group((0.02, 0, 0.55), (0, 0, 9)):
            for j in range(9):
                f = j / 8; r = 0.10 + 0.98 * f; x = L0 + (L1 - L0) * f
                for i in range(n + 1): a = 2 * math.pi * i / n; V.append((x, r * math.cos(a), 0.50 + r * math.sin(a) + 0.10 * f)); U.append(1 - f)
            F = [(j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i) for j in range(8) for i in range(n)]; o = mesh("beam", V, F, beam_mat()); uv = o.data.uv_layers.new(name="u"); [setattr(uv.data[l.index], "uv", (U[l.vertex_index], 0.5)) for l in o.data.loops]
            for a in ("visible_glossy", "visible_shadow", "visible_diffuse"): setattr(o, a, False)
    # the film, unrolled on its edge across the table
    film = image_mat("film", fl, 0.22, coat=0.5, emit=0.75, extension="REPEAT"); P = [(2.75, 0.75), (2.86, -0.25), (2.42, -0.95), (1.86, -0.78), (1.38, -0.72), (0.98, -1.18), (0.56, -1.62), (0.42, -1.98)]; Q = []
    for i in range(len(P) - 1):
        p0, p1, p2, p3 = P[max(0, i - 1)], P[i], P[i + 1], P[min(len(P) - 1, i + 2)]
        for q in range(24): t = q / 24; Q.append(tuple(0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t ** 3) for k in (0, 1)))
    Q.append(P[-1]); ln = [0]; [ln.append(ln[-1] + math.dist(Q[i], Q[i + 1])) for i in range(len(Q) - 1)]
    def at(u):
        d_ = u * ln[-1]; i = min(len(ln) - 2, max(0, next((k for k, v in enumerate(ln) if v >= d_), 1) - 1)); f = (d_ - ln[i]) / max(1e-6, ln[i + 1] - ln[i]); return Q[i][0] + (Q[i + 1][0] - Q[i][0]) * f, Q[i][1] + (Q[i + 1][1] - Q[i][1]) * f
    o = sheet(lambda u, v: (*at(1 - u), 0.012 + v * 0.40), 220, 2, film); fr = ln[-1] / (0.40 * 300 / 330) / 16   # square frames, however long the strip is
    for l in o.data.uv_layers.active.data: l.uv = (l.uv[0] * fr, l.uv[1])
    # the dictionary, open at the word on every front page
    w, hgt = 1.22, 1.62; cov = mat("dcov", "#3b1f22", 0.5, coat=0.2, bump=0.2, bscale=260); edge = mat("dedge", (0.93, 0.80, 0.58), 0.5, 0.2, bump=0.6, bscale=240); curve = lambda u: 0.07 + 0.20 * math.sin(math.pi * min(1, u * 1.15) ** 0.62) * (1 - u) ** 0.42 + 0.11 * (1 - u)
    with group((-0.98, -0.72, 0), (0, 0, -9)):
        for sg, m in ((-1, image_mat("dl", pl, 0.7, sss=0.04)), (1, image_mat("dr", pr, 0.7, sss=0.04))):
            box((w + 0.07, hgt + 0.11, 0.04), (sg * (w + 0.07) / 2, 0, 0.02), cov, 0.01); sheet(lambda u, v, sg=sg: ((sg * (1 - u if sg < 0 else u)) * w * 0.985 + sg * 0.006, (v - 0.5) * hgt, curve(1 - u if sg < 0 else u) + 0.04), 60, 8, m); n = 28; V, Fc = [], []
            for i in range(n + 1):
                u = i / n; x = sg * u * w * 0.985 + sg * 0.006; z = curve(u) + 0.038
                for y in (-hgt / 2, hgt / 2): V += [(x, y, 0.04), (x, y, z)]
            for i in range(n): a, b = i * 4, (i + 1) * 4; Fc += [(a, b, b + 1, a + 1), (a + 2, a + 3, b + 3, b + 2)]
            e = n * 4; Fc += [(e, e + 2, e + 3, e + 1)]; mesh("dedge", V, Fc, edge, smooth=False)
        with group((0.40, 0.52, 0.40), (6, 5, -52)): torus(0.255, 0.024, (0, 0, 0), br); ball(0.243, (0, 0, 0), glass("lens2", (1, 1, 1), 0.0, 1.38), 64, (1, 1, 0.13)); cyl(0.030, 0.13, (0.33, 0, 0), br, (0, 90, 0)); cyl(0.036, 0.52, (0.64, 0, 0), wood("mh", "#2c160a", "#6e3f1f", 1.4, coat=0.8), (0, 90, 0)); ball(0.042, (0.91, 0, 0), br, 32)
    light("AREA", (-2.4, -3.8, 3.6), 120, (1.0, 0.95, 0.86), (-0.9, -0.7, 0.2), 1.4); light("SPOT", (-0.2, -3.0, 3.2), 160, (1.0, 0.93, 0.82), (0.9, 0.7, 1.4), 0.7, 46, 1.0)
    shot(s, 9.9, 4.5, (0.30, 0.1, 0.92), 60, 5.0, (0.3, -0.5, 0.9), sx=-0.15, tk=1.34, tsx=-0.025, tsy=-0.13)

def sc_icon(s):
    """the app icon: a globe with gold continents inside a brass meridian ring, alone on deep teal (kept out of the picture set)"""
    stage(s, "#0f4650", env=0.36, depth=5.0, key=1.15, warm=(1.0, 0.92, 0.8)); wash("#0a2a3c", (-4, 0, 5), (-3.5, 6, 2.4), 900, 2.0); wash("#38b7a6", (3.6, 1, 4.2), (2.6, 6, 2.6), 620, 2.0, 70)
    msk = os.path.join(TEX, "icon_m.png"); a = tex("icon_w.png", lambda p: world_png(p, "#0d5357", "#ffd685", "#3fa79c", msk, grid=30, lw=9)); zc = 2.4; br = brass()
    with group((0, 0, zc), (0, 23.4, 0)):
        ball(1.0, (0, 0, 0), image_mat("mapicon", a, 0.24, 0.5, msk, extension="REPEAT"), 192, rot=(0, 0, -76))
        for k in (-1, 1): cyl(0.045, 0.2, (0, 0, k * 1.07), br); ball(0.085, (0, 0, k * 1.2), br, 32)
    with group((0, 0, zc), (90, 0, 0)): o = torus(1.17, 0.052, (0, 0, 0), br); o.scale = (1, 1, 1.5)
    light("AREA", (-1.6, -6.5, zc + 3.4), 260, (1.0, 0.95, 0.86), (0, 0, zc), 3.2); light("AREA", (2.8, -5.0, zc - 0.6), 90, (0.72, 0.95, 1.0), (0, 0, zc), 2.4)
    camera(s, (0, -9.2, zc + 1.1), (0, 0, zc), 106, 5.6, (0, -0.95, zc), (0, 0))

def build(name, scale, samples, shape):
    SHAPE[0] = shape
    if name == "icon": s = reset(int(1024 * scale), int(1024 * scale), samples); sc_icon(s); rig.link_strips(s); return s
    w, h = (1600, 1000) if shape == "wide" else (960, 1440); s = reset(int(w * scale), int(h * scale), samples); SCENES[name](s); rig.link_strips(s); return s

if __name__ == "__main__":
    out, scale, samples, shapes, only = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5:]
    TEX = os.path.join(out, "_tex"); os.makedirs(TEX, exist_ok=True)
    for sh in (("wide", "tall") if shapes == "both" else (shapes,)):
        for n in (only or list(SCENES)):
            dst = os.path.join(out, f"{n}-{sh}.png")
            if os.environ.get("SKIP") and os.path.exists(dst): continue
            t = time.time()
            try: s = build(n, scale, samples, sh); t1 = time.time(); render(s, dst); print(f"DONE {n} {sh} build {t1 - t:.0f}s render {time.time() - t1:.0f}s", flush=True)
            except Exception as e: import traceback; traceback.print_exc(); print("FAIL", n, sh, e, flush=True)
