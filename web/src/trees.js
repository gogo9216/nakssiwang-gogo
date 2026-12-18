// Realistic trees: a 3D trunk with bark texture and relief, and foliage made of many textured cards
// (leaf clusters around the canopy, needle branches in whorls for conifers), shaded as a volume,
// swaying in the wind. A few shape variants per kind; each variant is drawn instanced.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { normalMapFrom } from './textures.js';

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** tileable value noise with separate cell counts in x and y */
function field(W, H, cx, cy, oct, seed) {
  const r = rng(seed), acc = new Float32Array(W * H);
  let amp = 1, tot = 0;
  for (let o = 0; o < oct; o++) {
    const nx = cx << o, ny = cy << o, grid = new Float32Array(nx * ny);
    for (let i = 0; i < grid.length; i++) grid[i] = r();
    for (let y = 0; y < H; y++) {
      const gy = (y / H) * ny, y0 = Math.floor(gy), fy = gy - y0, sy = fy * fy * (3 - 2 * fy);
      for (let x = 0; x < W; x++) {
        const gx = (x / W) * nx, x0 = Math.floor(gx), fx = gx - x0, sx = fx * fx * (3 - 2 * fx);
        const a = grid[(y0 % ny) * nx + (x0 % nx)], b = grid[(y0 % ny) * nx + ((x0 + 1) % nx)];
        const c = grid[((y0 + 1) % ny) * nx + (x0 % nx)], d = grid[((y0 + 1) % ny) * nx + ((x0 + 1) % nx)];
        acc[y * W + x] += amp * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
      }
    }
    tot += amp; amp *= 0.5;
  }
  for (let i = 0; i < acc.length; i++) acc[i] /= tot;
  return acc;
}

// ---------------------------------------------------------------- textures
const cache = {};
/** bark: deep vertical fissures between plates; pine is redder with flaky plates */
export function barkTextures(kind) {
  if (cache['bark' + kind]) return cache['bark' + kind];
  const W = 256, H = 512;
  const pine = kind === 'pine';
  const fis = field(W, H, pine ? 10 : 14, 3, 4, pine ? 5 : 9);
  const plate = field(W, H, 6, 10, 3, pine ? 7 : 11);
  const fine = field(W, H, 32, 32, 2, 13);
  const alb = document.createElement('canvas'); alb.width = W; alb.height = H;
  const hgt = document.createElement('canvas'); hgt.width = W; hgt.height = H;
  const ai = alb.getContext('2d').createImageData(W, H), hi = hgt.getContext('2d').createImageData(W, H);
  const base = pine ? [0.42, 0.25, 0.16] : [0.36, 0.31, 0.26];
  for (let i = 0; i < W * H; i++) {
    const ridge = 1 - Math.abs(fis[i] * 2 - 1); // 1 on plate tops, 0 in fissures
    const crack = Math.pow(Math.max(0, 1 - ridge * 1.6), 2);
    const p = plate[i], f = fine[i];
    let h = ridge * 0.75 + (p - 0.5) * 0.3 + (f - 0.5) * 0.15;
    if (pine) h -= Math.max(0, Math.sin(p * 40) * 0.08); // plate edges
    h = Math.max(0, Math.min(1, h));
    const shade = 0.45 + h * 0.75;
    let R = base[0] * shade, G = base[1] * shade, B = base[2] * shade;
    // lichen/moss tint on older bark, greyer plate tops
    const lich = Math.max(0, (p - 0.68) * 3) * (1 - crack);
    R = R * (1 - lich) + 0.48 * lich; G = G * (1 - lich) + 0.52 * lich; B = B * (1 - lich) + 0.36 * lich;
    if (!pine) { const grey = h * 0.25; R += grey * 0.12; G += grey * 0.12; B += grey * 0.12; }
    ai.data[i * 4] = Math.min(255, R * 255); ai.data[i * 4 + 1] = Math.min(255, G * 255); ai.data[i * 4 + 2] = Math.min(255, B * 255); ai.data[i * 4 + 3] = 255;
    hi.data[i * 4] = hi.data[i * 4 + 1] = hi.data[i * 4 + 2] = h * 255; hi.data[i * 4 + 3] = 255;
  }
  alb.getContext('2d').putImageData(ai, 0, 0);
  hgt.getContext('2d').putImageData(hi, 0, 0);
  const map = new THREE.CanvasTexture(alb);
  map.colorSpace = THREE.SRGBColorSpace; map.wrapS = map.wrapT = THREE.RepeatWrapping; map.anisotropy = 4;
  const normal = normalMapFrom(hgt, 4);
  cache['bark' + kind] = { map, normal };
  return cache['bark' + kind];
}

/**
 * Alpha texture without dark fringes: transparent pixels take the mean colour of the opaque ones,
 * so mipmaps do not blacken the edges. Built as a DataTexture (canvas would premultiply them away).
 */
function cardTexture(c) {
  const W = c.width, H = c.height;
  const src = c.getContext('2d').getImageData(0, 0, W, H).data;
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < src.length; i += 4) if (src[i + 3] > 128) { r += src[i]; g += src[i + 1]; b += src[i + 2]; n++; }
  r /= n || 1; g /= n || 1; b /= n || 1;
  const out = new Uint8Array(W * H * 4);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const si = ((H - 1 - y) * W + x) * 4, di = (y * W + x) * 4; // flip rows: v goes up
      const a = src[si + 3];
      if (a < 250) { const k = a / 255; out[di] = src[si] * k + r * (1 - k); out[di + 1] = src[si + 1] * k + g * (1 - k); out[di + 2] = src[si + 2] * k + b * (1 - k); }
      else { out[di] = src[si]; out[di + 1] = src[si + 1]; out[di + 2] = src[si + 2]; }
      out[di + 3] = a;
    }
  }
  const t = new THREE.DataTexture(out, W, H, THREE.RGBAFormat);
  t.colorSpace = THREE.SRGBColorSpace;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.anisotropy = 4;
  t.needsUpdate = true;
  return t;
}

/** a cluster of broad leaves on twigs */
export function leafClusterTexture() {
  if (cache.leaf) return cache.leaf;
  const S = 256, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d');
  const r = rng(77);
  // twigs
  g.strokeStyle = '#4a3a26'; g.lineCap = 'round';
  const twigs = [];
  const twig = (x, y, a, len, w, d) => {
    const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
    g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo((x + x2) / 2 + (r() - 0.5) * 10, (y + y2) / 2, x2, y2); g.stroke();
    twigs.push([x, y, x2, y2]);
    if (d > 0) { twig(x2, y2, a - 0.5 - r() * 0.3, len * 0.65, w * 0.6, d - 1); twig(x2, y2, a + 0.5 + r() * 0.3, len * 0.65, w * 0.6, d - 1); }
  };
  twig(S / 2, S - 4, -Math.PI / 2 + (r() - 0.5) * 0.3, 80, 4, 3);
  // leaves along the twigs, darker ones first (inner), lighter ones on top
  const leaves = [];
  for (const [x1, y1, x2, y2] of twigs) {
    const n = 9 + Math.floor(r() * 5);
    for (let k = 0; k < n; k++) {
      const t = r(), x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t;
      leaves.push({ x: x + (r() - 0.5) * 26, y: y + (r() - 0.5) * 26, a: r() * Math.PI * 2, l: 20 + r() * 18, lit: r() * 0.6 + (1 - y / S) * 0.4 });
    }
  }
  leaves.sort((p, q) => p.lit - q.lit);
  for (const L of leaves) {
    g.save(); g.translate(L.x, L.y); g.rotate(L.a);
    const w = L.l * 0.42;
    const hue = 88 + r() * 26, sat = 38 + r() * 20, lig = 18 + L.lit * 26 + r() * 6;
    const grd = g.createLinearGradient(0, -w, 0, w);
    grd.addColorStop(0, `hsl(${hue},${sat}%,${lig + 6}%)`); grd.addColorStop(1, `hsl(${hue},${sat}%,${lig - 5}%)`);
    g.fillStyle = grd;
    g.beginPath(); g.moveTo(0, 0);
    g.quadraticCurveTo(L.l * 0.35, -w, L.l, 0);
    g.quadraticCurveTo(L.l * 0.35, w, 0, 0);
    g.fill();
    g.strokeStyle = `hsla(${hue},${sat}%,${lig - 10}%,0.7)`; g.lineWidth = 0.8;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(L.l * 0.9, 0); g.stroke();
    g.restore();
  }
  cache.leaf = cardTexture(c);
  return cache.leaf;
}

/** a conifer branch: twig along u with needle sprays; optional snow on top */
export function needleBranchTexture(snowy) {
  const key = 'needle' + (snowy ? 'S' : '');
  if (cache[key]) return cache[key];
  const W = 256, H = 128, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = rng(snowy ? 31 : 17);
  const shades = ['#10241a', '#163020', '#1d3a25', '#24452b', '#2e5233', '#0c1c12'];
  const spray = (x0, y0, len, ang, width) => {
    const segs = 22;
    for (let i = 0; i < segs; i++) {
      const t = i / segs, x = x0 + Math.cos(ang) * len * t, y = y0 + Math.sin(ang) * len * t;
      const nl = width * (1 - t * 0.6) * (0.7 + r() * 0.5);
      for (const side of [-1, 1]) {
        for (let k = 0; k < 5; k++) {
          const na = ang + side * (0.9 + r() * 0.5);
          g.strokeStyle = shades[(r() * shades.length) | 0]; g.lineWidth = 1.8;
          g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(na) * nl, y + Math.sin(na) * nl); g.stroke();
        }
      }
    }
  };
  // main twig from the trunk side (u=0, left) to the tip (right)
  g.strokeStyle = '#4a3424'; g.lineWidth = 3; g.lineCap = 'round';
  g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W - 8, H / 2 + 4); g.stroke();
  for (let i = 0; i < 9; i++) {
    const x = 12 + i * 26, s = r() < 0.5 ? -1 : 1;
    g.lineWidth = 1.6; g.strokeStyle = '#4a3424';
    const ang = s * (0.55 + r() * 0.3);
    spray(x, H / 2 + i * 0.4, 46 + r() * 30 * (1 - i / 12), ang, 17);
  }
  spray(0, H / 2, W - 6, 0.015, 22);
  if (snowy) {
    for (let i = 0; i < 90; i++) {
      const x = r() * W, y = H / 2 - 6 - r() * 30 * (1 - x / W);
      g.fillStyle = `rgba(${235 + r() * 20},${240 + r() * 15},250,0.95)`;
      g.beginPath(); g.ellipse(x, y, 3 + r() * 6, 1.5 + r() * 2.5, 0, 0, Math.PI * 2); g.fill();
    }
  }
  cache[key] = cardTexture(c);
  return cache[key];
}

// ---------------------------------------------------------------- geometry
function quad(p0, p1, p2, p3, uv, nrm, col) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([...p0.toArray(), ...p1.toArray(), ...p2.toArray(), ...p3.toArray()], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.Float32BufferAttribute([...nrm[0].toArray(), ...nrm[1].toArray(), ...nrm[2].toArray(), ...nrm[3].toArray()], 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute([...col, ...col, ...col, ...col], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
}

/** a tapered, gently bent trunk or limb from a to b with bark UVs */
function limb(a, b, r0, r1, radial, rows, flare = 0, bend = new THREE.Vector3()) {
  const g = new THREE.CylinderGeometry(1, 1, 1, radial, rows, true);
  const p = g.attributes.position, uv = g.attributes.uv;
  const dir = new THREE.Vector3().subVectors(b, a), L = dir.length();
  dir.normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) + 0.5; // 0 base .. 1 top
    let rad = r0 + (r1 - r0) * t;
    rad *= 1 + flare * Math.exp(-t * 14);
    v.set(p.getX(i) * rad, t * L, p.getZ(i) * rad).applyQuaternion(q).add(a).addScaledVector(bend, Math.sin(t * Math.PI) * L);
    p.setXYZ(i, v.x, v.y, v.z);
    uv.setXY(i, uv.getX(i) * 2, (t * L) / 0.9);
  }
  g.computeVertexNormals();
  return g;
}

/** broadleaf tree, height ~9: trunk + limbs, and leaf-cluster cards around clumps of a canopy */
export function broadleafGeometry(seed, lite) {
  const r = rng(seed * 101 + 7);
  const H = 8.5 + r() * 1.2;
  const lean = new THREE.Vector3((r() - 0.5) * 0.5, 0, (r() - 0.5) * 0.5);
  const top = new THREE.Vector3(lean.x, H * 0.58, lean.z);
  const barks = [limb(new THREE.Vector3(0, -0.3, 0), top, 0.4, 0.2, lite ? 7 : 9, 6, 0.7, new THREE.Vector3((r() - 0.5) * 0.06, 0, (r() - 0.5) * 0.06))];
  const C = new THREE.Vector3(lean.x, H * 0.6, lean.z), R = new THREE.Vector3(3.3 + r() * 0.7, 3.0 + r() * 0.5, 3.3 + r() * 0.7);
  const clumps = [];
  const nLimbs = 4 + Math.floor(r() * 3);
  for (let i = 0; i < nLimbs; i++) {
    const a = (i / nLimbs) * Math.PI * 2 + r() * 0.6, y0 = H * (0.3 + r() * 0.22);
    const from = new THREE.Vector3(lean.x * y0 / (H * 0.6), y0, lean.z * y0 / (H * 0.6));
    const to = new THREE.Vector3(C.x + Math.cos(a) * R.x * 0.62, C.y + (r() - 0.45) * R.y * 0.9, C.z + Math.sin(a) * R.z * 0.62);
    barks.push(limb(from, to, 0.15, 0.05, 5, 3));
    clumps.push(to);
  }
  clumps.push(new THREE.Vector3(C.x, C.y + R.y * 0.55, C.z), new THREE.Vector3(C.x, C.y - R.y * 0.25, C.z));
  const cards = [], n = lite ? 34 : 60;
  const up = new THREE.Vector3(0, 1, 0);
  for (let k = 0; k < n; k++) {
    const cl = clumps[k % clumps.length];
    const pos = cl.clone().add(new THREE.Vector3((r() - 0.5) * 2.8, (r() - 0.5) * 2.4, (r() - 0.5) * 2.8));
    // keep cards inside the canopy ellipsoid
    const rel = pos.clone().sub(C).divide(R); if (rel.length() > 1) pos.copy(C).add(rel.normalize().multiply(R));
    const size = 2.2 + r() * 1.1;
    const outward = pos.clone().sub(C).normalize();
    const nDir = outward.clone().lerp(new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), 0.55).normalize();
    const tA = new THREE.Vector3().crossVectors(nDir, Math.abs(nDir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : up).normalize();
    const tB = new THREE.Vector3().crossVectors(nDir, tA).normalize();
    const rot = r() * Math.PI * 2, ca = Math.cos(rot), sa = Math.sin(rot);
    const ax = tA.clone().multiplyScalar(ca).addScaledVector(tB, sa).multiplyScalar(size / 2);
    const ay = tB.clone().multiplyScalar(ca).addScaledVector(tA, -sa).multiplyScalar(size / 2);
    const p0 = pos.clone().sub(ax).sub(ay), p1 = pos.clone().add(ax).sub(ay), p2 = pos.clone().add(ax).add(ay), p3 = pos.clone().sub(ax).add(ay);
    // volume normals: from the canopy centre, a bit upward
    const nrm = [p0, p1, p2, p3].map((pp) => pp.clone().sub(C).divide(R).add(new THREE.Vector3(0, 0.35, 0)).normalize());
    const depth = Math.min(1, pos.clone().sub(C).divide(R).length());
    const ao = 0.5 + 0.5 * depth * (0.75 + 0.25 * (pos.y - C.y + R.y) / (2 * R.y));
    cards.push(quad(p0, p1, p2, p3, [0, 0, 1, 0, 1, 1, 0, 1], nrm, [ao, ao, ao]));
  }
  return { bark: mergeGeometries(barks), leaves: mergeGeometries(cards), height: H };
}

/** conifer, height ~11: straight trunk and whorls of drooping needle-branch cards, narrowing to the top */
export function coniferGeometry(seed, lite) {
  const r = rng(seed * 131 + 3);
  const H = 10.5 + r() * 1.5;
  const barks = [limb(new THREE.Vector3(0, -0.3, 0), new THREE.Vector3(0, H * 0.97, 0), 0.26, 0.03, lite ? 6 : 8, 8, 0.6)];
  const cards = [];
  const tiers = lite ? 11 : 15;
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    const y = H * (0.16 + t * 0.78);
    const L = 2.9 * Math.pow(1 - t, 0.85) + 0.35;
    const nb = Math.max(4, Math.round(6 - t * 2));
    for (let b = 0; b < nb; b++) {
      const a = (b / nb) * Math.PI * 2 + i * 0.7 + r() * 0.5;
      const dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
      const droop = 0.25 + r() * 0.25 + (1 - t) * 0.15;
      const side = new THREE.Vector3(-dir.z, 0, dir.x);
      const tip = new THREE.Vector3(0, y, 0).addScaledVector(dir, L * Math.cos(droop)).add(new THREE.Vector3(0, -L * Math.sin(droop), 0));
      const base = new THREE.Vector3(0, y + 0.05, 0);
      const w = 0.7 + L * 0.42;
      for (const roll of lite ? [1.0, -0.5] : [1.05, -1.05, 0.15]) {
        const s = side.clone().multiplyScalar(Math.cos(roll) * w / 2).add(new THREE.Vector3(0, Math.sin(roll) * w / 2, 0));
        const p0 = base.clone().sub(s), p1 = tip.clone().sub(s), p2 = tip.clone().add(s), p3 = base.clone().add(s);
        const nOut = dir.clone().multiplyScalar(0.8).add(new THREE.Vector3(0, 0.6, 0)).normalize();
        const nIn = dir.clone().multiplyScalar(0.2).add(new THREE.Vector3(0, 0.9, 0)).normalize();
        const ao = 0.72 + 0.3 * t + r() * 0.1;
        // u along the branch (texture's twig runs left to right), v across
        cards.push(quad(p0, p1, p2, p3, [0, 0, 1, 0, 1, 1, 0, 1], [nIn, nOut, nOut, nIn], [ao, ao, ao]));
      }
    }
  }
  // leader at the top: two crossed upright cards
  for (const a of [0, Math.PI / 2]) {
    const s = new THREE.Vector3(Math.cos(a) * 0.35, 0, Math.sin(a) * 0.35);
    const y0 = H * 0.86, y1 = H * 1.02;
    const n = new THREE.Vector3(0, 1, 0);
    cards.push(quad(new THREE.Vector3(0, y0, 0).sub(s), new THREE.Vector3(0, y1, 0).sub(s), new THREE.Vector3(0, y1, 0).add(s), new THREE.Vector3(0, y0, 0).add(s),
      [0, 0, 1, 0, 1, 1, 0, 1], [n, n, n, n], [1, 1, 1]));
  }
  return { bark: mergeGeometries(barks), leaves: mergeGeometries(cards), height: H };
}

// ---------------------------------------------------------------- materials
/** wind sway (more towards the top) shared by bark and foliage; uniforms.uTime drives it */
function addWind(sh, U) {
  sh.uniforms.uWindT = U.uWindT;
  sh.vertexShader = sh.vertexShader
    .replace('#include <common>', '#include <common>\nuniform float uWindT;')
    .replace('#include <begin_vertex>', `#include <begin_vertex>
      {
        float ph = 0.0;
        #ifdef USE_INSTANCING
          ph = instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23;
        #endif
        float hgt = max(0.0, transformed.y - 1.0);
        float sway = sin(uWindT * 1.1 + ph) * 0.6 + sin(uWindT * 2.3 + ph * 1.7) * 0.25;
        transformed.x += sway * hgt * hgt * 0.0016;
        transformed.z += cos(uWindT * 0.9 + ph) * hgt * hgt * 0.0009;
        #ifdef IS_LEAF
          // leaf flutter
          transformed += normal * sin(uWindT * 5.0 + position.x * 3.1 + position.y * 2.3 + ph) * 0.025 * min(hgt, 3.0);
        #endif
      }`);
}

export function treeMaterials(kind, { simple = false, snowy = false } = {}) {
  const U = { uWindT: { value: 0 } };
  const bark = barkTextures(kind === 'pine' ? 'pine' : 'leaf');
  const Std = simple ? THREE.MeshLambertMaterial : THREE.MeshStandardMaterial;
  const barkMat = new Std(simple ? { map: bark.map } : { map: bark.map, normalMap: bark.normal, normalScale: new THREE.Vector2(1.2, 1.2), roughness: 0.95 });
  barkMat.onBeforeCompile = (sh) => addWind(sh, U);
  barkMat.customProgramCacheKey = () => 'treeBark' + simple;
  const leafTex = kind === 'pine' ? needleBranchTexture(snowy) : leafClusterTexture();
  const leafMat = new Std({ map: leafTex, alphaTest: 0.5, side: THREE.DoubleSide, vertexColors: true, ...(simple ? {} : { roughness: 0.8 }) });
  leafMat.onBeforeCompile = (sh) => {
    sh.defines = { ...(sh.defines || {}), IS_LEAF: 1 };
    addWind(sh, U);
    // volume normals: keep them for back faces too; sharpen alpha so distant cards keep their coverage;
    // light shining through thin leaves
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <normal_fragment_begin>', 'float faceDirection = gl_FrontFacing ? 1.0 : -1.0;\nvec3 normal = normalize( vNormal );\nvec3 nonPerturbedNormal = normal;')
      .replace('#include <alphatest_fragment>', `diffuseColor.a = (diffuseColor.a - 0.5) / max(fwidth(diffuseColor.a), 0.0001) * 0.6 + 0.5;
        #include <alphatest_fragment>`);
  };
  leafMat.customProgramCacheKey = () => 'treeLeaf' + simple;
  leafMat.shadowSide = THREE.DoubleSide;
  return { barkMat, leafMat, U };
}
