// Small angler props with painted procedural textures: a galvanised steel bucket, a plastic tackle box
// and a picnic cooler. Each texture is drawn once on a canvas (colour + height + roughness) and cached.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
const cache = {};
const once = (k, fn) => cache[k] || (cache[k] = fn());

// smooth tileable value noise sampled per pixel (cheap hash lattice, wraps at `per` cells)
function noise2(seed) {
  const h = (x, y) => { let n = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0; n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
  return (x, y, px = 1e9, py = 1e9) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const w = (a, b) => h(((a % px) + px) % px, ((b % py) + py) % py);
    const a = w(xi, yi), b = w(xi + 1, yi), c = w(xi, yi + 1), d = w(xi + 1, yi + 1);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
}
function fbm(n, x, y, oct, px, py) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * n(x * f, y * f, px * f, py * f); a *= 0.5; f *= 2; }
  return s / (1 - Math.pow(0.5, oct));
}

function toTextures(W, H, col, hgt, rough, repeatU = 1) {
  const mk = (data, srgb) => {
    const c = canvas(W, H), g = c.getContext('2d'), img = g.createImageData(W, H);
    img.data.set(data); g.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping;
    t.repeat.set(repeatU, 1); t.anisotropy = 4;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  const gray = (arr) => { const o = new Uint8ClampedArray(W * H * 4); for (let i = 0; i < W * H; i++) { const v = Math.max(0, Math.min(255, arr[i] * 255)); o[i * 4] = o[i * 4 + 1] = o[i * 4 + 2] = v; o[i * 4 + 3] = 255; } return o; };
  return { map: mk(col, true), bumpMap: mk(gray(hgt), false), roughnessMap: mk(gray(rough), false) };
}

// ---------------------------------------------------------------- galvanised bucket
// u wraps around the bucket, v runs bottom (0) to top (1) — CylinderGeometry's layout
function bucketTextures() {
  const W = 1024, H = 320, r = rng(41), n = noise2(7), n2 = noise2(19);
  const col = new Uint8ClampedArray(W * H * 4), hgt = new Float32Array(W * H), rough = new Float32Array(W * H);
  // zinc spangle: jittered cells, each a crystal with its own brightness and a feathery grain direction
  const CX = 48, CY = 15, pts = [];
  for (let j = 0; j < CY; j++) for (let i = 0; i < CX; i++) pts.push([(i + r()) * W / CX, (j + r()) * H / CY, 0.75 + r() * 0.35, r() * Math.PI, r()]);
  const P = (i, j) => pts[((j + CY) % CY) * CX + ((i + CX) % CX)];
  for (let y = 0; y < H; y++) {
    const v = 1 - y / H; // canvas y=0 is the top of the bucket
    for (let x = 0; x < W; x++) {
      const ci = Math.floor(x * CX / W), cj = Math.floor(y * CY / H);
      let best = 1e9, second = 1e9, bp = null;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        const p = P(ci + di, cj + dj);
        let dx = x - p[0]; if (dx > W / 2) dx -= W; if (dx < -W / 2) dx += W;
        const dy = y - p[1], d = dx * dx + dy * dy;
        if (d < best) { second = best; best = d; bp = [p, dx, dy]; } else if (d < second) second = d;
      }
      const [p, dx, dy] = bp;
      const edge = Math.sqrt(second) - Math.sqrt(best); // distance to crystal boundary
      const grain = 0.5 + 0.5 * Math.sin((dx * Math.cos(p[3]) + dy * Math.sin(p[3])) * 0.9 + p[4] * 6);
      let m = p[2] * (0.94 + 0.06 * grain) * (edge < 1.2 ? 0.9 : 1);
      // rolled stiffening ribs and the rim fold
      const rib = (c, w) => Math.exp(-((v - c) * (v - c)) / (w * w));
      const ribs = rib(0.33, 0.018) + rib(0.66, 0.018);
      const rim = rib(0.97, 0.03);
      // vertical lap seam with rivets
      const su = x / W;
      let seam = Math.max(0, 1 - Math.abs(su - 0.12) * W / 7);
      const rivet = [0.1, 0.5, 0.88].reduce((a, rv) => Math.max(a, Math.max(0, 1 - Math.hypot((su - 0.12) * W, (v - rv) * H) / 6)), 0);
      // grime: dull oxide (white rust) patches, dirt rising from the base, drips from the rim
      const ox = fbm(n, x / 64, y / 64, 4, W / 64, 1e9);
      const whiteRust = Math.max(0, (ox - 0.58) * 3.2);
      const base = Math.pow(Math.max(0, 1 - v / 0.28), 1.6) * (0.6 + 0.6 * fbm(n2, x / 40, y / 30, 3, W / 40, 1e9));
      const drip = Math.max(0, n2(x / 6, 3.3, W / 6) - 0.62) * 2.6 * (v > 0.25 ? (v - 0.25) / 0.75 : 0) * (0.5 + 0.5 * n(x / 9, y / 40, W / 9));
      const rust = Math.max(0, (fbm(n2, x / 22, y / 22, 4, W / 22, 1e9) - 0.66) * 3) * (0.4 + base * 2 + rivet * 3 + seam * 0.5);
            let R = 178, G = 184, B = 188;
      R *= m; G *= m; B *= m;
      R = R + (214 - R) * whiteRust * 0.6; G = G + (216 - G) * whiteRust * 0.6; B = B + (212 - B) * whiteRust * 0.6;
      const dk = Math.min(1, base * 0.8 + drip * 0.5);
      R = R + (92 - R) * dk; G = G + (84 - G) * dk; B = B + (72 - B) * dk;
      const rs = Math.min(1, rust);
      R = R + (128 - R) * rs; G = G + (70 - G) * rs; B = B + (38 - B) * rs;
      const shade = 1 + 0.08 * rim - 0.1 * seam;
      const i = y * W + x, o = i * 4;
      col[o] = R * shade; col[o + 1] = G * shade; col[o + 2] = B * shade; col[o + 3] = 255;
      hgt[i] = 0.5 + ribs * 0.35 + rim * 0.3 + seam * 0.15 + rivet * 0.4 - rs * 0.08 + (edge < 1.2 ? -0.02 : 0);
      rough[i] = 0.3 + 0.08 * (1 - grain) + whiteRust * 0.35 + dk * 0.45 + rs * 0.5;
    }
  }
  // fine scratches and dents
  for (let k = 0; k < 180; k++) {
    const x0 = r() * W, y0 = r() * H, a = (r() - 0.5) * 0.8 + (r() < 0.5 ? 0 : Math.PI / 2), L = 6 + r() * 30;
    for (let t = 0; t < L; t++) {
      const x = Math.floor(x0 + Math.cos(a) * t + W) % W, y = Math.floor(y0 + Math.sin(a) * t);
      if (y < 0 || y >= H) continue;
      const i = y * W + x, o = i * 4;
      col[o] = Math.min(255, col[o] + 28); col[o + 1] = Math.min(255, col[o + 1] + 28); col[o + 2] = Math.min(255, col[o + 2] + 28);
      hgt[i] -= 0.05; rough[i] = Math.max(0.15, rough[i] - 0.1);
    }
  }
  return toTextures(W, H, col, hgt, rough);
}

/** A galvanised bucket (about 0.32 m tall) with a rolled rim, wire bail handle and a little water inside. */
export function buildBucket({ water = true } = {}) {
  const tx = once('bucket', bucketTextures);
  const g = new THREE.Group();
  const outer = new THREE.MeshStandardMaterial({ ...tx, color: '#ffffff', metalness: 0.75, roughness: 1, bumpScale: 1.4 });
  const innerTx = once('bucketIn', () => { const t = tx.map.clone(); t.needsUpdate = true; return t; });
  const inner = new THREE.MeshStandardMaterial({ map: innerTx, roughnessMap: tx.roughnessMap, color: '#8c8f90', metalness: 0.6, roughness: 1, side: THREE.BackSide });
  const H = 0.32, R0 = 0.15, R1 = 0.18;
  const wall = new THREE.CylinderGeometry(R1, R0, H, 40, 1, true);
  const body = new THREE.Mesh(wall, outer); body.castShadow = true; body.receiveShadow = true; g.add(body);
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(R1 - 0.003, R0 - 0.003, H, 40, 1, true), inner));
  const bottom = new THREE.Mesh(new THREE.CircleGeometry(R0, 32), inner); bottom.rotation.x = -Math.PI / 2; bottom.position.y = -H / 2 + 0.012; g.add(bottom);
  // rolled rim and the foot ring
  const rimMat = new THREE.MeshStandardMaterial({ color: '#c6cacc', metalness: 0.85, roughness: 0.32, roughnessMap: tx.roughnessMap });
  const rim = new THREE.Mesh(new THREE.TorusGeometry(R1 + 0.002, 0.007, 8, 48), rimMat); rim.rotation.x = Math.PI / 2; rim.position.y = H / 2; g.add(rim);
  const foot = new THREE.Mesh(new THREE.TorusGeometry(R0 + 0.002, 0.006, 6, 40), outer); foot.rotation.x = Math.PI / 2; foot.position.y = -H / 2 + 0.006; g.add(foot);
  // ear lugs and the wire bail, resting tipped over to one side, with a wooden grip
  const lugMat = new THREE.MeshStandardMaterial({ color: '#9ea2a4', metalness: 0.8, roughness: 0.45 });
  for (const s of [-1, 1]) {
    const lug = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), lugMat);
    lug.scale.set(0.5, 1.3, 1); lug.position.set(s * (R1 - 0.002), H / 2 - 0.035, 0); g.add(lug);
  }
  const wireMat = new THREE.MeshStandardMaterial({ color: '#6f7376', metalness: 0.9, roughness: 0.45 });
  const pts = [];
  for (let k = 0; k <= 24; k++) {
    const a = Math.PI * k / 24;
    pts.push(new THREE.Vector3(-Math.cos(a) * (R1 + 0.006), 0, Math.sin(a) * 0.2));
  }
  const bail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.0055, 6), wireMat);
  const TILT = -0.75; // bail raised and leaning forward
  bail.position.y = H / 2 - 0.035; bail.rotation.x = TILT; g.add(bail);
  const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.09, 10), new THREE.MeshStandardMaterial({ color: '#6b4a2c', roughness: 0.8 }));
  grip.rotation.z = Math.PI / 2;
  const gp = new THREE.Vector3(0, 0, 0.2).applyAxisAngle(new THREE.Vector3(1, 0, 0), TILT);
  grip.position.set(0, H / 2 - 0.035 + gp.y, gp.z); g.add(grip);
  if (water) {
    const w = new THREE.Mesh(new THREE.CircleGeometry(R0 + (R1 - R0) * 0.55 - 0.004, 32), new THREE.MeshStandardMaterial({ color: '#2c4a50', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.85 }));
    w.rotation.x = -Math.PI / 2; w.position.y = H * 0.05; g.add(w);
  }
  g.position.y = H / 2;
  const root = new THREE.Group(); root.add(g);
  return root;
}

// ---------------------------------------------------------------- moulded plastic (tackle box & cooler)
// A box face texture: matte plastic with a fine sand-blasted grain, mould ribs, scuffs, dirt toward the
// bottom edge and an optional sticker. `uv` covers one face of a RoundedBoxGeometry (all faces share it).
function plasticTextures(key, { base, dirt = [88, 78, 60], seed = 1, ribs = 0, sticker = null, grain = 0.05 }) {
  return once(key, () => {
    const W = 512, H = 512, r = rng(seed), n = noise2(seed * 3 + 1), n2 = noise2(seed * 7 + 5);
    const col = new Uint8ClampedArray(W * H * 4), hgt = new Float32Array(W * H), rough = new Float32Array(W * H);
    for (let y = 0; y < H; y++) {
      const v = 1 - y / H;
      for (let x = 0; x < W; x++) {
        const i = y * W + x, o = i * 4;
        const fine = n(x * 0.9, y * 0.9) - 0.5;
        const blot = fbm(n2, x / 70, y / 70, 4, 1e9, 1e9);
        let R = base[0], G = base[1], B = base[2];
        const tone = 1 + (blot - 0.5) * 0.12 + fine * grain;
        R *= tone; G *= tone; B *= tone;
        // sun fading at the top, grime at the bottom and in the corners
        const fade = Math.max(0, v - 0.6) * 0.25 * blot;
        R += (235 - R) * fade; G += (235 - G) * fade; B += (230 - B) * fade;
        const edge = Math.min(x, W - 1 - x, y, H - 1 - y) / W;
        const grime = Math.min(1, Math.pow(Math.max(0, 1 - v / 0.35), 2) * (0.35 + 0.7 * blot) + Math.max(0, 0.06 - edge) * 6 * blot);
        R += (dirt[0] - R) * grime * 0.7; G += (dirt[1] - G) * grime * 0.7; B += (dirt[2] - B) * grime * 0.7;
        let h = 0.5 + fine * 0.06;
        if (ribs) { const rb = Math.abs(((v * ribs) % 1) - 0.5); if (v > 0.12 && v < 0.88) { h += Math.max(0, 0.06 - Math.abs(rb - 0.5) * 0.5) * 3; } }
        col[o] = R; col[o + 1] = G; col[o + 2] = B; col[o + 3] = 255;
        hgt[i] = h; rough[i] = 0.55 + grime * 0.3 + (blot - 0.5) * 0.1;
      }
    }
    if (sticker) {
      // a worn rectangular sticker: drawn on the colour canvas afterwards, then folded back into the arrays
      const c = canvas(W, H), g = c.getContext('2d'), img = g.createImageData(W, H); img.data.set(col); g.putImageData(img, 0, 0);
      g.save(); g.translate(W / 2, H * 0.5); g.rotate(-0.02);
      g.fillStyle = sticker.bg; g.fillRect(-sticker.w / 2, -sticker.h / 2, sticker.w, sticker.h);
      g.fillStyle = sticker.fg; g.font = `bold ${sticker.size}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(sticker.text, 0, sticker.sub ? -sticker.size * 0.25 : 0);
      if (sticker.sub) { g.font = `${Math.round(sticker.size * 0.42)}px sans-serif`; g.fillText(sticker.sub, 0, sticker.size * 0.55); }
      g.restore();
      // peel and wear the sticker with noise
      const d = g.getImageData(0, 0, W, H).data;
      for (let i = 0; i < W * H; i++) {
        const x = i % W, y = (i / W) | 0;
        const inS = Math.abs(x - W / 2) < sticker.w / 2 && Math.abs(y - H / 2) < sticker.h / 2;
        if (!inS) continue;
        const wear = n2(x / 9, y / 9) * 0.6 + n(x / 3, y / 3) * 0.4;
        if (wear > 0.68) continue; // keep plastic showing through worn spots
        col[i * 4] = d[i * 4]; col[i * 4 + 1] = d[i * 4 + 1]; col[i * 4 + 2] = d[i * 4 + 2];
        rough[i] = 0.45; hgt[i] += 0.03;
      }
    }
    // scuffs: pale scratches, a few deeper gouges
    for (let k = 0; k < 260; k++) {
      const x0 = r() * W, y0 = r() * H, a = r() * Math.PI, L = 4 + r() * (r() < 0.1 ? 60 : 18), deep = r() < 0.15;
      for (let t = 0; t < L; t++) {
        const x = Math.floor(x0 + Math.cos(a) * t), y = Math.floor(y0 + Math.sin(a) * t);
        if (x < 0 || y < 0 || x >= W || y >= H) continue;
        const i = y * W + x, o = i * 4, l = deep ? 36 : 18;
        col[o] = Math.min(255, col[o] + l); col[o + 1] = Math.min(255, col[o + 1] + l); col[o + 2] = Math.min(255, col[o + 2] + l);
        hgt[i] -= deep ? 0.12 : 0.04; rough[i] = 0.8;
      }
    }
    return toTextures(W, H, col, hgt, rough);
  });
}

function plastic(key, opt, extra = {}) {
  const tx = plasticTextures(key, opt);
  return new THREE.MeshStandardMaterial({ ...tx, color: '#ffffff', roughness: 1, metalness: 0, bumpScale: 2, ...extra });
}

function latch(mat, w = 0.05) {
  const g = new THREE.Group();
  const plate = new THREE.Mesh(new RoundedBoxGeometry(w, 0.05, 0.012, 2, 0.004), mat); g.add(plate);
  const lip = new THREE.Mesh(new RoundedBoxGeometry(w * 0.8, 0.012, 0.018, 2, 0.004), mat); lip.position.set(0, 0.022, 0.006); g.add(lip);
  return g;
}

/** A two-tone plastic tackle box (0.5 × 0.26 × 0.3 m) with lid, chrome latches and a folding carry handle. */
export function buildTackleBox() {
  const g = new THREE.Group();
  const body = plastic('tackleBody', { base: [52, 108, 62], seed: 11, ribs: 0, sticker: { bg: '#e9dfc4', fg: '#2a3a28', w: 210, h: 92, size: 44, text: '낚시왕', sub: 'TACKLE  BOX' } });
  const lidM = plastic('tackleLid', { base: [44, 92, 54], seed: 12, ribs: 5 });
  const chrome = new THREE.MeshStandardMaterial({ color: '#d4d6d8', metalness: 0.95, roughness: 0.25 });
  const black = new THREE.MeshStandardMaterial({ color: '#1e2120', roughness: 0.6 });
  const box = new THREE.Mesh(new RoundedBoxGeometry(0.5, 0.19, 0.3, 3, 0.02), body);
  box.position.y = 0.095; box.castShadow = true; box.receiveShadow = true; g.add(box);
  const lid = new THREE.Mesh(new RoundedBoxGeometry(0.51, 0.07, 0.31, 3, 0.025), lidM);
  lid.position.y = 0.19 + 0.035; lid.castShadow = true; g.add(lid);
  // seam gasket line
  const seam = new THREE.Mesh(new THREE.BoxGeometry(0.505, 0.006, 0.305), black); seam.position.y = 0.192; g.add(seam);
  for (const s of [-1, 1]) {
    const l = latch(chrome); l.position.set(s * 0.15, 0.185, 0.157); g.add(l);
    // hinge knuckles on the back
    const h = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.08, 8), black);
    h.rotation.z = Math.PI / 2; h.position.set(s * 0.14, 0.19, -0.158); g.add(h);
  }
  // folding handle lying flat on the lid
  const hm = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.12, 0, 0), new THREE.Vector3(-0.1, 0.012, 0.03), new THREE.Vector3(0, 0.016, 0.04), new THREE.Vector3(0.1, 0.012, 0.03), new THREE.Vector3(0.12, 0, 0),
  ]), 24, 0.009, 8), black);
  hm.position.y = 0.262; g.add(hm);
  for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.01, 10), black); p.position.set(s * 0.12, 0.262, 0); g.add(p); }
  // feet
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.016, 0.008, 8), black); f.position.set(sx * 0.21, 0.004, sz * 0.11); g.add(f);
  }
  return g;
}

/** A picnic cooler (0.55 × 0.36 × 0.34 m): blue moulded body, white lid, side grips, drain plug. */
export function buildCooler() {
  const g = new THREE.Group();
  const body = plastic('coolerBody', { base: [40, 100, 168], dirt: [70, 72, 64], seed: 21, ribs: 0, sticker: { bg: '#f4f1ea', fg: '#1d4f86', w: 230, h: 80, size: 40, text: 'ICE BOX', sub: '24L · 보냉' } });
  const lidM = plastic('coolerLid', { base: [236, 236, 230], dirt: [120, 116, 100], seed: 22, ribs: 7, grain: 0.03 });
  const grey = new THREE.MeshStandardMaterial({ color: '#d9dbd8', roughness: 0.55 });
  const dark = new THREE.MeshStandardMaterial({ color: '#2a2d30', roughness: 0.6 });
  const box = new THREE.Mesh(new RoundedBoxGeometry(0.55, 0.32, 0.34, 3, 0.035), body);
  box.position.y = 0.16; box.castShadow = true; box.receiveShadow = true; g.add(box);
  const lid = new THREE.Mesh(new RoundedBoxGeometry(0.57, 0.065, 0.36, 3, 0.025), lidM);
  lid.position.y = 0.32 + 0.032; lid.castShadow = true; g.add(lid);
  // a moulded recess band just under the lid
  const band = new THREE.Mesh(new RoundedBoxGeometry(0.556, 0.012, 0.346, 2, 0.005), dark); band.position.y = 0.315; g.add(band);
  // side grips
  for (const s of [-1, 1]) {
    const gr = new THREE.Mesh(new RoundedBoxGeometry(0.03, 0.05, 0.16, 2, 0.012), grey);
    gr.position.set(s * 0.285, 0.25, 0); g.add(gr);
  }
  // swing handle across the lid
  const hd = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.29, 0.25, 0), new THREE.Vector3(-0.3, 0.33, 0), new THREE.Vector3(-0.22, 0.4, 0), new THREE.Vector3(0.22, 0.4, 0), new THREE.Vector3(0.3, 0.33, 0), new THREE.Vector3(0.29, 0.25, 0),
  ]), 40, 0.011, 8), grey);
  hd.castShadow = true; g.add(hd);
  // drain plug on the front, cup holders moulded into the lid
  const plug = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.012, 12), grey); plug.rotation.x = Math.PI / 2; plug.position.set(0.2, 0.04, 0.172); g.add(plug);
  for (const s of [-1, 1]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.03, 0.004, 20), grey); cup.position.set(s * 0.2, 0.3855, 0.1); g.add(cup);
  }
  return g;
}
