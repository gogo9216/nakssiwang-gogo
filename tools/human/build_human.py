#!/usr/bin/env python3
"""
Builds the angler's body for the game from the MakeHuman base mesh (CC0).

  python3 tools/human/build_human.py <makehuman/data dir> web/src/human_data.js

* morphs the neutral base mesh into a young adult man (MakeHuman macro targets, CC0)
* keeps the body skin, eyelashes; maps MakeHuman's 163 bones onto the game's small animation rig
  (pelvis, torso, head, lids, shoulder/upper/fore/hand/fingers, thigh/shin/ankle) and merges the
  skin weights onto it
* binds the arms and legs so that a zero rotation means the limb hangs straight down, which is what
  the game's walk / grip / lie animation code expects
* adds a fishing vest and boot uppers as offset layers of the body that are skinned the same way
* paints the texture atlas: every pattern (flannel check, twill, leather, laces, lips, brows, hair,
  stubble) is computed from the 3D position on the body, so it runs on across the UV seams
"""
import sys, json, base64, io, math
import numpy as np
from PIL import Image

MH = sys.argv[1]
OUT = sys.argv[2]
EYE_H = 1.65          # eye height above the soles (metres), as the game's camera expects
TEX = 2048

# ---------------------------------------------------------------- load
V, VT, F = [], [], {}
g = None
for line in open(f'{MH}/3dobjs/base.obj'):
    if line.startswith('v '): V.append([float(x) for x in line.split()[1:4]])
    elif line.startswith('vt '): VT.append([float(x) for x in line.split()[1:3]])
    elif line.startswith('g '): g = line.split()[1]
    elif line.startswith('f '):
        F.setdefault(g, []).append([tuple(int(t) - 1 for t in p.split('/')) for p in line.split()[1:]])
V = np.array(V, dtype=np.float64)
VT = np.array(VT, dtype=np.float64)

def target(path, w):
    for line in open(path):
        if not line.strip() or line[0] == '#': continue
        i, x, y, z = line.split()
        V[int(i)] += w * np.array([float(x), float(y), float(z)])

T = f'{MH}/targets/macrodetails'
target(f'{T}/universal-male-young-averagemuscle-averageweight.target', 0.7)
target(f'{T}/universal-male-young-maxmuscle-averageweight.target', 0.3)
target(f'{T}/asian-male-young.target', 0.55)
target(f'{T}/caucasian-male-young.target', 0.45)

sk = json.load(open(f'{MH}/rigs/default.mhskel'))
W = json.load(open(f'{MH}/rigs/default_weights.mhw'))['weights']
bones = sk['bones']
def joint(n): return V[sk['joints'][n]].mean(0)

# ---------------------------------------------------------------- to game space
# MakeHuman faces +z in decimetres; the game's body faces -z in metres, eyes at (0, EYE_H, -0.07)
body_idx = sorted({p[0] for f in F['body'] for p in f})
minY = V[body_idx, 1].min()
eyeMH = (joint(bones['eye.L']['head']) + joint(bones['eye.R']['head'])) / 2
S = EYE_H / (eyeMH[1] - minY)
def tg(p):
    p = np.asarray(p, dtype=np.float64)
    q = np.empty_like(p)
    q[..., 0] = -p[..., 0] * S
    q[..., 1] = (p[..., 1] - minY) * S
    q[..., 2] = -(p[..., 2] - eyeMH[2]) * S - 0.07
    return q
P = tg(V)
def J(b, end='head'): return tg(joint(bones[b][end]))

# ---------------------------------------------------------------- rig
# game nodes: name -> (parent, pivot)
NODES = {}
def node(n, parent, pivot): NODES[n] = dict(parent=parent, pivot=np.asarray(pivot, dtype=np.float64))
hipL, hipR = J('upperleg01.L'), J('upperleg01.R')
node('root', None, [0, 0, 0])
node('pelvis', 'root', (hipL + hipR) / 2)
node('torso', 'pelvis', J('spine04'))
node('head', 'torso', J('neck02'))
eyeL, eyeR = J('eye.L'), J('eye.R')
for side, X in (('L', -1), ('R', 1)):
    # (game side: s = -1 is the character's left, which MakeHuman calls .L)
    node(f'lidU.{side}', 'head', J(f'eye.{side}'))
    node(f'lidD.{side}', 'head', J(f'eye.{side}'))
    node(f'shoulder.{side}', 'torso', J(f'clavicle.{side}'))
    node(f'upper.{side}', f'shoulder.{side}', J(f'upperarm01.{side}'))
    node(f'fore.{side}', f'upper.{side}', J(f'lowerarm01.{side}'))
    node(f'hand.{side}', f'fore.{side}', J(f'wrist.{side}'))
    for f in range(1, 6):
        par = f'hand.{side}'
        for k in range(1, 4):
            node(f'f{f}{k}.{side}', par, J(f'finger{f}-{k}.{side}'))
            par = f'f{f}{k}.{side}'
    node(f'thigh.{side}', 'pelvis', J(f'upperleg01.{side}'))
    node(f'shin.{side}', f'thigh.{side}', J(f'lowerleg01.{side}'))
    node(f'ankle.{side}', f'shin.{side}', J(f'foot.{side}'))

MAP = {'root': 'pelvis', 'spine05': 'pelvis', 'pelvis.L': 'pelvis', 'pelvis.R': 'pelvis',
       'spine04': 'torso', 'spine03': 'torso', 'spine02': 'torso', 'spine01': 'torso', 'neck01': 'torso',
       'breast.L': 'torso', 'breast.R': 'torso', 'neck02': 'head', 'neck03': 'head', 'head': 'head'}
for side in 'LR':
    MAP.update({f'clavicle.{side}': f'shoulder.{side}', f'shoulder01.{side}': f'shoulder.{side}',
                f'upperarm01.{side}': f'upper.{side}', f'upperarm02.{side}': f'upper.{side}',
                f'lowerarm01.{side}': f'fore.{side}', f'lowerarm02.{side}': f'fore.{side}',
                f'wrist.{side}': f'hand.{side}', f'upperleg01.{side}': f'thigh.{side}', f'upperleg02.{side}': f'thigh.{side}',
                f'lowerleg01.{side}': f'shin.{side}', f'lowerleg02.{side}': f'shin.{side}', f'foot.{side}': f'ankle.{side}',
                f'orbicularis03.{side}': f'lidU.{side}', f'orbicularis04.{side}': f'lidD.{side}'})
    for m in range(1, 5): MAP[f'metacarpal{m}.{side}'] = f'hand.{side}'
    for f in range(1, 6):
        for k in range(1, 4): MAP[f'finger{f}-{k}.{side}'] = f'f{f}{k}.{side}'
def mapped(b):
    while b not in MAP: b = bones[b]['parent']
    return MAP[b]

NAMES = list(NODES.keys())
NID = {n: i for i, n in enumerate(NAMES)}

# merged weights per vertex
nV = len(V)
WN = np.zeros((nV, len(NAMES)))
for b, lst in W.items():
    n = NID[mapped(b)]
    for i, w in lst: WN[i, n] += w

# bind orientations: limbs aligned so -y runs along the bone (toward the next joint)
DOWN = np.array([0, -1.0, 0])
def quat_from_units(a, b):
    a = a / np.linalg.norm(a); b = b / np.linalg.norm(b)
    d = float(np.dot(a, b))
    if d < -0.999999:
        ax = np.cross([1, 0, 0], a)
        if np.linalg.norm(ax) < 1e-6: ax = np.cross([0, 1, 0], a)
        ax /= np.linalg.norm(ax)
        return np.array([ax[0], ax[1], ax[2], 0.0])
    c = np.cross(a, b)
    q = np.array([c[0], c[1], c[2], 1 + d])
    return q / np.linalg.norm(q)
def qmul(a, b):
    ax, ay, az, aw = a; bx, by, bz, bw = b
    return np.array([aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx,
                     aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz])
def qinv(q): return np.array([-q[0], -q[1], -q[2], q[3]])
def qrot(q, v):
    u = q[:3]; s = q[3]
    return 2 * np.dot(u, v) * u + (s * s - np.dot(u, u)) * v + 2 * s * np.cross(u, v)

BINDQ = {n: np.array([0, 0, 0, 1.0]) for n in NAMES}
TOWARD = {}
for side in 'LR':
    TOWARD[f'upper.{side}'] = NODES[f'fore.{side}']['pivot']
    TOWARD[f'fore.{side}'] = NODES[f'hand.{side}']['pivot']
    TOWARD[f'hand.{side}'] = NODES[f'f31.{side}']['pivot']
    TOWARD[f'thigh.{side}'] = NODES[f'shin.{side}']['pivot']
    TOWARD[f'shin.{side}'] = NODES[f'ankle.{side}']['pivot']
    for f in range(1, 6):
        for k in range(1, 4):
            TOWARD[f'f{f}{k}.{side}'] = J(f'finger{f}-{k}.{side}', 'tail')
for n, t in TOWARD.items():
    BINDQ[n] = quat_from_units(DOWN, t - NODES[n]['pivot'])

# palm normal (world, bind pose) and the finger curl axes in each finger bone's own frame
CURL = {}
for side in 'LR':
    D = NODES[f'f31.{side}']['pivot'] - NODES[f'hand.{side}']['pivot']; D /= np.linalg.norm(D)
    L = NODES[f'f21.{side}']['pivot'] - NODES[f'f51.{side}']['pivot']; L /= np.linalg.norm(L)
    n = np.cross(L, D); n /= np.linalg.norm(n)
    if n[1] > 0: n = -n   # in MakeHuman's A pose the palms face down
    for f in range(1, 6):
        for k in range(1, 4):
            b = f'f{f}{k}.{side}'
            d = TOWARD[b] - NODES[b]['pivot']; d /= np.linalg.norm(d)
            nn = n
            if f == 1:  # the thumb folds across the palm toward the little finger
                nn = -L - np.dot(-L, d) * d; nn /= np.linalg.norm(nn)
            ax = np.cross(d, nn); ax /= np.linalg.norm(ax)
            CURL[b] = qrot(qinv(BINDQ[b]), ax).tolist()

# rest (animation default) rotations: identity except the fingers, which keep their natural spread
REST = {}
for n in NAMES:
    if n.startswith('f') and n[1].isdigit():
        p = NODES[n]['parent']
        REST[n] = qmul(qinv(BINDQ[p]), BINDQ[n]).tolist()

# ---------------------------------------------------------------- meshes
def build(groups, offset=0.0, keep=None):
    """vertex buffer from faces of the groups: positions, uvs, skin (4 nodes), triangles"""
    faces = [f for gname in groups for f in F[gname]]
    if keep is not None: faces = [f for f in faces if keep(f)]
    key = {}
    pos, uv, vid, tris = [], [], [], []
    for f in faces:
        ids = []
        for (vi, ti) in f:
            k = (vi, ti)
            if k not in key:
                key[k] = len(pos)
                pos.append(P[vi]); uv.append(VT[ti]); vid.append(vi)
            ids.append(key[k])
        for a, b, c in ((0, 1, 2), (0, 2, 3)) if len(ids) == 4 else ((0, 1, 2),):
            tris.append((ids[a], ids[b], ids[c]))
    pos = np.array(pos); uv = np.array(uv); vid = np.array(vid); tris = np.array(tris)
    # winding: MakeHuman's faces wind for +z facing; mirrored by the x and z flips (a rotation) -> keep
    if offset:
        # push out along smooth normals (averaged over shared positions so seams stay closed)
        nrm = np.zeros((nV, 3))
        a, b, c = P[vid[tris[:, 0]]], P[vid[tris[:, 1]]], P[vid[tris[:, 2]]]
        fn = np.cross(b - a, c - a)
        for j in range(3): np.add.at(nrm, vid[tris[:, j]], fn)
        nrm /= np.linalg.norm(nrm, axis=1, keepdims=True) + 1e-12
        pos = pos + nrm[vid] * offset
    w = WN[vid]
    top = np.argsort(-w, axis=1)[:, :4]
    tw = np.take_along_axis(w, top, axis=1)
    tw /= tw.sum(1, keepdims=True) + 1e-12
    return dict(pos=pos, uv=uv, vid=vid, tris=tris, si=top, sw=tw)

def dominant(vi): return NAMES[int(np.argmax(WN[vi]))]

body = build(['body'])
lashes = build(['helper-l-eyelashes-1', 'helper-l-eyelashes-2', 'helper-r-eyelashes-1', 'helper-r-eyelashes-2'])

# landmarks
hipY = NODES['pelvis']['pivot'][1]
ankleY = NODES['ankle.L']['pivot'][1]
waistY = hipY + 0.11
neckP = NODES['head']['pivot']
mouth = tg((joint(bones['oris03.L']['tail']) + joint(bones['oris03.R']['tail'])) / 2)
mouthHW = abs(tg(joint(bones['oris03.L']['tail']))[0])
lipTop = tg(joint(bones['oris04.L']['head']))[1]
lipBot = tg(joint(bones['oris01']['head']))[1] - 0.004
eyeY = (eyeL[1] + eyeR[1]) / 2
head_v = [i for i in body_idx if dominant(i) == 'head']
headTop = P[head_v, 1].max()
headC = np.array([0, (headTop + eyeY) / 2 - 0.01, P[head_v, 2].mean()])

def vest_face(f):
    vs = [p[0] for p in f]
    for vi in vs:
        x, y, z = P[vi]
        d = dominant(vi)
        if d not in ('torso', 'pelvis', 'shoulder.L', 'shoulder.R'): return False
        if y < waistY - 0.03 or y > neckP[1] + 0.02: return False
        if d.startswith('shoulder') and abs(x) > abs(NODES['upper.L']['pivot'][0]) - 0.07: return False
        # the open front
        if abs(x) < 0.05 and z < NODES['torso']['pivot'][2] - 0.02: return False
        # around the neck
        if y > neckP[1] - 0.06 and abs(x) < 0.085: return False
    return True
vest = build(['body'], offset=0.013, keep=vest_face)
def boot_face(f):
    return all(P[p[0]][1] < ankleY + 0.075 for p in f)
boots = build(['body'], offset=0.007, keep=boot_face)

# ---------------------------------------------------------------- painting
rng = np.random.default_rng(3)
PERM = rng.permutation(4096)
def hash3(ix, iy, iz):
    h = (ix * 73856093) ^ (iy * 19349663) ^ (iz * 83492791)
    return PERM[np.asarray(h) & 4095] / 4095.0
def vnoise(p):
    """value noise in 3D (p: N x 3), smooth, -> [0, 1]"""
    i = np.floor(p).astype(np.int64); f = p - i
    u = f * f * (3 - 2 * f)
    out = 0
    for dx in (0, 1):
        for dy in (0, 1):
            for dz in (0, 1):
                w = (u[:, 0] if dx else 1 - u[:, 0]) * (u[:, 1] if dy else 1 - u[:, 1]) * (u[:, 2] if dz else 1 - u[:, 2])
                out = out + w * hash3(i[:, 0] + dx, i[:, 1] + dy, i[:, 2] + dz)
    return out
def fbm(p, oct=4):
    s, a, t = 0, 0.5, 0
    for _ in range(oct):
        s = s + a * vnoise(p); t += a; p = p * 2.03 + 7.1; a *= 0.5
    return s / t

def rasterize(mesh, attrs, size=TEX):
    """-> (mask, dict of per-pixel interpolated attributes) over the uv atlas"""
    uv, tris = mesh['uv'], mesh['tris']
    px = np.stack([uv[:, 0] * size, (1 - uv[:, 1]) * size], 1)
    out = {k: (np.zeros((size, size), np.int16) if k == 'id' else np.zeros((size, size, v.shape[1]))) for k, v in attrs.items()}
    mask = np.zeros((size, size), bool)
    for t in tris:
        a, b, c = px[t[0]], px[t[1]], px[t[2]]
        x0, x1 = int(max(0, math.floor(min(a[0], b[0], c[0])) - 1)), int(min(size - 1, math.ceil(max(a[0], b[0], c[0])) + 1))
        y0, y1 = int(max(0, math.floor(min(a[1], b[1], c[1])) - 1)), int(min(size - 1, math.ceil(max(a[1], b[1], c[1])) + 1))
        if x1 < x0 or y1 < y0: continue
        xs, ys = np.meshgrid(np.arange(x0, x1 + 1) + 0.5, np.arange(y0, y1 + 1) + 0.5)
        den = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1])
        if abs(den) < 1e-12: continue
        l1 = ((b[1] - c[1]) * (xs - c[0]) + (c[0] - b[0]) * (ys - c[1])) / den
        l2 = ((c[1] - a[1]) * (xs - c[0]) + (a[0] - c[0]) * (ys - c[1])) / den
        l3 = 1 - l1 - l2
        e = -0.02
        inside = (l1 >= e) & (l2 >= e) & (l3 >= e)
        if not inside.any(): continue
        yy, xx = np.nonzero(inside)
        yy += y0; xx += x0
        L1, L2, L3 = l1[inside], l2[inside], l3[inside]
        for k, v in attrs.items():
            if k == 'id':
                best = np.argmax(np.stack([L1, L2, L3], 1), 1)
                out[k][yy, xx] = v[np.asarray(t)[best]]
            else:
                out[k][yy, xx] = L1[:, None] * v[t[0]] + L2[:, None] * v[t[1]] + L3[:, None] * v[t[2]]
        mask[yy, xx] = True
    return mask, out

def smooth_normals(mesh):
    vid, tris = mesh['vid'], mesh['tris']
    nrm = np.zeros((nV, 3))
    a, b, c = P[vid[tris[:, 0]]], P[vid[tris[:, 1]]], P[vid[tris[:, 2]]]
    fn = np.cross(b - a, c - a)
    for j in range(3): np.add.at(nrm, vid[tris[:, j]], fn)
    nrm /= np.linalg.norm(nrm, axis=1, keepdims=True) + 1e-12
    return nrm[vid]

def node_ids(mesh): return np.argmax(WN[mesh['vid']], axis=1)

print('rasterizing body…', flush=True)
mask, A = rasterize(body, {'p': P[body['vid']], 'n': smooth_normals(body), 'id': node_ids(body)})
idx = np.nonzero(mask)
p = A['p'][idx]; n = A['n'][idx]
n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-9
nodeid = A['id'][idx]
nodename = np.array(NAMES)[nodeid]
N = len(p)
print('pixels', N, flush=True)

def srgb(c): return np.array(c, dtype=np.float64) / 255.0
def mix(a, b, t): return a + (b - a) * np.clip(t, 0, 1)[:, None] if np.ndim(t) else a + (b - a) * t
def tri_planar(fn, p, n, k=4):
    w = np.abs(n) ** k; w /= w.sum(1, keepdims=True)
    return fn(p[:, [1, 2]]) * w[:, 0:1] + fn(p[:, [0, 2]]) * w[:, 1:2] + fn(p[:, [0, 1]]) * w[:, 2:3]

def plaid(ab):
    # red flannel: two-way dark bands, a thin yellow line and a light line, over a twill
    def bands(t):
        f = (t / 0.085) % 1.0
        d = ((f > 0.05) & (f < 0.32)).astype(float) * 0.55 + ((f > 0.12) & (f < 0.24)).astype(float) * 0.3 + ((f > 0.6) & (f < 0.66)).astype(float) * 0.4
        y = ((f > 0.8) & (f < 0.815)).astype(float)
        l = ((f > 0.47) & (f < 0.48)).astype(float)
        return d, y, l
    d1, y1, l1 = bands(ab[:, 0]); d2, y2, l2 = bands(ab[:, 1])
    dark = np.clip((d1 + d2) * 0.6, 0, 0.9)
    base = srgb([150, 38, 30])
    c = base[None, :] * (1 - dark[:, None]) + srgb([22, 20, 32])[None, :] * dark[:, None]
    yel = np.maximum(y1, y2)
    c = mix(c, srgb([225, 185, 80]), yel * 0.75)
    c = mix(c, srgb([235, 215, 200]), np.maximum(l1, l2) * 0.25)
    tw = ((ab[:, 0] + ab[:, 1]) / 0.0016 % 2 < 1).astype(float)
    return c * (0.93 + 0.07 * tw[:, None])

def twill(ab):
    t = ((ab[:, 0] * 0.6 + ab[:, 1]) / 0.0018 % 2 < 1).astype(float)
    return (0.94 + 0.06 * t)[:, None] * np.ones((1, 3))

color = np.zeros((N, 3)); rough = np.full(N, 0.85); bump = np.full(N, 0.5)
isn = lambda *names: np.isin(nodename, names)
S_ = lambda side: side  # noqa
y = p[:, 1]
lr = np.where(p[:, 0] < 0, 'L', 'R')

# ---- skin
sk_base = srgb([214, 158, 126])
mott = fbm(p * 40.0)[:, None]
skin = sk_base[None, :] * (0.9 + 0.2 * mott)
red = np.zeros(N)
skinMask = np.ones(N, bool)
# ---- regions
torsoish = isn('torso', 'pelvis', 'shoulder.L', 'shoulder.R')
upperArm = isn('upper.L', 'upper.R')
foreArm = isn('fore.L', 'fore.R')
legs = isn('thigh.L', 'thigh.R', 'shin.L', 'shin.R')
feet = isn('ankle.L', 'ankle.R')
headN = isn('head', 'lidU.L', 'lidU.R', 'lidD.L', 'lidD.R')
# distance down the forearm from the elbow
def along(start, end, pts):
    d = end - start; L = np.linalg.norm(d); d = d / L
    return (pts - start) @ d, L
elbow_d = np.zeros(N)
for s in 'LR':
    m = foreArm & (lr == s)
    t, _ = along(NODES[f'fore.{s}']['pivot'], NODES[f'hand.{s}']['pivot'], p[m])
    elbow_d[m] = t
shirt = (torsoish & (y > waistY + 0.015)) | upperArm | (foreArm & (elbow_d < 0.03))
cuff = foreArm & (elbow_d >= 0.03) & (elbow_d < 0.085) | (upperArm & False)
collar = torsoish & (y > neckP[1] - 0.035) & (y < neckP[1] + 0.03)
belt = torsoish & (y <= waistY + 0.015) & (y > waistY - 0.025)
pants = (torsoish & (y <= waistY - 0.025)) | legs
bootR = feet | (legs & (y < ankleY + 0.075))
pants &= ~bootR

# flannel
fl = tri_planar(plaid, p, n)
color[:] = skin
color[shirt] = fl[shirt]; rough[shirt] = 0.95; bump[shirt] = 0.5
# rolled sleeve: the cuff shows the lighter inside of the flannel, with a fold line
cf = fl * 0.75 + srgb([200, 160, 150])[None, :] * 0.25
fold = np.abs(((elbow_d - 0.03) / 0.055) % 0.5 - 0.25) < 0.03
color[cuff] = cf[cuff] * np.where(fold[cuff], 0.7, 1.0)[:, None]; rough[cuff] = 0.95
skinMask &= ~(shirt | cuff)
# collar: a darker fold of the shirt round the neck
color[collar] = fl[collar] * 0.82
skinMask &= ~collar
# trousers: stone twill, side seams, cargo pockets on the outer thighs, knee wear
pc = srgb([112, 106, 84])[None, :] * (0.9 + 0.18 * fbm(p * 18.0)[:, None]) * tri_planar(twill, p, n)
seam = np.abs(n[:, 0]) > 0.97
pc[seam] *= 0.78
pocket = np.zeros(N, bool)
for s, sx in (('L', -1), ('R', 1)):
    knee = NODES[f'shin.{s}']['pivot']
    m = legs & (lr == s) & (n[:, 0] * sx > 0.55) & (y > knee[1] + 0.12) & (y < hipY - 0.12) & (np.abs(p[:, 2] - NODES[f'thigh.{s}']['pivot'][2]) < 0.075)
    pocket |= m
    edge = m & ((y < knee[1] + 0.135) | (y > hipY - 0.135) | (np.abs(p[:, 2] - NODES[f'thigh.{s}']['pivot'][2]) > 0.06))
    pc[edge] *= 0.75
    flap = m & (y > hipY - 0.17)
    pc[flap] *= 0.88
    kneeW = legs & (lr == s) & (np.abs(y - knee[1]) < 0.05) & (n[:, 2] < -0.3)
    pc[kneeW] = pc[kneeW] * 1.08
color[pants] = pc[pants]; rough[pants] = 0.92
skinMask &= ~pants
# belt and buckle
bc = srgb([62, 40, 26])[None, :] * (0.85 + 0.3 * fbm(p * 60)[:, None])
buckle = belt & (np.abs(p[:, 0]) < 0.028) & (n[:, 2] < -0.6)
bc[buckle] = srgb([190, 185, 170])
color[belt] = bc[belt]; rough[belt] = np.where(buckle[belt], 0.25, 0.5)
skinMask &= ~belt
# boots: oiled leather, laces up the front, a stitched welt and a dark sole
lc = srgb([96, 60, 34])[None, :] * (0.75 + 0.45 * fbm(p * 50)[:, None])
for s in 'LR':
    a = NODES[f'ankle.{s}']['pivot']
    m = bootR & (lr == s)
    front = m & (p[:, 2] < a[2] - 0.0) & (np.abs(p[:, 0] - a[0]) < 0.022) & (n[:, 1] > -0.2) & (y > 0.035)
    zz = (p[:, 2] - a[2]) / 0.016 + (y - a[1]) / 0.016
    lace = front & ((zz % 1.0) < 0.35)
    lc[front] = srgb([70, 44, 26])
    lc[lace] = srgb([205, 185, 140])
sole = bootR & (y < 0.022)
lc[sole] = srgb([32, 28, 26])
welt = bootR & (y >= 0.022) & (y < 0.03)
lc[welt] = srgb([150, 120, 80])
color[bootR] = lc[bootR]; rough[bootR] = 0.55
skinMask &= ~bootR

# ---- face and head
hp = p - np.array([0, eyeY, 0])
X = hp[:, 0]; Y = hp[:, 1]
front = (n[:, 2] < -0.2)
face = headN & front
def g2(x0, y0, sx, sy): return np.exp(-((X - x0) / sx) ** 2 - ((Y - y0) / sy) ** 2)
eyeX = abs(eyeL[0])
# brows: an arch over each eye
browY = 0.021 + 0.004 * np.cos((np.abs(X) - eyeX) * 45)
bx = np.clip((np.abs(X) - eyeX + 0.016) / 0.036, 0, 1)            # 0 at the inner end .. 1 at the tail
bh = 0.0042 - 0.0022 * bx                                          # thicker near the nose, tapering out
bd = np.abs(Y - browY + 0.001 * bx) / bh
bf = np.clip(1.25 - bd, 0, 1) * np.clip((np.abs(X) - 0.008) / 0.006, 0, 1) * np.clip((1.0 - bx) / 0.12, 0, 1)
brow = face & (bf > 0) & (bx > 0) | (face & (bf > 0) & (np.abs(X) > 0.008) & (np.abs(X) < eyeX))
bnoise = fbm(p * np.array([900, 300, 900]))
color[brow] = mix(color[brow], srgb([42, 30, 22]), (bf * (0.55 + 0.35 * bnoise))[brow])
# lips
mY = mouth[1] - eyeY
lip = face & (np.abs(X) < mouthHW * (1 - ((Y - mY) / 0.02) ** 2) ** 0.5 + 0.002) & (Y < lipTop - eyeY + 0.003) & (Y > lipBot - eyeY - 0.001)
color[lip] = mix(color[lip], srgb([176, 96, 90]), 0.65)
mline = face & (np.abs(Y - mY) < 0.0012) & (np.abs(X) < mouthHW)
# (the mouth crease is in the geometry already)
# stubble on the jaw, chin and upper lip
# (soft edges: fades out up the cheeks and down the throat, so it never reads as a stripe)
stubTop = mY + 0.016 + 0.02 * np.clip((np.abs(X) - mouthHW) / 0.03, 0, 1)
stubF = np.clip((stubTop - Y) / 0.012, 0, 1) * np.clip((y - (neckP[1] - 0.02)) / 0.03, 0, 1) * np.clip((headC[2] + 0.03 - p[:, 2]) / 0.03, 0, 1)
stubR = headN & ~lip & (stubF > 0)
stub_t = 0.15 * stubF * (0.7 + 0.6 * fbm(p * 900.0))
color[stubR] = mix(color[stubR], srgb([78, 62, 52]), stub_t[stubR])
# cheeks and nose a little ruddy (sun)
ruddy = face & ((g2(eyeX + 0.01, -0.03, 0.02, 0.018) + g2(-eyeX - 0.01, -0.03, 0.02, 0.018) + g2(0, -0.03, 0.01, 0.02)) > 0.3)
color[ruddy] = color[ruddy] * np.array([1.04, 0.95, 0.93])
# eye sockets slightly darker, lids
sock = face & ((g2(eyeX, 0.0, 0.018, 0.012) + g2(-eyeX, 0.0, 0.018, 0.012)) > 0.5)
color[sock] = color[sock] * 0.9
# hair: short and dark at the back and sides (the hat covers the top)
behind = p[:, 2] - headC[2]
hairline = np.where(behind > 0.02, mY - 0.005, np.where(behind > -0.035, 0.035 - (behind + 0.035) / 0.055 * 0.035, 0.05))
hair = headN & (Y > hairline) & ~face | (headN & (Y > 0.055))
hair &= ~((np.abs(X) > 0.065) & (np.abs(behind) < 0.03) & (Y < 0.02) & (Y > -0.04))   # keep the ears
hn = fbm(p * np.array([700, 60, 700]))
color[hair] = srgb([38, 28, 22])[None, :] * (0.7 + 0.6 * hn[hair])[:, None]
rough[hair] = 0.6
rough[skinMask] = 0.55
rough[lip] = 0.4

# bump: cloth weave on fabric, pores on skin, grain on leather
weave = tri_planar(lambda ab: ((ab[:, 0] / 0.0012 % 2 < 1) ^ (ab[:, 1] / 0.0012 % 2 < 1)).astype(float)[:, None] * np.ones((1, 3)), p, n)[:, 0]
cloth = shirt | cuff | collar | pants
bump[cloth] = 0.4 + 0.25 * weave[cloth]
pores = fbm(p * 900.0)
bump[skinMask] = 0.5 + 0.2 * (pores[skinMask] - 0.5)
bump[bootR] = 0.45 + 0.2 * fbm(p * 300)[bootR]

def to_img(vals, mask, idx, size=TEX, ch=3):
    img = np.zeros((size, size, ch))
    img[idx] = vals if vals.ndim == 2 else vals[:, None]
    # bleed the colours a few pixels past the uv islands so mip-maps and filtering do not show seams
    m = mask.copy()
    for _ in range(6):
        acc = np.zeros_like(img); cnt = np.zeros((size, size, 1))
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            sm = np.roll(m, (dy, dx), (0, 1)); si = np.roll(img, (dy, dx), (0, 1))
            acc += si * sm[..., None]; cnt += sm[..., None]
        fill = (~m) & (cnt[..., 0] > 0)
        img[fill] = acc[fill] / cnt[fill]
        m = m | fill
    return img

def jpeg(img, q=86, size=None, mode='RGB'):
    a = np.clip(img * 255, 0, 255).astype(np.uint8)
    im = Image.fromarray(a if mode == 'RGB' else a[..., 0], mode)
    if size: im = im.resize((size, size), Image.LANCZOS)
    b = io.BytesIO(); im.save(b, 'JPEG', quality=q, optimize=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(b.getvalue()).decode()

print('encoding body textures…', flush=True)
body_map = jpeg(to_img(color, mask, idx), 86)
rgh = np.stack([rough, rough, rough], 1)
body_rough = jpeg(to_img(rgh, mask, idx), 80, size=512)
body_bump = jpeg(to_img(np.stack([bump] * 3, 1), mask, idx), 80, size=1024)
# clothing regions, so the game can dye the outfit: R = shirt, G = trousers,
# B = the shirt's own shading without the check pattern (darker collar, lighter rolled cuffs with their fold)
shirtAll = shirt | cuff | collar
shade = np.full(N, 1.0)
shade[collar] = 0.82
shade[cuff] = np.where(fold[cuff], 0.7, 1.0) * 1.12
cm = np.stack([shirtAll.astype(float), pants.astype(float), np.where(shirtAll, shade / 1.2, 0)], 1)
def png(img, size):
    a = np.clip(img * 255, 0, 255).astype(np.uint8)
    im = Image.fromarray(a, 'RGB').resize((size, size), Image.BILINEAR)
    b = io.BytesIO(); im.save(b, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(b.getvalue()).decode()
body_cloth = png(to_img(cm, mask, idx), 1024)

# ---- the vest (painted over the vest layer's own uvs, which are the body's)
print('vest…', flush=True)
vm, VA = rasterize(vest, {'p': P[vest['vid']], 'n': smooth_normals(vest)}, size=1024)
vi = np.nonzero(vm); vp = VA['p'][vi]; vn = VA['n'][vi]; vn /= np.linalg.norm(vn, axis=1, keepdims=True) + 1e-9
vc = srgb([96, 102, 62])[None, :] * (0.85 + 0.3 * fbm(vp * 25.0)[:, None]) * tri_planar(twill, vp, vn)
tz = NODES['torso']['pivot'][2]
frontV = vn[:, 2] < -0.35
# chest and lower pockets (two each side), with flaps and darker stitched edges
for sx in (-1, 1):
    for (cy, hw, hh) in ((NODES['upper.L']['pivot'][1] - 0.12, 0.045, 0.045), (waistY + 0.09, 0.055, 0.055)):
        cx = sx * 0.085
        m = frontV & (np.abs(vp[:, 0] - cx) < hw) & (np.abs(vp[:, 1] - cy) < hh)
        vc[m] *= 0.9
        edge = m & ((np.abs(vp[:, 0] - cx) > hw - 0.004) | (np.abs(vp[:, 1] - cy) > hh - 0.004))
        vc[edge] *= 0.7
        flap = m & (vp[:, 1] > cy + hh * 0.45)
        vc[flap] *= 0.85
        snap = m & (np.abs(vp[:, 0] - cx) < 0.006) & (np.abs(vp[:, 1] - (cy + hh * 0.6)) < 0.004)
        vc[snap] = srgb([40, 40, 36])
# zip edges at the front opening
zipE = frontV & (np.abs(np.abs(vp[:, 0]) - 0.055) < 0.005)
vc[zipE] = srgb([46, 47, 40])
# mesh panel on the back
backV = vn[:, 2] > 0.4
meshP = backV & (np.abs(vp[:, 0]) < 0.1) & (vp[:, 1] > waistY + 0.1) & (vp[:, 1] < NODES['upper.L']['pivot'][1] - 0.04)
holes = ((vp[:, 0] / 0.006 % 1 < 0.4) & (vp[:, 1] / 0.006 % 1 < 0.4))
vc[meshP & holes] *= 0.55
# D-ring and a patch
patch = frontV & (np.abs(vp[:, 0] + 0.08) < 0.022) & (np.abs(vp[:, 1] - (NODES['upper.L']['pivot'][1] - 0.05)) < 0.01)
vc[patch] = srgb([200, 182, 138])
vest_map = jpeg(to_img(vc, vm, vi, size=1024), 86)

# ---------------------------------------------------------------- write
def b64(a, dt): return base64.b64encode(np.ascontiguousarray(a, dtype=dt).tobytes()).decode()
def mesh_out(m):
    return dict(pos=b64(m['pos'], np.float32), uv=b64(m['uv'], np.float32), si=b64(m['si'], np.uint8),
                sw=b64(m['sw'], np.float32), idx=b64(m['tris'].reshape(-1), np.uint16), n=int(len(m['pos'])))
nodes_out = []
for nm in NAMES:
    d = NODES[nm]
    nodes_out.append(dict(name=nm, parent=NAMES.index(d['parent']) if d['parent'] else -1, pivot=d['pivot'].round(5).tolist(),
                          bind=BINDQ[nm].round(6).tolist(), rest=REST.get(nm), curl=CURL.get(nm)))
marks = dict(hipY=hipY, waistY=waistY, ankleY=ankleY, eyeY=eyeY, eyeX=float(eyeX), headTop=float(headTop), headC=headC.tolist(),
             mouth=mouth.tolist(), neck=neckP.tolist(),
             eyeL=eyeL.tolist(), eyeR=eyeR.tolist(),
             wristL=NODES['hand.L']['pivot'].tolist(), wristR=NODES['hand.R']['pivot'].tolist())
# head width / depth at hat height, for fitting the hat
hv = P[head_v]
band = hv[np.abs(hv[:, 1] - (eyeY + 0.045)) < 0.01]
marks['hatRX'] = float(np.abs(band[:, 0]).max()); marks['hatZ0'] = float(band[:, 2].min()); marks['hatZ1'] = float(band[:, 2].max())
fa = P[[i for i in body_idx if dominant(i) in ('fore.L',)]]
wl = NODES['hand.L']['pivot']
ring = fa[np.linalg.norm(fa - wl, axis=1) < 0.05]
marks['wristRad'] = float(np.median(np.linalg.norm((ring - wl) - np.outer((ring - wl) @ np.array([0, -1, 0]), [0, -1, 0]), axis=1))) if len(ring) else 0.03

# trousers hang off the legs instead of clinging: push the trouser part of the body out a little
# (most round the knees and shins, blending into the belt above and the boot tops below)
bp = P[body['vid']]
dom = np.array(NAMES)[np.argmax(WN, axis=1)][body['vid']]
legv = np.isin(dom, ['thigh.L', 'thigh.R', 'shin.L', 'shin.R', 'pelvis', 'torso'])
yy = bp[:, 1]
amt = np.where(yy > hipY, 0.004 + 0.004 * np.clip((waistY - 0.025 - yy) / 0.08, 0, 1), 0.008 + 0.006 * np.clip((hipY - yy) / 0.35, 0, 1))
amt *= np.clip((waistY - 0.02 - yy) / 0.03, 0, 1) * (yy > ankleY + 0.06)
amt = np.where(legv, amt, 0)
nrm = np.zeros((nV, 3))
tr = body['tris']; vid = body['vid']
a_, b_, c_ = P[vid[tr[:, 0]]], P[vid[tr[:, 1]]], P[vid[tr[:, 2]]]
fn = np.cross(b_ - a_, c_ - a_)
for j in range(3): np.add.at(nrm, vid[tr[:, j]], fn)
nrm /= np.linalg.norm(nrm, axis=1, keepdims=True) + 1e-12
# the same amount for every copy of a vertex (uv seams stay closed)
va = np.zeros(nV); np.maximum.at(va, vid, amt)
body['pos'] = body['pos'] + nrm[vid] * va[vid][:, None]

js = '// generated by tools/human/build_human.py from the MakeHuman base mesh, rig and targets (CC0)\n'
js += 'export const HUMAN = ' + json.dumps(dict(nodes=nodes_out, marks=marks, body=mesh_out(body), vest=mesh_out(vest), boots=mesh_out(boots),
                                             lashes=mesh_out(lashes), tex=dict(body=body_map, rough=body_rough, bump=body_bump, vest=vest_map, cloth=body_cloth))) + ';\n'
open(OUT, 'w').write(js)
print('wrote', OUT, f'{len(js) / 1e6:.2f} MB', 'body verts', len(body['pos']), 'tris', len(body['tris']), 'vest', len(vest['tris']), 'boots', len(boots['tris']), 'nodes', len(NAMES))
print('marks', json.dumps(marks))
