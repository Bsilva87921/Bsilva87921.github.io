"""The picture studio for Polymath Arcade: camera, light, materials and modelling helpers for Blender's Python module
(pip install bpy). Every game's still life in scenes.py is built from these. Colours are given as sRGB hex."""
import bpy, bmesh, math, os, random
import numpy as np
from mathutils import Vector, Matrix, Euler

R = math.radians
DATAFILES = bpy.utils.system_resource("DATAFILES")
FONT_DIRS = ["/usr/share/fonts/opentype/inter", "/usr/share/fonts/truetype/google-fonts", "/usr/share/fonts/truetype/google-fonts/ofl",
             "/usr/share/fonts/truetype/baskerville"]
MATS, FONTS = {}, {}

# one calm palette for the whole collection: navy and steel, bone and stone, brass, with a little wine and clay
INK, NAVY, STEEL, MIST = "#14233b", "#1f3354", "#5b7193", "#a9b9d0"
BONE, SAND, STONE = "#efe6d4", "#d9cdb9", "#b3a694"
AMBER, OCHRE, CLAY, WINE = "#ffc27a", "#c98f3a", "#9c4238", "#7a3341"
PARENT = [None]


def lin(h):
    """sRGB hex to linear RGB"""
    h = h.lstrip("#"); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)

def mul(c, k): return tuple(max(0.0, min(1.0, x * k)) for x in c)
def mixc(a, b, t): return tuple(x * (1 - t) + y * t for x, y in zip(a, b))

def font_path(name):
    hits = [os.path.join(root, f) for d in FONT_DIRS for root, _, files in os.walk(d) for f in files if f.lower().startswith(name.lower())]
    if not hits: raise FileNotFoundError(name)
    return min(hits, key=lambda p: (len(os.path.basename(p)), p))   # "Bold" before "BoldItalic"

def font(name):
    if name not in FONTS: FONTS[name] = bpy.data.fonts.load(font_path(name))
    return FONTS[name]


# ------------------------------------------------------------------ scene, camera, light
def reset(w, h, samples):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear(); FONTS.clear(); PARENT[:] = [None]; STRIPS.clear()
    s = bpy.context.scene
    s.render.engine = "CYCLES"; c = s.cycles
    c.device = "CPU"; c.samples = samples; c.use_adaptive_sampling = True; c.adaptive_threshold = 0.02
    c.use_denoising = True
    try: c.denoiser = "OPENIMAGEDENOISE"
    except Exception: pass
    c.max_bounces = 10; c.diffuse_bounces = 3; c.glossy_bounces = 5; c.transmission_bounces = 10; c.transparent_max_bounces = 12
    c.volume_bounces = 0; c.caustics_reflective = False; c.caustics_refractive = False; c.blur_glossy = 0.8; c.sample_clamp_indirect = 6
    r = s.render; r.resolution_x, r.resolution_y, r.resolution_percentage = w, h, 100
    r.film_transparent = False; r.use_persistent_data = False
    s.view_settings.view_transform = "AgX"; s.view_settings.look = "AgX - Medium High Contrast"; s.view_settings.exposure = 0.0
    i = r.image_settings; i.file_format = "PNG"; i.color_mode = "RGB"; i.color_depth = "8"
    s.world = bpy.data.worlds.new("w"); s.world.use_nodes = True
    return s

def _link(o):
    bpy.context.scene.collection.objects.link(o)
    if PARENT[-1] is not None: o.parent = PARENT[-1]
    return o

class group:
    """with group(loc, rot_z_degrees, scale): everything built inside moves together"""
    def __init__(self, loc=(0, 0, 0), rot=(0, 0, 0), scale=1.0):
        e = bpy.data.objects.new("grp", None); _link(e)
        e.location = loc; e.rotation_euler = [R(a) for a in (rot if isinstance(rot, (tuple, list)) else (0, 0, rot))]
        e.scale = (scale,) * 3 if isinstance(scale, (int, float)) else scale; self.e = e
    def __enter__(self): PARENT.append(self.e); return self.e
    def __exit__(self, *a): PARENT.pop()

def look(o, target):
    o.rotation_euler = (Vector(target) - Vector(o.location)).to_track_quat("-Z", "Y").to_euler(); return o

def camera(s, loc, target, lens=70, fstop=None, focus=None, shift=(0, 0)):
    c = bpy.data.cameras.new("cam"); c.lens = lens; c.sensor_width = 36; c.shift_x, c.shift_y = shift; c.clip_start = 0.01; c.clip_end = 900
    o = bpy.data.objects.new("cam", c); s.collection.objects.link(o); o.location = loc; look(o, target)
    if fstop:
        c.dof.use_dof = True; c.dof.aperture_fstop = fstop; c.dof.aperture_blades = 0
        c.dof.focus_distance = (Vector(focus or target) - Vector(loc)).length
    s.camera = o; return o

def light(kind, loc, energy, color=(1, 1, 1), target=None, size=1.0, spot=60, blend=0.8, camera_vis=False, shape="DISK", size_y=None):
    L = bpy.data.lights.new(kind, kind); L.energy = energy; L.color = color
    if kind == "AREA":
        L.shape = shape; L.size = size
        if size_y: L.size_y = size_y
    if kind in ("POINT", "SPOT"): L.shadow_soft_size = size
    if kind == "SPOT": L.spot_size = R(spot); L.spot_blend = blend
    if kind == "SUN": L.angle = R(size)
    o = bpy.data.objects.new(kind, L); _link(o); o.location = loc
    if target is not None: look(o, target)
    o.visible_camera = camera_vis
    return o

def world(s, color=(0.02, 0.02, 0.03), strength=1.0):
    b = s.world.node_tree.nodes["Background"]; b.inputs["Color"].default_value = (*color, 1); b.inputs["Strength"].default_value = strength

def hdri(s, name="studio", strength=0.35, rot=0.0, tint=None):
    nt = s.world.node_tree; bg = nt.nodes["Background"]
    tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, R(rot))
    en = nt.nodes.new("ShaderNodeTexEnvironment"); en.image = bpy.data.images.load(os.path.join(DATAFILES, "studiolights", "world", name + ".exr"))
    nt.links.new(tc.outputs["Generated"], mp.inputs["Vector"]); nt.links.new(mp.outputs["Vector"], en.inputs["Vector"])
    out = en.outputs["Color"]
    if tint: out = _mix(nt, 1.0, out, tint, "MULTIPLY")
    nt.links.new(out, bg.inputs["Color"]); bg.inputs["Strength"].default_value = strength


# ------------------------------------------------------------------ materials
def _new(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; return m, nt, nt.nodes["Principled BSDF"]
def _co(nt, kind="Object", scale=(1, 1, 1), rot=(0, 0, 0)):
    tc = nt.nodes.new("ShaderNodeTexCoord"); mp = nt.nodes.new("ShaderNodeMapping")
    mp.inputs["Scale"].default_value = scale; mp.inputs["Rotation"].default_value = rot
    nt.links.new(tc.outputs[kind], mp.inputs["Vector"]); return mp.outputs["Vector"]
def _noise(nt, vec, scale=5, detail=6, rough=0.55, dist=0.0):
    n = nt.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = scale; n.inputs["Detail"].default_value = detail
    n.inputs["Roughness"].default_value = rough; n.inputs["Distortion"].default_value = dist; nt.links.new(vec, n.inputs["Vector"]); return n
def _ramp(nt, fac, stops, interp="LINEAR"):
    r = nt.nodes.new("ShaderNodeValToRGB"); cr = r.color_ramp; cr.interpolation = interp
    while len(cr.elements) < len(stops): cr.elements.new(0.5)
    for e, (p, c) in zip(cr.elements, stops): e.position = p; e.color = (*c, 1) if len(c) == 3 else c
    nt.links.new(fac, r.inputs["Fac"]); return r.outputs[0]
def _range(nt, val, a, b, lo, hi):
    m = nt.nodes.new("ShaderNodeMapRange"); m.inputs["From Min"].default_value = a; m.inputs["From Max"].default_value = b
    m.inputs["To Min"].default_value = lo; m.inputs["To Max"].default_value = hi; nt.links.new(val, m.inputs["Value"]); return m.outputs["Result"]
def _bump(nt, height, strength=0.2, dist=0.01):
    b = nt.nodes.new("ShaderNodeBump"); b.inputs["Strength"].default_value = strength; b.inputs["Distance"].default_value = dist
    nt.links.new(height, b.inputs["Height"]); return b.outputs["Normal"]
def _mix(nt, fac, a, b, blend="MIX"):
    m = nt.nodes.new("ShaderNodeMix"); m.data_type = "RGBA"; m.blend_type = blend
    if isinstance(fac, (int, float)): m.inputs[0].default_value = fac
    else: nt.links.new(fac, m.inputs[0])
    for i, v in ((6, a), (7, b)):
        if isinstance(v, tuple): m.inputs[i].default_value = (*v, 1) if len(v) == 3 else v
        else: nt.links.new(v, m.inputs[i])
    return m.outputs[2]

def mat(name, color="#cccccc", rough=0.4, metal=0.0, coat=0.0, coat_rough=0.06, sss=0.0, sheen=0.0, trans=0.0, ior=1.47, emit=None, estr=0.0,
        bump=0.0, bscale=60, smudge=0.0, alpha=1.0, film=0.0):
    """one principled surface: paint, ceramic, metal, glass, cloth or light. smudge varies the gloss, bump roughens it"""
    if name in MATS: return MATS[name]
    m, nt, b = _new(name); c = lin(color) if isinstance(color, str) else color
    I = b.inputs
    I["Base Color"].default_value = (*c, 1); I["Roughness"].default_value = rough; I["Metallic"].default_value = metal
    I["Coat Weight"].default_value = coat; I["Coat Roughness"].default_value = coat_rough
    if sss: I["Subsurface Weight"].default_value = sss; I["Subsurface Scale"].default_value = 0.06; I["Subsurface Radius"].default_value = (1, 0.55, 0.35)
    if sheen: I["Sheen Weight"].default_value = sheen
    if trans: I["Transmission Weight"].default_value = trans; I["IOR"].default_value = ior
    if film: I["Thin Film Thickness"].default_value = film
    if emit: I["Emission Color"].default_value = (*(lin(emit) if isinstance(emit, str) else emit), 1); I["Emission Strength"].default_value = estr
    if alpha < 1: I["Alpha"].default_value = alpha
    if smudge or bump:
        v = _co(nt)
        if smudge: nt.links.new(_range(nt, _noise(nt, v, 5, 6, 0.6).outputs["Fac"], 0.3, 0.75, max(0.02, rough - smudge / 2), rough + smudge), I["Roughness"])
        if bump: nt.links.new(_bump(nt, _noise(nt, v, bscale, 6, 0.6).outputs["Fac"], bump, 0.01), I["Normal"])
    if trans >= 0.8:   # light passes through clear glass, so what stands inside a jar is lit
        lp = nt.nodes.new("ShaderNodeLightPath"); mx = nt.nodes.new("ShaderNodeMath"); mx.operation = "MAXIMUM"; nt.links.new(lp.outputs["Is Shadow Ray"], mx.inputs[0]); nt.links.new(lp.outputs["Is Diffuse Ray"], mx.inputs[1])
        tr = nt.nodes.new("ShaderNodeBsdfTransparent"); tr.inputs["Color"].default_value = (*mixc(c, (1, 1, 1), 0.35), 1); sh = nt.nodes.new("ShaderNodeMixShader")
        nt.links.new(mx.outputs[0], sh.inputs[0]); nt.links.new(b.outputs[0], sh.inputs[1]); nt.links.new(tr.outputs[0], sh.inputs[2]); nt.links.new(sh.outputs[0], nt.nodes["Material Output"].inputs[0])
    MATS[name] = m; return m

def gold(): return mat("gold", (1.0, 0.72, 0.30), 0.16, 1.0, smudge=0.16)
def brass(): return mat("brass", (0.90, 0.64, 0.30), 0.2, 1.0, smudge=0.2, bump=0.02, bscale=90)
def chrome(): return mat("chrome", (0.92, 0.93, 0.95), 0.05, 1.0, smudge=0.05)
def steel(): return mat("steel", (0.62, 0.64, 0.68), 0.24, 1.0, smudge=0.16)
def gunmetal(): return mat("gunmetal", (0.11, 0.12, 0.14), 0.32, 1.0, smudge=0.16)
def ivory(): return mat("ivory", "#efe6d4", 0.26, coat=0.6, sss=0.12)
def porcelain(): return mat("porcelain", "#f1efea", 0.16, coat=1.0, sss=0.1)
def glass(name="glass", tint=(1, 1, 1), rough=0.0, ior=1.47): return mat(name, tint, rough, trans=1.0, ior=ior)
def glow(name, color, strength):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.remove(nt.nodes["Principled BSDF"])
    e = nt.nodes.new("ShaderNodeEmission"); e.inputs["Color"].default_value = (*(lin(color) if isinstance(color, str) else color), 1); e.inputs["Strength"].default_value = strength
    nt.links.new(e.outputs[0], nt.nodes["Material Output"].inputs[0]); MATS[name] = m; return m

def wood(name="wood", c1="#3a2010", c2="#8a5730", scale=2.2, rough=0.38, coat=0.35, axis="X"):
    if name in MATS: return MATS[name]
    m, nt, b = _new(name); a, z = lin(c1), lin(c2)
    v = _co(nt, scale=(0.22, 1, 1) if axis == "X" else ((1, 0.22, 1) if axis == "Y" else (1, 1, 0.22)))
    n0 = _noise(nt, v, scale, 3, 0.5, 0.6)
    w = nt.nodes.new("ShaderNodeTexWave"); w.wave_type = "RINGS"; w.inputs["Scale"].default_value = scale * 1.7; w.inputs["Distortion"].default_value = 5
    w.inputs["Detail"].default_value = 4; w.inputs["Detail Scale"].default_value = 1.6; nt.links.new(v, w.inputs["Vector"])
    f = _mix(nt, 0.55, w.outputs["Fac"], n0.outputs["Fac"])
    col = _ramp(nt, f, [(0.18, a), (0.55, z), (0.95, mixc(z, (1, 0.9, 0.75), 0.12))])
    fine = _noise(nt, v, 130, 3, 0.5); col = _mix(nt, 0.22, col, fine.outputs["Color"], "MULTIPLY")
    nt.links.new(col, b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough
    b.inputs["Coat Weight"].default_value = coat; b.inputs["Coat Roughness"].default_value = 0.15
    nt.links.new(_bump(nt, fine.outputs["Fac"], 0.08, 0.004), b.inputs["Normal"])
    MATS[name] = m; return m

def marble(name="marble", c1="#14161c", c2="#d8d4cc", rough=0.12, vein=0.06, scale=1.6):
    if name in MATS: return MATS[name]
    m, nt, b = _new(name); v = _co(nt)
    n = _noise(nt, v, scale, 12, 0.62, 1.6)
    d = nt.nodes.new("ShaderNodeMath"); d.operation = "SUBTRACT"; nt.links.new(n.outputs["Fac"], d.inputs[0]); d.inputs[1].default_value = 0.5
    ab = nt.nodes.new("ShaderNodeMath"); ab.operation = "ABSOLUTE"; nt.links.new(d.outputs[0], ab.inputs[0])
    col = _ramp(nt, ab.outputs[0], [(0.0, lin(c2)), (vein * 0.35, mixc(lin(c1), lin(c2), 0.25)), (vein, lin(c1))])
    nt.links.new(col, b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough; b.inputs["Coat Weight"].default_value = 0.6
    MATS[name] = m; return m

def image_mat(name, path, rough=0.5, coat=0.0, metal_from=None, emit=0.0, sss=0.0, extension="CLIP"):
    """a surface printed with a picture made in Pillow (a dial, a page, a map); metal_from: a mask that turns to gold leaf"""
    if name in MATS: return MATS[name]
    m, nt, b = _new(name); tc = nt.nodes.new("ShaderNodeTexCoord")
    t = nt.nodes.new("ShaderNodeTexImage"); t.image = bpy.data.images.load(path); t.interpolation = "Cubic"; t.extension = extension
    nt.links.new(tc.outputs["UV"], t.inputs["Vector"]); nt.links.new(t.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = rough; b.inputs["Coat Weight"].default_value = coat
    if sss: b.inputs["Subsurface Weight"].default_value = sss; b.inputs["Subsurface Scale"].default_value = 0.02
    if emit: nt.links.new(t.outputs["Color"], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = emit
    if metal_from:
        k = nt.nodes.new("ShaderNodeTexImage"); k.image = bpy.data.images.load(metal_from); k.image.colorspace_settings.name = "Non-Color"; k.extension = extension
        nt.links.new(tc.outputs["UV"], k.inputs["Vector"]); nt.links.new(k.outputs["Color"], b.inputs["Metallic"])
        nt.links.new(_range(nt, k.outputs["Color"], 0, 1, rough, 0.28), b.inputs["Roughness"])
    MATS[name] = m; return m


# ------------------------------------------------------------------ modelling
def _obj(name, me, m, loc, rot):
    o = bpy.data.objects.new(name, me); _link(o); o.location = loc; o.rotation_euler = [R(a) for a in rot]
    if m is not None: o.data.materials.append(m)
    return o
def _smooth(me):
    me.polygons.foreach_set("use_smooth", [True] * len(me.polygons)); me.update()
def _bevel(o, w, seg=4):
    b = o.modifiers.new("b", "BEVEL"); b.width = w; b.segments = seg; b.limit_method = "ANGLE"; b.angle_limit = R(35); b.harden_normals = True; return b

def mesh(name, verts, faces, m=None, loc=(0, 0, 0), rot=(0, 0, 0), smooth=True, bevel=0):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    if smooth: _smooth(me)
    o = _obj(name, me, m, loc, rot)
    if bevel: _bevel(o, bevel)
    return o

def box(size, loc=(0, 0, 0), m=None, r=0.03, rot=(0, 0, 0), seg=4, taper=1.0):
    """a rounded box, size (x, y, z), centred on loc; taper shrinks the top"""
    x, y, z = (a / 2 for a in size); t = taper
    v = [(-x, -y, -z), (x, -y, -z), (x, y, -z), (-x, y, -z), (-x * t, -y * t, z), (x * t, -y * t, z), (x * t, y * t, z), (-x * t, y * t, z)]
    f = [(0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    return mesh("box", v, f, m, loc, rot, bevel=min(r, min(x, y, z) * 0.98), smooth=True)

def ball(r, loc=(0, 0, 0), m=None, seg=48, scale=(1, 1, 1), rot=(0, 0, 0)):
    me = bpy.data.meshes.new("ball"); bm = bmesh.new(); bm.loops.layers.uv.verify(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=r, calc_uvs=True); bm.to_mesh(me); bm.free()
    _smooth(me); o = _obj("ball", me, m, loc, rot); o.scale = scale; return o

def cyl(r, h, loc=(0, 0, 0), m=None, rot=(0, 0, 0), bevel=0.01, seg=72, r2=None):
    """a cylinder (or cone, with r2 at the top) standing on its axis, centred on loc"""
    me = bpy.data.meshes.new("cyl"); bm = bmesh.new(); bm.loops.layers.uv.verify()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h, calc_uvs=True); bm.to_mesh(me); bm.free()
    _smooth(me); o = _obj("cyl", me, m, loc, rot)
    if bevel: _bevel(o, bevel, 3)
    return o

def torus(rad, r, loc=(0, 0, 0), m=None, rot=(0, 0, 0), seg=96, seg2=24):
    v, f = [], []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for j in range(seg2):
            b = 2 * math.pi * j / seg2; q = rad + r * math.cos(b); v.append((q * math.cos(a), q * math.sin(a), r * math.sin(b)))
    for i in range(seg):
        for j in range(seg2): f.append((i * seg2 + j, ((i + 1) % seg) * seg2 + j, ((i + 1) % seg) * seg2 + (j + 1) % seg2, i * seg2 + (j + 1) % seg2))
    return mesh("torus", v, f, m, loc, rot)

def lathe(prof, m=None, loc=(0, 0, 0), rot=(0, 0, 0), seg=96, smooth_iter=0):
    """turn a profile [(radius, z), ...] round the vertical axis: jars, flasks, bases, fruit"""
    p = np.array(prof, float)
    for _ in range(smooth_iter):   # Chaikin corner cutting keeps the ends
        q = [p[0]]
        for a, b in zip(p[:-1], p[1:]): q += [a * 0.75 + b * 0.25, a * 0.25 + b * 0.75]
        q.append(p[-1]); p = np.array(q)
    v, f, n = [], [], len(p)
    for i in range(seg):
        a = 2 * math.pi * i / seg; ca, sa = math.cos(a), math.sin(a)
        v += [(max(1e-5, r) * ca, max(1e-5, r) * sa, z) for r, z in p]
    for i in range(seg):
        for j in range(n - 1): f.append((i * n + j, ((i + 1) % seg) * n + j, ((i + 1) % seg) * n + j + 1, i * n + j + 1))
    o = mesh("lathe", v, f, m, loc, rot)
    bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=1e-4); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(o.data); bm.free(); _smooth(o.data)
    return o

def tube(pts, r, m=None, cyclic=False, smooth=True, loc=(0, 0, 0), rot=(0, 0, 0), res=12, radii=None):
    """a rod along points: wire, rope, neon, handles"""
    cu = bpy.data.curves.new("tube", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = r; cu.bevel_resolution = 6; cu.use_fill_caps = True; cu.resolution_u = res
    sp = cu.splines.new("BEZIER" if smooth else "POLY")
    if smooth:
        sp.bezier_points.add(len(pts) - 1)
        for i, (bp, p) in enumerate(zip(sp.bezier_points, pts)):
            bp.co = p; bp.handle_left_type = bp.handle_right_type = "AUTO"
            if radii: bp.radius = radii[i]
    else:
        sp.points.add(len(pts) - 1)
        for i, (q, p) in enumerate(zip(sp.points, pts)):
            q.co = (*p, 1)
            if radii: q.radius = radii[i]
    sp.use_cyclic_u = cyclic
    o = bpy.data.objects.new("tube", cu); _link(o); o.location = loc; o.rotation_euler = [R(a) for a in rot]
    if m is not None: cu.materials.append(m)
    return o

def text(s, size=1.0, depth=0.12, m=None, loc=(0, 0, 0), rot=(90, 0, 0), f="ArchivoBlack", bevel=0.015, align="CENTER", valign="BOTTOM_BASELINE", spacing=1.0):
    cu = bpy.data.curves.new("text", "FONT"); cu.body = s; cu.size = size; cu.font = font(f); cu.extrude = depth / 2; cu.bevel_depth = bevel; cu.bevel_resolution = 4
    cu.align_x = align; cu.align_y = valign; cu.space_character = spacing; cu.resolution_u = 16
    o = bpy.data.objects.new("text", cu); _link(o); o.location = loc; o.rotation_euler = [R(a) for a in rot]
    if m is not None: cu.materials.append(m)
    return o

def quad(w, h, loc=(0, 0, 0), m=None, rot=(0, 0, 0)):
    o = mesh("quad", [(-w / 2, -h / 2, 0), (w / 2, -h / 2, 0), (w / 2, h / 2, 0), (-w / 2, h / 2, 0)], [(0, 1, 2, 3)], m, loc, rot, smooth=False)
    uv = o.data.uv_layers.new(name="UVMap");
    for i, c in enumerate([(0, 0), (1, 0), (1, 1), (0, 1)]): uv.data[i].uv = c
    return o

def disc(r, loc=(0, 0, 0), m=None, rot=(0, 0, 0), seg=128):
    """a flat round face with its picture mapped across it"""
    v = [(0, 0, 0)] + [(r * math.cos(2 * math.pi * i / seg), r * math.sin(2 * math.pi * i / seg), 0) for i in range(seg)]
    o = mesh("disc", v, [(0, 1 + i, 1 + (i + 1) % seg) for i in range(seg)], m, loc, rot, smooth=False); uv = o.data.uv_layers.new(name="UVMap")
    for p in o.data.polygons:
        for li, vi in zip(p.loop_indices, p.vertices): uv.data[li].uv = (0.5 + v[vi][0] / r / 2, 0.5 + v[vi][1] / r / 2)
    return o

def sheet(fn, nu, nv, m=None, loc=(0, 0, 0), rot=(0, 0, 0), thick=0.0):
    """a surface from fn(u, v) -> (x, y, z), u and v in 0..1, with matching UVs: pages, cloth, awnings"""
    v = [fn(i / nu, j / nv) for j in range(nv + 1) for i in range(nu + 1)]
    f = [(j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i) for j in range(nv) for i in range(nu)]
    o = mesh("sheet", v, f, m, loc, rot); uv = o.data.uv_layers.new(name="UVMap")
    for p in o.data.polygons:
        for li, vi in zip(p.loop_indices, p.vertices): uv.data[li].uv = ((vi % (nu + 1)) / nu, (vi // (nu + 1)) / nv)
    if thick: s = o.modifiers.new("t", "SOLIDIFY"); s.thickness = thick; s.offset = 0
    return o

STRIPS = []
def hidden_strip(loc, size, target, strength, color=(1, 1, 1)):
    """a bright panel the camera can't see, only its reflection on the props: the clean edges of studio glass"""
    o = light("AREA", loc, strength * size[0] * size[1] * 7, color, target, size[0], shape="RECTANGLE", size_y=size[1]); o.visible_diffuse = False; STRIPS.append(o); return o

def link_strips(s):
    """the strips light everything but the backdrop, so they never smear across the floor"""
    if not STRIPS: return
    c = bpy.data.collections.new("props")
    for o in s.collection.objects:
        if o.type in ("MESH", "CURVE", "FONT") and not o.name.startswith("sweep"): c.objects.link(o)
    for o in STRIPS: o.light_linking.receiver_collection = c
    STRIPS.clear()


# ------------------------------------------------------------------ the set: a seamless coloured sweep, lit like a product shot
def stage(s, color, wall=1.0, floor_rough=0.26, key=1.0, rim=1.0, halo=1.0, env=0.32, warm=(1.0, 0.94, 0.86), depth=3.4, strips=True, hdr="studio", rot=20):
    c = lin(color) if isinstance(color, str) else color
    m, nt, b = _new("sweep"); v = _co(nt)
    sep = nt.nodes.new("ShaderNodeSeparateXYZ"); nt.links.new(v, sep.inputs[0])
    base = _mix(nt, _range(nt, sep.outputs[2], 0.0, 4.6, 0, 1), mul(c, 0.72 * wall), mul(c, 1.05 * wall))
    n = _noise(nt, v, 40, 4, 0.5)
    nt.links.new(base, b.inputs["Base Color"])
    nt.links.new(_range(nt, sep.outputs[2], 0.02, 0.5, floor_rough, 0.7), b.inputs["Roughness"])
    nt.links.new(_bump(nt, n.outputs["Fac"], 0.02, 0.004), b.inputs["Normal"])
    b.inputs["Coat Roughness"].default_value = 0.12   # a polished floor that turns matte as it climbs into the wall
    nt.links.new(_range(nt, sep.outputs[2], 0.02, 0.25, 0.25, 0.0), b.inputs["Coat Weight"]); nt.links.new(_range(nt, sep.outputs[2], 0.05, 0.6, 0.5, 0.05), b.inputs["Specular IOR Level"])
    prof, rad = [(-22, 0.0)], 2.2
    prof += [(depth, 0.0)] + [(depth + rad * math.sin(a), rad - rad * math.cos(a)) for a in np.linspace(0, math.pi / 2, 24)[1:]] + [(depth + rad, 12.0)]
    verts, faces, W = [], [], 24
    for x in (-W, W): verts += [(x, y, z) for y, z in prof]
    k = len(prof); faces = [(i, i + 1, k + i + 1, k + i) for i in range(k - 1)]
    mesh("sweep", verts, faces, m)
    light("AREA", (-3.6, -3.4, 5.0), 430 * key, warm, (0, 0, 0.6), 2.6)
    light("AREA", (3.9, 1.9, 3.4), 250 * rim, mixc((1, 1, 1), c, 0.35), (0, 0, 0.7), 1.5).visible_glossy = False
    light("SPOT", (0, -0.6, 5.6), 620 * halo, mixc((1, 1, 1), c, 0.45), (0, depth + rad, 1.5), 0.6, 78, 1.0).visible_glossy = False
    if strips:
        hidden_strip((-3.2, 1.2, 2.2), (0.7, 3.6), (0, 0, 1), 5.0)
        hidden_strip((3.0, -0.6, 2.2), (0.45, 3.2), (0, 0, 1), 3.4)
    hdri(s, hdr, env, rot)


# ------------------------------------------------------------------ rendering, with a depth map for the moving pictures
def render(s, path):
    s.render.filepath = path; bpy.ops.render.render(write_still=True)

def render_depth(s, path, near, far, w=480):
    """how far everything is from the camera, white near and black far, as the parallax shader reads it"""
    m = bpy.data.materials.new("depth"); m.use_nodes = True; nt = m.node_tree; nt.nodes.remove(nt.nodes["Principled BSDF"])
    cd = nt.nodes.new("ShaderNodeCameraData"); f = _range(nt, cd.outputs["View Z Depth"], near, far, 1.0, 0.0)
    e = nt.nodes.new("ShaderNodeEmission"); nt.links.new(f, e.inputs["Color"]); nt.links.new(e.outputs[0], nt.nodes["Material Output"].inputs[0])
    vl = s.view_layers[0]; vl.material_override = m
    r, c, cam = s.render, s.cycles, s.camera.data
    keep = (r.resolution_x, r.resolution_y, c.samples, c.use_denoising, s.view_settings.view_transform, s.view_settings.look, cam.dof.use_dof, r.filter_size)
    r.resolution_y = int(round(w * r.resolution_y / r.resolution_x)); r.resolution_x = w; c.samples = 16; c.use_denoising = False
    s.view_settings.look = "None"; s.view_settings.view_transform = "Raw"; cam.dof.use_dof = False
    hid = [o for o in s.objects if o.get("nodepth")]
    for o in hid: o.hide_render = True
    s.render.filepath = path; bpy.ops.render.render(write_still=True)
    for o in hid: o.hide_render = False
    vl.material_override = None
    r.resolution_x, r.resolution_y, c.samples, c.use_denoising, s.view_settings.view_transform, s.view_settings.look, cam.dof.use_dof, r.filter_size = keep
