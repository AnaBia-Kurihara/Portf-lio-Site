"""
Animação "parada respirando" da boneca — criada por código no Blender.

  "/Applications/Blender 4.5.app/Contents/MacOS/Blender" --background --factory-startup \
      --python-exit-code 1 --python blender/idle_respirando.py -- entrada.glb saida.glb [pasta_previas]

Parte de um modelo em T-pose com esqueleto da Tripo (frente = +X, esquerda = +Y,
cima = +Z), abaixa os braços e cria um ciclo de 8 s que repete sem emenda.
"""
import bpy, math, os, sys
from mathutils import Quaternion, Vector

argv = sys.argv[sys.argv.index("--") + 1:]
SRC, DST = argv[0], argv[1]
PREVIEW = argv[2] if len(argv) > 2 else None
FPS, LOOP_S, STEP = 30, 8.0, 4
N = int(FPS * LOOP_S)

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=SRC)
scn = bpy.context.scene
scn.render.fps, scn.frame_start, scn.frame_end = FPS, 0, N
arm = next(o for o in bpy.data.objects if o.type == "ARMATURE")
body = next(o for o in bpy.data.objects if o.type == "MESH" and o.parent == arm)
for o in list(bpy.data.objects):          # esfera que o importador cria para desenhar ossos
    if o.type == "MESH" and o is not body:
        bpy.data.objects.remove(o, do_unlink=True)
for a in list(bpy.data.actions):
    bpy.data.actions.remove(a)
arm.animation_data_create()
arm.animation_data.action = bpy.data.actions.new("idle")

FWD, LEFT, UP = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1))
REST = {b.name: b.matrix_local.to_quaternion() for b in arm.data.bones}
ORDER = []                                # pais antes dos filhos
def visit(b):
    ORDER.append(b)
    for c in b.children: visit(c)
for b in arm.data.bones:
    if b.parent is None: visit(b)

def R(axis, deg): return Quaternion(axis, math.radians(deg))
def wave(t, period, phase=0.0): return math.sin(math.tau * t / period + phase)

def pose(t):
    """rotações no espaço da boneca (não no eixo local de cada osso)"""
    br, sway = wave(t, 4.0), wave(t, 8.0)
    inh = (br + 1) / 2
    d = {
        "Waist":       R(FWD, 0.9 * sway),
        "Spine01":     R(FWD, -0.5 * sway) @ R(LEFT, -0.6 * br),
        "Spine02":     R(LEFT, -1.2 * br),
        "NeckTwist01": R(LEFT, 0.7 * br) @ R(FWD, -0.6 * sway),
        "Head":        R(UP, 1.6 * wave(t, 8.0, 1.2)) @ R(LEFT, 0.8 * wave(t, 4.0, 0.8)),
    }
    for s, k in (("L", 1), ("R", -1)):
        swing = wave(t, 4.0, 0.7 + 0.2 * k)
        d[f"{s}_Clavicle"]       = R(FWD, k * 1.8 * inh)
        d[f"{s}_Upperarm"]       = R(UP, k * -10) @ R(LEFT, 1.2 * swing) @ R(FWD, k * (-70 - 1.2 * inh))
        # cotovelo levemente dobrado para a frente; palma virando para a coxa
        d[f"{s}_Forearm"]        = R(LEFT, -14 + 1.4 * wave(t, 4.0, 1.4)) @ R(UP, k * -15)
        d[f"{s}_ForearmTwist01"] = R(UP, k * -12)
        d[f"{s}_ForearmTwist02"] = R(UP, k * -14)
        d[f"{s}_Hand"]           = R(FWD, k * 6) @ R(LEFT, 1.8 * wave(t, 4.0, 2.0)) @ R(UP, k * -32)
    return d

for f in range(0, N + 1, STEP):
    d, world = pose(f / FPS), {}
    for b in ORDER:
        pb = arm.pose.bones[b.name]
        pb.rotation_mode = "QUATERNION"
        base = REST[b.name] if b.parent is None else \
            world[b.parent.name] @ (REST[b.parent.name].inverted() @ REST[b.name])
        w = d[b.name] @ base if b.name in d else base
        world[b.name] = w
        q = base.inverted() @ w
        if q.w < 0: q.negate()
        pb.rotation_quaternion = q
        pb.keyframe_insert("rotation_quaternion", frame=f)

if PREVIEW:
    os.makedirs(PREVIEW, exist_ok=True)
    scn.render.engine = "BLENDER_EEVEE_NEXT"
    scn.view_settings.view_transform = "Standard"
    scn.render.resolution_x, scn.render.resolution_y = 420, 640
    w = bpy.data.worlds.new("w"); w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.6, 0.5, 0.47, 1)
    scn.world = w
    sun = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN")); sun.data.energy = 2.5
    sun.rotation_euler = Vector((-1, -0.4, -0.7)).to_track_quat("-Z", "Y").to_euler(); scn.collection.objects.link(sun)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); scn.collection.objects.link(cam); scn.camera = cam
    cam.data.type = "ORTHO"
    for name, f, at, scale, dr in (("corpo", 0, 0.5, 1.1, (1, 0, 0)), ("lado", 0, 0.5, 1.1, (0.7, 0.7, 0)),
                                   ("busto_0", 30, 0.78, 0.55, (1, 0, 0)), ("busto_90", 90, 0.78, 0.55, (1, 0, 0))):
        scn.frame_set(f); v = Vector(dr).normalized()
        cam.data.ortho_scale = scale; cam.location = Vector((0, 0, at)) + v * 5
        cam.rotation_euler = (-v).to_track_quat("-Z", "Y").to_euler()
        scn.render.filepath = os.path.join(PREVIEW, name + ".png"); bpy.ops.render.render(write_still=True)
    for o in (sun, cam): bpy.data.objects.remove(o, do_unlink=True)

scn.frame_set(0)
bpy.ops.export_scene.gltf(filepath=DST, export_format="GLB", export_animations=True,
                          export_animation_mode="ACTIONS", export_force_sampling=True)
print("EXPORTED", os.path.getsize(DST))
