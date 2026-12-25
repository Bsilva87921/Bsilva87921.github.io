"""The Today picture: one object from every subject gathered on a single table, wide for desktops and tall for phones.
Also the app's mark: an ivory polyhedron, one face of it brass (many sides, one mind)."""
from scenes import *
import scenes as S, more as X

def table_wide():
    with group((-1.95, 1.0, 0), (0, 0, -6), 1.12): globe()
    with group((0.72, 1.5, 0), (0, 0, -8), 1.2): scale()
    with group((3.05, 0.95, 0), (0, 0, 14), 0.98):
        with group((0, 0, 0), (-7, 0, 0)): stopwatch()
    with group((-0.38, 0.12, 0), (0, 0, 16), 0.84): robot()
    with group((1.72, 0.12, 0), 0, 0.98): flask("#cf9147")
    with group((-3.45, 0.2, 0), (0, 0, 24), 0.92): S.letter_block("A", NAVY, 0.9)
    with group((0.85, -1.35, 0), (0, 0, 10), 0.7): open_book()
    with group((2.72, -0.98, 0), (0, 0, 30), 0.64): piggy()
    with group((-1.72, -1.05, 0.36), (22, 14, 20), 0.72): X.blocks3d([(0, 0, 0), (1, 0, 0), (2, 0, 0), (2, 0, 1), (2, 0, 2), (0, 1, 0)], mat("smh", OCHRE, 0.2, coat=1.0))
    for i in range(4): coin((1.92, -1.6, 0.03 + i * 0.06), (0, 0, i * 41), 0.25)
    coin((1.62, -1.98, 0.03), (0, 0, 20), 0.25)
    with group((-2.75, -0.75, 0), 0, 0.82): X.pawn("#f1ebdc", "pwh")

@scene("hero_w", 7.0, 17, 2, 1)
def sc_hero_w(s):
    stage(s, COL["x"], env=0.45, depth=4.4)
    with group((0.0, 0, 0)): table_wide()
    camera(s, (-0.9, -12.4, 3.4), (-1.38, 0, 1.06), 43.5, 5.0, (0.4, -0.4, 1.0))

def table_tall():
    with group((-1.12, 1.35, 0), (0, 0, -6), 1.1): globe()
    with group((1.2, 1.55, 0), (0, 0, 12), 1.06):
        with group((0, 0, 0), (-7, 0, 0)): stopwatch()
    with group((-0.12, 0.35, 0), (0, 0, 14), 0.86): robot()
    with group((1.42, 0.1, 0), 0, 0.92): flask("#cf9147")
    with group((-1.62, -0.25, 0), (0, 0, 20), 0.8): S.letter_block("A", NAVY, 0.9)
    with group((0.3, -1.25, 0), (0, 0, 11), 0.66): open_book()
    with group((-1.5, -1.25, 0.3), (22, 14, 20), 0.6): X.blocks3d([(0, 0, 0), (1, 0, 0), (2, 0, 0), (2, 0, 1), (0, 1, 0)], mat("smh", OCHRE, 0.2, coat=1.0))
    for i in range(4): coin((1.78, -0.92, 0.03 + i * 0.06), (0, 0, i * 41), 0.25)
    coin((1.62, -1.42, 0.03), (0, 0, 20), 0.25)

@scene("hero_p", 7.0, 17, 4, 5)
def sc_hero_p(s):
    stage(s, COL["x"], env=0.45, depth=4.4)
    table_tall(); camera(s, (0, -12.2, 3.9), (0.02, 0, 0.42), 68, 5.6, (0, -0.4, 0.9))

def poly(r=1.0, tones=None, hot=None, rot=(0, 0, 0)):
    """an icosahedron with softened edges, its faces in quiet tones and the one nearest the camera in brass"""
    p = (1 + 5 ** 0.5) / 2; v = [(-1, p, 0), (1, p, 0), (-1, -p, 0), (1, -p, 0), (0, -1, p), (0, 1, p), (0, -1, -p), (0, 1, -p), (p, 0, -1), (p, 0, 1), (-p, 0, -1), (-p, 0, 1)]
    k = r / math.hypot(1, p); v = [tuple(a * k for a in q) for q in v]
    f = [(0, 11, 5), (0, 5, 1), (0, 1, 7), (0, 7, 10), (0, 10, 11), (1, 5, 9), (5, 11, 4), (11, 10, 2), (10, 7, 6), (7, 1, 8), (3, 9, 4), (3, 4, 2), (3, 2, 6), (3, 6, 8), (3, 8, 9), (4, 9, 5), (2, 4, 11), (6, 2, 10), (8, 6, 7), (9, 8, 1)]
    R_ = Euler([R(a) for a in rot]).to_matrix(); N = [R_ @ (sum((Vector(v[i]) for i in t), Vector()) / 3).normalized() for t in f]; view = Vector(hot or (0.18, -1, 0.3)).normalized()
    order = sorted(range(20), key=lambda i: -N[i].dot(view)); o = mesh("poly", v, f, tones[0], rot=rot, smooth=False)
    for t in tones[1:]: o.data.materials.append(t)
    o.data.materials.append(mat("ibr", (0.94, 0.66, 0.31), 0.26, 1.0))
    for i, pl in enumerate(o.data.polygons): pl.material_index = (i * 7 + i // 3) % len(tones)
    o.data.polygons[order[0]].material_index = len(tones); b = rig._bevel(o, 0.035 * r, 4); b.angle_limit = R(20); return o

@scene("icon", 5.0, 12, 1, 1)
def sc_icon(s):
    stage(s, COL["x"], env=0.35, floor_rough=0.3, key=1.15, rim=1.3)
    T_ = [mat("ip%d" % i, c, 0.22, coat=0.8, sss=0.06) for i, c in enumerate((BONE, "#dccfb8", "#c9d3e2", "#e6dac4", "#8fa3c2"))]
    with group((0, 0, 1.24)): poly(1.2, T_, (-0.05, -1, 0.2), (-14, 22, 34))
    cam(s, 7.4, 2.0, t=(0, 0, 1.18), f=5, focus=(0, -0.9, 1.3))
