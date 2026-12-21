// Lake environment: terrain basin, animated water, sky dome with day/night cycle,
// forest, reeds, lily pads, wooden pier, clouds and stars.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { Lensflare, LensflareElement } from 'three/examples/jsm/objects/Lensflare.js';
import { groundDetail, flareTexture, noiseCanvas, normalMapFrom } from './textures.js';
import { WATER_TINT } from './fishmodel.js';
import { rockGeometry, rockMaterial, rockTextures } from './rocks.js';
import { concreteMaterial, rustyPaint } from './harbor.js';
import { woodMaterial, atlasUV, tintGeo } from './pier.js';
import { buildBucket, buildTackleBox, buildCooler } from './props.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { broadleafGeometry, coniferGeometry, treeMaterials } from './trees.js';
import { computeSpots, buildSpotProps, spotBob, HOME_POS } from './spots.js';

export const QUALITY = {
  high: { shadows: true, shadowSize: 2048, refl: 0.5, trees: 1, flare: true, pixelRatio: 1.6 },
  medium: { shadows: true, shadowSize: 1024, refl: 0.33, trees: 0.7, flare: true, pixelRatio: 1.25 },
  low: { shadows: false, shadowSize: 512, refl: 0, trees: 0.45, flare: false, pixelRatio: 1 },
};
const texCache = {};
function cached(key, fn) { return texCache[key] || (texCache[key] = fn()); }

// ------------------------------------------------------------------ noise
function hash2(x, y) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function vnoise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
/** ridged multifractal 0..1: thin crests with valleys between, each octave weighted by the last */
function ridged(x, y, oct = 4) {
  let s = 0, a = 0.5, f = 1, w = 1, n = 0;
  for (let i = 0; i < oct; i++) {
    let r = 1 - Math.abs(vnoise(x * f, y * f) * 2 - 1);
    r *= r * w;
    w = Math.min(1, r * 1.6);
    s += r * a; n += a; a *= 0.5; f *= 2.03;
  }
  return s / n;
}
function fbm(x, y, oct = 4) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= 0.5; }
  return s;
}

// current basin (mutated when the location changes)
export const LAKE = { cx: 0, cz: -52, rx: 72, rz: 52, depth: 6.8, shoreRise: 16, mtn: 70, mtnStart: 0.45, noise: 0.16, cliff: false };
export function setBasin(b) { Object.assign(LAKE, { cliff: false, islands: null }, b); }
export const CAMERA_POS = new THREE.Vector3(0, 2.25, -6.6);

export function lakeE(x, z) {
  const dx = (x - LAKE.cx) / LAKE.rx, dz = (z - LAKE.cz) / LAKE.rz;
  return Math.sqrt(dx * dx + dz * dz) + (fbm(x * 0.025 + 3, z * 0.025 + 7, 3) - 0.5) * LAKE.noise;
}

/**
 * one island out at sea: an irregular outline (its radius wanders round the coast), a sandy beach
 * ring, hills with ridges and gullies rising to I.h, and an underwater shelf sloping down to the
 * sea floor around it. -Infinity well away from it.
 */
function islandHeight(x, z, I) {
  const dx = x - I.x, dz = z - I.z, dd = Math.hypot(dx, dz);
  if (dd > I.r * 2.3) return -Infinity;
  const ca = dd > 1e-6 ? dx / dd : 1, sa = dd > 1e-6 ? dz / dd : 0;
  const rr = I.r * (0.72 + 0.56 * fbm(ca * 1.4 + I.s, sa * 1.4 - I.s * 1.7, 3));
  const d = dd / rr;
  if (d >= 1) return -0.35 - LAKE.depth * smoothstep(1, 1.9, d);
  const t = 1 - d;
  // part of the coast is a sandy beach, part a rock cliff dropping straight into the sea
  const cliff = smoothstep(0.48, 0.62, fbm(ca * 1.1 + I.s * 5, sa * 1.1 - I.s, 2));
  let h = -0.35 + smoothstep(0, 0.14, t) * 1.35 * (1 - cliff) + cliff * smoothstep(0, 0.06, t) * (3 + I.h * 0.22);
  // hills: a broad rise with several summits, ridges and gullies running down to the shore
  const hill = smoothstep(0.08, 0.8, t);
  h += I.h * Math.pow(hill, 1.6) * (0.45 + 0.75 * fbm(x * 0.022 + I.s * 3, z * 0.022 - I.s, 4));
  h += I.h * 0.5 * Math.pow(hill, 0.8) * (ridged(x * 0.035 + I.s, z * 0.035 - I.s * 2, 4) - 0.36);
  return h;
}

export function terrainHeight(x, z) {
  const e = lakeE(x, z);
  if (e < 1) {
    const d = 1 - e * e;
    let h = -0.35 - LAKE.depth * Math.pow(d, 0.65) + (fbm(x * 0.08, z * 0.08, 2) - 0.5) * 0.6;
    if (LAKE.islands) for (const I of LAKE.islands) h = Math.max(h, islandHeight(x, z, I));
    return h;
  }
  const r = e - 1;
  let h = -0.35 + Math.min(r * LAKE.shoreRise, 2.6) + fbm(x * 0.02, z * 0.02, 4) * 5 * Math.min(r * 3, 1);
  // mountains rise and then level off into ridges, so the sky stays visible above them
  const rr = Math.max(r - LAKE.mtnStart, 0);
  const rise = 1 - Math.exp(-Math.pow(rr, 1.6) * 0.9);
  h += rise * LAKE.mtn * 1.35 * (0.3 + fbm(x * 0.008 + 11, z * 0.008 + 5, 5)) * (0.85 + 0.3 * fbm(x * 0.03 + 3, z * 0.03 - 7, 3));
  if (rise > 0.01) {
    // sharp ridgelines and the gullies between them (eroded look), stronger higher up
    const wx = fbm(x * 0.01 - 4, z * 0.01 + 9, 2) * 40, wz = fbm(x * 0.01 + 17, z * 0.01 - 3, 2) * 40;
    h += rise * LAKE.mtn * (0.34 * (ridged((x + wx) * 0.014 + 7, (z + wz) * 0.014 - 2, 4) - 0.42) + 0.09 * (ridged(x * 0.05 - 3, z * 0.05 + 8, 2) - 0.5));
  }
  if (LAKE.cliff) {
    // cliff for the waterfall at the far end of the gorge
    const zEnd = LAKE.cz - LAKE.rz;
    h += 20 * smoothstep(zEnd + 1, zEnd - 6, z) * (1 - smoothstep(6, 22, Math.abs(x)));
  }
  // flatten a path to the pier
  const pathW = Math.max(0, 1 - Math.abs(x) / 4) * smoothstep(-2, 6, z) * (1 - smoothstep(14, 26, z));
  h = h * (1 - pathW) + 0.5 * pathW;
  return h;
}
function smoothstep(a, b, x) { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }

// ------------------------------------------------------------------ waves
// Eight swells from a main wind direction, spread at uneven angles and wavelengths (no common
// period, so no grid), each one rising and falling in slow "sets" along its crest.
const WAVES = (() => {
  const out = [];
  const wind = 0.32, G = 9.81;
  const spec = [ // wavelength (m), amplitude (m), angle off the wind (rad)
    [17.3, 0.042, 0.0], [11.1, 0.031, 0.61], [7.9, 0.021, -0.47], [13.7, 0.018, -1.13],
    [5.3, 0.012, 1.02], [3.7, 0.008, -0.23], [2.6, 0.0055, 0.87], [4.4, 0.007, -1.41],
  ];
  spec.forEach(([L, a, off], i) => {
    const ang = wind + off, k = (2 * Math.PI) / L;
    out.push({
      d: [Math.cos(ang), Math.sin(ang)], a, k, w: Math.sqrt(G * k) * 0.55, ph: i * 2.399,
      // group envelope: varies along the crest (perpendicular direction) and drifts slowly
      gk: k * (0.07 + 0.05 * ((i * 7) % 5) / 4), gw: 0.05 + 0.03 * (i % 3),
    });
  });
  return out;
})();
const waveEnv = (w, x, z, t) => 0.55 + 0.45 * Math.sin(w.gk * (-w.d[1] * x + w.d[0] * z) + w.gw * t + w.ph * 1.7);
export function waveHeight(x, z, t, calm = 1) {
  let h = 0;
  for (const w of WAVES) h += w.a * waveEnv(w, x, z, t) * Math.sin(w.k * (w.d[0] * x + w.d[1] * z) + w.w * t + w.ph);
  return h * calm;
}
const waveGLSL = (() => {
  let h = 'float waveH(vec2 p, float t){ float h = 0.0;\n';
  let g = 'vec2 waveG(vec2 p, float t){ vec2 g = vec2(0.0);\n';
  const f = (v) => v.toFixed(5);
  for (const w of WAVES) {
    const d = `vec2(${f(w.d[0])}, ${f(w.d[1])})`, dp = `vec2(${f(-w.d[1])}, ${f(w.d[0])})`;
    const env = `(0.55 + 0.45 * sin(${f(w.gk)} * dot(${dp}, p) + ${f(w.gw)} * t + ${f(w.ph * 1.7)}))`;
    const ph = `${f(w.k)} * dot(${d}, p) + ${f(w.w)} * t + ${f(w.ph)}`;
    h += `  h += ${f(w.a)} * ${env} * sin(${ph});\n`;
    g += `  g += ${f(w.a * w.k)} * ${env} * ${d} * cos(${ph});\n`;
  }
  return h + '  return h * uCalm; }\n' + g + '  return g * uCalm; }\n';
})();

// ------------------------------------------------------------ time of day
const KEYS = [
  { h: 0, top: '#060b1e', hor: '#18223e', sun: '#7d8cc0', si: 0.32, amb: 0.32, fog: '#141a30', deep: '#03080f', shal: '#0a1a24' },
  { h: 4.3, top: '#0e1636', hor: '#2c3456', sun: '#8a90b8', si: 0.3, amb: 0.34, fog: '#262c44', deep: '#050c16', shal: '#0e2028' },
  { h: 5.5, top: '#2d3f72', hor: '#f0a070', sun: '#ff9858', si: 0.75, amb: 0.5, fog: '#a89098', deep: '#0b2232', shal: '#1d4048' },
  { h: 7, top: '#4d8ad6', hor: '#f3d2a8', sun: '#ffd9a8', si: 1.9, amb: 0.85, fog: '#c4d0dc', deep: '#0c3346', shal: '#2c6468' },
  { h: 12, top: '#2f74d8', hor: '#b9d9f2', sun: '#fff7ea', si: 2.8, amb: 1.05, fog: '#b6cee4', deep: '#0b3a52', shal: '#2f7a7e' },
  { h: 16.5, top: '#3f74c6', hor: '#f2cf98', sun: '#ffc678', si: 2.1, amb: 0.85, fog: '#d4c6ac', deep: '#0c3448', shal: '#2e6868' },
  { h: 18.6, top: '#383c80', hor: '#f47a48', sun: '#ff6a2c', si: 1.0, amb: 0.55, fog: '#a8766e', deep: '#122634', shal: '#3a4a4c' },
  { h: 20, top: '#151c44', hor: '#4a3a5a', sun: '#8a86b8', si: 0.4, amb: 0.36, fog: '#2c2c46', deep: '#060e18', shal: '#121e28' },
  { h: 24, top: '#060b1e', hor: '#18223e', sun: '#7d8cc0', si: 0.32, amb: 0.32, fog: '#141a30', deep: '#03080f', shal: '#0a1a24' },
];
const cA = new THREE.Color(), cB = new THREE.Color();
function lerpKey(hour, field, out) {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const a = KEYS[i], b = KEYS[i + 1];
    if (hour >= a.h && hour <= b.h) {
      const t = (hour - a.h) / (b.h - a.h);
      if (typeof a[field] === 'number') return a[field] + (b[field] - a[field]) * t;
      cA.set(a[field]); cB.set(b[field]);
      return out.copy(cA).lerp(cB, t);
    }
  }
  return out;
}

// --------------------------------------------------------------- textures
function softCircleTexture(size = 64) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.4, 'rgba(255,255,255,0.6)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, size, size);
  const t = new THREE.CanvasTexture(c);
  return t;
}
function woodTexture() {
  const c = document.createElement('canvas');
  c.width = 128; c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#8a6a48';
  g.fillRect(0, 0, 128, 512);
  for (let i = 0; i < 70; i++) {
    const x = Math.random() * 128;
    g.strokeStyle = `rgba(${60 + Math.random() * 40},${40 + Math.random() * 25},${20 + Math.random() * 20},${0.2 + Math.random() * 0.35})`;
    g.lineWidth = 1 + Math.random() * 2.5;
    g.beginPath();
    g.moveTo(x, 0);
    g.bezierCurveTo(x + (Math.random() - 0.5) * 12, 170, x + (Math.random() - 0.5) * 12, 340, x + (Math.random() - 0.5) * 8, 512);
    g.stroke();
  }
  for (let i = 0; i < 4; i++) {
    const x = Math.random() * 128, y = Math.random() * 512;
    g.fillStyle = 'rgba(50,30,15,0.5)';
    g.beginPath(); g.ellipse(x, y, 5, 9, 0, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// ================================================================== World
export class World {
  constructor(scene, loc, renderer, qualityName = 'high') {
    this.loc = loc;
    this.renderer = renderer;
    this.Q = QUALITY[qualityName] || QUALITY.high;
    const quality = this.Q.trees;
    setBasin(loc.basin);
    this.spots = computeSpots(loc);
    this.colGrid = new Map(); // solid obstacles (tree trunks, boulders) for the walking angler
    this.root = new THREE.Group();
    scene.add(this.root);
    this.scene = this.root;
    this.realScene = scene;
    this.animated = [];
    this.quality = quality;
    this.time = 0;
    this.hour = 6.5;
    this.calm = loc.calm;
    this.night = 0;
    // weather (v6.5): current amounts ease toward the target ones
    this.wx = { cloud: 0, rain: 0, snow: 0, fog: 0, storm: 0 };
    this.wxT = { ...this.wx };
    this.flash = 0; this.flashT = 6;
    this.sunDir = new THREE.Vector3(0, 1, 0);
    this.tmpColor = new THREE.Color();
    this.fogColor = new THREE.Color();
    this.skyTop = new THREE.Color();
    this.skyHor = new THREE.Color();
    this.sunColor = new THREE.Color();

    scene.fog = new THREE.Fog(0xb6cee4, loc.fog[0], loc.fog[1]);

    this.hemi = new THREE.HemisphereLight(0xbfd8ff, 0x4a4030, 1);
    this.root.add(this.hemi);
    this.sun = new THREE.DirectionalLight(0xffffff, 2.5);
    this.root.add(this.sun);
    this.root.add(this.sun.target);
    this.sun.target.position.set(0, 0, -24);
    if (this.Q.shadows) {
      const sh = this.sun.shadow;
      this.sun.castShadow = true;
      sh.mapSize.set(this.Q.shadowSize, this.Q.shadowSize);
      sh.camera.left = -42; sh.camera.right = 42; sh.camera.top = 42; sh.camera.bottom = -42;
      sh.camera.near = 1; sh.camera.far = 320;
      sh.bias = -0.0008; sh.normalBias = 0.09;
      sh.radius = 3;
    }

    this.buildSky();
    this.buildTerrain();
    this.buildWater();
    this.buildTrees();
    if (loc.reeds) this.buildReeds();
    else this.reedUniforms = { uTime: { value: 0 } };
    if (loc.lilies) this.buildLilies();
    this.buildPier();
    buildSpotProps(this, this.spots, woodTexture());
    this.buildClouds();
    if (this.Q.flare) this.buildFlare();
    const ex = loc.extras;
    if (ex.includes('rocks')) this.buildRocks();
    if (ex.includes('waterfall')) this.buildWaterfall();
    if (ex.includes('tetrapods')) this.buildTetrapods();
    if (ex.includes('lighthouse')) this.buildLighthouse();
    if (ex.includes('birds')) this.buildBirds();
    if (ex.includes('ice')) this.buildIce();
    if (ex.includes('snow')) this.buildSnow();
    if (ex.includes('crystals')) this.buildCrystals();
    if (ex.includes('motes')) this.buildMotes();
    if (ex.includes('leaffall')) this.buildLeafFall();
    if (this.Q.shadows) {
      const skip = new Set([this.water, this.terrain, this.sky, this.physSky]);
      this.root.traverse((o) => {
        if (!o.isMesh || skip.has(o) || o.isInstancedMesh) return;
        const m = Array.isArray(o.material) ? o.material[0] : o.material;
        if (!m || m.transparent || m.isShaderMaterial || m.isMeshBasicMaterial) return;
        o.castShadow = true;
        o.receiveShadow = true;
      });
    }
    this.setHour(this.hour);
  }

  /** true if (x, z) is within r metres of a fishing point other than the pier */
  nearSpot(x, z, r) {
    for (const s of this.spots) {
      if (s.def.kind === 'pier') continue;
      const b = s.base;
      if ((x - b.x) ** 2 + (z - b.z) ** 2 < r * r) return true;
    }
    return false;
  }

  /** keep the shadow map centred on where the angler is, snapped so shadows don't swim while walking */
  followShadow(x, z) {
    if (!this.Q.shadows || !this.lightDir) return;
    const tx = Math.round(x / 8) * 8, tz = Math.round(z / 8) * 8;
    const t = this.sun.target.position;
    if (t.x === tx && t.z === tz) return;
    t.set(tx, 0, tz);
    this.sun.position.copy(t).addScaledVector(this.lightDir, 160);
  }

  addCollider(x, z, r) {
    const key = (Math.floor(x / 8) * 4096) + Math.floor(z / 8);
    let cell = this.colGrid.get(key);
    if (!cell) this.colGrid.set(key, (cell = []));
    cell.push({ x, z, r });
  }

  /** push a walker of radius pr at (x, z) out of every obstacle it overlaps; returns [x, z, hit] */
  resolveCollision(x, z, pr = 0.3) {
    let hit = false;
    for (let it = 0; it < 3; it++) {
      let moved = false;
      const cx = Math.floor(x / 8), cz = Math.floor(z / 8);
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
        const cell = this.colGrid.get((cx + i) * 4096 + cz + j);
        if (!cell) continue;
        for (const c of cell) {
          const dx = x - c.x, dz = z - c.z, rr = c.r + pr;
          const d2 = dx * dx + dz * dz;
          if (d2 >= rr * rr) continue;
          const d = Math.sqrt(d2) || 1e-4;
          x = c.x + (dx / d) * rr; z = c.z + (dz / d) * rr;
          hit = moved = true;
        }
      }
      if (!moved) break;
    }
    return [x, z, hit];
  }

  spotById(id) { return this.spots.find((s) => s.def.id === id) || this.spots[0]; }

  /** wave motion of the floor at a fishing point (boat, ice floe) */
  spotBob(s) { return spotBob(this, s, this.time); }

  dispose() {
    this.realScene.remove(this.root);
    // rain and snow live in the shared scene (outside root): take them away too, or the old place's
    // rain hung frozen in the air of the next one
    for (const fx of [this.rainFx, this.snowFx]) {
      if (!fx) continue;
      this.realScene.remove(fx);
      fx.geometry.dispose(); fx.material.dispose();
    }
    this.rainFx = this.snowFx = null;
    this.realScene.environment = null;
    this.realScene.background = null;
    if (this.cubeRT) this.cubeRT.dispose();
    if (this.envRT) this.envRT.dispose();
    if (this.pmrem) this.pmrem.dispose();
    if (this.reflRT) this.reflRT.dispose();
    if (this.depthTex) this.depthTex.dispose();
    this.root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) { m.dispose(); }
      }
    });
  }

  // ------------------------------------------------------------- sky
  buildSky() {
    // physically based daytime sky (Preetham) with an adjustable gain
    const S = Sky.SkyShader;
    this.skyGain = { value: 1 };
    this.physSkyMat = new THREE.ShaderMaterial({
      name: 'PhysSky',
      uniforms: { ...THREE.UniformsUtils.clone(S.uniforms), uGain: this.skyGain },
      vertexShader: S.vertexShader,
      fragmentShader: S.fragmentShader
        .replace('uniform vec3 up;', 'uniform vec3 up;\nuniform float uGain;')
        .replace('gl_FragColor = vec4( retColor, 1.0 );', 'gl_FragColor = vec4( retColor * uGain, 1.0 );'),
      side: THREE.BackSide,
      depthWrite: false,
    });
    const tb = { lake: 2.1, valley: 4, sea: 2, glacier: 1.6 }[this.loc.id] || 2.5;
    const pu = this.physSkyMat.uniforms;
    pu.turbidity.value = tb;
    pu.rayleigh.value = this.loc.id === 'glacier' ? 1.4 : 1.1;
    pu.mieCoefficient.value = 0.004;
    pu.mieDirectionalG.value = 0.82;
    const box = new THREE.BoxGeometry(1, 1, 1);
    this.physSky = new THREE.Mesh(box, this.physSkyMat);
    this.physSky.scale.setScalar(1000);
    this.physSky.renderOrder = -11;
    this.physSky.frustumCulled = false;

    // night overlay: deep blue gradient + moon, faded in after dusk
    const geo = new THREE.SphereGeometry(450, 32, 16);
    this.skyUniforms = {
      uTop: { value: new THREE.Color() },
      uHor: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunColor: { value: new THREE.Color() },
      uMoonDir: { value: new THREE.Vector3(0, 1, 0) },
      uNight: { value: 0 },
    };
    this.nightMat = new THREE.ShaderMaterial({
      uniforms: this.skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      transparent: true,
      fog: false,
      vertexShader: `varying vec3 vDir;
        void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.9999; }`,
      fragmentShader: `uniform vec3 uTop; uniform vec3 uHor; uniform vec3 uMoonDir; uniform float uNight;
        varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir);
          vec3 col = mix(uHor, uTop, pow(clamp(d.y, 0.0, 1.0), 0.45));
          col = mix(col, uHor * 0.5, smoothstep(0.0, -0.25, d.y));
          float md = max(dot(d, uMoonDir), 0.0);
          col += vec3(0.9, 0.92, 1.0) * smoothstep(0.99935, 0.9996, md) * 1.8;
          col += vec3(0.35, 0.4, 0.55) * (pow(md, 220.0) * 0.6 + pow(md, 12.0) * 0.06);
          gl_FragColor = vec4(col, uNight);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.sky = new THREE.Mesh(geo, this.nightMat);
    this.sky.renderOrder = -10;
    // both sky layers are baked into a cube map (see updateEnv) and shown as the scene background

    // stars
    const n = 1500;
    const pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const u = Math.random(), v = Math.random() * 0.95 + 0.05;
      const th = u * Math.PI * 2, ph = Math.acos(v);
      pos[i * 3] = Math.sin(ph) * Math.cos(th) * 420;
      pos[i * 3 + 1] = Math.cos(ph) * 420;
      pos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * 420;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.5, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false });
    // stars sit on the far plane, so terrain farther than the star sphere still hides them
    this.starMat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n  gl_Position.z = gl_Position.w * 0.99995;');
    };
    this.stars = new THREE.Points(sg, this.starMat);
    this.stars.renderOrder = -9;
    this.root.add(this.stars);

    // environment map rendered from the sky for image-based lighting & reflections
    this.envScene = new THREE.Scene();
    const ps = new THREE.Mesh(box, this.physSkyMat);
    ps.scale.setScalar(1000);
    this.envScene.add(ps);
    const ns = new THREE.Mesh(geo, this.nightMat);
    this.envScene.add(ns);
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.envHour = -99;
  }

  updateEnv() {
    if (Math.abs(this.hour - this.envHour) < 0.2 && this.envRT) return;
    this.envHour = this.hour;
    if (!this.cubeRT) {
      this.cubeRT = new THREE.WebGLCubeRenderTarget(this.Q.refl > 0 ? 256 : 128, { type: THREE.HalfFloatType });
      this.cubeCam = new THREE.CubeCamera(1, 2000, this.cubeRT);
    }
    this.cubeCam.update(this.renderer, this.envScene);
    this.realScene.background = this.cubeRT.texture;
    const old = this.envRT;
    this.envRT = this.pmrem.fromCubemap(this.cubeRT.texture);
    this.realScene.environment = this.envRT.texture;
    if (old) old.dispose();
  }

  buildFlare() {
    const core = flareTexture('core'), ring = flareTexture('ring'), ghost = flareTexture('ghost');
    this.flare = new Lensflare();
    this.flare.addElement(new LensflareElement(core, 420, 0, new THREE.Color(1, 0.95, 0.85)));
    this.flare.addElement(new LensflareElement(ghost, 70, 0.45, new THREE.Color(0.7, 0.85, 1)));
    this.flare.addElement(new LensflareElement(ring, 120, 0.65, new THREE.Color(0.8, 0.9, 1)));
    this.flare.addElement(new LensflareElement(ghost, 50, 0.85, new THREE.Color(1, 0.8, 0.6)));
    this.flare.addElement(new LensflareElement(ring, 200, 1.05, new THREE.Color(0.6, 0.8, 1)));
    this.root.add(this.flare);
  }

  /** Per-frame work that needs the camera: planar reflection, lens flare, environment map. */
  prerender(renderer, camera, onReflect) {
    this.updateEnv();
    // the star sphere is centred on the eye, not on the map: from the yacht far out at sea a fixed
    // sphere showed up as a dome hanging over one spot
    if (this.stars) this.root.worldToLocal(this.stars.position.copy(camera.position));
    // the cloud layer too: it is computed per view ray, the dome is only the surface that carries it;
    // fixed at the map centre it clipped the clouds into a dark dome once the yacht sailed past its rim
    if (this.cloudDome) {
      const cp = this._v3 || (this._v3 = new THREE.Vector3());
      cp.copy(camera.position);
      if (this.cloudDome.parent) this.cloudDome.parent.worldToLocal(cp);
      this.cloudDome.position.set(cp.x, 0, cp.z);
    }
    if (this.leafU) this.leafU.uCam.value.copy(camera.position);
    if (this.beamGlow) {
      // the lamp flares up as a beam sweeps past the viewer
      const d = this._v1 || (this._v1 = new THREE.Vector3());
      d.copy(camera.position).sub(this.beamGlow.getWorldPosition(this._v2 || (this._v2 = new THREE.Vector3()))).setY(0).normalize();
      const a = this.beamRot, face = Math.max(0, Math.cos(a) * d.x - Math.sin(a) * d.z, -(Math.cos(a) * d.x - Math.sin(a) * d.z));
      this.beamGlow.material.opacity = this.night * (0.35 + 0.65 * Math.pow(face, 24));
      const sc = 5 + 12 * Math.pow(face, 24);
      this.beamGlow.scale.set(sc, sc, 1);
    }
    if (this.flare) {
      this.flare.position.copy(camera.position).addScaledVector(this.sunDir, 900);
      this.flare.visible = this.sunDir.y > 0.03 && this.night < 0.5;
    }
    if (!this.reflRT) return;
    const size = renderer.getDrawingBufferSize(this._sz || (this._sz = new THREE.Vector2()));
    const w = Math.max(64, Math.floor(size.x * this.Q.refl)), h = Math.max(64, Math.floor(size.y * this.Q.refl));
    if (this.reflRT.width !== w || this.reflRT.height !== h) this.reflRT.setSize(w, h);

    const vc = this.mirrorCam;
    const normal = new THREE.Vector3(0, 1, 0);
    const camPos = new THREE.Vector3().setFromMatrixPosition(camera.matrixWorld);
    if (camPos.y <= 0.05) return;
    const rot = new THREE.Matrix4().extractRotation(camera.matrixWorld);
    const look = new THREE.Vector3(0, 0, -1).applyMatrix4(rot).add(camPos);
    vc.position.set(camPos.x, -camPos.y, camPos.z);
    vc.up.set(0, 1, 0).applyMatrix4(rot).reflect(normal);
    vc.lookAt(look.x, -look.y, look.z);
    vc.far = camera.far;
    vc.updateMatrixWorld();
    vc.projectionMatrix.copy(camera.projectionMatrix);
    const tm = this.waterUniforms.uTexMat.value;
    tm.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
    tm.multiply(vc.projectionMatrix).multiply(vc.matrixWorldInverse);
    // oblique near plane = water surface, so nothing underwater is reflected
    const plane = new THREE.Plane().setFromNormalAndCoplanarPoint(normal, new THREE.Vector3(0, 0.02, 0));
    plane.applyMatrix4(vc.matrixWorldInverse);
    const clip = new THREE.Vector4(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
    const pm = vc.projectionMatrix.elements;
    const q = new THREE.Vector4(
      (Math.sign(clip.x) + pm[8]) / pm[0],
      (Math.sign(clip.y) + pm[9]) / pm[5],
      -1.0,
      (1.0 + pm[10]) / pm[14],
    );
    clip.multiplyScalar(2.0 / clip.dot(q));
    pm[2] = clip.x; pm[6] = clip.y; pm[10] = clip.z + 1.0; pm[14] = clip.w;

    const hide = [this.water, this.flare, this.stars, this.rainFx, this.snowFx].filter(Boolean);
    const vis = hide.map((o) => o.visible);
    hide.forEach((o) => { o.visible = false; });
    const prevRT = renderer.getRenderTarget();
    renderer.setRenderTarget(this.reflRT);
    renderer.clear();
    if (onReflect) onReflect(true);
    // a light beam in the air shows only faintly on the water
    const beamAmt = this.beamU ? this.beamU.uAmt.value : 0;
    if (this.beamU) this.beamU.uAmt.value = beamAmt * 0.35;
    renderer.render(this.realScene, vc);
    if (this.beamU) this.beamU.uAmt.value = beamAmt;
    if (onReflect) onReflect(false);
    renderer.setRenderTarget(prevRT);
    hide.forEach((o, i) => { o.visible = vis[i]; });
  }

  // --------------------------------------------------------- terrain
  buildTerrain() {
    const wide = LAKE.rx > 300; // the open sea: land all round a bay a kilometre across, islands in it
    const seg = wide ? (this.quality > 0.7 ? 300 : 220) : this.quality > 0.7 ? 230 : 170;
    let geo;
    if (!wide) {
      geo = new THREE.PlaneGeometry(760, 760, seg, seg);
      geo.rotateX(-Math.PI / 2);
      geo.translate(0, 0, -60);
    } else {
      // one seamless grid, fine (about 4 m) round the breakwater and the yacht's mooring and
      // coarser out over the bay and the far mountains: x = k u + a u^2 + b u^3 on each axis
      geo = new THREE.PlaneGeometry(2, 2, seg, seg);
      geo.rotateX(-Math.PI / 2);
      const k = (this.quality > 0.7 ? 4 : 4.5) * seg / 2;
      const warp = (u, c, lo, hi) => { const a = (hi - lo) / 2, b = (hi + lo) / 2 - k; return c + k * u + a * u * u + b * u * u * u; };
      const gp = geo.attributes.position;
      for (let i = 0; i < gp.count; i++) gp.setXYZ(i, warp(gp.getX(i), 0, 1000, 1000), 0, warp(gp.getZ(i), -60, 1390, 610));
    }
    const p = geo.attributes.position;
    const colors = new Float32Array(p.count * 3);
    const mtnA = new Float32Array(p.count * 2); // rock, snow cover: which detail texture the shader lays on
    const c = new THREE.Color();
    const P = this.loc.palette;
    const mud = new THREE.Color(P.mud), sand = new THREE.Color(P.sand), grass = new THREE.Color(P.grass),
      grass2 = new THREE.Color(P.grass2), rock = new THREE.Color(P.rock), snow = new THREE.Color(P.snow), deepMud = new THREE.Color(P.deep);
    const sl = P.snowLine, tl = P.treeLine || Math.min(sl - 6, 34); // tree line
    for (let i = 0; i < p.count; i++) p.setY(i, terrainHeight(p.getX(i), p.getZ(i)));
    geo.computeVertexNormals();
    const nrm = geo.attributes.normal;
    const dark = grass.clone().multiplyScalar(0.62).lerp(new THREE.Color(P.forest || '#1c3a22'), P.forest ? 0.7 : 0.35), scree = rock.clone().lerp(sand, 0.3), rockD = rock.clone().multiplyScalar(0.7);
    const tmp = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), h = p.getY(i);
      const n = fbm(x * 0.05, z * 0.05, 3);
      // large, irregular features so the far slopes do not repeat: domain-warped noise at several scales
      const wx = fbm(x * 0.006 + 31, z * 0.006 - 7, 3) * 60, wz = fbm(x * 0.006 - 13, z * 0.006 + 19, 3) * 60;
      const big = fbm((x + wx) * 0.011, (z + wz) * 0.011, 4);
      const mid = fbm((x - wz) * 0.035 + 5, (z + wx) * 0.035 - 3, 3);
      const steep = 1 - nrm.getY(i);
      if (h < -2.5) c.copy(deepMud);
      else if (h < -0.15) c.copy(deepMud).lerp(mud, (h + 2.5) / 2.35);
      else if (h < 0.55) c.copy(sand).lerp(mud, 0.25 * n);
      else {
        // vegetation: meadow / darker forest patches, thinning out with height and on steep ground
        c.copy(grass).lerp(grass2, n * 0.9);
        c.lerp(dark, Math.min(1, smoothstep(0.42, 0.62, big) * (1 - smoothstep(tl - 8, tl + 6, h + (mid - 0.5) * 14)) * 0.85));
        // exposed rock: steep faces, ridges and random outcrops, more of it higher up
        const RS = P.rockSteep || [0.18, 0.42]; // gentle forested hills (lake) vs. bare crags
        let rk = smoothstep(RS[0], RS[1], steep + (mid - 0.5) * 0.35) * smoothstep(3, 9, h);
        rk = Math.max(rk, smoothstep(tl - 10, tl + 10, h + (big - 0.5) * 26));
        rk = Math.min(1, rk + smoothstep(0.62, 0.72, mid) * smoothstep(5, 12, h) * 0.8);
        // bare rock islands (sea stacks): rock right down to the waterline
        if (LAKE.islands) for (const I of LAKE.islands) if (I.rock && Math.hypot(x - I.x, z - I.z) < I.r * 1.6) rk = Math.max(rk, smoothstep(0.8, 2.5, h) * (0.75 + 0.25 * mid));
        // rock itself varies: darker gullies, lighter scree, faint strata
        tmp.copy(rock).lerp(rockD, smoothstep(0.35, 0.65, mid) * 0.8).lerp(scree, smoothstep(0.6, 0.8, big) * 0.6);
        tmp.multiplyScalar(0.9 + 0.12 * Math.sin(h * 0.45 + big * 9 + mid * 4));
        c.lerp(tmp, rk);
        if (h >= sl - 12) {
          // snow settles on gentle slopes first, patchy at its lower edge
          const sn = smoothstep(sl - 6, sl + 8, h + (mid - 0.5) * 16 + (big - 0.5) * 10) * (1 - smoothstep(0.35, 0.6, steep) * 0.7);
          c.lerp(snow, sn);
          mtnA[i * 2 + 1] = sn;
        }
        mtnA[i * 2] = rk;
      }
      const shade = (0.85 + n * 0.3) * (0.88 + 0.24 * big);
      colors[i * 3] = c.r * shade; colors[i * 3 + 1] = c.g * shade; colors[i * 3 + 2] = c.b * shade;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aMtn', new THREE.BufferAttribute(mtnA, 2));
    // world-space UVs for tiling ground detail
    const uvs = geo.attributes.uv;
    for (let i = 0; i < p.count; i++) uvs.setXY(i, p.getX(i) / 6, p.getZ(i) / 6);
    const det = cached('ground', () => groundDetail(11));
    const mat = this.Q.refl < 0.5
      ? new THREE.MeshLambertMaterial({ vertexColors: true, map: det.map, normalMap: this.Q.refl > 0 ? det.normal : null, normalScale: new THREE.Vector2(0.9, 0.9) })
      : new THREE.MeshStandardMaterial({
        vertexColors: true, map: det.map, normalMap: det.normal, normalScale: new THREE.Vector2(0.9, 0.9),
        roughness: 0.93, metalness: 0,
      });
    this.causticU = { uTime: { value: 0 }, uSunI: { value: 1 } };
    const RT = rockTextures();
    const caustics = this.Q.refl > 0;
    mat.customProgramCacheKey = () => 'terrain3' + caustics;
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = this.causticU.uTime;
      sh.uniforms.uSunI = this.causticU.uSunI;
      sh.uniforms.uRAlb = { value: RT.alb };
      sh.uniforms.uRHgt = { value: RT.hgt };
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vWPos;\nattribute vec2 aMtn;\nvarying vec2 vMtn;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvMtn = aMtn;');
      // ground detail without visible tiling: two rotated scales mixed by a macro mask, side projection
      // on steep faces (no vertical streaks), and a fade to the texture's average colour in the distance
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
          varying vec3 vWPos; varying vec2 vMtn;
          uniform sampler2D uRAlb; uniform sampler2D uRHgt;
          vec4 mTri(sampler2D t, vec3 p, vec3 w) { return texture2D(t, p.zy) * w.x + texture2D(t, p.xz + 0.31) * w.y + texture2D(t, p.xy + 0.67) * w.z; }`)
        .replace('#include <map_fragment>', `float mtnH = 0.0, mtnW = 0.0;
          #ifdef USE_MAP
          vec3 tWn = normalize(cross(dFdx(vWPos), dFdy(vWPos)));
          vec3 tW = pow(abs(tWn), vec3(4.0)); tW /= (tW.x + tW.y + tW.z);
          vec2 pa = vWPos.xz / 6.0;
          vec2 pb = mat2(0.8, -0.6, 0.6, 0.8) * vWPos.xz / 15.7 + 0.37;
          float tm = texture2D(map, vWPos.xz / 211.0 + 0.5, 3.0).r;
          tm = smoothstep(0.35, 0.85, tm + texture2D(map, vWPos.zx / 97.0, 2.0).g * 0.5);
          vec4 tTop = mix(texture2D(map, pa), texture2D(map, pb), tm);
          vec4 tSide = texture2D(map, vWPos.zy / 7.0) * tW.x + texture2D(map, vWPos.xy / 7.0 + 0.5) * tW.z;
          vec4 tex = tTop * tW.y + tSide;
          float tDist = length(vWPos - cameraPosition);
          tex = mix(tex, texture2D(map, pa, 14.0), smoothstep(45.0, 180.0, tDist));
          diffuseColor *= tex;
          // mountain slopes: rock with strata, forest canopy and wind-packed snow at landscape scale,
          // which (unlike the ground detail above) does not fade away with distance
          mtnW = smoothstep(3.0, 12.0, vWPos.y) * smoothstep(25.0, 70.0, tDist);
          if (mtnW > 0.001) {
            // three scales; the finest fades out with distance so far slopes do not shimmer
            vec3 mp = vWPos / 16.0, mq = vWPos / 55.0, mr = vWPos / 170.0;
            float fineK = 1.0 - smoothstep(70.0, 170.0, tDist);
            float hq = mTri(uRHgt, mq + 0.2, tW).r, hr = mTri(uRHgt, mr + 0.6, tW).r;
            float rH = mix(hq * 0.6 + hr * 0.4, mTri(uRHgt, mp, tW).r * 0.4 + hq * 0.35 + hr * 0.25, fineK);
            vec3 aq = mTri(uRAlb, mq + 0.4, tW).rgb, ar = mTri(uRAlb, mr + 0.1, tW).rgb;
            vec3 rA = mix(aq * 0.6 + ar * 0.4, mTri(uRAlb, mp, tW).rgb * 0.4 + aq * 0.35 + ar * 0.25, fineK);
            float rL = dot(rA, vec3(0.333));
            // sedimentary bands following the height, bent by the rock texture
            float strata = 0.5 + 0.5 * sin(vWPos.y * 0.45 + hq * 4.0 + texture2D(uRHgt, vWPos.xz / 180.0).r * 9.0);
            vec3 rockM = mix(vec3(1.0), rA / max(rL, 0.05), 0.5) * (0.8 + rL * 0.3) * (0.88 + 0.2 * strata) * (0.82 + hr * 0.4);
            // canopy: lumpy crowns with darker gaps between stands
            float can = mix(texture2D(uRHgt, vWPos.xz / 40.0 + 0.3).r, texture2D(uRHgt, vWPos.xz / 13.0).r * 0.5 + texture2D(uRHgt, vWPos.xz / 40.0 + 0.3).r * 0.5, fineK);
            vec3 forM = vec3(0.45 + can * 1.1) * vec3(0.94, 1.0, 0.92);
            vec3 snowM = vec3(0.94 + hq * 0.1);
            float rk = clamp(vMtn.x + (hq - 0.5) * 0.5, 0.0, 1.0);
            float sn = smoothstep(0.25, 0.75, vMtn.y + (hq - 0.5) * 0.6);
            vec3 m = mix(mix(forM, rockM, rk), snowM, sn);
            diffuseColor.rgb *= mix(vec3(1.0), m, mtnW);
            // only the coarse relief goes into the lighting
            mtnH = mix(mix(can * 0.9, hq * 0.55 + hr * 0.45, rk), hq * 0.3, sn);
          }
          #endif`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          if (mtnW > 0.001) {
            // bump the mountain detail into the lighting (screen-space derivatives)
            vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
            float hh = mtnH * 2.2 * mtnW;
            float dhx = dFdx(hh), dhy = dFdy(hh);
            vec3 r1 = cross(dpdy, normal), r2 = cross(normal, dpdx);
            float det = dot(dpdx, r1);
            vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
            normal = normalize(abs(det) * normal - grad);
          }`)
        .replace('mapN.xy *= normalScale;', 'mapN.xy *= normalScale * (1.0 - smoothstep(35.0, 140.0, length(vWPos - cameraPosition)));');
      if (!caustics) return;
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
          uniform float uTime; uniform float uSunI;
          float caus(vec2 p, float t) {
            vec2 q = p * 0.85; float c = 0.0;
            for (int i = 0; i < 3; i++) {
              q = vec2(q.x + sin(q.y * 1.3 + t * 0.8 + float(i)), q.y + cos(q.x * 1.1 - t * 0.7 + float(i) * 1.7));
              c += abs(sin(q.x) * sin(q.y));
            }
            return pow(1.0 - c / 3.0, 7.0);
          }`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          if (vWPos.y < -0.02) {
            float dd = -vWPos.y;
            diffuseColor.rgb *= mix(vec3(1.0), vec3(0.42, 0.6, 0.62), clamp(dd / 4.0, 0.0, 1.0));
            totalEmissiveRadiance += diffuseColor.rgb * caus(vWPos.xz, uTime) * 2.6 * uSunI * exp(-dd * 0.5);
          }`);
    };
    this.terrain = new THREE.Mesh(geo, mat);
    this.terrain.receiveShadow = true;
    this.scene.add(this.terrain);
  }

  // ------------------------------------------------------------ water
  buildWater() {
    const ws = this.loc.waterSize || 520;
    const geo = new THREE.PlaneGeometry(ws, ws, 160, 160);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0, -ws / 2 + 200);

    // bake water depth around the angler into a texture (shallows, shore foam)
    const N = 256, span = 300, dcx = 0, dcz = -130;
    const data = new Uint8Array(N * N * 4);
    for (let j = 0; j < N; j++) {
      for (let i = 0; i < N; i++) {
        const x = dcx + (i / (N - 1) - 0.5) * span, z = dcz + (j / (N - 1) - 0.5) * span;
        const d = Math.min(12, Math.max(0, -terrainHeight(x, z))) / 12;
        const k = (j * N + i) * 4;
        data[k] = Math.round(d * 255); data[k + 3] = 255;
      }
    }
    this.depthTex = new THREE.DataTexture(data, N, N, THREE.RGBAFormat);
    this.depthTex.magFilter = THREE.LinearFilter;
    this.depthTex.minFilter = THREE.LinearFilter;
    this.depthTex.needsUpdate = true;
    // out on the open sea a coarse second map covers the whole bay (shallows and surf round the islands)
    let rect2 = [dcx - span / 2, dcz - span / 2, span, span];
    this.depthTex2 = this.depthTex;
    if (LAKE.islands) {
      const N2 = 256, cz2 = -ws / 2 + 200;
      const d2 = new Uint8Array(N2 * N2 * 4);
      for (let j = 0; j < N2; j++) {
        for (let i = 0; i < N2; i++) {
          const x = (i / (N2 - 1) - 0.5) * ws, z = cz2 + (j / (N2 - 1) - 0.5) * ws;
          const k = (j * N2 + i) * 4;
          d2[k] = Math.round(Math.min(12, Math.max(0, -terrainHeight(x, z))) / 12 * 255); d2[k + 3] = 255;
        }
      }
      this.depthTex2 = new THREE.DataTexture(d2, N2, N2, THREE.RGBAFormat);
      this.depthTex2.magFilter = this.depthTex2.minFilter = THREE.LinearFilter;
      this.depthTex2.needsUpdate = true;
      rect2 = [-ws / 2, cz2 - ws / 2, ws, ws];
    }

    if (this.Q.refl > 0) {
      // 8-bit, multisampled target: the low-resolution reflection otherwise showed hard pixel steps
      // (a "grid") along the mirrored shoreline and trees
      this.reflRT = new THREE.WebGLRenderTarget(256, 256, { type: THREE.UnsignedByteType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, samples: 4 });
      this.mirrorCam = new THREE.PerspectiveCamera();
    }

    this.waterUniforms = {
      uTime: { value: 0 },
      uCalm: { value: 1 },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunColor: { value: new THREE.Color() },
      uTop: { value: new THREE.Color() },
      uHor: { value: new THREE.Color() },
      uDeep: { value: new THREE.Color() },
      uShallow: { value: new THREE.Color() },
      uFogColor: { value: new THREE.Color() },
      uFogNear: { value: this.loc.fog[0] },
      uFogFar: { value: this.loc.fog[1] },
      uSpec: { value: 1 },
      uDay: { value: 1 },
      uDepthTex: { value: this.depthTex },
      uDepthRect: { value: new THREE.Vector4(dcx - span / 2, dcz - span / 2, span, span) },
      uDepthTex2: { value: this.depthTex2 },
      uDepthRect2: { value: new THREE.Vector4(...rect2) },
      // rowboat footprints (centre x, z, sin yaw, cos yaw): water is cut out inside the hull
      uBoats: { value: [new THREE.Vector4(1e5, 1e5, 0, 1), new THREE.Vector4(1e5, 1e5, 0, 1)] },
      tReflect: { value: this.reflRT ? this.reflRT.texture : null },
      uUseRefl: { value: this.reflRT ? 1 : 0 },
      uTexMat: { value: new THREE.Matrix4() },
      uRain: { value: 0 },
      uRip: { value: cached('ripple', () => { const t = normalMapFrom(noiseCanvas(256, 913, 6, 4), 3.2); t.anisotropy = 4; return t; }) },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.waterUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `uniform float uTime; uniform float uCalm; uniform mat4 uTexMat;
        varying vec3 vWorld; varying vec4 vMirror;
        ${waveGLSL}
        void main(){
          vec4 wp = modelMatrix * vec4(position, 1.0);
          wp.y += waveH(wp.xz, uTime);
          vWorld = wp.xyz;
          vMirror = uTexMat * vec4(wp.x, 0.0, wp.z, 1.0);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }`,
      fragmentShader: `uniform float uTime; uniform float uCalm; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uTop; uniform vec3 uHor;
        uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uFogColor; uniform float uFogNear; uniform float uFogFar; uniform float uSpec; uniform float uDay;
        uniform sampler2D uDepthTex; uniform vec4 uDepthRect; uniform sampler2D uDepthTex2; uniform vec4 uDepthRect2; uniform sampler2D tReflect; uniform float uUseRefl; uniform sampler2D uRip; uniform vec4 uBoats[2]; uniform float uRain;
        bool inBoat(vec2 p) {
          for (int i = 0; i < 2; i++) {
            vec4 b = uBoats[i];
            vec2 d = p - b.xy;
            // boat local axes: forward is (-sin, -cos), right is (cos, -sin)
            float lz = -(d.x * b.z + d.y * b.w), lx = d.x * b.w - d.y * b.z;
            float u = clamp(lz / 3.4 + 0.5, 0.0, 1.0);
            if (abs(lz) < 1.62 && abs(lx) < 0.64 * pow(sin(3.14159 * u), 0.55)) return true;
          }
          return false;
        }
        varying vec3 vWorld; varying vec4 vMirror;
        ${waveGLSL}
        // integer-only hash (a permutation polynomial mod 289): exact on every GPU. The usual
        // fract(sin(..) * 43758) breaks on phones, whose low-precision sin gives neighbouring noise cells
        // different values at the corner they share, so the foam showed hard straight seams
        float hash(vec2 p){ p = mod(floor(p * 4.0), 289.0); float x = mod((p.x * 34.0 + 1.0) * p.x, 289.0); x = mod(x + p.y, 289.0); x = mod((x * 34.0 + 1.0) * x, 289.0); x = mod(x + p.x, 289.0); x = mod((x * 34.0 + 1.0) * x, 289.0); return x / 289.0; }
        // foam noise: quintic value noise, each octave turned to an odd angle and offset so the
        // lattice of one never lines up with the next (single octaves on the x/z grid read as squares)
        float qnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*f*(f*(f*6.0-15.0)+10.0);
          return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
        float fbm3(vec2 p){
          float n = qnoise(mat2(0.83, 0.56, -0.56, 0.83) * p) * 0.55;
          n += qnoise(mat2(-0.37, 0.93, -0.93, -0.37) * p * 2.13 + 17.3) * 0.3;
          n += qnoise(mat2(0.21, -0.98, 0.98, 0.21) * p * 4.41 + 41.7) * 0.15;
          return n;
        }
        // raindrop rings: one drop per cell at a random spot and time, two cell layers
        vec2 rainG(vec2 p) {
          vec2 acc = vec2(0.0);
          for (int k = 0; k < 2; k++) {
            vec2 q = p * (k == 0 ? 1.7 : 2.6) + float(k) * 7.31;
            vec2 c = floor(q), f = fract(q) - 0.5;
            vec2 d = f - (vec2(hash(c + 3.7), hash(c + 9.1)) - 0.5) * 0.6;
            float ph = fract(uTime * (0.9 + 0.3 * float(k)) + hash(c + float(k) * 13.1));
            float len = length(d), w = len - ph * 0.48;
            acc += d / max(len, 1e-3) * sin(w * 70.0) * exp(-w * w * 500.0) * (1.0 - ph);
          }
          return acc;
        }
        void main(){
          vec2 p = vWorld.xz;
          if (inBoat(p)) discard;
          vec2 g = waveG(p, uTime);
          if (uRain > 0.01) g += rainG(p) * 0.22 * uRain * (1.0 - smoothstep(8.0, 32.0, length(cameraPosition.xz - p)));
          // small-scale ripples: one tileable ripple normal map read three times at different
          // scales, angles and drift directions, so no tiling or grid lines line up
          vec2 t1 = vec2(0.8, 0.6), t2 = vec2(-0.47, 0.88), t3 = vec2(0.96, -0.28); // rotation (cos, sin)
          vec2 u1 = mat2(t1.x, t1.y, -t1.y, t1.x) * p * 0.19 + uTime * vec2(0.013, 0.009);
          vec2 u2 = mat2(t2.x, t2.y, -t2.y, t2.x) * p * 0.43 + uTime * vec2(-0.011, 0.016);
          vec2 u3 = mat2(t3.x, t3.y, -t3.y, t3.x) * p * 1.07 + uTime * vec2(0.021, -0.014);
          vec2 r1 = texture2D(uRip, u1).xy * 2.0 - 1.0, r2 = texture2D(uRip, u2).xy * 2.0 - 1.0, r3 = texture2D(uRip, u3).xy * 2.0 - 1.0;
          // rotate each layer's slope back into world axes
          r1 = mat2(t1.x, -t1.y, t1.y, t1.x) * r1; r2 = mat2(t2.x, -t2.y, t2.y, t2.x) * r2; r3 = mat2(t3.x, -t3.y, t3.y, t3.x) * r3;
          float rFade = 1.0 - smoothstep(60.0, 220.0, length(cameraPosition.xz - p));
          g -= (r1 * 0.55 + r2 * 0.35 + r3 * 0.22 * rFade) * 0.2 * (0.6 + 0.4 * uCalm);
          vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
          vec3 V = normalize(cameraPosition - vWorld);
          float ndv = max(dot(N, V), 0.0);
          float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
          vec3 R = reflect(-V, N);
          float dist = length(cameraPosition.xz - vWorld.xz);
          // still water right below the angler mirrors them clearly enough to see their own reflection
          if (uUseRefl > 0.5) fres = max(fres, 0.34 * (1.0 - smoothstep(2.0, 22.0, dist)));

          vec3 refl;
          if (uUseRefl > 0.5) {
            vec2 ruv = vMirror.xy / vMirror.w + N.xz * (0.075 / (1.0 + dist * 0.015)) * (0.22 + 0.78 * smoothstep(1.5, 9.0, dist));
            // two taps a texel apart across the ripple direction soften what is left of the stair steps
            vec2 tx = (normalize(g + vec2(1e-4)) * 0.6 + vec2(0.4, 0.0)) / vec2(textureSize(tReflect, 0));
            refl = (texture2D(tReflect, ruv + tx).rgb + texture2D(tReflect, ruv - tx).rgb) * 0.5;
          } else {
            refl = mix(uHor, uTop, pow(clamp(R.y, 0.0, 1.0), 0.5));
          }

          vec2 duv = (vWorld.xz - uDepthRect.xy) / uDepthRect.zw;
          vec2 duv2 = (vWorld.xz - uDepthRect2.xy) / uDepthRect2.zw;
          float depth = (duv.x < 0.0 || duv.x > 1.0 || duv.y < 0.0 || duv.y > 1.0)
            ? ((duv2.x < 0.0 || duv2.x > 1.0 || duv2.y < 0.0 || duv2.y > 1.0) ? 12.0 : texture2D(uDepthTex2, duv2).r * 12.0)
            : texture2D(uDepthTex, duv).r * 12.0;
          float shallow = exp(-depth * 0.5);
          vec3 water = mix(uDeep, uShallow, shallow * 0.8 + 0.2 * exp(-dist / 40.0));
          // light scattering inside the water when looking through wave crests
          float sss = pow(max(dot(V, -uSunDir), 0.0), 4.0) * max(g.x + g.y, 0.0) * 3.0;
          water += uShallow * sss * uDay;
          vec3 col = mix(water, refl, clamp(fres, 0.0, 1.0));
          float sd = max(dot(R, uSunDir), 0.0);
          col += uSunColor * pow(sd, 400.0) * 6.0 * uSpec;

          // shoreline foam: a broken white edge where the water meets the sand, and lines of foam
          // that wash in toward the beach and fade, all torn up by warped noise so nothing is square
          float foamBand = 0.0;
          if (depth < 0.95) {
            vec2 w = p * 0.42 + vec2(fbm3(p * 0.21 + uTime * 0.02), fbm3(p * 0.21 + 9.7 - uTime * 0.015)) * 2.6;
            float fn = fbm3(w * 2.2 + uTime * vec2(0.05, -0.035));
            float lace = fbm3(w * 6.5 - uTime * vec2(0.09, 0.06));
            float dz = depth + (fbm3(w * 0.7) - 0.5) * 0.22;           // ragged water line
            float surf = clamp((uCalm - 0.4) / 1.3, 0.1, 1.0);            // the sea breaks white, a still lake barely
            float edge = smoothstep(0.04 + 0.12 * surf, 0.01, dz) * smoothstep(0.28, 0.62, fn);
            float wash = sin(dz * 16.0 + uTime * 1.5 + fn * 4.0);        // lines rolling toward the shore
            float lines = smoothstep(0.55, 0.92, wash) * smoothstep(0.7, 0.1, dz) * smoothstep(0.32, 0.7, fn);
            lines *= smoothstep(0.92, 0.6, depth);                       // gone before the branch ends: no cut-off line
            foamBand = clamp(edge + lines * 0.8 * surf * surf, 0.0, 1.0) * smoothstep(0.25, 0.6, lace + 0.2 * edge) * (0.4 + 0.6 * surf);
          }
          col = mix(col, vec3(0.92, 0.95, 0.96) * (0.25 + 0.75 * uDay), foamBand * 0.75);

          float a = clamp(0.5 + (1.0 - shallow) * 0.38 + fres * 0.6 + foamBand, 0.0, 0.98);
          float f = smoothstep(uFogNear, uFogFar, dist);
          col = mix(col, uFogColor, f);
          a = mix(a, 1.0, f);
          gl_FragColor = vec4(col, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.water = new THREE.Mesh(geo, mat);
    this.water.renderOrder = 5;
    this.scene.add(this.water);
  }

  // ------------------------------------------------------------ trees
  buildTrees() {
    // 3D trees: bark-textured trunks and textured foliage cards, a few shape variants each, instanced
    const T = this.loc.trees;
    const count0 = Math.round(T.count * this.quality);
    // out at sea also: wooded islands, and forest along the whole coast of the bay
    const isl = LAKE.islands || [];
    const islN = isl.map((I) => Math.round((I.trees || 0) * this.quality));
    const ringN = Math.round((T.ring || 0) * this.quality);
    const count = count0 + islN.reduce((a, b) => a + b, 0) + ringN;
    const simple = this.Q.refl < 0.5, lite = this.Q.refl === 0;
    const VAR = 3;
    // which kinds grow here: T.mix (weights per kind) or, for older locations, pine vs. broadleaf
    const mix = T.mix || { pine: T.pine, leaf: 1 - T.pine };
    const kinds = Object.keys(mix).filter((k) => mix[k] > 0);
    const wsum = kinds.reduce((a, k) => a + mix[k], 0);
    const per = Math.ceil(count / VAR) + 2;
    const sets = {}, mats = [];
    for (const k of kinds) {
      const geos = cached(k + 'Geo' + lite, () => Array.from({ length: VAR }, (_, i) => (k === 'pine' ? coniferGeometry(i + 1, lite) : broadleafGeometry(i + 1, lite, k === 'leaf' || k === 'oak' ? 'round' : k))));
      const M = treeMaterials(k, { simple, snowy: k === 'pine' && T.snowy });
      mats.push(M);
      sets[k] = { list: geos.map((v) => ({ bark: new THREE.InstancedMesh(v.bark, M.barkMat, per), leaves: new THREE.InstancedMesh(v.leaves, M.leafMat, per), n: 0 })), i: 0 };
    }
    this.animated.push((dt, t) => { for (const M of mats) M.U.uWindT.value = t; });
    const pickKind = () => { let x = Math.random() * wsum; for (const k of kinds) { x -= mix[k]; if (x <= 0) return k; } return kinds[kinds.length - 1]; };
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
    const col = new THREE.Color(), bcol = new THREE.Color();
    let placed = 0;
    const plant = (x, z, far) => {
      const h = terrainHeight(x, z);
      if (h < (far ? 1.2 : 0.9) || h > 34) return false;
      if (Math.abs(x) < 7 && z > -8 && z < 30) return false; // keep pier and path clear
      if (Math.hypot(x - HOME_POS.x, z - HOME_POS.z) < 14) return false;
      if (this.nearSpot(x, z, 7)) return false;
      const kind = pickKind();
      const sc = (0.7 + Math.random() * 0.9) * (far ? 1.15 : 1) * (kind === 'birch' ? 0.85 : 1);
      q.setFromAxisAngle(v.set(0, 1, 0), Math.random() * 6.28);
      s.set(sc, sc * (0.85 + Math.random() * 0.4), sc);
      m.compose(v.set(x, h, z), q, s);
      this.addCollider(x, z, 0.28 + sc * 0.22);
      const S = sets[kind], set = S.list[S.i++ % VAR];
      const l = 0.82 + Math.random() * 0.32;
      if (kind === 'pine') col.setRGB(l * (0.9 + Math.random() * 0.12), l, l * (0.88 + Math.random() * 0.12));
      else if (kind === 'leaf') {
        col.setRGB(l * (0.85 + Math.random() * 0.2), l, l * 0.85);
        if (Math.random() < T.autumn) col.setRGB(2.0, 0.95 + Math.random() * 0.4, 0.3);
      } else col.setRGB(l * (0.95 + Math.random() * 0.1), l * (0.9 + Math.random() * 0.15), l * 0.9); // autumn leaves carry their own colours
      bcol.setScalar(kind === 'birch' ? 0.92 + Math.random() * 0.12 : 0.85 + Math.random() * 0.3);
      set.bark.setMatrixAt(set.n, m); set.bark.setColorAt(set.n, bcol);
      set.leaves.setMatrixAt(set.n, m); set.leaves.setColorAt(set.n, col);
      set.n++; placed++;
      return true;
    };
    const scatter = (n, sample) => { let k = 0, tries = 0; while (k < n && tries++ < n * 20) { const [x, z, far] = sample(); if (plant(x, z, far)) k++; } };
    scatter(count0, () => {
      const ang = Math.random() * Math.PI * 2;
      const rad = 14 + Math.pow(Math.random(), 0.8) * 280;
      return [HOME_POS.x + Math.cos(ang) * rad * 1.2, HOME_POS.z - 50 + Math.sin(ang) * rad, false];
    });
    isl.forEach((I, i) => scatter(islN[i], () => {
      const ang = Math.random() * Math.PI * 2, rad = Math.sqrt(Math.random()) * I.r;
      return [I.x + Math.cos(ang) * rad, I.z + Math.sin(ang) * rad, true];
    }));
    scatter(ringN, () => {
      const ang = Math.random() * Math.PI * 2, e = 1.02 + Math.random() * 0.32;
      return [LAKE.cx + Math.cos(ang) * LAKE.rx * e, LAKE.cz + Math.sin(ang) * LAKE.rz * e, true];
    });
    for (const set of Object.values(sets).flatMap((S) => S.list)) {
      for (const mm of [set.bark, set.leaves]) {
        mm.count = set.n;
        mm.frustumCulled = false;
        mm.castShadow = true;
        mm.receiveShadow = true;
        if (set.n) this.scene.add(mm);
      }
    }
  }

  // ------------------------------------------------------------ reeds
  buildReeds() {
    const blade = new THREE.BufferGeometry();
    const bp = [], segs = 4;
    for (let i = 0; i < segs; i++) {
      const y0 = i / segs, y1 = (i + 1) / segs;
      const w0 = 0.035 * (1 - y0), w1 = 0.035 * (1 - y1);
      const b0 = y0 * y0 * 0.25, b1 = y1 * y1 * 0.25;
      bp.push(-w0, y0, b0, w0, y0, b0, -w1, y1, b1, w0, y0, b0, w1, y1, b1, -w1, y1, b1);
    }
    blade.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3));
    blade.computeVertexNormals();
    const count = Math.round(2600 * this.quality);
    this.reedUniforms = { uTime: { value: 0 } };
    const mat = new THREE.MeshLambertMaterial({ color: '#ffffff', side: THREE.DoubleSide });
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = this.reedUniforms.uTime;
      sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>',
        `vec3 transformed = vec3(position);
         vec4 wpos = instanceMatrix * vec4(0.0,0.0,0.0,1.0);
         float sway = sin(uTime * 1.6 + wpos.x * 0.4 + wpos.z * 0.3) * 0.12 * position.y * position.y;
         transformed.x += sway; transformed.z += sway * 0.5;`);
    };
    const mesh = new THREE.InstancedMesh(blade, mat, count);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), col = new THREE.Color();
    let n = 0, tries = 0;
    let cx = 0, cz = 0, left = 0;
    while (n < count && tries < count * 40) {
      tries++;
      if (left <= 0) {
        const ang = Math.random() * Math.PI * 2;
        cx = LAKE.cx + Math.cos(ang) * LAKE.rx * (0.93 + Math.random() * 0.1);
        cz = LAKE.cz + Math.sin(ang) * LAKE.rz * (0.93 + Math.random() * 0.1);
        left = 30 + Math.random() * 60;
      }
      const x = cx + (Math.random() - 0.5) * 7, z = cz + (Math.random() - 0.5) * 7;
      left--;
      const h = terrainHeight(x, z);
      if (h < -0.9 || h > 0.5) continue;
      if (Math.abs(x) < 6 && z > -12 && z < 8) continue;
      if (this.nearSpot(x, z, 3.2)) continue;
      const height = 1.2 + Math.random() * 1.3;
      q.setFromAxisAngle(v.set(0, 1, 0), Math.random() * 6.28);
      s.set(1, height, 1);
      m.compose(v.set(x, h, z), q, s);
      mesh.setMatrixAt(n, m);
      if (this.loc.reedTint === 'silver') col.setHSL(0.1 + Math.random() * 0.04, 0.22, 0.52 + Math.random() * 0.16); // silver grass in autumn
      else col.setHSL(0.17 + Math.random() * 0.08, 0.45, 0.28 + Math.random() * 0.15);
      mesh.setColorAt(n, col);
      n++;
    }
    mesh.count = n;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
  }

  // ------------------------------------------------------------ lilies
  buildLilies() {
    const pad = new THREE.CircleGeometry(0.45, 14, 0.35, Math.PI * 2 - 0.35);
    pad.rotateX(-Math.PI / 2);
    const count = 140;
    const mesh = new THREE.InstancedMesh(pad, new THREE.MeshLambertMaterial({ color: '#ffffff', side: THREE.DoubleSide }), count);
    const flowerGeo = mergeGeometries([
      new THREE.ConeGeometry(0.12, 0.14, 8, 1, true).rotateX(Math.PI).translate(0, 0.08, 0),
      new THREE.SphereGeometry(0.04, 6, 4).translate(0, 0.06, 0),
    ]);
    const flowers = new THREE.InstancedMesh(flowerGeo, new THREE.MeshLambertMaterial({ color: '#ffffff', side: THREE.DoubleSide }), 40);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), col = new THREE.Color();
    let n = 0, nf = 0, tries = 0;
    while (n < count && tries < 5000) {
      tries++;
      const ang = Math.random() * Math.PI * 2;
      const r = 0.72 + Math.random() * 0.24;
      const x = LAKE.cx + Math.cos(ang) * LAKE.rx * r, z = LAKE.cz + Math.sin(ang) * LAKE.rz * r;
      const h = terrainHeight(x, z);
      if (h > -0.5 || h < -2.5) continue;
      if (Math.abs(x) < 5 && z > -16) continue;
      if (this.nearSpot(x, z, 4)) continue;
      for (let k = 0; k < 4 && n < count; k++) {
        const px = x + (Math.random() - 0.5) * 3, pz = z + (Math.random() - 0.5) * 3;
        const sc = 0.6 + Math.random() * 0.8;
        q.setFromAxisAngle(v.set(0, 1, 0), Math.random() * 6.28);
        m.compose(v.set(px, 0.03, pz), q, s.set(sc, 1, sc));
        mesh.setMatrixAt(n, m);
        col.setHSL(0.28 + Math.random() * 0.05, 0.55, 0.22 + Math.random() * 0.1);
        mesh.setColorAt(n++, col);
        if (nf < 40 && Math.random() < 0.25) {
          m.compose(v.set(px + 0.1, 0.03, pz), q, s.set(1, 1, 1));
          flowers.setMatrixAt(nf, m);
          col.set(Math.random() < 0.5 ? '#f7c6d6' : '#fbfbf4');
          flowers.setColorAt(nf++, col);
        }
      }
    }
    mesh.count = n; flowers.count = nf;
    this.lilies = mesh;
    this.scene.add(mesh, flowers);
  }

  // ------------------------------------------------------------- pier
  buildPier() {
    const group = new THREE.Group();
    const deckY = 0.62;
    const kind = this.loc.pier;
    if (kind === 'concrete') { this.buildBreakwater(); return; }
    const r = Math.random;
    const snowy = kind === 'snowwood';
    const tone = (grey) => {
      // warm brown boards, some sun-bleached silver; snowy pier is older and greyer
      const g = Math.min(1, grey + (snowy ? 0.35 : 0));
      return new THREE.Color().setHSL(0.07 - g * 0.02, 0.38 - g * 0.3, 0.6 + g * 0.12 + (r() - 0.5) * 0.12);
    };
    const plankGeos = [], nailPos = [];
    for (let z = 6; z > -8.2; z -= 0.32) {
      const len = 2.6 + (r() - 0.5) * 0.08;
      const g = new THREE.BoxGeometry(len, 0.07, 0.28);
      atlasUV(g, r, 'u', 0.62);
      tintGeo(g, tone(r() * 0.8));
      g.rotateY((r() - 0.5) * 0.01);
      const ox = (r() - 0.5) * 0.05, oy = deckY + (r() - 0.5) * 0.015;
      g.translate(ox, oy, z);
      plankGeos.push(g);
      for (const x of [-1.15, 1.15]) for (const dz of [-0.08, 0.08]) nailPos.push([x + (r() - 0.5) * 0.02, oy + 0.036, z + dz]);
    }
    const wood = woodMaterial({ snow: snowy ? 1 : 0 });
    const deck = new THREE.Mesh(mergeGeometries(plankGeos), wood);
    deck.receiveShadow = true; deck.castShadow = true;
    group.add(deck);
    // rusty nail heads where the boards cross the stringers
    const nails = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.009, 0.009, 0.006, 6), new THREE.MeshStandardMaterial({ color: '#3a2c22', roughness: 0.7, metalness: 0.4 }), nailPos.length);
    const m4 = new THREE.Matrix4();
    nailPos.forEach((p, i) => nails.setMatrixAt(i, m4.makeTranslation(p[0], p[1], p[2])));
    group.add(nails);
    // frame: posts (grain runs up), stringers, cross bearers and diagonal braces
    const frame = [];
    const darkTone = () => tone(0.2 + r() * 0.5).multiplyScalar(0.62);
    const board = (len, h, t) => atlasUV(new THREE.BoxGeometry(len, h, t), r, 'u', Math.min(0.95, len / 4.2));
    const postZ = [];
    for (let z = 6; z >= -8.2; z -= 3.5) postZ.push(z);
    postZ.forEach((z, i) => {
      for (const x of [-1.25, 1.25]) {
        const tall = i === postZ.length - 1 ? 0.75 : 0.05; // mooring posts at the far end stand proud
        const hgt = 4.2 + tall;
        const g = new THREE.CylinderGeometry(0.115, 0.125, hgt, 12, 1);
        atlasUV(g, r, 'v', 0.45);
        tintGeo(g, darkTone());
        g.translate(x, deckY - 4.2 + hgt / 2, z);
        frame.push(g);
      }
      const bearer = board(2.75, 0.14, 0.12);
      tintGeo(bearer, darkTone());
      bearer.translate(0, deckY - 0.18, z);
      frame.push(bearer);
    });
    for (const x of [-1.15, 1.15]) {
      const g = board(14.4, 0.16, 0.12);
      tintGeo(g, darkTone());
      g.rotateY(Math.PI / 2);
      g.translate(x, deckY - 0.1, -1.1);
      frame.push(g);
    }
    for (let i = 0; i < postZ.length - 1; i++) {
      for (const x of [-1.38, 1.38]) {
        const z0 = postZ[i], z1 = postZ[i + 1], y0 = deckY - 0.25, y1 = -1.3;
        const L = Math.hypot(z1 - z0, y1 - y0);
        const g = board(L, 0.15, 0.04);
        tintGeo(g, darkTone());
        g.rotateZ(Math.atan2(y1 - y0, z0 - z1));
        g.rotateY(Math.PI / 2);
        g.translate(x, (y0 + y1) / 2, (z0 + z1) / 2);
        frame.push(g);
      }
    }
    const frameMesh = new THREE.Mesh(mergeGeometries(frame), wood);
    frameMesh.castShadow = true; frameMesh.receiveShadow = true;
    group.add(frameMesh);
    // mooring rope wound round the far-end post, a loose tail hanging to the water
    const ropeMat = new THREE.MeshStandardMaterial({ color: snowy ? '#b8ae98' : '#c2a874', roughness: 0.95 });
    const endZ = postZ[postZ.length - 1];
    for (let k = 0; k < 4; k++) {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.02, 6, 20), ropeMat);
      coil.rotation.x = Math.PI / 2 + (k - 1.5) * 0.08;
      coil.position.set(1.25, deckY + 0.3 + k * 0.045, endZ);
      group.add(coil);
    }
    const tail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.38, deckY + 0.35, endZ), new THREE.Vector3(1.5, deckY - 0.1, endZ - 0.15),
      new THREE.Vector3(1.55, deckY - 0.5, endZ - 0.1), new THREE.Vector3(1.6, -0.1, endZ + 0.1),
    ]), 20, 0.018, 6), ropeMat);
    group.add(tail);
    const darkWood = woodMaterial({ snow: snowy ? 1 : 0 });

    // tackle box & bucket
    const box = buildTackleBox();
    box.position.set(-0.8, deckY + 0.03, -6.2);
    box.rotation.y = 0.3;
    group.add(box);
    this.gearBox = box;
    const bucket = buildBucket();
    bucket.position.set(0.85, deckY + 0.03, -5.6);
    bucket.rotation.y = -0.6;
    group.add(bucket);
    this.bucket = bucket;

    // lantern post
    const lpost = new THREE.Mesh(tintGeo(atlasUV(new THREE.CylinderGeometry(0.045, 0.055, 1.6, 8), r, 'v', 0.3), new THREE.Color(0.42, 0.33, 0.25)), darkWood);
    lpost.position.set(-1.25, deckY + 0.8 + 0.45, -4.5);
    group.add(lpost);
    this.lanternMat = new THREE.MeshStandardMaterial({ color: '#ffd28a', emissive: '#ffb050', emissiveIntensity: 0 });
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 8), this.lanternMat);
    lamp.position.set(-1.25, deckY + 2.1, -4.5);
    group.add(lamp);
    this.lantern = new THREE.PointLight('#ffb862', 0, 14, 1.6);
    this.lantern.position.copy(lamp.position);
    group.add(this.lantern);

    this.scene.add(group);
  }


  // ------------------------------------------------------------ extras
  buildRocks() {
    // real-looking boulders: a few sculpted shapes (instanced), one triplanar rock material per place
    const id = this.loc.id;
    const look = {
      valley: { moss: 0.7, mossColor: '#4a6a26', wetY: 0 },
      glacier: { snow: 0.9, wetY: 0 },
      hidden: { moss: 0.35, mossColor: '#6a4a9a', wetY: 0 },
    }[id] || { moss: 0.3, wetY: 0 };
    const mat = rockMaterial(look);
    const detail = this.quality > 0.7 ? 3 : 2;
    const VARIANTS = 5;
    const geos = cached('rockGeo' + detail, () => Array.from({ length: VARIANTS }, (_, i) => rockGeometry(i + 1, detail)));
    const count = 260;
    const meshes = geos.map((g) => new THREE.InstancedMesh(g, mat, Math.ceil(count / VARIANTS) + 1));
    const used = new Array(VARIANTS).fill(0);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), col = new THREE.Color();
    let n = 0, tries = 0;
    const base = new THREE.Color(this.loc.palette.rock).lerp(new THREE.Color('#8a8680'), 0.35);
    while (n < count && tries < 20000) {
      tries++;
      const x = HOME_POS.x + (Math.random() - 0.5) * 260;
      const z = HOME_POS.z - Math.random() * 230 + 20;
      const h = terrainHeight(x, z);
      if (h < -1.6 || h > 9) continue;
      if (this.nearSpot(x, z, 9)) continue;
      if (Math.abs(x) < 6 && z > -14 && z < 12) continue;
      const sc = 0.5 + Math.pow(Math.random(), 2) * 3.2;
      // mostly upright (the flat base down), turned about the vertical, a little tilted
      q.setFromEuler(new THREE.Euler((Math.random() - 0.5) * 0.5, Math.random() * 6.28, (Math.random() - 0.5) * 0.5));
      const sy = sc * (0.75 + Math.random() * 0.55);
      m.compose(v.set(x, h + sy * 0.12, z), q, s.set(sc, sy, sc * (0.8 + Math.random() * 0.4)));
      const k = n % VARIANTS;
      meshes[k].setMatrixAt(used[k], m);
      // pebbles can be stepped over; anything knee high blocks the way
      if (sc * 0.2 + sy * 0.8 > 0.45) this.addCollider(x, z, sc * 1.02);
      col.copy(base).multiplyScalar(0.8 + Math.random() * 0.4);
      col.offsetHSL((Math.random() - 0.5) * 0.03, (Math.random() - 0.5) * 0.05, 0);
      meshes[k].setColorAt(used[k]++, col);
      n++;
    }
    meshes.forEach((mesh, k) => {
      mesh.count = used[k];
      mesh.frustumCulled = false;
      if (this.Q.shadows) { mesh.castShadow = true; mesh.receiveShadow = true; }
      this.scene.add(mesh);
    });
  }

  buildWaterfall() {
    const zEnd = LAKE.cz - LAKE.rz;
    const top = 19;
    const geo = new THREE.PlaneGeometry(9, top + 1, 1, 1);
    const u = { uTime: { value: 0 } };
    const mat = new THREE.ShaderMaterial({
      uniforms: u, transparent: true, depthWrite: false, fog: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform float uTime; varying vec2 vUv;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
          return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){
          vec2 p = vec2(vUv.x * 14.0, vUv.y * 4.0 + uTime * 2.6);
          float s = n(p) * 0.6 + n(p * 2.3) * 0.4;
          vec3 col = mix(vec3(0.55,0.75,0.8), vec3(1.0), smoothstep(0.35, 0.8, s));
          float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
          gl_FragColor = vec4(col, (0.55 + s * 0.4) * edge);
          #include <colorspace_fragment>
        }`,
    });
    const fall = new THREE.Mesh(geo, mat);
    fall.position.set(0, top / 2 - 0.3, zEnd - 1.5);
    fall.renderOrder = 6;
    this.scene.add(fall);
    // foam at the base
    const tex = softCircleTexture();
    const foams = [];
    for (let i = 0; i < 10; i++) {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: '#ffffff', transparent: true, depthWrite: false, opacity: 0.5 }));
      sp.position.set((Math.random() - 0.5) * 8, 0.6, zEnd + 0.5 + Math.random() * 2);
      sp.userData.phase = Math.random() * 6.28;
      foams.push(sp);
      this.scene.add(sp);
    }
    this.animated.push((dt, t) => {
      u.uTime.value = t;
      for (const f of foams) {
        const k = (t * 0.8 + f.userData.phase) % 1;
        const sc = 2 + k * 4;
        f.scale.set(sc, sc * 0.6, 1);
        f.position.y = 0.4 + k * 1.5;
        f.material.opacity = (1 - k) * 0.55;
      }
    });
  }

  buildBreakwater() {
    const deckY = 0.62;
    const concrete = concreteMaterial({ color: '#9c9990', joints: 4, puddles: 1, scale: 0.32 });
    const body = new THREE.Mesh(new RoundedBoxGeometry(3.4, 5, 24, 2, 0.08), concrete);
    body.position.set(0, deckY - 2.5, 2);
    body.receiveShadow = true;
    this.scene.add(body);
    // sea-side parapet, cast in sections with a gap every 4 m
    const parMat = concreteMaterial({ color: '#a8a59c', scale: 0.32 });
    for (let z = -9.9; z < 14; z += 4) {
      const len = Math.min(3.94, 14 - z);
      const sec = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.55, len, 2, 0.05), parMat);
      sec.position.set(-1.53, deckY + 0.27, z + len / 2);
      sec.castShadow = sec.receiveShadow = true;
      this.scene.add(sec);
    }
    // mooring bollards: lathe-turned mushroom posts, painted and rusting
    const bollardMat = rustyPaint('#33332f');
    const prof = [[0, 0], [0.2, 0], [0.2, 0.04], [0.15, 0.07], [0.13, 0.3], [0.2, 0.34], [0.21, 0.4], [0.17, 0.44], [0, 0.45]].map(([x, y]) => new THREE.Vector2(x, y));
    const bGeo = new THREE.LatheGeometry(prof, 18);
    for (const z of [-8.6, -3, 5]) {
      const b = new THREE.Mesh(bGeo, bollardMat);
      b.position.set(1.3, deckY, z);
      b.castShadow = true;
      this.scene.add(b);
    }
    // steel ladder down the harbour-side wall into the water
    const ladMat = rustyPaint('#5a6a62');
    const lad = new THREE.Group();
    for (const dz of [-0.22, 0.22]) {
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 3.4, 8), ladMat);
      rail.position.set(0, -1.1, dz); lad.add(rail);
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.025, 6, 12, Math.PI), ladMat);
      hook.rotation.y = Math.PI / 2; hook.position.set(-0.18, 0.6, dz); lad.add(hook);
    }
    for (let y = 0.3; y > -2.7; y -= 0.3) {
      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.44, 6), ladMat);
      rung.rotation.x = Math.PI / 2; rung.position.set(0, y, 0); lad.add(rung);
    }
    lad.position.set(1.76, deckY, 2);
    this.scene.add(lad);
    // cooler box
    const box = buildCooler();
    box.position.set(-0.8, deckY, -6);
    box.rotation.y = 0.3;
    box.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    this.scene.add(box);
    this.gearBox = box;
    const bucket = buildBucket();
    bucket.position.set(0.75, deckY, -5.9);
    bucket.rotation.y = 1.1;
    this.scene.add(bucket);
    this.bucket = bucket;
  }

  buildTetrapods() {
    // four tapered legs with rounded ends around a solid hub
    const dirs = [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]];
    const parts = [new THREE.SphereGeometry(0.47, 16, 12)];
    for (const d of dirs) {
      const v = new THREE.Vector3(...d).normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
      const c = new THREE.CylinderGeometry(0.25, 0.44, 1.25, 14, 3, true);
      c.translate(0, 0.62, 0); c.applyQuaternion(q); parts.push(c);
      const cap = new THREE.SphereGeometry(0.25, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2);
      cap.scale(1, 0.55, 1); cap.translate(0, 1.245, 0); cap.applyQuaternion(q); parts.push(cap);
    }
    const geo = mergeGeometries(parts.map((g) => g.toNonIndexed()));
    const count = 90;
    const mesh = new THREE.InstancedMesh(geo, concreteMaterial({ color: '#b0ada3', scale: 0.45 }), count);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), col = new THREE.Color();
    let n = 0;
    for (const side of [-1, 1]) {
      for (let i = 0; i < count / 2; i++) {
        const z = 12 - Math.random() * 22;
        const x = side * (2.1 + Math.random() * 3.2);
        const y = -1.6 + Math.random() * 1.6 - Math.abs(x) * 0.15;
        q.setFromEuler(new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6));
        const sc = 0.9 + Math.random() * 0.4;
        m.compose(v.set(x, y, z), q, s.set(sc, sc, sc));
        mesh.setMatrixAt(n, m);
        const l = 0.82 + Math.random() * 0.2;
        col.setRGB(l, l * (0.98 + Math.random() * 0.03), l * (0.95 + Math.random() * 0.04));
        mesh.setColorAt(n++, col);
      }
    }
    mesh.count = n;
    if (this.Q && this.Q.shadows) { mesh.castShadow = true; mesh.receiveShadow = true; }
    this.scene.add(mesh);
  }

  buildLighthouse() {
    const g = new THREE.Group();
    const white = concreteMaterial({ color: '#f2f0e8', paint: 1, tide: 0, scale: 0.6 });
    const red = concreteMaterial({ color: '#c42a1e', paint: 1, tide: 0, scale: 0.6 });
    const iron = rustyPaint('#2c3430');
    // rocky foundation and a concrete plinth
    const baseMat = rockMaterial({ wetY: 0.1, scale: 0.3 });
    baseMat.flatShading = true;
    const base = new THREE.Mesh(new THREE.CylinderGeometry(4, 5, 4, 10, 3), baseMat);
    const bp = base.geometry.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const x = bp.getX(i), y = bp.getY(i), z = bp.getZ(i), k = 1 + (Math.sin(x * 2.1 + z * 1.3) * 0.5 + Math.sin(y * 3.7 + x) * 0.5) * 0.12;
      if (y < 1.9) bp.setXYZ(i, x * k, y, z * k);
    }
    base.geometry.computeVertexNormals();
    g.add(base);
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 2.1, 0.8, 24), concreteMaterial({ color: '#bdbab0', scale: 0.4, seaY: 0 }));
    plinth.position.y = 2.2;
    g.add(plinth);
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(1.35 - (i + 1) * 0.1, 1.35 - i * 0.1, 3, 32), i % 2 ? red : white);
      seg.position.y = 4.1 + i * 3;
      g.add(seg);
    }
    // door and small windows
    const dark = new THREE.MeshStandardMaterial({ color: '#1c2a26', roughness: 0.5 });
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.5, 0.2), iron);
    door.position.set(0, 3.4, 1.28); g.add(door);
    for (const [y, a] of [[7, 0.4], [10, 2.6], [13, 4.4]]) {
      const r = 1.33 - (y - 2.6) / 3 * 0.1;
      const w = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.5, 0.12), dark);
      w.position.set(Math.sin(a) * r, y, Math.cos(a) * r); w.rotation.y = a; g.add(w);
    }
    // gallery deck and railing
    const gal = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.3, 0.18, 32), iron);
    gal.position.y = 14.7; g.add(gal);
    const rail = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.035, 6, 40), iron);
    rail.rotation.x = Math.PI / 2; rail.position.y = 15.4; g.add(rail);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.62, 5), iron);
      p.position.set(Math.cos(a) * 1.4, 15.1, Math.sin(a) * 1.4); g.add(p);
    }
    this.beaconMat = new THREE.MeshStandardMaterial({ color: '#fff2b0', emissive: '#ffd36a', emissiveIntensity: 1 });
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 1.2, 16), this.beaconMat);
    lamp.position.y = 15.6;
    g.add(lamp);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.2, 24), red);
    roof.position.y = 16.8;
    g.add(roof);
    // light beams: two opposite open cones in a soft shader. The light is densest down the middle of
    // the beam (where the surface faces the eye) and thins toward its edges and along its length, with
    // slow drifting haze, so it reads as light in damp air instead of a solid cone with a flat end
    this.beamU = { uAmt: { value: 0 }, uTime: { value: 0 }, uFogFar: { value: this.loc.fog[1] } };
    this.beamMat = new THREE.ShaderMaterial({
      uniforms: this.beamU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: `varying float vAlong; varying vec3 vW; varying vec3 vN; varying vec3 vLoc;
        void main(){ vAlong = 1.0 - uv.y; vLoc = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
          vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float uAmt; uniform float uTime; uniform float uFogFar; varying float vAlong; varying vec3 vW; varying vec3 vN; varying vec3 vLoc;
        float h(vec2 p){ p = mod(floor(p), 289.0); float x = mod((p.x * 34.0 + 1.0) * p.x, 289.0); x = mod(x + p.y, 289.0); x = mod((x * 34.0 + 1.0) * x, 289.0); return x / 289.0; }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main(){
          vec3 V = normalize(cameraPosition - vW);
          float facing = abs(dot(normalize(vN), V));
          float core = pow(facing, 2.2);                                   // soft edges, dense middle
          float fall = exp(-vAlong * 2.6) * (1.0 - smoothstep(0.55, 1.0, vAlong)); // fades out before the end
          float start = smoothstep(0.0, 0.04, vAlong);                     // no hard ring at the lamp
          float haze = 0.65 + 0.35 * n2(vec2(vLoc.y * 0.12 - uTime * 0.25, atan(vLoc.x, vLoc.z) * 2.0 + uTime * 0.1));
          float fog = 1.0 - smoothstep(uFogFar * 0.25, uFogFar, length(cameraPosition - vW));
          float a = uAmt * core * fall * start * haze * fog;
          gl_FragColor = vec4(vec3(1.0, 0.95, 0.78) * a, a);
        }`,
    });
    const beamGeo = new THREE.CylinderGeometry(0.45, 9, 90, 28, 1, true); // starts lamp-sized, spreads out
    beamGeo.translate(0, -45, 0);  // top (the lamp end) at the origin
    beamGeo.rotateZ(Math.PI / 2);  // pointing along +x
    const beam = new THREE.Group();
    for (const k of [0, 1]) { const m = new THREE.Mesh(beamGeo, this.beamMat); m.rotation.y = k * Math.PI; m.frustumCulled = false; beam.add(m); }
    beam.position.y = 15.6;
    g.add(beam);
    // the lamp's glow, flaring up when a beam points at the viewer
    this.beamGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: softCircleTexture(), color: '#fff0c0', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    this.beamGlow.position.y = 15.6;
    g.add(this.beamGlow);
    g.position.set(-42, 0, -70);
    this.scene.add(g);
    this.lighthouse = g;
    this.beamRot = 0;
    this.animated.push((dt) => { this.beamRot += dt * 0.6; beam.rotation.y = this.beamRot; this.beamU.uTime.value += dt; });
  }

  buildBirds() {
    const wingGeo = new THREE.BufferGeometry();
    wingGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -0.12, 0, 0, 0.12, 0.9, 0, 0.05], 3));
    wingGeo.computeVertexNormals();
    const mat = new THREE.MeshBasicMaterial({ color: '#f4f4f4', side: THREE.DoubleSide });
    const birds = [];
    for (let i = 0; i < 7; i++) {
      const b = new THREE.Group();
      const l = new THREE.Mesh(wingGeo, mat), r = new THREE.Mesh(wingGeo, mat);
      r.scale.x = -1;
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.35, 3, 6), mat);
      body.rotation.z = Math.PI / 2;
      body.rotation.y = Math.PI / 2;
      b.add(l, r, body);
      b.userData = { l, r, a: Math.random() * 6.28, rad: 15 + Math.random() * 25, cx: (Math.random() - 0.5) * 50, cz: -30 - Math.random() * 40, y: 9 + Math.random() * 10, sp: 0.2 + Math.random() * 0.2, ph: Math.random() * 6 };
      b.scale.setScalar(1.4);
      birds.push(b);
      this.scene.add(b);
    }
    this.animated.push((dt, t) => {
      for (const b of birds) {
        const u = b.userData;
        u.a += u.sp * dt;
        b.position.set(u.cx + Math.cos(u.a) * u.rad, u.y + Math.sin(t + u.ph) * 0.8, u.cz + Math.sin(u.a) * u.rad);
        b.rotation.y = -u.a;
        const f = Math.sin(t * 7 + u.ph) * 0.55;
        u.l.rotation.z = f; u.r.rotation.z = -f;
      }
    });
  }

  buildIce() {
    const geo = new THREE.CylinderGeometry(1, 1, 0.25, 7);
    const count = 70;
    const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.35, metalness: 0.05 }), count);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), col = new THREE.Color();
    let n = 0, tries = 0;
    while (n < count && tries < 5000) {
      tries++;
      const x = (Math.random() - 0.5) * 120, z = -10 - Math.random() * 100;
      const h = terrainHeight(x, z);
      if (h > -0.6) continue;
      if (Math.abs(x) < 10 && z > -45) continue; // keep the casting lane open
      if (this.nearSpot(x, z, 6)) continue;
      q.setFromAxisAngle(v.set(0, 1, 0), Math.random() * 6.28);
      m.compose(v.set(x, 0.04, z), q, s.set(1 + Math.random() * 3.5, 1, 0.8 + Math.random() * 2.5));
      mesh.setMatrixAt(n, m);
      col.setHSL(0.54, 0.35, 0.85 + Math.random() * 0.12);
      mesh.setColorAt(n++, col);
    }
    mesh.count = n;
    this.scene.add(mesh);
  }

  /** autumn: maple and ginkgo leaves drifting down round the angler, and leaves floating near the shore */
  buildLeafFall() {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d');
    g.translate(32, 40); g.fillStyle = '#fff';
    g.beginPath(); g.moveTo(0, 0);
    [-1.25, -0.62, 0, 0.62, 1.25].forEach((a, i) => {
      const L = 28 * (i === 2 ? 1 : i === 1 || i === 3 ? 0.88 : 0.64), b = a - Math.PI / 2;
      g.lineTo(Math.cos(b - 0.32) * L * 0.42, Math.sin(b - 0.32) * L * 0.42);
      g.lineTo(Math.cos(b) * L, Math.sin(b) * L);
      g.lineTo(Math.cos(b + 0.32) * L * 0.42, Math.sin(b + 0.32) * L * 0.42);
    });
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(0,0,0,0.25)'; g.lineWidth = 1.2;
    for (const a of [-1.25, -0.62, 0, 0.62, 1.25]) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a - Math.PI / 2) * 20, Math.sin(a - Math.PI / 2) * 20); g.stroke(); }
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, 14); g.stroke();
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const pal = ['#c8281c', '#e0461e', '#e87a1c', '#f0a422', '#f2c230', '#a8321e', '#d85a2a'].map((h) => new THREE.Color(h));
    // drifting leaves: a box of them wrapped round the camera
    const N = Math.round(220 * Math.max(0.5, this.quality));
    const pos = new Float32Array(N * 3), seed = new Float32Array(N), colr = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos.set([Math.random() * 36, Math.random() * 16, Math.random() * 36], i * 3); seed[i] = Math.random();
      const cc = pal[(Math.random() * pal.length) | 0]; colr.set([cc.r, cc.g, cc.b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
    geo.setAttribute('aCol', new THREE.BufferAttribute(colr, 3));
    this.leafU = { uTime: { value: 0 }, uCam: { value: new THREE.Vector3() }, uMap: { value: tex }, uLight: { value: 1 } };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.leafU, transparent: true, depthWrite: false,
      vertexShader: `uniform float uTime; uniform vec3 uCam; attribute float aSeed; attribute vec3 aCol; varying float vA; varying float vRot; varying vec3 vCol;
        void main(){
          vec3 box = vec3(36.0, 16.0, 36.0);
          float t = uTime + aSeed * 50.0;
          // falling slowly, swinging side to side like a pendulum, carried by a light breeze
          vec3 p = position + vec3(sin(t * (0.9 + aSeed * 0.6)) * 0.9 + uTime * 0.25, -(0.45 + aSeed * 0.35) * uTime, cos(t * 0.7) * 0.6 + uTime * 0.12);
          p = mod(p - (uCam - box * 0.5), box) + uCam - box * 0.5;
          vec4 mv = viewMatrix * vec4(p, 1.0);
          vA = 1.0 - smoothstep(11.0, 17.0, length(p - uCam));
          vRot = t * (1.5 + aSeed * 2.0);
          vCol = aCol * (0.75 + 0.5 * abs(sin(vRot * 0.5))); // turning over: the lit side, then the darker one
          gl_PointSize = min(48.0, (14.0 + aSeed * 10.0) * 7.0 / max(-mv.z, 0.4));
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `uniform sampler2D uMap; uniform float uLight; varying float vA; varying float vRot; varying vec3 vCol;
        void main(){
          vec2 q = gl_PointCoord - 0.5; float cr = cos(vRot), sr = sin(vRot);
          q = mat2(cr, -sr, sr, cr) * q * vec2(1.0, 1.0 / max(0.25, abs(cos(vRot * 0.7)))) + 0.5; // spin and tumble
          if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) discard;
          vec4 tx = texture2D(uMap, q);
          if (tx.a < 0.5) discard;
          gl_FragColor = vec4(vCol * tx.rgb * uLight, vA);
          #include <colorspace_fragment>
        }`,
    });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false; pts.renderOrder = 4;
    this.scene.add(pts);
    // leaves lying on the water near the shore, riding the swell
    const FN = Math.round(140 * Math.max(0.5, this.quality));
    const fm = new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide });
    const fl = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.22, 0.22).rotateX(-Math.PI / 2), fm, FN);
    const items = [];
    for (let tries = 0; items.length < FN && tries < FN * 60; tries++) {
      const a = Math.random() * Math.PI * 2, r = 4 + Math.random() * 40;
      const x = Math.cos(a) * r, z = -6 + Math.sin(a) * r * 0.8;
      const h = terrainHeight(x, z);
      if (h > -0.15 || h < -2.2) continue; // shallow water by the shore
      items.push({ x, z, yaw: Math.random() * 6.28, s: 0.7 + Math.random() * 0.7 });
      fl.setColorAt(items.length - 1, pal[(Math.random() * pal.length) | 0].clone().multiplyScalar(0.8));
    }
    fl.count = items.length;
    fl.frustumCulled = false;
    this.scene.add(fl);
    const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), s4 = new THREE.Vector3(), v4 = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
    this.animated.push((dt, t) => {
      this.leafU.uTime.value = t;
      this.leafU.uLight.value = 0.25 + 0.75 * (1 - this.night);
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        it.x += Math.sin(t * 0.05 + i) * dt * 0.03;
        q4.setFromAxisAngle(up, it.yaw + Math.sin(t * 0.2 + i) * 0.3);
        m4.compose(v4.set(it.x, this.waterHeight(it.x, it.z) + 0.015, it.z), q4, s4.setScalar(it.s));
        fl.setMatrixAt(i, m4);
      }
      fl.instanceMatrix.needsUpdate = true;
    });
  }

  buildSnow() {
    const n = 1400;
    const pos = new Float32Array(n * 3);
    const box = { x: 60, y: 30, z: 70 };
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * box.x;
      pos[i * 3 + 1] = Math.random() * box.y;
      pos[i * 3 + 2] = -Math.random() * box.z + 5;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ color: '#ffffff', size: 0.12, map: softCircleTexture(), transparent: true, depthWrite: false, opacity: 0.9 });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    this.scene.add(pts);
    this.animated.push((dt, t) => {
      for (let i = 0; i < n; i++) {
        pos[i * 3 + 1] -= dt * (0.8 + (i % 7) * 0.12);
        pos[i * 3] += Math.sin(t * 0.7 + i) * dt * 0.3;
        if (pos[i * 3 + 1] < -0.2) pos[i * 3 + 1] = box.y;
      }
      geo.attributes.position.needsUpdate = true;
    });
  }

  // glowing crystal clusters along the shore of the hidden vortex pond
  buildCrystals() {
    const geo = new THREE.OctahedronGeometry(1, 0);
    geo.scale(0.35, 1.4, 0.35);
    geo.translate(0, 1.0, 0);
    const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.15, metalness: 0.1, emissive: '#7a3ae0', emissiveIntensity: 0.9, transparent: true, opacity: 0.88 });
    const count = 170;
    const mesh = new THREE.InstancedMesh(geo, mat, count);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), v = new THREE.Vector3(), col = new THREE.Color();
    const cols = ['#c8a0ff', '#8ae8ff', '#ff9ae0', '#ffe08a'];
    let n = 0, tries = 0;
    while (n < count && tries < 20000) {
      tries++;
      const x = HOME_POS.x + (Math.random() - 0.5) * 200;
      const z = HOME_POS.z - Math.random() * 170 + 10;
      const h = terrainHeight(x, z);
      if (h < -0.6 || h > 7) continue;
      if (this.nearSpot(x, z, 7)) continue;
      if (Math.abs(x) < 6 && z > -14 && z < 12) continue;
      // a cluster: one big spike and a few leaning small ones
      const k = 1 + Math.floor(Math.random() * 4);
      const big = 0.5 + Math.pow(Math.random(), 2) * 2.2;
      for (let j = 0; j < k && n < count; j++) {
        const s0 = j === 0 ? big : big * (0.35 + Math.random() * 0.35);
        const ox = j ? (Math.random() - 0.5) * big * 0.9 : 0, oz = j ? (Math.random() - 0.5) * big * 0.9 : 0;
        q.setFromEuler(new THREE.Euler((Math.random() - 0.5) * (j ? 1.1 : 0.3), Math.random() * 3, (Math.random() - 0.5) * (j ? 1.1 : 0.3)));
        m.compose(v.set(x + ox, terrainHeight(x + ox, z + oz) - 0.15, z + oz), q, sc.setScalar(s0));
        mesh.setMatrixAt(n, m);
        mesh.setColorAt(n++, col.set(cols[Math.floor(Math.random() * cols.length)]));
      }
      if (big > 0.6) this.addCollider(x, z, big * 0.5);
    }
    mesh.count = n;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
    this.animated.push((dt, t) => { mat.emissiveIntensity = 0.75 + Math.sin(t * 1.3) * 0.25 + this.night * 0.6; });
  }

  // golden and violet motes of light drifting up from the water
  buildMotes() {
    const n = 700;
    const pos = new Float32Array(n * 3);
    const colA = new Float32Array(n * 3);
    const box = { x: 70, y: 22, z: 80 };
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * box.x;
      pos[i * 3 + 1] = Math.random() * box.y;
      pos[i * 3 + 2] = -Math.random() * box.z + 4;
      c.set(i % 3 ? '#ffd86a' : '#c890ff');
      colA.set([c.r, c.g, c.b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colA, 3));
    const mat = new THREE.PointsMaterial({ size: 0.22, map: softCircleTexture(), vertexColors: true, transparent: true, depthWrite: false, opacity: 0.9, blending: THREE.AdditiveBlending });
    const pts = new THREE.Points(geo, mat);
    pts.frustumCulled = false;
    this.scene.add(pts);
    this.animated.push((dt, t) => {
      for (let i = 0; i < n; i++) {
        pos[i * 3 + 1] += dt * (0.25 + (i % 5) * 0.08);
        pos[i * 3] += Math.sin(t * 0.5 + i) * dt * 0.25;
        if (pos[i * 3 + 1] > box.y) pos[i * 3 + 1] = 0;
      }
      geo.attributes.position.needsUpdate = true;
      mat.opacity = 0.55 + Math.sin(t * 2) * 0.15 + this.night * 0.3;
    });
  }

  // ----------------------------------------------------------- clouds
  buildClouds() {
    // A cloud deck 320 m up: each pixel casts its view ray onto the deck and reads warped, tiling
    // noise at three scales, so clouds have irregular shapes, gaps, wisps and drift with the wind.
    const ntex = cached('cloudNoise', () => {
      const t = new THREE.CanvasTexture(noiseCanvas(256, 71, 6, 4));
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      return t;
    });
    const cov = { lake: 0.47, valley: 0.44, sea: 0.5, glacier: 0.46 }[this.loc.id] ?? 0.47;
    this.cloudU = {
      uNoise: { value: ntex },
      uTime: { value: 0 },
      uCov: { value: cov },
      uCov0: cov,
      uOff: { value: new THREE.Vector2(Math.random() * 10, Math.random() * 10) },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunCol: { value: new THREE.Color() },
      uHor: { value: new THREE.Color() },
      uTop: { value: new THREE.Color() },
      uNight: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.cloudU,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      fog: false,
      vertexShader: `varying vec3 vW;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform sampler2D uNoise; uniform float uTime; uniform float uCov; uniform vec2 uOff;
        uniform vec3 uSunDir; uniform vec3 uSunCol; uniform vec3 uHor; uniform vec3 uTop; uniform float uNight;
        varying vec3 vW;
        float dens(vec2 p) {
          vec2 w = vec2(texture2D(uNoise, p * 0.31 + vec2(uTime * 0.0007, 0.13)).r,
                        texture2D(uNoise, p * 0.29 + vec2(0.57, uTime * 0.0006)).r) - 0.5;
          float n = texture2D(uNoise, p + w * 0.45).r * 0.62
                  + texture2D(uNoise, p * 2.9 + w * 0.3 + uTime * 0.0018).r * 0.26
                  + texture2D(uNoise, p * 7.7 - uTime * 0.0026).r * 0.12;
          return smoothstep(uCov, uCov + 0.2, n);
        }
        void main(){
          vec3 V = normalize(vW - cameraPosition);
          if (V.y < 0.015) discard;
          float t = (320.0 - cameraPosition.y) / V.y;
          vec2 xz = cameraPosition.xz + V.xz * t;
          float dist = t * length(V.xz);
          vec2 p = xz * 0.00042 + uOff + vec2(uTime * 0.0012, uTime * 0.0004);
          float d = dens(p);
          if (d < 0.01) discard;
          // self-shadowing: more cloud toward the sun means a darker underside
          float d2 = dens(p + normalize(uSunDir.xz + 1e-4) * 0.014);
          float lit = clamp(0.78 - (d2 - d) * 1.8 - d * 0.32, 0.0, 1.0);
          vec3 shade = mix(uTop, uHor, 0.6) * 0.55 + vec3(0.1);
          vec3 sunC = uSunCol / max(max(uSunCol.r, max(uSunCol.g, uSunCol.b)), 0.001);
          vec3 col = mix(shade, sunC * 1.12, lit);
          float sv = max(dot(V, uSunDir), 0.0);
          col += sunC * (pow(sv, 10.0) * 1.4 + pow(sv, 3.0) * 0.25) * (1.0 - d * 0.7); // silver lining
          col = mix(col, vec3(0.05, 0.06, 0.09) + uHor * 0.25, uNight * 0.9);
          float far = smoothstep(700.0, 2600.0, dist);
          col = mix(col, uHor, far * 0.75);
          gl_FragColor = vec4(col, d * (1.0 - far * 0.85) * 0.96);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.cloudDome = new THREE.Mesh(new THREE.SphereGeometry(800, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.5), mat);
    this.cloudDome.renderOrder = -8;
    this.cloudDome.frustumCulled = false;
    this.scene.add(this.cloudDome);
  }

  // ------------------------------------------------------ time of day
  setHour(hour) {
    this.hour = ((hour % 24) + 24) % 24;
    const h = this.hour;
    this.night = Math.min(1, Math.max(0, 1 - smoothstep(4.8, 6.2, h) + smoothstep(19.2, 20.8, h)));
    lerpKey(h, 'top', this.skyTop);
    lerpKey(h, 'hor', this.skyHor);
    lerpKey(h, 'sun', this.sunColor);
    lerpKey(h, 'fog', this.fogColor);
    if (this.loc.skyTint) {
      const tint = new THREE.Color(this.loc.skyTint).multiplyScalar(Math.max(0.15, 1 - this.night * 0.85));
      this.skyHor.lerp(tint, 0.35);
      this.fogColor.lerp(tint, 0.35);
    }
    const si = lerpKey(h, 'si');
    const amb = lerpKey(h, 'amb');

    const a = ((h - 6) / 12) * Math.PI;
    this.sunDir.set(Math.cos(a) * 0.75, Math.sin(a), -0.62).normalize();
    const moonA = ((h - 18) / 12) * Math.PI;
    const moonDir = new THREE.Vector3(Math.cos(moonA) * 0.6, Math.max(Math.sin(moonA), 0.15), -0.75).normalize();
    const night = 1 - smoothstep(4.8, 6.2, h) + smoothstep(19.2, 20.8, h);
    this.night = Math.min(1, Math.max(0, night));

    const lightDir = this.sunDir.y > 0.02 ? this.sunDir : moonDir;
    this.lightDir = lightDir.clone();
    this.sun.position.copy(this.sun.target.position).addScaledVector(lightDir, 160);
    this.physSkyMat.uniforms.sunPosition.value.copy(this.sunDir);
    this.skyGain.value = 0.42 * (1 - this.night * 0.6);
    this.realScene.environmentIntensity = 0.3 + (1 - this.night) * 1.1;
    this.causticU.uSunI.value = Math.max(0, this.sunDir.y) * (1 - this.night);
    WATER_TINT.value.copy(this.waterUniforms ? this.waterUniforms.uShallow.value : this.fogColor);
    this.sun.color.copy(this.sunColor);
    this.sun.intensity = si;
    this.hemi.intensity = amb * (this.Q.refl >= 0.5 ? 0.5 : 0.95);
    this.hemi.color.copy(this.skyTop).lerp(new THREE.Color('#ffffff'), 0.45);
    this.hemi.groundColor.set(this.night > 0.5 ? '#141822' : '#5a4c38');

    this.realScene.fog.color.copy(this.fogColor);
    this.skyUniforms.uTop.value.copy(this.skyTop);
    this.skyUniforms.uHor.value.copy(this.skyHor);
    this.skyUniforms.uSunDir.value.copy(this.sunDir);
    this.skyUniforms.uSunColor.value.copy(this.sunColor);
    this.skyUniforms.uMoonDir.value.copy(moonDir);
    this.skyUniforms.uNight.value = this.night;
    this.starMat.opacity = this.night * 0.9;

    const wu = this.waterUniforms;
    wu.uSunDir.value.copy(lightDir);
    wu.uSunColor.value.copy(this.sunColor).multiplyScalar(this.sunDir.y > 0.02 ? 1 : 0.35);
    wu.uTop.value.copy(this.skyTop);
    wu.uHor.value.copy(this.skyHor);
    lerpKey(h, 'deep', wu.uDeep.value);
    lerpKey(h, 'shal', wu.uShallow.value);
    if (this.loc.waterTint) {
      const day = Math.min(1, Math.max(0.12, si / 2.8));
      wu.uDeep.value.lerp(this.tmpColor.set(this.loc.waterTint.deep).multiplyScalar(day), 0.6);
      wu.uShallow.value.lerp(this.tmpColor.set(this.loc.waterTint.shal).multiplyScalar(day), 0.6);
    }
    wu.uFogColor.value.copy(this.fogColor);
    wu.uDay.value = Math.min(1, si / 2.2);
    WATER_TINT.value.copy(wu.uDeep.value).lerp(wu.uShallow.value, 0.5);

    const cu = this.cloudU;
    cu.uSunDir.value.copy(this.sunDir.y > -0.05 ? this.sunDir : moonDir);
    cu.uSunCol.value.copy(this.sunColor);
    cu.uHor.value.copy(this.skyHor);
    cu.uTop.value.copy(this.skyTop);
    cu.uNight.value = this.night;
    if (this.lantern) {
      this.lantern.intensity = this.night * 3.2;
      this.lanternMat.emissiveIntensity = this.night * 2.5;
    }
    if (this.beaconMat) {
      this.beaconMat.emissiveIntensity = 0.3 + this.night * 3;
      this.beamU.uAmt.value = this.night * 1.5;
    }
    this.applyWeather();
  }

  // ------------------------------------------------------------ weather
  /** sets the weather to ease into (instant: jump there, e.g. on arrival) */
  setWeather(w, instant) {
    for (const k of ['cloud', 'rain', 'snow', 'fog']) this.wxT[k] = w[k] || 0;
    this.wxT.storm = w.storm ? 1 : 0;
    if (instant) { Object.assign(this.wx, this.wxT); this.setHour(this.hour); }
    this.ensurePrecip();
  }
  /** greys the sky, dims the sun, thickens the fog: run after the time-of-day colours are set */
  applyWeather() {
    const { cloud: c, rain: r, snow: sn, fog: fg } = this.wx;
    const grey = (col, k, lift) => {
      if (k <= 0) return;
      const L = col.r * 0.3 + col.g * 0.59 + col.b * 0.11;
      col.lerp(this.tmpColor.setRGB(L * 0.92 + lift, L * 0.94 + lift, L + lift * 1.06), Math.min(1, k));
    };
    const lift = sn * 0.08 * (1 - this.night);
    grey(this.skyTop, c * 0.8, lift); grey(this.skyHor, c * 0.7, lift); grey(this.fogColor, Math.max(c * 0.6, fg * 0.85), lift * 1.4);
    // rain and storm darken the whole sky
    const dark = 1 - r * 0.5 * (1 - this.night * 0.6);
    this.skyTop.multiplyScalar(dark); this.skyHor.multiplyScalar(0.85 + dark * 0.15); this.fogColor.multiplyScalar(0.9 + dark * 0.1);
    this.sun.intensity *= 1 - 0.78 * c;
    this.hemi.intensity *= 1 - 0.2 * c - 0.32 * r;
    this.realScene.environmentIntensity *= 1 - 0.35 * c;
    this.skyGain.value *= 1 - 0.65 * c;
    this.causticU.uSunI.value *= 1 - c;
    this.realScene.fog.color.copy(this.fogColor);
    this.skyUniforms.uTop.value.copy(this.skyTop);
    this.skyUniforms.uHor.value.copy(this.skyHor);
    const wu = this.waterUniforms;
    wu.uSunColor.value.multiplyScalar(1 - 0.85 * c);
    wu.uTop.value.copy(this.skyTop); wu.uHor.value.copy(this.skyHor);
    wu.uFogColor.value.copy(this.fogColor);
    wu.uRain.value = r;
    const cu = this.cloudU;
    cu.uSunCol.value.multiplyScalar(1 - 0.55 * c);
    cu.uHor.value.copy(this.skyHor); cu.uTop.value.copy(this.skyTop);
    // mist and precipitation pull the fog in
    const near = this.loc.fog[0] * (1 - 0.8 * fg) * (1 - 0.3 * Math.max(r, sn));
    const far = this.loc.fog[1] * (1 - 0.72 * fg) * (1 - 0.4 * Math.max(r, sn));
    this.realScene.fog.near = near; this.realScene.fog.far = far;
    wu.uFogNear.value = near; wu.uFogFar.value = far;
    if (this.rainFx) this.rainFx.visible = r > 0.01;
    if (this.snowFx) this.snowFx.visible = sn > 0.01;
  }
  /** rain streaks and snowflakes: a box of particles that wraps around the camera, moved in the shader */
  ensurePrecip() {
    if (this.wxT.rain > 0 && !this.rainFx) {
      const N = this.Q.refl >= 0.5 ? 2600 : 1600;
      const pos = new Float32Array(N * 6), end = new Float32Array(N * 2);
      for (let i = 0; i < N; i++) {
        const x = Math.random() * 36, y = Math.random() * 18, z = Math.random() * 36;
        pos.set([x, y, z, x, y, z], i * 6); end[i * 2 + 1] = 1;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
      this.rainU = { uTime: { value: 0 }, uAmt: { value: 0 }, uCam: { value: new THREE.Vector3() }, uCol: { value: new THREE.Color() } };
      const mat = new THREE.ShaderMaterial({
        uniforms: this.rainU, transparent: true, depthWrite: false, fog: false,
        vertexShader: `uniform float uTime; uniform vec3 uCam; attribute float aEnd; varying float vA;
          void main(){
            vec3 box = vec3(36.0, 18.0, 36.0);
            vec3 v = vec3(-2.5, -15.0, -1.0); // falling, a little wind
            vec3 p = mod(position + v * uTime - (uCam - box * 0.5), box) + uCam - box * 0.5;
            p -= v * 0.06 * aEnd; // the streak's tail
            vA = 1.0 - smoothstep(10.0, 17.0, length(p - uCam));
            gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
          }`,
        fragmentShader: `uniform float uAmt; uniform vec3 uCol; varying float vA;
          void main(){ gl_FragColor = vec4(uCol, 0.55 * uAmt * vA); }`,
      });
      this.rainFx = new THREE.LineSegments(g, mat);
      this.rainFx.frustumCulled = false; this.rainFx.renderOrder = 5; this.rainFx.visible = false;
      this.realScene.add(this.rainFx);
    }
    if (this.wxT.snow > 0 && !this.snowFx) {
      const N = this.Q.refl >= 0.5 ? 2200 : 1400;
      const pos = new Float32Array(N * 3), seed = new Float32Array(N);
      for (let i = 0; i < N; i++) { pos.set([Math.random() * 30, Math.random() * 14, Math.random() * 30], i * 3); seed[i] = Math.random(); }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
      this.snowU = { uTime: { value: 0 }, uAmt: { value: 0 }, uCam: { value: new THREE.Vector3() }, uMap: { value: softCircleTexture() }, uScale: { value: 300 } };
      const mat = new THREE.ShaderMaterial({
        uniforms: this.snowU, transparent: true, depthWrite: false, fog: false,
        vertexShader: `uniform float uTime; uniform vec3 uCam; uniform float uScale; attribute float aSeed; varying float vA;
          void main(){
            vec3 box = vec3(30.0, 14.0, 30.0);
            float fall = 0.8 + aSeed * 0.7;
            vec3 p = position + vec3(sin(uTime * (0.6 + aSeed) + aSeed * 20.0) * 0.6 - uTime * 0.35, -fall * uTime, cos(uTime * 0.5 + aSeed * 9.0) * 0.5);
            p = mod(p - (uCam - box * 0.5), box) + uCam - box * 0.5;
            vec4 mv = viewMatrix * vec4(p, 1.0);
            vA = 1.0 - smoothstep(9.0, 14.0, length(p - uCam));
            gl_PointSize = min(36.0, (0.5 + aSeed * 0.8) * uScale * 0.2 / max(-mv.z, 0.5));
            gl_Position = projectionMatrix * mv;
          }`,
        fragmentShader: `uniform float uAmt; uniform sampler2D uMap; varying float vA;
          void main(){ float a = texture2D(uMap, gl_PointCoord).a; gl_FragColor = vec4(vec3(0.97, 0.98, 1.0), a * 0.95 * uAmt * vA); }`,
      });
      this.snowFx = new THREE.Points(g, mat);
      this.snowFx.frustumCulled = false; this.snowFx.renderOrder = 5; this.snowFx.visible = false;
      this.realScene.add(this.snowFx);
    }
  }
  /** keeps the rain and snow around the camera (called every frame with the camera) */
  updateWeatherFx(camera, viewH) {
    if (this.rainFx && this.rainFx.visible) {
      this.rainU.uCam.value.copy(camera.position);
      this.rainU.uAmt.value = this.wx.rain;
      this.rainU.uCol.value.copy(this.fogColor).lerp(this.tmpColor.set('#d8e2ee'), 0.6).multiplyScalar(0.6 + 0.4 * (1 - this.night) + this.flash);
    }
    if (this.snowFx && this.snowFx.visible) {
      this.snowU.uCam.value.copy(camera.position);
      this.snowU.uAmt.value = this.wx.snow * (0.75 + 0.25 * (1 - this.night));
      this.snowU.uScale.value = viewH || 400;
    }
  }

  update(dt, hourAdvance) {
    this.time += dt;
    this.waterUniforms.uTime.value = this.time;
    this.waterUniforms.uCalm.value = this.calm;
    this.reedUniforms.uTime.value = this.time;
    this.causticU.uTime.value = this.time;
    if (hourAdvance) this.setHour(this.hour + hourAdvance);
    for (const fn of this.animated) fn(dt, this.time);
    this.cloudU.uTime.value = this.time;
    // weather slowly changes: clouds build up and clear over a few minutes
    this.cloudU.uCov.value = this.cloudU.uCov0 + Math.sin(this.time * 0.004 + this.cloudU.uOff.value.x) * 0.07 * (1 - this.wx.cloud) - this.wx.cloud * 0.42;
    // ease the weather toward its target (about 20 s), re-lighting a few times a second while it moves
    let moving = false;
    const now = performance.now(), wdt = Math.min(1, (now - (this._wxNow || now)) / 1000); // wall-clock: low frame rates must not stall it
    this._wxNow = now;
    for (const k of ['cloud', 'rain', 'snow', 'fog', 'storm']) {
      const d = this.wxT[k] - this.wx[k];
      // rain and snow swap within a few seconds (snow left falling in the rain looks wrong); the sky eases slower
      const rate = k === 'rain' || k === 'snow' ? (d < 0 ? 0.35 : 0.2) : 0.05;
      if (Math.abs(d) > 0.002) { this.wx[k] += Math.sign(d) * Math.min(Math.abs(d), wdt * rate); moving = true; }
      else this.wx[k] = this.wxT[k];
    }
    // thunderstorm: lightning now and then
    if (this.wx.storm > 0.5) {
      this.flashT -= dt;
      if (this.flashT <= 0) {
        this.flashT = 5 + Math.random() * 14;
        this.flash = 1; this.flashN = Math.random() < 0.5 ? 2 : 1;
        if (this.onThunder) setTimeout(() => this.onThunder(), 400 + Math.random() * 1600);
      }
    }
    if (this.flash > 0) {
      this.flash = Math.max(0, this.flash - dt * 5);
      if (this.flash === 0 && this.flashN > 1) { this.flashN--; this.flash = 0.8; }
    }
    this._wxT = (this._wxT || 0) - dt;
    const wasMoving = this._wxMoving; this._wxMoving = moving;
    if ((moving && this._wxT <= 0) || (!moving && wasMoving) || this.flash > 0 || this._flashWas) { this._wxT = 0.2; this.setHour(this.hour); }
    if (this.flash > 0) {
      const f = this.flash * this.flash;
      this.hemi.intensity += f * 3.5;
      this.skyUniforms.uTop.value.lerp(this.tmpColor.set('#c8d4ff'), f * 0.7);
      this.skyUniforms.uHor.value.lerp(this.tmpColor.set('#dde4ff'), f * 0.7);
      this.cloudU.uSunCol.value.lerp(this.tmpColor.set('#ffffff'), f);
    }
    this._flashWas = this.flash > 0;
    if (this.rainU) this.rainU.uTime.value = this.time;
    if (this.snowU) this.snowU.uTime.value = this.time;
  }

  waterHeight(x, z) {
    return waveHeight(x, z, this.time, this.calm);
  }
}

export { softCircleTexture, fbm };
