#!/usr/bin/env python3
"""Turn Natural Earth countries (public domain, via the world-atlas package) into a small script for Map Pin.
   python3 make_atlas.py <countries-50m.json> <out.js> [tolerance in degrees]
   Shared borders stay shared: each arc is simplified once, then land rings and borders refer to arcs by number."""
import json, sys, math
src, out = sys.argv[1], sys.argv[2]; TOL = float(sys.argv[3]) if len(sys.argv) > 3 else 0.09; Q = 20
T = json.load(open(src)); sx, sy = T["transform"]["scale"]; tx, ty = T["transform"]["translate"]
arcs = []
for a in T["arcs"]:
    x = y = 0; p = []
    for dx, dy in a: x += dx; y += dy; p.append((x * sx + tx, y * sy + ty))
    arcs.append(p)
def dp(p, tol):
    if len(p) < 3: return p
    keep = [False] * len(p); keep[0] = keep[-1] = True; st = [(0, len(p) - 1)]
    while st:
        a, b = st.pop(); (x1, y1), (x2, y2) = p[a], p[b]; k = max(0.35, math.cos(math.radians((y1 + y2) / 2))); dx, dy = (x2 - x1) * k, y2 - y1; L = math.hypot(dx, dy); best, bi = -1, -1
        for i in range(a + 1, b):
            px, py = (p[i][0] - x1) * k, p[i][1] - y1; d = abs(px * dy - py * dx) / L if L > 1e-9 else math.hypot(px, py)
            if d > best: best, bi = d, i
        if best > tol: keep[bi] = True; st += [(a, bi), (bi, b)]
    return [q for q, k2 in zip(p, keep) if k2]
rings, use = [], {}
def ring_pts(r):
    o = []
    for i in r: a = arcs[i] if i >= 0 else arcs[~i][::-1]; o += a if not o else a[1:]
    return o
def area(p): return abs(sum(p[i][0] * p[(i + 1) % len(p)][1] - p[(i + 1) % len(p)][0] * p[i][1] for i in range(len(p)))) / 2 * math.cos(math.radians(p[0][1]))
for g in T["objects"]["countries"]["geometries"]:
    polys = [g["arcs"]] if g["type"] == "Polygon" else g.get("arcs", [])
    if g["properties"].get("name") == "Antarctica": continue
    for poly in polys:
        for r in poly:
            for i in r: use.setdefault(i if i >= 0 else ~i, 0); use[i if i >= 0 else ~i] += 1
for poly in [q for g in T["objects"]["land"]["geometries"] for q in ([g["arcs"]] if g["type"] == "Polygon" else g["arcs"])]:
    p = ring_pts(poly[0])
    if min(y for _, y in p) < -62 or area(p) < 0.045: continue
    rings.append(poly[0]); rings += [r for r in poly[1:] if area(ring_pts(r)) > 0.5]
need = sorted({(i if i >= 0 else ~i) for r in rings for i in r} | {i for i, n in use.items() if n == 2}); idx = {a: k for k, a in enumerate(need)}
borders = [idx[i] for i, n in use.items() if n == 2]
C = "".join(chr(c) for c in range(35, 127) if chr(c) not in "\\`'\"$")  # 87 safe characters
B = len(C); H = B // 2
def num(v):   # small steps take one character, big ones four
    if 0 <= v + H < B - 1: return C[v + H]
    v += 8000; return C[B - 1] + C[v // B // B] + C[v // B % B] + C[v % B]
def enc(p):
    s, lx, ly = "", 0, 0
    for i, (x, y) in enumerate(p):
        X, Y = round(x * Q), round(y * Q)
        if i and X == lx and Y == ly: continue
        s += num(X - lx) + num(Y - ly); lx, ly = X, Y
    return s
S = [dp(arcs[a], TOL) for a in need]; coded = [enc(p) for p in S]
ringtxt = [[(idx[i] if i >= 0 else ~idx[~i]) for i in r] for r in rings]
js = "/* Coastlines and borders: Natural Earth 1:50m (public domain), simplified. Made by tools/make_atlas.py */\n" + f"const ATLAS = {{ q: {Q}, c: '{C}', a: '{' '.join(coded)}'.split(' '), r: {json.dumps(ringtxt, separators=(',', ':'))}, b: {json.dumps(borders, separators=(',', ':'))} }};\n"
open(out, "w").write(js); print(len(need), "arcs", sum(len(p) for p in S), "points", len(rings), "rings", len(borders), "borders", f"{len(js)/1024:.0f} KB")
