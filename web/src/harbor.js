// Breakwater textures: weathered cast concrete (aggregate, pinholes, hairline cracks, form seams),
// mapped triplanar in world space so the deck, the walls and every tetrapod share one seamless look.
// A tide zone near sea level adds dark algae, barnacle crusts and a wet band; above it rain grime
// runs down in vertical streaks. The same shader paints the lighthouse (painted rendering, rust).
import * as THREE from 'three';

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// tileable value noise on a grid of `n` cells
function tileNoise(S, n, r) {
  const g = new Float32Array(n * n).map(() => r());
  const out = new Float32Array(S * S);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const fx = (x / S) * n, fy = (y / S) * n, xi = Math.floor(fx), yi = Math.floor(fy);
    let tx = fx - xi, ty = fy - yi; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
    const a = g[(yi % n) * n + (xi % n)], b = g[(yi % n) * n + ((xi + 1) % n)];
    const c = g[((yi + 1) % n) * n + (xi % n)], d = g[((yi + 1) % n) * n + ((xi + 1) % n)];
    out[y * S + x] = (a + (b - a) * tx) * (1 - ty) + (c + (d - c) * tx) * ty;
  }
  return out;
}

let CACHE = null;
/** 512² albedo (grey, R channel = luminance detail) and height: aggregate, pores, cracks, seams */
export function concreteTextures() {
  if (CACHE) return CACHE;
  const S = 512, r = rng(4242);
  const f1 = tileNoise(S, 4, r), f2 = tileNoise(S, 16, r), f3 = tileNoise(S, 64, r), f4 = tileNoise(S, 128, r);
  const lum = new Float32Array(S * S), hgt = new Float32Array(S * S);
  for (let i = 0; i < S * S; i++) {
    const blot = f1[i] * 0.5 + f2[i] * 0.3 + f3[i] * 0.2;
    lum[i] = 0.62 + (blot - 0.5) * 0.4 + (f4[i] - 0.5) * 0.04;
    hgt[i] = 0.5 + (f3[i] - 0.5) * 0.3 + (f4[i] - 0.5) * 0.25;
  }
  const stamp = (cx, cy, rad, dl, dh) => {
    const R = Math.ceil(rad + 1);
    for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) {
      const d = Math.hypot(x, y) / rad; if (d > 1) continue;
      const k = 1 - d * d, i = (((cy + y) % S + S) % S) * S + (((cx + x) % S + S) % S);
      lum[i] += dl * k; hgt[i] += dh * k;
    }
  };
  // exposed aggregate: light and dark stones
  for (let k = 0; k < 1400; k++) stamp((r() * S) | 0, (r() * S) | 0, 1.5 + r() * 3.5, (r() < 0.5 ? 0.06 : -0.05) * (0.5 + r()), 0.2);
  // pinholes (air voids)
  for (let k = 0; k < 900; k++) stamp((r() * S) | 0, (r() * S) | 0, 1.0 + r() * 1.8, -0.18, -0.55);
  // hairline cracks: wandering lines
  for (let c = 0; c < 9; c++) {
    let x = r() * S, y = r() * S, a = r() * Math.PI * 2;
    const len = 60 + r() * 160;
    for (let s = 0; s < len; s++) {
      a += (r() - 0.5) * 0.5; x += Math.cos(a); y += Math.sin(a);
      stamp(x | 0, y | 0, 0.9, -0.16, -0.35);
    }
  }
  // formwork seam: one faint horizontal line (repeats every tile)
  for (let x = 0; x < S; x++) for (let w = -1; w <= 1; w++) {
    const i = ((S * 0.5 + w + Math.round(Math.sin(x * 0.05) * 1.5)) | 0) * S + x;
    lum[i] -= 0.06 * (1 - Math.abs(w) * 0.5); hgt[i] -= 0.12;
  }
  const mk = (arr) => {
    const d = new Uint8Array(S * S * 4);
    for (let i = 0; i < S * S; i++) {
      const v = Math.max(0, Math.min(255, arr[i] * 255));
      d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = v; d[i * 4 + 3] = 255;
    }
    const t = new THREE.DataTexture(d, S, S);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4;
    t.needsUpdate = true;
    return t;
  };
  CACHE = { lum: mk(lum), hgt: mk(hgt) };
  return CACHE;
}

/**
 * Concrete / painted material.
 * opts: color (base tint), scale (texture repeats per metre), seaY (sea level), tide (0..1 strength
 * of the algae/barnacle zone), grime (vertical streaks), paint (1 = smooth painted surface with
 * flaking and rust), joints (deck expansion joints every n metres along z, 0 = none), puddles.
 */
export function concreteMaterial(opts = {}) {
  const T = concreteTextures();
  const mat = new THREE.MeshStandardMaterial({ color: opts.color || '#a09e96', roughness: opts.paint ? 0.55 : 0.92, metalness: 0, vertexColors: !!opts.vertexColors });
  const U = {
    uLum: { value: T.lum }, uHgt: { value: T.hgt },
    uScale: { value: opts.scale || 0.35 },
    uSeaY: { value: opts.seaY ?? 0 },
    uTide: { value: opts.tide ?? 1 },
    uGrime: { value: opts.grime ?? 1 },
    uPaint: { value: opts.paint || 0 },
    uJoint: { value: opts.joints || 0 },
    uPuddle: { value: opts.puddles || 0 },
    uBump: { value: opts.bump ?? 1 },
  };
  mat.customProgramCacheKey = () => 'concrete1';
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCW; varying vec3 vCN;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        mat4 cM = modelMatrix;
        #ifdef USE_INSTANCING
          cM = modelMatrix * instanceMatrix;
        #endif
        vCW = (cM * vec4(transformed, 1.0)).xyz;
        vCN = normalize(mat3(cM) * objectNormal);`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vCW; varying vec3 vCN;
        uniform sampler2D uLum; uniform sampler2D uHgt;
        uniform float uScale, uSeaY, uTide, uGrime, uPaint, uJoint, uPuddle, uBump;
        vec3 cTriW(vec3 n) { vec3 w = pow(abs(n), vec3(4.0)); return w / (w.x + w.y + w.z); }
        float cTri(sampler2D t, vec3 p, vec3 w) {
          return texture2D(t, p.zy).r * w.x + texture2D(t, p.xz + 0.37).r * w.y + texture2D(t, p.xy + 0.71).r * w.z;
        }`)
      .replace('#include <map_fragment>', `
        vec3 cN = normalize(vCN), cTw = cTriW(cN), cP = vCW * uScale;
        float cL = cTri(uLum, cP, cTw) * 0.75 + cTri(uLum, cP * 0.21 + 0.4, cTw) * 0.25;
        float cH = cTri(uHgt, cP, cTw) * 0.85 + cTri(uHgt, cP * 2.7, cTw) * 0.15;
        float cBig = cTri(uHgt, cP * 0.07 + 0.13, cTw);
        // paint keeps only a whisper of the concrete grain
        float cDet = mix(cL * 1.3 * (0.72 + cBig * 0.55), 0.9 + (cL - 0.62) * 0.35, uPaint);
        diffuseColor.rgb *= cDet;
        // flaked paint shows grey primer and rust spots
        float flake = uPaint * smoothstep(0.7, 0.76, cTri(uHgt, cP * 0.6 + 0.9, cTw) + (cBig - 0.5) * 0.5);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.3, 0.17, 0.1) * (0.7 + cL * 0.5), flake * 0.85);`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        float cDist = length(vCW - cameraPosition);
        float hY = vCW.y - uSeaY;
        // vertical grime / rust streaks running down from edges and fittings
        float streak = texture2D(uHgt, vec2((vCW.x + vCW.z) * 0.9 * uScale * 3.0, vCW.y * 0.04)).r;
        streak = smoothstep(0.5, 0.78, streak + (cBig - 0.5) * 0.4) * (1.0 - abs(cN.y)) * uGrime;
        diffuseColor.rgb *= 1.0 - streak * mix(0.35, 0.25, uPaint);
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.05, 0.88, 0.72), streak * uPaint);
        // tide zone: slimy algae below, barnacle crust in the splash band, wet band above
        float tn = (cBig - 0.5) * 0.5 + (cH - 0.5) * 0.3;
        float algae = (1.0 - smoothstep(-0.3, 0.05, hY + tn)) * uTide;
        float barn = smoothstep(0.0, 0.25, hY + 0.6 + tn) * (1.0 - smoothstep(0.15, 0.45, hY + tn * 0.6)) * uTide;
        float bDots = smoothstep(0.62, 0.7, cTri(uHgt, cP * 3.3 + 0.2, cTw) + (cL - 0.6) * 0.5);
        float wet = (1.0 - smoothstep(0.2, 0.55, hY + tn * 0.6)) * uTide;
        diffuseColor.rgb *= 1.0 - wet * 0.42;
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.6, 0.53) * (0.75 + cH * 0.4), barn * bDots * 0.55);
        diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.09, 0.13, 0.06), vec3(0.2, 0.24, 0.1), cL) , algae * 0.92);
        diffuseColor.rgb *= 1.0 - barn * 0.25; // dark crust between the shells
        // deck: expansion joints and shallow puddles on upward faces
        float upF = smoothstep(0.7, 0.95, cN.y);
        float joint = 0.0;
        if (uJoint > 0.0) {
          float jz = abs(fract(vCW.z / uJoint + 0.5) - 0.5) * uJoint;
          joint = (1.0 - smoothstep(0.015, 0.035, jz)) * upF;
          diffuseColor.rgb *= 1.0 - joint * 0.6;
        }
        float puddle = uPuddle * upF * smoothstep(0.66, 0.7, cBig + (cH - 0.5) * 0.1);
        diffuseColor.rgb *= 1.0 - puddle * 0.35;`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor - wet * 0.4 - algae * 0.25 - puddle * 0.8 + flake * 0.35 + (0.5 - cH) * 0.1, 0.06, 1.0);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        {
          float bh = cH + barn * bDots * 0.6 - joint * 0.5 - flake * 0.2;
          vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
          float dhx = dFdx(bh), dhy = dFdy(bh);
          vec3 r1 = cross(dpdy, normal), r2 = cross(normal, dpdx);
          float det = dot(dpdx, r1);
          vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
          float bk = uBump * (1.0 - puddle) * (1.0 - algae * 0.6) * mix(1.0, 0.35, uPaint) * (1.0 - smoothstep(20.0, 60.0, cDist));
          normal = normalize(abs(det) * normal - grad * bk * 0.022 / max(uScale, 0.01));
        }`);
  };
  mat.userData.U = U;
  return mat;
}

/** rusty painted steel (bollards, railings, ladders): dark paint, rust bleeding through */
export function rustyPaint(color) {
  return concreteMaterial({ color, paint: 1, scale: 1.4, tide: 0, grime: 0.6, bump: 0.6 });
}
