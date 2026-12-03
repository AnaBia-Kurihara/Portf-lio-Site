import bpy, bmesh, math, os
from mathutils import Quaternion, Vector, Matrix
FWD,LEFT,UP=Vector((1,0,0)),Vector((0,1,0)),Vector((0,0,1))
def R(a,d): return Quaternion(a,math.radians(d))
def load(src):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=src)
    arm=next(o for o in bpy.data.objects if o.type=="ARMATURE")
    body=next(o for o in bpy.data.objects if o.type=="MESH" and o.parent==arm)
    for o in list(bpy.data.objects):
        if o.type=="MESH" and o is not body: bpy.data.objects.remove(o,do_unlink=True)
    for a in list(bpy.data.actions): bpy.data.actions.remove(a)
    return arm,body
def cut_base(body,z=0.0395):
    bm=bmesh.new(); bm.from_mesh(body.data)
    g=bm.verts[:]+bm.edges[:]+bm.faces[:]
    bmesh.ops.bisect_plane(bm,geom=g,plane_co=(0,0,z),plane_no=(0,0,1),clear_inner=True)
    bm.to_mesh(body.data); bm.free(); body.data.update()
class FK:
    def __init__(s,arm):
        s.arm=arm; s.rest={b.name:b.matrix_local.to_quaternion() for b in arm.data.bones}
        s.order=[]
        def v(b):
            s.order.append(b); [v(c) for c in b.children]
        for b in arm.data.bones:
            if not b.parent: v(b)
        for p in arm.pose.bones: p.rotation_mode="QUATERNION"
    def solve(s,d):
        """d: osso -> Quaternion (giro no mundo) ou Vector (direcao alvo do osso)"""
        w,out={}, {}
        for b in s.order:
            base=s.rest[b.name] if not b.parent else w[b.parent.name]@(s.rest[b.parent.name].inverted()@s.rest[b.name])
            x=d.get(b.name); W=base
            if isinstance(x,tuple): W=x[1]@((base@Vector((0,1,0))).rotation_difference(x[0].normalized())@base)
            elif isinstance(x,Vector): W=(base@Vector((0,1,0))).rotation_difference(x.normalized())@base
            elif x is not None: W=x@base
            w[b.name]=W; q=base.inverted()@W
            if q.w<0:q.negate()
            out[b.name]=q
        return out
    def apply(s,d,hip=Vector((0,0,0))):
        for n,q in s.solve(d).items(): s.arm.pose.bones[n].rotation_quaternion=q
        pb=s.arm.pose.bones["Hip"]; pb.location=s.rest["Hip"].inverted()@hip
def stage(W,H):
    s=bpy.context.scene; s.render.engine="BLENDER_EEVEE_NEXT"; s.view_settings.view_transform="Standard"
    s.render.resolution_x,s.render.resolution_y=W,H
    w=bpy.data.worlds.new("w"); w.use_nodes=True; w.node_tree.nodes["Background"].inputs[0].default_value=(.75,.65,.62,1); s.world=w
    o=bpy.data.objects.new("sun",bpy.data.lights.new("sun","SUN")); o.data.energy=2.5
    o.rotation_euler=Vector((-1,-.4,-.7)).to_track_quat("-Z","Y").to_euler(); s.collection.objects.link(o)
    c=bpy.data.objects.new("cam",bpy.data.cameras.new("cam")); s.collection.objects.link(c); s.camera=c; c.data.type="ORTHO"; return c
def shot(c,path,d,at=.5,scale=1.1):
    v=Vector(d).normalized(); c.data.ortho_scale=scale; c.location=Vector((.05,0,at))+v*5
    c.rotation_euler=(-v).to_track_quat("-Z","Y").to_euler()
    bpy.context.scene.render.filepath=path; bpy.ops.render.render(write_still=True)
