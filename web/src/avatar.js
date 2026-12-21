// The angler's own body. In first person it is drawn only into the shadow map and the water's
// reflection; on the yacht the third-person camera shows it in full.
// The body is a real human figure: the MakeHuman base mesh (CC0), shaped into a young adult man by
// its morph targets and skinned to a simplified skeleton by tools/human/build_human.py, with painted
// skin, flannel shirt, cargo trousers and boots; a fishing vest and boots are fitted over it and a
// bucket hat sits on the head. This file builds the skeleton and poses it: a natural gait, idle life
// (breathing, glances, blinking), hands that grip the rod or the wheel, and lying in bed.
import * as THREE from 'three';
import { HUMAN } from './human_data.js';

const DOWN = new THREE.Vector3(0, -1, 0);
const _v = new THREE.Vector3(), _d = new THREE.Vector3(), _p = new THREE.Vector3(), _e = new THREE.Vector3(), _f = new THREE.Vector3();
const _q1 = new THREE.Quaternion(), _q3 = new THREE.Quaternion(), _up = new THREE.Vector3(0, 1, 0);
const _x = new THREE.Vector3(1, 0, 0), _qb = new THREE.Quaternion();
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

function rand(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
function canvasTex(w, h, draw, { repeat = [1, 1], color = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 4;
  return t;
}
/** fine fibre noise over a filled base: woven cloth */
function grain(g, w, h, rnd, n, alpha, light = '255,255,255', dark = '0,0,0', len = 3) {
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h;
    g.fillStyle = `rgba(${rnd() < 0.5 ? light : dark},${alpha * rnd()})`;
    g.fillRect(x, y, 1 + rnd() * len, 1);
  }
}
function blotches(g, w, h, rnd, n, cols, r0, r1, a) {
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h, r = r0 + rnd() * (r1 - r0);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const c = cols[(rnd() * cols.length) | 0];
    gr.addColorStop(0, `rgba(${c},${a})`); gr.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
}
function stitch(g, x0, y0, x1, y1, col = 'rgba(30,25,15,.55)') {
  g.save(); g.strokeStyle = col; g.lineWidth = 1.4; g.setLineDash([4, 3]);
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore();
}

const TEX = {};
function textures() {
  if (TEX.eye) return TEX;
  TEX.cloth = canvasTex(128, 128, (g, w, h) => {
    const r = rand(5);
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(${y % 4 ? 255 : 0},${y % 4 ? 255 : 0},${y % 4 ? 255 : 0},.25)`; g.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 2) { g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(x, 0, 1, h); }
    grain(g, w, h, r, 2000, 0.4);
  }, { repeat: [10, 10], color: false });
  // canvas bucket hat: stitched rings on the crown, a leather band with vents
  TEX.hat = canvasTex(512, 256, (g, w, h) => {
    const r = rand(66);
    g.fillStyle = '#b4a27a'; g.fillRect(0, 0, w, h);
    blotches(g, w, h, r, 40, ['150,135,100', '200,190,160', '140,125,95'], 10, 50, 0.3);
    grain(g, w, h, r, 16000, 0.18, '240,230,200', '40,30,10', 3);
    for (let v = 0.06; v < 0.4; v += 0.05) stitch(g, 0, v * h, w, v * h, 'rgba(70,55,30,.6)');
    g.fillStyle = '#5c4630'; g.fillRect(0, h * 0.47, w, h * 0.08); // band
    stitch(g, 0, h * 0.7, w, h * 0.7, 'rgba(70,55,30,.5)');
    for (let i = 0; i < 4; i++) { g.fillStyle = '#c8c8c0'; g.beginPath(); g.arc((i + 0.5) * w / 4, h * 0.62, 3, 0, 7); g.fill(); } // vents
  });
  // eye: white with veins, brown iris with radial fibres and a dark ring, pupil and a catch-light
  TEX.eye = canvasTex(128, 128, (g, w, h) => {
    const r = rand(88), c = w / 2;
    g.fillStyle = '#efe6df'; g.fillRect(0, 0, w, h);
    const sh = g.createRadialGradient(c, c, 20, c, c, 64); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(190,120,110,.5)');
    g.fillStyle = sh; g.fillRect(0, 0, w, h);
    const ir = 28;
    const gi = g.createRadialGradient(c, c, 4, c, c, ir); gi.addColorStop(0, '#6a4626'); gi.addColorStop(0.6, '#4a2f18'); gi.addColorStop(1, '#22150a');
    g.fillStyle = gi; g.beginPath(); g.arc(c, c, ir, 0, 7); g.fill();
    for (let i = 0; i < 90; i++) { const a = r() * 7; g.strokeStyle = `rgba(${r() < 0.5 ? '150,110,60' : '30,18,8'},.5)`; g.lineWidth = 0.8; g.beginPath(); g.moveTo(c + Math.cos(a) * 9, c + Math.sin(a) * 9); g.lineTo(c + Math.cos(a) * (ir - 2), c + Math.sin(a) * (ir - 2)); g.stroke(); }
    g.strokeStyle = 'rgba(10,6,2,.8)'; g.lineWidth = 2.5; g.beginPath(); g.arc(c, c, ir, 0, 7); g.stroke();
    g.fillStyle = '#060404'; g.beginPath(); g.arc(c, c, 10, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(c - 8, c - 9, 4, 0, 7); g.fill();
  });
  TEX.eye.wrapS = TEX.eye.wrapT = THREE.ClampToEdgeWrapping;
  // the painted body: colour, roughness and bump atlases baked by the builder
  const load = (url, color) => {
    const t = new THREE.TextureLoader().load(url);
    if (color) t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  };
  TEX.body = load(HUMAN.tex.body, true);
  TEX.rough = load(HUMAN.tex.rough, false);
  TEX.bump = load(HUMAN.tex.bump, false);
  TEX.vest = load(HUMAN.tex.vest, true);
  return TEX;
}

function b64(s, T) {
  const bin = atob(s), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return new T(u.buffer);
}
/** a skinned buffer geometry from the builder's packed mesh; normals are smoothed across uv seams */
function humanGeometry(m) {
  const g = new THREE.BufferGeometry();
  const pos = b64(m.pos, Float32Array);
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(b64(m.uv, Float32Array), 2));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(b64(m.si, Uint8Array), 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(b64(m.sw, Float32Array), 4));
  const idx = b64(m.idx, Uint16Array);
  g.setIndex(new THREE.BufferAttribute(idx, 1));
  // vertices split along uv seams share one normal (else the seams show as creases)
  const n = m.n, key = new Map(), grp = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    const k = `${Math.round(pos[i * 3] * 1e5)},${Math.round(pos[i * 3 + 1] * 1e5)},${Math.round(pos[i * 3 + 2] * 1e5)}`;
    let gi = key.get(k);
    if (gi === undefined) { gi = key.size; key.set(k, gi); }
    grp[i] = gi;
  }
  const acc = new Float32Array(key.size * 3);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let t = 0; t < idx.length; t += 3) {
    const i0 = idx[t], i1 = idx[t + 1], i2 = idx[t + 2];
    a.fromArray(pos, i0 * 3); b.fromArray(pos, i1 * 3); c.fromArray(pos, i2 * 3);
    c.sub(b); a.sub(b); c.cross(a); // area-weighted face normal
    for (const i of [i0, i1, i2]) { const gi = grp[i] * 3; acc[gi] += c.x; acc[gi + 1] += c.y; acc[gi + 2] += c.z; }
  }
  const nor = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const gi = grp[i] * 3;
    a.set(acc[gi], acc[gi + 1], acc[gi + 2]).normalize();
    nor[i * 3] = a.x; nor[i * 3 + 1] = a.y; nor[i * 3 + 2] = a.z;
  }
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.9, 0), 1.2);
  return g;
}

function eyeballGeometry(r) {
  const g = new THREE.SphereGeometry(r, 20, 16);
  const p = g.attributes.position, uv = g.attributes.uv;
  // iris painted on the front (-z): project straight on
  for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + (p.getX(i) / r) * 0.5 * (p.getZ(i) < 0 ? 1 : 3), 0.5 + (p.getY(i) / r) * 0.5 * (p.getZ(i) < 0 ? 1 : 3));
  return g;
}

/** a bucket hat fitted to the head: an elliptic crown (rx, rz at the band) with a soft sloping brim */
function hatGeometry(rx, rz, h) {
  // profile: [radius past the band in metres (negative = inside toward the top), height]
  const prof = [[-1, h], [-0.55, h], [-0.12, h - 0.006], [-0.02, h - 0.022], [0.004, 0.03], [0.006, 0.006], [0.03, -0.006], [0.055, -0.019], [0.068, -0.027],
    [0.069, -0.031], [0.054, -0.024], [0.028, -0.011], [0.004, 0.0]];
  const nA = 48, nP = prof.length;
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= nA; j++) {
    const a = (j / nA) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
    // outward direction of the ellipse at this angle
    const nx = ca / rx, nz = sa / rz, nl = Math.hypot(nx, nz);
    prof.forEach(([d, y], i) => {
      let x, z;
      if (d < 0) { const k = -d >= 1 ? 0 : 1 + d / 1; x = rx * ca * k; z = rz * sa * k; } // crown top, shrinking inward
      else { x = rx * ca + (nx / nl) * d; z = rz * sa + (nz / nl) * d; }
      pos.push(x, y, z);
      uv.push(j / nA, i / (nP - 1));
    });
  }
  for (let j = 0; j < nA; j++) for (let i = 0; i < nP - 1; i++) {
    const a = j * nP + i, b = (j + 1) * nP + i;
    idx.push(a, a + 1, b, b, a + 1, b + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** height of the hip joints above the seat surface when sitting (buttocks and thighs under them) */
const SEAT_CLEAR = 0.1;
/** ankle joint above the sole */
const ANKLE_H = 0.08;

export class Avatar {
  constructor(scene) {
    this.root = new THREE.Group();
    const T = textures();
    const S = (o) => new THREE.MeshStandardMaterial(o);
    const mat = {
      body: S({ map: T.body, roughnessMap: T.rough, bumpMap: T.bump, bumpScale: 1.2, roughness: 1 }),
      vest: S({ map: T.vest, bumpMap: T.cloth, bumpScale: 0.8, roughness: 0.92, side: THREE.DoubleSide }),
      hat: S({ map: T.hat, bumpMap: T.cloth, bumpScale: 0.8, roughness: 0.95, side: THREE.DoubleSide }),
      eye: S({ map: T.eye, roughness: 0.1 }),
      watch: S({ color: '#202224', roughness: 0.45 }),
      glass: S({ color: '#1a2a30', roughness: 0.05, metalness: 0.5 }),
    };
    this.hiddenMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
    this.meshes = [];
    const keep = (mesh, m) => {
      mesh.castShadow = true;
      mesh.userData.mat = m;
      mesh.frustumCulled = false;
      this.meshes.push(mesh);
      return mesh;
    };

    // ---- the skeleton: one bone per joint, posed so that all-zero rotations stand the figure upright
    // with the arms hanging (the mesh was modelled in MakeHuman's A pose)
    const N = HUMAN.nodes, M = HUMAN.marks;
    const bones = [], bindQ = [];
    N.forEach((nd, i) => {
      const b = new THREE.Bone();
      b.name = nd.name;
      bindQ.push(new THREE.Quaternion(...nd.bind));
      if (nd.parent < 0) this.root.add(b);
      else {
        const p = N[nd.parent], qp = bindQ[nd.parent].clone().invert();
        b.position.set(nd.pivot[0] - p.pivot[0], nd.pivot[1] - p.pivot[1], nd.pivot[2] - p.pivot[2]).applyQuaternion(qp);
        b.quaternion.copy(qp).multiply(bindQ[i]);
        bones[nd.parent].add(b);
      }
      bones.push(b);
    });
    this.root.updateMatrixWorld(true);
    const skeleton = new THREE.Skeleton(bones);
    const skinned = (m, material) => {
      const mesh = new THREE.SkinnedMesh(humanGeometry(m), material);
      this.root.add(mesh);
      mesh.bind(skeleton);
      return keep(mesh, material);
    };
    skinned(HUMAN.body, mat.body);
    skinned(HUMAN.boots, mat.body);
    this.vestMesh = skinned(HUMAN.vest, mat.vest);
    this.mat = mat; // outfits swap the textures (outfits.js)
    // the animation's zero pose
    const B = {};
    N.forEach((nd, i) => {
      B[nd.name] = bones[i];
      if (nd.rest) bones[i].quaternion.set(...nd.rest); else bones[i].quaternion.identity();
      bones[i].userData.rest = bones[i].quaternion.clone();
      if (nd.curl) bones[i].userData.curl = new THREE.Vector3(...nd.curl).normalize();
    });
    this.bones = B;
    this.root.updateMatrixWorld(true);
    // the legs are straight now (the A pose had them a little apart): lift the hips so the soles stay on
    // the ground
    const ankleNow = B['ankle.L'].getWorldPosition(_v).y;
    this.hipBase = B.pelvis.position.clone();
    this.hipBase.y += M.ankleY - ankleNow;
    B.pelvis.position.copy(this.hipBase);

    const pelvis = this.pelvis = B.pelvis;
    const torso = this.torso = B.torso;
    const head = this.head = B.head;
    this.legs = [['L', -1], ['R', 1]].map(([k, s]) => ({ thigh: B[`thigh.${k}`], shin: B[`shin.${k}`], ankle: B[`ankle.${k}`], s }));
    this.arms = [['L', -1], ['R', 1]].map(([k, s]) => {
      const fingers = [2, 3, 4, 5].map((f) => [1, 2, 3].map((j) => B[`f${f}${j}.${k}`]));
      const thumb = [1, 2, 3].map((j) => B[`f1${j}.${k}`]);
      const shoulder = B[`shoulder.${k}`], upper = B[`upper.${k}`], fore = B[`fore.${k}`], hand = B[`hand.${k}`];
      return { shoulder, upper, fore, hand, fingers, thumb, s, curl: 0.35, sy0: shoulder.position.y, UL: fore.position.length(), FL: hand.position.length() };
    });

    // ---- eyes: glossy eyeballs in the sockets, turned by the gaze; the lids are bones of the face
    this.eyes = []; this.lids = [];
    for (const [k, mk] of [['L', M.eyeL], ['R', M.eyeR]]) {
      const er = 0.0158;
      const eye = keep(new THREE.Mesh(eyeballGeometry(er), mat.eye), mat.eye);
      eye.position.set(mk[0] - N[3].pivot[0], mk[1] - N[3].pivot[1], mk[2] - N[3].pivot[2]);
      eye.castShadow = false;
      head.add(eye);
      this.eyes.push(eye);
      this.lids.push({ up: B[`lidU.${k}`], down: B[`lidD.${k}`] });
    }
    this.eyeMid = new THREE.Vector3(0, M.eyeY - N[3].pivot[1], M.eyeL[2] - N[3].pivot[2]);

    // ---- bucket hat over the hair, fitted to the skull at brow height
    const rx = M.hatRX + 0.009, rz = (M.hatZ1 - M.hatZ0) / 2 + 0.009;
    const bandY = M.eyeY + 0.052;
    const hat = keep(new THREE.Mesh(hatGeometry(rx, rz, M.headTop - bandY + 0.016), mat.hat), mat.hat);
    hat.position.set(0, bandY - N[3].pivot[1], (M.hatZ0 + M.hatZ1) / 2 - N[3].pivot[2]);
    hat.rotation.x = 0.05; // tipped back a touch
    head.add(hat);

    // ---- wristwatch on the left wrist, its face on the back of the wrist
    {
      const A = this.arms[0];
      const fl = A.FL;
      const r = (M.wristRad || 0.026) + 0.0035;
      const strap = keep(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.02, 20, 1, true), mat.watch), mat.watch);
      strap.material = mat.watch;
      strap.position.set(0, -fl + 0.04, 0);
      A.fore.add(strap);
      // the back of the hand, in the forearm's frame: away from the palm
      this.root.updateMatrixWorld(true);
      const hw = A.hand.getWorldPosition(new THREE.Vector3());
      const D = B['f31.L'].getWorldPosition(new THREE.Vector3()).sub(hw).normalize();
      const L = B['f21.L'].getWorldPosition(new THREE.Vector3()).sub(B['f51.L'].getWorldPosition(new THREE.Vector3())).normalize();
      const pn = new THREE.Vector3().crossVectors(L, D).normalize();
      if (pn.x < 0) pn.negate(); // the left palm faces the body (+x)
      const back = pn.negate().transformDirection(new THREE.Matrix4().copy(A.fore.matrixWorld).invert());
      back.y = 0; back.normalize();
      const face = keep(new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.006, 20), mat.glass), mat.glass);
      face.position.set(back.x * r, -fl + 0.04, back.z * r);
      face.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), back);
      A.fore.add(face);
    }

    this.walkAmp = 0;
    this.t = 0;
    this.bodyYaw = null;   // smoothed heading of the body
    this.turnPh = 0;       // little steps while turning on the spot
    // idle life: where the eyes wander, blinking, a resting weight shift
    this.gaze = { yaw: 0, pitch: 0, tYaw: 0, tPitch: 0, next: 1.5 };
    this.blink = { t: 2.5, ph: 0 };
    this.wrist = [0, 0];
    this.root.visible = true;
    this.eyeWorld = new THREE.Vector3();
    this.noHead = false;
    this.setReflect(false);
    scene.add(this.root);
  }

  /** draw the body for real (reflection pass) or only into the shadow map (first-person pass) */
  setReflect(on, noHead = false) {
    this.reflectState = [on, noHead];
    for (const m of this.meshes) m.material = on ? m.userData.mat : this.hiddenMat;
    // noHead: seen from inside its own head (lying in bed): the head shrinks away to nothing
    this.noHead = on && noHead;
    this.head.scale.setScalar(this.noHead ? 0.001 : 1);
  }

  /** upper lids down over the eyes: 0 open .. 1 shut */
  setLids(shut) {
    for (const l of this.lids) {
      l.up.rotation.x = -shut * 0.62;
      l.down.rotation.x = shut * 0.14;
    }
  }

  /** where the eyes are (between them, a little in front), in world space */
  eyePoint() {
    this.head.scale.setScalar(1);
    this.head.updateWorldMatrix(true, false);
    this.head.localToWorld(this.eyeWorld.copy(this.eyeMid).add(_v.set(0, 0, -0.012)));
    if (this.noHead) this.head.scale.setScalar(0.001);
  }

  /**
   * Lying on the back in bed, propped up on the pillows: o.anchor is the world point of the hips,
   * o.yaw the heading the feet point along, o.raise how far the upper body is propped up,
   * o.lookYaw / o.lookPitch where the eyes look. Leaves the eye's world point in this.eyeWorld.
   */
  lie(dt, o) {
    const br = Math.sin(this.t * 1.2) * (o.eyesClosed ? 1.3 : 1);
    this.root.rotation.set(Math.PI / 2, o.yaw, 0, 'YXZ');
    this.pelvis.position.copy(this.hipBase);
    this.pelvis.rotation.set(0, 0, 0);
    // legs out straight, knees soft, feet falling slightly outward
    for (const L of this.legs) {
      L.thigh.rotation.set(0.04, L.s * 0.08, -L.s * 0.07);
      L.shin.rotation.x = -0.1;
      L.ankle.rotation.set(-0.45, L.s * 0.25, 0);
    }
    const raise = o.raise || 0.5;
    this.torso.rotation.set(-raise + br * 0.01, 0, 0);
    // eyes follow the view; turning the head on the pillow
    // (seen from outside, on a sunbed: the head lies back on the pillow and looks about by itself)
    let lYaw = o.lookYaw || 0, lPitch = o.lookPitch || 0;
    if (o.freeHead) { this.gazeTick(dt, o, false); lYaw = this.gaze.yaw * 0.7; lPitch = 1.3 + this.gaze.pitch; }
    else for (const e of this.eyes) { e.rotation.set(0, e.position.x > 0 ? 0.06 : -0.06, 0); }
    const yaw = Math.max(-1.2, Math.min(1.2, lYaw));
    this.head.rotation.set(Math.max(-1.05, Math.min(0.7, lPitch - Math.PI / 2 + raise)), yaw, 0, 'YXZ');
    // one hand resting on the belly, the other beside the body
    const [left, right] = this.arms;
    for (const A of this.arms) A.shoulder.position.y = A.sy0 + br * 0.003;
    right.hand.rotation.set(0.3, 0, 0.6);
    left.upper.quaternion.setFromEuler(new THREE.Euler(0.08, 0, -0.2));
    left.fore.quaternion.setFromEuler(new THREE.Euler(0.25, 0.2, 0));
    left.hand.rotation.set(0, 0, 0);
    this.curlHand(right, 0.45, dt);
    this.curlHand(left, 0.6, dt);
    // blinking, or shut while asleep
    if (!o.freeHead) {
      const Bl = this.blink;
      Bl.t -= dt;
      if (Bl.t <= 0 && Bl.ph <= 0) { Bl.ph = 1; Bl.t = 2 + Math.random() * 4; }
      if (Bl.ph > 0) Bl.ph = Math.max(0, Bl.ph - dt * 7);
      this.setLids(o.eyesClosed ? 1 : Bl.ph > 0 ? Math.sin(Bl.ph * Math.PI) : 0);
    }
    // put the hips on the anchor (on a rocking yacht the body also tilts with the hull)
    if (o.baseQ) {
      _q1.setFromAxisAngle(_up, -(o.baseYaw || 0));
      this.root.quaternion.premultiply(_q1).premultiply(o.baseQ);
    }
    this.root.position.set(0, 0, 0);
    this.root.updateMatrixWorld(true);
    this.pelvis.getWorldPosition(_v);
    this.root.position.set(o.anchor.x - _v.x, o.anchor.y - _v.y, o.anchor.z - _v.z);
    this.root.updateMatrixWorld(true);
    // right hand laid on the belly (reached for with the arm's IK, elbow out to the side)
    this.reach(right, this.torso.localToWorld(_f.set(-0.03, 0.11, -0.125)), new THREE.Vector3(0.9, -0.2, 0.3));
    this.eyePoint();
    this.walkAmp = 0;
    this.bodyYaw = null;
  }

  /** fingers relaxed (0) to a closed fist (1.4): each joint folds about its own axis toward the palm */
  curlHand(A, c, dt) {
    A.curl += (c - A.curl) * Math.min(1, dt * 10);
    const k = A.curl;
    const bend = (b, a) => b.quaternion.copy(b.userData.rest).multiply(_q.setFromAxisAngle(b.userData.curl, a));
    A.fingers.forEach((ch, i) => {
      bend(ch[0], k * (0.85 + i * 0.06));
      bend(ch[1], k * 1.15);
      bend(ch[2], k * 0.75);
    });
    // the thumb closes over the fingers in a fist
    bend(A.thumb[0], 0.15 + k * 0.25);
    bend(A.thumb[1], k * 0.4);
    bend(A.thumb[2], k * 0.55);
  }

  /** two-bone IK: put the wrist of arm A on the world point target, elbow bending toward pole (torso space) */
  reach(A, target, pole) {
    const UL = A.UL, FL = A.FL;
    this.torso.updateWorldMatrix(true, false);
    const t = _v.copy(target);
    this.torso.worldToLocal(t);
    // the shoulder joint, in the chest's frame
    const s = _p.copy(A.upper.position).applyQuaternion(A.shoulder.quaternion).add(A.shoulder.position);
    _d.copy(t).sub(s);
    const L = Math.min(Math.max(_d.length(), 0.08), UL + FL - 0.005);
    _d.normalize();
    const cosA = (UL * UL + L * L - FL * FL) / (2 * UL * L);
    const alpha = Math.acos(Math.min(1, Math.max(-1, cosA)));
    _p.copy(pole).addScaledVector(_d, -pole.dot(_d)).normalize();
    _e.copy(_d).multiplyScalar(Math.cos(alpha)).addScaledVector(_p, Math.sin(alpha)).normalize(); // upper arm direction
    _q2.copy(A.shoulder.quaternion).invert();
    A.upper.quaternion.setFromUnitVectors(DOWN, _e.clone().applyQuaternion(_q2));
    // forearm: from elbow to target, expressed in the upper arm's frame
    _f.copy(_d).multiplyScalar(L).sub(_e.multiplyScalar(UL)).normalize();
    _f.applyQuaternion(_q2);
    _q.copy(A.upper.quaternion).invert();
    _f.applyQuaternion(_q);
    A.fore.quaternion.setFromUnitVectors(DOWN, _f);
  }

  /**
   * idle life of the face: when nobody steers the head (o.freeHead) the eyes wander (a look about,
   * down, ahead, now and then straight into the camera when it is in front, o.camRel); the eyes jump
   * first and this.gaze.yaw / pitch follow smoothly for the head; blinking every few seconds
   */
  gazeTick(dt, o, walkingNow) {
    const G = this.gaze;
    if (o.freeHead) {
      const camFront = o.camRel !== null && o.camRel !== undefined && Math.abs(o.camRel) < 1.1;
      if (camFront && !G.camFront) G.next = Math.min(G.next, 0.4);
      G.camFront = camFront;
      G.next -= dt;
      if (G.next <= 0) {
        const r1 = Math.random(), r2 = Math.random();
        if (walkingNow) { G.tYaw = (r1 - 0.5) * 0.5; G.tPitch = -0.12 + (r2 - 0.5) * 0.15; G.next = 1.5 + Math.random() * 2; }
        else if (camFront && r1 < 0.55) { G.tYaw = o.camRel; G.tPitch = -0.02; G.next = 2 + Math.random() * 2.5; }
        else if (r1 < 0.35) { G.tYaw = 0; G.tPitch = -0.05; G.next = 1.5 + Math.random() * 2.5; }
        else { G.tYaw = (r2 - 0.5) * 1.6; G.tPitch = -0.25 + Math.random() * 0.35; G.next = 1.2 + Math.random() * 3; }
      }
    } else { G.tYaw = 0; G.tPitch = 0; }
    G.yaw += (G.tYaw - G.yaw) * Math.min(1, dt * 3);
    G.pitch += (G.tPitch - G.pitch) * Math.min(1, dt * 3);
    for (const e of this.eyes) { e.rotation.y = (e.position.x > 0 ? 0.06 : -0.06) + Math.max(-0.5, Math.min(0.5, (G.tYaw - G.yaw) * 0.6)); e.rotation.x = -(G.tPitch - G.pitch) * 0.5; }
    const Bl = this.blink;
    Bl.t -= dt;
    if (Bl.t <= 0 && Bl.ph <= 0) { Bl.ph = 1; Bl.t = 2 + Math.random() * 4; if (Math.random() < 0.15) Bl.t = 0.35; }
    if (Bl.ph > 0) Bl.ph = Math.max(0, Bl.ph - dt * 7);
    this.setLids(o.eyesClosed ? 1 : Bl.ph > 0 ? Math.sin(Bl.ph * Math.PI) : 0);
  }

  /**
   * Sitting on a sofa or a chair: o.anchor is the world point of the hips, o.yaw the way the body
   * faces (camera-yaw convention), o.recline how far the back leans into the backrest. Hands rest on
   * the thighs, the head looks about by itself (o.freeHead, o.camRel). Leaves the eye in this.eyeWorld.
   */
  sit(dt, o) {
    const br = Math.sin(this.t * 1.5);
    this.root.rotation.set(0, o.yaw, 0, 'YXZ');
    this.pelvis.position.copy(this.hipBase);
    this.pelvis.rotation.set(-0.12, 0, 0);
    // thighs level on the seat, knees bent over its front edge, feet flat, knees a little apart
    for (const L of this.legs) {
      // (the pelvis leans back 0.12, so 1.6 keeps the thighs level instead of sloping into the cushion)
      L.thigh.rotation.set(1.6, L.s * 0.1, -L.s * 0.12);
      L.shin.rotation.x = -1.5;
      L.ankle.rotation.set(-0.08, 0, L.s * 0.1);
    }
    const rec = o.recline ?? 0.2;
    this.torso.rotation.set(rec + br * 0.01, 0, 0);
    this.gazeTick(dt, o, false);
    const G = this.gaze;
    this.head.rotation.set(Math.max(-0.9, Math.min(0.7, G.pitch - rec * 0.85 + 0.05)), Math.max(-1.2, Math.min(1.2, G.yaw)), Math.sin(this.t * 0.37) * 0.03, 'YXZ');
    for (const A of this.arms) A.shoulder.position.y = A.sy0 + br * 0.003;
    // hips on the seat
    this.root.position.set(0, 0, 0);
    this.root.updateMatrixWorld(true);
    this.pelvis.getWorldPosition(_v);
    // o.anchor is the top of the cushion: the hip joints sit about 10 cm above what the body rests on
    this.root.position.set(o.anchor.x - _v.x, o.anchor.y - _v.y + SEAT_CLEAR, o.anchor.z - _v.z);
    this.root.updateMatrixWorld(true);
    // knees over the seat's front edge, feet on the floor: a low sofa lifts the knees, a high stool lets
    // the feet hang (fitted once per seat height, o.floorY is the floor under the seat)
    if (o.floorY != null) {
      const key = Math.round((o.anchor.y - o.floorY) * 100);
      if (this._sitKey !== key) {
        this._sitKey = key;
        let best = 1.6;
        for (let t = 1.6; t <= 2.2; t += 0.04) {
          for (const L of this.legs) { L.thigh.rotation.x = t; L.shin.rotation.x = -(t - 0.1); }
          this.root.updateMatrixWorld(true);
          const ankle = this.legs[0].ankle.getWorldPosition(_f).y;
          best = t;
          if (ankle - o.floorY >= ANKLE_H) break; // the foot clears the floor
        }
        this._sitT = best;
      }
      for (const L of this.legs) { L.thigh.rotation.x = this._sitT; L.shin.rotation.x = -(this._sitT - 0.1); }
      this.root.updateMatrixWorld(true);
    }
    // on a rocking yacht the whole seated body rides the hull: turn it by the hull's tilt and put the
    // hips back on the (tilted) cushion, SEAT_CLEAR along the cushion's own up
    if (o.baseQ) {
      _q1.setFromAxisAngle(_up, -(o.baseYaw || 0));
      _q3.setFromAxisAngle(_up, o.yaw);
      this.root.quaternion.copy(o.baseQ).multiply(_q1).multiply(_q3);
      this.root.position.set(0, 0, 0);
      this.root.updateMatrixWorld(true);
      this.pelvis.getWorldPosition(_v);
      _f.set(0, SEAT_CLEAR, 0).applyQuaternion(o.baseQ);
      this.root.position.set(o.anchor.x - _v.x + _f.x, o.anchor.y - _v.y + _f.y, o.anchor.z - _v.z + _f.z);
      this.root.updateMatrixWorld(true);
    }
    // hands laid on the thighs, elbows relaxed out and back
    for (const A of this.arms) {
      const L = this.legs.find((l) => l.s === A.s);
      this.reach(A, L.thigh.localToWorld(_f.set(A.s * 0.02, -0.3, -0.085)), new THREE.Vector3(A.s * 0.5, -0.2, 0.8));
      A.hand.rotation.set(0.25, 0, 0);
      this.curlHand(A, 0.55, dt);
    }
    this.eyePoint();
    this.walkAmp = 0;
    this.bodyYaw = null;
  }

  /**
   * o: { eye (camera position), yaw (body heading), headYaw, headPitch, eyeH, seated,
   *      walkPhase, walking (0..1), roll, pitch, grip (world point of the rod handle) }
   */
  /**
   * Starts a smooth change of pose (sitting down, standing up, lying down): the pose the body is in
   * now is kept, and for dur seconds every frame's new pose is blended from it, the body leaning
   * forward on the way as people do to get up or sit down.
   */
  startBlend(dur = 0.8, lean = 0.4, plant = true) {
    const bones = [this.root, this.pelvis, this.torso, this.head];
    for (const L of this.legs) bones.push(L.thigh, L.shin, L.ankle);
    for (const A of this.arms) bones.push(A.shoulder, A.upper, A.fore, A.hand);
    // plant: the feet stay on the floor they stand on now, so bending the knees lowers the hips
    this.blend = { t: 0, dur, lean, floor: plant ? this.ankleY() : null, snap: bones.map((b) => [b, b.position.clone(), b.quaternion.clone()]) };
  }
  ankleY() { this.root.updateMatrixWorld(true); return Math.min(...this.legs.map((L) => L.ankle.getWorldPosition(_f).y)); }
  applyBlend(dt) {
    const B = this.blend;
    if (!B) return;
    B.t += dt;
    const u = Math.min(1, B.t / B.dur), k = u * u * (3 - 2 * u);
    for (const [b, p, q] of B.snap) { b.position.lerpVectors(p, b.position, k); _qb.copy(b.quaternion); b.quaternion.copy(q).slerp(_qb, k); }
    const bend = Math.sin(Math.PI * u) * B.lean;
    this.torso.quaternion.multiply(_q1.setFromAxisAngle(_x, -bend));
    this.head.quaternion.multiply(_q1.setFromAxisAngle(_x, bend * 0.6)); // the eyes stay ahead
    if (B.floor != null) { this.root.position.y += (B.floor - this.ankleY()) * Math.min(1, (1 - u) * 8); }
    this.root.updateMatrixWorld(true);
    this.eyePoint();
    if (u >= 1) this.blend = null;
  }

  update(dt, o) {
    this.updatePose(dt, o);
    this.applyBlend(dt);
  }
  updatePose(dt, o) {
    this.t += dt;
    if (o.lying) { this.lie(dt, o); return; }
    if (o.sitting) { this.sit(dt, o); return; }
    this.root.rotation.order = 'YXZ';
    // the body turns smoothly toward the heading (a person cannot snap round); turning on the spot
    // makes it shuffle its feet
    if (this.bodyYaw === null || !o.smoothTurn) this.bodyYaw = o.yaw;
    const dy = Math.atan2(Math.sin(o.yaw - this.bodyYaw), Math.cos(o.yaw - this.bodyYaw));
    const turnRate = o.smoothTurn ? dy * Math.min(1, dt * 9) : 0;
    this.bodyYaw += o.smoothTurn ? turnRate : 0;
    const yaw = this.bodyYaw;
    const fwdX = -Math.sin(yaw), fwdZ = -Math.cos(yaw);
    // the eye sits a little in front of the skull's centre
    this.root.position.set(o.eye.x - fwdX * 0.07, o.eye.y - o.eyeH, o.eye.z - fwdZ * 0.07);
    this.root.rotation.set(o.pitch || 0, yaw, o.roll || 0, 'YXZ');
    this.walkAmp += ((o.walking || 0) - this.walkAmp) * Math.min(1, dt * 5);
    let a = Math.min(1, this.walkAmp);
    const run = Math.max(0, Math.min(1, this.walkAmp - 1.2));
    let ph = o.walkPhase || 0;
    const spin = dt > 0 ? Math.abs(turnRate / dt) : 0;
    if (a < 0.25 && spin > 0.6 && !o.seated) { this.turnPh += dt * 7; ph = this.turnPh; a = Math.max(a, 0.3); }
    const hb = this.hipBase;

    if (o.seated) {
      // sitting on the boat bench, knees up
      this.pelvis.position.set(hb.x, hb.y - 0.6, hb.z);
      for (const L of this.legs) { L.thigh.rotation.set(1.45, 0, L === this.legs[0] ? 0.08 : -0.08); L.shin.rotation.x = -1.5; }
      this.torso.rotation.x = -0.12;
      for (const L of this.legs) L.ankle.rotation.x = 0.3;
      this.pelvis.rotation.set(0, 0, 0);
      this.torso.rotation.y = 0; this.torso.rotation.z = 0;
    } else {
      // gait: the hip swings each leg through, the knee folds while the leg swings forward and gives a
      // little as the foot takes the weight, the ankle keeps the boot near level and rolls off the toe
      const stride = 0.4 + run * 0.25;
      this.legs.forEach((L, i) => {
        const p = ph + (i ? Math.PI : 0);
        const hip = Math.sin(p) * stride * a;
        const swing = Math.max(0, Math.cos(p - 0.35)); // leg travelling forward
        const load = Math.max(0, -Math.cos(p)) * Math.max(0, Math.sin(-p)); // just after heel strike
        const knee = (0.05 + swing ** 1.6 * (0.85 + run * 0.6) + load * 0.18) * a + 0.04;
        L.thigh.rotation.set(hip, 0, -L.s * (0.03 + 0.02 * a));
        L.shin.rotation.x = -knee;
        const toeOff = Math.max(0, -Math.sin(p)) * Math.max(0, Math.cos(p + 0.6)) * 0.5 * a;
        L.ankle.rotation.set(-(hip - knee) * 0.85 - toeOff, 0, L.s * (0.03 + 0.02 * a));
      });
      // the hips rise over the standing leg, drop between steps, sway sideways and twist with the stride;
      // standing still the body breathes and slowly shifts its weight
      const breathe = Math.sin(this.t * 1.7);
      const idle = 1 - a;
      this.pelvis.position.set(hb.x + Math.sin(ph) * 0.03 * a + Math.sin(this.t * 0.45) * 0.012 * idle,
        hb.y + Math.cos(ph * 2) * 0.022 * a - 0.03 * a - run * 0.04 - 0.004, hb.z);
      this.pelvis.rotation.set(0, Math.sin(ph) * 0.14 * a, -Math.sin(ph) * 0.045 * a + Math.sin(this.t * 0.45) * 0.015 * idle);
      // the chest counter-rotates against the hips, leans into the walk (more when jogging) and breathes
      this.torso.rotation.y = -Math.sin(ph) * 0.2 * a;
      this.torso.rotation.z = Math.sin(ph) * 0.03 * a;
      this.torso.rotation.x = -(0.05 + run * 0.14) * a + breathe * 0.012 * idle;
    }
    // on a ladder: the legs take turns, one drawn up to the next rung (knee and hip folded well up)
    // while the other straightens and pushes the body up; the hips sit a little lower and twist with
    // the step, and the chest leans in toward the rungs
    const ck = o.climbAmt || 0;
    if (ck > 0 && !o.seated) {
      const cp = o.climbPhase || 0;
      const mix = (from, to) => from + (to - from) * ck;
      this.legs.forEach((L, i) => {
        const c = (1 - Math.cos(cp + (i ? Math.PI : 0))) / 2; // 0: straight, standing on its rung; 1: raised
        const hip = 0.18 + 1.05 * c, knee = 0.22 + 1.55 * c;
        L.thigh.rotation.set(mix(L.thigh.rotation.x, hip), 0, mix(L.thigh.rotation.z, -L.s * 0.07));
        L.shin.rotation.x = mix(L.shin.rotation.x, -knee);
        L.ankle.rotation.set(mix(L.ankle.rotation.x, (knee - hip) * 0.9 - 0.1), 0, mix(L.ankle.rotation.z, L.s * 0.04));
      });
      const sw = Math.sin(cp);
      this.pelvis.position.set(mix(this.pelvis.position.x, hb.x + sw * 0.025), mix(this.pelvis.position.y, hb.y - 0.07 - Math.abs(sw) * 0.02), hb.z);
      this.pelvis.rotation.set(0, mix(this.pelvis.rotation.y, sw * 0.1), mix(this.pelvis.rotation.z, -sw * 0.05));
      this.torso.rotation.set(mix(this.torso.rotation.x, -0.16), mix(this.torso.rotation.y, -sw * 0.12), mix(this.torso.rotation.z, sw * 0.04));
    }
    // lean over the water: bend at the hips, eye position is kept by moving the feet back
    const lean = o.lean || 0;
    this.torso.rotation.x -= lean * 1.0;
    this.root.position.x += Math.sin(o.yaw) * lean * 0.6; // the eye moved forward, the feet stay put
    this.root.position.z += Math.cos(o.yaw) * lean * 0.6;
    this.root.position.y += lean * 0.24;
    // the head stays level and looks where the player looks, undoing the chest's twist and sway
    const steady = -(this.torso.rotation.y + this.pelvis.rotation.y);
    const nod = o.seated ? 0 : Math.sin(ph * 2) * 0.02 * a;
    // when nobody steers the head (seen from outside) the angler glances about by themself: a look out
    // to sea, down at the deck, back ahead; while walking mostly ahead along the way
    this.gazeTick(dt, o, a > 0.3);
    const G = this.gaze;
    const hYaw = wrap(o.headYaw || 0) + steady + wrap(o.yaw - yaw) + G.yaw;
    this.head.rotation.set(Math.max(-0.9, Math.min(0.7, (o.headPitch || 0) + G.pitch - this.torso.rotation.x * 0.8 + nod)),
      Math.max(-1.2, Math.min(1.2, hYaw)), -this.torso.rotation.z - this.pelvis.rotation.z + Math.sin(this.t * 0.37) * 0.03 * (1 - a), 'YXZ');
    // breathing lifts the shoulders a little
    const br = Math.sin(this.t * 1.7);
    for (const A of this.arms) A.shoulder.position.y = A.sy0 + br * 0.004 * (1 - a) + (o.seated ? 0 : Math.abs(Math.sin(ph)) * 0.006 * a);

    // hands on the rod or the wheel when there is one; otherwise both arms hang relaxed and swing
    // against the legs on their side, elbows bending more on the forward swing and when jogging
    const [left, right] = this.arms;
    this.root.updateMatrixWorld(true);
    if (o.grip) this.reach(right, o.grip, new THREE.Vector3(0.6, -0.6, 0.5));
    if (o.grip2) this.reach(left, o.grip2, new THREE.Vector3(-0.6, -0.7, 0.4));
    this.curlHand(right, o.grip ? 1.35 : 0.35 + run * 0.6, dt);
    this.curlHand(left, o.grip2 ? 1.35 : 0.35 + run * 0.6, dt);
    const legs = this.legs;
    for (const A of [left, right]) {
      if ((A === right && o.grip) || (A === left && o.grip2)) { A.hand.rotation.set(0, 0, 0); continue; }
      const leg = legs.find((L) => L.s === A.s);
      const p = ph + (legs.indexOf(leg) ? Math.PI : 0);
      const fwd = -Math.sin(p) * (0.38 + run * 0.25) * a; // opposite to the leg on the same side
      const idleSway = Math.sin(this.t * 1.7 + A.s) * 0.02 * (1 - a);
      A.upper.quaternion.setFromEuler(new THREE.Euler(fwd + 0.04 + idleSway, A.s * -0.1, A.s * (0.12 + 0.04 * a)));
      A.fore.quaternion.setFromEuler(new THREE.Euler(0.18 + Math.max(0, fwd) * 0.7 + run * 1.0 + 0.08 * a, 0, 0));
      // the hand trails the swing of the forearm
      const wi = A.s < 0 ? 0 : 1;
      this.wrist[wi] += (-fwd * 0.35 - this.wrist[wi]) * Math.min(1, dt * 6);
      A.hand.rotation.set(this.wrist[wi], 0, 0);
    }
    this.eyePoint();
  }
}
