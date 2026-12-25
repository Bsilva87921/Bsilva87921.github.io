"""The still lifes: one object (or small group) per game, each on a seamless sweep in its subject's colour, plus the
Today picture that gathers them on one table, and the app icon. Objects are functions built at the origin, standing on
z = 0 and facing the camera at -Y, so the big picture can place them again.
Usage: python scenes.py <out_dir> <width> <samples> [names...]"""
import math, os, random, sys, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rig import *
import rig
import textures as T

# every still life is shot twice in the same studio: on warm stone for the light themes, on deep ink for the dark one
BACK = dict(day="#bbafa0", night="#1e2a3c"); MODE = ["night"]
class _Back(dict):
    def __missing__(self, k): return BACK[MODE[0]]
COL = _Back()
def day(a, b): return a if MODE[0] == "day" else b
TEX = None
def tex(name, fn, *a, **k):
    p = os.path.join(TEX, name)
    if not os.path.exists(p): fn(p, *a, **k)
    return p


# ================================================================== the objects
def memory_board(rows=3, cols=4, lit=((0, 1), (1, 2), (2, 0), (1, 0), (0, 3))):
    """frosted glass tiles on a dark tray, some lit from within; lies in the XY plane, facing +Z"""
    s, g = 0.56, 0.085; W, H = cols * (s + g) + g, rows * (s + g) + g
    box((W + 0.16, H + 0.16, 0.16), (0, 0, -0.08), gunmetal(), 0.07)
    for r in range(rows):
        for c in range(cols):
            x, y = (c - (cols - 1) / 2) * (s + g), ((rows - 1) / 2 - r) * (s + g); on = (r, c) in lit
            if on:
                disc(s * 0.36, (x, y, 0.02), glow("lit", "#ff9a2e", 7.0))
                box((s, s, 0.2), (x, y, 0.125), mat("lit_tile", "#ffcf8a", 0.3, trans=0.88, coat=1.0, emit="#ff9a2e", estr=0.42), 0.085)
            else: box((s, s, 0.17), (x, y, 0.11), mat("dim_tile", "#9db1d0", 0.3, trans=0.72, coat=1.0, emit=NAVY, estr=0.12), 0.085)

def stopwatch():
    """a brass and chrome stopwatch, standing on its edge, facing -Y; about 2.5 tall"""
    with group((0, 0, 1.08), (90, 0, 0)):
        lathe([(0, -0.2), (0.86, -0.2), (0.98, -0.15), (1.04, -0.05), (1.04, 0.07), (0.99, 0.15), (0.93, 0.19), (0.885, 0.17), (0.88, 0.1), (0, 0.1)], chrome(), smooth_iter=1)
        torus(0.955, 0.055, (0, 0, 0.165), brass())
        disc(0.9, (0, 0, 0.115), image_mat("dial", tex("dial.png", T.dial), 0.45))
        cyl(0.045, 0.06, (0, 0, 0.15), brass())
        box((0.028, 0.98, 0.012), (0.0, 0.27, 0.165), mat("sweep_hand", "#b8202e", 0.3, coat=0.8), 0.005).rotation_euler = (0, 0, 0)
        with group((0, -0.306, 0.135)): box((0.014, 0.14, 0.008), (0.03, 0.045, 0), mat("sweep_hand", "#b8202e", 0.3), 0.003, (0, 0, -35))
        ball(1.0, (0, 0, 0.10), mat("crystal", (1, 1, 1), 0.0, trans=1.0, ior=1.18, alpha=0.35), scale=(0.9, 0.9, 0.2))
        cyl(0.1, 0.2, (0, 1.12, 0), chrome(), (90, 0, 0)); cyl(0.17, 0.2, (0, 1.3, 0), brass(), (90, 0, 0), 0.03)
        for i in range(24):
            a = 2 * math.pi * i / 24; cyl(0.014, 0.18, (0.17 * math.cos(a), 1.3, 0.17 * math.sin(a)), brass(), (90, 0, 0), 0)
        torus(0.27, 0.035, (0, 1.36, 0), chrome(), (0, 0, 0))
        for sx in (-1, 1):
            with group((0, 0, 0), (0, 0, -38 * sx)): cyl(0.075, 0.16, (0, 1.1, 0), chrome(), (90, 0, 0), 0.015); cyl(0.105, 0.09, (0, 1.2, 0), brass(), (90, 0, 0), 0.02)

def target_board():
    """painted wooden rings with a brass dart in the middle, facing -Y, standing on the table"""
    cols = [BONE, NAVY, BONE, CLAY, OCHRE]
    with group((0, 0, 1.13), (90, 0, 0)):
        for i, (r, c) in enumerate(zip((1.08, 0.86, 0.64, 0.42, 0.19), cols)):
            z = 0.05 * i; cyl(r, 0.14, (0, 0, z), mat("ring%d" % i, c, 0.42, coat=0.5, bump=0.05, bscale=18) if i < 4 else gold(), bevel=0.014, seg=128)
        torus(1.085, 0.03, (0, 0, 0.02), brass())
        with group((0.0, 0.0, 0.27), (-34, 34, 0)):
            lathe([(0, -0.1), (0.012, -0.08), (0.03, 0.12), (0.062, 0.2), (0.066, 0.52), (0.05, 0.62), (0.026, 0.68), (0.022, 1.02), (0, 1.03)], brass())
            for k in range(7): torus(0.066, 0.007, (0, 0, 0.26 + k * 0.038), brass(), seg=40, seg2=10)
            for a in range(4):
                v = [(0.02, 0, 0.72), (0.2, 0, 0.86), (0.2, 0, 1.08), (0.02, 0, 1.0)]
                mesh("flight", v, [(0, 1, 2, 3)], mat("flight", CLAY, 0.45, sheen=0.3), rot=(0, 0, 45 + 90 * a), smooth=False).modifiers.new("t", "SOLIDIFY").thickness = 0.008

def cradle(lift=30):
    """Newton's cradle, one ball raised"""
    r, n, top, z = 0.215, 5, 1.98, 0.58
    box((3.1, 1.34, 0.16), (0, 0, 0.08), wood("cr_wood", "#241309", "#5f3819", 1.6, coat=0.8), 0.05)
    for y in (-0.52, 0.52):
        tube([(-1.36, y, 0.16), (-1.36, y, top - 0.14), (-1.22, y, top), (1.22, y, top), (1.36, y, top - 0.14), (1.36, y, 0.16)], 0.036, chrome(), smooth=False)
        for x in (-1.36, 1.36): ball(0.05, (x, y, top - 0.1), chrome(), 24); cyl(0.075, 0.05, (x, y, 0.18), brass())
    L = top - z
    for i in range(n):
        x = (i - (n - 1) / 2) * 2 * r * 1.003; a = R(lift) if i == 0 else 0
        px, pz = x - L * math.sin(a), top - L * math.cos(a)
        ball(r, (px, 0, pz), chrome(), 72)
        for y in (-0.52, 0.52): tube([(x, y, top), (px, 0, pz + r * 0.92)], 0.006, steel(), smooth=False)

PACK = {}
def pack_balls(n, r, rad, seed=2, steps=900):
    """let n balls settle in a cylinder (position-based dynamics in numpy); returns their centres"""
    key = (n, r, rad, seed)
    if key in PACK: return PACK[key]
    cache = os.path.join(TEX, "balls_%d_%d_%d_%d.npy" % (n, r * 1000, rad * 1000, seed))
    if os.path.exists(cache): PACK[key] = np.load(cache); return PACK[key]
    from scipy.spatial import cKDTree
    g = np.random.default_rng(seed); a = g.uniform(0, 2 * np.pi, n); q = np.sqrt(g.uniform(0, 1, n)) * (rad - r)
    p = np.stack([q * np.cos(a), q * np.sin(a), np.linspace(r, n * r * 0.42, n)], 1); prev = p.copy()
    for k in range(steps):
        v = (p - prev) * 0.93; prev = p.copy(); p = p + v; p[:, 2] -= 0.0011
        for _ in range(5):
            pairs = cKDTree(p).query_pairs(2 * r, output_type="ndarray")
            if len(pairs):
                d = p[pairs[:, 1]] - p[pairs[:, 0]]; L = np.linalg.norm(d, axis=1) + 1e-9; c = ((2 * r - L) / 2 / L)[:, None] * d * 0.8
                np.add.at(p, pairs[:, 0], -c); np.add.at(p, pairs[:, 1], c)
            h = np.hypot(p[:, 0], p[:, 1]); o = h > rad - r; p[o, :2] *= ((rad - r) / h[o])[:, None]; p[:, 2] = np.maximum(p[:, 2], r)
    np.save(cache, p); PACK[key] = p; return p

BALLS = [BONE, NAVY, OCHRE, "#8ba0be", BONE, WINE, SAND]
def ball_mats(): return [mat("gum%d" % i, c, 0.2, coat=1.0, sss=0.08) for i, c in enumerate(BALLS)]

def jar(n=230, spill=True):
    """a glass jar of sweets: how many?"""
    R0 = 0.86
    lathe([(0, 0.0), (0.72, 0.0), (0.83, 0.03), (R0, 0.12), (R0, 1.52), (0.82, 1.68), (0.70, 1.80), (0.68, 1.90), (0.74, 1.93), (0.74, 1.99), (0.68, 2.01), (0.635, 1.99), (0.635, 1.82), (0.76, 1.67), (0.80, 1.52), (0.80, 0.14), (0.76, 0.07), (0, 0.06)], glass("jar_glass", (0.97, 1.0, 0.99)), smooth_iter=2)
    P = pack_balls(n, 0.117, 0.795); M = ball_mats(); rnd = random.Random(5)
    for x, y, z in P: ball(0.116, (x, y, z + 0.065), M[rnd.randrange(len(M))], 28)
    cyl(0.66, 0.2, (0, 0, 2.0), wood("cork", "#6a4526", "#b98a57", 9, 0.8, 0.0), bevel=0.03); ball(0.12, (0, 0, 2.2), brass())
    if spill:
        for x, y, k in ((1.25, -0.5, 0), (1.55, -0.05, 3), (-1.2, -0.62, 1), (1.02, -0.95, 4)): ball(0.117, (x, y, 0.117), M[k], 40)

def apple(m=None, loc=(0, 0, 0), rot=0, k=1.0):
    with group(loc, rot, k):
        lathe([(0, 0.10), (0.08, 0.055), (0.2, 0.02), (0.33, 0.1), (0.4, 0.3), (0.385, 0.48), (0.29, 0.62), (0.15, 0.66), (0.055, 0.6), (0, 0.54)], m or mat("apple", "#93302f", 0.24, coat=0.7, smudge=0.1), smooth_iter=3)
        tube([(0, 0, 0.55), (0.02, 0.01, 0.68), (0.07, 0.02, 0.8)], 0.016, wood("stem", "#2a1a0c", "#5a3b1e"))
        sheet(lambda u, v: (0.05 + u * 0.3, (v - 0.5) * 0.17 * math.sin(math.pi * min(1, u * 1.02)) * 2, 0.72 + 0.1 * math.sin(u * 2.4)), 16, 6, mat("leaf", "#5d7348", 0.45, sheen=0.2))
def orange(loc=(0, 0, 0), r=0.34, m=None):
    ball(r, (loc[0], loc[1], loc[2] + r * 0.97), m or mat("orange", "#cf8138", 0.42, coat=0.35, sss=0.15, bump=0.35, bscale=46), 64, (1, 1, 0.96))
    cyl(0.03, 0.02, (loc[0] + 0.02, loc[1] - 0.03, loc[2] + r * 1.93), mat("nub", "#4a6a2a", 0.7), bevel=0.006, seg=16)

def shopping():
    """a kraft bag of groceries with a price tag"""
    w, dp, hh = 1.42, 0.8, 1.55; kraft = mat("kraft", "#b98a58", 0.85, bump=0.12, bscale=120)
    def side(x0, y0, x1, y1):
        def f(u, v):
            x, y = x0 + (x1 - x0) * u, y0 + (y1 - y0) * u; wob = 0.028 * math.sin(v * 9 + x * 5) * math.sin(u * math.pi) + 0.02 * math.sin(u * 13 + v * 4)
            nx, ny = (y1 - y0), -(x1 - x0); L = math.hypot(nx, ny); return (x + nx / L * wob, y + ny / L * wob, v * hh + (0.02 * math.sin(u * 40) if v > 0.99 else 0))
        sheet(f, 40, 30, kraft, thick=0.012)
    a, b = w / 2, dp / 2
    side(-a, -b, a, -b); side(a, -b, a, b); side(a, b, -a, b); side(-a, b, -a, -b)
    box((w - 0.02, dp - 0.02, 0.04), (0, 0, 0.02), kraft, 0.01)
    for y in (-b - 0.012,): tube([(-0.32, y, hh - 0.2), (-0.32, y - 0.02, hh + 0.12), (-0.2, y - 0.04, hh + 0.36), (0.2, y - 0.04, hh + 0.36), (0.32, y - 0.02, hh + 0.12), (0.32, y, hh - 0.2)], 0.024, mat("rope", "#8a6238", 0.9, bump=0.4, bscale=200))
    orange((-0.42, 0.05, 1.18), 0.33); orange((0.08, 0.16, 1.26), 0.34); apple(loc=(0.47, 0.02, 1.16), k=0.95)
    ball(0.26, (-0.1, -0.12, 1.42), mat("lime", "#8d9a55", 0.35, coat=0.5, bump=0.25, bscale=46), 48, (1, 1, 0.94))
    for i, (x, t) in enumerate(((-0.55, -10), (-0.4, 6))):   # baguettes
        ball(1.0, (x, 0.24, 1.75), mat("bread", "#c98a45", 0.7, bump=0.7, bscale=9), 40, (0.13, 0.13, 0.72), (6, t, 0))
    with group((0.36, -b - 0.1, 0.52), (90 - 6, 0, 7)):
        q = quad(0.68, 1.02, (0, 0, 0), image_mat("tag", tex("tag.png", T.tag), 0.6)); q.modifiers.new("t", "SOLIDIFY").thickness = 0.02
        torus(0.045, 0.014, (0, 0.415, 0.014), brass(), seg=32)
    tube([(0.36, -b - 0.09, 0.95), (0.35, -b - 0.12, 1.25), (0.32, -b - 0.06, 1.5)], 0.01, mat("twine", "#e8dcc4", 0.9))

def globe():
    """a desk globe: gold-leaf land on a lacquered sea, brass meridian, walnut foot"""
    a, b = tex("map.png", lambda p: T.worldmap(p, os.path.join(TEX, "mapm.png"))), os.path.join(TEX, "mapm.png")
    zc = 1.32
    with group((0, 0, zc), (0, 23.4, 0)):
        ball(0.92, (0, 0, 0), image_mat("map", a, 0.22, 1.0, b, extension="REPEAT"), 128, rot=(0, 0, -28))
        for s in (-1, 1): cyl(0.035, 0.16, (0, 0, s * 0.98), brass()); ball(0.055, (0, 0, s * 1.08), brass(), 24)
    with group((0, 0, zc), (90, 0, 0)):
        o = torus(1.04, 0.034, (0, 0, 0), brass()); o.scale = (1, 1, 1.7)
        for i in range(36): cyl(0.006, 0.03, (1.06 * math.cos(i * math.pi / 18), 1.06 * math.sin(i * math.pi / 18), 0.0), gunmetal(), (90, 0, i * 10 - 90), 0, 8)
    lathe([(0.0, 0.24), (0.05, 0.24), (0.075, 0.27), (0.05, 0.3), (0.045, zc - 1.05), (0, zc - 1.04)], brass(), smooth_iter=1)
    lathe([(0, 0), (0.62, 0), (0.64, 0.03), (0.62, 0.075), (0.54, 0.1), (0.46, 0.105), (0.4, 0.14), (0.22, 0.185), (0.13, 0.24), (0, 0.24)], wood("globe_wood", "#2c160a", "#6e3f1f", 1.4, coat=0.8), smooth_iter=2)

def robot():
    """an enamel and brass robot with a kind face; about 2.3 tall"""
    en = mat("enamel", "#efe9dc", 0.2, coat=1.0); dk = gunmetal(); eye = glow("eye", "#d3e4ff", 7)
    for x in (-0.24, 0.24): cyl(0.1, 0.2, (x, 0, 0.27), dk); box((0.34, 0.5, 0.18), (x, -0.05, 0.09), mat("boot", NAVY, 0.25, coat=1.0), 0.08)
    box((0.98, 0.66, 0.8), (0, 0, 0.76), en, 0.17, seg=6, taper=0.94)
    box((0.56, 0.06, 0.36), (0, -0.325, 0.8), mat("chest", NAVY, 0.25, coat=1.0), 0.06)
    for i, c in enumerate((OCHRE, BONE, MIST)): ball(0.052, (-0.15 + i * 0.15, -0.36, 0.84), mat("btn%d" % i, c, 0.2, coat=1.0, emit=c, estr=0.7), 24)
    box((0.34, 0.03, 0.05), (0, -0.358, 0.7), brass(), 0.02)
    cyl(0.17, 0.14, (0, 0, 1.2), dk); torus(0.17, 0.022, (0, 0, 1.2), brass(), seg=48)
    box((1.16, 0.8, 0.78), (0, 0, 1.63), en, 0.2, seg=6, taper=0.96)
    box((0.9, 0.1, 0.5), (0, -0.37, 1.63), mat("visor", "#0b111c", 0.06, coat=1.0), 0.14, seg=6)
    for x in (-0.2, 0.2): ball(0.082, (x, -0.42, 1.68), eye, 32, (1, 0.35, 1.18))
    tube([(-0.13, -0.425, 1.52), (0, -0.43, 1.475), (0.13, -0.425, 1.52)], 0.016, eye)
    for s in (-1, 1):
        cyl(0.15, 0.09, (s * 0.61, 0, 1.63), brass(), (0, 90, 0), 0.03); cyl(0.07, 0.13, (s * 0.63, 0, 1.63), dk, (0, 90, 0), 0.02)
        ball(0.115, (s * 0.56, 0, 1.0), brass(), 32)
    tube([(-0.56, 0, 1.0), (-0.78, -0.03, 0.84), (-0.76, -0.16, 0.62)], 0.055, dk); ball(0.105, (-0.76, -0.17, 0.56), en, 32)
    tube([(0.56, 0, 1.0), (0.86, -0.04, 1.06), (0.98, -0.12, 1.36)], 0.055, dk); ball(0.105, (0.985, -0.125, 1.43), en, 32)
    for a in (-32, 0, 32): cyl(0.03, 0.13, (0.985 + 0.1 * math.sin(R(a)), -0.125, 1.43 + 0.12 * math.cos(R(a))), en, (0, a, 0), 0.012, 20)
    cyl(0.018, 0.26, (0, 0, 2.13), brass()); ball(0.075, (0, 0, 2.3), glow("ant", "#ffcf6b", 7), 32)

def gem(loc, c="#f2b25c", k=1.0):
    v = [(0, 0, 0.42), (0, 0, -0.42)] + [(0.3 * math.cos(i * math.pi / 3), 0.3 * math.sin(i * math.pi / 3), 0) for i in range(6)]
    f = [(0, 2 + i, 2 + (i + 1) % 6) for i in range(6)] + [(1, 2 + (i + 1) % 6, 2 + i) for i in range(6)]
    with group(loc, (0, 0, 14), k):
        mesh("gem", v, f, mat("gem" + c, c, 0.02, trans=0.9, ior=1.7, emit=c, estr=0.55, coat=1.0), smooth=False, bevel=0.012)

def keys():
    """a close view of a backlit keyboard, code on its caps"""
    rows = [["{", "}", "(", ")", "[", "]", ";"], ["if", "for", "0", "1", "+", "=", ">"], ["x", "def", "<", "/", "*", ":", "RUN"], ["fn", "&", "", "", "", "|", "#"]]
    box((9.4, 5.6, 0.4), (0, 0, -0.12), gunmetal(), 0.18); quad(8.6, 4.9, (0, 0, 0.1), day(mat("deck", "#8d8272", 0.5), glow("under", "#ffd2a0", 0.16)))
    dk, gr, iv = mat("cap", day("#ece4d4", "#1c2536"), 0.42, coat=0.25, bump=0.03, bscale=160), mat("capg", "#b98436", 0.3, coat=0.6, bump=0.03, bscale=160), mat("capi", day(NAVY, "#ece5d6"), 0.32, coat=0.5, bump=0.03, bscale=160)
    for j, row in enumerate(rows):
        x = -3.75 + [0, 0.28, 0.5, 0.2][j]
        for i, k in enumerate(row):
            if j == 3 and i in (3, 4): continue
            w = 3.24 if j == 3 and i == 2 else 1.6 if k == "RUN" else 1.0
            y, cx = 1.75 - j * 1.1, x + (w - 1) / 2; m = gr if k in ("{", "}", "RUN") else iv if k in ("if", "0", "1") else dk
            box((w - 0.05, 0.95, 0.58), (cx, y, 0.42), m, 0.1, taper=0.8 if w < 2 else 0.93, seg=5)
            if k: text(k, 0.46 if len(k) == 1 else 0.32, 0.02, (mat("legw", "#f6efe2", 0.5) if m is iv or m is gr else mat("legn", NAVY, 0.5)) if MODE[0] == "day" else (mat("legd", INK, 0.5) if m is iv else glow("leg", "#ffe6c4", 2.0)), (cx, y - (0.15 if len(k) == 1 else 0.1), 0.718), (0, 0, 0), "AnonymousPro-Bold" if len(k) < 3 or k == "def" else "InterDisplay-Bold", 0.0)
            x += w + 0.09

def element_cube(kind, s=1.0):
    """a clear acrylic block with a sample of the element inside and its symbol on the front"""
    sym, num = dict(Au=("Au", "79"), Ne=("Ne", "10"), Cu=("Cu", "29"))[kind]
    box((s, s, s), (0, 0, s / 2), mat("acrylic", (0.985, 1, 0.99), 0.0, trans=1.0, ior=1.42), 0.06 * s, seg=5)
    z = s * 0.45
    if kind == "Au":
        o = ball(0.25 * s, (0.02, 0.06, z - 0.05 * s), mat("nugget", (1.0, 0.70, 0.24), 0.2, 1.0, smudge=0.12), 64, (1.12, 0.9, 0.85))
        t = bpy.data.textures.new("n", "CLOUDS"); t.noise_scale = 0.2; d = o.modifiers.new("d", "DISPLACE"); d.texture = t; d.strength = 0.2 * s; d.mid_level = 0.5
    if kind == "Ne":
        pts = [(0.17 * s * math.cos(a), 0.17 * s * math.sin(a) + 0.05, z - 0.25 * s + 0.5 * s * i / 60) for i, a in enumerate(np.linspace(0, 6.6 * math.pi, 61))]
        tube(pts, 0.026 * s, glow("neon", "#ff5a2a", 11), res=4)
    if kind == "Cu":
        for i in range(5): torus(0.2 * s, 0.05 * s, (0, 0.05, z - 0.22 * s + i * 0.105 * s), mat("copper", (0.95, 0.42, 0.24), 0.18, 1.0, smudge=0.12), seg=64)
    ink = day(mat("inkd", NAVY, 0.5), mat("ink", "#ffffff", 0.5, emit="#ffffff", estr=0.5))
    text(sym, 0.34 * s, 0.006, ink, (-0.4 * s, -s / 2 - 0.004, s * 0.12), f="InterDisplay-Black", bevel=0, align="LEFT")
    text(num, 0.15 * s, 0.006, ink, (-0.4 * s, -s / 2 - 0.004, s * 0.80), f="InterDisplay-Bold", bevel=0, align="LEFT")

def liquid(name, c, k=1.0): return mat(name, c, 0.0, trans=1.0, ior=1.33, emit=c, estr=0.35 * k)
def flask(c="#e2952a", k=1.0, level=0.78):
    """an Erlenmeyer flask with coloured liquid"""
    g = glass("lab"); prof = lambda z: 0.74 - (z - 0.08) * 0.53 if z < 1.12 else 0.19
    lathe([(0, 0), (0.62, 0), (0.74, 0.03), (0.755, 0.1), (0.21, 1.12), (0.19, 1.2), (0.19, 1.62), (0.235, 1.66), (0.235, 1.7), (0.19, 1.71), (0.155, 1.67), (0.155, 1.18), (0.175, 1.1), (0.715, 0.12), (0.7, 0.07), (0.6, 0.045), (0, 0.045)], g, smooth_iter=2)
    top = level; rt = 0.722 - (top - 0.1) * 0.53
    lathe([(0, 0.045), (0.6, 0.046), (0.7, 0.075), (0.718, 0.12), (rt, top), (rt - 0.03, top - 0.012), (0, top - 0.014)], liquid("liq" + c, c, k))
    rnd = random.Random(3)
    for _ in range(14): a, q, z = rnd.uniform(0, 6.28), rnd.uniform(0, 0.45), rnd.uniform(0.15, 0.7); ball(rnd.uniform(0.012, 0.035), (q * math.cos(a), q * math.sin(a), z), glass("bub", ior=0.76), 16)
def round_flask(c="#1f9a8d", level=0.62):
    r, zc = 0.62, 0.78; g = glass("lab")
    out = [(r * math.sin(t), zc - r * math.cos(t)) for t in np.linspace(0, math.pi * 0.905, 30)]; inn = [((r - 0.04) * math.sin(t), zc - (r - 0.04) * math.cos(t)) for t in np.linspace(math.pi * 0.905, 0, 30)]
    lathe(out + [(0.17, 1.9), (0.215, 1.94), (0.17, 1.97), (0.135, 1.93)] + inn, g)
    ang = math.acos((zc - (zc - 0.62 + 2 * 0.62 * level)) / (r - 0.036)); liq = [((r - 0.036) * math.sin(t), zc - (r - 0.036) * math.cos(t)) for t in np.linspace(0, ang, 26)]
    lathe(liq + [(0, liq[-1][1] - 0.002)], liquid("liq" + c, c)); torus(0.34, 0.11, (0, 0, 0.11), mat("corkr", "#a77a4a", 0.85, bump=0.5, bscale=60))
def test_tube(c, h=1.2, r=0.13):
    out = [(r * math.sin(t), r - r * math.cos(t)) for t in np.linspace(0, math.pi / 2, 12)]
    lathe(out + [(r, h), (r + 0.03, h + 0.02), (r, h + 0.03), (r - 0.022, h)] + [((r - 0.022) * math.sin(t), r - (r - 0.022) * math.cos(t)) for t in np.linspace(math.pi / 2, 0, 12)], glass("lab"), seg=48)
    q = r - 0.02; lathe([(q * math.sin(t), r - q * math.cos(t)) for t in np.linspace(0, math.pi / 2, 12)] + [(q, h * 0.58), (0, h * 0.575)], liquid("liq" + c, c), seg=48)

def candles():
    """a market chart in coloured glass on black marble"""
    box((3.7, 1.15, 0.16), (0, 0, 0.08), marble("blk", "#0e1016", "#b9a37a", vein=0.03), 0.03)
    o, x = 0.42, -1.5; steps = [(0.3, 0.78), (0.78, 0.5), (0.5, 1.05), (1.05, 1.42), (1.42, 1.02), (1.02, 1.62), (1.62, 2.02)]
    up, dn = mat("up", "#ffd9a0", 0.06, trans=0.85, ior=1.5, coat=1.0, emit="#e79a3c", estr=0.3), mat("dn", "#8ea6cc", 0.06, trans=0.85, ior=1.5, coat=1.0, emit="#2d466f", estr=0.3)
    for a, b in steps:
        lo, hi = min(a, b), max(a, b); tube([(x, 0, 0.16), (x, 0, lo + 0.16)], 0.014, brass(), smooth=False); tube([(x, 0, hi), (x, 0, hi + 0.34)], 0.016, brass(), smooth=False)
        box((0.38, 0.38, hi - lo), (x, 0, (lo + hi) / 2 + 0.16), up if b > a else dn, 0.04); x += 0.5

def coin(loc=(0, 0, 0), rot=(0, 0, 0), r=0.3, s="$"):
    with group(loc, rot):
        cyl(r, 0.055, (0, 0, 0), gold(), bevel=0.012, seg=96); torus(r * 0.9, 0.012, (0, 0, 0.028), gold(), seg=72, seg2=10); torus(r * 0.9, 0.012, (0, 0, -0.028), gold(), seg=72, seg2=10)
        text(s, r * 1.15, 0.012, gold(), (0, -r * 0.4, 0.03), (0, 0, 0), "InterDisplay-Bold", 0.006)
        for i in range(60): a = 2 * math.pi * i / 60; box((0.006, 0.01, 0.045), (r * math.cos(a), r * math.sin(a), 0), gold(), 0.0, (0, 0, i * 6))

def piggy(c="#efe5da"):
    """a glazed ceramic piggy bank, facing the camera's left"""
    m = mat("pig", c, 0.14, coat=1.0, coat_rough=0.03, sss=0.18); parts = []
    parts.append(ball(1.0, (0.05, 0, 0.98), m, 64, (0.92, 0.72, 0.70))); parts.append(ball(0.5, (-0.72, 0, 1.12), m, 48, (0.92, 0.95, 0.9)))
    parts.append(cyl(0.21, 0.3, (-1.18, 0, 1.03), m, (0, -90, 0), 0.05, r2=0.19))
    for x, y in ((-0.45, 0.34), (-0.45, -0.34), (0.58, 0.32), (0.58, -0.32)): parts.append(cyl(0.17, 0.5, (x, y, 0.26), m, bevel=0.05, r2=0.2))
    bpy.ops.object.select_all(action="DESELECT")
    dg = bpy.context.evaluated_depsgraph_get(); bm = bmesh.new()
    bpy.context.view_layer.update()
    for p in parts:
        me = p.evaluated_get(dg).to_mesh(); t = bmesh.new(); t.from_mesh(me); t.transform(p.matrix_local); tmp = bpy.data.meshes.new("t"); t.to_mesh(tmp); bm.from_mesh(tmp); t.free()
    me = bpy.data.meshes.new("pig"); bm.to_mesh(me); bm.free()
    for p in parts: bpy.data.objects.remove(p, do_unlink=True)
    o = rig._obj("pig", me, m, (0, 0, 0), (0, 0, 0)); r = o.modifiers.new("r", "REMESH"); r.mode = "VOXEL"; r.voxel_size = 0.035; r.use_smooth_shade = True
    s = o.modifiers.new("s", "SMOOTH"); s.iterations = 14; s.factor = 0.6; u = o.modifiers.new("u", "SUBSURF"); u.levels = u.render_levels = 1
    for s_ in (-1, 1):
        with group((-0.62, 0.3 * s_, 1.5), (14 * s_, -28, 0)):
            lathe([(0.0, 0.34), (0.05, 0.27), (0.12, 0.12), (0.15, 0.0), (0.12, -0.05)], m, smooth_iter=2).scale = (0.55, 1.0, 1.0)
        ball(0.062, (-1.05, 0.262 * s_, 1.27), mat("eyeb", "#1a1214", 0.05, coat=1.0), 24)
        ball(0.046, (-1.325, 0.075 * s_, 1.04), mat("nost", "#a98672", 0.4), 20, (0.3, 0.75, 1.1))
    tube([(0.92, 0, 1.12), (1.06, 0.05, 1.2), (1.1, -0.03, 1.32), (1.0, -0.05, 1.33), (1.03, 0.05, 1.42), (1.14, 0.03, 1.47)], 0.036, m)
    box((0.42, 0.055, 0.04), (0.02, 0, 1.665), mat("slot", "#2c2420", 0.6), 0.01); coin((0.02, 0, 1.86), (90, 0, 0), 0.3)

def neon(pts, c, name, k=9.0, r=0.032):
    tube(pts, r, glow(name, c, k), res=8); tube(pts, r * 1.75, mat("ntube", (1, 1, 1), 0.0, trans=1.0, ior=1.1, alpha=0.25), res=8)

def stand():
    """a lemonade stand"""
    w1, w2 = wood("plank", "#7a4a24", "#c08a52", 1.6, 0.5, 0.15), wood("plank2", "#5a3216", "#96633a", 1.6, 0.5, 0.15); red = mat("sign", NAVY, 0.4, coat=0.4); cream = mat("cream", "#f3ead8", 0.5, coat=0.2)
    for i in range(4): box((2.3, 0.05, 0.225), (0, -0.44, 0.14 + i * 0.235), w1 if i % 2 else w2, 0.012)
    for x in (-1.13, 1.13):
        for i in range(4): box((0.05, 0.84, 0.225), (x, 0, 0.14 + i * 0.235), w2, 0.012)
        for y in (-0.4, 0.4): box((0.09, 0.09, 2.62), (x, y, 1.31), w1, 0.015)
    box((2.52, 1.08, 0.08), (0, 0, 1.0), w1, 0.02)
    box((1.72, 0.05, 0.42), (0, -0.485, 0.55), cream, 0.05); text("LEMONADE", 0.25, 0.03, red, (0, -0.52, 0.46), f="ArchivoBlack", bevel=0.004)
    st = image_mat("stripes", tex("stripes.png", T.stripes, "#24395c", "#efe6d4"), 0.75)
    sheet(lambda u, v: ((u - 0.5) * 2.72, -0.82 + v * 1.42, 2.32 + 0.52 * v - 0.05 * math.sin(math.pi * v)), 36, 12, st, thick=0.02)
    def val(u, v):
        s = u * 9 % 1; drop = 0.2 + 0.07 * math.sin(math.pi * s); return ((u - 0.5) * 2.72, -0.825 - 0.015 * v, 2.32 - drop * v)
    sheet(val, 108, 4, st, thick=0.016)
    for i in range(11):
        u = i / 10; x = -1.2 + 2.4 * u; z = 2.1 - 0.13 * math.sin(math.pi * ((u * 2) % 1)); ball(0.036, (x, -0.74, z - 0.05), glow("bulb", "#ffd890", 16), 16)
    tube([(-1.2 + 2.4 * i / 40, -0.74, 2.1 - 0.13 * math.sin(math.pi * ((i / 20) % 1))) for i in range(41)], 0.008, gunmetal())
    # on the counter: a glass dispenser, cups, a crate of lemons
    with group((-0.52, -0.1, 1.04)):
        lathe([(0, 0), (0.24, 0), (0.27, 0.04), (0.27, 0.56), (0.21, 0.66), (0.2, 0.7), (0.17, 0.7), (0.175, 0.65), (0.235, 0.55), (0.235, 0.05), (0, 0.04)], glass("lab"), smooth_iter=1)
        lathe([(0, 0.04), (0.236, 0.045), (0.238, 0.47), (0, 0.468)], mat("ade", "#f3d454", 0.0, trans=0.9, ior=1.33, emit="#e8b820", estr=0.35))
        for a, z in ((0.3, 0.38), (2.2, 0.42), (4.1, 0.3)): cyl(0.075, 0.014, (0.13 * math.cos(a), 0.13 * math.sin(a) - 0.04, z), mat("slice", "#f0c93a", 0.4), (70, 20, a * 50), 0.004, 32)
        cyl(0.19, 0.06, (0, 0, 0.72), brass(), bevel=0.015); cyl(0.03, 0.1, (0, -0.29, 0.1), brass(), (90, 0, 0))
    lem = mat("lemon", "#f2cc36", 0.4, coat=0.4, sss=0.12, bump=0.3, bscale=40)
    with group((0.52, -0.06, 1.04)):
        for z in (0.05, 0.16):
            for y in (-0.24, 0.24): box((0.66, 0.025, 0.08), (0, y, z), w2, 0.008)
            for x in (-0.32, 0.32): box((0.025, 0.48, 0.08), (x, 0, z), w2, 0.008)
        rnd = random.Random(2)
        for i, (x, y, z) in enumerate([(-0.2, -0.1, 0.13), (0, -0.12, 0.13), (0.2, -0.09, 0.13), (-0.2, 0.11, 0.13), (0.01, 0.1, 0.13), (0.2, 0.12, 0.13), (-0.1, 0, 0.28), (0.1, 0.01, 0.28), (0, -0.02, 0.41)]):
            with group((x, y, z), (rnd.randrange(360), rnd.randrange(60), rnd.randrange(360))): lathe([(0, -0.15), (0.03, -0.135), (0.075, -0.09), (0.1, 0), (0.075, 0.09), (0.03, 0.135), (0, 0.155)], lem, seg=32, smooth_iter=2)
    for x in (-0.12, 0.06):
        with group((x, -0.24, 1.04)):
            lathe([(0, 0), (0.07, 0), (0.09, 0.2), (0.082, 0.2), (0.064, 0.012), (0, 0.01)], glass("lab"), seg=40); lathe([(0, 0.01), (0.064, 0.012), (0.08, 0.15), (0, 0.15)], mat("ade", "#f3d454", 0.0, trans=0.9), seg=40)

def scale():
    """a brass balance, level: coins against parcels"""
    lathe([(0, 0), (0.66, 0), (0.68, 0.03), (0.66, 0.08), (0.52, 0.12), (0.36, 0.14), (0.2, 0.22), (0.09, 0.32), (0.07, 0.42), (0.11, 0.5), (0.07, 0.58), (0.055, 0.9), (0.055, 1.62), (0.1, 1.7), (0.1, 1.78), (0.06, 1.86), (0, 1.9)], brass(), smooth_iter=1)
    z = 1.74; tube([(-1.28, 0, z + 0.03), (-0.8, 0, z + 0.1), (-0.3, 0, z + 0.03), (0, 0, z), (0.3, 0, z + 0.03), (0.8, 0, z + 0.1), (1.28, 0, z + 0.03)], 0.042, brass()); ball(0.095, (0, 0, 1.98), brass(), 32); cyl(0.1, 0.12, (0, 0, z), brass(), (90, 0, 0), 0.02)
    for s in (-1, 1):
        x = 1.28 * s; torus(0.045, 0.012, (x, 0, z - 0.02), brass(), (90, 0, 0), 32, 10); zp = 0.72
        for k in range(3): a = 2 * math.pi * k / 3 + 0.5; tube([(x, 0, z - 0.06), (x + 0.5 * math.cos(a), 0.5 * math.sin(a), zp + 0.02)], 0.009, brass(), smooth=False)
        lathe([(0, zp - 0.13), (0.2, zp - 0.12), (0.42, zp - 0.05), (0.52, zp + 0.02), (0.535, zp + 0.035), (0.51, zp + 0.04), (0.41, zp - 0.02), (0.2, zp - 0.09), (0, zp - 0.1)], brass(), (x, 0, 0), smooth_iter=1)
    for i in range(6): coin((-1.33, 0.03, 0.66 + i * 0.058), (0, 0, i * 37), 0.2)
    for i in range(4): coin((-1.03, -0.12, 0.67 + i * 0.058), (0, 0, i * 51), 0.2)
    b = mat("parcel", "#b98a58", 0.8, bump=0.1, bscale=90); tp = mat("tape", NAVY, 0.35, coat=0.6)
    for x, y, zz, q, r in ((1.17, 0.02, 0.78, 0.3, 12), (1.45, -0.06, 0.75, 0.24, -18), (1.27, -0.02, 1.02, 0.22, 34)):
        with group((x, y, zz), r): box((q, q, q * 0.86), (0, 0, 0), b, 0.012); box((q * 1.012, q * 0.2, q * 0.875), (0, 0, 0), tp, 0.006); box((q * 0.2, q * 1.012, q * 0.875), (0, 0, 0), tp, 0.006)

def letter_block(ch, c, k=0.74):
    w = wood("block", "#b07a44", "#e2b67c", 1.5, 0.45, 0.25); m = mat("let" + c, c, 0.32, coat=0.6)
    box((k, k, k), (0, 0, k / 2), w, 0.05); s = k * 0.86
    for t in range(4):
        with group((0, 0, k / 2), (0, 0, 90 * t)):
            text(ch, s * 0.72, 0.03, m, (0, -k / 2 - 0.006, -s * 0.255), f="ArchivoBlack", bevel=0.006)
            for a, b, sx, sz in ((0, s / 2, s, 0.03), (0, -s / 2, s, 0.03), (s / 2, 0, 0.03, s), (-s / 2, 0, 0.03, s)): box((sx, 0.02, sz), (a, -k / 2, b), m, 0.006)

def open_book(w=1.5, hgt=2.0):
    """an open dictionary lying flat, spine along Y; pages printed with our own entries"""
    pl, pr = image_mat("pl", tex("pl.png", T.page), 0.8, sss=0.05), image_mat("pr", tex("pr.png", T.page, True, first=6), 0.8, sss=0.05)
    cov = mat("cover", "#1f2f4c", 0.5, coat=0.15, bump=0.2, bscale=260); edge = mat("edge", (0.95, 0.72, 0.36), 0.35, 0.85, bump=0.5, bscale=200)
    curve = lambda u: 0.05 + 0.27 * math.sin(math.pi * min(1, u * 1.15) ** 0.62) * (1 - u) ** 0.42 + 0.1 * (1 - u)
    for s, m in ((-1, pl), (1, pr)):
        box((w + 0.12, hgt + 0.16, 0.05), (s * (w + 0.12) / 2, 0, 0.025), cov, 0.012)
        sheet(lambda u, v, s=s: ((s * (1 - u if s < 0 else u)) * w * 0.985 + s * 0.01, (v - 0.5) * hgt, curve(1 - u if s < 0 else u) + 0.05), 48, 6, m)
        n = 28; V, Fc = [], []
        for i in range(n + 1):
            u = i / n; x = s * u * w * 0.985 + s * 0.01; z = curve(u) + 0.048
            for y in (-hgt / 2, hgt / 2): V += [(x, y, 0.05), (x, y, z)]
        for i in range(n):
            a, b = i * 4, (i + 1) * 4; Fc += [(a, b, b + 1, a + 1), (a + 2, a + 3, b + 3, b + 2)]
        e = n * 4; Fc += [(e, e + 2, e + 3, e + 1)]; mesh("edge", V, Fc, edge, smooth=False)
    tube([(0.02, hgt / 2, 0.2), (0.03, 0.1, 0.19), (0.05, -hgt / 2, 0.17), (0.08, -hgt / 2 - 0.16, 0.08), (0.12, -hgt / 2 - 0.36, 0.05)], 0.02, mat("ribbon", WINE, 0.5, sheen=0.5))

def magnifier(loc, rot):
    with group(loc, rot):
        torus(0.46, 0.05, (0, 0, 0), brass()); torus(0.43, 0.02, (0, 0, 0.045), gold())
        ball(1.0, (0, 0, 0), glass("lens", ior=1.32), 96, (0.44, 0.44, 0.1))
        cyl(0.045, 0.22, (0, -0.58, 0), brass(), (90, 0, 0)); lathe([(0, 0), (0.05, 0.0), (0.075, 0.06), (0.085, 0.4), (0.07, 0.72), (0.045, 0.8), (0, 0.82)], wood("mag", "#20100a", "#5b3018", 2.5, coat=0.9, axis="Z"), (0, -0.68, 0), (90, 0, 0), smooth_iter=2)

def rocket(k=1.0, flame=True):
    en, rd = mat("hull", "#efe9dc", 0.2, coat=1.0), mat("nose", CLAY, 0.2, coat=1.0)
    lathe([(0, -0.62), (0.17, -0.62), (0.235, -0.45), (0.28, -0.1), (0.265, 0.25), (0.2, 0.52), (0.198, 0.53), (0, 0.53)], en, smooth_iter=2); lathe([(0.205, 0.5), (0.16, 0.66), (0.08, 0.82), (0, 0.92)], rd, smooth_iter=2)
    torus(0.115, 0.026, (0, -0.262, 0.16), brass(), (90, 0, 0), 48); ball(0.1, (0, -0.245, 0.16), mat("port", "#142238", 0.03, coat=1.0, emit="#a8c4ee", estr=0.4), 32, (1, 0.35, 1)); torus(0.244, 0.014, (0, 0, -0.42), brass(), seg=64, seg2=10)
    for a in range(3):
        v = [(0.2, 0, -0.2), (0.5, 0, -0.56), (0.5, 0, -0.86), (0.2, 0, -0.62)]; f = mesh("fin", v, [(0, 1, 2, 3)], rd, rot=(0, 0, 90 + 120 * a), smooth=False); t = f.modifiers.new("t", "SOLIDIFY"); t.thickness = 0.045; t.offset = 0; rig._bevel(f, 0.014, 3)
    lathe([(0.1, -0.62), (0.15, -0.74), (0.13, -0.74), (0.08, -0.62)], gunmetal())
    if flame:
        lathe([(0.0, -0.7), (0.1, -0.74), (0.12, -0.9), (0.07, -1.25), (0, -1.6)], glow("fl1", "#ff6a12", 5), smooth_iter=2); lathe([(0.0, -0.72), (0.055, -0.76), (0.06, -0.88), (0, -1.15)], glow("fl2", "#ffd98a", 9), smooth_iter=2)


# ================================================================== the scenes
SCENES = {}
def scene(name, near, far, w=4, h=3):
    def deco(fn): SCENES[name] = (fn, near, far, w, h); return fn
    return deco
def cam(s, d=8.6, z=2.5, x=0.0, t=(0, 0, 0.82), lens=70, f=3.2, focus=None, shift=(0, 0)): return camera(s, (x, -d, z), t, lens, f, focus or (t[0], t[1] - 0.4, t[2]), shift)

@scene("memory", 6.6, 12.5)
def sc_memory(s):
    stage(s, COL["brain"], halo=0.8, key=0.75)
    with group((0, 0.1, 0.99), (58, 0, 16)): memory_board()
    cam(s, 8.4, 3.0, t=(0, 0, 0.86), f=2.8, focus=(0, -0.2, 1.1))

@scene("clash", 7.2, 13)
def sc_clash(s):
    stage(s, COL["brain"], wall=0.95)
    bl, rd = mat("lb", "#35558a", 0.2, coat=1.0), mat("lr", "#95433a", 0.2, coat=1.0)
    with group((0, 0, 0), (0, 0, 13), 1.32):
        text("BLUE", 1.02, 0.46, rd, (0, 0, 0.04), bevel=0.035, spacing=1.02); text("RED", 1.02, 0.46, bl, (-0.02, 0, 0.855), bevel=0.035, spacing=1.04)
    cam(s, 8.8, 2.5, t=(0, 0, 0.98), f=4.5)

@scene("pattern", 6.2, 13)
def sc_pattern(s):
    stage(s, COL["brain"], floor_rough=0.18)
    M = [mat("d0", "#efe6d4", 0.2, coat=1.0), mat("d1", OCHRE, 0.2, coat=1.0), mat("d2", NAVY, 0.18, coat=1.0)]
    for i, n in enumerate((1, 2, 3, 5, 8)):
        x, y = -1.72 + i * 0.84, 0.75 - i * 0.24
        for k in range(n): cyl(0.36, 0.165, (x, y, 0.086 + k * 0.172), mat("ghost", (0.86, 0.91, 1.0), 0.34, trans=0.78, ior=1.35, coat=1.0, emit=MIST, estr=0.1) if i == 4 else M[(k + i) % 3], bevel=0.035, seg=96)
    cam(s, 7.7, 2.5, t=(0, 0, 0.62), f=3.4, focus=(0.6, 0, 0.7))

@scene("sprint", 6.6, 13)
def sc_sprint(s):
    stage(s, COL["math"], halo=0.9)
    with group((0.1, 0.1, 0.0), (0, 0, 15)):
        with group((0, 0, 0.0), (-7, 0, 0)): stopwatch()
    iv, g = mat("sym", "#efe6d4", 0.2, coat=1.0), gold()
    text("×", 1.7, 0.3, iv, (-1.72, 0.25, -0.12), (84, 0, 24), "InterDisplay-Black", 0.03); text("+", 1.5, 0.3, g, (1.75, 0.5, -0.1), (86, 0, -20), "InterDisplay-Black", 0.03)
    cam(s, 9.4, 2.5, t=(0, 0, 1.16), f=3.2, focus=(0, -0.3, 1.2))

@scene("target", 6.4, 13)
def sc_target(s):
    stage(s, COL["math"], halo=0.8)
    with group((0, 0.15, 0), (0, 0, -20)): target_board()
    for x, y, r, ch, c in ((-1.62, -0.35, 14, "8", NAVY), (-1.05, -0.95, -10, "×", CLAY), (1.45, -0.7, -16, "3", NAVY)):
        with group((x, y, 0), r):
            box((0.52, 0.52, 0.52), (0, 0, 0.26), ivory(), 0.07); text(ch, 0.44, 0.02, mat("n" + c, c, 0.3, coat=0.5), (0, -0.265, 0.1), f="InterDisplay-Black", bevel=0.004)
    cam(s, 8.8, 2.4, t=(0, 0, 0.98), f=3.2, focus=(0, -0.3, 1.1))

def orrery():
    """a brass orrery: a banded planet, a moon and a rocket on its orbit"""
    lathe([(0, 0), (0.62, 0), (0.64, 0.03), (0.62, 0.08), (0.5, 0.11), (0.3, 0.15), (0.12, 0.22), (0, 0.23)], wood("orr", "#2c160a", "#6e3f1f", 1.4, coat=0.8), smooth_iter=2); cyl(0.032, 0.6, (0, 0, 0.45), brass()); lathe([(0, 0.2), (0.1, 0.22), (0.075, 0.28), (0.04, 0.33), (0, 0.33)], brass(), smooth_iter=1)
    m, nt, b = rig._new("planet"); v = rig._co(nt, "Object", (0.5, 0.5, 3.4), (0.22, 0.1, 0)); n = rig._noise(nt, v, 1.9, 10, 0.6, 0.9)
    nt.links.new(rig._ramp(nt, n.outputs["Fac"], [(0.25, lin("#16294a")), (0.42, lin("#35527f")), (0.51, lin("#9fb3ce")), (0.58, lin("#eadfc8")), (0.67, lin("#5a78a6")), (0.85, lin("#1d3459"))]), b.inputs["Base Color"]); b.inputs["Roughness"].default_value = 0.3; b.inputs["Coat Weight"].default_value = 1.0
    zc = 1.36; ball(0.62, (0, 0, zc), m, 128)
    with group((0, 0, zc), (62, 0, 0)):
        torus(1.02, 0.012, (0, 0, 0), brass(), seg=160, seg2=12)
        a = R(208); ball(0.12, (1.02 * math.cos(a), 1.02 * math.sin(a), 0), mat("moon", BONE, 0.4, coat=0.4, bump=0.5, bscale=14), 48)
    with group((0, 0, zc), (106, 24, 0)):
        torus(1.42, 0.014, (0, 0, 0), brass(), seg=200, seg2=12); a = R(58)
        with group((1.42 * math.cos(a), 1.42 * math.sin(a), 0), (0, 0, math.degrees(a) + 90)):
            with group((0, 0, 0), (0, 90, 0), 0.8): rocket(flame=False)

@scene("launch", 6.4, 13)
def sc_launch(s):
    stage(s, COL["physics"], env=0.5)
    with group((0, 0.15, 0), (0, 0, 10)): orrery()
    cam(s, 9.9, 2.4, t=(0.08, 0, 1.2), f=3.6, focus=(0, -0.7, 1.3))

@scene("formula", 6.8, 13)
def sc_formula(s):
    stage(s, COL["physics"], env=0.7, rot=70)
    with group((0.22, 0.1, 0), (0, 0, -24)): cradle()
    hidden_strip((-2.4, -4.6, 3.4), (2.2, 1.0), (0, 0, 0.8), 4.0)
    cam(s, 9.0, 2.35, t=(-0.05, 0, 0.92), f=4, focus=(0, -0.3, 0.7))

@scene("estimate", 6.8, 13)
def sc_estimate(s):
    stage(s, COL["world"], env=0.4)
    jar(); cam(s, 9.2, 2.3, t=(0.05, 0, 0.98), f=3.6, focus=(0, -0.8, 1.0))

@scene("shopper", 6.8, 13)
def sc_shopper(s):
    stage(s, COL["world"])
    with group((-0.12, 0.15, 0), (0, 0, -14)): shopping()
    apple(loc=(1.28, -0.5, 0), rot=40, k=0.92); orange((-1.35, -0.42, 0), 0.32)
    cam(s, 9.2, 2.5, t=(0, 0, 1.02), f=3.6, focus=(0, -0.5, 1.0))

@scene("globe", 6.6, 13)
def sc_globe(s):
    stage(s, COL["world"], env=0.5)
    with group((0, 0.1, 0), (0, 0, -8)): globe()
    cam(s, 9.0, 2.2, t=(0, 0, 1.1), f=3.4, focus=(0, -0.8, 1.3))

@scene("robot", 5.8, 13)
def sc_robot(s):
    stage(s, COL["coding"], floor_rough=0.3)
    for i in range(-2, 3):
        for j in range(-1, 3):
            q = (i + j) % 2; box((0.94, 0.94, 0.12), (i * 1.0, -1.0 + j * 1.0, 0.06), mat("t%d" % q, "#e4dac8" if q else "#2c4164", 0.3, coat=0.6), 0.05)
    with group((-0.28, 0.1, 0.12), (0, 0, 18)): robot()
    gem((1.42, -0.62, 0.62))
    cam(s, 9.2, 2.9, t=(0.02, 0, 1.12), f=3.6, focus=(-0.2, -0.3, 1.5))

@scene("tracer", 3.0, 10)
def sc_tracer(s):
    hdri(s, "studio", day(0.45, 0.16), 40)
    light("AREA", (-4, 3.0, 5), day(420, 260), day((1, 0.95, 0.88), (0.86, 0.93, 1.0)), (0, 0, 0), 3.0); light("AREA", (4.5, -1.5, 3.2), 90, (1.0, 0.88, 0.72), (0, 0, 0.3), 1.6)
    quad(60, 60, (0, 0, -0.35), mat("desk", day("#b3a694", "#0d1626"), 0.4)); keys()
    camera(s, (-2.6, -4.9, 4.1), (-1.35, 0.45, 0.3), 46, 1.8, (-1.6, 0.6, 0.7))

@scene("elements", 6.4, 13)
def sc_elements(s):
    stage(s, COL["science"], env=0.5, floor_rough=0.2)
    with group((-0.72, 0, 0), (0, 0, 17)): element_cube("Au", 1.12)
    with group((0.82, 0.2, 0), (0, 0, -14)): element_cube("Cu", 1.12)
    with group((0.04, 0.1, 1.125), (0, 0, 6)): element_cube("Ne", 1.0)
    cam(s, 9.0, 2.7, t=(0, 0, 0.98), f=4.5, focus=(0, -0.5, 1.0))

@scene("science", 6.6, 13)
def sc_science(s):
    stage(s, COL["science"], env=0.45, floor_rough=0.18)
    with group((-0.42, -0.3, 0), 0, 1.12): flask("#cf9147")
    with group((0.92, 0.42, 0)): round_flask("#3d5a88")
    with group((-1.62, 0.35, 0)):
        box((0.9, 0.34, 0.1), (0, 0, 0.05), wood("rack", "#4a2a12", "#8a5a30"), 0.02); box((0.9, 0.34, 0.06), (0, 0, 0.74), wood("rack"), 0.02)
        for x in (-0.41, 0.41): box((0.06, 0.3, 0.72), (x, 0, 0.4), wood("rack"), 0.015)
        for x, c in ((-0.22, "#c47a3a"), (0.05, "#ead9a8"), (0.3 - 0.02, "#3d5a88")):
            with group((x, 0, 0.1)): test_tube(c, 1.12, 0.1)
    cam(s, 9.0, 2.35, t=(-0.12, 0, 0.92), f=4, focus=(-0.3, -0.5, 0.8))

@scene("market", 6.6, 13)
def sc_market(s):
    stage(s, COL["finance"], env=0.45)
    with group((0.0, 0.1, 0), (0, 0, -20)): candles()
    coin((1.5, -0.95, 0.03), (0, 0, 20), 0.3); coin((1.62, -0.9, 0.09), (4, 0, 80), 0.3)
    cam(s, 9.2, 2.6, t=(0, 0, 0.98), f=4, focus=(0, -0.3, 0.9))

@scene("money", 6.6, 13)
def sc_money(s):
    stage(s, COL["finance"])
    with group((0.12, 0.1, 0), (0, 0, 32)): piggy()
    for i in range(5): coin((1.55, -0.42, 0.03 + i * 0.062), (0, 0, i * 43), 0.3)
    coin((1.12, -1.0, 0.03), (0, 0, 10), 0.3); coin((-1.5, -0.7, 0.03), (0, 0, 70), 0.3); coin((1.86, -0.7, 0.25), (66, 0, 30), 0.3)
    cam(s, 9.0, 2.5, t=(0.05, 0, 0.98), f=3.6, focus=(0, -0.5, 1.0))

def curves():
    """supply and demand drawn in enamelled wire, crossing at a glowing bead, on a marble plinth"""
    box((3.3, 1.0, 0.18), (0, 0, 0.09), marble("bwm", "#efeae0", "#a8957a", vein=0.04, rough=0.14), 0.035); z = 0.18
    tube([(-1.34, 0, z), (-1.34, 0, 2.5)], 0.03, brass(), smooth=False); tube([(-1.34, 0, z + 0.16), (1.42, 0, z + 0.16)], 0.03, brass(), smooth=False)
    for p, r in (((-1.34, 0, 2.52), (0, 0, 0)), ((1.44, 0, z + 0.16), (0, 90, 0))): cyl(0.075, 0.17, p, brass(), r, 0.0, 40, 0.004)
    tube([(-1.0, 0.03, 2.18), (-0.55, 0.03, 1.62), (0.02, 0.03, 1.2), (0.6, 0.03, 0.88), (1.16, 0.03, 0.66)], 0.052, mat("cv1", BONE, 0.16, coat=1.0))
    tube([(-1.0, -0.03, 0.6), (-0.5, -0.03, 0.8), (0.02, -0.03, 1.2), (0.55, -0.03, 1.72), (1.0, -0.03, 2.3)], 0.052, mat("cv2", day(NAVY, "#6d8ab8"), 0.16, coat=1.0))
    ball(0.12, (0.02, 0, 1.2), mat("bead", "#ffcf8a", 0.14, coat=1.0, emit="#ff9a2e", estr=1.3), 48)
    for i in range(1, 5): cyl(0.012, 0.1, (-1.34, 0, z + 0.16 + i * 0.44), brass(), (0, 90, 0), 0, 12); cyl(0.012, 0.1, (-1.34 + i * 0.58, 0, z + 0.16), brass(), bevel=0, seg=12)

@scene("econ", 6.8, 13)
def sc_econ(s):
    stage(s, COL["econ"], env=0.45)
    with group((0, 0.1, 0), (0, 0, -16)): curves()
    cam(s, 9.1, 2.4, t=(0.02, 0, 1.16), f=4, focus=(0, -0.3, 1.1))

@scene("tycoon", 7.0, 15)
def sc_tycoon(s):
    stage(s, COL["business"], halo=0.75, warm=(1.0, 0.86, 0.68))
    with group((0, 0.1, 0), (0, 0, 18), 0.98): stand()
    light("POINT", (0.1, -0.55, 1.75), 16, (1, 0.75, 0.42), size=0.2)
    cam(s, 10.0, 2.7, t=(0, 0, 1.32), f=4, focus=(0, -0.5, 1.2))

@scene("breakeven", 6.8, 13)
def sc_breakeven(s):
    stage(s, COL["business"], env=0.45)
    with group((0, 0.1, 0), (0, 0, -12)): scale()
    cam(s, 8.6, 2.3, t=(0, 0, 1.02), f=4, focus=(0, -0.4, 1.0))

@scene("scramble", 6.2, 13)
def sc_scramble(s):
    stage(s, COL["english"])
    for x, y, z, r, ch, c in ((-1.42, 0.05, 0, (0, 0, 9), "W", NAVY), (-0.55, 0, 0, (0, 0, -5), "O", NAVY), (0.47, -0.05, 0.98, (12, -16, 14), "R", CLAY), (1.36, 0.02, 0, (0, 0, -8), "D", NAVY)):
        with group((x, y, z), r): letter_block(ch, c)
    with group((1.3, -1.12, 0), (0, 0, 33), 0.5): letter_block("S", NAVY)
    with group((-1.38, -1.05, 0), (0, 0, -24), 0.5): letter_block("A", NAVY)
    cam(s, 8.2, 2.4, t=(0, 0, 0.78), f=3.4, focus=(0, -0.4, 0.8))

@scene("lexicon", 5.6, 12)
def sc_lexicon(s):
    stage(s, COL["english"], halo=0.8)
    with group((0.06, 0.35, 0), (0, 0, 14), 1.04): open_book()
    magnifier((-0.82, -0.08, 0.86), (-14, 10, -36))
    light("AREA", (0.6, -1.0, 5.5), 170, (1, 0.96, 0.9), (0, 0, 0), 1.6)
    cam(s, 7.0, 4.5, t=(0.05, 0.1, 0.34), lens=66, f=3.4, focus=(-0.6, 0, 0.6))


# ================================================================== run
def build(name, w, samples, mode="night"):
    fn, near, far, aw, ah = SCENES[name]; MODE[0] = mode; s = reset(w, int(round(w * ah / aw)), samples); fn(s); rig.link_strips(s); return s, near, far

if __name__ == "__main__":
    # python scenes.py <out_dir> <width> <samples> <day|night|both> [names...]
    out, w, samples, modes, only = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5:]
    TEX = os.path.join(out, "_tex"); os.makedirs(TEX, exist_ok=True)
    import importlib; sys.modules["scenes"] = sys.modules["__main__"]
    for extra in ("more", "hero"):
        if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), extra + ".py")): importlib.import_module(extra)
    for n in (only or list(SCENES)):
        for md in (("day", "night") if modes == "both" else (modes,)):
            dst = os.path.join(out, f"{n}_{md}.png")
            if os.environ.get("PA_SKIP") and os.path.exists(dst): continue
            t = time.time(); s, near, far = build(n, w, samples, md); render(s, dst); t1 = time.time()
            if md == "day" or modes == "night": render_depth(s, os.path.join(out, n + "_z.png"), near, far)
            print(f"DONE {n} {md} {t1 - t:.0f}s + depth {time.time() - t1:.0f}s", flush=True)
