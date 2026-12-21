// Wooden pier: weathered planks from a hand-drawn grain atlas (8 different boards: long grain
// lines bending around knots, end splits, grey weathering), each board picking its own strip and
// offset so no two look alike. Grain runs along every board, post and beam. Posts get a wet band
// and slimy algae at the waterline; the glacier pier gets snow on the up-facing surfaces.
import * as THREE from 'three';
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

export const ROWS = 8;
let ATLAS = null;
/** 1024×512 albedo atlas of 8 boards (64 px each) + a normal map from the same drawing */
export function plankAtlas() {
  if (ATLAS) return ATLAS;
  const W = 1024, H = 512, RH = H / ROWS, r = rng(777);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  for (let row = 0; row < ROWS; row++) {
    const y0 = row * RH;
    const grey = r() * 0.6;
    const L = 44 + r() * 14;
    g.fillStyle = `hsl(${26 - grey * 10}, ${34 - grey * 26}%, ${L}%)`;
    g.fillRect(0, y0, W, RH);
    const knots = Array.from({ length: 1 + Math.floor(r() * 3) }, () => ({ x: 60 + r() * (W - 120), y: y0 + 12 + r() * (RH - 24), s: 0.6 + r() * 0.8 }));
    // broad streaks of lighter / darker wood
    for (let k = 0; k < 10; k++) {
      g.fillStyle = r() < 0.5 ? 'rgba(255,240,220,0.05)' : 'rgba(40,24,10,0.06)';
      g.fillRect(0, y0 + r() * RH, W, 2 + r() * 8);
    }
    // grain lines, pushed aside by knots
    for (let k = 0; k < 70; k++) {
      const yy = y0 + 2 + r() * (RH - 4), amp = 0.6 + r() * 1.6, f = 0.004 + r() * 0.01, ph = r() * 6.28;
      g.strokeStyle = `rgba(${40 + r() * 30},${24 + r() * 16},${10},${0.1 + r() * 0.22})`;
      g.lineWidth = 0.5 + r() * 1.3;
      g.beginPath();
      for (let x = 0; x <= W; x += 6) {
        let y = yy + Math.sin(x * f + ph) * amp;
        for (const kn of knots) {
          const dx = (x - kn.x) / (22 * kn.s), dy = (yy - kn.y) / (16 * kn.s);
          y += Math.sign(yy - kn.y || 1) * 10 * kn.s * Math.exp(-dx * dx - dy * dy * 0.6);
        }
        y = Math.min(y0 + RH - 1, Math.max(y0 + 1, y));
        if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
    }
    // knots: dark core with rings
    for (const kn of knots) {
      for (let i = 5; i >= 0; i--) {
        g.strokeStyle = `rgba(50,28,12,${0.25 + (5 - i) * 0.08})`;
        g.lineWidth = 1;
        g.beginPath(); g.ellipse(kn.x, kn.y, (3 + i * 2.6) * kn.s * 1.6, (2 + i * 1.6) * kn.s, 0, 0, Math.PI * 2); g.stroke();
      }
      g.fillStyle = 'rgba(30,16,6,0.85)';
      g.beginPath(); g.ellipse(kn.x, kn.y, 3.5 * kn.s * 1.6, 2.2 * kn.s, 0, 0, Math.PI * 2); g.fill();
    }
    // end splits (checks) running in from both ends, and a few along the middle
    for (let k = 0; k < 6; k++) {
      const fromLeft = r() < 0.5, len = 30 + r() * 120, yy = y0 + 6 + r() * (RH - 12);
      const xs = k < 4 ? (fromLeft ? 0 : W - len) : 100 + r() * (W - 300);
      g.strokeStyle = 'rgba(20,12,6,0.75)'; g.lineWidth = 0.8 + r() * 1.2;
      g.beginPath(); g.moveTo(xs, yy);
      for (let x = 0; x < len; x += 8) g.lineTo(xs + x, yy + (r() - 0.5) * 1.6);
      g.stroke();
    }
    // weathering: silver-grey sun bleaching and dark water stains
    for (let k = 0; k < 40; k++) {
      g.fillStyle = r() < 0.6 ? `rgba(170,168,160,${0.04 + grey * 0.08})` : 'rgba(30,22,14,0.05)';
      g.beginPath(); g.ellipse(r() * W, y0 + r() * RH, 20 + r() * 80, 3 + r() * 10, 0, 0, Math.PI * 2); g.fill();
    }
    // worn, darker long edges
    g.fillStyle = 'rgba(25,15,8,0.35)';
    g.fillRect(0, y0, W, 2); g.fillRect(0, y0 + RH - 2, W, 2);
  }
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  map.wrapS = THREE.RepeatWrapping; map.wrapT = THREE.ClampToEdgeWrapping;
  const normal = normalMapFrom(c, 3.2);
  normal.anisotropy = 8; normal.wrapT = THREE.ClampToEdgeWrapping;
  ATLAS = { map, normal };
  return ATLAS;
}

/**
 * Remap a box/cylinder's UVs onto one atlas strip. `along` = which uv axis runs along the grain
 * ('u' for boxes whose length is along x, 'v' for cylinders whose length is vertical).
 */
export function atlasUV(geo, r, along = 'u', len = 0.6) {
  const row = Math.floor(r() * ROWS), off = r() * (1 - len);
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    const a = along === 'u' ? uv.getX(i) : uv.getY(i), b = along === 'u' ? uv.getY(i) : uv.getX(i);
    uv.setXY(i, off + a * len, (row + 0.08 + b * 0.84) / ROWS);
  }
  return geo;
}

/** per-vertex colour for a whole piece (weathering variation between boards) */
export function tintGeo(geo, col) {
  const n = geo.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = col.r; a[i * 3 + 1] = col.g; a[i * 3 + 2] = col.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return geo;
}

/** wood material: atlas + normal map, vertex tint, waterline wet/algae band, optional snow */
export function woodMaterial(opts = {}) {
  const A = plankAtlas();
  const mat = new THREE.MeshStandardMaterial({
    map: A.map, normalMap: A.normal, normalScale: new THREE.Vector2(0.7, 0.7),
    color: opts.color || '#ffffff', roughness: 0.86, vertexColors: true,
  });
  const U = { uSnow: { value: opts.snow || 0 }, uSeaY: { value: 0 } };
  mat.customProgramCacheKey = () => 'wood1';
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWW; varying vec3 vWN;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        vWW = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vWN = normalize(mat3(modelMatrix) * objectNormal);`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWW; varying vec3 vWN; uniform float uSnow, uSeaY;
        float wHash(vec2 p) { p = mod(floor(p * 4.0), 289.0); float x = mod((p.x * 34.0 + 1.0) * p.x, 289.0); x = mod(x + p.y, 289.0); x = mod((x * 34.0 + 1.0) * x, 289.0); x = mod(x + p.x, 289.0); x = mod((x * 34.0 + 1.0) * x, 289.0); return x / 289.0; } // integer-only: exact on phones
        float wNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(wHash(i), wHash(i + vec2(1, 0)), f.x), mix(wHash(i + vec2(0, 1)), wHash(i + vec2(1, 1)), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float wn = wNoise(vWW.xz * 3.0 + vWW.y * 2.0) * 0.6 + wNoise(vWW.xz * 9.0 + vWW.y * 7.0) * 0.4;
        float hY = vWW.y - uSeaY + (wn - 0.5) * 0.18;
        float wWet = 1.0 - smoothstep(0.05, 0.45, hY);
        float wAlg = 1.0 - smoothstep(-0.25, 0.04, hY);
        diffuseColor.rgb *= 1.0 - wWet * 0.45;
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.07, 0.1, 0.04), vec3(0.18, 0.22, 0.08), wn), wAlg * 0.85);
        float wSnow = uSnow * smoothstep(0.55, 0.9, vWN.y) * smoothstep(0.35, 0.6, wn + (diffuseColor.g - 0.3) * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.9, 0.93, 0.97), wSnow);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor - wWet * 0.4 - wAlg * 0.2 - wSnow * 0.2, 0.2, 1.0);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        normal = normalize(mix(normal, normalize((viewMatrix * vec4(vWN, 0.0)).xyz), wSnow * 0.8 + wAlg * 0.4));`);
  };
  return mat;
}
