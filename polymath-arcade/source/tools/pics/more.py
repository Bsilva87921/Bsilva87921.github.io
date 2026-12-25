"""The still lifes for the games added in version 3. Same studio, same rules as scenes.py."""
from scenes import *
import scenes as S

def _lat(p, n=48): return p

def ripple():
    """a drop falling into still water"""
    w = mat("water", S.day("#8398b4", "#27446f"), 0.09, coat=0.35, metal=0.0)
    def f(u, v):
        x, y = (u - 0.5) * 13, (v - 0.5) * 10; r = math.hypot(x, y); return (x, y, 0.15 * math.cos(r * 5.4) * math.exp(-r * 0.5) + 0.012 * math.sin(x * 1.3 + y))
    o = sheet(f, 320, 250, w); o.name = "sweep_water"; g = glass("drop", (0.88, 0.92, 1.0), ior=1.33)
    lathe([(0, 0), (0.15, 0.03), (0.26, 0.15), (0.27, 0.3), (0.18, 0.52), (0.07, 0.76), (0, 0.94)], g, (0, 0, 1.18), smooth_iter=3)
    lathe([(0, 0.05), (0.1, 0.08), (0.06, 0.3), (0.045, 0.44), (0.085, 0.52), (0.09, 0.6), (0.05, 0.68), (0, 0.7)], g, (0, 0, 0.08), smooth_iter=3); ball(0.075, (0.02, 0, 0.98), g, 32)

def camera_prop():
    """a vintage camera with its flash"""
    lt = mat("lthr", "#1b2436", 0.62, coat=0.15, bump=0.5, bscale=300); ch = chrome()
    box((2.5, 0.72, 0.98), (0, 0, 0.62), lt, 0.1); box((2.52, 0.74, 0.34), (0, 0, 1.24), steel(), 0.09); box((2.52, 0.74, 0.14), (0, 0, 0.08), steel(), 0.05)
    box((0.92, 0.7, 0.36), (0, 0, 1.52), steel(), 0.12, taper=0.78); box((0.5, 0.03, 0.2), (0, -0.37, 1.5), mat("vf", "#0c1420", 0.04, coat=1.0), 0.05)
    with group((0, -0.36, 0.68), (90, 0, 0)):
        lathe([(0, 0), (0.62, 0), (0.64, 0.05), (0.6, 0.1), (0.57, 0.1), (0.57, 0.34), (0.6, 0.36), (0.6, 0.52), (0.54, 0.56), (0.46, 0.5), (0.4, 0.4), (0, 0.38)], gunmetal(), smooth_iter=1); torus(0.585, 0.022, (0, 0, 0.12), brass()); torus(0.6, 0.016, (0, 0, 0.44), ch)
        for i in range(40): a = 2 * math.pi * i / 40; box((0.03, 0.05, 0.12), (0.585 * math.cos(a), 0.585 * math.sin(a), 0.24), gunmetal(), 0.008, (0, 0, i * 9))
        ball(1, (0, 0, 0.4), mat("lens2", "#1a2c52", 0.0, coat=1.0, film=420), 96, (0.43, 0.43, 0.13)); torus(0.36, 0.012, (0, 0, 0.47), brass())
    for x, r, h_ in ((-0.92, 0.2, 0.16), (0.98, 0.15, 0.12), (0.66, 0.09, 0.09)): cyl(r, h_, (x, 0, 1.46), ch if x < 0.9 else brass(), bevel=0.02)
    with group((-0.98, 0.02, 1.94)):
        box((0.62, 0.42, 0.44), (0, 0, 0), gunmetal(), 0.07); box((0.52, 0.05, 0.34), (0, -0.205, 0), glow("flash", "#fff3d6", 7), 0.04); cyl(0.06, 0.3, (0, 0, -0.3), steel())

def switches():
    """three brass toggles on a walnut plate, each with its lamp"""
    box((3.0, 0.2, 1.72), (0, 0, 0.94), wood("sw_wood", "#2a140a", "#6b3c1d", 1.5, coat=0.7), 0.1); box((2.66, 0.06, 1.4), (0, -0.11, 0.94), mat("plate", "#24395c", 0.24, coat=1.0), 0.07)
    for i, (x, up, c) in enumerate(((-0.86, 1, AMBER), (0, 0, "#33425c"), (0.86, 1, AMBER))):
        box((0.56, 0.03, 0.78), (x, -0.15, 0.8), mat("satin", (0.86, 0.62, 0.32), 0.42, 1.0), 0.05); cyl(0.15, 0.08, (x, -0.19, 0.8), steel(), (90, 0, 0), 0.02, 6)
        with group((x, -0.2, 0.8), (90 + (-32 if up else 32), 0, 0)): lathe([(0, 0), (0.05, 0), (0.06, 0.12), (0.085, 0.42), (0.11, 0.56), (0.08, 0.66), (0, 0.69)], chrome(), smooth_iter=2)
        torus(0.115, 0.025, (x, -0.15, 1.42), brass(), (90, 0, 0), 48); ball(0.1, (x, -0.16, 1.42), mat("lamp" + c, c, 0.1, coat=1.0, emit=c, estr=2.2 if up else 0.05), 32)

def blocks3d(cells, m, k=0.5, gap=0.012):
    for x, y, z in cells: box((k - gap,) * 3, (x * k, y * k, z * k), m, 0.05)

def hanoi():
    """rings on three brass pegs, part way through a move"""
    box((3.7, 1.25, 0.16), (0, 0, 0.08), wood("hn", "#2a140a", "#6e4020", 1.5, coat=0.7), 0.06)
    for x in (-1.2, 0, 1.2): cyl(0.045, 1.42, (x, 0, 0.84), brass()); ball(0.065, (x, 0, 1.56), brass(), 32); cyl(0.13, 0.04, (x, 0, 0.18), brass())
    cs = [NAVY, "#7f95b5", OCHRE, WINE, BONE]
    def ring(x, z, r, i): torus(r * 0.62, r * 0.36, (x, 0, z), mat("hr%d" % i, cs[i], 0.14, coat=1.0), seg=96, seg2=32).scale = (1, 1, 0.78)
    ring(-1.2, 0.34, 0.56, 0); ring(-1.2, 0.68, 0.48, 1); ring(0, 0.31, 0.4, 2); ring(1.2, 0.29, 0.33, 3); ring(1.2, 0.52, 0.26, 4)

def matrix_tiles():
    """nine ivory tiles inlaid with shapes; the last one is missing"""
    s, g = 0.68, 0.09; W = 3 * (s + g) + g; box((W + 0.18, W + 0.18, 0.16), (0, 0, -0.08), wood("mx", "#2a140a", "#6b3c1d", 1.5, coat=0.7), 0.07); box((W, W, 0.03), (0, 0, 0.0), mat("felt", INK, 0.95, sheen=0.5), 0.02)
    cs = [mat("mxc%d" % i, c, 0.25, coat=1.0) for i, c in enumerate((NAVY, CLAY, OCHRE))]
    for r in range(3):
        for c in range(3):
            x, y = (c - 1) * (s + g), (1 - r) * (s + g)
            if r == c == 2: box((s, s, 0.02), (x, y, 0.02), glow("hole", "#ffc56a", 1.6), 0.0); continue
            box((s, s, 0.14), (x, y, 0.085), ivory(), 0.05)
            for k in range(r + 1):
                ox = (k - r / 2) * 0.2; m = cs[c]
                if c == 0: cyl(0.085, 0.03, (x + ox, y, 0.16), m, bevel=0.006)
                elif c == 1: cyl(0.1, 0.03, (x + ox, y, 0.16), m, (0, 0, 45), 0.006, 4)
                else: cyl(0.108, 0.03, (x + ox, y - 0.015, 0.16), m, (0, 0, 90), 0.006, 3)

def wheel():
    """a lacquered wheel cut in eighths, three slices sliding out"""
    n, R0, h_ = 8, 1.12, 0.36; cols = [mat("wh%d" % i, c, 0.16, coat=1.0) for i, c in enumerate((BONE, OCHRE))]
    for i in range(n):
        a0, a1 = 2 * math.pi * i / n + 0.018, 2 * math.pi * (i + 1) / n - 0.018; am = (a0 + a1) / 2; out = 0.3 if i in (5, 6, 7) else 0.035; q = 14
        pts = [(0, 0)] + [(R0 * math.cos(a0 + (a1 - a0) * k / q), R0 * math.sin(a0 + (a1 - a0) * k / q)) for k in range(q + 1)]; L = len(pts)
        V = [(x, y, 0) for x, y in pts] + [(x, y, h_) for x, y in pts]; Fc = [tuple(range(L - 1, -1, -1)), tuple(range(L, 2 * L))] + [(k, (k + 1) % L, L + (k + 1) % L, L + k) for k in range(L)]
        mesh("slice", V, Fc, cols[1 if i in (5, 6, 7) else 0], (out * math.cos(am), out * math.sin(am), 0.0 if out < 0.1 else 0.0), bevel=0.03)

SUDO = ["530070000", "600195000", "098000060", "800060003", "400803001", "700020006", "060000280", "000419005", "000080079"]
def sudoku_board():
    """ceramic number tiles on a walnut board"""
    s, g = 0.262, 0.018; X = lambda i: (i - 4) * (s + g) + (i // 3 - 1) * 0.035; W = 2 * abs(X(0)) + s + 0.24
    box((W, W, 0.14), (0, 0, -0.07), wood("sd", "#25120a", "#643a1c", 1.5, coat=0.7), 0.05); iv, bl, nv, gd = mat("sdi", "#f1eadb", 0.24, coat=0.8), mat("sdb", "#d5deee", 0.24, coat=0.8), mat("sdn", "#1f3354", 0.4), mat("sdg", "#e0a53a", 0.2, coat=1.0)
    for r in range(9):
        for c in range(9):
            hi = (r, c) in ((4, 4), (2, 4)); box((s, s, 0.09), (X(c), -X(r), 0.045 + (0.0)), gd if hi else (bl if (r // 3 + c // 3) % 2 else iv), 0.03, seg=3); d = SUDO[r][c]
            if hi: d = "5" if (r, c) == (4, 4) else "4"
            if d != "0": text(d, 0.2, 0.012, nv, (X(c), -X(r) - 0.07, 0.093), (0, 0, 0), "InterDisplay-Bold", 0.0)

def optics():
    """a laser folding between mirrors"""
    def mirror(x, y, rot):
        with group((x, y, 0), (0, 0, rot)):
            cyl(0.26, 0.07, (0, 0, 0.035), brass(), bevel=0.02); cyl(0.035, 0.5, (0, 0, 0.3), steel()); torus(0.33, 0.035, (0, 0, 0.86), brass(), (90, 0, 0), 64); cyl(0.32, 0.03, (0, 0, 0.86), mat("mir", (0.96, 0.97, 0.98), 0.0, 1.0), (90, 0, 0), 0.004, 96)
    z = 0.86; P = [(-2.5, -0.5), (-0.55, -0.5), (-0.55, 1.35), (1.25, 1.35), (1.25, -0.75)]
    for a, b in zip(P[:-1], P[1:]): tube([(*a, z), (*b, z)], 0.018, glow("beam", "#ff5a34", S.day(3.0, 6.0)), smooth=False); tube([(*a, z), (*b, z)], 0.045, mat("halo", "#ff5a34", 0.5, alpha=0.1, emit="#ff5a34", estr=0.6), smooth=False)
    mirror(-0.55, -0.5, 45); mirror(-0.55, 1.35, 45); mirror(1.25, 1.35, -45)
    with group((-2.35, -0.5, 0)): box((0.24, 0.3, 0.66), (0, 0, 0.33), gunmetal(), 0.03); cyl(0.17, 1.0, (-0.06, 0, z), mat("lasr", NAVY, 0.2, coat=1.0), (0, 90, 0), 0.04); torus(0.17, 0.02, (0.3, 0, z), brass(), (0, 90, 0), 48)
    with group((1.25, -0.95, 0)): cyl(0.2, 0.06, (0, 0, 0.03), brass()); cyl(0.03, 0.5, (0, 0, 0.3), steel()); ball(0.2, (0, 0, z), mat("tgt", "#ffd58a", 0.05, trans=0.8, emit="#ff9a2e", estr=1.5, coat=1.0), 48)

def lever():
    """a beam on a wedge, brass weights either side"""
    with group((0, 0, 0)):
        V = [(-0.42, -0.4, 0), (0.42, -0.4, 0), (0, -0.4, 0.78), (-0.42, 0.4, 0), (0.42, 0.4, 0), (0, 0.4, 0.78)]; mesh("wedge", V, [(0, 1, 2), (3, 5, 4), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)], mat("wdg", "#2c4770", 0.18, coat=1.0), bevel=0.05)
    with group((0, 0, 0.83), (0, 0, 0)):
        box((3.9, 0.52, 0.1), (0, 0, 0), wood("lv", "#6a3f1e", "#b98350", 1.4, coat=0.5), 0.03)
        for i in range(-7, 8): box((0.012, 0.525, 0.104), (i * 0.25, 0, 0.0), mat("mark", "#2a180c", 0.6), 0.0)
        def wt(x, r, h_): cyl(r, h_, (x, 0, 0.05 + h_ / 2), brass(), bevel=0.025); cyl(r * 0.32, 0.1, (x, 0, 0.05 + h_ + 0.05), brass(), bevel=0.01); ball(r * 0.46, (x, 0, 0.05 + h_ + 0.16), brass(), 40, (1, 1, 0.72))
        wt(-0.75, 0.36, 0.6); wt(1.5, 0.24, 0.38); wt(-1.62, 0.15, 0.22)

def mappin():
    """a red pin in a folded map"""
    a = S.tex("map2.png", lambda p: T.worldmap(p, p.replace("map2", "map2m"), ocean="#c3cedb", land="#efe4c8", line="#a9b8c9"))
    def f(u, v):
        k = u * 6; z = 0.13 * abs((k % 2) - 1) + 0.03 * math.sin(v * 7 + u * 3); return ((u - 0.5) * 4.9, (v - 0.5) * 2.7, z + 0.02)
    o = sheet(f, 180, 40, image_mat("map2", a, 0.75), thick=0.012, rot=(0, 0, 0))
    with group((0.42, -0.02, 0.1)):
        lathe([(0, 0), (0.012, 0.03), (0.035, 0.5), (0.04, 0.66), (0, 0.66)], chrome()); red = mat("pinr", "#a03a32", 0.1, coat=1.0)
        lathe([(0, 0.55), (0.05, 0.62), (0.2, 0.9), (0.4, 1.16), (0.47, 1.42), (0.4, 1.7), (0.2, 1.85), (0, 1.88)], red, smooth_iter=3); cyl(0.2, 0.06, (0, -0.42, 1.42), mat("pinw", "#f4efe4", 0.2, coat=1.0), (90, 0, 0), 0.02)
    for x, y, c in ((-1.15, 0.4, OCHRE), (1.55, 0.55, NAVY), (-0.62, -0.72, OCHRE)): cyl(0.008, 0.42, (x, y, 0.3), steel()); ball(0.1, (x, y, 0.54), mat("sp" + c, c, 0.12, coat=1.0), 32)

def hourglass():
    """an hourglass, half its sand through"""
    w = wood("hg", "#2a140a", "#6e4020", 1.5, coat=0.8)
    for z in (0.08, 2.32): lathe([(0, -0.08), (0.74, -0.08), (0.78, -0.03), (0.78, 0.03), (0.74, 0.08), (0, 0.08)], w, (0, 0, z), smooth_iter=1)
    for i in range(3): a = 2 * math.pi * i / 3 + 0.55; lathe([(0, 0), (0.06, 0), (0.075, 0.12), (0.045, 0.3), (0.04, 1.08), (0.045, 1.86), (0.075, 2.04), (0.06, 2.16), (0, 2.16)], brass(), (0.62 * math.cos(a), 0.62 * math.sin(a), 0.12), smooth_iter=1)
    prof = [(0.44, 0.18), (0.5, 0.3), (0.5, 0.55), (0.4, 0.82), (0.2, 1.04), (0.055, 1.16), (0.05, 1.2), (0.055, 1.24), (0.2, 1.36), (0.4, 1.58), (0.5, 1.85), (0.5, 2.1), (0.44, 2.22)]
    inn = [(max(0.02, r - 0.03), z) for r, z in prof]; lathe(prof + inn[::-1], glass("lab"), smooth_iter=2)
    sand = mat("sand", "#e8b45a", 0.9, bump=0.6, bscale=260); lathe([(0, 0.2), (0.43, 0.2), (0.468, 0.32), (0.466, 0.5), (0.3, 0.62), (0, 0.84)], sand, smooth_iter=1); lathe([(0, 1.22), (0.05, 1.24), (0.18, 1.37), (0.375, 1.6), (0.3, 1.64), (0, 1.52)], sand, smooth_iter=1); cyl(0.012, 0.6, (0, 0, 1.0), sand, bevel=0)
    for x, y, y0 in ((1.35, -0.4, "1969"), (-1.4, -0.35, "1492")):
        with group((x, y, 0), (0, 0, -16 if x > 0 else 18)): box((0.86, 0.1, 0.42), (0, 0, 0.21), ivory(), 0.04); text(y0, 0.26, 0.02, mat("yr", NAVY, 0.4), (0, -0.055, 0.12), f="Lora-Variable", bevel=0.002)

def nixie(d):
    """a glowing number tube"""
    lathe([(0, 0), (0.33, 0), (0.35, 0.05), (0.35, 0.2), (0.31, 0.24), (0, 0.24)], gunmetal(), smooth_iter=1); torus(0.335, 0.018, (0, 0, 0.23), brass(), seg=64, seg2=12)
    o = [(0.29, 0.22), (0.3, 0.3), (0.3, 1.2), (0.25, 1.38), (0.12, 1.48), (0.03, 1.55), (0, 1.56)]; lathe(o + [(max(0, r - 0.014), z - 0.012) for r, z in o[::-1]], glass("nx", (1, 0.97, 0.94)), smooth_iter=2)
    for z in (0.36, 1.18): torus(0.2, 0.008, (0, 0.02, z), steel(), seg=48, seg2=8)
    box((0.4, 0.012, 0.8), (0, 0.09, 0.78), mat("cath", "#12161e", 0.5), 0.004)
    for a in range(4): cyl(0.006, 0.82, (0.2 * math.cos(a * math.pi / 2 + 0.78), 0.02 + 0.2 * math.sin(a * math.pi / 2 + 0.78), 0.77), steel(), bevel=0, seg=8)
    if d == "0": tube([(0.13 * math.cos(t), -0.04, 0.77 + 0.27 * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 24, endpoint=False)], 0.02, glow("nxg", "#ff6a1a", 9), cyclic=True)
    else: tube([(-0.08, -0.04, 0.94), (0.01, -0.04, 1.05), (0.01, -0.04, 0.5)], 0.02, glow("nxg", "#ff6a1a", 9), smooth=False)

def database():
    """stacked drums of data, ringed with light"""
    en = [mat("db%d" % i, c, 0.16, coat=1.0) for i, c in enumerate((BONE, "#2c4770", BONE))]
    for i in range(3):
        z = 0.32 + i * 0.62; cyl(0.92, 0.5, (0, 0, z), en[i], bevel=0.07, seg=128); torus(0.925, 0.02, (0, 0, z - 0.29), glow("dbr", "#ffc27a", 2.2), seg=128, seg2=10)
        for k in range(14):
            a = -math.pi / 2 + (k - 6.5) * 0.115; on = (k * 7 + i * 5) % 4 != 0
            with group((0.925 * math.cos(a), 0.925 * math.sin(a), z)): box((0.05, 0.05, 0.16), (0, 0, 0), glow("led1", "#ffc27a", 2.6) if on else gunmetal(), 0.012, (0, 0, math.degrees(a)))
    torus(0.6, 0.02, (0, 0, 1.81), brass()); cyl(0.3, 0.06, (0, 0, 1.83), brass(), bevel=0.02)

def molecules():
    """ball and stick models: water, carbon dioxide, methane"""
    red, wh, bk = mat("O", "#a03a32", 0.14, coat=1.0), mat("H", "#f3efe6", 0.16, coat=1.0), mat("C", "#23262b", 0.18, coat=1.0); st = steel()
    def bond(a, b, off=0): a, b = Vector(a), Vector(b); d = (b - a).normalized(); n = Vector((0, 0, 1)).cross(d) if abs(d.z) < 0.9 else Vector((0, 1, 0)); n = n.normalized() * off; tube([tuple(a + n), tuple(b + n)], 0.05 if not off else 0.034, st, smooth=False)
    with group((-0.95, -0.35, 0.72), (0, 0, 8)):
        O = (0, 0, 0.16); bond(O, (-0.52, 0, -0.24)); bond(O, (0.52, 0, -0.24)); ball(0.36, O, red); ball(0.235, (-0.55, 0, -0.27), wh); ball(0.235, (0.55, 0, -0.27), wh)
    with group((0.95, 0.35, 0.95), (0, 0, -14)):
        C = (0, 0, 0); H = [(0, 0, 0.74), (0.68, -0.05, -0.25), (-0.4, -0.58, -0.25), (-0.32, 0.6, -0.25)]
        for q in H: bond(C, q); ball(0.22, q, wh)
        ball(0.36, C, bk)
    with group((0.55, -1.15, 0.3), (0, 0, 16)):
        for q in (-0.62, 0.62): bond((0, 0, 0), (q, 0, 0), 0.06); bond((0, 0, 0), (q, 0, 0), -0.06); ball(0.28, (q, 0, 0), red)
        ball(0.29, (0, 0, 0), bk)

def savings():
    """three jars of coins and one green shoot"""
    from scipy.spatial import cKDTree
    for x, y, lvl, sd in ((-1.28, 0.1, 0.5, 1), (0, -0.2, 0.32, 2), (1.28, 0.1, 0.78, 3)):
        with group((x, y, 0)):
            lathe([(0, 0), (0.46, 0), (0.54, 0.03), (0.55, 0.12), (0.55, 1.0), (0.47, 1.12), (0.47, 1.2), (0.5, 1.22), (0.47, 1.24), (0.43, 1.2), (0.43, 1.1), (0.51, 0.99), (0.51, 0.12), (0.46, 0.05), (0, 0.05)], glass("jar_glass", (0.98, 1, 0.99)), smooth_iter=2)
            rnd = random.Random(sd); z = 0.08; n = int(lvl * 74)
            for i in range(n):
                a, q = rnd.uniform(0, 6.28), 0.3 * math.sqrt(rnd.random()); layer = i // 5; zz = 0.09 + layer * 0.052
                with group((q * math.cos(a), q * math.sin(a), zz), (rnd.uniform(-14, 14), rnd.uniform(-14, 14), rnd.uniform(0, 360))): cyl(0.185, 0.04, (0, 0, 0), gold(), bevel=0.01, seg=40); torus(0.165, 0.009, (0, 0, 0.02), gold(), seg=40, seg2=8)
            top = 0.09 + (n // 5) * 0.052
            if x > 1:
                gr = mat("shoot", "#6d8a50", 0.4, sss=0.1, sheen=0.2); tube([(0, 0, top), (0.02, 0, top + 0.35), (-0.02, 0, top + 0.68), (0.03, 0, top + 0.86)], 0.024, gr)
                for zz, rt, k in ((0.42, 20, 0.36), (0.6, 195, 0.4), (0.84, 60, 0.34), (0.86, 235, 0.3)):
                    with group((0, 0, top + zz), (0, -28, rt), k / 0.34): sheet(lambda u, v: (0.02 + u * 0.34, (v - 0.5) * 0.2 * math.sin(math.pi * u ** 0.8) * 1.6, 0.06 * math.sin(u * 2.6)), 18, 8, gr, thick=0.006)
            box((0.62, 0.02, 0.22), (0, -0.565, 0.62), ivory(), 0.02) if False else None

def pawn(c, name):
    m = mat(name, c, 0.14, coat=1.0)
    lathe([(0, 0), (0.44, 0), (0.46, 0.04), (0.45, 0.13), (0.38, 0.18), (0.37, 0.24), (0.29, 0.29), (0.19, 0.46), (0.145, 0.78), (0.14, 0.96), (0.27, 1.02), (0.27, 1.07), (0.14, 1.11), (0, 1.12)], m, smooth_iter=2); ball(0.27, (0, 0, 1.32), m, 64); torus(0.4, 0.016, (0, 0, 0.15), gold())

def barchart():
    """a glass bar chart with a brass trend line"""
    box((3.3, 1.1, 0.12), (0, 0, 0.06), marble("bw", "#efeae0", "#a8957a", vein=0.04, rough=0.14), 0.03); H = [0.55, 0.85, 0.72, 1.2, 1.62]; P = []
    cs = ["#efe6d4", "#efe6d4", "#efe6d4", "#efe6d4", "#ffb23a"]
    for i, h_ in enumerate(H):
        x = -1.24 + i * 0.62; hot = i == 4; box((0.42, 0.42, h_), (x, 0, 0.12 + h_ / 2), mat("bar%d" % hot, "#ffc876" if hot else "#dfe6f0", 0.12 if hot else 0.24, trans=0.82, coat=1.0, emit="#ff9a2e" if hot else "#7f95b5", estr=0.32 if hot else 0.1), 0.045); P.append((x, -0.02, 0.12 + h_ + 0.24))
    tube(P, 0.022, brass(), smooth=False)
    for p in P: ball(0.062, p, brass(), 32)

def redpencil():
    """a marked-up page and the red pencil that did it"""
    from PIL import Image, ImageDraw
    def draw(p):
        w, h_ = 1100, 1420; im = Image.new("RGB", (w, h_), "#f7f2e6"); d = ImageDraw.Draw(im); f = T.F("AnonymousPro-Regular", 50); ink = "#262026"; red = "#b0342f"
        L = ["Their are three", "rules for writing", "well. First, read", "alot. Second, cut", "every word you", "can. Third, than", "read it out loud", "to someone who", "will not laugh."]
        d.text((110, 110), "Draft two", font=T.F("Lora-Variable", 78), fill=ink)
        for i, s_ in enumerate(L): d.text((110, 270 + i * 112), s_, font=f, fill=ink)
        def circ(i, a, b): x0 = 110 + d.textlength(L[i][:a], font=f); x1 = 110 + d.textlength(L[i][:b], font=f); y = 270 + i * 112; [d.arc((x0 - 22 - k, y - 18 - k, x1 + 20 + k, y + 72 + k), 8, 352, fill=red, width=6) for k in (0, 2)]; return x0, x1, y
        x0, x1, y = circ(0, 0, 5); d.text((x0 + 14, y - 66), "There", font=T.F("Lora-Italic", 50), fill=red); x0, x1, y = circ(3, 0, 5); d.text((x0 + 6, y - 64), "a lot", font=T.F("Lora-Italic", 48), fill=red); x0, x1, y = circ(5, 12, 16); d.text((x0 + 4, y - 66), "then", font=T.F("Lora-Italic", 48), fill=red)
        im.save(p)
    a = S.tex("draft.png", draw); m = image_mat("draft", a, 0.8, sss=0.04)
    sheet(lambda u, v: ((u - 0.5) * 2.3, (v - 0.5) * 2.97, 0.02 + 0.12 * max(0, u - 0.75) ** 1.5 * 4 * v), 30, 30, m, thick=0.008); sheet(lambda u, v: ((u - 0.5) * 2.3, (v - 0.5) * 2.97, 0.008), 2, 2, mat("under", "#e9e0cd", 0.85), rot=(0, 0, -5), thick=0.006)
    with group((0.02, 0.32, 0.03), (0, 52, -28)):
        cyl(0.115, 2.3, (0, 0, 1.62), mat("pcl", "#a03a32", 0.2, coat=1.0), bevel=0.008, seg=6); lathe([(0, 0.0), (0.03, 0.09), (0.112, 0.47), (0, 0.47)], wood("pw", "#c89a62", "#ecc690", 4, 0.6, 0.0)); lathe([(0, -0.01), (0.036, 0.11), (0, 0.112)], mat("lead", "#93272a", 0.5)); cyl(0.12, 0.2, (0, 0, 2.86), brass(), bevel=0.012); cyl(0.11, 0.2, (0, 0, 3.05), mat("ers", "#d9b3a6", 0.7), bevel=0.03)

def lettergrid():
    """a tray of letters with a word lit up through it"""
    G = ["BTEM", "RAOS", "LIND", "UPEC"]; path = [(0, 0), (1, 0), (1, 1), (2, 1), (2, 2)]; s, g = 0.56, 0.07; W = 4 * (s + g) + g
    box((W + 0.18, W + 0.18, 0.16), (0, 0, -0.08), wood("lg", "#2a140a", "#6b3c1d", 1.5, coat=0.7), 0.07); w = wood("lt", "#c08d55", "#ecca94", 1.6, 0.42, 0.3); hi, dk, lt = mat("lhi", OCHRE, 0.16, coat=1.0), mat("ldk", NAVY, 0.4), mat("llt", "#ffffff", 0.3)
    P = []
    for r in range(4):
        for c in range(4):
            x, y = (c - 1.5) * (s + g), (1.5 - r) * (s + g); on = (r, c) in path; z = 0.09 if on else 0.0
            box((s, s, 0.2), (x, y, 0.1 + z), hi if on else w, 0.06); text(G[r][c], 0.36, 0.02, lt if on else dk, (x, y - 0.125, 0.205 + z), (0, 0, 0), "ArchivoBlack", 0.002)
    return


@scene("echo", 5.0, 12)
def sc_echo(s):
    stage(s, COL["brain"], strips=False, key=0.9, halo=1.0, env=0.45); ripple()
    hidden_strip((-2.6, 1.2, 2.4), (0.6, 3.0), (0, 0, 1.4), 5.0); hidden_strip((2.6, 0.2, 2.2), (0.4, 2.6), (0, 0, 1.4), 3.5)
    cam(s, 7.0, 3.0, t=(0, 0.1, 0.86), f=3.4, focus=(0, 0, 1.0))

@scene("orbs", 4.4, 12.5)
def sc_orbs(s):
    stage(s, COL["brain"], halo=0.9); rnd = random.Random(12); P = []
    gl, hot = mat("orb", "#8fa6cc", 0.04, trans=0.55, coat=1.0, emit=NAVY, estr=0.12), mat("orbh", "#ffc65a", 0.14, coat=1.0, emit="#ff9a2e", estr=0.8)
    while len(P) < 15:
        x, y, z = rnd.uniform(-2.0, 2.0), rnd.uniform(-1.8, 1.8), rnd.uniform(0.32, 2.35); r = 0.27
        if all((x - a) ** 2 + (y - b) ** 2 + (z - c) ** 2 > 0.62 ** 2 and math.hypot(x - a, z - c) > 0.42 for a, b, c in P): P.append((x, y, z))
    for i, p in enumerate(P): ball(0.27, p, hot if i in (2, 6, 9, 13) else gl, 64)
    cam(s, 8.4, 2.2, t=(0, 0, 1.18), f=2.6, focus=(0, -0.3, 1.2))

@scene("glance", 6.4, 13)
def sc_glance(s):
    stage(s, COL["brain"], env=0.5, halo=0.8)
    with group((0.05, 0.1, 0), (0, 0, 20)): camera_prop()
    cam(s, 9.2, 2.4, t=(0, 0, 1.02), f=3.6, focus=(0, -0.8, 1.0))

@scene("switch", 6.6, 13)
def sc_switch(s):
    stage(s, COL["brain"], env=0.45)
    with group((0, 0.1, 0), (-6, 0, 16)): switches()
    cam(s, 8.9, 2.4, t=(0, 0, 0.92), f=4, focus=(0, -0.5, 1.0))

@scene("rotate", 5.8, 13)
def sc_rotate(s):
    stage(s, COL["brain"], env=0.4); A = [(0, 0, 0), (1, 0, 0), (2, 0, 0), (2, 0, 1), (2, 0, 2), (2, -1, 2), (0, 1, 0), (0, 2, 0)]
    with group((-1.42, -0.1, 0.62), (22, 14, 24), 0.98): blocks3d(A, mat("sma", "#f0b13c", 0.16, coat=1.0))
    with group((1.05, 0.15, 0.72), (-16, 28, 96), 0.98): blocks3d(A, mat("smb", "#efe9dc", 0.16, coat=1.0))
    cam(s, 8.6, 2.6, t=(0, 0, 1.0), f=4, focus=(0, -0.3, 1.0))

@scene("tower", 6.8, 13)
def sc_tower(s):
    stage(s, COL["brain"], env=0.45)
    with group((0, 0.1, 0), (0, 0, -16)): hanoi()
    cam(s, 8.8, 2.6, t=(0, 0, 0.78), f=4, focus=(0, -0.3, 0.7))

@scene("matrix", 6.4, 12.5)
def sc_matrix(s):
    stage(s, COL["brain"], halo=0.8, key=0.85)
    with group((0, 0.1, 1.08), (60, 0, -14)): matrix_tiles()
    cam(s, 8.5, 2.9, t=(0, 0, 0.98), f=3.4, focus=(0, -0.3, 1.1))

@scene("fraction", 5.6, 12.5)
def sc_fraction(s):
    stage(s, COL["math"], halo=0.8)
    with group((0.05, 0.1, 0.02), (0, 0, 20), 1.18): wheel()
    cam(s, 7.8, 5.0, t=(0.05, 0, 0.12), lens=68, f=5, focus=(0, -0.4, 0.3))

@scene("sudoku", 5.4, 12.5)
def sc_sudoku(s):
    stage(s, COL["math"], halo=0.8, key=0.9)
    with group((0, 0.05, 0.92), (46, 0, 12), 1.0): sudoku_board()
    cam(s, 8.2, 3.5, t=(0, 0, 0.86), f=4.2, focus=(0, -0.3, 1.0))

@scene("laser", 5.2, 13)
def sc_laser(s):
    stage(s, COL["physics"], key=S.day(0.85, 0.5), rim=0.7, halo=0.7, env=0.35)
    with group((0.1, 0, 0), (0, 0, -9)): optics()
    cam(s, 8.6, 3.0, t=(0, 0.2, 0.62), f=3.4, focus=(-0.4, -0.4, 0.8))

@scene("torque", 6.6, 13)
def sc_torque(s):
    stage(s, COL["physics"], env=0.45)
    with group((0, 0.1, 0), (0, 0, -14)): lever()
    cam(s, 8.7, 2.2, t=(0, 0, 0.86), f=4, focus=(0, -0.3, 1.0))

@scene("pin", 5.0, 13)
def sc_pin(s):
    stage(s, COL["world"], env=0.4)
    with group((0, 0.2, 0), (0, 0, -8)): mappin()
    cam(s, 7.9, 3.2, t=(0, 0, 0.78), f=3.0, focus=(0.4, -0.2, 1.3))

@scene("timeline", 6.8, 13)
def sc_timeline(s):
    stage(s, COL["world"], env=0.45); hourglass(); cam(s, 9.4, 2.3, t=(0, 0, 1.16), f=3.4, focus=(0, -0.5, 1.2))

@scene("bits", 6.2, 13)
def sc_bits(s):
    stage(s, COL["coding"], key=S.day(0.8, 0.6), halo=0.8, env=0.4)
    with group((0, 0.1, 0), (0, 0, -12)):
        box((3.75, 1.0, 0.34), (0, 0, 0.17), wood("nxw", "#2a140a", "#6e4020", 1.4, coat=0.7), 0.06)
        for i, d in enumerate("1011"):
            with group((-1.32 + i * 0.88, 0, 0.34)): nixie(d)
    cam(s, 8.8, 2.3, t=(0, 0, 0.92), f=3.6, focus=(0, -0.4, 1.0))

@scene("query", 6.6, 13)
def sc_query(s):
    stage(s, COL["coding"], env=0.45)
    with group((-0.25, 0.15, 0)): database()
    magnifier((0.98, -0.82, 1.05), (82, 0, 22)) if False else None
    with group((1.12, -0.72, 1.12), (72, 8, 30), 1.05): magnifier((0, 0, 0), (0, 0, 0))
    cam(s, 9.0, 2.6, t=(0.08, 0, 0.98), f=4, focus=(0, -0.8, 1.0))

@scene("reaction", 5.6, 13)
def sc_reaction(s):
    stage(s, COL["science"], env=0.4); molecules(); cam(s, 8.4, 2.6, t=(0.05, 0, 0.82), f=3.4, focus=(0, -0.4, 0.8))

@scene("budget", 6.6, 13)
def sc_budget(s):
    stage(s, COL["finance"], env=0.5); savings(); cam(s, 9.0, 2.5, t=(0, 0, 0.92), f=4, focus=(0, -0.4, 0.8))

@scene("trust", 6.8, 13)
def sc_trust(s):
    stage(s, COL["econ"], env=0.45)
    with group((-0.98, 0.1, 0), 0, 1.22): pawn("#f1ebdc", "pw1")
    with group((0.98, 0.1, 0), 0, 1.22): pawn("#1f3354", "pw2")
    for i in range(5): coin((0.0, -0.25, 0.03 + i * 0.062), (0, 0, i * 41), 0.3)
    coin((0.34, -0.85, 0.03), (0, 0, 15), 0.3); coin((-0.3, -0.98, 0.03), (0, 0, 75), 0.3)
    cam(s, 8.8, 2.4, t=(0, 0, 0.92), f=4, focus=(0, -0.3, 1.0))

@scene("charts", 6.8, 13)
def sc_charts(s):
    stage(s, COL["business"], env=0.45)
    with group((0, 0.1, 0), (0, 0, -18)): barchart()
    cam(s, 8.9, 2.6, t=(0, 0, 0.94), f=4, focus=(0, -0.3, 0.9))

@scene("proof", 5.0, 11.5)
def sc_proof(s):
    stage(s, COL["english"], halo=0.7)
    with group((-0.1, 0.1, 0), (0, 0, 14)): redpencil()
    cam(s, 6.6, 5.2, t=(0.05, 0.1, 0.32), lens=62, f=4, focus=(0, 0, 0.1))

@scene("hunt", 5.6, 12.5)
def sc_hunt(s):
    stage(s, COL["english"], halo=0.8, key=0.9)
    with group((0, 0.05, 0.98), (50, 0, 13)): lettergrid()
    cam(s, 8.4, 3.3, t=(0, 0, 0.92), f=3.8, focus=(0, -0.3, 1.0))
