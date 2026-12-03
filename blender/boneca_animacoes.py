"""
Boneca do portfólio: limpa o modelo, cria cenário, olhos e TODAS as animações.
  "/Applications/Blender 4.5.app/Contents/MacOS/Blender" --background --factory-startup \
     --python-exit-code 1 --python blender/boneca_animacoes.py -- entrada.glb saida.glb [previas]
Clipes: idle, acenar, andar, apresentar, digitar, levantar, comemorar, beijo, desfile, pose
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from boneca_lib import *
from mathutils.bvhtree import BVHTree
argv = sys.argv[sys.argv.index("--") + 1:]
SRC, DST = argv[0], argv[1]
PREV = argv[2] if len(argv) > 2 else None
FPS = 30
arm, body = load(SRC)
scn = bpy.context.scene; scn.render.fps = FPS
cut_base(body)
from bolinhas import repintar
repintar(body)

# ---------- descola a mão direita da calça ----------
names = {g.index: g.name for g in body.vertex_groups}
ARM = {"R_Forearm", "R_ForearmTwist01", "R_ForearmTwist02", "R_Hand"}
KEEP = ARM | {"R_Upperarm", "R_UpperarmTwist01", "R_UpperarmTwist02"}
bm = bmesh.new(); bm.from_mesh(body.data); bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5)  # junta costuras; o UV fica por face
dl = bm.verts.layers.deform.verify()
def armw(v): return sum(w for g, w in v[dl].items() if names[g] in KEEP)
# braço = onde o peso do braço domina e fica do lado de fora da cintura
isarm = {v: armw(v) > 0.5 for v in bm.verts if v.co.y < 0}
mix = [f for f in bm.faces if any(isarm.get(v) for v in f.verts) and not all(isarm.get(v) for v in f.verts)
       and f.calc_center_median().z < 0.56]
print("COLADAS", len(mix))
bmesh.ops.delete(bm, geom=mix, context="FACES")
uvl = bm.loops.layers.uv.active
old = set(bm.faces)
bmesh.ops.holes_fill(bm, edges=[e for e in bm.edges if e.is_boundary and e.verts[0].co.y < -0.02 and 0.38 < e.verts[0].co.z < 0.60], sides=0)
img = next(i for i in bpy.data.images if i.name.startswith("Color")); PX = list(img.pixels); IW, IH = img.size
def cor(f):
    u = sum((l[uvl].uv for l in f.loops), Vector((0, 0))) / len(f.loops)
    k = (int(u.y % 1 * IH) * IW + int(u.x % 1 * IW)) * 4; return PX[k:k + 3], u
def ref(pt, ok):
    f = min((f for f in old if f.is_valid and ok(cor(f)[0])), key=lambda f: (f.calc_center_median() - Vector(pt)).length); return cor(f)[1]
uv_calca = ref((.1, -.06, .38), lambda c: c[0] < .4); uv_pele = ref((.05, -.1, .53), lambda c: c[0] > .7)
for f in bm.faces:                                     # remendos e manchas de pele na calça
    braco = all(isarm.get(v) for v in f.verts); c = f.calc_center_median()
    novo = f not in old
    mancha = not braco and c.y < -.02 and .38 < c.z < .535 and cor(f)[0][0] > .38
    if novo or mancha:
        for l in f.loops: l[uvl].uv = uv_pele if braco else uv_calca
bm.normal_update()
for v in bm.verts:
    if isarm.get(v):
        for g in [g for g in v[dl].keys() if names[g] not in KEEP]: del v[dl][g]
        s = sum(v[dl].values())
        if s:
            for g in list(v[dl].keys()): v[dl][g] /= s
bm.to_mesh(body.data); bm.free(); body.data.update()

# ---------- materiais / malhas auxiliares ----------
def mat(n, rgb, rough=.6, metal=0.0, emit=None):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    if emit: b.inputs["Emission Color"].default_value = (*emit, 1); b.inputs["Emission Strength"].default_value = 1.0
    return m
M = dict(rose=mat("Rose", (.80, .33, .40)), choco=mat("Choco", (.09, .03, .02)), creme=mat("Creme", (.85, .66, .55)),
         ouro=mat("Ouro", (1, .62, .15), .28, .6), tela=mat("Tela", (.9, .4, .5), .4, 0, (.95, .42, .52)), branco=mat("Branco", (1, 1, 1), .2, 0, (1, 1, 1)))
def new(n, bmx, m):
    me = bpy.data.meshes.new(n); bmx.to_mesh(me); bmx.free(); me.materials.append(m)
    o = bpy.data.objects.new(n, me); scn.collection.objects.link(o); return o
def box(n, c, s, m, rz=0):
    b = bmesh.new(); bmesh.ops.create_cube(b, size=1)
    bmesh.ops.bevel(b, geom=b.edges[:], offset=.12, segments=3, affect="EDGES") if min(s) > .03 else None
    o = new(n, b, m); o.scale = s; o.location = c; o.rotation_euler.z = rz; return o
def cyl(n, c, r, h, m, r2=None, seg=28):
    b = bmesh.new(); bmesh.ops.create_cone(b, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h)
    for f in b.faces: f.smooth = len(f.verts) == 4
    o = new(n, b, m); o.location = c; return o
def join(n, objs):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = bpy.context.object; o.name = n
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); return o

# ---------- olhos: brilho que se move + pálpebra ----------
bm = bmesh.new(); bm.from_mesh(body.data); bvh = BVHTree.FromBMesh(bm); bm.free()
def hit(y, z):
    p, n, i, d = bvh.ray_cast(Vector((2, y, z)), Vector((-1, 0, 0))); return p, n
# cor da pele medida na textura (testa)
img = next(i for i in bpy.data.images if i.name.startswith("Color"))
def tex(y, z):
    p, n = hit(y, z); me = body.data; _, _, fi, _ = bvh.ray_cast(Vector((2, y, z)), Vector((-1, 0, 0)))
    uv = me.uv_layers.active.data; f = me.polygons[fi]
    u = sum((uv[l].uv for l in f.loop_indices), Vector((0, 0))) / f.loop_total
    x, yy = int(u.x % 1 * img.size[0]), int(u.y % 1 * img.size[1]); k = (yy * img.size[0] + x) * 4
    return list(img.pixels[k:k + 3])
skin = [c for c in tex(-.01, .70)]; print("PELE", [round(c, 2) for c in skin], "OLHO", [round(c, 2) for c in tex(.065, .784)])
pele = mat("Pele", [((c + .055) / 1.055) ** 2.4 for c in skin], .75)
EYES = {"L": (.065, .784), "R": (-.088, .785)}
def to_bone(o, bone):
    bpy.context.view_layer.update(); w = o.matrix_world.copy()
    o.parent = arm; o.parent_type = "BONE"; o.parent_bone = bone; bpy.context.view_layer.update(); o.matrix_world = w
for s, (y, z) in EYES.items():
    p, n = hit(y, z); print("OLHO", s, [round(v, 3) for v in p], [round(v, 2) for v in n])
    q = n.to_track_quat("Z", "Y")
    for nm, dy, dz, r in (("Brilho", .012, .014, .0095), ("Brilho2", -.012, -.013, .0045)):
        b = bmesh.new(); bmesh.ops.create_uvsphere(b, u_segments=16, v_segments=8, radius=r); bmesh.ops.scale(b, vec=(.35, 1, 1), verts=b.verts)
        o = new(f"{nm}_{s}", b, M["branco"]); pp, _ = hit(y + dy, z + dz); o.location = pp + Vector((.004, 0, 0)); to_bone(o, "Head")
    # pálpebra: casca da própria superfície do olho, um pouco à frente
    b = bmesh.new(); G = 12; grid = []
    for i in range(G + 1):
        row = []
        for j in range(G + 1):
            a, e = -1 + 2 * i / G, -1 + 2 * j / G
            yy, zz = a * math.sqrt(1 - e * e / 2) * .040, e * math.sqrt(1 - a * a / 2) * .040
            pp, _ = hit(y + yy, z + zz); row.append(b.verts.new((max(pp.x, p.x - .02) + .005, yy, zz)))
        grid.append(row)
    for i in range(G):
        for j in range(G):
            f = b.faces.new((grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1])); f.smooth = True
            f.material_index = 1 if j < 1 else 0           # linha dos cílios embaixo
    o = new(f"Palpebra_{s}", b, pele); o.data.materials.append(M["choco"]); o.location = (0, y, z); pele.use_backface_culling = False; to_bone(o, "Head")

# ---------- cenário (chão em z = .04) ----------
Fz = .04
join("Mesa", [box("t", (.40, 0, .35), (.34, .62, .022), M["creme"])] +
     [cyl("p", (x, y, (.34 + Fz) / 2), .014, .34 - Fz, M["choco"]) for x in (.27, .53) for y in (-.27, .27)] +
     [box("k", (.315, 0, .367), (.075, .20, .012), M["rose"])])
join("Monitor", [box("m", (.47, .0, .50), (.018, .30, .19), M["choco"]), box("pe", (.48, 0, .385), (.014, .03, .06), M["choco"]), box("b", (.48, 0, .365), (.08, .12, .008), M["choco"])])
box("Tela", (.4595, 0, .50), (.003, .276, .168), M["tela"])
join("Cadeira", [box("a", (.07, .005, .205), (.20, .21, .035), M["rose"]), box("e", (-.055, .005, .37), (.03, .20, .22), M["rose"]),
     box("h", (-.06, .005, .24), (.016, .03, .10), M["choco"]), cyl("po", (.06, .005, .125), .012, .13, M["choco"]), cyl("ba", (.06, .005, Fz + .008), .10, .016, M["choco"], .06)])
def trophy(n, at):
    prof = [(0, 0), (.034, 0), (.034, .014), (.012, .02), (.009, .045), (.02, .055), (.038, .085), (.042, .12), (.037, .12), (.03, .085), (0, .07)]
    b = bmesh.new(); vs = [b.verts.new((r, 0, z)) for r, z in prof]; es = [b.edges.new((vs[i], vs[i + 1])) for i in range(len(vs) - 1)]
    bmesh.ops.spin(b, geom=vs + es, axis=(0, 0, 1), cent=(0, 0, 0), angle=math.tau, steps=24); bmesh.ops.remove_doubles(b, verts=b.verts[:], dist=1e-5)
    bmesh.ops.recalc_face_normals(b, faces=b.faces[:])
    for f in b.faces: f.smooth = True
    o = new(n, b, M["ouro"])
    hs = []
    for k in (1, -1):
        bpy.ops.mesh.primitive_torus_add(major_radius=.02, minor_radius=.0045, major_segments=16, minor_segments=8, location=(0, k * .046, .095), rotation=(0, math.pi / 2, 0))
        h = bpy.context.object; h.data.materials.append(M["ouro"]); hs.append(h)
    o = join(n, [o] + hs); o.location = at; return o
trophy("TrofeuMesa", (.36, .22, .361))

# ---------- poses ----------
fk = FK(arm)
def V(*a): return Vector(a)
def Z(p, f): return lambda t: p(t) if callable(p) else p
W = lambda t, per, ph=0.0: math.sin(math.tau * t / per + ph)
def relax(t, k=1.0):
    br, sw = W(t, 4), W(t, 8)
    return {"Waist": R(FWD, 1.2 * sw * k), "Spine02": R(LEFT, -1.8 * br * k), "Head": R(FWD, -2.2 * sw * k) @ R(LEFT, 1.2 * W(t, 4, .8) * k),
            "L_Clavicle": R(FWD, 2 * br), "R_Clavicle": R(FWD, -2 * br),
            "L_Upperarm": V(-.08 + .03 * W(t, 4, .6), .34 + .02 * br, -1), "L_Forearm": V(.28, .18, -1), "L_Hand": V(.2, .1, -1),
            "R_Upperarm": V(-.08 + .03 * W(t, 4, .9), -.38 - .02 * br, -1), "R_Forearm": V(.30, -.14, -1), "R_Hand": V(.2, -.1, -1)}, V(0, .004 * sw, 0)
def acenar(t):
    d, h = relax(t); w = W(t, .8)
    d.update({"L_Upperarm": V(.25, 1, .12), "L_Forearm": V(.28, .28 + .42 * w, 1), "L_Hand": V(.15, .15 + .55 * W(t, .8, -.5), 1), "Head": R(FWD, 7 + 2 * W(t, 1.6)), "Waist": R(FWD, -1.5)})
    return d, h
def andar(t):
    s = W(t, 1.0); c = W(t, 1.0, math.pi / 2); kl, kr = max(0, c), max(0, -c)
    d = {"Waist": R(UP, -6 * s) @ R(FWD, 2 * s), "Spine02": R(UP, 8 * s), "Head": R(UP, -2 * s) @ R(FWD, 3 * s),
         "L_Thigh": V(.40 * s + .05, .09, -1), "R_Thigh": V(-.40 * s + .05, -.09, -1),
         "L_Calf": V(.40 * s - .10 - .75 * kl, .06, -1), "R_Calf": V(-.40 * s - .10 - .75 * kr, -.06, -1),
         "L_Foot": V(1, .1, -.45 + .25 * s), "R_Foot": V(1, -.1, -.45 - .25 * s),
         "L_Upperarm": V(-.55 * s, .34, -1), "L_Forearm": V(.35 - .5 * s, .10, -1), "L_Hand": V(.3 - .4 * s, .1, -1),
         "R_Upperarm": V(.45 * s, -.38, -1), "R_Forearm": V(.35 + .4 * s, -.10, -1), "R_Hand": V(.3 + .3 * s, -.1, -1)}
    return d, V(0, .008 * s, .010 * abs(c) - .012)
def apresentar(t):
    d, h = relax(t); a = W(t, 4)
    d.update({"L_Upperarm": V(.35, .9, -.35 + .06 * a), "L_Forearm": V(.45, 1, .30 + .10 * a), "L_Hand": V(.3, 1, .25 + .15 * a), "Head": R(UP, 10) @ R(FWD, 4 * a), "Waist": R(FWD, -2)})
    return d, h
DROP = -.185
def sentada(t, tip=1.0):
    k1, k2 = abs(W(t, .5)) * tip, abs(W(t, .4, 1)) * tip
    return {"Spine01": R(LEFT, 3), "Spine02": R(LEFT, 2 + .8 * W(t, 4)), "Head": R(UP, 3 * W(t, 4)) @ R(LEFT, 6 + 1.5 * W(t, 2)),
            "L_Thigh": V(1, .12, -.06), "R_Thigh": V(1, -.12, -.06), "L_Calf": V(.02, .05, -1), "R_Calf": V(.02, -.05, -1), "L_Foot": V(1, .1, -.45), "R_Foot": V(1, -.1, -.45),
            "L_Upperarm": V(.75, .22, -.75), "R_Upperarm": V(.75, -.22, -.75), "L_Forearm": V(1, -.10, .10 + .14 * k1), "R_Forearm": V(1, .10, .10 + .14 * k2),
            "L_Hand": V(1, -.1, -.25 + .25 * k1), "R_Hand": V(1, .1, -.25 + .25 * k2)}, V(0, 0, DROP)
def pegar(t):
    d, h = sentada(t, 0); d.update({"L_Upperarm": V(.9, .5, -.35), "L_Forearm": V(1, .35, .05), "L_Hand": V(1, .3, .1), "Head": R(UP, 14) @ R(LEFT, 1), "Waist": R(LEFT, 3)}); return d, h
def trofeu(t):
    d, h = relax(t); a = W(t, 2)
    d.update({"L_Upperarm": V(.35, .85, .75 + .05 * a), "L_Forearm": V(.20, .35, 1), "L_Hand": V(.1, .2, 1), "Head": R(FWD, 6 + 2 * a) @ R(LEFT, -6), "R_Upperarm": V(0, -.7, -1), "R_Forearm": V(.35, .45, -.75)})
    return d, h
def comemorar(t):
    d, h = trofeu(t); j = max(0, W(t, 1.0)); q = max(0, -W(t, 1.0))
    d.update({"L_Thigh": V(.45 * q, .10, -1), "R_Thigh": V(.45 * q, -.10, -1), "L_Calf": V(-.45 * q - .5 * j, .06, -1), "R_Calf": V(-.45 * q - .8 * j, -.06, -1),
              "L_Upperarm": V(.3, .8, .75 + .3 * j), "R_Upperarm": V(.1, -1, -.6 + .7 * j), "R_Forearm": V(.3, -.45, -.3 + 1.0 * j)})
    return d, V(0, 0, .085 * j - .028 * q)

def beijo_mao(t):
    d, h = relax(t); d.update({"L_Clavicle": R(FWD, 4), "L_Upperarm": V(.90, .32, -.08), "L_Forearm": V(.40, -.75, .72), "L_Hand": V(-.05, -.75, .45), "Head": R(LEFT, 5) @ R(FWD, -4)}); return d, h
def beijo_solta(t):
    d, h = relax(t); d.update({"L_Upperarm": V(.85, .45, -.05), "L_Forearm": V(1, .25, .45), "L_Hand": V(1, .1, .25), "Head": R(FWD, 9) @ R(LEFT, -5), "Waist": R(LEFT, 3)}); return d, h
def desfile(t):
    """andar de passarela: um pé na frente do outro, quadril marcado, queixo erguido"""
    P_ = 1.1; s = W(t, P_); c = W(t, P_, math.pi / 2); kl, kr = max(0, c), max(0, -c)
    d = {"Waist": R(FWD, 6 * c) @ R(UP, -8 * s), "Spine02": R(FWD, -6 * c) @ R(UP, 9 * s) @ R(LEFT, -2), "Head": R(LEFT, -3) @ R(UP, -1 * s),
         "L_Thigh": V(.38 * s + .04, .02, -1), "R_Thigh": V(-.38 * s + .04, -.02, -1),
         "L_Calf": V(.36 * s - .08 - .85 * kl, -.02, -1), "R_Calf": V(-.36 * s - .08 - .85 * kr, .02, -1),
         "L_Foot": V(1, .04, -.5 + .25 * s), "R_Foot": V(1, -.04, -.5 - .25 * s),
         "L_Upperarm": V(-.5 * s - .1, .40, -1), "L_Forearm": V(.1 - .45 * s, .30, -1), "L_Hand": V(-.2 - .3 * s, .4, -1),
         "R_Upperarm": V(.5 * s - .1, -.44, -1), "R_Forearm": V(.1 + .45 * s, -.28, -1), "R_Hand": V(-.2 + .3 * s, -.35, -1)}
    return d, V(0, .012 * c, .008 * abs(c) - .012)
def pose1(t):
    """mão na cintura, quadril para o lado"""
    d, h = relax(t, .3)
    d.update({"Waist": R(FWD, -8), "Spine02": R(FWD, 9), "Head": R(FWD, -9) @ R(UP, -8), "L_Upperarm": V(-.25, 1, -.75), "L_Forearm": V(.25, -.75, -.55), "L_Hand": V(.3, -.8, -.3),
              "R_Upperarm": V(-.1, -.5, -1), "R_Forearm": V(.1, -.3, -1), "L_Thigh": V(.10, .20, -1), "L_Calf": V(-.05, .10, -1), "R_Thigh": V(-.02, -.02, -1)})
    return d, V(0, -.014, -.008)
def pose2(t):
    """braço para cima, quadril para o outro lado"""
    d, h = relax(t, .3)
    d.update({"Waist": R(FWD, 8), "Spine02": R(FWD, -9), "Head": R(FWD, 10) @ R(UP, 9) @ R(LEFT, -5), "L_Upperarm": V(.15, .95, .55), "L_Forearm": V(.1, .15, 1), "L_Hand": V(.1, -.35, .9),
              "R_Upperarm": V(-.25, -1, -.8), "R_Forearm": V(.30, .65, -.6), "R_Hand": V(.3, .7, -.4), "R_Thigh": V(.10, -.18, -1), "R_Calf": V(-.05, -.08, -1)})
    return d, V(0, .014, -.008)
def escorregar(t):
    """agarrada num mastro em x = .215: mãos e pernas em volta dele"""
    w = W(t, 2)
    d = {"Waist": R(LEFT, 5) @ R(FWD, 1.5 * w), "Spine02": R(LEFT, -4), "Head": R(FWD, 9 + 2 * w) @ R(UP, 8) @ R(LEFT, -3),
         "L_Upperarm": V(.72, .12, .22 + .03 * w), "L_Forearm": V(.62, -.75, .50), "L_Hand": V(.35, -.8, .35),
         "R_Upperarm": V(.80, -.18, -.25), "R_Forearm": V(.70, .62, .10), "R_Hand": V(.4, .8, .1),
         "L_Thigh": V(.80, .42, -.50 + .04 * w), "R_Thigh": V(.72, -.42, -.75 - .04 * w),
         "L_Calf": V(-.10, -.45, -1), "R_Calf": V(-.15, .40, -1), "L_Foot": V(.8, -.2, -.8), "R_Foot": V(.8, .2, -.8)}
    return d, V(0, 0, .004 * w)
def abrir_a(t):
    """mãos juntas nos puxadores"""
    d, h = relax(t, .3)
    d.update({"Waist": R(LEFT, 5), "Head": R(LEFT, 2), "L_Upperarm": V(.85, .12, -.30), "L_Forearm": V(1, -.30, .12), "L_Hand": V(1, -.25, .1),
              "R_Upperarm": V(.85, -.12, -.30), "R_Forearm": V(1, .30, .12), "R_Hand": V(1, .25, .1), "L_Thigh": V(.18, .10, -1), "L_Calf": V(-.1, .06, -1)})
    return d, V(.01, 0, -.006)
def abrir_b(t):
    """portas escancaradas: braços bem abertos"""
    d, h = relax(t, .3)
    d.update({"Waist": R(LEFT, -5), "Head": R(LEFT, -6), "L_Upperarm": V(.18, 1, .10), "L_Forearm": V(.20, 1, .42), "L_Hand": V(.2, 1, .5),
              "R_Upperarm": V(.18, -1, .10), "R_Forearm": V(.20, -1, .42), "R_Hand": V(.2, -1, .5)})
    return d, V(-.02, 0, 0)
def agachada(t, baixo=0.0):
    """de cócoras, mão esquerda esticada para tocar as setas do contato"""
    d, h = relax(t, .2)
    d.update({"Waist": R(LEFT, 32 + 9 * baixo), "Spine02": R(LEFT, 6), "Head": R(LEFT, -20 - 6 * baixo),
              "L_Thigh": V(1, .22, -.10), "R_Thigh": V(1, -.22, -.10), "L_Calf": V(-.50, .04, -.87), "R_Calf": V(-.50, -.04, -.87),
              "L_Foot": V(1, .1, -.5), "R_Foot": V(1, -.1, -.5),
              "L_Upperarm": V(1, .16, -.35 - .25 * baixo), "L_Forearm": V(1, .02, -.22 - .25 * baixo), "L_Hand": V(1, -.05, -.1 - .2 * baixo),
              "R_Upperarm": V(.45, -.45, -.8), "R_Forearm": V(.85, .25, -.2), "R_Hand": V(.9, .2, -.2)})
    return d, V(-.05, 0, -.19)
def toca_a(t): return agachada(t, 0)
def toca_b(t): return agachada(t, 1)
def solve(p, t):
    d, h = p(t); return fk.solve(d), h
def bake(name, dur, fn, step=2):
    arm.animation_data_create(); act = bpy.data.actions.new(name); arm.animation_data.action = act
    n = round(dur * FPS); prev = {}
    for f in list(range(0, n + 1, step)):
        sol, h = fn(f / FPS)
        for pb in arm.pose.bones:
            q = sol[pb.name].copy()
            if pb.name in prev and prev[pb.name].dot(q) < 0: q.negate()
            prev[pb.name] = q; pb.rotation_quaternion = q; pb.keyframe_insert("rotation_quaternion", frame=f)
        hb = arm.pose.bones["Hip"]; hb.location = fk.rest["Hip"].inverted() @ h; hb.keyframe_insert("location", frame=f)
    act.use_fake_user = True; return act, n
EA = lambda x: x * x * (3 - 2 * x)
def seq(keys):
    """keys: [(segundo, pose)] com transição suave"""
    def fn(t):
        for (a, pa), (b, pb) in zip(keys, keys[1:]):
            if t <= b:
                e = EA(max(0, min(1, (t - a) / (b - a)))); (sa, ha), (sb, hb) = solve(pa, t), solve(pb, t)
                return {n: sa[n].slerp(sb[n], e) for n in sa}, ha.lerp(hb, e)
        return solve(keys[-1][1], t)
    return fn
def inclina(t):
    d, h = sentada(t, 0); d.update({"Waist": R(LEFT, 6), "Head": R(UP, 8), "L_Upperarm": V(.6, .5, -.5), "L_Forearm": V(.6, .3, .6), "L_Hand": V(.3, .2, 1)}); return d, V(.03, 0, DROP * .85)
CLIPS = [("idle", 8, lambda t: solve(relax, t)), ("acenar", 3.2, lambda t: solve(acenar, t)), ("andar", 1, lambda t: solve(andar, t)),
         ("apresentar", 8, lambda t: solve(apresentar, t)), ("digitar", 4, lambda t: solve(sentada, t)),
         ("levantar", 6, seq([(0, sentada), (1.6, sentada), (2.4, pegar), (2.8, pegar), (3.5, inclina), (4.6, trofeu), (6, trofeu)])),
         ("comemorar", 4, lambda t: solve(comemorar, t)),
         ("beijo", 4, seq([(0, relax), (.7, beijo_mao), (1.25, beijo_mao), (1.75, beijo_solta), (2.7, beijo_solta), (3.5, relax), (4, relax)])),
         ("desfile", 1.1, lambda t: solve(desfile, t)), ("pose", 3.6, seq([(0, relax), (.4, pose1), (1.5, pose1), (1.95, pose2), (3.0, pose2), (3.6, relax)])), ("escorregar", 4, lambda t: solve(escorregar, t)), ("abrir", 2, seq([(0, relax), (.5, abrir_a), (1.6, abrir_b), (2, abrir_b)])),
         ("tocar", 4.2, seq([(0, relax), (.9, toca_a), (1.5, toca_a), (2.0, toca_b), (2.7, toca_b), (3.6, relax), (4.2, relax)]))]
# troféu na mão: fixado com a pose de vitória
sol, h = solve(trofeu, 0)
for n, q in sol.items(): arm.pose.bones[n].rotation_quaternion = q
bpy.context.view_layer.update()
hand = arm.pose.bones["L_Hand"]; tm = trophy("TrofeuMao", arm.matrix_world @ (hand.head.lerp(hand.tail, .6)) + Vector((.01, 0, -.004))); to_bone(tm, "L_Hand")
acts = {}
for n, dur, fn in CLIPS: acts[n] = bake(n, dur, fn)
if PREV:
    os.makedirs(PREV, exist_ok=True); cam = stage(360, 400)
    mastro = cyl("MastroPrevia", (.215, 0, .5), .008, 1.6, M["ouro"])
    def show(n, f, tag, vis, d=(1, .0, .1)):
        mastro.hide_render = "mastro" not in vis
        arm.animation_data.action = acts[n][0]; scn.frame_set(f)
        if n == "tocar": print("MAO", f, [[round(v, 3) for v in (arm.matrix_world @ arm.pose.bones[x].tail)] for x in ("L_Hand", "L_Foot", "R_Foot")])
        for o in scn.objects:
            if o.name.split(".")[0] in ("Mesa", "Monitor", "Tela", "Cadeira", "TrofeuMesa", "TrofeuMao"): o.hide_render = o.name not in vis
            if o.name.startswith("Palpebra"): o.hide_render = "blink" not in vis
        shot(cam, f"{PREV}/{tag}.png", d, *((.55, .34) if tag in ("13", "14") else (.52, 1.2)))
    D = {"Mesa", "Monitor", "Tela", "Cadeira", "TrofeuMesa"}; q = (.6, -.8, .22)
    for a in (("idle", 0, "01", set()), ("acenar", 6, "02", set()), ("andar", 8, "03", set(), (.5, -.85, .1)), ("andar", 23, "04", set(), (.5, -.85, .1)), ("apresentar", 0, "05", set()), ("comemorar", 8, "06", {"TrofeuMao"}),
              ("digitar", 0, "07", D, q), ("digitar", 0, "08", D, (1, -.35, .35)), ("levantar", 78, "09", D, q), ("levantar", 105, "10", D | {"TrofeuMao"}, q), ("levantar", 170, "11", D | {"TrofeuMao"}, q), ("idle", 0, "12", {"blink"}), ("beijo", 30, "15", set()), ("beijo", 30, "16", set(), q), ("beijo", 66, "17", set()), ("beijo", 66, "18", set(), q), ("desfile", 8, "19", set()), ("desfile", 24, "20", set()), ("desfile", 8, "21", set(), (.5, -.85, .1)), ("pose", 30, "22", set()), ("pose", 76, "23", set()), ("pose", 76, "24", set(), (.5, -.85, .1)), ("escorregar", 0, "25", {"mastro"}), ("escorregar", 0, "26", {"mastro"}, (.5, -.85, .1)), ("escorregar", 0, "27", {"mastro"}, (.6, .8, .1)), ("escorregar", 15, "28", {"mastro"}, (1, -.35, .1)), ("abrir", 16, "29", set(), (-1, .35, .1)), ("abrir", 16, "30", set(), (.5, -.85, .1)), ("abrir", 54, "31", set(), (-1, .2, .1)), ("abrir", 54, "32", set()), ("tocar", 36, "33", set(), (.45, .9, .1)), ("tocar", 36, "34", set()), ("tocar", 72, "35", set(), (.45, .9, .1)), ("tocar", 14, "36", set(), (.45, .9, .1)), ("idle", 0, "13", set(), (1, .45, 0)), ("idle", 0, "14", set(), (1, -.6, 0))): show(*a)
    for o in [o for o in scn.objects if o.type in ("CAMERA", "LIGHT") or o.name == "MastroPrevia"]: bpy.data.objects.remove(o, do_unlink=True)
    for o in scn.objects: o.hide_render = False
arm.animation_data.action = acts["idle"][0]; scn.frame_start, scn.frame_end = 0, 240; scn.frame_set(0)
bpy.ops.export_scene.gltf(filepath=DST, export_format="GLB", export_animations=True, export_animation_mode="ACTIONS", export_force_sampling=True, export_image_format="JPEG", export_image_quality=88)
print("EXPORTED", os.path.getsize(DST))
