// A planted glass aquarium in a dim room, where kept fish swim around.
// Rendered with the main renderer while the panel is open.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { createFish, disposeFish } from './fishmodel.js';
import { noiseCanvas, normalMapFrom } from './textures.js';
import { AQUA, aquaPatch } from './aquashader.js';
import { buildPlants, updateFloaters } from './plants.js';
import { STYLES, swimStyleOf } from './swimstyle.js';
import { buildDecor } from './decor.js';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';

const TW = 4.2, TH = 2.3, TD = 2.0; // tank inner size
const BOT = -TH / 2; // tank floor (glass bottom)
const SURF = TH / 2 - 0.14; // water line
const FLOOR = BOT - 1.3; // room floor

/** Height of the substrate: low in front, banked up toward the back. */
export function sandY(x, z) {
  return BOT + 0.17 + (0.5 - z / TD) * 0.24 + Math.sin(x * 2.1) * 0.03 + Math.cos(z * 3 + x * 1.3) * 0.02
    + Math.exp(-((x + 1.5) ** 2 + (z + 0.5) ** 2) * 4) * 0.12 + Math.exp(-((x - 1.3) ** 2 + (z + 0.5) ** 2) * 3) * 0.14;
}

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}
function tex(c, repeat = [1, 1], srgb = true) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 8;
  return t;
}
function rnd(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- textures
function sandTextures() {
  const S = 512, r = rnd(21);
  const c = canvas(S, S), g = c.getContext('2d');
  const h = canvas(S, S), hg = h.getContext('2d');
  g.fillStyle = '#b9a27c'; g.fillRect(0, 0, S, S);
  hg.fillStyle = '#606060'; hg.fillRect(0, 0, S, S);
  const cols = ['#d8c6a2', '#c9b089', '#a88d66', '#e9e0cc', '#7d6a52', '#5a5048', '#cfa77a', '#f2efe6', '#8c7a66'];
  for (let i = 0; i < 26000; i++) {
    const x = r() * S, y = r() * S, s = 0.7 + r() * r() * 3.2;
    g.fillStyle = cols[Math.floor(r() * cols.length)];
    g.beginPath(); g.ellipse(x, y, s, s * (0.6 + r() * 0.4), r() * 3, 0, Math.PI * 2); g.fill();
    const v = 110 + Math.round(s * 30);
    hg.fillStyle = `rgb(${v},${v},${v})`;
    hg.beginPath(); hg.ellipse(x, y, s, s * 0.8, 0, 0, Math.PI * 2); hg.fill();
  }
  // a few bigger pebbles
  for (let i = 0; i < 90; i++) {
    const x = r() * S, y = r() * S, s = 3 + r() * 5;
    const l = 30 + r() * 45;
    g.fillStyle = `hsl(${25 + r() * 20}, ${10 + r() * 20}%, ${l}%)`;
    g.beginPath(); g.ellipse(x, y, s, s * 0.7, r() * 3, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(255,255,255,0.25)';
    g.beginPath(); g.ellipse(x - s * 0.3, y - s * 0.3, s * 0.35, s * 0.2, 0, 0, Math.PI * 2); g.fill();
    hg.fillStyle = '#e0e0e0';
    hg.beginPath(); hg.ellipse(x, y, s, s * 0.7, 0, 0, Math.PI * 2); hg.fill();
  }
  return { map: tex(c, [3, 1.5]), normal: (() => { const n = normalMapFrom(h, 2.5); n.repeat.set(3, 1.5); return n; })() };
}

function woodTexture(dark, planks, seed) {
  const W = 1024, H = 1024, r = rnd(seed);
  const c = canvas(W, H), g = c.getContext('2d');
  const rows = planks ? 8 : 1;
  for (let p = 0; p < rows; p++) {
    const y0 = (p * H) / rows, ph = H / rows;
    const base = dark ? 16 + r() * 8 : 24 + r() * 10;
    g.fillStyle = `hsl(${22 + r() * 8}, ${35 + r() * 15}%, ${base}%)`;
    g.fillRect(0, y0, W, ph);
    // grain lines with slow waves
    for (let i = 0; i < 160; i++) {
      const yy = y0 + r() * ph, amp = 2 + r() * 6, f = 0.004 + r() * 0.01, ph0 = r() * 6;
      g.strokeStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,220,170'},${0.04 + r() * 0.1})`;
      g.lineWidth = 0.6 + r() * 1.8;
      g.beginPath();
      for (let x = 0; x <= W; x += 16) {
        const y = yy + Math.sin(x * f + ph0) * amp;
        if (x === 0) g.moveTo(x, y); else g.lineTo(x, y);
      }
      g.stroke();
    }
    // knots
    for (let k = 0; k < (planks ? 1 : 3); k++) {
      const kx = r() * W, ky = y0 + ph * (0.2 + r() * 0.6);
      for (let i = 8; i > 0; i--) {
        g.strokeStyle = `rgba(30,15,5,${0.08 + i * 0.01})`;
        g.lineWidth = 1.5;
        g.beginPath(); g.ellipse(kx, ky, i * 5, i * 1.8, 0, 0, Math.PI * 2); g.stroke();
      }
    }
    if (planks) {
      g.fillStyle = 'rgba(0,0,0,0.65)';
      g.fillRect(0, y0, W, 2);
      const cut = r() * W;
      g.fillRect(cut, y0, 2, ph);
    }
  }
  return c;
}

function rockTextures() {
  const S = 512, r = rnd(31);
  const n = noiseCanvas(S, 33, 6, 6);
  const g = n.getContext('2d');
  // pits, grains, lichen specks and fine cracks
  for (let i = 0; i < 9000; i++) {
    const v = Math.round(r() < 0.5 ? 40 + r() * 60 : 170 + r() * 80);
    g.fillStyle = `rgba(${v},${v},${v},${0.2 + r() * 0.4})`;
    g.fillRect(r() * S, r() * S, 1 + r() * 2, 1 + r() * 2);
  }
  g.lineCap = 'round';
  for (let i = 0; i < 40; i++) {
    let x = r() * S, y = r() * S;
    g.strokeStyle = `rgba(20,20,20,${0.25 + r() * 0.35})`;
    g.lineWidth = 0.6 + r() * 1.4;
    g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 8; k++) { x += (r() - 0.5) * 30; y += (r() - 0.5) * 30; g.lineTo(x, y); }
    g.stroke();
  }
  const height = canvas(S, S);
  height.getContext('2d').drawImage(n, 0, 0);
  const img = g.getImageData(0, 0, S, S);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 140 + img.data[i] * 0.45;
    img.data[i] = v; img.data[i + 1] = v * 0.98; img.data[i + 2] = v * 0.94;
  }
  g.putImageData(img, 0, 0);
  const normal = normalMapFrom(height, 4);
  normal.repeat.set(2, 2);
  return { map: tex(n, [2, 2]), normal };
}

function plasterTexture() {
  const c = noiseCanvas(256, 41, 6, 4);
  const g = c.getContext('2d');
  const img = g.getImageData(0, 0, 256, 256);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = img.data[i] / 255;
    img.data[i] = 52 + v * 22; img.data[i + 1] = 46 + v * 20; img.data[i + 2] = 42 + v * 18;
  }
  g.putImageData(img, 0, 0);
  return tex(c, [6, 3]);
}

function backdropTexture() {
  const W = 512, H = 256, r = rnd(5);
  const c = canvas(W, H), g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, H);
  gr.addColorStop(0, '#2b6f86'); gr.addColorStop(0.45, '#123f55'); gr.addColorStop(1, '#061520');
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  // soft, out-of-focus plant shapes behind frosted film
  g.filter = 'blur(6px)';
  for (let i = 0; i < 60; i++) {
    const x = r() * W, h = H * (0.25 + r() * 0.5);
    g.strokeStyle = `rgba(20,60,40,${0.15 + r() * 0.2})`;
    g.lineWidth = 3 + r() * 6;
    g.beginPath(); g.moveTo(x, H); g.quadraticCurveTo(x + (r() - 0.5) * 60, H - h * 0.6, x + (r() - 0.5) * 40, H - h); g.stroke();
  }
  g.filter = 'none';
  const n = noiseCanvas(128, 8, 4, 8);
  g.globalAlpha = 0.12; g.globalCompositeOperation = 'overlay';
  g.drawImage(n, 0, 0, W, H);
  return tex(c);
}

function barkTexture() {
  const W = 512, H = 256, r = rnd(13);
  const c = canvas(W, H), g = c.getContext('2d');
  g.fillStyle = '#4a3324'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 400; i++) {
    const y = r() * H, len = 40 + r() * 260, x = r() * W;
    g.strokeStyle = r() < 0.6 ? `rgba(20,10,4,${0.25 + r() * 0.4})` : `rgba(140,110,80,${0.12 + r() * 0.2})`;
    g.lineWidth = 0.8 + r() * 2.5;
    g.beginPath(); g.moveTo(x, y);
    g.bezierCurveTo(x + len * 0.3, y + (r() - 0.5) * 8, x + len * 0.6, y + (r() - 0.5) * 8, x + len, y + (r() - 0.5) * 6);
    g.stroke();
  }
  return tex(c, [3, 1]);
}


/** 'deep ocean' backdrop film: blue gradient with light shafts and distant reef silhouettes */
function oceanBackdrop() {
  const c = canvas(1024, 512);
  const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#2b8fc4'); gr.addColorStop(0.45, '#0f4f86'); gr.addColorStop(1, '#04172e');
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 9; i++) {
    const x = 80 + i * 110 + Math.random() * 40;
    const lg = g.createLinearGradient(x, 0, x + 120, 512);
    lg.addColorStop(0, 'rgba(160,220,255,0.18)'); lg.addColorStop(1, 'rgba(160,220,255,0)');
    g.fillStyle = lg;
    g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 30 + Math.random() * 30, 0); g.lineTo(x + 200, 512); g.lineTo(x + 90, 512); g.fill();
  }
  g.globalCompositeOperation = 'source-over';
  // distant reef and rocks
  for (let layer = 0; layer < 2; layer++) {
    g.fillStyle = layer ? 'rgba(3,18,34,0.95)' : 'rgba(10,40,70,0.7)';
    g.beginPath(); g.moveTo(0, 512);
    for (let x = 0; x <= 1024; x += 16) g.lineTo(x, 400 - layer * 30 + Math.sin(x * 0.013 + layer * 3) * 30 + Math.sin(x * 0.051) * 12 + Math.random() * 8 - layer * -60);
    g.lineTo(1024, 512); g.fill();
  }
  // a school of distant fish
  g.fillStyle = 'rgba(180,220,255,0.35)';
  for (let i = 0; i < 40; i++) {
    const x = 600 + Math.random() * 260, y = 150 + Math.random() * 90;
    g.beginPath(); g.ellipse(x, y, 7, 2.5, 0.1, 0, Math.PI * 2); g.fill();
  }
  return tex(c);
}

function bubbleTexture() {
  const S = 64;
  const c = canvas(S, S), g = c.getContext('2d');
  const gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  gr.addColorStop(0, 'rgba(255,255,255,0.05)');
  gr.addColorStop(0.7, 'rgba(220,245,255,0.18)');
  gr.addColorStop(0.88, 'rgba(255,255,255,0.85)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  g.fillStyle = 'rgba(255,255,255,0.95)';
  g.beginPath(); g.ellipse(S * 0.36, S * 0.33, S * 0.1, S * 0.06, -0.6, 0, Math.PI * 2); g.fill();
  const t = new THREE.CanvasTexture(c);
  return t;
}

function speckTexture() {
  const S = 32;
  const c = canvas(S, S), g = c.getContext('2d');
  const gr = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, S, S);
  return new THREE.CanvasTexture(c);
}

// ---------------------------------------------------------------- geometry helpers


function lumpyRock(r, seed, base) {
  const R = rnd(seed);
  const g = new THREE.IcosahedronGeometry(r, 5);
  const p = g.attributes.position;
  const ph = [R() * 9, R() * 9, R() * 9, R() * 9];
  const col = new Float32Array(p.count * 3);
  const c = new THREE.Color(), moss = new THREE.Color('#3f5a2a'), dark = new THREE.Color('#2a2622');
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    let n = Math.sin(v.x * 3.1 + ph[0]) * Math.sin(v.y * 2.7 + ph[1]) * Math.sin(v.z * 3.3 + ph[2]) * 0.22
      + Math.sin(v.x * 9 + v.z * 7 + ph[3]) * 0.04 + Math.sin(v.y * 13 + v.x * 11) * 0.025;
    // layered strata
    n += Math.round(v.y * 5 + Math.sin(v.x * 4) * 0.4) * 0.012;
    const rr = r * (1 + n);
    const x = v.x * rr * 1.15, y = Math.max(v.y * rr * 0.8, -r * 0.25), z = v.z * rr;
    p.setXYZ(i, x, y, z);
    const strata = 0.5 + 0.5 * Math.sin(v.y * 22 + Math.sin(v.x * 5) * 2);
    c.copy(base).multiplyScalar(0.75 + strata * 0.35 + n * 0.8);
    c.lerp(dark, Math.max(0, -n * 2.5));
    if (v.y > 0.55) c.lerp(moss, Math.min(0.75, (v.y - 0.55) * 2.2 * (0.5 + 0.5 * Math.sin(v.x * 6 + ph[0]))));
    col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

function taperedTube(points, r0, r1, radial = 8) {
  const curve = new THREE.CatmullRomCurve3(points);
  const ts = 32;
  const g = new THREE.TubeGeometry(curve, ts, 1, radial, false);
  const p = g.attributes.position;
  const ctr = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i <= ts; i++) {
    const t = i / ts;
    curve.getPointAt(t, ctr);
    const rad = r0 + (r1 - r0) * t;
    for (let k = 0; k <= radial; k++) {
      const idx = i * (radial + 1) + k;
      v.fromBufferAttribute(p, idx).sub(ctr).multiplyScalar(rad * (0.85 + 0.3 * Math.sin(k * 2.3 + i * 0.7)));
      p.setXYZ(idx, ctr.x + v.x, ctr.y + v.y, ctr.z + v.z);
    }
  }
  g.computeVertexNormals();
  return g;
}

const TIR_SHADER = {
  name: 'TIRShader',
  uniforms: {
    color: { value: null },
    tDiffuse: { value: null },
    textureMatrix: { value: null },
    uTime: { value: 0 },
  },
  vertexShader: `uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vW;
    void main() {
      vUv = textureMatrix * vec4(position, 1.0);
      vW = (modelMatrix * vec4(position, 1.0)).xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime; varying vec4 vUv; varying vec3 vW;
    void main() {
      vec2 off = vec2(sin(vW.x * 9.0 + uTime * 1.3) + sin(vW.z * 13.0 - uTime * 1.1),
                      cos(vW.z * 8.0 + uTime * 1.2) + sin(vW.x * 11.0 + uTime)) * 0.0009 * vUv.w;
      vec3 refl = texture2DProj(tDiffuse, vec4(vUv.xy + off, vUv.zw)).rgb;
      vec3 V = normalize(cameraPosition - vW);
      float tir = smoothstep(0.28, 0.4, 1.0 - abs(V.y));
      // inside the critical angle you look out through the surface at the lamp
      vec3 col = mix(vec3(0.75, 0.9, 0.95) * 0.55, refl * 0.92, tir);
      gl_FragColor = vec4(col, mix(0.3, 0.93, tir));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
};

// ================================================================ Aquarium
export class Aquarium {
  constructor(quality = 'medium') {
    this.q = quality;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#07090b');
    this.scene.fog = new THREE.Fog('#07090b', 9, 20);
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.yaw = 0; this.pitch = 0.06; this.dist = 5.6;
    // zoom: orbit distance first, then a narrower lens once the camera would touch the glass
    this.target = new THREE.Vector3(0, -0.1, 0);
    this.fovK = 1; this.baseFov = 45;
    this.warmed = false; this.fishKey = '';
    this.decor = new Map(); this.decorKey = '';
    this.fish = [];
    this.time = 0;
    this.tankBox = new THREE.Box3(new THREE.Vector3(-TW / 2, BOT, -TD / 2), new THREE.Vector3(TW / 2, SURF, TD / 2));
    AQUA.uAquaSurf.value = SURF;
    this.build();
  }

  build() {
    const s = this.scene;
    const lite = this.q === 'low';

    // ---------------------------------------------------------- lights
    s.add(new THREE.HemisphereLight('#c8d8e0', '#1a1410', 0.35));
    const led = new THREE.DirectionalLight('#f2fbff', 3.4);
    led.position.set(0.35, 6, 0.6);
    led.castShadow = true;
    led.shadow.mapSize.set(lite ? 512 : 1024, lite ? 512 : 1024);
    const sc = led.shadow.camera;
    sc.left = -2.4; sc.right = 2.4; sc.top = 1.4; sc.bottom = -1.4; sc.near = 3; sc.far = 9;
    led.shadow.bias = -0.0006; led.shadow.normalBias = 0.02;
    s.add(led);
    this.led = led;
    // light escaping the tank onto the room (wall, cabinet, floor)
    const spill = this.spill = new THREE.PointLight('#7fd6ff', 5, 9, 1.6);
    spill.position.set(0, SURF - 0.3, 0.4);
    s.add(spill);
    const roomLamp = new THREE.PointLight('#ffb070', 14, 14, 1.8);
    roomLamp.position.set(-4.5, 2.4, 3.5);
    s.add(roomLamp);

    // ---------------------------------------------------------- room
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(30, 12), new THREE.MeshStandardMaterial({ map: plasterTexture(), roughness: 0.95 }));
    wall.position.set(0, FLOOR + 6, -TD / 2 - 0.45);
    wall.receiveShadow = true;
    s.add(wall);
    const floorTex = tex(woodTexture(false, true, 3), [3, 3]);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.42, metalness: 0 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = FLOOR;
    s.add(floor);

    // cabinet with two doors and handles
    const grain = tex(woodTexture(true, false, 7), [1, 1]);
    const doorC = woodTexture(true, false, 9);
    const dg = doorC.getContext('2d');
    dg.fillStyle = 'rgba(0,0,0,0.85)';
    dg.fillRect(doorC.width / 2 - 3, 0, 6, doorC.height);
    dg.strokeStyle = 'rgba(0,0,0,0.5)'; dg.lineWidth = 6;
    dg.strokeRect(14, 14, doorC.width / 2 - 28, doorC.height - 28);
    dg.strokeRect(doorC.width / 2 + 14, 14, doorC.width / 2 - 28, doorC.height - 28);
    const doorTex = tex(doorC);
    const wm = new THREE.MeshStandardMaterial({ map: grain, roughness: 0.5 });
    const dm = new THREE.MeshStandardMaterial({ map: doorTex, roughness: 0.45 });
    const cabH = BOT - 0.06 - FLOOR;
    const cab = new THREE.Mesh(new THREE.BoxGeometry(TW + 0.5, cabH, TD + 0.45), [wm, wm, wm, wm, dm, wm]);
    cab.position.y = FLOOR + cabH / 2;
    cab.receiveShadow = true;
    s.add(cab);
    const metal = new THREE.MeshStandardMaterial({ color: '#b8b2a6', roughness: 0.25, metalness: 1 });
    for (const x of [-0.18, 0.18]) {
      const hnd = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.26, 4, 8), metal);
      hnd.position.set(x, FLOOR + cabH * 0.62, (TD + 0.45) / 2 + 0.035);
      s.add(hnd);
    }
    // black leveling mat under the tank
    const mat = new THREE.Mesh(new THREE.BoxGeometry(TW + 0.08, 0.03, TD + 0.08), new THREE.MeshStandardMaterial({ color: '#0c0c0c', roughness: 0.9 }));
    mat.position.y = BOT - 0.045;
    s.add(mat);

    // ---------------------------------------------------------- inside: backdrop
    const back = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), aquaPatch(new THREE.MeshStandardMaterial({ map: backdropTexture(), roughness: 0.9 })));
    this.backMat = back.material; this.backMap = back.material.map;
    back.position.z = -TD / 2 + 0.005;
    back.receiveShadow = true;
    s.add(back);

    // ---------------------------------------------------------- substrate
    const st = sandTextures();
    const sandMat = aquaPatch(new THREE.MeshStandardMaterial({ map: st.map, normalMap: st.normal, roughness: 0.95 }));
    const sand = new THREE.PlaneGeometry(TW - 0.01, TD - 0.01, 90, 44);
    sand.rotateX(-Math.PI / 2);
    const sp = sand.attributes.position;
    for (let i = 0; i < sp.count; i++) sp.setY(i, sandY(sp.getX(i), sp.getZ(i)));
    sand.computeVertexNormals();
    this.sandMat = sandMat;
    const sandMesh = new THREE.Mesh(sand, sandMat);
    sandMesh.receiveShadow = true;
    s.add(sandMesh);
    // substrate cross-section against the front and side glass
    const skirtMat = this.skirtMat = aquaPatch(new THREE.MeshStandardMaterial({ map: st.map, roughness: 1, color: '#a89880' }));
    const skirt = (x0, z0, x1, z1) => {
      const N = 60, pos = [], uv = [], idx = [];
      for (let i = 0; i <= N; i++) {
        const t = i / N, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
        pos.push(x, BOT, z, x, sandY(x, z), z);
        uv.push(t * 3, 0, t * 3, 0.35);
        if (i < N) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, skirtMat);
      m.material.side = THREE.DoubleSide;
      s.add(m);
    };
    const ex = TW / 2 - 0.004, ez = TD / 2 - 0.004;
    skirt(-ex, ez, ex, ez);
    skirt(-ex, -ez, -ex, ez);
    skirt(ex, ez, ex, -ez);

    // ---------------------------------------------------------- hardscape
    const rt = rockTextures();
    const rockMat = aquaPatch(new THREE.MeshStandardMaterial({ vertexColors: true, map: rt.map, normalMap: rt.normal, normalScale: new THREE.Vector2(1.4, 1.4), roughness: 0.9 }));
    const rocks = [
      [-1.45, -0.5, 0.42, '#7b766c'], [-1.0, -0.7, 0.26, '#6f6a62'], [-1.75, 0.05, 0.2, '#837c70'],
      [1.3, -0.5, 0.5, '#76726a'], [0.75, -0.72, 0.24, '#6a665e'], [1.8, 0.2, 0.18, '#8a8378'], [0.25, 0.35, 0.12, '#7e786e'],
    ];
    rocks.forEach(([x, z, r, c], i) => {
      const m = new THREE.Mesh(lumpyRock(r, 100 + i, new THREE.Color(c)), rockMat);
      m.position.set(x, sandY(x, z) - r * 0.08, z);
      m.rotation.y = i * 1.7;
      m.castShadow = true; m.receiveShadow = true;
      s.add(m);
    });
    const barkMat = aquaPatch(new THREE.MeshStandardMaterial({ map: barkTexture(), roughness: 0.92, color: '#b59a84' }));
    const wood = [
      taperedTube([new THREE.Vector3(-0.9, sandY(-0.9, -0.3), -0.3), new THREE.Vector3(-0.3, 0.0 + BOT + 0.5, -0.55), new THREE.Vector3(0.3, BOT + 1.05, -0.7), new THREE.Vector3(0.6, BOT + 1.5, -0.82)], 0.1, 0.03),
      taperedTube([new THREE.Vector3(-0.3, BOT + 0.5, -0.55), new THREE.Vector3(-0.55, BOT + 0.95, -0.65), new THREE.Vector3(-0.5, BOT + 1.35, -0.8)], 0.05, 0.015),
      taperedTube([new THREE.Vector3(0.1, BOT + 0.85, -0.65), new THREE.Vector3(0.45, BOT + 0.95, -0.45), new THREE.Vector3(0.7, BOT + 1.15, -0.4)], 0.04, 0.012),
      taperedTube([new THREE.Vector3(-0.2, sandY(-0.2, 0.1), 0.1), new THREE.Vector3(0.3, BOT + 0.36, -0.1), new THREE.Vector3(0.7, BOT + 0.55, -0.35)], 0.06, 0.02),
    ];
    this.decorCtx = { sandY, rockMap: rt.map, rockNormal: rt.normal, barkMap: barkMat.map };
    const woodMesh = new THREE.Mesh(mergeGeometries(wood), barkMat);
    woodMesh.castShadow = true; woodMesh.receiveShadow = true;
    s.add(woodMesh);

    // ---------------------------------------------------------- plants
    const R = rnd(77);
    this.plantEnv = {
      sandY, SURF, BOT, TW, TD, lite,
      rocks: rocks.map(([x, z, r]) => [x, z, r]),
      anubiasSpots: [
        [-1.45, sandY(-1.45, -0.5) + 0.3, -0.32, 7], [1.3, sandY(1.3, -0.5) + 0.36, -0.28, 9], [0.75, sandY(0.75, -0.72) + 0.16, -0.6, 4],
      ],
      fernSpots: [[-0.3, BOT + 0.52, -0.52, 8], [0.12, BOT + 0.88, -0.64, 6], [0.62, BOT + 0.56, -0.36, 5]],
    };
    this.plantLayoutId = -1;
    this.setPlantLayout(0);

    // loose gravel in the foreground
    const gravelN = lite ? 160 : 420;
    const gravel = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.03, 1), aquaPatch(new THREE.MeshStandardMaterial({ roughness: 0.6 })), gravelN);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc3 = new THREE.Vector3(), v3 = new THREE.Vector3(), c = new THREE.Color();
    const gcols = ['#d8d0c0', '#8a8278', '#5d554c', '#b49a78', '#e8e4da', '#6e5a48'];
    for (let i = 0; i < gravelN; i++) {
      const x = (R() - 0.5) * (TW - 0.1), z = TD / 2 - 0.05 - R() * R() * 1.2;
      const k = 0.4 + R() * 1.2;
      q.setFromEuler(new THREE.Euler(R() * 3, R() * 6, R() * 3));
      m4.compose(v3.set(x, sandY(x, z), z), q, sc3.set(k, k * 0.6, k * 0.85));
      gravel.setMatrixAt(i, m4);
      gravel.setColorAt(i, c.set(gcols[Math.floor(R() * gcols.length)]));
    }
    gravel.receiveShadow = true;
    s.add(gravel);

    // ---------------------------------------------------------- equipment
    const glassM = new THREE.MeshPhysicalMaterial({ color: '#e8f6f8', roughness: 0.05, metalness: 0, transparent: true, opacity: 0.25, clearcoat: 1 });
    const blackM = aquaPatch(new THREE.MeshStandardMaterial({ color: '#141716', roughness: 0.5 }));
    const heater = new THREE.Group();
    const hg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.25, 16), glassM);
    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.05, 12), aquaPatch(new THREE.MeshStandardMaterial({ color: '#6a4a30', roughness: 0.6 })));
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.14, 16), blackM);
    cap.position.y = 0.68;
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.5, 6), blackM);
    cord.position.y = 0.98;
    heater.add(hg, coil, cap, cord);
    heater.position.set(1.88, SURF - 0.6, -TD / 2 + 0.09);
    heater.rotation.z = 0.06;
    s.add(heater);
    const intake = new THREE.Group();
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, TH, 12), blackM);
    pipe.position.y = 0.25;
    const strainer = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 16), aquaPatch(new THREE.MeshStandardMaterial({ color: '#2b2f2c', roughness: 0.6 })));
    strainer.position.y = -TH / 2 + 0.55;
    intake.add(pipe, strainer);
    intake.position.set(-1.92, 0, -TD / 2 + 0.1);
    s.add(intake);

    // ---------------------------------------------------------- water surface
    const rip = normalMapFrom(noiseCanvas(256, 17, 4, 4), 3);
    rip.repeat.set(3, 1.5);
    this.ripple = rip;
    const surf = new THREE.Mesh(new THREE.PlaneGeometry(TW - 0.01, TD - 0.01), new THREE.MeshPhysicalMaterial({
      color: '#a9dce4', roughness: 0.03, metalness: 0, transparent: true, opacity: 0.35, normalMap: rip,
      normalScale: new THREE.Vector2(0.35, 0.35), side: THREE.DoubleSide, depthWrite: false, ior: 1.33, specularIntensity: 1,
    }));
    surf.rotation.x = -Math.PI / 2;
    surf.position.y = SURF;
    surf.renderOrder = 6;
    s.add(surf);
    this.surfTop = surf;
    // seen from below, the surface mirrors the tank (total internal reflection beyond ~49 deg)
    if (!lite) {
      this.tir = new Reflector(new THREE.PlaneGeometry(TW - 0.01, TD - 0.01), {
        textureWidth: 512, textureHeight: 512, clipBias: 0.003, shader: TIR_SHADER,
      });
      this.tir.material.transparent = true;
      this.tir.material.depthWrite = false;
      this.tir.rotation.x = Math.PI / 2; // faces down
      this.tir.position.y = SURF;
      this.tir.renderOrder = 6;
      s.add(this.tir);
    }
    // meniscus line where the water meets the glass
    const menM = new THREE.MeshBasicMaterial({ color: '#dff6ff', transparent: true, opacity: 0.35, depthWrite: false });
    for (const [w, x, z, ry] of [[TW, 0, TD / 2 - 0.003, 0], [TW, 0, -TD / 2 + 0.003, 0], [TD, -TW / 2 + 0.003, 0, Math.PI / 2], [TD, TW / 2 - 0.003, 0, Math.PI / 2]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.018), menM);
      m.position.set(x, SURF - 0.005, z);
      m.rotation.y = ry;
      m.renderOrder = 7;
      s.add(m);
    }

    // ---------------------------------------------------------- light shafts
    this.rayMat = new THREE.ShaderMaterial({
      uniforms: { uTime: AQUA.uAquaTime },
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform float uTime; varying vec2 vUv;
        void main(){
          float edge = pow(sin(3.14159 * vUv.x), 2.0);
          float fall = pow(vUv.y, 1.6);
          float flick = 0.55 + 0.45 * sin(uTime * 0.6 + vUv.x * 7.0 + vUv.y * 2.0) * sin(uTime * 0.37 + vUv.x * 13.0);
          gl_FragColor = vec4(vec3(0.75, 0.95, 1.0) * edge * fall * flick * 0.075, 1.0);
        }`,
    });
    this.rays = new THREE.Group();
    for (let i = 0; i < 9; i++) {
      const w = 0.18 + R() * 0.45;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, SURF - BOT - 0.15), this.rayMat);
      m.position.set(-TW / 2 + 0.4 + (i / 8) * (TW - 0.8) + (R() - 0.5) * 0.2, (SURF + BOT) / 2 + 0.05, (R() - 0.5) * (TD - 0.6));
      m.rotation.z = 0.12 + (R() - 0.5) * 0.08;
      m.renderOrder = 8;
      this.rays.add(m);
    }
    s.add(this.rays);

    // ---------------------------------------------------------- glass box
    const glass = new THREE.Mesh(new THREE.BoxGeometry(TW + 0.04, TH + 0.04, TD + 0.04), new THREE.MeshPhysicalMaterial({
      color: '#eaf8f6', roughness: 0.0, metalness: 0, transparent: true, opacity: 0.08, clearcoat: 1, clearcoatRoughness: 0, depthWrite: false,
    }));
    glass.renderOrder = 10;
    s.add(glass);
    // green glass edges and black silicone seams: the strongest cue that this is a real glass box
    const edgeM = new THREE.MeshPhysicalMaterial({ color: '#7ec4ae', roughness: 0.05, transparent: true, opacity: 0.55, depthWrite: false });
    const silM = new THREE.MeshStandardMaterial({ color: '#0d0f0e', roughness: 0.6, transparent: true, opacity: 0.85 });
    const hx = TW / 2 + 0.02, hy = TH / 2 + 0.02, hz = TD / 2 + 0.02, e = 0.035;
    const edge = (sx, sy, sz, x, y, z, m) => { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), m); b.position.set(x, y, z); b.renderOrder = 11; s.add(b); };
    for (const x of [-hx, hx]) for (const z of [-hz, hz]) {
      edge(e, TH + 0.04, e, x, 0, z, edgeM);
      edge(0.02, TH - 0.05, 0.02, x - Math.sign(x) * 0.03, 0, z - Math.sign(z) * 0.03, silM);
    }
    for (const y of [-hy, hy]) {
      for (const z of [-hz, hz]) edge(TW + 0.07, e, e, 0, y, z, edgeM);
      for (const x of [-hx, hx]) edge(e, e, TD + 0.07, x, y, 0, edgeM);
    }
    for (const z of [-hz + 0.03, hz - 0.03]) edge(TW - 0.02, 0.02, 0.02, 0, BOT + 0.01, z, silM);

    // ---------------------------------------------------------- LED fixture
    const fixM = new THREE.MeshStandardMaterial({ color: '#1a1c1e', roughness: 0.35, metalness: 0.6 });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(TW - 0.3, 0.05, 0.32), fixM);
    bar.position.set(0, TH / 2 + 0.3, 0.1);
    s.add(bar);
    for (const x of [-(TW - 0.3) / 2, (TW - 0.3) / 2]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.28, 0.3), fixM);
      leg.position.set(x + Math.sign(x) * 0.15, TH / 2 + 0.16, 0.1);
      s.add(leg);
    }
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(TW - 0.4, 0.22), new THREE.MeshBasicMaterial({ color: '#ffffff' }));
    strip.rotation.x = Math.PI / 2;
    strip.position.set(0, TH / 2 + 0.272, 0.1);
    s.add(strip);

    // ---------------------------------------------------------- bubbles & suspended specks
    this.bubbleN = 70;
    this.bubblePos = new Float32Array(this.bubbleN * 3);
    this.bubbleSize = new Float32Array(this.bubbleN);
    this.bubbleSeed = new Float32Array(this.bubbleN);
    for (let i = 0; i < this.bubbleN; i++) { this.bubbleSeed[i] = Math.random() * 100; this.resetBubble(i, true); }
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.BufferAttribute(this.bubblePos, 3));
    bg.setAttribute('aSize', new THREE.BufferAttribute(this.bubbleSize, 1));
    this.bubbleU = { map: { value: bubbleTexture() }, uScale: { value: 400 } };
    this.bubbles = new THREE.Points(bg, new THREE.ShaderMaterial({
      uniforms: this.bubbleU, transparent: true, depthWrite: false,
      vertexShader: `attribute float aSize; uniform float uScale;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = aSize * uScale / -mv.z; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `uniform sampler2D map;
        void main(){ vec4 c = texture2D(map, gl_PointCoord); gl_FragColor = c; }`,
    }));
    this.bubbles.renderOrder = 9;
    this.bubbles.frustumCulled = false;
    s.add(this.bubbles);
    // bubbles let out by decorations (treasure chest, diver, air curtain)
    this.dbN = 160;
    this.dbPos = new Float32Array(this.dbN * 3).fill(-50);
    this.dbSize = new Float32Array(this.dbN);
    this.dbSeed = new Float32Array(this.dbN).map(() => Math.random() * 100);
    this.dbNext = 0;
    const dbg = new THREE.BufferGeometry();
    dbg.setAttribute('position', new THREE.BufferAttribute(this.dbPos, 3));
    dbg.setAttribute('aSize', new THREE.BufferAttribute(this.dbSize, 1));
    this.decorBubbles = new THREE.Points(dbg, this.bubbles.material);
    this.decorBubbles.renderOrder = 9;
    this.decorBubbles.frustumCulled = false;
    s.add(this.decorBubbles);

    const nS = lite ? 120 : 300;
    this.speckPos = new Float32Array(nS * 3);
    for (let i = 0; i < nS; i++) {
      this.speckPos[i * 3] = (Math.random() - 0.5) * (TW - 0.1);
      this.speckPos[i * 3 + 1] = BOT + 0.3 + Math.random() * (SURF - BOT - 0.35);
      this.speckPos[i * 3 + 2] = (Math.random() - 0.5) * (TD - 0.1);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(this.speckPos, 3));
    this.specks = new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.012, map: speckTexture(), transparent: true, opacity: 0.45, depthWrite: false, color: '#e6f2e8' }));
    this.specks.frustumCulled = false;
    s.add(this.specks);
  }

  /** release n bubbles at a world point */
  emit(p, n = 1, spread = 0.03) {
    for (let k = 0; k < n; k++) {
      const i = this.dbNext; this.dbNext = (this.dbNext + 1) % this.dbN;
      this.dbPos[i * 3] = p.x + (Math.random() - 0.5) * spread * 2;
      this.dbPos[i * 3 + 1] = p.y + Math.random() * spread;
      this.dbPos[i * 3 + 2] = p.z + (Math.random() - 0.5) * spread * 2;
      this.dbSize[i] = 0.01 + Math.random() * Math.random() * 0.03;
    }
  }

  /** each tank has its own planting: rebuild the plants when another tank is shown */
  setPlantLayout(id, owned = this.plantOwned || []) {
    const key = id + '|' + owned.slice().sort().join(',');
    if (key === this.plantKey) return;
    this.plantKey = key;
    this.plantLayoutId = id;
    this.plantOwned = owned.slice();
    if (this.plantGroup) {
      this.scene.remove(this.plantGroup);
      this.plantGroup.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
    }
    const set = buildPlants({ ...this.plantEnv, layout: id, owned });
    this.scene.add(set.group);
    this.plantGroup = set.group;
    this.floaters = set.floaters;
  }

  /** hide the plant kinds the player switched off in this tank; layout = tank number */
  setPlants(off = [], layout = this.plantLayoutId, owned) {
    this.setPlantLayout(layout, owned);
    const o = new Set(off);
    for (const m of this.plantGroup.children) m.visible = !o.has(m.userData.plant);
  }

  /** place the owned decorations that are switched on; ids not listed are taken out */
  setDecor(ids) {
    const key = ids.slice().sort().join('|');
    if (key === this.decorKey) return;
    this.decorKey = key;
    const want = new Set(ids);
    for (const [id, obj] of this.decor) {
      if (want.has(id)) continue;
      this.scene.remove(obj);
      obj.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
      this.decor.delete(id);
    }
    for (const id of want) {
      if (this.decor.has(id)) continue;
      const obj = buildDecor(id, this.decorCtx);
      if (!obj) continue;
      this.scene.add(obj);
      this.decor.set(id, obj);
    }
    // themes
    const moon = want.has('led_moon');
    this.led.color.set(moon ? '#9cc0ff' : '#f2fbff');
    this.led.intensity = moon ? 2.6 : 3.4;
    this.spill.color.set(moon ? '#4f7cff' : '#7fd6ff');
    AQUA.uAquaColor.value.set(moon ? '#163a63' : '#1f5f66');
    const black = want.has('sand_black');
    this.sandMat.color.set(black ? '#3b3a3a' : '#ffffff');
    this.skirtMat.color.set(black ? '#323030' : '#a89880');
    const ocean = want.has('bg_ocean');
    if (ocean && !this.oceanMap) this.oceanMap = oceanBackdrop();
    this.backMat.map = ocean ? this.oceanMap : this.backMap;
    this.backMat.needsUpdate = true;
  }

  resetBubble(i, anywhere) {
    // an air stone behind the left rocks plus the filter outlet near the surface on the right
    const stone = i % 4 !== 3;
    const x = stone ? -1.62 : 1.6, z = stone ? -0.72 : -0.8;
    this.bubblePos[i * 3] = x + (Math.random() - 0.5) * 0.06;
    this.bubblePos[i * 3 + 1] = anywhere ? BOT + Math.random() * (SURF - BOT) : stone ? sandY(x, z) + 0.05 : SURF - 0.35 - Math.random() * 0.1;
    this.bubblePos[i * 3 + 2] = z + (Math.random() - 0.5) * 0.06;
    this.bubbleSize[i] = 0.012 + Math.random() * Math.random() * 0.035;
  }

  /** records: [{ sp, len, ... }] */
  setFish(records) {
    const key = records.map((r) => r.sp.id + ':' + r.len.toFixed(1)).join('|');
    if (key === this.fishKey) return; // nothing changed: keep the swimming fish as they are
    this.fishKey = key;
    for (const f of this.fish) { this.scene.remove(f.group); disposeFish(f); }
    this.fish = records.map((rec, i) => {
      const f = createFish(rec.sp, rec.len);
      f.uniforms.uTintOn.value = 2;
      const L = Math.min(1.35, Math.max(0.3, 0.32 + f.lenM * 0.45));
      f.group.scale.setScalar(L);
      f.dispLen = L;
      f.index = i;
      f.flat = !!rec.sp.shape.flat;
      const style = swimStyleOf(rec.sp), S = STYLES[style];
      f.style = style;
      f.speciesId = rec.sp.id;
      f.data = {
        S, heading: Math.random() * 6.28, speed: S.speed[0] + Math.random() * (S.speed[1] - S.speed[0]),
        mode: 'swim', modeT: 1 + Math.random() * 3, spdMul: 1, beatMul: 1, ampMul: 1, pitch: 0, seed: Math.random() * 100,
        loopDir: Math.random() < 0.5 ? 1 : -1, loopA: Math.random() * 6.28, loopR: 0.75 + Math.random() * 0.25,
        offs: new THREE.Vector3((Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.25, (Math.random() - 0.5) * 0.4),
      };
      f.data.target = this.stylePoint(f);
      f.group.position.copy(this.stylePoint(f));
      f.group.traverse((o) => { o.userData.fishIndex = i; if (o.isMesh) o.castShadow = true; });
      this.scene.add(f.group);
      return f;
    });
  }

  /** a point in the part of the water this fish likes (style y band) */
  stylePoint(f, near = 0) {
    const L = f.dispLen, S = f.data.S, p = f.group.position;
    let x, z;
    if (near) { const a = Math.random() * 6.28, r = near * (0.5 + Math.random() * 0.5); x = p.x + Math.cos(a) * r; z = p.z + Math.sin(a) * r * 0.7; }
    else { x = (Math.random() - 0.5) * (TW - L - 0.4); z = (Math.random() - 0.5) * (TD - 0.7); }
    const mx = TW / 2 - L * 0.5 - 0.15, mz = TD / 2 - L * 0.3 - 0.15;
    x = Math.max(-mx, Math.min(mx, x)); z = Math.max(-mz, Math.min(mz, z));
    const lo = this.floorY(f, x, z), hi = SURF - 0.3;
    const k = S.y[0] + Math.random() * (S.y[1] - S.y[0]);
    return new THREE.Vector3(x, lo + (hi - lo) * k, z);
  }
  floorY(f, x, z) { return sandY(x, z) + 0.06 + f.dispLen * (f.flat ? 0.02 : 0.07); }

  /** one fish's behaviour for this frame: a small state machine of swim / rest / dash / glide */
  steer(f, dt) {
    const d = f.data, S = d.S, p = f.group.position;
    d.modeT -= dt;
    const pickRest = () => { d.mode = 'rest'; d.modeT = S.rest[0] + Math.random() * (S.rest[1] - S.rest[0]); };
    const newLeg = () => {
      if (S.hop) { d.target = this.stylePoint(f, 0.5 + Math.random() * 0.6); d.mode = 'dash'; d.modeT = S.still ? 1.6 : 0.35 + Math.random() * 0.2; return; }
      if (S.dash && d.mode === 'rest') { d.target = this.stylePoint(f); d.mode = 'dash'; d.modeT = 0.45 + Math.random() * 0.3; return; }
      d.target = this.stylePoint(f);
      // a grazer often heads for the sand to root about
      if (S.floorRest && S.floorRest < 1 && Math.random() < S.floorRest) d.target.y = this.floorY(f, d.target.x, d.target.z) + 0.04;
      d.mode = S.burst ? 'dash' : 'swim'; d.modeT = S.burst ? 0.25 + Math.random() * 0.25 : 3 + Math.random() * 4;
    };
    // shoaling: followers keep near the first fish of their species
    let leader = null;
    if (S.school) {
      leader = this.fish.find((o) => o.speciesId === f.speciesId);
      if (leader === f) leader = null;
    }
    if (S.loop) {
      // cruisers chase a point running round a big ellipse
      d.loopA += d.loopDir * dt * d.speed / 1.4;
      const a = d.loopA + d.loopDir * 0.6;
      const ex = (TW / 2 - f.dispLen * 0.5 - 0.3) * d.loopR, ez = (TD / 2 - 0.35) * d.loopR;
      d.target.set(Math.cos(a) * ex, d.target.y, Math.sin(a) * ez);
      if (d.modeT <= 0) { d.modeT = 4 + Math.random() * 5; const q = this.stylePoint(f); d.target.y = q.y; if (Math.random() < 0.25) d.loopR = 0.6 + Math.random() * 0.4; }
    } else if (leader) {
      d.target.copy(leader.group.position).add(d.offs);
      d.mode = leader.data.mode === 'rest' ? 'rest' : leader.data.mode;
      if (d.mode === 'rest') d.modeT = 1;
    } else {
      const dist = Math.hypot(d.target.x - p.x, d.target.z - p.z);
      if (d.mode === 'rest') { if (d.modeT <= 0) newLeg(); }
      else if (d.mode === 'dash' && d.modeT <= 0) {
        if (S.burst && dist > 0.3) { d.mode = 'glide'; d.modeT = 0.5 + Math.random() * 0.8; }
        else if (S.hop || S.dash) { d.mode = 'glide'; d.modeT = 0.6; }
        else d.mode = 'swim';
      } else if (d.mode === 'glide' && d.modeT <= 0) {
        if (S.hop || S.dash) pickRest();
        else { d.mode = 'dash'; d.modeT = 0.2 + Math.random() * 0.3; }
      }
      if (d.mode !== 'rest' && (dist < 0.22 || (d.mode === 'swim' && d.modeT <= 0))) {
        if (Math.random() < (S.restP || 0)) pickRest(); else newLeg();
      }
    }
    // speed, tail beat and amplitude per mode
    const M = {
      swim: [1, 1, 1], rest: [S.still ? 0 : 0.06, S.still ? 0.03 : 0.3, S.still ? 0.05 : 0.45],
      dash: [S.hop ? (S.still ? 1.3 : 2.6) : S.dash || 2.5, 1.9, 1.25], glide: [0.45, 0.15, 0.4],
    }[d.mode];
    const k = Math.min(1, dt * (d.mode === 'dash' ? 8 : 2.5));
    d.spdMul += (M[0] - d.spdMul) * k;
    d.beatMul += (M[1] - d.beatMul) * Math.min(1, dt * 5);
    d.ampMul += (M[2] - d.ampMul) * Math.min(1, dt * 4);
    // heading toward the target, eels meander
    const dx = d.target.x - p.x, dz = d.target.z - p.z;
    let diff = Math.atan2(-dz, dx) - d.heading;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    if (d.mode === 'rest') diff *= 0.15; // resting fish barely turn
    const turn = S.turn * (d.mode === 'dash' ? 1.8 : 1);
    d.heading += Math.max(-turn * dt, Math.min(turn * dt, diff));
    if (S.wiggle && d.mode !== 'rest') d.heading += Math.sin(this.time * 1.3 + d.seed) * S.wiggle * dt;
    const dist = Math.hypot(dx, dz);
    const sp = d.speed * d.spdMul * (d.mode === 'swim' || leader ? 0.45 + Math.min(1, dist * 1.5) * 0.55 : 1) * (leader && dist > 0.6 ? 1.6 : 1);
    p.x += Math.cos(d.heading) * sp * dt;
    p.z -= Math.sin(d.heading) * sp * dt;
    // vertical: follow the target; floor dwellers settle on the sand when resting
    let ty = d.target.y;
    if (d.mode === 'rest' && S.floorRest >= 1) ty = this.floorY(f, p.x, p.z);
    if (S.arc && d.mode !== 'rest') ty += Math.sin(this.time * 0.5 + d.seed) * S.arc;
    if (S.bob) ty += Math.sin(this.time * 1.4 + d.seed) * S.bob;
    if (S.hop && d.mode === 'dash' && !S.still) ty += 0.08; // a little hop off the bottom
    const vy = Math.max(-0.18, Math.min(0.18, (ty - p.y) * 1.2)) * (d.mode === 'dash' ? 1.6 : 1);
    p.y += vy * dt;
    const mx = TW / 2 - f.dispLen * 0.5 - 0.1, mz = TD / 2 - f.dispLen * 0.3 - 0.1;
    p.x = Math.max(-mx, Math.min(mx, p.x));
    p.z = Math.max(-mz, Math.min(mz, p.z));
    p.y = Math.max(this.floorY(f, p.x, p.z), Math.min(SURF - 0.25, p.y));
    // pitch: nose follows climbs and dives; grazers root nose-down while resting on the bottom
    let pt = Math.atan2(vy, sp + 0.08) * 0.8;
    if (S.noseDown && d.mode === 'rest' && p.y < this.floorY(f, p.x, p.z) + 0.12) pt = -S.noseDown;
    if (f.flat) pt = 0;
    d.pitch += (Math.max(-0.5, Math.min(0.5, pt)) - d.pitch) * Math.min(1, dt * 3);
    // flatfish already lie on their blind side (createFish turns the inner group), so they only get a heading
    f.group.rotation.set(0, d.heading, f.flat ? 0 : d.pitch);
    // body: bend into turns, tail beat and amplitude by style and mode
    f.uniforms.uBend.value += (Math.max(-0.14, Math.min(0.14, -diff * 0.25)) - f.uniforms.uBend.value) * Math.min(1, dt * 3);
    f.uniforms.uFreq.value = 1;
    f.uniforms.uTime.value += dt * S.beat * d.beatMul;
    f.uniforms.uAmp.value = S.amp * d.ampMul;
  }

  resize(w, h) {
    this.camera.aspect = w / h;
    this.baseFov = w / h < 1.3 ? 60 : 45;
    this.camera.fov = this.baseFov * this.fovK;
    this.camera.updateProjectionMatrix();
  }

  rotate(dx, dy) {
    this.yaw = Math.max(-0.9, Math.min(0.9, this.yaw - dx * 0.005));
    this.pitch = Math.max(-0.15, Math.min(0.5, this.pitch + dy * 0.004));
  }

  /** d < 0 zooms in, toward the screen point (ndcX, ndcY) if given */
  zoom(d, ndcX, ndcY) {
    const f = Math.max(0.5, Math.min(1.6, 1 + d));
    if (f < 1 && ndcX !== undefined) {
      // slide the orbit centre toward what is under the fingers, so pinching zooms onto that fish
      const rc = new THREE.Raycaster();
      rc.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
      const n = new THREE.Vector3();
      this.camera.getWorldDirection(n);
      const pl = new THREE.Plane().setFromNormalAndCoplanarPoint(n, this.target);
      const hit = rc.ray.intersectPlane(pl, new THREE.Vector3());
      if (hit) this.target.lerp(hit, 1 - f);
    }
    if (f < 1) {
      const nd = this.dist * f;
      if (nd < this.minDist) { this.fovK = Math.max(0.5, this.fovK * (nd / this.minDist) ** 0.8); this.dist = this.minDist; } else this.dist = nd;
    } else {
      // zoom out: widen the lens back first, then back away
      if (this.fovK < 1) this.fovK = Math.min(1, this.fovK * f);
      else this.dist = Math.min(9, this.dist * f);
      if (this.dist > 4.6) this.target.lerp(new THREE.Vector3(0, -0.1, 0), Math.min(1, (f - 1) * 2.5));
    }
    this.clampTarget();
  }

  /** move the orbit centre with a two-finger drag (pixels) */
  pan(dx, dy, h) {
    const k = (2 * this.dist * Math.tan((this.camera.fov * Math.PI) / 360)) / h;
    const r = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 0);
    const u = new THREE.Vector3().setFromMatrixColumn(this.camera.matrixWorld, 1);
    this.target.addScaledVector(r, -dx * k).addScaledVector(u, dy * k);
    this.clampTarget();
  }

  resetView() { this.target.set(0, -0.1, 0); this.dist = 5.6; this.fovK = 1; this.yaw = 0; this.pitch = 0.06; }

  get zoomLevel() { return (5.6 / this.dist) / this.fovK; }

  clampTarget() {
    const t = this.target;
    t.x = Math.max(-TW / 2 + 0.2, Math.min(TW / 2 - 0.2, t.x));
    t.y = Math.max(BOT + 0.2, Math.min(SURF - 0.1, t.y));
    t.z = Math.max(-TD / 2 + 0.2, Math.min(TD / 2 - 0.2, t.z));
  }

  get minDist() { return 1.25; }

  /** build the environment map and compile every shader ahead of time, so opening the tank is instant */
  ensureEnv(renderer) {
    if (this.envRT) return;
    const pm = new THREE.PMREMGenerator(renderer);
    this.envRT = pm.fromScene(new RoomEnvironment(), 0.04);
    pm.dispose();
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.35;
  }

  async precompile(renderer) {
    this.ensureEnv(renderer);
    this.update(0.016);
    try { await renderer.compileAsync(this.scene, this.camera); } catch (e) { /* older drivers: compiled on first draw */ }
  }

  pick(ndcX, ndcY) {
    const rc = new THREE.Raycaster();
    rc.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const hits = rc.intersectObjects(this.fish.map((f) => f.group), true);
    return hits.length ? hits[0].object.userData.fishIndex : -1;
  }

  update(dt) {
    this.time += dt;
    AQUA.uAquaTime.value = this.time;
    this.ripple.offset.set(this.time * 0.02, this.time * 0.013);
    updateFloaters(this.floaters, this.time, SURF, TW, TD);
    for (const f of this.fish) this.steer(f, dt);
    for (let i = 0; i < this.bubbleN; i++) {
      const sz = this.bubbleSize[i];
      this.bubblePos[i * 3 + 1] += dt * (0.3 + sz * 14);
      this.bubblePos[i * 3] += Math.sin(this.time * 6 + this.bubbleSeed[i]) * dt * 0.06;
      this.bubblePos[i * 3 + 2] += Math.cos(this.time * 5 + this.bubbleSeed[i]) * dt * 0.04;
      if (this.bubblePos[i * 3 + 1] > SURF - 0.01) this.resetBubble(i, false);
    }
    this.bubbles.geometry.attributes.position.needsUpdate = true;
    for (const obj of this.decor.values()) if (obj.userData.update) obj.userData.update(dt, this);
    for (let i = 0; i < this.dbN; i++) {
      if (this.dbPos[i * 3 + 1] < -20) continue;
      const sz = this.dbSize[i];
      this.dbPos[i * 3 + 1] += dt * (0.3 + sz * 14);
      this.dbPos[i * 3] += Math.sin(this.time * 6 + this.dbSeed[i]) * dt * 0.06;
      this.dbPos[i * 3 + 2] += Math.cos(this.time * 5 + this.dbSeed[i]) * dt * 0.04;
      if (this.dbPos[i * 3 + 1] > SURF - 0.01) this.dbPos[i * 3 + 1] = -50;
    }
    this.decorBubbles.geometry.attributes.position.needsUpdate = true;
    for (let i = 0; i < this.speckPos.length; i += 3) {
      this.speckPos[i] += Math.sin(this.time * 0.3 + i) * dt * 0.01;
      this.speckPos[i + 1] += Math.sin(this.time * 0.21 + i * 0.7) * dt * 0.008;
    }
    this.specks.geometry.attributes.position.needsUpdate = true;
    const c = this.camera;
    const T = this.target;
    const place = (d) => c.position.set(T.x + Math.sin(this.yaw) * d * Math.cos(this.pitch), T.y + 0.25 + Math.sin(this.pitch) * d, T.z + Math.cos(this.yaw) * d * Math.cos(this.pitch));
    // never let the camera pass through the glass: back off until it is outside the tank
    let d = this.dist;
    place(d);
    const outer = this.tankBox.clone().expandByScalar(0.22);
    for (let i = 0; i < 60 && outer.containsPoint(c.position); i++) place((d += 0.05));
    c.lookAt(T);
    const fov = this.baseFov * this.fovK;
    if (Math.abs(c.fov - fov) > 0.01) { c.fov = fov; c.updateProjectionMatrix(); }
    // light shafts turn to face the viewer
    for (const r of this.rays.children) r.rotation.y = this.yaw;
    AQUA.uAquaStart.value = this.tankBox.distanceToPoint(c.position);
    if (this.tir) {
      const below = c.position.y < SURF;
      this.tir.visible = below;
      this.surfTop.visible = !below;
      this.tir.material.uniforms.uTime.value = this.time;
    }
  }

  render(renderer) {
    this.ensureEnv(renderer);
    this.warmed = true;
    const sz = renderer.getDrawingBufferSize(this._sz || (this._sz = new THREE.Vector2()));
    if (this.tir) {
      const tw = Math.max(256, Math.floor(sz.x * 0.5)), th = Math.max(128, Math.floor(sz.y * 0.5));
      const rt = this.tir.getRenderTarget();
      if (rt.width !== tw || rt.height !== th) rt.setSize(tw, th);
    }
    this.bubbleU.uScale.value = sz.y / (2 * Math.tan((this.camera.fov * Math.PI) / 360));
    renderer.render(this.scene, this.camera);
  }
}
