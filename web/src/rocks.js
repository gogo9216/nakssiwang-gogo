// Realistic boulders: noise-displaced shapes with fractured faces and flat bottoms, painted with a
// procedural rock texture (grains, cracks, lichen) mapped triplanar in world space, so there are
// no UV seams or stretching. Bump detail, moss on upward faces, a wet band at the waterline, snow.
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// 3D value noise for shaping
function hash3(x, y, z) { const h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return h - Math.floor(h); }
function vnoise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  const fx = x - xi, fy = y - yi, fz = z - zi;
  const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy), sz = fz * fz * (3 - 2 * fz);
  const l = (a, b, t) => a + (b - a) * t;
  const c = (dx, dy, dz) => hash3(xi + dx, yi + dy, zi + dz);
  return l(l(l(c(0, 0, 0), c(1, 0, 0), sx), l(c(0, 1, 0), c(1, 1, 0), sx), sy),
    l(l(c(0, 0, 1), c(1, 0, 1), sx), l(c(0, 1, 1), c(1, 1, 1), sx), sy), sz);
}
function fbm3(x, y, z, o = 4) { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * vnoise3(x * f, y * f, z * f); f *= 2.1; a *= 0.5; } return s; }

/** a boulder shape: lumpy, with a few broken flat faces and a flat base sitting in the ground */
export function rockGeometry(seed, detail = 3) {
  const r = rng(seed * 977 + 13);
  let g = new THREE.IcosahedronGeometry(1, detail);
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  g = mergeVertices(g);
  const p = g.attributes.position;
  const off = [r() * 50, r() * 50, r() * 50];
  const cuts = [];
  const nc = 2 + Math.floor(r() * 4);
  for (let i = 0; i < nc; i++) {
    const n = new THREE.Vector3(r() - 0.5, (r() - 0.3) * 0.8, r() - 0.5).normalize();
    cuts.push({ n, d: 0.62 + r() * 0.25 });
  }
  const elong = [0.85 + r() * 0.45, 0.85 + r() * 0.35, 0.85 + r() * 0.35];
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const d = 1 + (fbm3(v.x * 1.3 + off[0], v.y * 1.3 + off[1], v.z * 1.3 + off[2]) - 0.5) * 0.5
      + (fbm3(v.x * 4 + off[1], v.y * 4 + off[2], v.z * 4 + off[0], 3) - 0.5) * 0.12;
    v.multiplyScalar(d);
    v.set(v.x * elong[0], v.y * elong[1], v.z * elong[2]);
    // fracture planes: everything past a plane is pushed back onto it
    for (const c of cuts) { const k = v.dot(c.n) - c.d; if (k > 0) v.addScaledVector(c.n, -k * 0.92); }
    if (v.y < -0.3) v.y = -0.3 - (v.y + 0.3) * 0.08; // flat base
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}

let TEX = null;
/** rock albedo + height textures (tileable) */
export function rockTextures() {
  if (TEX) return TEX;
  const S = 512, r = rng(4242);
  // tileable value noise into a float field
  const field = (cells0, oct, seed) => {
    const rr = rng(seed), acc = new Float32Array(S * S);
    let amp = 1, tot = 0;
    for (let o = 0; o < oct; o++) {
      const cells = cells0 << o, grid = new Float32Array(cells * cells);
      for (let i = 0; i < grid.length; i++) grid[i] = rr();
      for (let y = 0; y < S; y++) {
        const gy = (y / S) * cells, y0 = Math.floor(gy), fy = gy - y0, sy = fy * fy * (3 - 2 * fy);
        for (let x = 0; x < S; x++) {
          const gx = (x / S) * cells, x0 = Math.floor(gx), fx = gx - x0, sx = fx * fx * (3 - 2 * fx);
          const a = grid[(y0 % cells) * cells + (x0 % cells)], b = grid[(y0 % cells) * cells + ((x0 + 1) % cells)];
          const c = grid[((y0 + 1) % cells) * cells + (x0 % cells)], d = grid[((y0 + 1) % cells) * cells + ((x0 + 1) % cells)];
          acc[y * S + x] += amp * (a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy);
        }
      }
      tot += amp; amp *= 0.55;
    }
    for (let i = 0; i < acc.length; i++) acc[i] /= tot;
    return acc;
  };
  const big = field(4, 5, 11), fine = field(32, 3, 23), lich = field(8, 4, 37), warp = field(6, 3, 51);
  // cracks: wandering dark lines drawn on a canvas (tiled by drawing with offsets)
  const cc = document.createElement('canvas'); cc.width = cc.height = S;
  const cg = cc.getContext('2d');
  cg.fillStyle = '#000'; cg.fillRect(0, 0, S, S);
  cg.lineCap = 'round';
  for (let k = 0; k < 18; k++) {
    let x = r() * S, y = r() * S, a = r() * Math.PI * 2;
    const len = 30 + r() * 140, w = 0.6 + r() * 2.2;
    const pts = [[x, y]];
    for (let s = 0; s < len / 6; s++) { a += (r() - 0.5) * 0.9; x += Math.cos(a) * 6; y += Math.sin(a) * 6; pts.push([x, y]); }
    for (const [ox, oy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]]) {
      // a soft weathered groove with a thin darker core
      cg.filter = 'blur(1.5px)'; cg.strokeStyle = 'rgba(255,255,255,0.35)'; cg.lineWidth = w * 3;
      cg.beginPath(); pts.forEach(([px, py], i) => (i ? cg.lineTo(px + ox, py + oy) : cg.moveTo(px + ox, py + oy))); cg.stroke();
      cg.filter = 'none'; cg.strokeStyle = `rgba(255,255,255,${0.35 + r() * 0.4})`; cg.lineWidth = w * 0.7;
      cg.beginPath(); pts.forEach(([px, py], i) => (i ? cg.lineTo(px + ox, py + oy) : cg.moveTo(px + ox, py + oy))); cg.stroke();
    }
  }
  const crack = cg.getImageData(0, 0, S, S).data;
  const alb = document.createElement('canvas'); alb.width = alb.height = S;
  const hgt = document.createElement('canvas'); hgt.width = hgt.height = S;
  const ai = alb.getContext('2d').createImageData(S, S), hi = hgt.getContext('2d').createImageData(S, S);
  for (let i = 0; i < S * S; i++) {
    const b = big[i], f = fine[i], cr = crack[i * 4] / 255, w = warp[i];
    // mineral grains: a hash per pixel gives speckles of dark and light crystals
    const hsh = Math.sin(i * 12.9898) * 43758.5453, grain = hsh - Math.floor(hsh);
    let v = 0.52 + (b - 0.5) * 0.55 + (f - 0.5) * 0.35;
    if (grain > 0.93) v += 0.16; else if (grain < 0.06) v -= 0.2;
    v -= cr * 0.3;
    // banding (sediment / weathering streaks)
    v += Math.sin((i % S) * 0.02 + w * 9) * 0.04;
    let R = v, G = v * 0.98, B = v * 0.95;
    // iron staining and lichen crusts
    const rust = Math.max(0, (b - 0.62) * 2.5) * 0.35;
    R += rust * 0.25; G += rust * 0.08; B -= rust * 0.1;
    const l = Math.max(0, (lich[i] - 0.66) * 4) * (1 - cr);
    R = R * (1 - l * 0.6) + 0.72 * l * 0.6; G = G * (1 - l * 0.6) + 0.74 * l * 0.6; B = B * (1 - l * 0.6) + 0.55 * l * 0.6;
    ai.data[i * 4] = Math.max(0, Math.min(255, R * 255));
    ai.data[i * 4 + 1] = Math.max(0, Math.min(255, G * 255));
    ai.data[i * 4 + 2] = Math.max(0, Math.min(255, B * 255));
    ai.data[i * 4 + 3] = 255;
    const h = Math.max(0, Math.min(1, 0.5 + (b - 0.5) * 0.8 + (f - 0.5) * 0.5 - cr * 0.6 + l * 0.08 + (grain > 0.93 ? 0.05 : 0)));
    hi.data[i * 4] = hi.data[i * 4 + 1] = hi.data[i * 4 + 2] = h * 255; hi.data[i * 4 + 3] = 255;
  }
  alb.getContext('2d').putImageData(ai, 0, 0);
  hgt.getContext('2d').putImageData(hi, 0, 0);
  const mk = (c, srgb) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  TEX = { alb: mk(alb, true), hgt: mk(hgt, false) };
  return TEX;
}

/**
 * Rock material for (instanced) boulders.
 * opts: moss 0..1 (green on top), snow 0..1, wetY (water level, null = none), mossColor
 */
export function rockMaterial(opts = {}) {
  const T = rockTextures();
  const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.88, metalness: 0 });
  const U = {
    uAlb: { value: T.alb }, uHgt: { value: T.hgt },
    uScale: { value: opts.scale || 0.42 },
    uMoss: { value: opts.moss || 0 }, uSnow: { value: opts.snow || 0 },
    uMossCol: { value: new THREE.Color(opts.mossColor || '#4f6a2a') },
    uWetY: { value: opts.wetY == null ? -999 : opts.wetY },
    uBump: { value: opts.bump || 0.9 },
  };
  mat.customProgramCacheKey = () => 'rock1';
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vRW; varying vec3 vRN; varying float vRY;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        mat4 rM = modelMatrix;
        #ifdef USE_INSTANCING
          rM = modelMatrix * instanceMatrix;
        #endif
        vRW = (rM * vec4(transformed, 1.0)).xyz;
        vRN = normalize(mat3(rM) * objectNormal);
        vRY = position.y;`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vRW; varying vec3 vRN; varying float vRY;
        uniform sampler2D uAlb; uniform sampler2D uHgt; uniform float uScale, uMoss, uSnow, uWetY, uBump; uniform vec3 uMossCol;
        vec3 triW(vec3 n) { vec3 w = pow(abs(n), vec3(4.0)); return w / (w.x + w.y + w.z); }
        vec4 tri(sampler2D t, vec3 p, vec3 w) {
          return texture2D(t, p.zy) * w.x + texture2D(t, p.xz + 0.31) * w.y + texture2D(t, p.xy + 0.67) * w.z;
        }`)
      .replace('#include <map_fragment>', `
        vec3 rN = normalize(vRN), rTw = triW(rN), rP = vRW * uScale;
        vec3 rAlb = tri(uAlb, rP, rTw).rgb * 0.8 + tri(uAlb, rP * 0.23 + 0.5, rTw).rgb * 0.4;
        rAlb = mix(vec3(dot(rAlb, vec3(0.333))), rAlb, 1.2); rAlb = (rAlb - 0.5) * 1.35 + 0.5;
        float rH = tri(uHgt, rP, rTw).r * 0.8 + tri(uHgt, rP * 3.1, rTw).r * 0.2;
        diffuseColor.rgb *= rAlb * 1.35;
        float rAO = 0.55 + 0.45 * smoothstep(-0.32, 0.15, vRY); // darker where the rock meets the ground
        diffuseColor.rgb *= rAO;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float rDist = length(vRW - cameraPosition);
        // moss / snow settle on upward faces, broken up by the texture
        float up = rN.y + (rH - 0.5) * 0.9 + (tri(uHgt, rP * 0.31 + 0.2, rTw).r - 0.5) * 0.8;
        float moss = smoothstep(0.55, 0.95, up) * uMoss;
        diffuseColor.rgb = mix(diffuseColor.rgb, uMossCol * (0.55 + rAlb * 0.9) * rAO, moss);
        float snow = smoothstep(0.3, 0.6, up) * uSnow;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.95, 0.98) * (0.85 + rH * 0.2), snow);
        // wet, darker band just above the waterline
        float wet = (1.0 - smoothstep(uWetY + 0.05, uWetY + 0.55, vRW.y + (rH - 0.5) * 0.25)) * step(uWetY - 0.5, vRW.y);
        diffuseColor.rgb *= 1.0 - wet * 0.45;`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor - wet * 0.45 + moss * 0.1 - snow * 0.25 + (0.5 - rH) * 0.12, 0.25, 1.0);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          // bump from the triplanar height (screen-space derivatives), fading with distance
          vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
          float dhx = dFdx(rH), dhy = dFdy(rH);
          vec3 r1 = cross(dpdy, normal), r2 = cross(normal, dpdx);
          float det = dot(dpdx, r1);
          vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
          float bk = uBump * (1.0 - moss * 0.6 - snow * 0.7) * (1.0 - smoothstep(25.0, 70.0, rDist));
          normal = normalize(abs(det) * normal - grad * bk * 0.06 / max(uScale, 0.01));
        }`);
  };
  return mat;
}
