// The luxury yacht: an 18 m motor yacht the player can buy. Local frame: bow at -z, stern at +z,
// deck at y = DECK, waterline at y = 0. It has a teak deck, a cabin with a salon and a master
// bedroom, sunpads on the bow and a cockpit at the stern; the angler can walk around it.
import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

export const DECK = 1.55;
const ROOF = DECK + 2.15;
const RT = ROOF + 0.14; // top of the hardtop: the flybridge floor
/** the flybridge helm: where the captain stands, the wheel, and the foot of the ladder in the cockpit */
export const HELM = { eye: [0, RT + 1.62, -1.25], wheelL: [-0.17, RT + 1.08, -1.74], wheelR: [0.17, RT + 1.08, -1.74], ladder: [0.9, 7.1] };
/** at the foot of the flybridge ladder (local frame) */
export function atLadder(x, z) { return x > 0.35 && x < 1.7 && z > 6.75 && z < 7.6; }
/** the flybridge (v9.4): its floor height, the ladder (foot in the cockpit, landing on top, and the
 *  line of the rungs from bottom [y, z] to top [y, z]) */
export const FLY_Y = RT;
export const LADDER = { x: 0.9, foot: [0.9, 7.05], land: [0.9, 5.35], b: [DECK, 6.6], t: [RT + 0.9, 5.95] };
/** on the flybridge at the top of the ladder */
export function atLanding(x, z) { return Math.abs(x - LADDER.x) < 0.55 && z > 4.75; }
/** on the flybridge by the helm and the captain's seat */
export function atWheel(x, z) { return Math.abs(x) < 1.1 && z < -0.15 && z > -2.0; }
const BOW = -9.4, STERN = 8.6;
const CAB = { x: 1.6, z0: -4.2, z1: 3.6 };
const PART_Z = -0.7; // wall between the bedroom (forward) and the salon (aft)
// shower room in the salon's starboard forward corner, door on its inboard wall
export const BATH = { x0: 0.6, x1: CAB.x, z0: PART_Z, z1: 1.25, door0: 0.3, door1: 1.0 };
/** standing under the rain shower (local frame) */
export function inShower(x, z) { return x > 0.8 && x < 1.4 && z > -0.5 && z < 0.22; }

/**
 * places to sit or lie (local frame): x, z, y = where the hips go; dir = the way the body faces
 * (sitting) or the feet point (lying); r = how close the angler must stand to use it
 */
const DINE_Z = [5.3, 6.2]; // dining chairs at the cockpit table
export const SEATS = [
  ...[0.45, 1.45, 2.45].map((z) => ({ kind: 'sit', name: '소파', x: -1.36, z, y: DECK + 0.39, dir: [1, 0], r: 1.25, recline: 0.22 })),
  ...[5.0, 5.95, 6.9].map((z) => ({ kind: 'sit', name: '선미 소파', x: -1.94, z, y: DECK + 0.58, dir: [1, 0], r: 1.25, recline: 0.26 })),
  ...DINE_Z.map((z) => ({ kind: 'sit', name: '식탁 의자', x: -0.27, z, y: DECK + 0.6, dir: [-1, 0], r: 0.85, recline: 0.08 })),
  ...[-1, 1].map((s) => ({ kind: 'lie', name: '선베드', x: s * 0.62, z: -5.65, y: DECK + 0.59, dir: [0, -1], r: 1.5, raise: 0.36 })),
  // up on the flybridge (lvl 1): the lounge sofa and the captain's seat behind the wheel
  ...[0.1, 1.1].map((z) => ({ kind: 'sit', name: '플라이브리지 소파', x: -1.35, z, y: RT + 0.48, dir: [1, 0], r: 1.2, recline: 0.22, lvl: 1 })),
  { kind: 'sit', name: '선장석', x: 0, z: -0.75, y: RT + 0.69, dir: [0, -1], r: 0.8, recline: 0.05, lvl: 1 },
];

/** deck height at local z: flat aft, sweeping up toward the bow (sheer) */
export function yachtDeckY(z) { return DECK + 0.45 * Math.max(0, (-z - 4.6) / 4.8) ** 2; }

/** half beam of the deck at local z */
export function yachtHalfW(z) {
  if (z <= BOW) return 0;
  if (z > -2) return 2.5 - 0.15 * Math.max(0, (z - 5) / 3.6) ** 2;
  const u = (z + 2) / (BOW + 2);
  return 2.5 * Math.pow(Math.max(0, 1 - u * u), 0.5);
}
const keel = (z) => (z > -3 ? -0.95 : -0.95 + 1.35 * Math.pow((-3 - z) / (-3 - BOW), 1.5));
const padHalf = (z) => Math.max(0.3, yachtHalfW(z) - 0.8);

// furniture footprints (x0, x1, z0, z1) the walker cannot enter
const BLOCKS = [
  [-0.8, 0.8, -4.2, -2.0],     // bed
  [-1.4, -0.92, -4.2, -3.55],  // nightstands
  [0.92, 1.4, -4.2, -3.55],
  [-1.6, -1.05, -0.1, 3.0],    // salon sofa
  [-0.85, -0.38, 0.7, 2.2],    // coffee table
  [1.05, 1.6, 1.45, 3.3],      // galley counter
  [1.25, 1.6, 0.45, 1.25],     // shower room vanity
  [0.62, 1.18, 5.95, 6.6],     // flybridge ladder
  [-2.4, -1.62, 4.6, 7.3],     // cockpit sofa
  [-1.45, -0.75, 4.9, 6.6],    // cockpit table
  [-0.5, -0.1, 5.1, 5.5],      // dining chairs
  [-0.5, -0.1, 6.0, 6.4],
];

// flybridge furniture (x0, x1, z0, z1)
const FLY_BLOCKS = [
  [-0.85, 0.85, -2.5, -1.85],  // helm console and windscreen
  [-0.36, 0.36, -1.05, -0.42], // captain's seat
  [-1.68, -1.03, -0.38, 1.58], // lounge sofa
  [-1.85, -1.22, 2.2, 2.85],   // radar arch feet (too low to stand under at the sides)
  [1.22, 1.85, 2.2, 2.85],
];
/** the flybridge floor: the whole hardtop inside its rail (the ladder comes up through the gap in the
 *  aft rail) */
function flyFloor(x, z) {
  const m = 0.2, ax = Math.abs(x);
  if (ax > 1.85 - 0.05 - m || z < -3.3 + m || z > 5.8 - m * 0.75) return null;
  if (z < -3.0 + m && ax > 1.45 - m) return null; // chamfered front corners of the rail
  for (const [x0, x1, z0, z1] of FLY_BLOCKS) if (x > x0 - m && x < x1 + m && z > z0 - m && z < z1 + m) return null;
  return RT;
}
/** deck height the angler can stand on at local (x, z), or null for walls, furniture and water;
 *  lvl 1 is the flybridge on top of the hardtop */
export function yachtFloor(x, z, lvl = 0) {
  if (lvl === 1) return flyFloor(x, z);
  const m = 0.2;
  if (z > 8.2 || z < BOW + 1.6) return null;
  const hw = yachtHalfW(z) - 0.08 - m;
  if (hw < 0.25 || Math.abs(x) > hw) return null;
  const ax = Math.abs(x), w = 0.05 + m;
  // cabin walls (with the open sliding door aft and the doorway in the partition)
  if (z > CAB.z0 - w && z < CAB.z1 + w) {
    if (Math.abs(ax - CAB.x) < w) return null;
    if (ax < CAB.x + w) {
      if (Math.abs(z - CAB.z0) < w) return null;
      if (Math.abs(z - CAB.z1) < w && ax > 0.6 - m) return null;
      if (Math.abs(z - PART_Z) < w && ax > 0.45 - m) return null;
      // shower room: inboard wall with its door, and its aft wall
      if (x > 0 && Math.abs(x - BATH.x0) < w && z > BATH.z0 && z < BATH.z1 + w && !(z > BATH.door0 + m && z < BATH.door1 - m)) return null;
      if (x > BATH.x0 - w && Math.abs(z - BATH.z1) < w) return null;
    }
  }
  for (const [x0, x1, z0, z1] of BLOCKS) if (x > x0 - m && x < x1 + m && z > z0 - m && z < z1 + m) return null;
  // bow sunpads
  if (z > -7.05 - m && z < -4.55 + m && ax < padHalf(z) + m) return null;
  // hardtop pillars
  if ((ax - 1.8) ** 2 + (z - 5.8) ** 2 < (0.07 + m) ** 2) return null;
  return yachtDeckY(z);
}

// ------------------------------------------------------------------ textures
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function rand(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
/** teak planks with black caulking, 1 m per texture repeat, planks running along v */
function teakTexture() {
  const r = rand(11);
  const t = canvasTex(512, 512, (g, W, H) => {
    const n = 8, pw = W / n;
    for (let i = 0; i < n; i++) {
      let y = -r() * H;
      while (y < H) {
        const len = H * (0.6 + r() * 0.9);
        const hue = 26 + r() * 8, lit = 42 + r() * 12;
        g.fillStyle = `hsl(${hue},${45 + r() * 15}%,${lit}%)`;
        g.fillRect(i * pw, y, pw, len);
        // grain
        for (let k = 0; k < 26; k++) {
          g.strokeStyle = `hsla(${hue - 6},50%,${lit - 12 - r() * 10}%,${0.15 + r() * 0.25})`;
          g.lineWidth = 0.6 + r() * 1.4;
          const x = i * pw + 3 + r() * (pw - 6);
          g.beginPath(); g.moveTo(x, y);
          g.bezierCurveTo(x + (r() - 0.5) * 6, y + len * 0.3, x + (r() - 0.5) * 6, y + len * 0.7, x + (r() - 0.5) * 4, y + len);
          g.stroke();
        }
        g.fillStyle = '#1a1410';
        g.fillRect(i * pw, y + len - 2, pw, 3); // butt joint
        y += len;
      }
      g.fillStyle = '#16110d';
      g.fillRect(i * pw, 0, 3, H); // caulking seam
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function nameTexture() {
  return canvasTex(1024, 256, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    g.textAlign = 'center';
    g.fillStyle = '#f0d68e';
    g.font = 'italic 700 112px Georgia, "Times New Roman", serif';
    g.fillText('ROYAL OCEAN', W / 2, 128);
    g.fillStyle = '#d4ad55';
    g.fillRect(W * 0.22, 150, W * 0.56, 5);
    g.font = '600 50px sans-serif';
    g.fillStyle = '#ffffff';
    g.fillText('낚시왕고고 · BUSAN', W / 2, 220);
  });
}
function artTexture(seed) {
  const r = rand(seed);
  return canvasTex(256, 192, (g, W, H) => {
    const gr = g.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#f3c98a'); gr.addColorStop(0.55, '#e7876a'); gr.addColorStop(0.56, '#2b5c86'); gr.addColorStop(1, '#16314f');
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.fillStyle = '#fff3d0'; g.beginPath(); g.arc(W * (0.3 + r() * 0.4), H * 0.5, 22, Math.PI, 0); g.fill();
    for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(255,220,170,${0.2 + r() * 0.3})`; g.fillRect(W * r(), H * (0.58 + r() * 0.35), 20 + r() * 40, 2); }
    g.strokeStyle = '#c9a24a'; g.lineWidth = 10; g.strokeRect(0, 0, W, H);
  });
}

// ------------------------------------------------------------------ hull
function hullGeometry() {
  const N = 64, M = 28;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const z = BOW + (STERN - BOW) * Math.pow(i / N, 0.85);
    const hw = Math.max(0.002, yachtHalfW(z)), kb = keel(z);
    for (let j = 0; j <= M; j++) {
      const a = Math.PI * (j / M);
      const ca = Math.cos(a), s = Math.sin(a);
      const x = hw * Math.sign(ca) * Math.pow(Math.abs(ca), 0.5);
      const top = yachtDeckY(z);
      const y = top - (top - kb) * Math.pow(s, 1.4);
      pos.push(x, y, z);
      uv.push((z - BOW) / (STERN - BOW), (y - HV0) / (HV1 - HV0));
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const a = i * (M + 1) + j, b = a + M + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1); // wound to face outward (it faced in: from outside one saw
  }                                         // only the inside of the far side, and the near side was see-through)
  // transom: fan from its centre
  const ci = pos.length / 3;
  pos.push(0, (DECK + keel(STERN)) / 2, STERN);
  uv.push(1, ((DECK + keel(STERN)) / 2 - HV0) / (HV1 - HV0));
  // (wound to face aft, so it is seen from behind; it was wound the other way and culled, and its
  // top, between the two deck corners, was missing: the stern looked open)
  for (let j = 0; j < M; j++) { const a = N * (M + 1) + j; idx.push(ci, a + 1, a); }
  idx.push(ci, N * (M + 1), N * (M + 1) + M);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
/** a strip over the deck between two insets from the edge (outer, inner), following the sheer;
 *  inner < 0 means the whole deck. ring=true makes the border band only. */
function deckStrip(innerInset, outerInset, lift, ring = false) {
  const N = 72, pos = [], uv = [], idx = [];
  const zs = [];
  for (let i = 0; i <= N; i++) zs.push(STERN - (STERN - BOW) * (i / N));
  for (const z of zs) {
    const y = yachtDeckY(z) + lift;
    const ho = Math.max(0, yachtHalfW(z) - outerInset);
    if (!ring) { pos.push(-ho, y, z, ho, y, z); uv.push(-ho, -z, ho, -z); continue; }
    const hi = Math.max(0, Math.min(ho, yachtHalfW(z) - innerInset));
    pos.push(-ho, y, z, -hi, y, z, hi, y, z, ho, y, z);
    uv.push(-ho, -z, -hi, -z, hi, -z, ho, -z);
  }
  const W = ring ? 4 : 2;
  for (let i = 0; i < N; i++) for (let j = 0; j < W - 1; j++) {
    if (ring && j === 1) continue; // the hole in the middle
    const a = i * W + j, b = a + W;
    idx.push(a, a + 1, b, a + 1, b + 1, b);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const HV0 = -1.0, HV1 = DECK + 0.6;
/** hull livery: deep navy topsides, gold pinstripe, white boot stripe, long dark hull windows */
function hullTexture() {
  return canvasTex(1024, 512, (g, W, H) => {
    const Y = (y) => H - ((y - HV0) / (HV1 - HV0)) * H;
    const Z = (z) => ((z - BOW) / (STERN - BOW)) * W;
    g.fillStyle = '#0b0f18'; g.fillRect(0, 0, W, H);
    g.fillStyle = '#101d38'; g.fillRect(0, 0, W, Y(0.3));
    g.fillStyle = '#d4ad55'; g.fillRect(0, Y(0.36), W, Y(0.3) - Y(0.36));
    // white top band just under the deck edge, following the sheer
    g.fillStyle = '#f2f4f6';
    for (let x = 0; x < W; x++) { const z = BOW + (x / W) * (STERN - BOW); const t = Y(yachtDeckY(z) - 0.1); g.fillRect(x, 0, 1, t); }
    g.fillStyle = '#d4ad55';
    for (let x = 0; x < W; x++) { const z = BOW + (x / W) * (STERN - BOW); const t = Y(yachtDeckY(z) - 0.1); g.fillRect(x, t, 1, 3); }
    // three long windows with chrome frames
    for (const [z0, z1] of [[-4.8, -2.4], [-2.0, 0.4], [0.8, 2.8]]) {
      const x0 = Z(z0), x1 = Z(z1), y0 = Y(1.04), y1 = Y(0.82), r = (y1 - y0) / 2;
      g.fillStyle = '#c8d0d8';
      g.beginPath(); g.roundRect(x0 - 2, y0 - 2, x1 - x0 + 4, y1 - y0 + 4, r + 2); g.fill();
      const gr = g.createLinearGradient(0, y0, 0, y1);
      gr.addColorStop(0, '#3a4a5a'); gr.addColorStop(0.5, '#05080d'); gr.addColorStop(1, '#0a1018');
      g.fillStyle = gr;
      g.beginPath(); g.roundRect(x0, y0, x1 - x0, y1 - y0, r); g.fill();
    }
  });
}
function deckOutline(inset = 0, steps = 48) {
  const pts = [];
  for (let i = 0; i <= steps; i++) { const z = STERN - (STERN - BOW) * (i / steps); pts.push([Math.max(0, yachtHalfW(z) - inset), z]); }
  return pts;
}

// ------------------------------------------------------------------ helpers
function box(mat, w, h, d, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}
/** a soft cushion: rounded box from an extruded rounded rectangle */
function cushion(mat, w, h, d, r = 0.06) {
  const s = new THREE.Shape();
  const x0 = -w / 2, z0 = -d / 2;
  s.moveTo(x0 + r, z0); s.lineTo(x0 + w - r, z0); s.quadraticCurveTo(x0 + w, z0, x0 + w, z0 + r);
  s.lineTo(x0 + w, z0 + d - r); s.quadraticCurveTo(x0 + w, z0 + d, x0 + w - r, z0 + d);
  s.lineTo(x0 + r, z0 + d); s.quadraticCurveTo(x0, z0 + d, x0, z0 + d - r);
  s.lineTo(x0, z0 + r); s.quadraticCurveTo(x0, z0, x0 + r, z0);
  const bev = Math.min(h * 0.45, 0.06);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.01, h - bev * 2), bevelEnabled: true, bevelThickness: bev, bevelSize: bev * 0.9, bevelSegments: 3, curveSegments: 4 });
  g.rotateX(Math.PI / 2);
  g.translate(0, h - bev, 0);
  return new THREE.Mesh(g, mat);
}
function tube(mat, pts, r, closed = false) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed, 'centripetal');
  return new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(8, pts.length * 6), r, 8, closed), mat);
}

// ------------------------------------------------------------------ model
export function buildYacht() {
  const G = new THREE.Group();
  G.name = 'yacht';
  const teakMap = teakTexture();
  const M = {
    hull: new THREE.MeshPhysicalMaterial({ map: hullTexture(), roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06 }),
    gel: new THREE.MeshPhysicalMaterial({ color: '#f3f5f7', roughness: 0.2, clearcoat: 0.8, clearcoatRoughness: 0.1 }),
    teak: new THREE.MeshStandardMaterial({ map: teakMap, color: '#e8c49a', roughness: 0.78 }),
    walnut: new THREE.MeshStandardMaterial({ map: teakMap, color: '#8a5a3a', roughness: 0.42 }),
    chrome: new THREE.MeshStandardMaterial({ color: '#e6ebf0', metalness: 1, roughness: 0.14 }),
    glass: new THREE.MeshPhysicalMaterial({ color: '#2a3c4c', metalness: 0.3, roughness: 0.05, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false }),
    cushion: new THREE.MeshStandardMaterial({ color: '#f4f0e8', roughness: 0.92 }),
    navy: new THREE.MeshStandardMaterial({ color: '#1c2a4c', roughness: 0.85 }),
    leather: new THREE.MeshStandardMaterial({ color: '#e6d6bc', roughness: 0.5 }),
    wall: new THREE.MeshStandardMaterial({ color: '#efe7da', roughness: 0.85 }),
    linen: new THREE.MeshStandardMaterial({ color: '#fbfaf6', roughness: 0.95 }),
    gold: new THREE.MeshStandardMaterial({ color: '#c9a24a', metalness: 0.9, roughness: 0.3 }),
    rug: new THREE.MeshStandardMaterial({ color: '#cfc3ae', roughness: 1 }),
    marble: new THREE.MeshPhysicalMaterial({ color: '#f2f0ec', roughness: 0.12, clearcoat: 0.6 }),
    black: new THREE.MeshStandardMaterial({ color: '#0c0f14', roughness: 0.25, metalness: 0.4 }),
    lamp: new THREE.MeshStandardMaterial({ color: '#fff1d6', emissive: '#ffbe6e', emissiveIntensity: 0.4, roughness: 0.9 }),
    led: new THREE.MeshBasicMaterial({ color: '#fff2d2' }),
    blue: new THREE.MeshBasicMaterial({ color: '#3aa8ff' }),
  };
  const add = (o) => { G.add(o); return o; };

  // hull and deck
  add(new THREE.Mesh(hullGeometry(), M.hull));
  add(new THREE.Mesh(deckStrip(0, 0.04, 0.005), M.teak));
  add(new THREE.Mesh(deckStrip(0.2, -0.01, 0.03, true), M.gel)); // white covering board along the edge
  // chrome rub rail
  add(tube(M.chrome, deckOutline(-0.01, 30).map(([x, z]) => [x, yachtDeckY(z) - 0.06, z]).concat(deckOutline(-0.01, 30).reverse().slice(1).map(([x, z]) => [-x, yachtDeckY(z) - 0.06, z])), 0.03));

  // swim platform, ladder, name
  add(box(M.gel, 3.7, 0.16, 1.15, 0, 0.56, STERN + 0.5));
  add(box(M.teak, 3.6, 0.02, 1.08, 0, 0.645, STERN + 0.5));
  for (const s of [-1, 1]) add(box(M.chrome, 0.03, 0.03, 0.9, s * 0.25, 0.1, STERN + 1.15)).rotation.x = 0.9;
  {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.6), new THREE.MeshBasicMaterial({ map: nameTexture(), transparent: true, depthWrite: false }));
    p.position.set(0, 1.0, STERN + 0.012);
    add(p);
  }

  // ---------------------------------------------------------------- cabin shell
  const H = ROOF - DECK, LOW = DECK + 0.95, HIGH = DECK + 1.95;
  const len = CAB.z1 - CAB.z0, zc = (CAB.z0 + CAB.z1) / 2;
  for (const s of [-1, 1]) {
    add(box(M.gel, 0.08, LOW - DECK, len, s * CAB.x, (DECK + LOW) / 2, zc));
    add(box(M.gel, 0.08, ROOF - HIGH, len - 0.6, s * CAB.x, (HIGH + ROOF) / 2, zc + 0.3));
    // side window: trapezoid, its front edge leaning back like the windshield
    const sh = new THREE.Shape();
    sh.moveTo(-CAB.z0, LOW); sh.lineTo(-CAB.z1, LOW); sh.lineTo(-CAB.z1, HIGH); sh.lineTo(-(CAB.z0 + 0.6), HIGH);
    sh.lineTo(-CAB.z0, LOW);
    const gg = new THREE.ShapeGeometry(sh);
    gg.rotateY(Math.PI / 2);
    const gm = new THREE.Mesh(gg, M.glass);
    gm.position.x = s * CAB.x;
    gm.renderOrder = 2;
    add(gm);
    // window mullions
    for (const z of [-2.4, -0.7, 1.4]) add(box(M.black, 0.09, HIGH - LOW, 0.05, s * CAB.x, (LOW + HIGH) / 2, z));
    // inner wall lining
    add(box(M.wall, 0.02, LOW - DECK, len - 0.1, s * (CAB.x - 0.05), (DECK + LOW) / 2, zc));
  }
  add(box(M.gel, CAB.x * 2, LOW - DECK, 0.08, 0, (DECK + LOW) / 2, CAB.z0));
  {
    // raked windshield
    const ws = new THREE.Mesh(new THREE.PlaneGeometry(CAB.x * 2, Math.hypot(0.6, ROOF - LOW)), M.glass);
    ws.position.set(0, (LOW + ROOF) / 2, CAB.z0 + 0.3);
    ws.rotation.x = Math.atan2(0.6, ROOF - LOW);
    ws.renderOrder = 2;
    add(ws);
    add(box(M.black, 0.06, Math.hypot(0.6, ROOF - LOW), 0.06, 0, (LOW + ROOF) / 2, CAB.z0 + 0.3)).rotation.x = Math.atan2(0.6, ROOF - LOW);
  }
  // aft bulkhead: glass panels either side of the open sliding door
  for (const s of [-1, 1]) {
    const w = CAB.x - 0.6;
    const g = box(M.glass, w, H - 0.2, 0.03, s * (0.6 + w / 2), DECK + (H - 0.2) / 2, CAB.z1);
    g.renderOrder = 2;
    add(g);
    add(box(M.chrome, 0.04, H - 0.2, 0.06, s * 0.6, DECK + (H - 0.2) / 2, CAB.z1));
    add(box(M.chrome, 0.04, H - 0.2, 0.06, s * CAB.x, DECK + (H - 0.2) / 2, CAB.z1));
  }
  add(box(M.gel, CAB.x * 2, 0.22, 0.1, 0, ROOF - 0.1, CAB.z1));
  add(box(M.chrome, CAB.x * 2, 0.03, 0.08, 0, DECK + 0.02, CAB.z1));
  // hardtop roof over the cabin and the cockpit, with pillars, a radar arch and down lights
  const RZ0 = CAB.z0 + 0.5, RZ1 = 6.0;
  const roof = cushion(M.gel, 3.9, 0.14, RZ1 - RZ0, 0.35);
  roof.position.set(0, ROOF, (RZ0 + RZ1) / 2);
  add(roof);
  add(box(M.wall, CAB.x * 2 - 0.1, 0.02, RZ1 - RZ0 - 0.2, 0, ROOF - 0.005, (RZ0 + RZ1) / 2));
  for (const s of [-1, 1]) {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, H, 12), M.chrome);
    p.position.set(s * 1.8, DECK + H / 2, 5.8);
    add(p);
    // black fascia along the roof edge makes the hardtop look thin
    add(box(M.black, 0.03, 0.09, RZ1 - RZ0 - 0.5, s * 1.955, ROOF + 0.06, (RZ0 + RZ1) / 2));
  }
  {
    // radar arch, tall enough to walk under on the flybridge
    const arch = tube(M.gel, [[-1.55, ROOF + 0.1, 2.65], [-1.5, ROOF + 1.5, 2.4], [-1.1, ROOF + 2.25, 2.15], [0, ROOF + 2.4, 2.05], [1.1, ROOF + 2.25, 2.15], [1.5, ROOF + 1.5, 2.4], [1.55, ROOF + 0.1, 2.65]], 0.1);
    add(arch);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 24), M.gel);
    dome.position.set(0, ROOF + 2.62, 2.0);
    add(dome);
    const bar = box(M.black, 1.3, 0.06, 0.1, 0, ROOF + 2.8, 2.0);
    add(bar);
    G.userData.radar = bar;
    for (const s of [-1, 1]) {
      const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 1.6, 6), M.gel);
      ant.position.set(s * 1.1, ROOF + 2.9, 2.1);
      ant.rotation.z = s * 0.12;
      add(ant);
    }
  }
  // stern flag
  {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.3, 6), M.chrome);
    pole.position.set(-1.55, DECK + 0.6, STERN - 0.05);
    pole.rotation.x = 0.35;
    add(pole);
    const fg = new THREE.PlaneGeometry(0.55, 0.36, 8, 1);
    fg.translate(0.275, 0, 0);
    const flag = new THREE.Mesh(fg, new THREE.MeshStandardMaterial({ color: '#1c2a4c', side: THREE.DoubleSide, roughness: 0.9 }));
    flag.position.set(-1.55, DECK + 1.05, STERN + 0.17);
    flag.rotation.y = Math.PI / 2;
    add(flag);
    G.userData.flag = flag;
  }

  // ---------------------------------------------------------------- rails
  {
    const pts = [];
    const sternRail = 8.45;
    const cw = yachtHalfW(sternRail) - 0.1;
    pts.push([0.7, 0, sternRail], [cw, 0, sternRail]);
    for (const [x, z] of deckOutline(0.1, 26)) if (z < sternRail - 0.3) pts.push([x, 0, z]);
    const port = deckOutline(0.1, 26).filter(([, z]) => z < sternRail - 0.3).reverse().slice(1).map(([x, z]) => [-x, 0, z]);
    pts.push(...port, [-cw, 0, sternRail], [-0.7, 0, sternRail]);
    const clean = pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[2] - pts[i - 1][2]) > 0.05);
    for (const h of [0.82, 0.42]) add(tube(M.chrome, clean.map(([x, , z]) => [x, yachtDeckY(z) + h, z]), h > 0.5 ? 0.022 : 0.012));
    // stanchions every ~1.4 m
    let acc = 0;
    for (let i = 1; i < clean.length; i++) {
      acc += Math.hypot(clean[i][0] - clean[i - 1][0], clean[i][2] - clean[i - 1][2]);
      if (acc > 1.4 || i === clean.length - 1) {
        acc = 0;
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.82, 8), M.chrome);
        p.position.set(clean[i][0], yachtDeckY(clean[i][2]) + 0.41, clean[i][2]);
        add(p);
      }
    }
    const p0 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.82, 8), M.chrome);
    p0.position.set(0.7, DECK + 0.41, sternRail);
    add(p0);
    // rod holders with rods on the stern corners
    for (const s of [-1, 1]) {
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.32, 10, 1, true), M.chrome);
      h.position.set(s * 1.9, DECK + 0.75, 8.2);
      h.rotation.x = 0.35;
      add(h);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.018, 2.6, 6), M.black);
      rod.position.set(s * 1.9, DECK + 2.0, 8.66);
      rod.rotation.x = 0.35;
      add(rod);
      const reel = box(M.gold, 0.08, 0.1, 0.1, s * 1.9 + s * 0.06, DECK + 1.1, 8.33);
      add(reel);
    }
  }

  // ---------------------------------------------------------------- bow sunpads
  {
    const z0 = -7.05, z1 = -4.55;
    const base = new THREE.Shape();
    const steps = 10;
    base.moveTo(padHalf(z1), -z1);
    for (let i = 1; i <= steps; i++) { const z = z1 + (z0 - z1) * (i / steps); base.lineTo(padHalf(z), -z); }
    for (let i = steps; i >= 0; i--) { const z = z1 + (z0 - z1) * (i / steps); base.lineTo(-padHalf(z), -z); }
    const bg = new THREE.ExtrudeGeometry(base, { depth: 0.28, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 2 });
    bg.rotateX(-Math.PI / 2);
    const b = new THREE.Mesh(bg, M.gel);
    b.position.y = DECK;
    add(b);
    // two cushions side by side with navy piping, and pillows against the windshield
    for (const s of [-1, 1]) {
      const w = padHalf(-5.8) - 0.08;
      const c = cushion(M.cushion, w, 0.17, 2.3, 0.1);
      c.position.set(s * (w / 2 + 0.03), DECK + 0.31, -5.8);
      add(c);
      const pipe = tube(M.navy, [[s * 0.06, 0, -4.66], [s * (w - 0.04), 0, -4.66], [s * (w + 0.01), 0, -5.8], [s * (w - 0.15), 0, -6.94], [s * 0.06, 0, -6.94]].map(([x, , z]) => [x, DECK + 0.42, z]), 0.018);
      add(pipe);
      const pillow = cushion(M.navy, 0.7, 0.16, 0.42, 0.08);
      pillow.position.set(s * 0.6, DECK + 0.47, -4.85);
      pillow.rotation.x = -0.9;
      add(pillow);
      const towel = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.5, 14), new THREE.MeshStandardMaterial({ color: s > 0 ? '#e9eef4' : '#2c4a7a', roughness: 1 }));
      // rolled along the outer edge, beside the hips: across the pad it lay under the sunbather's knees
      towel.rotation.x = Math.PI / 2;
      towel.position.set(s * 1.12, DECK + 0.57, -5.6);
      add(towel);
    }
    // windlass and anchor at the bow
    add(box(M.chrome, 0.3, 0.16, 0.36, 0, yachtDeckY(-7.7) + 0.08, -7.7));
    const roller = box(M.chrome, 0.16, 0.1, 0.8, 0, yachtDeckY(-8.9) + 0.02, -8.9);
    add(roller);
  }

  // ---------------------------------------------------------------- bedroom (forward)
  {
    // carpet
    add(box(M.rug, CAB.x * 2 - 0.12, 0.02, PART_Z - CAB.z0 - 0.1, 0, DECK + 0.015, (CAB.z0 + PART_Z) / 2));
    // double bed: walnut base, mattress, duvet, pillows, a throw and a padded headboard
    const bz = -3.05;
    add(box(M.walnut, 1.62, 0.32, 2.12, 0, DECK + 0.16, bz));
    const mat = cushion(M.linen, 1.52, 0.24, 2.0, 0.08);
    mat.position.set(0, DECK + 0.32, bz);
    add(mat);
    const duvet = cushion(new THREE.MeshStandardMaterial({ color: '#f6f3ec', roughness: 1 }), 1.6, 0.1, 1.45, 0.06);
    duvet.position.set(0, DECK + 0.52, bz + 0.3);
    add(duvet);
    const thr = cushion(M.navy, 1.64, 0.06, 0.5, 0.04);
    thr.position.set(0, DECK + 0.6, bz + 0.68);
    add(thr);
    const stripe = box(M.gold, 1.65, 0.015, 0.05, 0, DECK + 0.665, bz + 0.5);
    add(stripe);
    for (const s of [-1, 1]) {
      const p = cushion(M.linen, 0.62, 0.16, 0.38, 0.08);
      p.position.set(s * 0.37, DECK + 0.54, bz - 0.72);
      p.rotation.x = -0.35;
      add(p);
      const p2 = cushion(M.navy, 0.46, 0.13, 0.3, 0.06);
      p2.position.set(s * 0.3, DECK + 0.58, bz - 0.5);
      p2.rotation.x = -0.6;
      add(p2);
    }
    const head = cushion(M.leather, 1.9, 0.12, 1.0, 0.1);
    head.rotation.x = Math.PI / 2;
    head.position.set(0, DECK + 0.85, CAB.z0 + 0.04);
    add(head);
    // nightstands with lamps
    for (const s of [-1, 1]) {
      add(box(M.walnut, 0.46, 0.44, 0.6, s * 1.16, DECK + 0.22, -3.88));
      add(box(M.gold, 0.3, 0.015, 0.012, s * 1.16, DECK + 0.3, -3.575));
      add(box(M.gold, 0.06, 0.2, 0.06, s * 1.16, DECK + 0.54, -3.9));
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.2, 18, 1, true), M.lamp);
      shade.position.set(s * 1.16, DECK + 0.74, -3.9);
      add(shade);
    }
    // paintings on the bedroom side of the partition
    for (const s of [-1, 1]) {
      const art = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.52), new THREE.MeshStandardMaterial({ map: artTexture(s > 0 ? 5 : 9), roughness: 0.6 }));
      art.position.set(s * 1.05, DECK + 1.45, PART_Z - 0.06);
      art.rotation.y = Math.PI;
      add(art);
    }
    // wardrobe against the windshield wall? keep the view open: a low bench at the foot of the bed
  }
  // partition wall with a doorway
  for (const s of [-1, 1]) {
    const w = CAB.x - 0.45;
    add(box(M.walnut, w, H, 0.08, s * (0.45 + w / 2), DECK + H / 2, PART_Z));
  }
  add(box(M.walnut, 0.9, H - 2.0, 0.08, 0, ROOF - (H - 2.0) / 2, PART_Z));
  add(box(M.gold, 0.9, 0.025, 0.1, 0, DECK + 2.0, PART_Z));

  // ---------------------------------------------------------------- salon (aft)
  {
    add(box(M.rug, 1.9, 0.02, 2.6, -0.4, DECK + 0.015, 1.45));
    // sofa along the port wall
    add(box(M.walnut, 0.55, 0.2, 3.1, -1.32, DECK + 0.1, 1.45));
    const seat = cushion(M.leather, 0.55, 0.2, 3.0, 0.08);
    seat.position.set(-1.32, DECK + 0.2, 1.45);
    add(seat);
    const back = cushion(M.leather, 0.6, 0.18, 3.0, 0.08);
    back.rotation.z = -Math.PI / 2 + 0.2;
    back.position.set(-1.58, DECK + 0.75, 1.45);
    add(back);
    for (const z of [0.4, 1.4, 2.4]) {
      const p = cushion(z === 1.4 ? M.navy : M.linen, 0.4, 0.12, 0.4, 0.07);
      p.rotation.z = -Math.PI / 2 + 0.3;
      p.position.set(-1.38, DECK + 0.72, z);
      add(p);
    }
    // coffee table, with a vase of flowers
    add(box(M.walnut, 0.48, 0.04, 1.5, -0.62, DECK + 0.45, 1.45));
    add(box(M.chrome, 0.06, 0.42, 0.06, -0.62, DECK + 0.22, 1.0));
    add(box(M.chrome, 0.06, 0.42, 0.06, -0.62, DECK + 0.22, 1.9));
    const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.22, 16), M.marble);
    vase.position.set(-0.62, DECK + 0.58, 1.6);
    add(vase);
    for (let i = 0; i < 5; i++) {
      const f = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshStandardMaterial({ color: i % 2 ? '#f4f0ff' : '#ffd0dc', roughness: 0.8 }));
      f.position.set(-0.62 + Math.cos(i * 1.3) * 0.06, DECK + 0.76 + (i % 3) * 0.03, 1.6 + Math.sin(i * 1.3) * 0.06);
      add(f);
    }
    // galley counter with a marble top, sink and two stools
    add(box(M.walnut, 0.55, 0.88, 1.85, 1.32, DECK + 0.44, 2.375));
    add(box(M.marble, 0.6, 0.04, 1.9, 1.31, DECK + 0.9, 2.375));
    add(box(M.chrome, 0.32, 0.01, 0.4, 1.32, DECK + 0.925, 1.85));
    const tap = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.012, 6, 12, Math.PI), M.chrome);
    tap.position.set(1.48, DECK + 1.0, 1.85); tap.rotation.y = Math.PI / 2;
    add(tap);
    for (const [k, z] of [[0, 2.75], [1, 3.0]]) {
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.28, 10), new THREE.MeshStandardMaterial({ color: k ? '#2a4a24' : '#5a1220', roughness: 0.15, metalness: 0.2 }));
      bottle.position.set(1.42, DECK + 1.06, z);
      add(bottle);
    }
    // a TV on the partition, facing aft
    add(box(M.black, 1.0, 0.58, 0.04, -1.0, DECK + 1.45, PART_Z + 0.07));
  }
  buildShowerRoom(G, M, add);
  buildFlybridge(G, M, add);
  // down lights in the ceiling (cabin and cockpit)
  for (const [x, z] of [[0, -3], [0, -1.6], [-0.7, 0.4], [0.7, 0.4], [-0.7, 2.4], [0.7, 2.4], [-1.1, 4.6], [1.1, 4.6], [-1.1, 6.0], [1.1, 6.0]]) {
    const d = new THREE.Mesh(new THREE.CircleGeometry(0.07, 16), M.led);
    d.rotation.x = Math.PI / 2;
    d.position.set(x, ROOF - 0.02, z);
    add(d);
  }

  // ---------------------------------------------------------------- cockpit (stern)
  {
    add(box(M.gel, 0.75, 0.42, 2.7, -2.0, DECK + 0.21, 5.95));
    const seat = cushion(M.cushion, 0.7, 0.14, 2.6, 0.07);
    seat.position.set(-2.0, DECK + 0.42, 5.95);
    add(seat);
    const back = cushion(M.cushion, 0.42, 0.12, 2.6, 0.07);
    back.rotation.z = Math.PI / 2 - 0.25;
    back.position.set(-2.24, DECK + 0.85, 5.95);
    add(back);
    for (const z of [4.9, 6.9]) {
      const p = cushion(M.navy, 0.36, 0.11, 0.36, 0.06);
      p.rotation.z = Math.PI / 2 - 0.3;
      p.position.set(-2.1, DECK + 0.8, z);
      add(p);
    }
    // teak table on a chrome pedestal, with champagne in an ice bucket
    // glossy white marble top on a dark walnut rim, so it stands out from the teak deck
    add(box(M.walnut, 0.74, 0.045, 1.74, -1.1, DECK + 0.695, 5.75));
    add(box(M.marble, 0.7, 0.02, 1.7, -1.1, DECK + 0.725, 5.75));
    add(box(M.chrome, 0.1, 0.68, 0.1, -1.1, DECK + 0.34, 5.75));
    const ice = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.22, 16, 1, true), M.chrome);
    ice.position.set(-1.1, DECK + 0.84, 5.4);
    add(ice);
    const champ = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.045, 0.32, 10), new THREE.MeshStandardMaterial({ color: '#13301c', roughness: 0.1, metalness: 0.3 }));
    champ.position.set(-1.1, DECK + 0.95, 5.4); champ.rotation.z = 0.25;
    add(champ);
    add(box(M.gold, 0.06, 0.06, 0.06, -1.06, DECK + 1.12, 5.4));
    // two teak dining chairs across the table from the sofa: slatted back, cushion, chrome legs
    for (const z of DINE_Z) {
      const cx = -0.3;
      add(box(M.teak, 0.42, 0.035, 0.42, cx, DECK + 0.46, z));
      const cu = cushion(M.cushion, 0.4, 0.06, 0.4, 0.03);
      cu.position.set(cx - 0.005, DECK + 0.505, z);
      add(cu);
      for (const [dx, dz] of [[-0.18, -0.18], [-0.18, 0.18], [0.18, -0.18], [0.18, 0.18]]) add(box(M.chrome, 0.025, 0.46, 0.025, cx + dx, DECK + 0.23, z + dz));
      // back on the far side from the table, leaning back a little
      const back = new THREE.Group();
      back.position.set(cx + 0.2, DECK + 0.48, z);
      back.rotation.z = -0.12;
      for (const [y, hgt] of [[0.18, 0.07], [0.3, 0.07], [0.42, 0.08]]) back.add(box(M.teak, 0.025, hgt, 0.4, 0, y, 0));
      for (const dz of [-0.18, 0.18]) back.add(box(M.chrome, 0.022, 0.48, 0.022, 0, 0.24, dz));
      add(back);
    }
    for (const z of [5.9, 6.2]) {
      const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.02, 0.14, 10, 1, true), M.glass);
      gl.position.set(-1.0, DECK + 0.8, z);
      add(gl);
    }
  }

  // ---------------------------------------------------------------- lights
  const light = new THREE.PointLight('#ffcf9a', 0, 9, 1.6);
  light.position.set(0, ROOF - 0.35, -1.2);
  add(light);
  // courtesy strip lights along the cabin base and blue underwater lights on the transom
  const strips = [];
  for (const s of [-1, 1]) strips.push(add(box(M.led, 0.02, 0.02, len - 0.6, s * (CAB.x + 0.05), DECK + 0.06, zc + 0.3)));
  for (const x of [-1.4, -0.5, 0.5, 1.4]) {
    const u = new THREE.Mesh(new THREE.CircleGeometry(0.09, 14), M.blue);
    u.position.set(x * 0.8, 0.28, STERN + 0.015);
    add(u);
  }

  G.traverse((o) => { if (o.isMesh) { o.castShadow = !o.material.transparent; o.receiveShadow = true; } });
  G.userData.update = (night, t) => {
    light.intensity = 2.5 + night * 14;
    M.lamp.emissiveIntensity = 0.35 + night * 2.2;
    M.led.color.setScalar(0.55 + night * 0.45);
    M.blue.color.set('#3aa8ff').multiplyScalar(0.25 + night * 0.9);
    for (const st of strips) st.visible = night > 0.2;
    if (G.userData.radar) G.userData.radar.rotation.y = t * 1.6;
    if (G.userData.flag) G.userData.flag.rotation.y = Math.PI / 2 + Math.sin(t * 2.3) * 0.18;
    G.userData.showerTick(t);
  };
  return G;
}

// ------------------------------------------------------------------ flybridge (helm on top of the hardtop)
function buildFlybridge(G, M, add) {
  // teak floor, helm console with displays, raked smoked windscreen, wheel, throttles, captain's seat
  add(box(M.teak, 3.6, 0.012, 8.95, 0, RT + 0.006, 1.35)); // teak over the whole hardtop, rail to rail
  add(box(M.gel, 1.6, 0.95, 0.55, 0, RT + 0.475, -2.15));
  const dash = box(M.black, 1.5, 0.04, 0.5, 0, RT + 1.0, -2.05);
  dash.rotation.x = 0.35;
  add(dash);
  const screenM = new THREE.MeshBasicMaterial({ color: '#1f4f7a' });
  for (const x of [-0.42, 0.42]) {
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.26), screenM);
    sc.position.set(x, RT + 1.04, -1.98); sc.rotation.x = -1.2;
    add(sc);
  }
  G.userData.helmScreen = screenM;
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 0.5), M.glass);
  ws.position.set(0, RT + 1.2, -2.45); ws.rotation.x = 0.45; ws.renderOrder = 2;
  add(ws);
  add(box(M.chrome, 1.8, 0.02, 0.03, 0, RT + 1.42, -2.35));
  const wheel = new THREE.Group();
  wheel.add(new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.022, 10, 32), M.black));
  for (let k = 0; k < 3; k++) {
    const sp = box(M.chrome, 0.2, 0.025, 0.02, 0, 0, 0);
    sp.geometry.translate(0.1, 0, 0);
    sp.rotation.z = Math.PI / 2 + k * (Math.PI * 2 / 3);
    wheel.add(sp);
  }
  wheel.add(new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.06, 14).rotateX(Math.PI / 2), M.chrome));
  wheel.position.set(0, RT + 1.08, -1.78);
  wheel.rotation.x = -0.55;
  add(wheel);
  G.userData.wheel = wheel;
  for (const x of [0.5, 0.58]) {
    const lever = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.2, 8), M.chrome);
    lever.position.set(x, RT + 1.12, -1.95); lever.rotation.x = -0.4;
    add(lever);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), M.black);
    knob.position.set(x, RT + 1.21, -1.91);
    add(knob);
  }
  G.userData.throttle = add(new THREE.Group());
  // captain's seat (bolster) behind the helm
  add(box(M.chrome, 0.08, 0.55, 0.08, 0, RT + 0.27, -0.75));
  const seat = cushion(M.cushion, 0.62, 0.14, 0.5, 0.08);
  seat.position.set(0, RT + 0.55, -0.75);
  add(seat);
  const back = cushion(M.cushion, 0.62, 0.12, 0.5, 0.08);
  back.rotation.x = Math.PI / 2 - 0.2; back.position.set(0, RT + 0.95, -0.5);
  add(back);
  // lounge aft of the helm
  const sofa = cushion(M.cushion, 0.6, 0.18, 1.9, 0.08);
  sofa.position.set(-1.35, RT + 0.3, 0.6);
  add(sofa);
  add(box(M.gel, 0.62, 0.3, 1.9, -1.35, RT + 0.15, 0.6));
  for (const z of [0, 1.1]) {
    const pl = cushion(M.navy, 0.36, 0.11, 0.36, 0.06);
    pl.rotation.z = Math.PI / 2 - 0.3; pl.position.set(-1.55, RT + 0.62, z);
    add(pl);
  }
  // flybridge rail with an opening for the ladder
  const ry = RT + 0.85, xs = 1.85, z0 = -3.3, z1 = 5.8;
  add(tube(M.chrome, [[0.55, ry, z1], [-xs, ry, z1], [-xs, ry, z0 + 0.3], [-xs + 0.4, ry, z0], [xs - 0.4, ry, z0], [xs, ry, z0 + 0.3], [xs, ry, z1], [1.25, ry, z1]], 0.02));
  for (const [x, z] of [[-xs, z1], [-xs, 3], [-xs, 0.5], [-xs, -2], [xs, -2], [xs, 0.5], [xs, 3], [xs, z1], [0.55, z1], [1.25, z1]]) {
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.85, 8), M.chrome);
    st.position.set(x, RT + 0.425, z);
    add(st);
  }
  // ladder from the cockpit up to the flybridge
  const bottom = new THREE.Vector3(0, DECK, 6.6), top = new THREE.Vector3(0, RT + 0.9, 5.95);
  for (const x of [0.65, 1.15]) add(tube(M.chrome, [[x, bottom.y, bottom.z], [x, top.y, top.z]], 0.022));
  for (let k = 1; k <= 7; k++) {
    const u = k / 8;
    add(box(M.teak, 0.48, 0.035, 0.14, 0.9, bottom.y + (top.y - bottom.y) * u, bottom.z + (top.z - bottom.z) * u));
  }
}

/** foam wake drawn on the water behind a moving yacht (added to the scene, not to the yacht) */
export function buildWake() {
  const tex = canvasTex(256, 1024, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    const r = rand(7);
    // churned centre strip right behind the stern, spreading and fading
    for (let i = 0; i < 2600; i++) {
      const v = Math.pow(r(), 1.4), spread = 0.1 + v * 0.5;
      const x = W / 2 + (r() - 0.5) * W * spread * (0.4 + r() * 0.6);
      const a = (1 - v) * (0.25 + r() * 0.5);
      g.fillStyle = `rgba(255,255,255,${a})`;
      g.beginPath(); g.arc(x, v * H, 1 + r() * 4 * (1 - v * 0.5), 0, Math.PI * 2); g.fill();
    }
    // the two diverging wake lines
    for (const sd of [-1, 1]) {
      for (let i = 0; i < 900; i++) {
        const v = r();
        const x = W / 2 + sd * (W * 0.08 + v * W * 0.4) + (r() - 0.5) * 8;
        g.fillStyle = `rgba(255,255,255,${(1 - v) * (0.2 + r() * 0.4)})`;
        g.beginPath(); g.arc(x, v * H, 1 + r() * 2.5, 0, Math.PI * 2); g.fill();
      }
    }
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 }));
  m.geometry.rotateX(-Math.PI / 2);
  m.geometry.translate(0, 0, 0.5); // grows backward from its origin (at the stern)
  m.renderOrder = 3;
  m.frustumCulled = false;
  return m;
}

// ------------------------------------------------------------------ shower room
function marbleTexture() {
  const r = rand(23);
  const t = canvasTex(512, 512, (g, W, H) => {
    g.fillStyle = '#f1efea'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(200,195,188,${r() * 0.12})`; g.fillRect(r() * W, r() * H, 6 + r() * 20, 6 + r() * 20); }
    for (let i = 0; i < 14; i++) {
      g.strokeStyle = `rgba(105,100,110,${0.35 + r() * 0.4})`;
      g.lineWidth = 0.6 + r() * 1.8;
      let x = r() * W, y = r() * H;
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 8; k++) { x += (r() - 0.3) * 90; y += (r() - 0.5) * 90; g.lineTo(x, y); }
      g.stroke();
    }
    g.fillStyle = 'rgba(140,134,128,.95)'; // grout between the large tiles
    for (let k = 0; k <= 2; k++) { g.fillRect(k * W / 2 - 1, 0, 3, H); g.fillRect(0, k * H / 2 - 1, W, 3); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function buildShowerRoom(G, M, add) {
  const B = BATH, D = DECK, top = DECK + 2.15 - 0.02, h = top - D;
  const tile = new THREE.MeshStandardMaterial({ map: marbleTexture(), color: '#bdb8af', roughness: 0.22, metalness: 0.05 });
  const zc = (B.z0 + B.z1) / 2, zl = B.z1 - B.z0, xc = (B.x0 + B.x1) / 2, xl = B.x1 - B.x0;
  // inboard wall: walnut outside, marble inside, with the doorway
  const seg = (za, zb) => {
    add(box(M.walnut, 0.05, h, zb - za, B.x0 - 0.025, D + h / 2, (za + zb) / 2));
    add(box(tile, 0.02, h, zb - za, B.x0 + 0.01, D + h / 2, (za + zb) / 2));
  };
  seg(B.z0, B.door0); seg(B.door1, B.z1);
  add(box(M.walnut, 0.06, h - 2.0, B.door1 - B.door0, B.x0 - 0.02, top - (h - 2.0) / 2, (B.door0 + B.door1) / 2));
  add(box(M.chrome, 0.07, 0.02, B.door1 - B.door0, B.x0, D + 2.0, (B.door0 + B.door1) / 2));
  // aft wall, partition lining, and frosted glass over the cabin window for privacy
  add(box(M.walnut, xl, h, 0.05, xc, D + h / 2, B.z1 + 0.025));
  add(box(tile, xl - 0.04, h, 0.02, xc, D + h / 2, B.z1 - 0.01));
  add(box(tile, xl - 0.04, h, 0.02, xc, D + h / 2, B.z0 + 0.05));
  add(box(tile, 0.02, h, zl - 0.1, B.x1 - 0.06, D + h / 2, zc));
  const frost = new THREE.MeshPhysicalMaterial({ color: '#eef3f6', roughness: 0.55, transmission: 0, transparent: true, opacity: 0.85 });
  // frosted porthole window over the shower only (the vanity wall keeps the mirror)
  add(box(frost, 0.02, 1.0, 0.25 - B.z0 - 0.05, B.x1 - 0.075, D + 1.45, (0.25 + B.z0 + 0.05) / 2));
  // floor: stone with a teak grate in the shower
  add(box(tile, xl - 0.04, 0.02, zl - 0.06, xc, D + 0.012, zc));
  for (let i = 0; i < 7; i++) add(box(M.teak, 0.06, 0.03, 0.8, 0.86 + i * 0.1, D + 0.03, -0.25));
  // glass screen between the shower and the vanity, chrome rail on top
  const glass = box(M.glass, xl - 0.55, 1.9, 0.015, (B.x0 + 0.55 + B.x1) / 2 - 0.02, D + 0.97, 0.27);
  glass.renderOrder = 2;
  add(glass);
  add(box(M.chrome, xl - 0.55, 0.02, 0.025, (B.x0 + 0.55 + B.x1) / 2 - 0.02, D + 1.93, 0.27));
  // rain shower head on an arm from the hull side, mixer and hand shower
  const headY = top - 0.28, headX = 1.1, headZ = -0.22;
  const head = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.025, 28), M.chrome);
  head.position.set(headX, headY, headZ);
  add(head);
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, B.x1 - headX - 0.06, 8), M.chrome);
  arm.rotation.z = Math.PI / 2;
  arm.position.set((headX + B.x1 - 0.06) / 2, headY + 0.03, headZ);
  add(arm);
  add(box(M.chrome, 0.04, 0.16, 0.16, B.x1 - 0.09, D + 1.1, -0.35));
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 14), M.chrome);
  knob.rotation.z = Math.PI / 2; knob.position.set(B.x1 - 0.13, D + 1.1, -0.35);
  add(knob);
  const hand = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.03, 0.24, 10), M.chrome);
  hand.position.set(B.x1 - 0.1, D + 1.4, -0.08);
  add(hand);
  // niche shelf with bottles
  add(box(M.walnut, 0.12, 0.02, 0.4, B.x1 - 0.12, D + 1.25, -0.5));
  for (const [i, c] of [['0', '#e8e2d4'], ['1', '#2c3e5c'], ['2', '#c9a24a']]) {
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.17, 10), new THREE.MeshStandardMaterial({ color: c, roughness: 0.3 }));
    b.position.set(B.x1 - 0.12, D + 1.345, -0.62 + +i * 0.11);
    add(b);
  }
  // vanity: walnut cabinet, marble top, vessel basin, tall tap, backlit mirror, towels
  add(box(M.walnut, 0.33, 0.78, 0.75, 1.42, D + 0.39, 0.83));
  add(box(M.marble, 0.36, 0.035, 0.78, 1.415, D + 0.8, 0.83));
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.09, 0.12, 24, 1, true), M.marble);
  bowl.material = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.1, clearcoat: 1, side: THREE.DoubleSide });
  bowl.position.set(1.4, D + 0.88, 0.8);
  add(bowl);
  const spout = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.01, 6, 12, Math.PI), M.chrome);
  spout.position.set(1.52, D + 0.95, 0.8); spout.rotation.y = Math.PI / 2;
  add(spout);
  // a real mirror: the room (and whoever stands at the basin) rendered from the mirrored eye. It is
  // only re-rendered while someone is close enough to look into it (main.js decides, see userData)
  const mirror = new Reflector(new THREE.PlaneGeometry(0.6, 0.8), { textureWidth: 384, textureHeight: 512, color: 0xd8dcdc, multisample: 0 });
  mirror.position.set(B.x1 - 0.095, D + 1.5, 0.83); mirror.rotation.y = -Math.PI / 2;
  mirror.userData.isMirror = true;
  const reflect = mirror.onBeforeRender;
  mirror.userData.live = () => true;
  mirror.onBeforeRender = function (renderer, scene, camera) {
    if (!mirror.userData.live(camera)) return;
    mirror.userData.before?.();
    reflect.call(this, renderer, scene, camera);
    mirror.userData.after?.();
  };
  add(mirror);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(0.66, 0.86), M.led);
  glow.position.set(B.x1 - 0.088, D + 1.5, 0.83); glow.rotation.y = -Math.PI / 2;
  add(glow);
  const towel = new THREE.MeshStandardMaterial({ color: '#f6f3ec', roughness: 1 });
  add(box(towel, 0.05, 0.5, 0.36, B.x0 + 0.05, D + 1.25, 0.15));
  add(box(M.navy, 0.055, 0.08, 0.36, B.x0 + 0.05, D + 1.1, 0.15));
  add(box(M.chrome, 0.03, 0.03, 0.42, B.x0 + 0.06, D + 1.5, 0.15));
  const rolled = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.3, 12), towel);
  rolled.rotation.z = Math.PI / 2; rolled.position.set(1.42, D + 0.88, 1.08);
  add(rolled);

  // running water: drops falling from the rain head, only while showering
  const N = 260, pos = new Float32Array(N * 6), seed = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * 0.14;
    seed[i * 3] = headX + Math.cos(a) * r; seed[i * 3 + 1] = Math.random(); seed[i * 3 + 2] = headZ + Math.sin(a) * r;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const water = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#5f9fd6', transparent: true, opacity: 0.8, depthWrite: false }));
  water.visible = false;
  water.frustumCulled = false;
  add(water);
  const fall = headY - D - 0.05;
  let on = false;
  G.userData.shower = (v) => { on = v; water.visible = v; };
  G.userData.showerTick = (t) => {
    if (!on) return;
    for (let i = 0; i < N; i++) {
      const u = (seed[i * 3 + 1] + t * 1.6) % 1; // 0 at the head .. 1 at the floor
      const spread = 1 + u * 0.35;
      const x = headX + (seed[i * 3] - headX) * spread, z = headZ + (seed[i * 3 + 2] - headZ) * spread, y = headY - 0.02 - u * fall;
      pos[i * 6] = x; pos[i * 6 + 1] = y; pos[i * 6 + 2] = z;
      pos[i * 6 + 3] = x; pos[i * 6 + 4] = Math.min(headY - 0.02, y + 0.14); pos[i * 6 + 5] = z;
    }
    g.attributes.position.needsUpdate = true;
  };
}

// stations the angler fishes from, in the local frame: [x, z, facing (local direction)]
export const YACHT_STATIONS = [
  { id: 'stern', name: '선미', x: 0, z: 7.6, face: 0 },          // facing +z (aft)
  { id: 'bow', name: '뱃머리', x: 0, z: -7.4, face: Math.PI },    // facing -z (forward)
  { id: 'stbd', name: '우현', x: 1.98, z: 1.5, face: Math.PI / 2 },
  { id: 'port', name: '좌현', x: -1.98, z: 1.5, face: -Math.PI / 2 },
];
