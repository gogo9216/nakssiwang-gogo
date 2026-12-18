// Aquarium decorations sold in the shop. Each object is built procedurally, sits on the substrate at
// its own spot (clear of the rocks and driftwood), and some of them move: the treasure chest opens and
// lets out a burst of bubbles, the diver breathes, the air curtain bubbles all the time.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { aquaPatch } from './aquashader.js';

/** shop catalogue: objects plus three 'theme' items that change the tank itself */
export const DECOR = [
  { id: 'chest', icon: '💰', name: '보물상자', price: 1600, desc: '가끔 뚜껑이 열리며 공기방울이 뿜어져 나와요. 안에는 금화가 반짝!' },
  { id: 'castle', icon: '🏰', name: '바위 성', price: 2400, desc: '탑 세 개와 성문이 있는 돌 성. 작은 물고기가 성문을 드나들어요' },
  { id: 'wreck', icon: '⛵', name: '침몰선', price: 5000, desc: '이끼 낀 난파선. 부러진 돛대와 드러난 늑골' },
  { id: 'amphora', icon: '🏺', name: '고대 항아리', price: 1200, desc: '반쯤 모래에 묻힌 테라코타 항아리' },
  { id: 'diver', icon: '🤿', name: '잠수부 인형', price: 3000, desc: '황동 헬멧 잠수부. 헬멧에서 숨쉬듯 기포가 올라와요' },
  { id: 'coral', icon: '🪸', name: '산호와 조개', price: 1800, desc: '가지 산호, 뇌 산호, 가리비 껍데기 세트' },
  { id: 'arch', icon: '🌉', name: '돌 아치', price: 1400, desc: '물고기가 지나다니는 자연석 아치' },
  { id: 'curtain', icon: '🫧', name: '기포 커튼', price: 1000, desc: '뒤쪽 바닥에서 기포가 커튼처럼 올라와요' },
  { id: 'led_moon', icon: '🌙', name: '달빛 LED', price: 2000, theme: true, desc: '조명을 푸른 달빛으로 바꿔요' },
  { id: 'sand_black', icon: '⬛', name: '흑사 바닥재', price: 1400, theme: true, desc: '바닥 모래를 검은 화산사로 바꿔요. 물고기 색이 더 돋보여요' },
  { id: 'bg_ocean', icon: '🌊', name: '심해 배경 필름', price: 1600, theme: true, desc: '뒷면을 깊은 바다 그림으로 바꿔요' },
];
export const decorById = (id) => DECOR.find((d) => d.id === id);

const M = (o) => aquaPatch(new THREE.MeshStandardMaterial(o));
function shadowed(g) { g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } }); return g; }
/** displace a geometry's vertices with smooth pseudo-noise (rough stone) */
function roughen(g, amt, seed = 1) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = Math.sin(x * 37 + seed) * Math.sin(y * 41 + seed * 2) * Math.sin(z * 29 + seed * 3) + 0.5 * Math.sin(x * 83 + y * 61 + z * 47 + seed);
    const k = 1 + n * amt;
    p.setXYZ(i, x * k, y * (1 + n * amt * 0.5), z * k);
  }
  g.computeVertexNormals();
  return g;
}

// ------------------------------------------------------------------ objects
function chest(ctx) {
  const g = new THREE.Group();
  const wood = M({ map: ctx.barkMap, color: '#8a5a34', roughness: 0.8 });
  const metal = M({ color: '#c9a24a', roughness: 0.35, metalness: 0.85 });
  const gold = M({ color: '#ffd35a', roughness: 0.25, metalness: 1, emissive: '#6b4a00', emissiveIntensity: 0.35 });
  const W = 0.26, H = 0.13, D = 0.17;
  const box = new THREE.Mesh(new THREE.BoxGeometry(W, H, D), wood);
  box.position.y = H / 2;
  g.add(box);
  for (const x of [-W / 2 + 0.03, 0, W / 2 - 0.03]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.018, H + 0.004, D + 0.006), metal);
    b.position.set(x, H / 2, 0);
    g.add(b);
  }
  // coins heaped inside
  const coins = [];
  for (let i = 0; i < 26; i++) {
    const c = new THREE.CylinderGeometry(0.016, 0.016, 0.004, 12);
    c.rotateX((Math.random() - 0.5) * 1.2); c.rotateZ((Math.random() - 0.5) * 1.2);
    c.translate((Math.random() - 0.5) * (W - 0.05), H - 0.01 + Math.random() * 0.025, (Math.random() - 0.5) * (D - 0.05));
    coins.push(c);
  }
  g.add(new THREE.Mesh(mergeGeometries(coins), gold));
  // lid: half cylinder hinged at the back edge
  const hinge = new THREE.Group();
  hinge.position.set(0, H, -D / 2);
  g.add(hinge);
  const lidGeo = new THREE.CylinderGeometry(D / 2, D / 2, W, 16, 1, false, 0, Math.PI);
  lidGeo.rotateZ(Math.PI / 2);
  lidGeo.rotateX(-Math.PI / 2);
  lidGeo.translate(0, 0, D / 2);
  const lid = new THREE.Mesh(lidGeo, wood);
  hinge.add(lid);
  for (const x of [-W / 2 + 0.03, 0, W / 2 - 0.03]) {
    const bg = new THREE.TorusGeometry(D / 2 + 0.003, 0.008, 6, 16, Math.PI);
    bg.rotateY(Math.PI / 2);
    bg.translate(x, 0, D / 2);
    hinge.add(new THREE.Mesh(bg, metal));
  }
  const lock = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.04, 0.012), metal);
  lock.position.set(0, H - 0.01, D / 2 + 0.004);
  g.add(lock);
  let t = Math.random() * 6, burst = false;
  g.userData.update = (dt, A) => {
    t += dt;
    const cyc = t % 9; // opens every 9 s for about 3 s
    const open = cyc < 6 ? 0 : cyc < 6.6 ? (cyc - 6) / 0.6 : cyc < 8.2 ? 1 : 1 - (cyc - 8.2) / 0.8;
    hinge.rotation.x = -open * 1.05;
    if (open > 0.6 && !burst) { burst = true; A.emit(g.localToWorld(new THREE.Vector3(0, H + 0.05, 0)), 26, 0.08); }
    if (open === 0) burst = false;
    else if (open > 0.9 && Math.random() < dt * 8) A.emit(g.localToWorld(new THREE.Vector3((Math.random() - 0.5) * 0.15, H + 0.04, 0)), 1, 0.05);
  };
  return g;
}

function castle(ctx) {
  const g = new THREE.Group();
  const stone = M({ map: ctx.rockMap, normalMap: ctx.rockNormal, color: '#b4ab9c', roughness: 0.95 });
  const roof = M({ color: '#7a3a2c', roughness: 0.8 });
  const dark = M({ color: '#0d0f10', roughness: 1 });
  const parts = [];
  const tower = (x, z, r, h) => {
    parts.push(roughen(new THREE.CylinderGeometry(r * 0.92, r, h, 14, 6), 0.03, x * 10).translate(x, h / 2, z));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      parts.push(new THREE.BoxGeometry(r * 0.32, r * 0.32, r * 0.3).rotateY(-a).translate(x + Math.cos(a) * r * 0.85, h + r * 0.14, z + Math.sin(a) * r * 0.85));
    }
    const cone = new THREE.Mesh(new THREE.ConeGeometry(r * 1.1, r * 2.2, 14), roof);
    cone.position.set(x, h + r * 1.4, z);
    g.add(cone);
    for (let k = 0; k < 2; k++) {
      const w = new THREE.Mesh(new THREE.BoxGeometry(r * 0.22, r * 0.4, 0.02), dark);
      w.position.set(x, h * (0.45 + k * 0.3), z + r * 0.95);
      g.add(w);
    }
  };
  tower(-0.17, -0.02, 0.075, 0.42);
  tower(0.17, -0.02, 0.075, 0.36);
  tower(0, -0.12, 0.09, 0.55);
  // keep wall with battlements and a gate
  parts.push(roughen(new THREE.BoxGeometry(0.32, 0.22, 0.12, 8, 6, 3), 0.025, 3).translate(0, 0.11, 0.0));
  for (let i = 0; i < 6; i++) parts.push(new THREE.BoxGeometry(0.03, 0.03, 0.03).translate(-0.135 + i * 0.054, 0.235, 0.05));
  g.add(new THREE.Mesh(mergeGeometries(parts), stone));
  const gate = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.02, 14, 1, false, 0, Math.PI), dark);
  gate.rotation.set(Math.PI / 2, 0, Math.PI / 2);
  gate.position.set(0, 0.06, 0.062);
  gate.scale.set(1, 1, 1.4);
  const gateBox = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.07, 0.02), dark);
  gateBox.position.set(0, 0.035, 0.062);
  g.add(gate, gateBox);
  return g;
}

function wreck(ctx) {
  const g = new THREE.Group();
  const wood = M({ map: ctx.barkMap, color: '#6e5a44', roughness: 0.9 });
  const moss = M({ map: ctx.barkMap, color: '#4f6a3a', roughness: 1 });
  const L = 0.95, N = 20, R = 10;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const w = Math.pow(Math.sin(Math.PI * Math.min(0.97, Math.max(0.03, u * 0.92 + 0.04))), 0.6);
    for (let j = 0; j <= R; j++) {
      const a = Math.PI * (j / R);
      // a jagged broken edge at the stern
      const broken = u > 0.82 ? Math.max(0, Math.sin(j * 2.3) * 0.5 + 0.2) * (u - 0.82) * 4 : 0;
      pos.push((u - 0.5) * L, -Math.sin(a) * 0.17 * w + 0.17 - broken * 0.1, Math.cos(a) * 0.17 * w);
      uv.push(u * 4, j / R);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < R; j++) { const a = i * (R + 1) + j, b = a + R + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const hull = new THREE.BufferGeometry();
  hull.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  hull.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  hull.setIndex(idx);
  hull.computeVertexNormals();
  const hm = new THREE.Mesh(hull, M({ map: ctx.barkMap, color: '#6e5a44', roughness: 0.9, side: THREE.DoubleSide }));
  g.add(hm);
  // exposed ribs at the broken stern, deck beams, a snapped mast and its yard
  for (let k = 0; k < 4; k++) {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.012, 5, 12, Math.PI * (0.8 - k * 0.1)), wood);
    r.rotation.set(Math.PI, Math.PI / 2, 0);
    r.position.set(L * 0.36 + k * 0.05, 0.17, 0);
    g.add(r);
  }
  for (let k = 0; k < 5; k++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.015, 0.3), wood);
    b.position.set(-0.32 + k * 0.13, 0.16, 0);
    g.add(b);
  }
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.5, 8), wood);
  mast.position.set(-0.08, 0.38, 0.0);
  mast.rotation.z = 0.35;
  g.add(mast);
  const yard = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.34, 6), wood);
  yard.position.set(-0.16, 0.52, 0);
  yard.rotation.set(0.3, 0, 1.4);
  g.add(yard);
  const mossy = new THREE.Mesh(roughen(new THREE.SphereGeometry(0.09, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0.25, 4), moss);
  mossy.position.set(-0.3, 0.17, 0.05);
  mossy.scale.set(1.6, 0.4, 1.2);
  g.add(mossy);
  g.rotation.z = 0.14;
  g.userData.sink = 0.07;
  return g;
}

function amphora() {
  const g = new THREE.Group();
  const clay = M({ color: '#b5663e', roughness: 0.85 });
  const pts = [];
  const prof = [[0, 0], [0.035, 0.005], [0.07, 0.05], [0.1, 0.14], [0.105, 0.2], [0.09, 0.27], [0.05, 0.32], [0.035, 0.36], [0.034, 0.4], [0.045, 0.41], [0.04, 0.42], [0.028, 0.415]];
  for (const [r, y] of prof) pts.push(new THREE.Vector2(r, y));
  const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), clay);
  body.material.side = THREE.DoubleSide;
  g.add(body);
  for (const s of [-1, 1]) {
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.01, 6, 12, Math.PI * 1.1), clay);
    h.position.set(s * 0.045, 0.33, 0);
    h.rotation.z = s > 0 ? -0.6 : Math.PI + 0.6;
    g.add(h);
  }
  // lying on its side, half buried
  const wrap = new THREE.Group();
  g.rotation.z = 1.42;
  g.position.set(0.2, 0.05, 0);
  wrap.add(g);
  wrap.rotation.y = 0.5;
  wrap.userData.sink = 0.03;
  return wrap;
}

function diver(ctx) {
  const g = new THREE.Group();
  const brass = M({ color: '#c08a3e', roughness: 0.3, metalness: 0.9 });
  const suit = M({ map: ctx.barkMap, color: '#8d8a70', roughness: 0.9 });
  const glass = M({ color: '#10181c', roughness: 0.05, metalness: 0.2 });
  const boot = M({ color: '#2a2622', roughness: 0.6 });
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.11, 4, 12), suit);
  torso.position.y = 0.21;
  g.add(torso);
  for (const s of [-1, 1]) {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.1, 4, 8), suit);
    leg.position.set(s * 0.032, 0.085, 0);
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.03, 0.07), boot);
    b.position.set(s * 0.032, 0.015, 0.01);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.1, 4, 8), suit);
    arm.position.set(s * 0.08, 0.22, 0.02);
    arm.rotation.z = s * 0.35;
    arm.rotation.x = -0.4;
    g.add(leg, b, arm);
  }
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.075, 0.03, 16), brass);
  collar.position.y = 0.3;
  const helm = new THREE.Mesh(new THREE.SphereGeometry(0.07, 18, 14), brass);
  helm.position.y = 0.36;
  g.add(collar, helm);
  for (const [x, y, z] of [[0, 0.365, 0.066], [0.06, 0.36, 0.03], [-0.06, 0.36, 0.03]]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 14), glass);
    w.position.set(x, y, z);
    w.lookAt(new THREE.Vector3(x * 2, y, z * 2).add(new THREE.Vector3(0, 0, 0)));
    w.rotateX(Math.PI / 2);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.005, 6, 14), brass);
    rim.position.copy(w.position);
    rim.lookAt(x * 3, y, z * 3);
    g.add(w, rim);
  }
  // air hose
  const hose = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.4, -0.05), new THREE.Vector3(0, 0.46, -0.14), new THREE.Vector3(0.02, 0.3, -0.24), new THREE.Vector3(0.05, 0.02, -0.3),
  ]), 20, 0.008, 6), M({ color: '#3a3a36', roughness: 0.7 }));
  g.add(hose);
  let t = Math.random() * 3;
  g.userData.update = (dt, A) => {
    t += dt;
    if (t % 3.2 < 0.5 && Math.random() < dt * 14) A.emit(g.localToWorld(new THREE.Vector3(0, 0.43, 0)), 1, 0.01);
  };
  g.rotation.y = -0.4;
  return g;
}

function coral() {
  const g = new THREE.Group();
  const pink = M({ color: '#e27b62', roughness: 0.75 });
  const purple = M({ color: '#8e5aa8', roughness: 0.8 });
  const cream = M({ color: '#eadcc6', roughness: 0.5 });
  const branches = [];
  const grow = (p, dir, len, r, depth) => {
    const end = p.clone().addScaledVector(dir, len);
    const geo = new THREE.CylinderGeometry(r * 0.75, r, len, 7);
    geo.translate(0, len / 2, 0);
    geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir));
    geo.translate(p.x, p.y, p.z);
    branches.push(geo);
    const tip = new THREE.SphereGeometry(r * 0.78, 7, 5);
    tip.translate(end.x, end.y, end.z);
    branches.push(tip);
    if (depth <= 0) return;
    for (let k = 0; k < 2; k++) {
      const nd = dir.clone().add(new THREE.Vector3((Math.random() - 0.5) * 1.1, 0.35, (Math.random() - 0.5) * 1.1)).normalize();
      grow(end, nd, len * 0.78, r * 0.72, depth - 1);
    }
  };
  grow(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 1, 0), 0.1, 0.022, 3);
  grow(new THREE.Vector3(0.05, 0, 0.03), new THREE.Vector3(0.3, 1, 0.1).normalize(), 0.07, 0.016, 2);
  g.add(new THREE.Mesh(mergeGeometries(branches), pink));
  // brain coral
  const brainGeo = new THREE.SphereGeometry(0.08, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2);
  const p = brainGeo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + 0.06 * Math.sin(x * 90 + Math.sin(z * 60) * 2.5);
    p.setXYZ(i, x * k, y * k * 0.8, z * k);
  }
  brainGeo.computeVertexNormals();
  const brain = new THREE.Mesh(brainGeo, purple);
  brain.position.set(-0.13, 0, 0.04);
  g.add(brain);
  // scallop shells
  for (const [x, z, ry] of [[0.12, 0.08, 0.5], [0.02, 0.13, -0.8]]) {
    const sg = new THREE.SphereGeometry(0.035, 16, 6, 0, Math.PI, 0, Math.PI / 2);
    const sp = sg.attributes.position;
    for (let i = 0; i < sp.count; i++) {
      const sx = sp.getX(i), sz = sp.getZ(i);
      const a = Math.atan2(sz, sx);
      sp.setY(i, sp.getY(i) * 0.4 + Math.abs(Math.sin(a * 9)) * 0.003);
    }
    sg.computeVertexNormals();
    const sh = new THREE.Mesh(sg, cream);
    sh.position.set(x, 0.002, z);
    sh.rotation.y = ry;
    g.add(sh);
  }
  return g;
}

function arch(ctx) {
  const stone = M({ map: ctx.rockMap, normalMap: ctx.rockNormal, color: '#8f887c', roughness: 0.95 });
  const geo = roughen(new THREE.TorusGeometry(0.17, 0.055, 10, 22, Math.PI), 0.12, 7);
  geo.scale(1, 1.15, 0.9);
  const m = new THREE.Mesh(geo, stone);
  m.rotation.y = 0.25;
  const g = new THREE.Group();
  g.add(m);
  g.userData.sink = 0.03;
  return g;
}

function curtain() {
  const g = new THREE.Group();
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.1, 8), M({ color: '#3d4240', roughness: 0.95 }));
  bar.rotation.z = Math.PI / 2;
  bar.position.y = 0.012;
  g.add(bar);
  g.userData.update = (dt, A) => {
    const n = Math.random() < dt * 60 ? 1 : 0;
    for (let i = 0; i < n; i++) A.emit(g.localToWorld(new THREE.Vector3((Math.random() - 0.5) * 1.05, 0.02, 0)), 1, 0.005);
  };
  return g;
}

/** where each object stands in the tank (x, z, yaw, scale): clear of the hardscape and of each other */
const SPOTS = {
  chest: [-0.48, 0.5, 0.35, 1],
  castle: [-1.2, 0.3, 0.3, 1],
  wreck: [1.05, 0.25, -0.35, 1],
  amphora: [0.42, 0.56, 0, 1],
  diver: [1.75, 0.6, 0, 1],
  coral: [-1.8, 0.55, 0, 1],
  arch: [0.0, 0.66, 0, 1],
  curtain: [-0.75, -0.82, 0, 1],
};
const BUILD = { chest, castle, wreck, amphora, diver, coral, arch, curtain };

/** build a decoration object and stand it on the sand */
export function buildDecor(id, ctx) {
  const make = BUILD[id];
  if (!make) return null;
  const g = shadowed(make(ctx));
  const [x, z, ry, s] = SPOTS[id];
  const root = new THREE.Group();
  root.add(g);
  // stand on the lowest point under the footprint, slightly sunk in
  root.position.set(x, ctx.sandY(x, z) - (g.userData.sink || 0.01), z);
  root.rotation.y = ry;
  root.scale.setScalar(s);
  root.userData.update = g.userData.update;
  return root;
}
