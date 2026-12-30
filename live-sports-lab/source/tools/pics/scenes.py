"""The Sports Lab's own pictures, made in the Atlas's studio (probable-atlas/source/tools/pics/rig.py): Scout's ball, the playbook for
Learn and the podium of columns for the data hub. Same sweep, same light, same metals, so both sites look like one series.
Usage: python scenes.py <out_dir> <scale 1.0 = 1600x1000 / 960x1440> <samples> <wide|tall|both> [names...]"""
import math, os, random, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); ATLAS = os.path.join(HERE, '..', '..', '..', '..', 'probable-atlas', 'source', 'tools', 'pics'); sys.path.insert(0, ATLAS); sys.dont_write_bytecode = True
import numpy as np
from rig import *
import rig
from PIL import Image, ImageDraw, ImageFilter, ImageFont
rig.FONT_DIRS += ["/usr/share/fonts"]; SCENES, SHAPE, TEX = {}, ["wide"], "/tmp"
def scene(fn): SCENES[fn.__name__[3:]] = fn; return fn
def shot(s, d=8.6, z=2.5, t=(0, 0, 0.82), lens=70, f=3.4, focus=None, sx=-0.15, sy=0.0, tk=1.22, tsx=0.0, tsy=-0.13):
    tall = SHAPE[0] == "tall"; k = tk if tall else 1.0
    return camera(s, (0, -d * k, z * (1 + (k - 1) * 0.6)), t, lens, f, focus or (t[0], t[1] - 0.4, t[2]), (tsx, tsy) if tall else (sx, sy))
def wash(color, loc, target, e=500, size=1.2, spot=80): l = light("SPOT", loc, e, lin(color), target, size, spot, 1.0); l.visible_glossy = False; return l


# ------------------------------------------------------------------ the balls
def leather(name, c, rough=0.42, bump=0.5, scale=70, coat=0.25): return mat(name, c, rough, coat=coat, coat_rough=0.3, bump=bump, bscale=scale, smudge=0.12)
def on(r, a, b): return (r * math.cos(b) * math.cos(a), r * math.cos(b) * math.sin(a), r * math.sin(b))
def small_circle(r, tilt, m, th):   # a seam that curves round one side of the ball, as on a basketball
    k = r * math.sin(tilt); q = r * math.cos(tilt); return [torus(q, th, (0, sg * k, 0), m, (90, 0, 0), 128, 14) for sg in (-1, 1)]
def basketball(r, m, seam, th=0.009):
    ball(r, (0, 0, 0), m, 96); torus(r, th * r, (0, 0, 0), seam, (0, 0, 0), 160, 14); torus(r, th * r, (0, 0, 0), seam, (0, 90, 0), 160, 14); small_circle(r, R(40), seam, th * r)
def seam_curve(r, n=240, A=0.44):   # the one line that runs all round a baseball or a tennis ball
    o = []
    for i in range(n):
        T = 4 * math.pi * i / n; p = math.pi / 2 - (math.pi / 2 - A) * math.cos(T); q = T / 2 + A * math.sin(2 * T); o.append((r * math.sin(p) * math.cos(q), r * math.sin(p) * math.sin(q), r * math.cos(p)))
    return o
def baseball(r, m=None, st=None):
    ball(r, (0, 0, 0), m or leather("hide", "#ece4d2", 0.5, 0.18, 120, 0.1), 96); st = st or mat("thread", "#8f2f2b", 0.55); P = [Vector(p) for p in seam_curve(r * 1.0, 216)]; n = len(P)
    for i in range(0, n):   # small v-shaped stitches across the seam
        a, b = P[i], P[(i + 1) % n]; t = (b - a).normalized(); u = a.normalized(); w = t.cross(u).normalized()
        for sg in (-1, 1): c = a + w * sg * 0.012 * r; e = a + w * sg * 0.082 * r - t * 0.03 * r; tube([tuple(c.normalized() * r * 1.003), tuple(((c + e) / 2).normalized() * r * 1.016), tuple(e.normalized() * r * 1.0)], 0.0085 * r, st, res=3)
def tennis_ball(r):
    ball(r, (0, 0, 0), mat("felt", "#b9bd4c", 0.95, sheen=0.9, bump=1.0, bscale=160), 96); tube(seam_curve(r * 1.0, 120), 0.026 * r, mat("rubber", "#eceade", 0.7), cyclic=True)
def golf_ball(r, seg=420):
    a = np.linspace(0, 2 * np.pi, seg, endpoint=False); b = np.linspace(-np.pi / 2, np.pi / 2, seg // 2 + 1); A, B = np.meshgrid(a, b); P = np.stack([np.cos(B) * np.cos(A), np.cos(B) * np.sin(A), np.sin(B)], -1).reshape(-1, 3)
    k = np.arange(340); z = 1 - 2 * (k + .5) / 340; ph = np.pi * (1 + 5 ** .5) * k; D = np.stack([np.sqrt(1 - z * z) * np.cos(ph), np.sqrt(1 - z * z) * np.sin(ph), z], -1); d = np.arccos(np.clip(np.concatenate([(P[i:i + 20000] @ D.T).max(1) for i in range(0, len(P), 20000)]), -1, 1)); w = 0.098
    P = P * (r * (1 - 0.021 * np.sqrt(np.clip(1 - (d / w) ** 2, 0, 1))))[:, None]; n = len(b); F_ = [(j * seg + i, j * seg + (i + 1) % seg, (j + 1) * seg + (i + 1) % seg, (j + 1) * seg + i) for j in range(n - 1) for i in range(seg)]; mesh("golf", P.tolist(), F_, mat("gb", "#f1f0ec", 0.2, coat=1.0, sss=0.05))
def soccer_ball(r, light_=None, dark=None, n=9):
    g = (1 + 5 ** .5) / 2; V = [Vector(v).normalized() for v in ((0, 1, g), (0, -1, g), (0, 1, -g), (0, -1, -g), (1, g, 0), (-1, g, 0), (1, -g, 0), (-1, -g, 0), (g, 0, 1), (-g, 0, 1), (g, 0, -1), (-g, 0, -1))]; e = min((V[0] - v).length for v in V[1:]) * 1.01; N = {i: [j for j in range(12) if j != i and (V[i] - V[j]).length < e] for i in range(12)}
    lt, dk = light_ or leather("panel", "#ece9e1", 0.34, 0.1, 150, 0.6), dark or leather("panel2", "#1d2f49", 0.34, 0.1, 150, 0.6); polys = []
    def ring(c, pts): z = c.normalized(); x = (pts[0] - z * pts[0].dot(z)).normalized(); y = z.cross(x); return sorted(pts, key=lambda p: math.atan2(p.dot(y), p.dot(x)))
    for i in range(12): polys.append((ring(V[i], [V[i] * 2 / 3 + V[j] / 3 for j in N[i]]), dk))
    for i in range(12):
        for j in N[i]:
            for k in N[i]:
                if i < j < k and k in N[j]: T = [V[i], V[j], V[k]]; c = (T[0] + T[1] + T[2]) / 3; polys.append((ring(c, [T[a] * 2 / 3 + T[b] / 3 for a in range(3) for b in range(3) if a != b]), lt))
    for pts, m in polys:
        c = sum(pts, Vector()) / len(pts); vs, fs = [], []
        for q in range(len(pts)):
            a, b = pts[q], pts[(q + 1) % len(pts)]; o = len(vs); idx = {}
            for u in range(n + 1):
                for w in range(u + 1):
                    t = u / n; p = c * (1 - t) + (a * (1 - w / u) + b * (w / u) if u else c) * t; idx[u, w] = len(vs); vs.append(tuple(p.normalized() * r * (1 - 0.045 * t ** 9)))
            for u in range(n):
                for w in range(u + 1):
                    fs.append((idx[u, w], idx[u + 1, w], idx[u + 1, w + 1]))
                    if w < u: fs.append((idx[u, w], idx[u + 1, w + 1], idx[u, w + 1]))
        ob = mesh("panel", vs, fs, m); bm = bmesh.new(); bm.from_mesh(ob.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-5); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(ob.data); bm.free(); rig._smooth(ob.data)
def football(L=0.62, r=0.36):
    prof = lambda k=1.0, a=-1.0, b=1.0, n=60: [(k * r * max(0, 1 - abs(t) ** 1.9) ** 0.86, t * L) for t in np.linspace(a, b, n)]; m = leather("pigskin", "#6d3a22", 0.46, 0.7, 85, 0.2); lathe(prof(), m); w = mat("stripe", "#ece6d8", 0.55)
    for a, b in ((-0.68, -0.58), (0.58, 0.68)): lathe(prof(1.006, a, b, 8), w)
    for k in range(8): z = (k - 3.5) * 0.062; x = r * max(0, 1 - abs(z / L) ** 1.9) ** 0.86; box((0.03, 0.12, 0.022), (x + 0.008, 0, z), w, 0.009)
    tube([(r * max(0, 1 - abs(z / L) ** 1.9) ** 0.86 + 0.003, 0, z) for z in np.linspace(-0.26, 0.26, 9)], 0.011, w)
def puck(r=0.3): cyl(r, 0.2, (0, 0, 0.1), mat("puck", "#15181d", 0.5, bump=0.3, bscale=120, coat=0.12), bevel=0.022); torus(r * 0.62, 0.006, (0, 0, 0.2), mat("ring", "#3a4048", 0.5)); disc(r * 0.6, (0, 0, 0.2015), mat("ptop", "#1c222b", 0.55))
def whistle(m, cord=None):
    lathe([(0, -0.16), (0.27, -0.16), (0.30, -0.13), (0.30, 0.13), (0.27, 0.16), (0, 0.16)], m, (0, 0, 0.3), (90, 0, 0)); box((0.62, 0.30, 0.17), (0.36, 0, 0.51), m, 0.03); box((0.10, 0.24, 0.06), (0.16, 0, 0.60), mat("slot", "#07090c", 0.6), 0.01); torus(0.075, 0.014, (-0.33, 0, 0.42), m, (90, 0, 0))
    if cord: tube(cord, 0.022, mat("cord", "#1b2d48", 0.8, bump=0.6, bscale=200))


# ------------------------------------------------------------------ the pictures
@scene
def sc_scout(s):
    """a navy leather ball with brass seams, a chrome whistle beside it: the scout who watches every game"""
    stage(s, "#21344f", env=0.36, depth=4.6, key=1.12, warm=(1.0, 0.93, 0.82)); wash("#0b1626", (-4, 0, 5), (-4, 6, 2), 700); wash("#c9a263", (3.8, 1.2, 3.6), (3.4, 6, 1.9), 300, spot=62)
    with group((0, 0, 1.03), (14, -22, 24)): basketball(1.0, leather("navy", "#1c3558", 0.36, 0.55, 58, 0.5), brass(), 0.017)
    with group((1.16, -1.08, 0.0), (0, 0, 204), 0.6): whistle(chrome(), [(-0.33, 0, 0.36), (-0.62, 0.1, 0.10), (-1.0, 0.3, 0.024), (-1.3, -0.1, 0.024), (-0.8, -0.55, 0.024), (0.1, -0.5, 0.024), (0.9, -0.7, 0.024)])
    light("AREA", (-2.0, -4.6, 3.8), 170, (1.0, 0.95, 0.88), (0, 0, 1.1), 2.2); shot(s, 8.6, 2.1, (0, 0, 1.04), 74, 3.6, (0, -0.8, 1.1), tk=1.24)

def play_board(p, W=2200, H=1500):
    """a coach's board: chalk circles, crosses and three routes"""
    rnd = random.Random(7); im = Image.new('RGB', (W, H), '#16263a'); d = ImageDraw.Draw(im, 'RGBA')
    for _ in range(90): x, y = rnd.random() * W, rnd.random() * H; d.ellipse((x - 220, y - 60, x + 220, y + 60), fill=(255, 255, 255, 3))
    im = im.filter(ImageFilter.GaussianBlur(26)); ch = Image.new('L', (W, H), 0); c = ImageDraw.Draw(ch)
    def line(P, w=11):
        for a, b in zip(P[:-1], P[1:]):
            n = max(2, int(math.dist(a, b) / 3))
            for k in range(n): x, y = a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n; q = w * (0.72 + 0.4 * rnd.random()) / 2; c.ellipse((x - q, y - q, x + q, y + q), fill=int(175 + 70 * rnd.random()))
    def bez(p0, p1, p2, p3, n=60): return [tuple((1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * e + t ** 3 * f for a, b, e, f in zip(p0, p1, p2, p3)) for t in [k / n for k in range(n + 1)]]
    def head(P, w=11): (x0, y0), (x1, y1) = P[-6], P[-1]; a = math.atan2(y1 - y0, x1 - x0); [line([(x1, y1), (x1 - 62 * math.cos(a + g), y1 - 62 * math.sin(a + g))], w) for g in (0.5, -0.5)]
    def ring(x, y, r=46): line([(x + r * math.cos(t / 20 * math.pi), y + r * math.sin(t / 20 * math.pi)) for t in range(41)], 11)
    def cross(x, y, r=42): line([(x - r, y - r), (x + r, y + r)]); line([(x - r, y + r), (x + r, y - r)])
    line([(110, 760), (W - 110, 760)], 7)
    for k in range(5): ring(840 + k * 135, 850)
    ring(1110, 1010); ring(1110, 1190); ring(330, 850); ring(1900, 850); ring(1660, 930)
    for x, y in ((880, 660), (1040, 660), (1200, 660), (1360, 660), (980, 500), (1280, 500), (340, 560), (1890, 540), (1110, 260)): cross(x, y)
    for P in (bez((330, 790), (330, 480), (330, 330), (760, 170)), bez((1900, 790), (1900, 470), (1820, 380), (1500, 330)), bez((1160, 1190), (1420, 1230), (1640, 1180), (1760, 1010))): line(P, 12); head(P, 12)
    ch = Image.composite(ch, Image.new('L', (W, H), 0), Image.effect_noise((W, H), 90).point(lambda v: 255 if v > 78 else 120)).filter(ImageFilter.GaussianBlur(1.1)); im.paste(Image.new('RGB', (W, H), '#eee9dc'), (0, 0), ch); im.save(p)

@scene
def sc_learn(s):
    """a coach's board with a play in chalk, a football, a basketball and a whistle in front of it"""
    p = os.path.join(TEX, 'board.png'); play_board(p) if not os.path.exists(p) else None
    stage(s, "#2b4058", env=0.34, depth=4.4, key=1.05, warm=(1.0, 0.92, 0.8)); wash("#0d1828", (-4.6, 0, 5), (-4.4, 6, 2.2), 760); wash("#d8b67c", (4, 1.2, 4), (3.6, 6, 2.0), 380, spot=64); fr = wood("frame", "#2a170c", "#6f4426", 1.5, coat=0.5)
    with group((0.1, 1.05, 0.0), (-9, 0, -5)):
        quad(3.46, 2.36, (0, 0, 1.36), image_mat("board", p, 0.74), (90, 0, 0)); box((3.66, 0.10, 0.12), (0, 0.02, 0.14), fr, 0.02); box((3.66, 0.10, 0.12), (0, 0.02, 2.58), fr, 0.02); [box((0.12, 0.10, 2.56), (x, 0.02, 1.36), fr, 0.02) for x in (-1.77, 1.77)]; box((3.5, 0.03, 2.4), (0, 0.05, 1.36), mat("back", "#1a1410", 0.7), 0.005); box((3.0, 0.22, 0.04), (0, -0.12, 0.13), fr, 0.01)
        [cyl(0.035, 0.42, (-0.5 + k * 0.52, -0.13, 0.19), mat("chalk" + c, c, 0.95), (0, 90, 8 * k), 0.006) for k, c in enumerate(("#f1ede2", "#d9c08a"))]
    with group((-1.12, -0.72, 0.37), (0, 78, 24)): football(0.62, 0.36)
    with group((1.22, -0.42, 0.62), (20, -16, 40)): basketball(0.62, leather("bball", "#8a4c2b", 0.44, 0.75, 70, 0.2), mat("bseam", "#17120f", 0.6), 0.014)
    with group((0.18, -1.42, 0.0), (0, 0, 208), 0.56): whistle(brass(), [(-0.33, 0, 0.36), (-0.6, -0.1, 0.1), (-0.9, -0.45, 0.026), (-0.5, -0.95, 0.026), (0.2, -0.8, 0.026), (0.7, -1.2, 0.026), (1.5, -1.1, 0.026)])
    light("AREA", (-2.6, -4.0, 3.8), 150, (1.0, 0.95, 0.86), (0, 0, 1.0), 1.8); shot(s, 9.6, 2.9, (0.05, 0.2, 1.12), 60, 4.6, (0.2, -0.5, 0.9), tk=1.3, tsy=-0.12)

@scene
def sc_hub(s):
    """five columns of different height, each with a ball on top, and a brass line that joins them: sport as a chart"""
    stage(s, "#1f3148", env=0.36, depth=4.8, key=1.08, warm=(1.0, 0.93, 0.82)); wash("#0b1524", (-4.6, 0, 5), (-4.4, 6, 2.2), 780); wash("#c9a263", (4.2, 1.2, 4), (3.7, 6, 2.0), 340, spot=64)
    H, X = [0.62, 1.12, 0.88, 1.62, 2.18], [-1.92, -0.96, 0.0, 0.96, 1.92]; body = mat("col", "#33496a", 0.32, coat=0.7, smudge=0.1); cap = brass(); P = []
    for i, (x, h) in enumerate(zip(X, H)): box((0.70, 0.70, h), (x, 0, h / 2), body, 0.035); box((0.74, 0.74, 0.035), (x, 0, h + 0.012), cap, 0.012); P.append((x, -0.52, h + 0.02))
    z = lambda i: H[i] + 0.03
    with group((X[0], 0, z(0) + 0.29), (10, 0, 30)): baseball(0.29)
    with group((X[1], 0, z(1) + 0.33), (18, 0, 16)): soccer_ball(0.33)
    with group((X[2], 0, z(2)), (0, 0, 0)): puck(0.29)
    with group((X[2], 0, z(2) + 0.2 + 0.15), (0, 0, 0)): golf_ball(0.15)
    with group((X[3], 0, z(3) + 0.27), (30, 20, 0)): tennis_ball(0.27)
    with group((X[4], 0, z(4) + 0.38), (16, -18, 30)): basketball(0.38, leather("bball", "#8a4c2b", 0.44, 0.75, 70, 0.2), mat("bseam", "#17120f", 0.6), 0.014)
    light("AREA", (-2.4, -4.6, 4.2), 170, (1.0, 0.95, 0.88), (0, 0, 1.2), 2.0); shot(s, 12.6, 3.3, (0.0, 0, 1.24), 58, 6.5, (0, -0.4, 1.3), tk=1.34, tsy=-0.12)


def slate(s, c="#22344d", w1="#0b1626", w2="#c9a263", depth=4.6, key=1.1):
    stage(s, c, env=0.35, depth=depth, key=key, warm=(1.0, 0.93, 0.82)); wash(w1, (-4.4, 0, 5), (-4.2, 6, 2.1), 760); wash(w2, (4.0, 1.2, 3.9), (3.6, 6, 2.0), 330, spot=63)
    light("AREA", (-2.3, -4.5, 4.0), 160, (1.0, 0.95, 0.88), (0, 0, 1.0), 2.0)
def chalk(): return mat("line", "#e9e4d8", 0.7, bump=0.25, bscale=60)
def net(P, Q, nu, nv, sag, m, r=0.007):   # a net between two edges given as functions of u, hanging a little
    pt = lambda u, v: tuple((Vector(P(u)) * (1 - v) + Vector(Q(u)) * v) - Vector((0, 0, sag * math.sin(math.pi * v) * (0.6 + 0.4 * math.sin(math.pi * u)))))
    for i in range(nu + 1): tube([pt(i / nu, v / 10) for v in range(11)], r, m, res=2)
    for j in range(1, nv): tube([pt(u / 24, j / nv) for u in range(25)], r, m, res=2)

@scene
def sc_football(s):
    """a football on a brass tee on the goal line, the posts behind it"""
    slate(s); br = brass(); [box((9, 0.09, 0.006), (0, y, 0.003), chalk(), 0) for y in (-1.75, 1.55)]
    for x in np.arange(-3.5, 3.6, 0.5): box((0.05, 0.26, 0.006), (float(x), 0.45, 0.003), chalk(), 0)
    with group((0.1, -0.55, 0.0)):
        lathe([(0, 0), (0.34, 0), (0.35, 0.03), (0.30, 0.06), (0.16, 0.10), (0.11, 0.18), (0.17, 0.26), (0.15, 0.27), (0.0, 0.17)], br, smooth_iter=2)
        with group((0.0, 0, 1.02), (9, -9, -62), 1.24): football()
    with group((0.35, 2.6, 0)): tube([(0, 0, 0), (0, 0, 1.0), (0, 0, 1.46)], 0.055, br, smooth=False); tube([(-1.42, 0, 1.46), (1.42, 0, 1.46)], 0.05, br, smooth=False); [tube([(x, 0, 1.44), (x, 0, 4.4)], 0.042, br, smooth=False) for x in (-1.4, 1.4)]
    shot(s, 8.8, 1.5, (0.05, 0, 1.18), 62, 2.8, (0.1, -0.8, 1.0), tk=1.26)

@scene
def sc_basketball(s):
    """the ball a hand's width above a brass rim, with a rope net and a glass backboard"""
    slate(s); br = brass(); rope = mat("rope", "#e8e2d2", 0.85, bump=0.6, bscale=220); z, r = 1.62, 0.66
    torus(r, 0.032, (0, 0, z), br, seg=160); box((0.34, 0.30, 0.10), (0, r + 0.16, z), br, 0.02); n = 12
    top = lambda a: (r * math.cos(a), r * math.sin(a), z - 0.03); lev = [(0.60, 0.30), (0.50, 0.58), (0.42, 0.86), (0.40, 1.10)]
    for sg in (1, -1):
        for k in range(n):
            a = 2 * math.pi * k / n; P = [top(a)] + [(q * math.cos(a + sg * (j + 1) * math.pi / n), q * math.sin(a + sg * (j + 1) * math.pi / n), z - h) for j, (q, h) in enumerate(lev)]; tube(P, 0.013, rope, res=4)
    box((3.1, 0.05, 1.9), (0, r + 0.36, z + 0.72), mat("board", (0.80, 0.88, 0.96), 0.42, trans=0.94, ior=1.12), 0.02); w = mat("mark", "#e9e4d8", 0.5)
    [box((3.1, 0.06, 0.05), (0, r + 0.36, h), w, 0.01) for h in (z - 0.23, z + 1.67)]; [box((0.05, 0.06, 1.9), (x, r + 0.36, z + 0.72), w, 0.01) for x in (-1.55, 1.55)]; [box((1.1, 0.055, 0.045), (0, r + 0.355, h), w, 0) for h in (z + 0.12, z + 0.86)]; [box((0.045, 0.055, 0.78), (x, r + 0.355, z + 0.49), w, 0) for x in (-0.53, 0.53)]
    with group((0.02, -0.02, z + 0.62), (24, -20, 30)): basketball(0.56, leather("bball", "#8a4c2b", 0.44, 0.75, 70, 0.2), mat("bseam", "#17120f", 0.6), 0.013)
    shot(s, 9.2, 0.9, (0.0, 0, 1.72), 60, 3.6, (0, -0.5, 2.0), tk=1.26)

@scene
def sc_baseball(s):
    """a ball and an ash bat on home plate"""
    slate(s); plate = [(-0.95, -0.7), (0.95, -0.7), (0.95, 0.25), (0, 1.15), (-0.95, 0.25)]; pl = mat("plate", "#e8e4da", 0.6, bump=0.12, bscale=60)
    mesh("plate", [(x, y, z) for z in (0, 0.09) for x, y in plate], [(4, 3, 2, 1, 0), (5, 6, 7, 8, 9)] + [(i, (i + 1) % 5, 5 + (i + 1) % 5, 5 + i) for i in range(5)], pl, smooth=False, bevel=0.03)
    prof = [(0, 0), (0.17, 0.0), (0.175, 0.04), (0.10, 0.10), (0.085, 0.3), (0.092, 0.9), (0.13, 1.7), (0.215, 2.6), (0.235, 3.2), (0.23, 3.55), (0.17, 3.66), (0, 3.68)]
    with group((-1.75, 0.55, 0.235), (0, 90, 11)): lathe(prof, wood("ash", "#7a5230", "#c79a63", 1.1, coat=0.7, axis="Z"), smooth_iter=3); cyl(0.103, 0.62, (0, 0, 0.5), mat("grip", "#1b2c46", 0.75, bump=0.7, bscale=90), bevel=0.004, r2=0.108)
    with group((0.62, -0.86, 0.46), (18, 26, 42)): baseball(0.46)
    with group((-0.62, -1.15, 0.46), (60, -30, 10)): baseball(0.46)
    shot(s, 8.4, 2.6, (0.1, 0, 0.66), 66, 3.4, (0.4, -1.0, 0.5), tk=1.28, tsy=-0.16)

@scene
def sc_hockey(s):
    """a stick and two pucks on the ice, the blue line running away"""
    slate(s, "#2a3f5b"); ice = mat("ice", "#dbe4ec", 0.26, coat=0.5, coat_rough=0.2, smudge=0.2, bump=0.06, bscale=14); box((9, 5.2, 0.04), (0, 0, 0.0), ice, 0.01); box((0.34, 5.2, 0.004), (1.7, 0, 0.0225), mat("blue", "#27508c", 0.2, coat=0.8), 0); torus(1.5, 0.014, (-1.0, 0.3, 0.02), mat("red", "#8f2f36", 0.25, coat=0.6), seg2=6)
    sh = mat("shaft", "#16263c", 0.3, coat=0.8, smudge=0.1); tape = mat("tape", "#ebe6da", 0.85, bump=0.4, bscale=120)
    with group((0.35, -0.15, 0.03), (0, 0, 8)):
        with group((0.02, 0, 0.22), (0, -33, 0)): box((0.10, 0.17, 4.2), (0, 0, 2.05), sh, 0.03); box((0.112, 0.182, 0.7), (0, 0, 3.8), tape, 0.03)
        sheet(lambda u, v: (-0.02 + 1.18 * u, 0.16 * u * u, 0.02 + (0.34 + 0.06 * math.sin(u * 3)) * v + 0.05 * u * v), 30, 6, tape, thick=0.06)
    with group((1.05, -0.78, 0.02)): puck(0.36)
    with group((-1.15, -0.95, 0.02)): puck(0.36)
    shot(s, 8.6, 1.9, (0.0, 0, 0.82), 62, 3.2, (0.9, -0.9, 0.3), tk=1.28)

@scene
def sc_soccer(s):
    """the ball on its spot, the goal and its net behind"""
    slate(s, "#24384a"); w = mat("post", "#eceae4", 0.3, coat=0.8); cyl(0.17, 0.006, (0.1, -0.7, 0.003), chalk(), bevel=0); box((9, 0.09, 0.006), (0, 1.9, 0.003), chalk(), 0)
    with group((0.1, -0.7, 0.82), (22, -12, 20)): soccer_ball(0.82)
    with group((0.2, 2.1, 0)):
        tube([(-2.1, 0, 0), (-2.1, 0, 2.7), (2.1, 0, 2.7), (2.1, 0, 0)], 0.075, w, smooth=False); n_ = mat("net", "#c8d0da", 0.8); net(lambda u: (-2.1 + 4.2 * u, 0, 2.7), lambda u: (-2.1 + 4.2 * u, 1.3, 0.0), 26, 16, 0.12, n_, 0.008)
    shot(s, 8.8, 1.7, (0.05, 0, 1.0), 62, 2.8, (0.1, -1.2, 0.8), tk=1.26)

@scene
def sc_tennis(s):
    """a racket leaning on the net cord, three balls in front"""
    slate(s, "#23363f"); w = mat("tape", "#ece8de", 0.7, bump=0.2, bscale=120); g = mat("netc", "#101820", 0.7); box((9, 0.09, 0.006), (0, -1.7, 0.003), chalk(), 0)
    with group((0, 1.35, 0)): box((9.6, 0.05, 0.20), (0, 0, 1.72), w, 0.02); net(lambda u: (-4.8 + 9.6 * u, 0, 1.64), lambda u: (-4.8 + 9.6 * u, 0, 0.02), 74, 13, 0.0, g, 0.010); box((0.18, 0.06, 1.7), (0.1, -0.012, 0.86), w, 0.01)
    fr = mat("frame", "#1c3558", 0.22, coat=1.0, smudge=0.08); st = mat("string", "#e6dfc9", 0.45)
    with group((0.55, 0.15, 0.10), (-23, 0, 14), 0.92):
        with group((0, 0, 2.28)): o = torus(0.66, 0.046, (0, 0, 0), fr, (90, 0, 0), 128, 16); o.scale = (1.0, 1.30, 1.0); a, b = 0.63, 0.63 * 1.30
        with group((0, 0, 2.28)):
            for k in range(-7, 8): x = k * 0.083; h = b * math.sqrt(max(0, 1 - (x / a) ** 2)); tube([(x, 0, -h), (x, 0, h)], 0.0065, st, smooth=False, res=2)
            for k in range(-9, 10): z = k * 0.086; h = a * math.sqrt(max(0, 1 - (z / b) ** 2)); tube([(-h, 0.006, z), (h, 0.006, z)], 0.0065, st, smooth=False, res=2)
        tube([(-0.42, 0, 1.63), (-0.16, 0, 1.24), (-0.05, 0, 0.98)], 0.042, fr); tube([(0.42, 0, 1.63), (0.16, 0, 1.24), (0.05, 0, 0.98)], 0.042, fr); box((0.16, 0.12, 1.02), (0, 0, 0.5), mat("hold", "#2b1a12", 0.8, bump=0.7, bscale=70), 0.04); box((0.19, 0.15, 0.05), (0, 0, 0.0), brass(), 0.02)
    for x, y, q in ((-0.72, -0.95, 10), (-0.02, -1.25, 60), (-1.3, -0.35, 130)):
        with group((x, y, 0.33), (30, q, q)): tennis_ball(0.33)
    shot(s, 8.8, 1.9, (0.0, 0, 1.12), 62, 3.0, (-0.2, -1.1, 0.5), tk=1.26)

@scene
def sc_golf(s):
    """a ball at the edge of the cup, the pin and a putter"""
    slate(s, "#24383a"); br = brass(); cyl(0.34, 0.02, (0.72, 0.35, 0.0), mat("cup", "#04070a", 0.9), bevel=0); torus(0.34, 0.012, (0.72, 0.35, 0.01), mat("lip", "#e9e4d8", 0.6), seg2=8)
    tube([(0.72, 0.35, 0), (0.72, 0.35, 2.92)], 0.032, mat("pin", "#ece8dc", 0.35, coat=0.7), smooth=False); sheet(lambda u, v: (0.75 + 1.25 * u, 0.35 + 0.14 * math.sin(u * 6.2 + v) * u, 2.12 + 0.74 * v - 0.10 * u), 40, 12, mat("flag", "#7a2f38", 0.75, sheen=0.4), thick=0.012)
    with group((-0.10, -0.62, 0.46), (20, 10, 0), 1.0): golf_ball(0.46)
    with group((-1.28, -0.30, 0.0), (0, 0, 24)): box((0.86, 0.26, 0.20), (0, 0, 0.11), chrome(), 0.04); box((0.5, 0.02, 0.10), (0, -0.131, 0.11), br, 0.004); tube([(-0.30, 0, 0.18), (-0.34, 0, 0.5), (-0.72, 0.1, 3.4)], 0.034, steel(), smooth=False); tube([(-0.66, 0.08, 2.9), (-0.86, 0.14, 4.4)], 0.06, mat("gg", "#14233a", 0.8, bump=0.6, bscale=80), smooth=False)
    shot(s, 8.8, 1.7, (0.0, 0, 1.0), 62, 2.9, (-0.1, -1.0, 0.5), tk=1.26)

@scene
def sc_ufc(s):
    """a champion's belt in brass and leather in front of the fence of the octagon"""
    slate(s, "#2c3340"); br = brass(); lt = leather("strap", "#171c26", 0.5, 0.6, 90, 0.25); wire = mat("wire", "#0e1319", 0.45, 0.6)
    with group((0, 2.2, 0)):
        for x in (-2.6, 0.0, 2.6): box((0.26, 0.26, 3.7), (x, 0, 1.85), mat("pad", "#1a2738", 0.6, bump=0.3, bscale=80), 0.08)
        for k in range(-24, 25):
            for sg in (1, -1): x0 = k * 0.24; tube([(x0, 0.0, 0.1), (x0 + sg * 3.3, 0.0, 3.4)], 0.013, wire, smooth=False, res=2)
        box((9, 0.2, 0.2), (0, 0, 3.5), mat("pad", "#1a2738", 0.6), 0.08)
    def strap(u, v, sg): a = u * 1.25; return (sg * (0.55 + 1.65 * math.sin(a) / math.sin(1.25) * 0.98), 1.25 * (1 - math.cos(a)), 0.30 + (0.78 - 0.18 * u) * v + 0.0)
    with group((0.05, -0.55, 0.28), (-12, 0, -6), 1.12):
        for sg in (-1, 1): sheet(lambda u, v, sg=sg: strap(u, v, sg), 40, 6, lt, thick=0.07)
        with group((0, -0.10, 0.70), (90, 0, 0)):
            o = lathe([(0, 0.0), (0.98, 0.0), (1.02, 0.03), (1.0, 0.07), (0.92, 0.075), (0.88, 0.05), (0.62, 0.05), (0.58, 0.085), (0.50, 0.09), (0.47, 0.06), (0, 0.08)], br, smooth_iter=1); o.scale = (1.0, 0.86, 1.0)
            for k in range(8): a = 2 * math.pi * (k + 0.5) / 8; ball(0.055, (0.76 * math.cos(a), 0.65 * math.sin(a), 0.07), mat("gem", "#1f3d66", 0.05, coat=1.0, trans=0.4), 24)
            V = []; [V.append(((0.40 if i % 2 == 0 else 0.17) * math.sin(i * math.pi / 5), (0.40 if i % 2 == 0 else 0.17) * math.cos(i * math.pi / 5) * 0.95, 0.09)) for i in range(10)]; mesh("star", [(0, 0, 0.15)] + V, [(0, 1 + (i + 1) % 10, 1 + i) for i in range(10)], chrome(), smooth=False)
        for sg in (-1, 1):
            with group((sg * 1.58, 0.14, 0.66), (90, 0, sg * -30)): lathe([(0, 0.0), (0.36, 0.0), (0.38, 0.03), (0.35, 0.06), (0.26, 0.05), (0.24, 0.07), (0, 0.075)], br, smooth_iter=1)
    shot(s, 8.6, 1.7, (0.0, 0, 1.06), 62, 3.2, (0, -0.8, 1.0), tk=1.26)

def board_png(p, W=2000, H=760):
    """an old lamp scoreboard: home 24, visitors 21, fourth quarter, 1:52"""
    DG = {'0': '1110111', '1': '0010010', '2': '1011101', '3': '1011011', '4': '0111010', '5': '1101011', '6': '1101111', '7': '1010010', '8': '1111111', '9': '1111011'}; im = Image.new('RGB', (W, H), '#0a111c'); d = ImageDraw.Draw(im)
    def lamps(x, y, h, ch, on_=(255, 214, 148)):
        w = h * 0.52; seg = [((0, 0), (1, 0)), ((0, 0), (0, .5)), ((1, 0), (1, .5)), ((0, .5), (1, .5)), ((0, .5), (0, 1)), ((1, .5), (1, 1)), ((0, 1), (1, 1))]
        for k, (a, b) in enumerate(seg):
            for i in range(6): q = i / 5; px, py = x + (a[0] + (b[0] - a[0]) * q) * w, y + (a[1] + (b[1] - a[1]) * q) * h; r = h * 0.036; c = on_ if DG[ch][k] == '1' else (26, 34, 46); d.ellipse((px - r, py - r, px + r, py + r), fill=c)
    for i, ch in enumerate('24'): lamps(150 + i * 235, 250, 330, ch)
    for i, ch in enumerate('21'): lamps(1420 + i * 235, 250, 330, ch)
    for x, ch in ((770, '1'), (980, '5'), (1140, '2')): lamps(x, 300, 210, ch, (214, 228, 246))
    [d.ellipse((925 - 10, y - 10, 925 + 10, y + 10), fill=(214, 228, 246)) for y in (365, 445)]; f = ImageFont.truetype(rig.font_path('ArchivoNarrow') if any('ArchivoNarrow' in x for r_, _, fs in os.walk('/usr/share/fonts') for x in fs) else rig.font_path('Inter'), 84)
    for x, tx in ((318, 'HOME'), (1000, 'QUARTER 4'), (1590, 'GUEST')): b = d.textbbox((0, 0), tx, font=f); d.text((x - b[2] / 2, 96), tx, font=f, fill=(226, 224, 214))
    im.save(p)

@scene
def sc_lab(s):
    """a lit scoreboard over a row of balls: every game on one page"""
    p = os.path.join(TEX, 'score.png'); board_png(p) if not os.path.exists(p) else None
    slate(s, "#1e2f47", depth=5.0); br = brass(); body = mat("case", "#1a2b44", 0.34, coat=0.7, smudge=0.1)
    with group((0.1, 1.5, 1.05), (-4, 0, -4)):
        box((4.5, 0.42, 1.86), (0, 0.22, 1.32), body, 0.06); quad(4.18, 1.59, (0, -0.005, 1.32), image_mat("lamps", p, 0.92, emit=3.2), (90, 0, 0)); [box((4.34, 0.05, 0.035), (0, 0.0, z), br, 0.01) for z in (0.50, 2.14)]; [box((0.16, 0.16, 1.5), (x, 0.24, -0.32), body, 0.03) for x in (-1.6, 1.6)]
    with group((-1.95, -0.35, 0.40), (10, 0, 30)): baseball(0.40)
    with group((-0.98, -0.55, 0.52), (18, 0, 16)): soccer_ball(0.52)
    with group((0.18, -0.45, 0.60), (16, -18, 30)): basketball(0.60, leather("bball", "#8a4c2b", 0.44, 0.75, 70, 0.2), mat("bseam", "#17120f", 0.6), 0.014)
    with group((1.42, -0.55, 0.40), (0, 80, -16), 1.08): football(0.62, 0.36)
    with group((0.92, -1.28, 0.24), (30, 20, 0)): tennis_ball(0.24)
    with group((-0.40, -1.35, 0.0)): puck(0.27)
    with group((1.75, -1.45, 0.14)): golf_ball(0.14)
    shot(s, 11.6, 2.4, (0.0, 0.2, 1.3), 58, 4.4, (0.1, -0.7, 0.7), sx=-0.19, tk=1.2, tsy=-0.12)


def build(name, scale, samples, shape):
    SHAPE[0] = shape; w, h = (1600, 1000) if shape == "wide" else (960, 1440); s = reset(int(w * scale), int(h * scale), samples); SCENES[name](s); rig.link_strips(s); return s

if __name__ == "__main__":
    out, scale, samples, shapes, only = sys.argv[1], float(sys.argv[2]), int(sys.argv[3]), sys.argv[4], sys.argv[5:]; TEX = os.path.join(out, "_tex"); os.makedirs(TEX, exist_ok=True)
    for sh in (("wide", "tall") if shapes == "both" else (shapes,)):
        for n in (only or list(SCENES)):
            dst = os.path.join(out, f"{n}-{sh}.png"); t = time.time()
            try: s = build(n, scale, samples, sh); render(s, dst); print(f"DONE {n} {sh} {time.time() - t:.0f}s", flush=True)
            except Exception as e: import traceback; traceback.print_exc(); print("FAIL", n, sh, e, flush=True)
