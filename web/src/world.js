// Lake environment: terrain basin, animated water, sky dome with day/night cycle,
// forest, reeds, lily pads, wooden pier, clouds and stars.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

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
function fbm(x, y, oct = 4) {
  let s = 0, a = 0.5, f = 1;
  for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, y * f); f *= 2.03; a *= 0.5; }
  return s;
}

// current basin (mutated when the location changes)
export const LAKE = { cx: 0, cz: -52, rx: 72, rz: 52, depth: 6.8, shoreRise: 16, mtn: 70, mtnStart: 0.45, noise: 0.16, cliff: false };
export function setBasin(b) { Object.assign(LAKE, { cliff: false }, b); }
export const CAMERA_POS = new THREE.Vector3(0, 2.25, -6.6);

export function lakeE(x, z) {
  const dx = (x - LAKE.cx) / LAKE.rx, dz = (z - LAKE.cz) / LAKE.rz;
  return Math.sqrt(dx * dx + dz * dz) + (fbm(x * 0.025 + 3, z * 0.025 + 7, 3) - 0.5) * LAKE.noise;
}

export function terrainHeight(x, z) {
  const e = lakeE(x, z);
  if (e < 1) {
    const d = 1 - e * e;
    return -0.35 - LAKE.depth * Math.pow(d, 0.65) + (fbm(x * 0.08, z * 0.08, 2) - 0.5) * 0.6;
  }
  const r = e - 1;
  let h = -0.35 + Math.min(r * LAKE.shoreRise, 2.6) + fbm(x * 0.02, z * 0.02, 4) * 5 * Math.min(r * 3, 1);
  h += Math.pow(Math.max(r - LAKE.mtnStart, 0), 1.6) * LAKE.mtn * (0.35 + fbm(x * 0.008 + 11, z * 0.008 + 5, 5));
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
const WAVES = [
  { d: [0.96, 0.28], a: 0.055, k: 0.42, w: 1.05 },
  { d: [-0.37, 0.93], a: 0.04, k: 0.73, w: 1.45 },
  { d: [0.71, -0.71], a: 0.022, k: 1.37, w: 2.1 },
  { d: [0.2, 0.98], a: 0.012, k: 2.6, w: 3.1 },
];
export function waveHeight(x, z, t, calm = 1) {
  let h = 0;
  for (const w of WAVES) h += w.a * Math.sin(w.k * (w.d[0] * x + w.d[1] * z) + w.w * t);
  return h * calm;
}
const waveGLSL = (() => {
  let h = 'float waveH(vec2 p, float t){ float h = 0.0;\n';
  let g = 'vec2 waveG(vec2 p, float t){ vec2 g = vec2(0.0);\n';
  for (const w of WAVES) {
    const d = `vec2(${w.d[0].toFixed(3)}, ${w.d[1].toFixed(3)})`;
    h += `  h += ${w.a.toFixed(4)} * sin(${w.k.toFixed(3)} * dot(${d}, p) + ${w.w.toFixed(3)} * t);\n`;
    g += `  g += ${(w.a * w.k).toFixed(5)} * ${d} * cos(${w.k.toFixed(3)} * dot(${d}, p) + ${w.w.toFixed(3)} * t);\n`;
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
function cloudTexture(seed) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  let s = seed;
  const r = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
  for (let i = 0; i < 26; i++) {
    const x = 40 + r() * 176, y = 50 + r() * 40 - Math.abs(x - 128) * 0.15;
    const rad = 18 + r() * 30;
    const gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, 'rgba(255,255,255,0.55)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.beginPath(); g.arc(x, y, rad, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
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
  constructor(scene, loc, quality = 1) {
    this.loc = loc;
    setBasin(loc.basin);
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

    this.buildSky();
    this.buildTerrain();
    this.buildWater();
    this.buildTrees();
    if (loc.reeds) this.buildReeds();
    else this.reedUniforms = { uTime: { value: 0 } };
    if (loc.lilies) this.buildLilies();
    this.buildPier();
    this.buildClouds();
    const ex = loc.extras;
    if (ex.includes('rocks')) this.buildRocks();
    if (ex.includes('waterfall')) this.buildWaterfall();
    if (ex.includes('tetrapods')) this.buildTetrapods();
    if (ex.includes('lighthouse')) this.buildLighthouse();
    if (ex.includes('birds')) this.buildBirds();
    if (ex.includes('ice')) this.buildIce();
    if (ex.includes('snow')) this.buildSnow();
    this.setHour(this.hour);
  }

  dispose() {
    this.realScene.remove(this.root);
    this.root.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material) {
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) { if (m.map) m.map.dispose(); m.dispose(); }
      }
    });
  }

  // ------------------------------------------------------------- sky
  buildSky() {
    const geo = new THREE.SphereGeometry(450, 32, 16);
    this.skyUniforms = {
      uTop: { value: new THREE.Color() },
      uHor: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunColor: { value: new THREE.Color() },
      uMoonDir: { value: new THREE.Vector3(0, 1, 0) },
      uNight: { value: 0 },
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: `varying vec3 vDir;
        void main(){ vDir = normalize(position); vec4 p = modelViewMatrix * vec4(position,1.0); gl_Position = projectionMatrix * p; gl_Position.z = gl_Position.w * 0.9999; }`,
      fragmentShader: `uniform vec3 uTop; uniform vec3 uHor; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uMoonDir; uniform float uNight;
        varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir);
          float y = d.y;
          vec3 col = mix(uHor, uTop, pow(clamp(y, 0.0, 1.0), 0.45));
          col = mix(col, uHor * 0.55, smoothstep(0.0, -0.25, y));
          float sd = max(dot(d, uSunDir), 0.0);
          col += uSunColor * (pow(sd, 8.0) * 0.35 + pow(sd, 64.0) * 0.6) * (1.0 - uNight * 0.7);
          col += uSunColor * smoothstep(0.9993, 0.9997, sd) * 6.0 * (1.0 - uNight);
          float md = max(dot(d, uMoonDir), 0.0);
          col += vec3(0.85, 0.88, 1.0) * smoothstep(0.99935, 0.9996, md) * 1.6 * uNight;
          col += vec3(0.4, 0.45, 0.6) * pow(md, 200.0) * 0.4 * uNight;
          gl_FragColor = vec4(col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.sky = new THREE.Mesh(geo, mat);
    this.sky.renderOrder = -10;
    this.scene.add(this.sky);

    // stars
    const n = 1200;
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
    this.starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false });
    this.stars = new THREE.Points(sg, this.starMat);
    this.scene.add(this.stars);
  }

  // --------------------------------------------------------- terrain
  buildTerrain() {
    const seg = this.quality > 0.7 ? 230 : 160;
    const geo = new THREE.PlaneGeometry(760, 760, seg, seg);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0, -60);
    const p = geo.attributes.position;
    const colors = new Float32Array(p.count * 3);
    const c = new THREE.Color();
    const P = this.loc.palette;
    const mud = new THREE.Color(P.mud), sand = new THREE.Color(P.sand), grass = new THREE.Color(P.grass),
      grass2 = new THREE.Color(P.grass2), rock = new THREE.Color(P.rock), snow = new THREE.Color(P.snow), deepMud = new THREE.Color(P.deep);
    const sl = P.snowLine;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      const h = terrainHeight(x, z);
      p.setY(i, h);
      const n = fbm(x * 0.05, z * 0.05, 3);
      if (h < -2.5) c.copy(deepMud);
      else if (h < -0.15) c.copy(deepMud).lerp(mud, (h + 2.5) / 2.35);
      else if (h < 0.55) c.copy(sand).lerp(mud, 0.25 * n);
      else if (h < Math.min(16, sl)) c.copy(grass).lerp(grass2, n * 0.9);
      else if (h < sl) c.copy(grass).lerp(rock, Math.min(1, (h - 16) / 12));
      else c.copy(sl < 16 ? grass : rock).lerp(snow, Math.min(1, (h - sl) / 10));
      const shade = 0.85 + n * 0.3;
      colors[i * 3] = c.r * shade; colors[i * 3 + 1] = c.g * shade; colors[i * 3 + 2] = c.b * shade;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.terrain = new THREE.Mesh(geo, mat);
    this.scene.add(this.terrain);
  }

  // ------------------------------------------------------------ water
  buildWater() {
    const ws = this.loc.waterSize || 520;
    const geo = new THREE.PlaneGeometry(ws, ws, 140, 140);
    geo.rotateX(-Math.PI / 2);
    geo.translate(0, 0, -ws / 2 + 200);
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
    };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.waterUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: `uniform float uTime; uniform float uCalm; varying vec3 vWorld;
        ${waveGLSL}
        void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); wp.y += waveH(wp.xz, uTime); vWorld = wp.xyz; gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: `uniform float uTime; uniform float uCalm; uniform vec3 uSunDir; uniform vec3 uSunColor; uniform vec3 uTop; uniform vec3 uHor;
        uniform vec3 uDeep; uniform vec3 uShallow; uniform vec3 uFogColor; uniform float uFogNear; uniform float uFogFar; uniform float uSpec;
        varying vec3 vWorld;
        ${waveGLSL}
        void main(){
          vec2 p = vWorld.xz;
          vec2 g = waveG(p, uTime);
          // fine ripples for sparkle
          g += 0.018 * vec2(cos(p.x * 3.1 + uTime * 2.3 + sin(p.y * 1.7)), cos(p.y * 3.7 - uTime * 1.9 + sin(p.x * 2.1)));
          g += 0.010 * vec2(sin(p.x * 7.3 - p.y * 4.1 + uTime * 3.7), sin(p.y * 6.7 + p.x * 3.3 - uTime * 3.1));
          vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
          vec3 V = normalize(cameraPosition - vWorld);
          float ndv = max(dot(N, V), 0.0);
          float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
          vec3 R = reflect(-V, N);
          vec3 sky = mix(uHor, uTop, pow(clamp(R.y, 0.0, 1.0), 0.5));
          float dist = length(cameraPosition.xz - vWorld.xz);
          vec3 water = mix(uShallow, uDeep, clamp(dist / 45.0, 0.0, 1.0));
          vec3 col = mix(water, sky, clamp(fres, 0.0, 1.0));
          float sd = max(dot(R, uSunDir), 0.0);
          col += uSunColor * (pow(sd, 260.0) * 4.0 + pow(sd, 40.0) * 0.25) * uSpec;
          float a = clamp(0.5 + fres * 0.6 + dist * 0.009, 0.0, 0.97);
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
    const pineCrown = mergeGeometries([
      new THREE.ConeGeometry(2.2, 4.2, 7).translate(0, 3.6, 0),
      new THREE.ConeGeometry(1.8, 3.6, 7).translate(0, 5.6, 0),
      new THREE.ConeGeometry(1.2, 3.0, 7).translate(0, 7.4, 0),
    ]);
    const leafCrown = mergeGeometries([
      new THREE.IcosahedronGeometry(2.3, 1).translate(0, 4.4, 0),
      new THREE.IcosahedronGeometry(1.7, 1).translate(1.0, 5.4, 0.4),
      new THREE.IcosahedronGeometry(1.6, 1).translate(-0.9, 5.2, -0.5),
    ]);
    const trunk = new THREE.CylinderGeometry(0.18, 0.3, 3.2, 6).translate(0, 1.6, 0);
    const T = this.loc.trees;
    const count = Math.round(T.count * this.quality);
    const trunkMesh = new THREE.InstancedMesh(trunk, new THREE.MeshLambertMaterial({ color: '#5a4030' }), count);
    const pineMesh = new THREE.InstancedMesh(pineCrown, new THREE.MeshLambertMaterial({ color: '#ffffff' }), count);
    const leafMesh = new THREE.InstancedMesh(leafCrown, new THREE.MeshLambertMaterial({ color: '#ffffff', flatShading: true }), count);
    let nt = 0, np = 0, nl = 0;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3();
    const col = new THREE.Color();
    let tries = 0;
    while (nt < count && tries < count * 20) {
      tries++;
      const ang = Math.random() * Math.PI * 2;
      const rad = 14 + Math.pow(Math.random(), 0.8) * 280;
      const x = CAMERA_POS.x + Math.cos(ang) * rad * 1.2;
      const z = CAMERA_POS.z - 50 + Math.sin(ang) * rad;
      const h = terrainHeight(x, z);
      if (h < 0.9 || h > 34) continue;
      if (Math.abs(x) < 7 && z > -8 && z < 30) continue; // keep pier and path clear
      if (Math.hypot(x - CAMERA_POS.x, z - CAMERA_POS.z) < 14) continue;
      const sc = 0.7 + Math.random() * 0.9;
      q.setFromAxisAngle(v.set(0, 1, 0), Math.random() * 6.28);
      s.set(sc, sc * (0.85 + Math.random() * 0.4), sc);
      m.compose(v.set(x, h - 0.2, z), q, s);
      trunkMesh.setMatrixAt(nt++, m);
      if (Math.random() < T.pine) {
        pineMesh.setMatrixAt(np, m);
        col.setHSL(0.3 + Math.random() * 0.06, 0.45, 0.18 + Math.random() * 0.1);
        if (T.snowy) col.setHSL(0.55, 0.12, 0.62 + Math.random() * 0.2);
        pineMesh.setColorAt(np++, col);
      } else {
        leafMesh.setMatrixAt(nl, m);
        col.setHSL(0.2 + Math.random() * 0.12, 0.5, 0.25 + Math.random() * 0.12);
        if (Math.random() < T.autumn) col.setHSL(0.07 + Math.random() * 0.04, 0.6, 0.38);
        leafMesh.setColorAt(nl++, col);
      }
    }
    trunkMesh.count = nt; pineMesh.count = np; leafMesh.count = nl;
    for (const mm of [trunkMesh, pineMesh, leafMesh]) { mm.frustumCulled = false; this.scene.add(mm); }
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
      const height = 1.2 + Math.random() * 1.3;
      q.setFromAxisAngle(v.set(0, 1, 0), Math.random() * 6.28);
      s.set(1, height, 1);
      m.compose(v.set(x, h, z), q, s);
      mesh.setMatrixAt(n, m);
      col.setHSL(0.17 + Math.random() * 0.08, 0.45, 0.28 + Math.random() * 0.15);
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
    const wood = woodTexture();
    const group = new THREE.Group();
    const deckY = 0.62;
    const plankGeos = [];
    for (let z = 6; z > -8.2; z -= 0.32) {
      const g = new THREE.BoxGeometry(2.6 + (Math.random() - 0.5) * 0.06, 0.07, 0.28);
      g.translate((Math.random() - 0.5) * 0.04, deckY + (Math.random() - 0.5) * 0.015, z);
      g.rotateY((Math.random() - 0.5) * 0.008);
      plankGeos.push(g);
    }
    const planks = mergeGeometries(plankGeos);
    const kind = this.loc.pier;
    if (kind === 'concrete') { this.buildBreakwater(); return; }
    const plankMat = new THREE.MeshStandardMaterial({ map: wood, color: kind === 'snowwood' ? '#e4e8ec' : '#b89270', roughness: 0.9 });
    group.add(new THREE.Mesh(planks, plankMat));
    const postGeos = [];
    for (let z = 6; z >= -8.2; z -= 3.5) {
      for (const x of [-1.25, 1.25]) {
        const g = new THREE.CylinderGeometry(0.11, 0.12, 4.2, 8);
        g.translate(x, deckY - 2.15, z);
        postGeos.push(g);
      }
    }
    const beams = [];
    for (const x of [-1.15, 1.15]) {
      const g = new THREE.BoxGeometry(0.12, 0.16, 14.4);
      g.translate(x, deckY - 0.1, -1.1);
      beams.push(g);
    }
    const darkWood = new THREE.MeshStandardMaterial({ map: wood, color: '#6e563e', roughness: 0.95 });
    group.add(new THREE.Mesh(mergeGeometries(postGeos), darkWood));
    group.add(new THREE.Mesh(mergeGeometries(beams), darkWood));

    // tackle box & bucket
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.26, 0.3), new THREE.MeshStandardMaterial({ color: '#2f6e3a', roughness: 0.5 }));
    box.position.set(-0.8, deckY + 0.16, -6.2);
    box.rotation.y = 0.3;
    group.add(box);
    const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.32, 16, 1, true), new THREE.MeshStandardMaterial({ color: '#c0c4c8', roughness: 0.35, metalness: 0.6, side: THREE.DoubleSide }));
    bucket.position.set(0.85, deckY + 0.19, -5.6);
    group.add(bucket);

    // lantern post
    const lpost = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.6, 6), darkWood);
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
    const geo = new THREE.DodecahedronGeometry(1, 0);
    const count = 260;
    const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, flatShading: true }), count);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), v = new THREE.Vector3(), col = new THREE.Color();
    let n = 0, tries = 0;
    const base = new THREE.Color(this.loc.palette.rock);
    while (n < count && tries < 20000) {
      tries++;
      const x = CAMERA_POS.x + (Math.random() - 0.5) * 260;
      const z = CAMERA_POS.z - Math.random() * 230 + 20;
      const h = terrainHeight(x, z);
      if (h < -1.6 || h > 9) continue;
      if (Math.abs(x) < 6 && z > -14 && z < 12) continue;
      const sc = 0.5 + Math.pow(Math.random(), 2) * 3.2;
      q.setFromEuler(new THREE.Euler(Math.random() * 3, Math.random() * 3, Math.random() * 3));
      m.compose(v.set(x, h + sc * 0.2, z), q, s.set(sc, sc * (0.6 + Math.random() * 0.5), sc));
      mesh.setMatrixAt(n, m);
      col.copy(base).multiplyScalar(0.75 + Math.random() * 0.5);
      if (this.loc.trees.snowy && Math.random() < 0.5) col.set('#e8eef4');
      mesh.setColorAt(n++, col);
    }
    mesh.count = n;
    mesh.frustumCulled = false;
    this.scene.add(mesh);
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
    const concrete = new THREE.MeshStandardMaterial({ color: '#a8a8a2', roughness: 0.95 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(3.4, 5, 24), concrete);
    body.position.set(0, deckY - 2.5, 2);
    this.scene.add(body);
    const curb = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.5, 24), new THREE.MeshStandardMaterial({ color: '#c4c4be', roughness: 0.9 }));
    curb.position.set(-1.55, deckY + 0.25, 2);
    this.scene.add(curb);
    // bollards
    const bollardMat = new THREE.MeshStandardMaterial({ color: '#2a2a2a', roughness: 0.6, metalness: 0.3 });
    for (const z of [-8.6, -3]) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.4, 12), bollardMat);
      b.position.set(1.3, deckY + 0.2, z);
      this.scene.add(b);
    }
    // cooler box
    const box = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.36, 0.34), new THREE.MeshStandardMaterial({ color: '#2a6ab0', roughness: 0.4 }));
    box.position.set(-0.8, deckY + 0.18, -6);
    box.rotation.y = 0.3;
    this.scene.add(box);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.57, 0.06, 0.36), new THREE.MeshStandardMaterial({ color: '#f0f0f0', roughness: 0.4 }));
    lid.position.set(-0.8, deckY + 0.39, -6);
    lid.rotation.y = 0.3;
    this.scene.add(lid);
  }

  buildTetrapods() {
    const dirs = [[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]];
    const parts = dirs.map((d) => {
      const v = new THREE.Vector3(...d).normalize();
      const c = new THREE.CylinderGeometry(0.22, 0.42, 1.3, 8);
      c.translate(0, 0.65, 0);
      c.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v));
      return c;
    });
    const geo = mergeGeometries(parts);
    const count = 90;
    const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95 }), count);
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
        col.setHSL(0.1, 0.05, 0.55 + Math.random() * 0.15);
        mesh.setColorAt(n++, col);
      }
    }
    mesh.count = n;
    this.scene.add(mesh);
  }

  buildLighthouse() {
    const g = new THREE.Group();
    const white = new THREE.MeshStandardMaterial({ color: '#f2f2ee', roughness: 0.6 });
    const red = new THREE.MeshStandardMaterial({ color: '#c8281e', roughness: 0.6 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(4, 5, 4, 10), new THREE.MeshStandardMaterial({ color: '#7a7670', roughness: 1, flatShading: true }));
    base.position.y = 0;
    g.add(base);
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(1.35 - (i + 1) * 0.1, 1.35 - i * 0.1, 3, 16), i % 2 ? red : white);
      seg.position.y = 3.5 + i * 3;
      g.add(seg);
    }
    this.beaconMat = new THREE.MeshStandardMaterial({ color: '#fff2b0', emissive: '#ffd36a', emissiveIntensity: 1 });
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 1.2, 12), this.beaconMat);
    lamp.position.y = 15.6;
    g.add(lamp);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.1, 1.2, 12), red);
    roof.position.y = 16.8;
    g.add(roof);
    this.beamMat = new THREE.MeshBasicMaterial({ color: '#fff4c0', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    const beamGeo = new THREE.ConeGeometry(6, 70, 16, 1, true);
    beamGeo.translate(0, -35, 0);
    beamGeo.rotateZ(Math.PI / 2);
    const beam = new THREE.Mesh(beamGeo, this.beamMat);
    beam.position.y = 15.6;
    g.add(beam);
    g.position.set(-42, 0, -70);
    this.scene.add(g);
    this.animated.push((dt) => { beam.rotation.y += dt * 0.8; });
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
      q.setFromAxisAngle(v.set(0, 1, 0), Math.random() * 6.28);
      m.compose(v.set(x, 0.04, z), q, s.set(1 + Math.random() * 3.5, 1, 0.8 + Math.random() * 2.5));
      mesh.setMatrixAt(n, m);
      col.setHSL(0.54, 0.35, 0.85 + Math.random() * 0.12);
      mesh.setColorAt(n++, col);
    }
    mesh.count = n;
    this.scene.add(mesh);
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

  // ----------------------------------------------------------- clouds
  buildClouds() {
    this.clouds = [];
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.SpriteMaterial({ map: cloudTexture(i * 977 + 13), transparent: true, depthWrite: false, fog: false, opacity: 0.9 });
      const s = new THREE.Sprite(mat);
      const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.6;
      const r = 220 + Math.random() * 160;
      s.position.set(Math.cos(ang) * r, 55 + Math.random() * 70, Math.sin(ang) * r - 40);
      const w = 120 + Math.random() * 110;
      s.scale.set(w, w * 0.45, 1);
      s.userData.speed = 0.4 + Math.random() * 0.6;
      this.clouds.push(s);
      this.scene.add(s);
    }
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
    this.sun.position.copy(lightDir).multiplyScalar(100);
    this.sun.color.copy(this.sunColor);
    this.sun.intensity = si;
    this.hemi.intensity = amb;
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

    const cloudCol = new THREE.Color().copy(this.skyHor).lerp(new THREE.Color('#ffffff'), 0.55 - this.night * 0.45);
    for (const c of this.clouds) {
      c.material.color.copy(cloudCol);
      c.material.opacity = 0.85 - this.night * 0.45;
    }
    if (this.lantern) {
      this.lantern.intensity = this.night * 3.2;
      this.lanternMat.emissiveIntensity = this.night * 2.5;
    }
    if (this.beaconMat) {
      this.beaconMat.emissiveIntensity = 0.3 + this.night * 3;
      this.beamMat.opacity = this.night * 0.22;
    }
  }

  update(dt, hourAdvance) {
    this.time += dt;
    this.waterUniforms.uTime.value = this.time;
    this.waterUniforms.uCalm.value = this.calm;
    this.reedUniforms.uTime.value = this.time;
    if (hourAdvance) this.setHour(this.hour + hourAdvance);
    for (const fn of this.animated) fn(dt, this.time);
    for (const c of this.clouds) {
      c.position.x += c.userData.speed * dt;
      if (c.position.x > 420) c.position.x = -420;
    }
  }

  waterHeight(x, z) {
    return waveHeight(x, z, this.time, this.calm);
  }
}

export { softCircleTexture, fbm };
