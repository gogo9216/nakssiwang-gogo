// Aquarium plants: painted leaf textures (alpha-cut, veined) on bent leaf cards, grouped by species.
// Every leaf carries aSway = (base height, flexibility) so each plant bends from its own base.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { aquaPatch } from './aquashader.js';

function rnd(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ------------------------------------------------------------------ leaf painting
/**
 * Paints one leaf, tip at the top of the canvas.
 * o.width(t): half-width (0..1 of canvas half width) at t (0 = base, 1 = tip)
 * o.cols: [base, mid, tip] colours; o.veins: 'pinnate' | 'arcuate' | 'parallel'
 */
function paintLeaf(o) {
  const W = o.W || 256, H = o.H || 512;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = rnd(o.seed || 1);
  const N = 120;
  const outline = (scale = 1) => {
    g.beginPath();
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const wave = o.wave ? 1 + o.wave * Math.sin(t * (o.waveF || 30)) : 1;
      const hw = o.width(t) * wave * (W / 2 - 2) * scale;
      const y = H - 2 - t * (H - 4);
      if (i === 0) g.moveTo(W / 2 - hw, y); else g.lineTo(W / 2 - hw, y);
    }
    for (let i = N; i >= 0; i--) {
      const t = i / N;
      const wave = o.wave ? 1 + o.wave * Math.sin(t * (o.waveF || 30) + 1.3) : 1;
      const hw = o.width(t) * wave * (W / 2 - 2) * scale;
      g.lineTo(W / 2 + hw, H - 2 - t * (H - 4));
    }
    g.closePath();
  };
  g.save();
  outline();
  g.clip();
  // base colour along the length
  const gr = g.createLinearGradient(0, H, 0, 0);
  gr.addColorStop(0, o.cols[0]); gr.addColorStop(0.45, o.cols[1]); gr.addColorStop(1, o.cols[2]);
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // lighter centre, darker margins (the lamina is thicker at the midrib)
  const cg = g.createLinearGradient(0, 0, W, 0);
  cg.addColorStop(0, 'rgba(0,0,0,0.38)'); cg.addColorStop(0.3, 'rgba(0,0,0,0.05)');
  cg.addColorStop(0.5, 'rgba(255,255,220,0.10)');
  cg.addColorStop(0.7, 'rgba(0,0,0,0.05)'); cg.addColorStop(1, 'rgba(0,0,0,0.38)');
  g.fillStyle = cg; g.fillRect(0, 0, W, H);
  // cell mottling
  for (let i = 0; i < (W * H) / 60; i++) {
    const x = r() * W, y = r() * H;
    g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${0.03 + r() * 0.05})` : `rgba(255,255,200,${0.02 + r() * 0.04})`;
    g.fillRect(x, y, 1 + r() * 2, 1 + r() * 3);
  }
  // veins
  const vc = o.veinCol || 'rgba(225,240,170,0.45)';
  g.strokeStyle = vc;
  g.lineCap = 'round';
  if (o.veins === 'parallel') {
    for (let k = -3; k <= 3; k++) {
      g.lineWidth = k === 0 ? 1.6 : 0.8;
      g.globalAlpha = k === 0 ? 0.9 : 0.5;
      g.beginPath();
      for (let i = 0; i <= N; i++) {
        const t = i / N, hw = o.width(t) * (W / 2 - 2);
        const x = W / 2 + (k / 4) * hw, y = H - 2 - t * (H - 4);
        if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
    }
    // cross-veinlets
    g.globalAlpha = 0.25; g.lineWidth = 0.6;
    for (let y = 4; y < H; y += 7 + r() * 6) {
      const t = 1 - y / H, hw = o.width(t) * (W / 2 - 2);
      g.beginPath(); g.moveTo(W / 2 - hw, y); g.lineTo(W / 2 + hw, y + (r() - 0.5) * 2); g.stroke();
    }
  } else {
    // midrib
    g.globalAlpha = 0.95; g.lineWidth = o.midrib || 4;
    g.beginPath(); g.moveTo(W / 2, H); g.lineTo(W / 2, H * 0.02); g.stroke();
    g.globalAlpha = 0.6; g.lineWidth = Math.max(1, (o.midrib || 4) * 0.35);
    if (o.veins === 'arcuate') {
      // Echinodorus-like: veins leave the base and run along the margin to the tip
      for (const k of [0.38, 0.7]) {
        for (const d of [-1, 1]) {
          g.beginPath();
          for (let i = 0; i <= N; i++) {
            const t = o.bladeStart + (i / N) * (1 - o.bladeStart);
            const hw = o.width(t) * (W / 2 - 2) * k;
            const x = W / 2 + d * hw, y = H - 2 - t * (H - 4);
            if (i === 0) g.moveTo(x, y); else g.lineTo(x, y);
          }
          g.stroke();
        }
      }
    }
    // pinnate side veins curving toward the tip
    g.lineWidth = Math.max(0.8, (o.midrib || 4) * 0.28);
    g.globalAlpha = o.veins === 'arcuate' ? 0.3 : 0.55;
    const step = o.veinStep || 18;
    for (let y = H * (1 - (o.bladeStart || 0)) - 6; y > H * 0.04; y -= step * (0.8 + r() * 0.4)) {
      const t = 1 - y / H;
      const hw = o.width(t) * (W / 2 - 2);
      for (const d of [-1, 1]) {
        g.beginPath();
        g.moveTo(W / 2, y);
        g.quadraticCurveTo(W / 2 + d * hw * 0.5, y - step * 0.4, W / 2 + d * hw * 0.95, y - step * 1.5);
        g.stroke();
      }
    }
  }
  g.globalAlpha = 1;
  // darker rim and a few blemishes / brown spots on older leaves
  g.lineWidth = 3; g.strokeStyle = 'rgba(20,30,10,0.35)';
  outline(); g.stroke();
  for (let i = 0; i < (o.spots || 0); i++) {
    g.fillStyle = `rgba(${90 + r() * 40},${70 + r() * 30},20,${0.25 + r() * 0.3})`;
    g.beginPath(); g.ellipse(r() * W, r() * H, 1 + r() * 4, 1 + r() * 3, 0, 0, Math.PI * 2); g.fill();
  }
  g.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const LEAVES = {
  // tape-grass ribbon with a rounded tip
  val: () => paintLeaf({ W: 64, H: 512, seed: 3, width: (t) => (t < 0.97 ? 1 : Math.sqrt(Math.max(0, 1 - ((t - 0.97) / 0.03) ** 2))), cols: ['#3d6a24', '#5d9a34', '#86b347'], veins: 'parallel', spots: 6, veinCol: 'rgba(200,235,150,0.5)' }),
  // amazon sword: long petiole, lanceolate blade, arcuate veins
  sword: () => paintLeaf({ W: 256, H: 512, seed: 5, bladeStart: 0.34, width: (t) => (t < 0.34 ? 0.07 : 0.07 + 0.93 * Math.pow(Math.sin(Math.PI * Math.min(1, (t - 0.34) / 0.66) * 0.98), 0.8) * (1 - Math.pow((t - 0.34) / 0.66, 3) * 0.2)), cols: ['#5b7a2a', '#3f7a2a', '#5a9a38'], veins: 'arcuate', midrib: 5, veinStep: 22, spots: 4 }),
  // cryptocoryne: wavy-edged bronze-green leaves
  crypt: () => paintLeaf({ W: 256, H: 512, seed: 7, bladeStart: 0.3, wave: 0.08, waveF: 45, width: (t) => (t < 0.3 ? 0.06 : 0.06 + 0.94 * Math.pow(Math.sin(Math.PI * Math.min(1, (t - 0.3) / 0.7)), 0.7)), cols: ['#5a4a2a', '#4d5a2a', '#6a6a30'], veins: 'pinnate', midrib: 4, veinStep: 26, veinCol: 'rgba(170,120,90,0.55)' }),
  // anubias: dark, thick, ovate
  anubias: () => paintLeaf({ W: 256, H: 384, seed: 9, bladeStart: 0.28, width: (t) => (t < 0.28 ? 0.06 : 0.06 + 0.94 * Math.pow(Math.sin(Math.PI * Math.min(1, (t - 0.28) / 0.72)), 0.55) * (1 - 0.15 * ((t - 0.28) / 0.72))), cols: ['#1f3a18', '#244a1c', '#2c5822'], veins: 'pinnate', midrib: 5, veinStep: 16, veinCol: 'rgba(120,170,90,0.4)', spots: 3 }),
  // java fern: long, narrow, slightly undulating
  fern: () => paintLeaf({ W: 128, H: 512, seed: 11, bladeStart: 0.06, wave: 0.06, waveF: 60, width: (t) => 0.1 + 0.9 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.05)), 0.6), cols: ['#2e4e1e', '#3a6626', '#4c7a2e'], veins: 'pinnate', midrib: 3, veinStep: 11, veinCol: 'rgba(170,210,120,0.45)', spots: 5 }),
  // small stem-plant leaf, green at base and pink-red toward the tip
  stem: () => paintLeaf({ W: 64, H: 192, seed: 13, width: (t) => 0.12 + 0.88 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.02)), 0.7), cols: ['#d0d8c0', '#e0e6cc', '#ecefdc'], veins: 'pinnate', midrib: 2, veinStep: 14, veinCol: 'rgba(255,255,240,0.5)' }),
  // tiny round carpet leaf
  carpet: () => paintLeaf({ W: 64, H: 64, seed: 15, width: (t) => Math.sqrt(Math.max(0, 1 - ((t - 0.5) / 0.5) ** 2)) * 0.98, cols: ['#4a8a2a', '#5fa834', '#79c046'], veins: 'pinnate', midrib: 1.5, veinStep: 12 }),
  // floating plant: round water-repellent leaf
  // shop plants
  ludwigia: () => paintLeaf({ W: 64, H: 128, seed: 19, width: (t) => 0.15 + 0.85 * Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.02)), 0.55), cols: ['#7a3a22', '#b0402c', '#d8603a'], veins: 'pinnate', midrib: 2, veinStep: 12, veinCol: 'rgba(255,190,150,0.45)' }),
  lotus: () => paintLeaf({ W: 256, H: 512, seed: 21, bladeStart: 0.45, wave: 0.03, waveF: 70, width: (t) => (t < 0.45 ? 0.035 : 0.035 + 0.965 * Math.sqrt(Math.max(0, 1 - ((t - 0.725) / 0.275) ** 2)) * (t > 0.96 ? 0.6 : 1)), cols: ['#4a1a22', '#7a2834', '#a03a44'], veins: 'pinnate', midrib: 4, veinStep: 18, veinCol: 'rgba(230,150,160,0.4)', spots: 60 }),
  hair: () => paintLeaf({ W: 16, H: 256, seed: 23, width: (t) => 1 - t * 0.7, cols: ['#3a6a22', '#5c9a32', '#8ac04a'], veins: 'parallel', veinCol: 'rgba(220,250,170,0.4)' }),
  moss: () => paintLeaf({ W: 64, H: 128, seed: 25, wave: 0.35, waveF: 90, width: (t) => 0.25 + 0.75 * Math.sin(Math.PI * Math.min(1, t * 1.05)), cols: ['#2a4a1a', '#3c6a22', '#5a8a2e'], veins: 'pinnate', midrib: 1.5, veinStep: 6, veinCol: 'rgba(140,190,90,0.5)' }),
  cabomba: () => paintLeaf({ W: 32, H: 128, seed: 27, width: (t) => 0.35 * (1 - t * 0.6), cols: ['#4a8a2a', '#6ab83a', '#9ad858'], veins: 'parallel', veinCol: 'rgba(230,255,190,0.5)' }),
  float: () => paintLeaf({ W: 64, H: 64, seed: 17, width: (t) => Math.sqrt(Math.max(0, 1 - ((t - 0.5) / 0.5) ** 2)) * 0.98, cols: ['#4f8a2e', '#6aa63c', '#7ab448'], veins: 'pinnate', midrib: 1.5, veinStep: 10 }),
};

// ------------------------------------------------------------------ geometry
/** A bent, slightly folded leaf card along +y that curls toward +z. */
export function leafCard({ len, wid, segs = 8, bend = 0.3, fold = 0.15, twist = 0, taper = null }) {
  const pos = [], uv = [], idx = [];
  for (let j = 0; j <= segs; j++) {
    const t = j / segs;
    const w = wid * (taper ? taper(t) : 1);
    const a = twist * t;
    // bend as an arc: the leaf keeps its length while it curls over
    const th = bend * t * 1.6;
    const y = len * t * (th > 0.001 ? Math.sin(th) / th : 1);
    const z = len * t * (th > 0.001 ? (1 - Math.cos(th)) / th : 0);
    for (let i = 0; i < 3; i++) {
      const s = i - 1;
      const x0 = (s * w) / 2, z0 = i === 1 ? -fold * w : 0;
      pos.push(x0 * Math.cos(a) - z0 * Math.sin(a), y, z + x0 * Math.sin(a) + z0 * Math.cos(a));
      uv.push(i / 2, t);
    }
  }
  for (let j = 0; j < segs; j++) {
    for (let i = 0; i < 2; i++) {
      const a = j * 3 + i;
      idx.push(a, a + 1, a + 3, a + 1, a + 4, a + 3);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

class Batch {
  constructor() { this.geos = []; }
  /** g already placed in tank space; baseY = where it bends from; flex = sway; tint = THREE.Color */
  add(g, baseY, flex, tint) {
    const n = g.attributes.position.count;
    const sw = new Float32Array(n * 2), col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      sw[i * 2] = baseY; sw[i * 2 + 1] = flex;
      col[i * 3] = tint.r; col[i * 3 + 1] = tint.g; col[i * 3 + 2] = tint.b;
    }
    g.setAttribute('aSway', new THREE.BufferAttribute(sw, 2));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.geos.push(g);
  }
  mesh(map, opts = {}) {
    if (!this.geos.length) return null;
    const mat = aquaPatch(new THREE.MeshStandardMaterial({
      map, vertexColors: true, side: THREE.DoubleSide, alphaTest: 0.45,
      roughness: opts.roughness ?? 0.55, metalness: 0,
    }), { sway: true, glow: opts.glow ?? 0.14 });
    mat.shadowSide = THREE.DoubleSide;
    const m = new THREE.Mesh(mergeGeometries(this.geos), mat);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }
}

/** Rotation that makes a leaf's +z curl point roughly toward the tank centre (spread = random cone). */
const inward = (x, z, R, spread) => Math.atan2(-x * 0.6, -z - 0.1) + (R() - 0.5) * spread;
const tint = (R, h = 0, l = 0) => new THREE.Color().setHSL(0.25 + h + (R() - 0.5) * 0.03, 0.15, 0.5).lerp(new THREE.Color(1, 1, 1), 0.75).multiplyScalar(0.85 + R() * 0.3 + l);

/** plant kinds the player can switch on and off per tank (all on by default) */
export const PLANTS = [
  { id: 'val', icon: '🌾', name: '발리스네리아' },
  { id: 'sword', icon: '🌿', name: '아마존 소드' },
  { id: 'crypt', icon: '🍃', name: '크립토코리네' },
  { id: 'anub', icon: '🪨', name: '아누비아스' },
  { id: 'fern', icon: '🪵', name: '자바고사리' },
  { id: 'stem', icon: '🌺', name: '붉은 유경수초' },
  { id: 'carpet', icon: '🟩', name: '몬테카를로 카펫' },
  { id: 'float', icon: '🍀', name: '부상수초' },
];
/** plants sold in the shop; once bought they join the list above */
export const SHOP_PLANTS = [
  { id: 'ludwigia', icon: '🔴', name: '루드위지아', price: 1200, desc: '둥근 잎이 마주나는 붉은 유경수초. 빛을 받으면 잎이 주황빛으로 물들어요' },
  { id: 'cabomba', icon: '🌲', name: '카봄바', price: 1600, desc: '가는 잎이 부채처럼 돌려나는 밝은 초록 유경수초. 물살에 살랑살랑' },
  { id: 'hair', icon: '🌱', name: '헤어그라스', price: 1000, desc: '앞쪽 바닥을 덮는 가느다란 풀 잔디' },
  { id: 'moss', icon: '🟢', name: '자바 모스', price: 1400, desc: '유목과 바위를 폭신하게 덮는 이끼' },
  { id: 'lotus', icon: '🪷', name: '타이거 연꽃', price: 2400, desc: '붉은 얼룩무늬 잎. 긴 줄기 끝의 잎 몇 장은 수면에 떠요' },
];
export const plantById = (id) => PLANTS.find((p) => p.id === id) || SHOP_PLANTS.find((p) => p.id === id);

/**
 * Where the free-standing plants grow. Layout 0 is the original hand-placed tank; every other tank
 * number gets its own arrangement from a seed: tape grass clumps along the back, sword rosettes,
 * crypt groups, stem bushes, carpet patches and floating-plant rafts at new spots clear of the rocks.
 * (Anubias and java fern grow on the rocks and driftwood, so they stay put.)
 */
export function plantLayout(layout, rocks = []) {
  if (!layout) {
    return {
      val: [[-1.72, -0.68, 26], [-0.85, -0.82, 18], [0.15, -0.86, 20], [1.05, -0.84, 16], [1.86, -0.66, 22]],
      sword: [[-0.72, -0.32, 20, [0.45, 0.85], 0.17, [0.5, 0.9]], [1.5, -0.2, 14, [0.35, 0.65], 0.14, [0.6, 1.0]]],
      crypt: [[0.45, -0.05], [-1.25, 0.15], [1.05, 0.2], [-0.05, 0.15]],
      stem: [[-1.3, -0.45, 18], [1.9, -0.25, 10], [-0.25, -0.75, 10]],
      carpet: [[-0.35, 0.5, 0.65], [0.85, 0.55, 0.5], [-1.5, 0.6, 0.4], [1.75, 0.62, 0.32], [0.25, 0.68, 0.4]],
      float: [[1.6, -0.5], [-1.55, -0.55]],
      ludwigia: [[0.55, -0.42, 12], [-1.88, -0.28, 8]],
      cabomba: [[1.55, -0.78, 10], [-0.62, -0.84, 8]],
      hair: [[-1.0, 0.42, 0.3], [1.35, 0.42, 0.28]],
      lotus: [[-0.42, 0.02]],
    };
  }
  const R = rnd(9001 + layout * 7919);
  const nRock = rocks.length;
  const taken = rocks.map(([x, z, r]) => [x, z, r + 0.12]);
  // tall back plants may grow behind a rock (only its core is off limits)
  const free = (x, z, r, rockK) => taken.every(([tx, tz, tr], i) => Math.hypot(x - tx, (z - tz) * 1.3) > r + tr * (i < nRock ? rockK : 1));
  // place n items in a band; keep them apart from rocks and from each other
  const pick = (n, x0, x1, z0, z1, r, keep = true, rockK = 1) => {
    const out = [];
    for (let tries = 0; out.length < n && tries < 600; tries++) {
      const x = x0 + R() * (x1 - x0), z = z0 + R() * (z1 - z0);
      if (!free(x, z, r, rockK)) continue;
      out.push([x, z]);
      if (keep) taken.push([x, z, r]);
    }
    return out;
  };
  // a few styles so tanks differ in character, not only in jitter
  const style = layout % 3; // 0: island in the middle, 1: heavy left, 2: heavy right
  const side = style === 1 ? -1 : style === 2 ? 1 : 0;
  const bx = (lo, hi) => side ? [side < 0 ? lo : -hi * 0.4, side < 0 ? hi * 0.4 : hi] : [lo, hi];
  const nVal = 4 + Math.floor(R() * 3);
  const val = pick(nVal, -1.95, 1.95, -0.9, -0.62, 0.2, true, 0.45).map(([x, z]) => [x, z, 16 + Math.floor(R() * 14)]);
  const [sx0, sx1] = bx(-1.6, 1.6);
  const sword = pick(1 + Math.floor(R() * 2) + (style === 0 ? 1 : 0), sx0, sx1, -0.4, -0.05, 0.3).map(([x, z]) => { const big = 0.55 + R() * 0.35; return [x, z, 12 + Math.floor(R() * 10), [big * 0.53, big], 0.12 + big * 0.06, [0.5, 0.95]]; });
  if (style === 0) sword.push(...pick(1, -0.4, 0.4, -0.15, 0.1, 0.28).map(([x, z]) => [x, z, 18, [0.4, 0.75], 0.16, [0.5, 0.9]]));
  const crypt = pick(3 + Math.floor(R() * 3), -1.8, 1.8, -0.1, 0.32, 0.14);
  const [tx0, tx1] = bx(-1.9, 1.9);
  const stem = pick(3 + Math.floor(R() * 2), tx0, tx1, -0.85, -0.3, 0.18, true, 0.5).map(([x, z]) => [x, z, 10 + Math.floor(R() * 10)]);
  const carpet = pick(3 + Math.floor(R() * 3), -1.7, 1.7, 0.45, 0.7, 0.25, false).map(([x, z]) => [x, z, 0.3 + R() * 0.35]);
  const float = [[-1.6 + R() * 3.2, -0.6 + R() * 0.3], [-1.6 + R() * 3.2, -0.6 + R() * 0.3]];
  const ludwigia = pick(2, -1.9, 1.9, -0.55, -0.15, 0.18, true, 0.6).map(([x, z]) => [x, z, 8 + Math.floor(R() * 6)]);
  const cabomba = pick(2, -1.9, 1.9, -0.88, -0.6, 0.18, true, 0.45).map(([x, z]) => [x, z, 7 + Math.floor(R() * 5)]);
  const hair = pick(2, -1.7, 1.7, 0.3, 0.5, 0.25, true).map(([x, z]) => [x, z, 0.22 + R() * 0.1]);
  const lotus = pick(1, -1.2, 1.2, -0.2, 0.15, 0.25, true);
  return { val, sword, crypt, stem, carpet, float, ludwigia, cabomba, hair, lotus };
}

let TX = null; // leaf textures are shared by every layout

/**
 * Builds all plants of the tank. env: { sandY, SURF, BOT, TW, TD, lite, rocks: [[x,z,r]], woodPoints: [Vector3] }
 * Returns { group, floaters } (floaters = floating leaves for gentle drift).
 */
export function buildPlants(env) {
  const { sandY, SURF, lite } = env;
  const L = plantLayout(env.layout || 0, env.rocks);
  const R = rnd(2024 + (env.layout || 0) * 977);
  const group = new THREE.Group();
  const dens = lite ? 0.55 : 1;

  // ---- tape grass along the back
  const val = new Batch();
  for (const [cx, cz, n] of L.val) {
    for (let i = 0; i < Math.round(n * dens); i++) {
      const x = cx + (R() - 0.5) * 0.4, z = cz + (R() - 0.5) * 0.22;
      const y0 = sandY(x, z) - 0.02;
      const room = SURF - y0 - 0.05;
      const len = Math.min(room * 1.08, 0.8 + R() * 1.4);
      // ribbons that reach the surface lie over toward the front
      const g = leafCard({ len, wid: 0.03 + R() * 0.018, segs: 16, bend: 0.1 + R() * 0.3 + (len > room * 0.9 ? 0.45 : 0), fold: 0.12, twist: (R() - 0.5) * 3 });
      g.rotateY(inward(x, z, R, 2.2));
      g.translate(x, y0, z);
      val.add(g, y0, 0.03 + R() * 0.02, tint(R, (R() - 0.5) * 0.04));
    }
  }

  // ---- rosette plants: amazon swords (mid-back) and crypts (mid-ground)
  const sword = new Batch(), crypt = new Batch();
  const rosette = (batch, cx, cz, n, lenR, widR, bendR, flex, lift = 0) => {
    const y0 = sandY(cx, cz) - 0.02;
    for (let i = 0; i < n; i++) {
      const inner = i / n;
      const len = lenR[0] + R() * (lenR[1] - lenR[0]) * (1 - inner * 0.4);
      const g = leafCard({ len, wid: widR * (0.8 + R() * 0.4), segs: 10, bend: bendR[0] + R() * (bendR[1] - bendR[0]) + (1 - inner) * 0.3, fold: 0.2, twist: (R() - 0.5) * 0.5 });
      g.rotateX(-lift * (1 - inner));
      g.rotateY((i * 2.399) + R() * 0.3); // golden-angle phyllotaxis
      g.translate(cx + (R() - 0.5) * 0.03, y0, cz + (R() - 0.5) * 0.03);
      batch.add(g, y0, flex, tint(R, (R() - 0.5) * 0.03, -0.1 * inner));
    }
  };
  for (const [x, z, n, lenR, wid, bendR] of L.sword) {
    rosette(sword, x, z, Math.round(n * dens) + 4, lenR, wid, bendR, 0.02);
  }
  for (const [x, z] of L.crypt) {
    rosette(crypt, x, z, Math.round(9 * dens) + 3, [0.16, 0.3], 0.085, [0.6, 1.1], 0.015);
  }

  // ---- anubias on the rocks, java fern on the driftwood
  const anub = new Batch(), fern = new Batch();
  for (const [x, y, z, n] of env.anubiasSpots) {
    for (let i = 0; i < Math.round(n * dens) + 2; i++) {
      const g = leafCard({ len: 0.16 + R() * 0.1, wid: 0.11 + R() * 0.03, segs: 6, bend: 0.5 + R() * 0.6, fold: 0.12 });
      g.rotateX(-0.25);
      g.rotateY(R() * Math.PI * 2);
      g.translate(x + (R() - 0.5) * 0.12, y, z + (R() - 0.5) * 0.08);
      anub.add(g, y, 0.008, tint(R, 0, -0.05));
    }
  }
  for (const [x, y, z, n] of env.fernSpots) {
    for (let i = 0; i < Math.round(n * dens) + 2; i++) {
      const g = leafCard({ len: 0.25 + R() * 0.25, wid: 0.06 + R() * 0.02, segs: 9, bend: 0.5 + R() * 0.7, fold: 0.18, twist: (R() - 0.5) * 0.6 });
      g.rotateX(-0.3 + R() * 0.2);
      g.rotateY(inward(x, z, R, 3.5));
      g.translate(x + (R() - 0.5) * 0.08, y, z + (R() - 0.5) * 0.06);
      fern.add(g, y, 0.02, tint(R));
    }
  }

  // ---- stem plants (rotala-like): whorls of small leaves, red tops; a dense bush in the back left
  const stem = new Batch(), stalk = new Batch();
  const stemSpots = L.stem;
  for (const [cx, cz, n] of stemSpots) {
    for (let s = 0; s < Math.round(n * dens) + 2; s++) {
      const x = cx + (R() - 0.5) * 0.32, z = cz + (R() - 0.5) * 0.22;
      const y0 = sandY(x, z) - 0.02;
      const len = Math.min(SURF - y0 - 0.08, 0.6 + R() * 0.9);
      const lean = R() * 0.2;
      const st = leafCard({ len, wid: 0.008, segs: 8, bend: lean, fold: 0 });
      const ry = inward(x, z, R, 2.5);
      st.rotateY(ry);
      st.translate(x, y0, z);
      stalk.add(st, y0, 0.03, new THREE.Color(0.6, 0.45, 0.35));
      for (let h = 0.06; h < len; h += 0.04 + R() * 0.012) {
        const t = h / len;
        // follow the stem's arc
        const th = lean * t * 1.6;
        const ly = len * t * (Math.abs(th) > 0.001 ? Math.sin(th) / th : 1);
        const lz = len * t * (Math.abs(th) > 0.001 ? (1 - Math.cos(th)) / th : 0);
        const off = new THREE.Vector3(0, ly, lz).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
        for (let k = 0; k < 4; k++) {
          const lg = leafCard({ len: 0.06 + 0.03 * Math.sin(Math.PI * Math.min(1, t * 1.3)), wid: 0.022, segs: 3, bend: 0.4, fold: 0.1 });
          lg.rotateX(0.75 + (1 - t) * 0.35);
          lg.rotateY((k * Math.PI) / 2 + h * 7);
          lg.translate(x + off.x, y0 + off.y, z + off.z);
          // younger leaves at the top catch the most light and turn red; lower ones stay green
          const red = Math.min(1, Math.max(0, (t - 0.55) / 0.35));
          const c = new THREE.Color(0.36, 0.62, 0.2).lerp(new THREE.Color(0.95, 0.32, 0.26), red).multiplyScalar(0.85 + R() * 0.3);
          stem.add(lg, y0, 0.03, c);
        }
      }
    }
  }

  if (!TX) { TX = {}; for (const k in LEAVES) TX[k] = LEAVES[k](); }
  const tx = TX;
  for (const [b, map, o, id] of [
    [val, tx.val, { glow: 0.2, roughness: 0.6 }, 'val'],
    [sword, tx.sword, { glow: 0.12, roughness: 0.45 }, 'sword'],
    [crypt, tx.crypt, { glow: 0.08, roughness: 0.5 }, 'crypt'],
    [anub, tx.anubias, { glow: 0.03, roughness: 0.3 }, 'anub'],
    [fern, tx.fern, { glow: 0.08, roughness: 0.5 }, 'fern'],
    [stem, tx.stem, { glow: 0.16, roughness: 0.55 }, 'stem'],
    [stalk, tx.stem, { glow: 0.05 }, 'stem'],
  ]) {
    const m = b.mesh(map, o);
    if (m) { m.userData.plant = id; group.add(m); }
  }

  // ---- carpet of tiny round leaves in the foreground (instanced)
  const cN = lite ? 2200 : 6000;
  const cGeo = new THREE.PlaneGeometry(0.042, 0.042);
  cGeo.rotateX(-Math.PI / 2);
  const cMat = aquaPatch(new THREE.MeshStandardMaterial({ map: tx.carpet, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.6 }), { glow: 0.06 });
  const carpet = new THREE.InstancedMesh(cGeo, cMat, cN);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), v = new THREE.Vector3(), e = new THREE.Euler(), col = new THREE.Color();
  const patches = L.carpet;
  for (let i = 0; i < cN; i++) {
    const p = patches[i % patches.length];
    const a = R() * Math.PI * 2, d = Math.pow(R(), 0.7) * p[2];
    const x = p[0] + Math.cos(a) * d, z = Math.min(env.TD / 2 - 0.03, p[1] + Math.sin(a) * d * 0.55);
    const layer = R() * R() * 0.035;
    e.set((R() - 0.5) * 1.1, R() * 6.28, (R() - 0.5) * 1.1);
    q.setFromEuler(e);
    const k = 0.7 + R() * 0.7;
    m4.compose(v.set(x, sandY(x, z) + 0.006 + layer, z), q, sc.set(k, k, k));
    carpet.setMatrixAt(i, m4);
    carpet.setColorAt(i, col.setRGB(1, 1, 1).multiplyScalar(0.55 + layer * 12 + R() * 0.25));
  }
  carpet.receiveShadow = true;
  carpet.userData.plant = 'carpet';
  group.add(carpet);
  // dense dark runners and lower leaves beneath, so the carpet reads as one mat
  const bN = lite ? 500 : 1400;
  const bed = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.03, 1), aquaPatch(new THREE.MeshStandardMaterial({ roughness: 1 })), bN);
  for (let i = 0; i < bN; i++) {
    const p = patches[i % patches.length];
    const a = R() * Math.PI * 2, d = Math.pow(R(), 0.8) * p[2] * 0.92;
    const x = p[0] + Math.cos(a) * d, z = Math.min(env.TD / 2 - 0.04, p[1] + Math.sin(a) * d * 0.55);
    e.set(0, R() * 6.28, 0);
    q.setFromEuler(e);
    const k = 0.8 + R() * 0.8;
    m4.compose(v.set(x, sandY(x, z) + 0.004, z), q, sc.set(k * 1.4, k * 0.45, k * 1.4));
    bed.setMatrixAt(i, m4);
    bed.setColorAt(i, col.setHSL(0.26 + R() * 0.05, 0.55, 0.07 + R() * 0.05));
  }
  bed.receiveShadow = true;
  bed.userData.plant = 'carpet';
  group.add(bed);

  // ---- floating plants on the surface (cast dappled shadows)
  const fN = lite ? 50 : 120;
  const fGeo = new THREE.CircleGeometry(0.035, 10);
  fGeo.rotateX(-Math.PI / 2);
  const fMat = aquaPatch(new THREE.MeshStandardMaterial({ map: tx.float, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.4 }), { glow: 0.1 });
  const floaters = new THREE.InstancedMesh(fGeo, fMat, fN);
  const fl = [];
  for (let i = 0; i < fN; i++) {
    const p = i % 3 === 0 ? L.float[0] : L.float[1];
    const a = R() * 6.28, d = Math.sqrt(R()) * 0.42;
    fl.push({ x: p[0] + Math.cos(a) * d, z: p[1] + Math.sin(a) * d * 0.7, r: R() * 6.28, k: 0.6 + R() * 0.8, ph: R() * 6.28 });
    floaters.setColorAt(i, col.setRGB(1, 1, 1).multiplyScalar(0.8 + R() * 0.3));
  }
  floaters.castShadow = true;
  floaters.userData.leaves = fl;
  floaters.userData.plant = 'float';
  group.add(floaters);
  buildShopPlants(env, L, group, tx, dens);
  return { group, floaters };
}

/** the plants bought in the shop (only the owned ones are built) */
function buildShopPlants(env, L, group, tx, dens) {
  const own = new Set(env.owned || []);
  if (!own.size) return;
  const { sandY, SURF } = env;
  const R = rnd(5003 + (env.layout || 0) * 131);
  const add = (b, map, o, id) => { const m = b.mesh(map, o); if (m) { m.userData.plant = id; group.add(m); } };

  // stem plants with whorls of leaves along an arcing stem
  const bush = (spots, o) => {
    const leaf = new Batch(), stalk = new Batch();
    for (const [cx, cz, n] of spots) {
      for (let s = 0; s < Math.round(n * dens) + 2; s++) {
        const x = cx + (R() - 0.5) * 0.28, z = cz + (R() - 0.5) * 0.2;
        const y0 = sandY(x, z) - 0.02;
        const len = Math.min(SURF - y0 - 0.08, o.h[0] + R() * (o.h[1] - o.h[0]));
        const lean = R() * 0.22, ry = inward(x, z, R, 2.5);
        const st = leafCard({ len, wid: o.stemW, segs: 8, bend: lean, fold: 0 });
        st.rotateY(ry); st.translate(x, y0, z);
        stalk.add(st, y0, 0.03, o.stemCol);
        for (let h = 0.05; h < len; h += o.step * (0.85 + R() * 0.3)) {
          const t = h / len, th = lean * t * 1.6;
          const ly = len * t * (Math.abs(th) > 0.001 ? Math.sin(th) / th : 1);
          const lz = len * t * (Math.abs(th) > 0.001 ? (1 - Math.cos(th)) / th : 0);
          const off = new THREE.Vector3(0, ly, lz).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
          for (let k = 0; k < o.per; k++) {
            const lg = leafCard({ len: o.leafLen * (0.8 + 0.4 * Math.sin(Math.PI * Math.min(1, t * 1.2))), wid: o.leafW, segs: 3, bend: o.bend, fold: 0.1 });
            lg.rotateX(o.tilt + (1 - t) * 0.3);
            lg.rotateY((k * Math.PI * 2) / o.per + h * 9);
            lg.translate(x + off.x, y0 + off.y, z + off.z);
            leaf.add(lg, y0, 0.03, o.col(t).multiplyScalar(0.85 + R() * 0.3));
          }
        }
      }
    }
    return [leaf, stalk];
  };
  if (own.has('ludwigia')) {
    const [lf, st] = bush(L.ludwigia, {
      h: [0.45, 1.0], stemW: 0.01, stemCol: new THREE.Color(0.75, 0.38, 0.3), step: 0.05, per: 2, leafLen: 0.075, leafW: 0.05, bend: 0.25, tilt: 1.0,
      col: (t) => new THREE.Color(0.95, 0.85, 0.75).lerp(new THREE.Color(1.15, 0.95, 0.8), t),
    });
    add(lf, tx.ludwigia, { glow: 0.14, roughness: 0.5 }, 'ludwigia'); add(st, tx.stem, { glow: 0.05 }, 'ludwigia');
  }
  if (own.has('cabomba')) {
    const [lf, st] = bush(L.cabomba, {
      h: [0.7, 1.4], stemW: 0.007, stemCol: new THREE.Color(0.55, 0.62, 0.4), step: 0.035, per: 6, leafLen: 0.07, leafW: 0.03, bend: 0.15, tilt: 1.35,
      col: (t) => new THREE.Color(0.9, 0.95, 0.85).lerp(new THREE.Color(1.1, 1.15, 0.95), t),
    });
    add(lf, tx.cabomba, { glow: 0.2, roughness: 0.6 }, 'cabomba'); add(st, tx.stem, { glow: 0.05 }, 'cabomba');
  }
  if (own.has('hair')) {
    // dense tufts of fine blades in the foreground
    const b = new Batch();
    for (const [cx, cz, rad] of L.hair) {
      for (let t = 0; t < Math.round(70 * dens); t++) {
        const a = R() * 6.28, d = Math.sqrt(R()) * rad;
        const x = cx + Math.cos(a) * d, z = Math.min(env.TD / 2 - 0.04, cz + Math.sin(a) * d * 0.6);
        const y0 = sandY(x, z) - 0.01;
        for (let k = 0; k < 5; k++) {
          const g = leafCard({ len: 0.07 + R() * 0.1, wid: 0.007, segs: 4, bend: 0.2 + R() * 0.5, fold: 0 });
          g.rotateY(R() * 6.28); g.translate(x + (R() - 0.5) * 0.015, y0, z + (R() - 0.5) * 0.015);
          b.add(g, y0, 0.01, new THREE.Color(1, 1, 1).multiplyScalar(0.75 + R() * 0.4));
        }
      }
    }
    add(b, tx.hair, { glow: 0.12, roughness: 0.6 }, 'hair');
  }
  if (own.has('moss')) {
    // fuzzy cushions on the driftwood and rocks: many tiny fronds in every direction
    const b = new Batch();
    const spots = [...(env.fernSpots || []), ...(env.anubiasSpots || [])];
    for (const [sx, sy, sz] of spots) {
      for (let c = 0; c < 3; c++) {
        const cx = sx + (R() - 0.5) * 0.22, cy = sy - 0.04 + R() * 0.06, cz = sz + (R() - 0.5) * 0.12;
        for (let k = 0; k < Math.round(80 * dens); k++) {
          const g = leafCard({ len: 0.05 + R() * 0.04, wid: 0.032, segs: 2, bend: 0.3, fold: 0.05 });
          g.rotateX(R() * 1.6 - 0.3); g.rotateY(R() * 6.28);
          const a = R() * 6.28, d = Math.sqrt(R()) * 0.09;
          g.translate(cx + Math.cos(a) * d, cy + R() * 0.025, cz + Math.sin(a) * d * 0.8);
          b.add(g, cy, 0.006, new THREE.Color(1.15, 1.3, 1.05).multiplyScalar(0.8 + R() * 0.5));
        }
      }
    }
    add(b, tx.moss, { glow: 0.05, roughness: 0.8 }, 'moss');
  }
  if (own.has('lotus')) {
    const b = new Batch(), st = new Batch();
    for (const [x, z] of L.lotus) {
      const y0 = sandY(x, z) - 0.02;
      // underwater leaves: a rosette on short petioles
      for (let i = 0; i < 13; i++) {
        const g = leafCard({ len: 0.42 + R() * 0.2, wid: 0.26 + R() * 0.07, segs: 10, bend: 0.7 + R() * 0.5, fold: 0.08 });
        g.rotateY(i * 2.399 + R() * 0.3);
        g.translate(x, y0, z);
        b.add(g, y0, 0.02, new THREE.Color(1, 1, 1).multiplyScalar(0.8 + R() * 0.35));
      }
      // a few pads on long stems lying on the surface
      for (let i = 0; i < 3; i++) {
        const a = R() * 6.28, d = 0.15 + R() * 0.35;
        const px = x + Math.cos(a) * d, pz = Math.max(-env.TD / 2 + 0.2, Math.min(env.TD / 2 - 0.2, z + Math.sin(a) * d));
        const top = new THREE.Vector3(px, SURF - 0.01, pz), base = new THREE.Vector3(x, y0, z);
        const L2 = top.distanceTo(base);
        const stalk = leafCard({ len: L2, wid: 0.006, segs: 6, bend: 0.05, fold: 0 });
        const dir = top.clone().sub(base).normalize();
        stalk.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir));
        stalk.translate(x, y0, z);
        st.add(stalk, y0, 0.03, new THREE.Color(0.6, 0.3, 0.3));
        const pad = new THREE.CircleGeometry(0.11 + R() * 0.04, 20);
        const uv = pad.attributes.uv;
        for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k), 0.45 + uv.getY(k) * 0.55);
        pad.rotateX(-Math.PI / 2); pad.rotateY(R() * 6.28);
        pad.translate(px, SURF - 0.008, pz);
        b.add(pad, SURF - 0.3, 0.0, new THREE.Color(1.1, 1.1, 1.1));
      }
    }
    add(b, tx.lotus, { glow: 0.08, roughness: 0.4 }, 'lotus'); add(st, tx.stem, { glow: 0.03 }, 'lotus');
  }
}

export function updateFloaters(floaters, time, surfY, TW, TD) {
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), v = new THREE.Vector3(), e = new THREE.Euler();
  floaters.userData.leaves.forEach((f, i) => {
    const x = Math.max(-TW / 2 + 0.05, Math.min(TW / 2 - 0.05, f.x + Math.sin(time * 0.1 + f.ph) * 0.04));
    const z = Math.max(-TD / 2 + 0.05, Math.min(TD / 2 - 0.05, f.z + Math.cos(time * 0.08 + f.ph) * 0.03));
    e.set(Math.sin(time * 0.7 + f.ph) * 0.06, f.r + time * 0.02, Math.cos(time * 0.6 + f.ph) * 0.06);
    q.setFromEuler(e);
    m4.compose(v.set(x, surfY + 0.004, z), q, sc.set(f.k, f.k, f.k));
    floaters.setMatrixAt(i, m4);
  });
  floaters.instanceMatrix.needsUpdate = true;
}
