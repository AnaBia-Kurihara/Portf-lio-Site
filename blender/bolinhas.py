"""Repinta a blusa na textura: rosé liso + bolinhas marrons redondas e regulares.
Cada ponto da textura é levado para a posição 3D dele; a bolinha é desenhada pela distância em 3D."""
import numpy as np, random
from mathutils import Vector
from mathutils.kdtree import KDTree

def repintar(body, dot_r=.0085, gap=.027, rosa=(.83, .57, .58), marrom=(.30, .14, .10)):
    import bpy
    me = body.data
    img = next(i for i in bpy.data.images if i.name.startswith("Color"))
    W, H = img.size; px = np.empty(W * H * 4, np.float32); img.pixels.foreach_get(px); px = px.reshape(H, W, 4)
    names = {g.index: g.name for g in body.vertex_groups}
    TORSO = ("Spine", "Waist", "Clavicle", "Upperarm", "Hip", "Pelvis", "NeckTwist01")
    def peso(v): return sum(g.weight for g in v.groups if names[g.group].replace("L_", "").replace("R_", "").startswith(TORSO))
    tw = [peso(v) for v in me.vertices]
    uv = me.uv_layers.active.data; me.calc_loop_triangles()
    ys, xs, ps, ns = [], [], [], []
    for t in me.loop_triangles:
        co = [me.vertices[i].co for i in t.vertices]; zc = sum(c.z for c in co) / 3
        if not .44 < zc < .66 or sum(tw[i] for i in t.vertices) / 3 < .55: continue
        u = np.array([[uv[l].uv.x * W - .5, uv[l].uv.y * H - .5] for l in t.loops]); c3 = np.array([list(c) for c in co])
        x0, y0 = np.floor(u.min(0)).astype(int) - 2; x1, y1 = np.ceil(u.max(0)).astype(int) + 2
        gx, gy = np.meshgrid(np.arange(max(0, x0), min(W, x1 + 1)), np.arange(max(0, y0), min(H, y1 + 1)))
        d = (u[1, 1] - u[2, 1]) * (u[0, 0] - u[2, 0]) + (u[2, 0] - u[1, 0]) * (u[0, 1] - u[2, 1])
        if abs(d) < 1e-9: continue
        a = ((u[1, 1] - u[2, 1]) * (gx - u[2, 0]) + (u[2, 0] - u[1, 0]) * (gy - u[2, 1])) / d
        b = ((u[2, 1] - u[0, 1]) * (gx - u[2, 0]) + (u[0, 0] - u[2, 0]) * (gy - u[2, 1])) / d
        cc = 1 - a - b; e = 2.0 / max(1, np.sqrt(abs(d)))      # sangria de ~2 px nas costuras
        m = (a >= -e) & (b >= -e) & (cc >= -e)
        if not m.any(): continue
        w = np.stack([a[m], b[m], cc[m]], 1)
        ys.append(gy[m]); xs.append(gx[m]); ps.append(w @ c3); ns.append(np.repeat([list(t.normal)], m.sum(), 0))
    ys, xs, ps = np.concatenate(ys), np.concatenate(xs), np.concatenate(ps)
    c = px[ys, xs, :3]; r, g, b = c.T
    pink = (r > .45) & (r - g > .13) & (b > g * .86)             # rosé: azul parecido com verde (pele tem bem menos azul)
    escuro = (r < .62) & (r - g > .02) & ~pink                   # bolinha antiga
    print("TEXELS", len(r), "rosa", int(pink.sum()), "escuros", int(escuro.sum()))
    # bolinhas antigas: escuras e cercadas de rosa
    idx = np.where(pink)[0]; sub = idx[:: max(1, len(idx) // 25000)]
    kd = KDTree(len(sub))
    for k, i in enumerate(sub): kd.insert(Vector(ps[i]), k)
    kd.balance()
    zmin = np.percentile(ps[pink][:, 2], 1.5)
    print("CINTURA", round(float(zmin), 3), "TOPO", round(float(np.percentile(ps[pink][:, 2], 99)), 3))
    shirt = pink.copy()
    for i in np.where(~pink & (ps[:, 2] > zmin + .004))[0]:
        near = kd.find_range(Vector(ps[i]), .012)
        if len(near) < 6: continue
        cen = np.mean([list(n[0]) for n in near], 0)
        # cercado de rosa (centro dos vizinhos perto do ponto) ou escuro/rosado dentro da blusa
        if np.linalg.norm(cen - ps[i]) < (.0050 if not escuro[i] else .0075): shirt[i] = True
    # cores: mantém a luz suave do rosé original, sem as manchas
    P = ps[shirt]
    # centros das bolinhas: distribuição regular em cima da blusa (disco de Poisson)
    rnd = random.Random(7); order = list(range(0, len(P), 7)); rnd.shuffle(order); cs = []
    for i in order:
        p = P[i]
        if all((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2 > gap * gap for q in cs): cs.append(p)
    cs = np.array(cs); print("BOLINHAS", len(cs))
    dmin = np.full(len(P), 9.0)
    for q in cs: dmin = np.minimum(dmin, np.linalg.norm(P - q, axis=1))
    k = np.clip((dot_r + .0007 - dmin) / .0014, 0, 1)[:, None]
    px[ys[shirt], xs[shirt], :3] = np.array(rosa) * (1 - k) + np.array(marrom) * k
    img.pixels.foreach_set(px.ravel()); img.update(); img.pack()
