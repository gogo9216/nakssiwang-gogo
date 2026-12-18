// Procedural 3D fish: body lofted from elliptical cross-sections, painted canvas skin,
// shaped fins, eyes, barbels and scutes. Swimming is a travelling wave in the vertex shader.
import * as THREE from 'three';
import { normalMapFrom, scaleHeightCanvas } from './textures.js';
import { AQUA_PARS, AQUA_EMISSIVE, AQUA_FOG, bindAqua } from './aquashader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// ---------------------------------------------------------------- body profile
function makeProfile(sp) {
  const s = sp.shape;
  const tf = s.tf;
  const H = s.h, W = s.w;
  const prof = (t) => {
    const tt = Math.min(Math.max(t, 0), 1);
    const f = Math.pow(Math.max(Math.sin(Math.PI * Math.pow(tt, s.a)), 0), s.b);
    return f * (1 - s.ped) + s.ped * smooth(0.0, 0.14, tt);
  };
  const xOf = (t) => 0.5 - t * (1 - tf);
  const tOf = (x) => (0.5 - x) / (1 - tf);
  const top = (t) => (H / 2) * prof(t) * (1 + Math.max(s.asym, 0));
  const bot = (t) => (H / 2) * prof(t) * (1 - Math.abs(s.asym));
  const wid = (t) => {
    let w = (W / 2) * prof(t);
    if (s.flatHead) w *= 1 + 0.55 * Math.pow(Math.max(0, 1 - t * 2.2), 1.5);
    return w;
  };
  return { prof, xOf, tOf, top, bot, wid, tf, H, W };
}

function buildBody(sp, P) {
  const segs = 40, radial = 20;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    // denser rings near the nose for a rounded head
    const t = Math.pow(i / segs, 1.25);
    const x = P.xOf(t);
    const rt = P.top(t), rb = P.bot(t), rz = P.wid(t);
    for (let j = 0; j <= radial; j++) {
      const th = (j / radial) * Math.PI * 2;
      const sn = Math.sin(th), cs = Math.cos(th);
      const y = sn * (sn > 0 ? rt : rb);
      // slightly squarer cross-section looks more fish-like than a perfect ellipse
      const z = Math.sign(cs) * Math.pow(Math.abs(cs), 0.85) * rz;
      pos.push(x, y, z);
      // flatfish: colour by side (z+ = dark upper side) instead of top/bottom
      uv.push(t, sp.shape.flat ? 0.5 + 0.5 * cs : 0.5 + 0.5 * sn);
    }
  }
  const row = radial + 1;
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radial; j++) {
      const a = i * row + j, b = a + row, c = b + 1, d = a + 1;
      idx.push(a, b, d, b, c, d);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  // weld normals on the seam
  const n = g.attributes.normal;
  for (let i = 0; i <= segs; i++) {
    const a = i * row, b = i * row + radial;
    const nx = n.getX(a) + n.getX(b), ny = n.getY(a) + n.getY(b), nz = n.getZ(a) + n.getZ(b);
    const l = Math.hypot(nx, ny, nz) || 1;
    n.setXYZ(a, nx / l, ny / l, nz / l); n.setXYZ(b, nx / l, ny / l, nz / l);
  }
  return g;
}

// ------------------------------------------------------------------- fins
function finFromOutline(pts) {
  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
  shape.closePath();
  return new THREE.ShapeGeometry(shape, 6);
}

function medianFin(P, spec, up) {
  const [t0, t1, h, sweep, trail] = spec;
  const H = P.H;
  const hh = h * Math.max(H, 0.12) * 2.2 * (up ? 1 : 0.9);
  const base = (t) => (up ? P.top(t) * 0.88 : -P.bot(t) * 0.88);
  const sgn = up ? 1 : -1;
  const pts = [];
  const xa = P.xOf(t0), xb = P.xOf(Math.min(t1, 0.999));
  // leading edge rises from the front of the base to the peak
  pts.push([xa, base(t0)]);
  pts.push([xa - sweep - hh * 0.25, base(t0) + sgn * hh]);
  // outer edge
  const steps = 8;
  for (let i = 1; i <= steps; i++) {
    const f = i / steps;
    const t = t0 + (t1 - t0) * f;
    const hf = hh * (1 - f * (1 - trail)) * (0.92 + 0.08 * Math.sin(f * Math.PI));
    pts.push([P.xOf(Math.min(t, 0.999)) - sweep - hh * 0.25 * (1 - f), base(Math.min(t, 0.999)) + sgn * hf]);
  }
  pts.push([xb, base(Math.min(t1, 0.999))]);
  // base follows body (slightly inside it), back to the front
  for (let i = steps - 1; i >= 1; i--) {
    const t = t0 + (t1 - t0) * (i / steps);
    pts.push([P.xOf(t), base(t) - sgn * 0.004]);
  }
  if (!up) pts.reverse();
  return finFromOutline(pts);
}

function tailFin(sp, P) {
  const type = sp.shape.tail;
  if (type === 'none') return null;
  const x0 = P.xOf(1) + 0.012;
  const tf = Math.max(P.tf, 0.1);
  const pedY = P.top(1) * 0.95 + 0.004;
  const pedB = P.bot(1) * 0.95 + 0.004;
  const hT = Math.max(P.H, 0.14) * 0.46;
  const shape = new THREE.Shape();
  if (type === 'fork') {
    shape.moveTo(x0, pedY);
    shape.quadraticCurveTo(x0 - tf * 0.5, hT * 0.55, -0.5 - 0.01, hT);
    shape.quadraticCurveTo(x0 - tf * 0.65, hT * 0.25, x0 - tf * 0.5, 0);
    shape.quadraticCurveTo(x0 - tf * 0.65, -hT * 0.25, -0.5 - 0.01, -hT);
    shape.quadraticCurveTo(x0 - tf * 0.5, -hT * 0.55, x0, -pedB);
  } else if (type === 'round') {
    shape.moveTo(x0, pedY);
    shape.quadraticCurveTo(x0 - tf * 0.4, hT * 0.8, x0 - tf * 0.85, hT * 0.8);
    shape.quadraticCurveTo(-0.5 - tf * 0.2, 0, x0 - tf * 0.85, -hT * 0.8);
    shape.quadraticCurveTo(x0 - tf * 0.4, -hT * 0.8, x0, -pedB);
  } else if (type === 'hetero') {
    // sturgeon: long upper lobe continuing the body line
    shape.moveTo(x0 + 0.02, pedY);
    shape.lineTo(-0.5 - 0.02, hT * 0.85);
    shape.quadraticCurveTo(x0 - tf * 0.55, hT * 0.1, x0 - tf * 0.55, -hT * 0.25);
    shape.quadraticCurveTo(x0 - tf * 0.45, -hT * 0.75, x0 - tf * 0.25, -hT * 0.65);
    shape.lineTo(x0, -pedB);
  }
  shape.closePath();
  return new THREE.ShapeGeometry(shape, 8);
}

function pairedFin(P, t, size, yFrac, side, outward, droop) {
  const shape = new THREE.Shape();
  const L = size;
  shape.moveTo(0, 0);
  shape.quadraticCurveTo(-L * 0.45, L * 0.32, -L, L * 0.12);
  shape.quadraticCurveTo(-L * 0.7, -L * 0.2, 0, -L * 0.12);
  shape.closePath();
  const g = new THREE.ShapeGeometry(shape, 5);
  const x = P.xOf(t);
  const y = yFrac > 0 ? P.top(t) * yFrac : P.bot(t) * yFrac;
  const z = P.wid(t) * 0.9 * side;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2 - droop * side, outward * side, 0, 'XYZ'));
  // rotate the fin so it lies mostly flat, angled outwards and slightly down
  const rot = new THREE.Matrix4().makeRotationFromQuaternion(q);
  m.makeTranslation(x, y, z).multiply(rot);
  g.applyMatrix4(m);
  return g;
}

// --------------------------------------------------------------- texture
function paintSkin(sp, seed) {
  const rnd = mulberry32(seed);
  const W = 512, H = 256;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const col = sp.colors, pat = sp.pattern;

  const grad = g.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0.0, col.back);
  grad.addColorStop(0.28, col.back);
  grad.addColorStop(0.46, col.side);
  grad.addColorStop(0.62, col.side);
  grad.addColorStop(0.78, col.belly);
  grad.addColorStop(1.0, col.belly);
  g.fillStyle = grad;
  g.fillRect(0, 0, W, H);

  // soft lengthwise shading: darker head top, lighter mid-body
  const hg = g.createLinearGradient(0, 0, W, 0);
  hg.addColorStop(0, 'rgba(0,0,0,0.18)');
  hg.addColorStop(0.25, 'rgba(0,0,0,0)');
  hg.addColorStop(0.85, 'rgba(0,0,0,0)');
  hg.addColorStop(1, 'rgba(0,0,0,0.15)');
  g.fillStyle = hg;
  g.fillRect(0, 0, W, H);

  const blob = (x, y, rx, ry, color, alpha, rot = 0) => {
    g.save();
    g.globalAlpha = alpha;
    g.fillStyle = color;
    g.translate(x, y);
    g.rotate(rot);
    g.beginPath();
    const n = 9;
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = 0.75 + rnd() * 0.45;
      const px = Math.cos(a) * rx * r, py = Math.sin(a) * ry * r;
      if (i === 0) g.moveTo(px, py); else g.quadraticCurveTo(Math.cos(a - 0.35) * rx * 1.1, Math.sin(a - 0.35) * ry * 1.1, px, py);
    }
    g.closePath();
    g.fill();
    g.restore();
  };

  if (pat.tint) {
    const tg = g.createLinearGradient(0, H * 0.45, 0, H * 0.8);
    tg.addColorStop(0, 'rgba(0,0,0,0)');
    tg.addColorStop(0.5, pat.tint);
    tg.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalAlpha = 0.45;
    g.fillStyle = tg;
    g.fillRect(W * 0.15, H * 0.45, W * 0.8, H * 0.35);
    g.globalAlpha = 1;
  }

  switch (pat.type) {
    case 'bars': {
      const n = pat.count || 7;
      for (let i = 0; i < n; i++) {
        const x = W * (0.22 + (0.7 * (i + 0.5)) / n);
        g.save();
        g.globalAlpha = pat.alpha;
        g.fillStyle = pat.color;
        g.beginPath();
        const w = (W * 0.55) / n * (0.6 + rnd() * 0.3);
        if (pat.wavy) {
          g.moveTo(x - w / 2, H * 0.05);
          g.bezierCurveTo(x + w, H * 0.25, x - w, H * 0.45, x, H * 0.66);
          g.lineTo(x + w * 0.6, H * 0.66);
          g.bezierCurveTo(x, H * 0.45, x + w * 1.6, H * 0.25, x + w / 2, H * 0.05);
        } else {
          g.ellipse(x, H * 0.32, w / 2, H * 0.34, 0, 0, Math.PI * 2);
        }
        g.fill();
        g.restore();
      }
      break;
    }
    case 'stripe': {
      for (let x = W * 0.12; x < W * 0.98; x += 9) {
        blob(x, H * (0.47 + (rnd() - 0.5) * 0.04), 10 + rnd() * 8, H * (0.05 + rnd() * 0.05), pat.color, pat.alpha * (0.6 + rnd() * 0.4));
      }
      for (let i = 0; i < 25; i++) blob(W * (0.15 + rnd() * 0.8), H * (0.2 + rnd() * 0.22), 6, 5, pat.color, 0.25);
      break;
    }
    case 'spots': {
      if (pat.band) {
        const bg = g.createLinearGradient(0, H * 0.36, 0, H * 0.62);
        bg.addColorStop(0, 'rgba(0,0,0,0)');
        bg.addColorStop(0.5, pat.band);
        bg.addColorStop(1, 'rgba(0,0,0,0)');
        g.globalAlpha = 0.8;
        g.fillStyle = bg;
        g.fillRect(W * 0.06, H * 0.36, W * 0.94, H * 0.26);
        g.globalAlpha = 1;
      }
      const n = 220 * (pat.density || 1);
      for (let i = 0; i < n; i++) {
        const y = H * Math.pow(rnd(), 1.4) * 0.62;
        const r = 1.6 + rnd() * 2.6;
        g.globalAlpha = 0.85;
        g.fillStyle = pat.color;
        g.beginPath();
        g.arc(W * (0.08 + rnd() * 0.92), y, r, 0, Math.PI * 2);
        g.fill();
      }
      g.globalAlpha = 1;
      break;
    }
    case 'parr': {
      for (let i = 0; i < 9; i++) {
        const x = W * (0.2 + i * 0.085);
        blob(x, H * 0.5, W * 0.022, H * 0.1, pat.color, pat.alpha);
      }
      for (let i = 0; i < 70; i++) {
        g.globalAlpha = 0.7; g.fillStyle = pat.spots;
        g.beginPath(); g.arc(W * (0.15 + rnd() * 0.8), H * (0.08 + rnd() * 0.3), 1.5 + rnd() * 1.5, 0, Math.PI * 2); g.fill();
      }
      g.globalAlpha = 1;
      break;
    }
    case 'leopard': {
      for (let i = 0; i < 70; i++) {
        const x = W * (0.12 + rnd() * 0.86), y = H * (0.06 + rnd() * 0.66);
        const r = 6 + rnd() * 12;
        blob(x, y, r, r * (0.7 + rnd() * 0.5), pat.color, pat.alpha * (0.5 + rnd() * 0.5), rnd() * 3);
      }
      // dark streak through the eye
      g.globalAlpha = 0.7; g.strokeStyle = pat.color; g.lineWidth = 7;
      g.beginPath(); g.moveTo(0, H * 0.55); g.lineTo(W * 0.16, H * 0.32); g.stroke();
      g.globalAlpha = 1;
      break;
    }
    case 'mottle': {
      for (let i = 0; i < 90; i++) {
        blob(W * rnd(), H * (rnd() * 0.65), 8 + rnd() * 20, 6 + rnd() * 12, pat.color, pat.alpha * rnd());
      }
      break;
    }
    case 'blotch': {
      for (let row = 0; row < 2; row++) {
        for (let i = 0; i < 10; i++) {
          const x = W * (0.18 + i * 0.08 + rnd() * 0.02);
          const y = H * (row ? 0.62 : 0.4);
          blob(x, y, W * 0.028, H * (row ? 0.07 : 0.1), pat.color, pat.alpha, (rnd() - 0.5) * 0.8);
        }
      }
      g.globalAlpha = 0.6; g.strokeStyle = pat.color; g.lineWidth = 5;
      g.beginPath(); g.moveTo(W * 0.02, H * 0.5); g.lineTo(W * 0.15, H * 0.48); g.stroke();
      g.globalAlpha = 1;
      break;
    }
    case 'mackerel': {
      g.save();
      g.globalAlpha = pat.alpha;
      g.strokeStyle = pat.color;
      g.lineWidth = 3;
      for (let i = 0; i < 26; i++) {
        const x0 = W * (0.15 + i * 0.032);
        g.beginPath();
        g.moveTo(x0, 0);
        for (let y = 0; y < H * 0.4; y += 8) g.lineTo(x0 + Math.sin(y * 0.12 + i) * 7 + y * 0.12, y);
        g.stroke();
      }
      g.restore();
      break;
    }
    case 'koi': {
      for (let i = 0; i < 6; i++) {
        blob(W * (0.12 + rnd() * 0.75), H * (0.1 + rnd() * 0.35), W * (0.05 + rnd() * 0.07), H * (0.12 + rnd() * 0.15), pat.color, pat.alpha, rnd() * 2);
      }
      blob(W * 0.05, H * 0.2, W * 0.05, H * 0.2, pat.color, 0.9);
      break;
    }
    default: break;
  }

  if (pat.gillSpot) blob(W * 0.2, H * 0.42, W * 0.022, H * 0.08, pat.gillSpot, 0.95);

  // scales
  const sc = pat.scales !== undefined ? pat.scales : 0.8;
  if (sc > 0) {
    const s = 9 * sc + 3;
    g.lineWidth = 1;
    for (let y = 0; y < H * 0.85; y += s * 0.7) {
      const off = (Math.round(y / (s * 0.7)) % 2) * s * 0.5;
      for (let x = W * 0.18 + off; x < W; x += s) {
        g.strokeStyle = 'rgba(0,0,0,0.16)';
        g.beginPath(); g.arc(x, y, s * 0.55, Math.PI * 0.6, Math.PI * 1.4); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,0.10)';
        g.beginPath(); g.arc(x - 1.2, y, s * 0.55, Math.PI * 0.65, Math.PI * 1.05); g.stroke();
      }
    }
  }

  // lateral line
  if (sp.shape.tail !== 'none') {
    g.strokeStyle = 'rgba(30,30,30,0.35)';
    g.lineWidth = 1.5;
    g.beginPath();
    g.moveTo(W * 0.2, H * 0.4);
    g.quadraticCurveTo(W * 0.5, H * 0.44, W, H * 0.5);
    g.stroke();
  }

  // gill cover
  if (sp.shape.tail !== 'none') {
    g.strokeStyle = 'rgba(0,0,0,0.38)';
    g.lineWidth = 3;
    g.beginPath();
    g.ellipse(W * 0.04, H * 0.5, W * 0.13, H * 0.42, 0, -Math.PI * 0.42, Math.PI * 0.42);
    g.stroke();
  }

  // mouth line
  g.strokeStyle = 'rgba(20,10,10,0.75)';
  g.lineWidth = 2.5;
  g.beginPath();
  g.moveTo(0, H * 0.53);
  g.lineTo(W * (sp.bigMouth ? 0.11 : 0.04), H * (sp.bigMouth ? 0.6 : 0.56));
  g.stroke();

  // armour plates
  if (sp.scutes) {
    for (let x = W * 0.12; x < W; x += 16) {
      for (const y of [H * 0.06, H * 0.42, H * 0.86]) {
        g.fillStyle = 'rgba(230,230,215,0.55)';
        g.beginPath(); g.moveTo(x, y - 5); g.lineTo(x + 6, y); g.lineTo(x, y + 5); g.lineTo(x - 6, y); g.fill();
      }
    }
  }

  // fine speckle noise
  const img = g.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * 14;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  g.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Shared colour of the water the fish is in; set by the world every time of day change. */
export const WATER_TINT = { value: new THREE.Color('#2e5a5c') };

// ------------------------------------------------------- shader patch (swim)
export function patchSwim(material, uniforms) {
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWaterTint = WATER_TINT;
    shader.uniforms.uTintOn = uniforms.uTintOn;
    bindAqua(shader);
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAquaW;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvAquaW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vAquaW;\nuniform vec3 uWaterTint;\nuniform float uTintOn;' + AQUA_PARS)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nif (uTintOn > 1.5)' + AQUA_EMISSIVE)
      .replace('#include <dithering_fragment>', `#include <dithering_fragment>
        if (uTintOn > 0.5 && uTintOn < 1.5 && vAquaW.y < -0.02) {
          float k = 1.0 - exp(-(-vAquaW.y) * 1.1);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uWaterTint * 0.7, k * 0.85);
        }
        if (uTintOn > 1.5)` + AQUA_FOG);
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uAmp = uniforms.uAmp;
    shader.uniforms.uFreq = uniforms.uFreq;
    shader.uniforms.uEel = uniforms.uEel;
    shader.uniforms.uBend = uniforms.uBend;
    shader.uniforms.uVert = uniforms.uVert || { value: 0 };
    shader.vertexShader = 'uniform float uTime;\nuniform float uAmp;\nuniform float uFreq;\nuniform float uEel;\nuniform float uBend;\nuniform float uVert;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `vec3 transformed = vec3(position);
        float sw = clamp(0.5 - position.x, 0.0, 1.15);
        float ww = mix(sw * sw * 0.9 + 0.06 * sw, 0.12 + sw * 0.75, uEel);
        float kk = mix(5.2, 11.0, uEel);
        float wave = sin(uTime * uFreq - sw * kk) * uAmp * ww;
        transformed.z += wave * (1.0 - uVert) + uBend * sw * sw;
        transformed.y += wave * uVert * 1.3;
        transformed.x -= abs(uBend) * sw * sw * 0.15;`
      );
  };
  material.customProgramCacheKey = () => 'swim4';
}

// ------------------------------------------------------------ asset cache
const cache = new Map();

function buildSpeciesAssets(sp) {
  if (cache.has(sp.id)) return cache.get(sp.id);
  const P = makeProfile(sp);
  const body = buildBody(sp, P);

  const finGeos = [];
  const tail = sp.special === 'mermaid' ? null : tailFin(sp, P);
  if (tail) finGeos.push(tail);
  for (const f of sp.fins.dorsal || []) finGeos.push(medianFin(P, f, true));
  for (const f of sp.fins.anal || []) finGeos.push(medianFin(P, f, false));
  if (sp.fins.adipose) finGeos.push(medianFin(P, [0.8, 0.86, 0.05, 0.01, 0.4], true));
  if (sp.shape.flat || sp.special === 'mermaid') {
    // flatfish: no visible paired fins (mermaid: flukes are added as special parts)
  } else if (sp.shape.tail !== 'none') {
    const ps = Math.max(P.H, 0.12) * 0.55;
    for (const side of [1, -1]) {
      finGeos.push(pairedFin(P, sp.shape.flatHead ? 0.2 : 0.24, ps, -0.45, side, 0.55, 0.35));
      finGeos.push(pairedFin(P, 0.5, ps * 0.75, -0.85, side, 0.35, 0.6));
    }
  } else {
    // eel: small pectoral fins only
    for (const side of [1, -1]) finGeos.push(pairedFin(P, 0.12, 0.035, 0.0, side, 0.6, 0.2));
  }
  // make every fin two-sided by geometry so normals light both faces
  if (!finGeos.length) { // (mermaid) no fish fins: a speck hidden inside the body keeps the mesh valid
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0, 0.001, 0, 0, 0, 0.001, 0], 3));
    finGeos.push(g);
  }
  const fins = mergeGeometries(finGeos.map((g) => g.toNonIndexed ? g.toNonIndexed() : g), false);
  fins.computeVertexNormals();

  // eyes
  const tEye = sp.shape.tail === 'none' ? 0.035 : (sp.shape.snout ? 0.16 : 0.085);
  const eyeR = Math.min(Math.max(P.H * 0.12, 0.012), 0.032) * (sp.shape.flatHead ? 0.6 : 1);
  const eyeX = P.xOf(tEye);
  const eyeY = P.top(tEye) * (sp.shape.flatHead ? 0.55 : 0.28);
  const eyeZ = P.wid(tEye) * 0.82;
  const eyeGeos = [], pupilGeos = [];
  const eyeSpots = sp.shape.flat
    ? [[eyeX, P.top(tEye) * 0.35, 1], [eyeX - 0.035, -P.bot(tEye) * 0.05, 1]] // both eyes on the upper side
    : [[eyeX, eyeY, 1], [eyeX, eyeY, -1]];
  for (const [ex, ey, side] of eyeSpots) {
    const zz = sp.shape.flat ? P.wid(tEye) * 0.6 + eyeR * 0.3 : eyeZ;
    const e = new THREE.SphereGeometry(eyeR, 14, 10);
    e.scale(1, 1, 0.55);
    e.translate(ex, ey, zz * side);
    eyeGeos.push(e);
    const p = new THREE.SphereGeometry(eyeR * 0.58, 12, 8);
    p.scale(1, 1, 0.5);
    p.translate(ex, ey, (zz + eyeR * 0.35) * side);
    pupilGeos.push(p);
  }
  const eyes = mergeGeometries(eyeGeos);
  const pupils = mergeGeometries(pupilGeos);

  // barbels
  let barbels = null;
  if (sp.barbels) {
    const bg = [];
    const n = sp.barbels.n, L = sp.barbels.len;
    for (let i = 0; i < n; i++) {
      const side = i % 2 ? 1 : -1;
      const pair = Math.floor(i / 2);
      let p0, p1, p2, p3;
      if (sp.barbels.under) {
        const x = 0.5 - 0.06 - pair * 0.02;
        p0 = new THREE.Vector3(x, -P.bot(0.05) * 0.8, side * 0.01);
        p1 = new THREE.Vector3(x - 0.005, p0.y - L * 0.4, side * 0.012);
        p2 = new THREE.Vector3(x - 0.01, p0.y - L * 0.8, side * 0.014);
        p3 = new THREE.Vector3(x - 0.012, p0.y - L, side * 0.015);
      } else {
        const x = 0.5 - 0.01;
        const y = -P.bot(0.02) * 0.3 + pair * 0.01;
        p0 = new THREE.Vector3(x, y, side * P.wid(0.03) * 0.8);
        p1 = new THREE.Vector3(x + L * 0.15, y - L * 0.05, side * (P.wid(0.03) + L * 0.3));
        p2 = new THREE.Vector3(x - L * 0.25, y - L * 0.25, side * (P.wid(0.03) + L * 0.6));
        p3 = new THREE.Vector3(x - L * 0.7, y - L * 0.35 - pair * L * 0.1, side * (P.wid(0.03) + L * 0.55));
      }
      const curve = new THREE.CubicBezierCurve3(p0, p1, p2, p3);
      bg.push(new THREE.TubeGeometry(curve, 12, Math.max(0.0025, L * 0.025), 5, false));
    }
    barbels = mergeGeometries(bg);
  }

  // armour scutes (sturgeon)
  let scutes = null;
  if (sp.scutes) {
    const sg = [];
    for (let t = 0.12; t < 0.95; t += 0.045) {
      const x = P.xOf(t);
      const rows = [
        [0, P.top(t) * 0.98, 0, 0],
        [P.wid(t) * 0.92, P.top(t) * 0.05, 1, 1],
        [-P.wid(t) * 0.92, P.top(t) * 0.05, -1, 1],
      ];
      for (const [z, y, side, lateral] of rows) {
        const c = new THREE.ConeGeometry(0.008, 0.016, 4);
        if (lateral) c.rotateX(side * Math.PI / 2);
        c.translate(x, y, z);
        sg.push(c);
      }
    }
    scutes = mergeGeometries(sg);
  }

  const skin = paintSkin(sp, hashStr(sp.id));
  const sc = sp.pattern.scales !== undefined ? sp.pattern.scales : 0.8;
  const scaleNormal = normalMapFrom(scaleHeightCanvas(sc), 2.2, false);
  const assets = { P, body, fins, eyes, pupils, barbels, scutes, skin, scaleNormal };
  cache.set(sp.id, assets);
  return assets;
}

/** Creates a fish instance. The model is 1 unit long (+x = head) and scaled to its real length in metres. */
// ------------------------------------------------- synthesized creatures
// extra parts in the fish's own frame: x = nose (+0.5) to tail (-0.5), y up, z sideways
function specialMat(uniforms, opts) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.45, clearcoat: 0.3, side: THREE.DoubleSide, ...opts });
  patchSwim(m, uniforms);
  return m;
}
function ellipsoid(rx, ry, rz, seg = 20) {
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7));
  g.scale(rx, ry, rz);
  return g;
}
function addSpecial(sp, root, uniforms) {
  // parts are laid out in a scratch group, then their transforms are baked into the geometry: the swim
  // shader bends vertices by their own x, so they must be in the fish's frame to move with the body
  const inner = new THREE.Group();
  let parent = inner, offX = 0;
  const add = (geo, mat, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x - offX, y, z); parent.add(m); return m; };
  buildSpecialParts(sp, inner, uniforms, add, (g, ox) => { parent = g; offX = ox; });
  inner.updateMatrixWorld(true);
  const meshes = [];
  inner.traverse((o) => { if (o.isMesh) meshes.push(o); });
  for (const m of meshes) {
    const g = m.geometry.clone().applyMatrix4(m.matrixWorld);
    m.geometry.dispose();
    root.add(new THREE.Mesh(g, m.material));
  }
}
function buildSpecialParts(sp, inner, uniforms, add, setParent) {
  if (sp.special === 'unicorn') {
    // spiral crystal horn on the forehead, pointing forward and up
    const horn = new THREE.ConeGeometry(0.03, 0.34, 10, 12);
    const pos = horn.attributes.position;
    for (let i = 0; i < pos.count; i++) { // twist the cone
      const y = pos.getY(i), a = (y + 0.17) * 22, r = Math.hypot(pos.getX(i), pos.getZ(i)) * (1 + 0.18 * Math.sin(a * 2));
      const t = Math.atan2(pos.getZ(i), pos.getX(i)) + a * 0.3;
      pos.setXYZ(i, Math.cos(t) * r, y, Math.sin(t) * r);
    }
    horn.computeVertexNormals();
    const m = add(horn, specialMat(uniforms, { color: '#e8f8ff', emissive: '#8a6aff', emissiveIntensity: 0.45, roughness: 0.1, metalness: 0.2, iridescence: 1, iridescenceIOR: 1.8, transmission: 0.2 }), 0.5, 0.11, 0);
    m.rotation.z = -1.05;
    return;
  }
  if (sp.special === 'angel') {
    // two feathered wings from the shoulders, swept back and up
    const featherMat = specialMat(uniforms, { color: '#ffffff', emissive: '#fff0c0', emissiveIntensity: 0.25, roughness: 0.6, sheen: 1, sheenColor: new THREE.Color('#ffe8a0') });
    for (const side of [-1, 1]) {
      const wing = new THREE.Group();
      for (let k = 0; k < 7; k++) {
        const L = 0.2 + k * 0.045;
        const f = new THREE.Shape();
        f.moveTo(0, 0); f.quadraticCurveTo(L * 0.5, 0.035, L, 0.012); f.quadraticCurveTo(L * 0.55, -0.03, 0, 0);
        const g = new THREE.ShapeGeometry(f, 6);
        const fm = new THREE.Mesh(g, featherMat);
        fm.rotation.z = Math.PI - 0.15 - k * 0.12; // fan out backwards
        fm.position.set(-k * 0.008, k * 0.006, 0);
        wing.add(fm);
      }
      wing.position.set(0.12, 0.09, side * 0.06);
      wing.scale.setScalar(1.45);
      wing.rotation.x = side * -1.0; // raised away from the body
      wing.rotation.y = side * 0.15;
      inner.add(wing);
    }
    // golden halo above the head
    add(new THREE.TorusGeometry(0.07, 0.008, 8, 32), specialMat(uniforms, { color: '#ffd84a', emissive: '#ffb000', emissiveIntensity: 0.9, metalness: 0.8, roughness: 0.2 }), 0.33, 0.26, 0).rotation.x = Math.PI / 2;
    return;
  }
  if (sp.special === 'mermaid') buildMermaid(inner, uniforms, add, setParent);
}

// ------------------------------------------------------------- mermaid
const cr = (p0, p1, p2, p3, t) => 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
/** smooth body from cross sections [x, yc, ryTop, ryBot, rz] along +x (Catmull-Rom between them) */
function loft(secs, nLen = 48, nRad = 28) {
  const pos = [], idx = [];
  const S = secs.length;
  for (let i = 0; i <= nLen; i++) {
    const u = (i / nLen) * (S - 1);
    const k = Math.min(Math.floor(u), S - 2), t = u - k;
    const g = (j) => (q) => cr(secs[Math.max(0, k - 1)][j], secs[k][j], secs[k + 1][j], secs[Math.min(S - 1, k + 2)][j], q);
    const [x, yc, rt, rb, rz] = [0, 1, 2, 3, 4].map((j) => g(j)(t));
    for (let r = 0; r <= nRad; r++) {
      const a = (r / nRad) * Math.PI * 2;
      const sa = Math.sin(a);
      pos.push(x, yc + sa * (sa > 0 ? rt : rb), Math.cos(a) * rz);
    }
  }
  for (let i = 0; i < nLen; i++) for (let r = 0; r < nRad; r++) {
    const a = i * (nRad + 1) + r, b = a + nRad + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
/** tube through points whose radius follows rad(u), u = 0..1 along it */
function taperTube(points, rad, seg = 24, radial = 10) {
  const curve = new THREE.CatmullRomCurve3(points);
  const g = new THREE.TubeGeometry(curve, seg, 1, radial, false);
  const p = g.attributes.position, uv = g.attributes.uv, c = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const u = uv.getX(i);
    curve.getPoint(u, c);
    const r = rad(u);
    p.setXYZ(i, c.x + (p.getX(i) - c.x) * r, c.y + (p.getY(i) - c.y) * r, c.z + (p.getZ(i) - c.z) * r);
  }
  g.computeVertexNormals();
  return g;
}
function flukeTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 256, 0);
  gr.addColorStop(0, '#1aa8a0'); gr.addColorStop(0.55, '#5a8ae0'); gr.addColorStop(1, '#b080f0');
  x.fillStyle = gr; x.fillRect(0, 0, 256, 256);
  // fin rays fanning out from the root
  x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 1.6;
  for (let i = 0; i <= 26; i++) { x.beginPath(); x.moveTo(0, 128); x.lineTo(256, (i / 26) * 256); x.stroke(); }
  x.strokeStyle = 'rgba(20,40,80,.25)'; x.lineWidth = 0.8;
  for (let i = 0; i <= 26; i++) { x.beginPath(); x.moveTo(0, 128); x.lineTo(256, (i / 26) * 256 + 4); x.stroke(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
let _hairTex = null;
function hairTexture() {
  // fine strands running pole to pole: on a sphere they fan out from the crown like combed hair
  if (_hairTex) return _hairTex;
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#6e2012'; g.fillRect(0, 0, 512, 128);
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const shades = ['#8e2c16', '#a83a1c', '#c24e24', '#5a180c', '#b4461e', '#d8683a'];
  for (let i = 0; i < 900; i++) {
    const x = rnd() * 512, w = 0.6 + rnd() * 1.6;
    g.strokeStyle = shades[(rnd() * shades.length) | 0];
    g.globalAlpha = 0.35 + rnd() * 0.5;
    g.lineWidth = w;
    g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + (rnd() - 0.5) * 8, 40, x + (rnd() - 0.5) * 8, 90, x + (rnd() - 0.5) * 6, 128); g.stroke();
  }
  _hairTex = new THREE.CanvasTexture(c);
  _hairTex.colorSpace = THREE.SRGBColorSpace;
  _hairTex.wrapS = THREE.RepeatWrapping;
  return _hairTex;
}

function buildMermaid(inner, uniforms, add, setParent) {
  const M = (o) => specialMat(uniforms, o);
  const skin = M({ color: '#ecc2a4', roughness: 0.48, clearcoat: 0.18, clearcoatRoughness: 0.5, sheen: 0.6, sheenColor: new THREE.Color('#ffc8b4'), sheenRoughness: 0.5 });
  const hairCols = ['#7a2414', '#9a3018', '#b8441e', '#6a1c10'].map((c) => M({ color: c, roughness: 0.38, clearcoat: 0.5, clearcoatRoughness: 0.3, sheen: 1, sheenColor: new THREE.Color('#ff9a6a') }));
  const scaleM = M({ color: '#1fa89a', roughness: 0.25, metalness: 0.55, iridescence: 0.9, iridescenceIOR: 1.7, clearcoat: 0.8 });
  const shellM = M({ color: '#f2c8e0', roughness: 0.3, metalness: 0.15, iridescence: 1, iridescenceIOR: 1.8, clearcoat: 1 });
  const pearlM = M({ color: '#fbf6f0', roughness: 0.15, metalness: 0.1, iridescence: 1, clearcoat: 1 });

  // --- horizontal flukes on the tail end (fish frame), translucent with fin rays
  const flukeM = M({ map: flukeTexture(), transparent: true, opacity: 0.88, roughness: 0.35, clearcoat: 0.6, depthWrite: false });
  for (const s of [1, -1]) {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0);
    sh.bezierCurveTo(0.06, 0.05 * s, 0.16, 0.2 * s, 0.3, 0.3 * s);
    sh.bezierCurveTo(0.27, 0.2 * s, 0.24, 0.12 * s, 0.26, 0.06 * s);
    sh.bezierCurveTo(0.2, 0.05 * s, 0.12, 0.02 * s, 0.1, 0);
    const g = new THREE.ShapeGeometry(sh, 16);
    // uv across the fan for the ray texture
    const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, Math.hypot(p.getX(i), p.getY(i)) / 0.42, 0.5 + Math.atan2(p.getY(i), p.getX(i)) / 2.2);
    g.rotateX(Math.PI / 2); // lie flat: shape y becomes z
    g.rotateZ(Math.PI); // point backwards
    g.scale(1.45, 1, 1.45);
    g.translate(-0.46, 0, 0);
    add(g, flukeM);
  }
  // small trailing frills on the hips
  for (const s of [1, -1]) {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0); sh.quadraticCurveTo(-0.06, 0.07, -0.16, 0.05); sh.quadraticCurveTo(-0.08, 0.02, -0.05, -0.01);
    const g = new THREE.ShapeGeometry(sh, 8);
    g.rotateX(s * 1.25);
    g.translate(0.3, -0.03, s * 0.08);
    add(g, flukeM);
  }

  // --- human half, laid out about the hips and scaled to the tail
  const up = new THREE.Group();
  up.position.set(0.4, 0, 0);
  up.scale.setScalar(1.6);
  inner.add(up);
  setParent(up, 0);
  // torso: hips -> waist -> ribs -> chest -> shoulders -> neck  [x, yc, top, bottom, side]
  const torso = [
    [-0.34, 0.0, 0.03, 0.03, 0.038],
    [-0.27, 0.0, 0.037, 0.037, 0.047],
    [-0.2, 0.0, 0.043, 0.043, 0.055],
    [-0.13, 0.0, 0.051, 0.052, 0.067],
    [-0.07, 0.0, 0.058, 0.058, 0.08],
    [-0.02, 0.0, 0.064, 0.066, 0.095],
    [0.03, 0.002, 0.06, 0.062, 0.088],
    [0.075, 0.004, 0.052, 0.054, 0.072],
    [0.12, 0.006, 0.056, 0.06, 0.08],
    [0.17, 0.008, 0.062, 0.066, 0.09],
    [0.215, 0.01, 0.06, 0.06, 0.1],
    [0.25, 0.014, 0.05, 0.048, 0.106],
    [0.275, 0.02, 0.032, 0.03, 0.06],
    [0.3, 0.026, 0.021, 0.021, 0.022],
    [0.335, 0.032, 0.02, 0.02, 0.02],
  ];
  add(loft(torso.slice(0, 8)), scaleM); // scaled hips flowing smoothly into the tail
  add(loft(torso.slice(6)), skin);
  // a fringe of overlapping scales where tail meets skin
  const scaleG = new THREE.CircleGeometry(0.016, 10, -Math.PI / 2, Math.PI);
  for (let row = 0; row < 2; row++) {
    const x0 = 0.045 + row * 0.012, n = 16;
    for (let i = 0; i < n; i++) {
      const a = ((i + row * 0.5) / n) * Math.PI * 2;
      const ry = Math.sin(a) > 0 ? 0.059 : 0.061, rz = 0.084;
      const nrm = new THREE.Vector3(0, Math.sin(a) / ry, Math.cos(a) / rz).normalize();
      const tan = new THREE.Vector3().crossVectors(nrm, new THREE.Vector3(1, 0, 0)).normalize();
      const g = scaleG.clone().applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(1, 0, 0), tan, nrm));
      g.translate(x0 - row * 0.012, 0.003 + Math.sin(a) * (ry + 0.002), Math.cos(a) * (rz + 0.002));
      add(g, scaleM);
    }
  }
  // shoulders, collarbones
  for (const s of [1, -1]) add(new THREE.SphereGeometry(0.023, 16, 12), skin, 0.245, 0.006, s * 0.1);
  // seashell top with ridges, and a string of pearls around the ribs
  for (const s of [1, -1]) {
    const g = new THREE.SphereGeometry(0.034, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const ang = Math.atan2(p.getZ(i), p.getX(i));
      const k = 1 + 0.07 * Math.abs(Math.sin(ang * 6));
      p.setXYZ(i, p.getX(i) * k, p.getY(i) * 0.75, p.getZ(i) * k);
    }
    g.computeVertexNormals();
    g.rotateX(Math.PI); // open side towards the body
    add(g, shellM, 0.185, -0.058, s * 0.04);
  }
  const ring = [];
  for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI * 2; ring.push(new THREE.Vector3(0.19, 0.008 + Math.sin(a) * 0.066, Math.cos(a) * 0.093)); }
  add(taperTube(ring, () => 0.0035, 48, 6), pearlM);
  // belly button
  add(new THREE.SphereGeometry(0.004, 8, 6), M({ color: '#c8907a' }), 0.07, -0.055, 0);

  // --- arms: one reaching forward past the head, one resting along the side
  const arm = (pts, side) => {
    add(taperTube(pts, (u) => (u < 0.45 ? 0.0175 - u * 0.011 : u < 0.55 ? 0.0126 : 0.0134 - (u - 0.55) * 0.009), 32, 12), skin);
    // hand: palm + thumb + fingers, along the last segment
    const a = pts[pts.length - 2], b = pts[pts.length - 1];
    const dir = new THREE.Vector3().subVectors(b, a).normalize();
    const hand = new THREE.Group();
    hand.position.copy(b);
    hand.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
    const palm = new THREE.Mesh(ellipsoid(0.022, 0.007, 0.016, 14), skin);
    palm.position.x = 0.012;
    hand.add(palm);
    for (let f = 0; f < 4; f++) {
      const fg = new THREE.CapsuleGeometry(0.0032, 0.024 - Math.abs(f - 1.5) * 0.003, 3, 6);
      fg.rotateZ(-Math.PI / 2);
      const fm = new THREE.Mesh(fg, skin);
      fm.position.set(0.042, -0.002, (f - 1.5) * 0.0075);
      fm.rotation.y = (f - 1.5) * 0.08;
      hand.add(fm);
    }
    const th = new THREE.Mesh(new THREE.CapsuleGeometry(0.0038, 0.016, 3, 6), skin);
    th.rotation.z = -Math.PI / 2; th.rotation.y = side * 0.7;
    th.position.set(0.016, -0.002, side * 0.017);
    hand.add(th);
    hand.updateMatrixWorld(true);
    up.add(hand);
  };
  arm([new THREE.Vector3(0.245, -0.004, 0.1), new THREE.Vector3(0.31, -0.03, 0.125), new THREE.Vector3(0.375, -0.052, 0.115), new THREE.Vector3(0.435, -0.06, 0.09), new THREE.Vector3(0.475, -0.058, 0.078)], 1);
  arm([new THREE.Vector3(0.245, 0.0, -0.1), new THREE.Vector3(0.18, -0.03, -0.12), new THREE.Vector3(0.11, -0.05, -0.115), new THREE.Vector3(0.05, -0.052, -0.1), new THREE.Vector3(0.015, -0.05, -0.092)], -1);

  // --- head, lifted to look ahead
  const H = new THREE.Group();
  H.position.set(0.37, 0.046, 0);
  H.rotation.z = 0.28;
  up.add(H);
  setParent(H, 0);
  // one smooth sculpted head: a sphere pushed into skull, jaw and chin, with the face modelled into it
  const HC = new THREE.Vector3(-0.004, 0.004, 0), HR = new THREE.Vector3(0.054, 0.064, 0.046);
  const headG = new THREE.SphereGeometry(1, 200, 150);
  const hp = headG.attributes.position;
  const hcol = new Float32Array(hp.count * 3);
  const skinC = new THREE.Color('#f3cdb2'), lipC = new THREE.Color('#d05868'), blushC = new THREE.Color('#f2a08e'), lidC = new THREE.Color('#c99a8a');
  const g2 = (Y, Z, y0, z0, sy, sz) => Math.exp(-(((Y - y0) / sy) ** 2) - (((Z - z0) / sz) ** 2));
  const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const spow = (v, e) => Math.sign(v) * Math.abs(v) ** e;
  const tmpC = new THREE.Color();
  for (let i = 0; i < hp.count; i++) {
    const nx = hp.getX(i), ny = hp.getY(i), nz = hp.getZ(i);
    const front = ss(-0.1, 0.5, nx);
    let x = spow(nx, 1 - front * (ny < 0 ? 0.45 : 0.25)) * HR.x, y = ny * HR.y, z = spow(nz, 0.9) * HR.z;
    const low = ss(0.0, -0.95, ny); // lower face narrows into a soft jaw and small chin
    z *= 1 - 0.46 * low * (0.6 + 0.4 * front);
    x *= 1 - low * (nx > 0 ? 0.06 : 0.42);
    const Y = y, Z = z, wf = ss(0.35, 0.85, nx);
    let dx = 0;
    const sock = g2(Y, Z, 0.001, 0.019, 0.008, 0.011) + g2(Y, Z, 0.001, -0.019, 0.008, 0.011);
    dx -= 0.0042 * sock; // eye sockets
    dx += 0.0016 * (g2(Y, Z, 0.012, 0.02, 0.005, 0.013) + g2(Y, Z, 0.012, -0.02, 0.005, 0.013)); // brow bone
    const t = Math.min(1, Math.max(0, (0.006 - Y) / 0.032));
    dx += (0.001 + 0.0062 * t ** 1.7) * Math.exp(-((Z / (0.0034 + 0.0026 * t)) ** 2)) * ss(0.01, 0.0, Y) * ss(-0.034, -0.027, Y); // nose bridge
    dx += 0.0028 * g2(Y, Z, -0.0245, 0, 0.004, 0.0045); // nose tip
    dx += 0.0012 * (g2(Y, Z, -0.027, 0.0055, 0.0026, 0.0026) + g2(Y, Z, -0.027, -0.0055, 0.0026, 0.0026)); // nostril wings
    dx -= 0.0004 * g2(Y, Z, -0.031, 0, 0.0022, 0.01); // under the nose
    const lipU = g2(Y, Z, -0.0372, 0, 0.0029, 0.0108) + 0.35 * (g2(Y, Z, -0.0352, 0.0028, 0.0018, 0.0025) + g2(Y, Z, -0.0352, -0.0028, 0.0018, 0.0025));
    const lipL = g2(Y, Z, -0.0432, 0, 0.0034, 0.0095);
    dx += 0.0031 * lipU + 0.0032 * lipL;
    dx -= 0.0028 * g2(Y, Z, -0.0402, 0, 0.0008, 0.0112); // parting of the lips
    dx -= 0.001 * (g2(Y, Z, -0.0402, 0.0105, 0.0018, 0.0018) + g2(Y, Z, -0.0402, -0.0105, 0.0018, 0.0018)); // mouth corners
    dx -= 0.0011 * g2(Y, Z, -0.048, 0, 0.0024, 0.008);
    dx += 0.0026 * g2(Y, Z, -0.0545, 0, 0.0055, 0.011); // chin
    dx += 0.0024 * (g2(Y, Z, -0.008, 0.027, 0.01, 0.01) + g2(Y, Z, -0.008, -0.027, 0.01, 0.01)); // cheekbones
    hp.setXYZ(i, x + dx * wf + HC.x, y + HC.y, z + HC.z);
    // pigment: lips, a little blush, warmer eyelids
    const lipMask = Math.min(1, ss(0.25, 0.75, lipU) + ss(0.25, 0.75, lipL)) * wf;
    const blush = (g2(Y, Z, -0.016, 0.026, 0.011, 0.012) + g2(Y, Z, -0.016, -0.026, 0.011, 0.012)) * wf;
    tmpC.copy(skinC).lerp(blushC, Math.min(1, blush) * 0.4).lerp(lidC, Math.min(1, sock) * 0.3 * wf).lerp(lipC, lipMask);
    hcol[i * 3] = tmpC.r; hcol[i * 3 + 1] = tmpC.g; hcol[i * 3 + 2] = tmpC.b;
  }
  headG.setAttribute('color', new THREE.BufferAttribute(hcol, 3));
  headG.computeVertexNormals();
  const faceM = M({ color: '#ffffff', vertexColors: true, roughness: 0.46, clearcoat: 0.2, clearcoatRoughness: 0.45, sheen: 0.6, sheenColor: new THREE.Color('#ffc8b4'), sheenRoughness: 0.5 });
  add(headG, faceM, 0, 0, 0);
  // the face surface's forward extent at a point (to seat eyes and brows on it)
  const surfX = (Yw, Zw) => {
    let best = -1;
    for (let i = 0; i < hp.count; i++) {
      if (hp.getX(i) < 0) continue;
      const d = (hp.getY(i) - Yw) ** 2 + (hp.getZ(i) - Zw) ** 2;
      if (d < 0.0016 ** 2 && hp.getX(i) > best) best = hp.getX(i);
    }
    return best;
  };
  // eyes: eyeball, iris and pupil caps, a catchlight, almond lids and lashes
  const white = M({ color: '#fbf8f4', roughness: 0.12, clearcoat: 1 });
  const iris = M({ color: '#2a8a8e', roughness: 0.18, clearcoat: 1, metalness: 0.05 });
  const irisRim = M({ color: '#14444a', roughness: 0.2, clearcoat: 1 });
  const pupil = M({ color: '#06080a', roughness: 0.08, clearcoat: 1 });
  const glint = M({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 1.2, roughness: 0.1 });
  const lash = M({ color: '#241010', roughness: 0.6 });
  const lidM = M({ color: '#ecbfa6', roughness: 0.5, sheen: 0.6, sheenColor: new THREE.Color('#ffc8b4') });
  const brow = M({ color: '#6a2414', roughness: 0.8 });
  const cap = (r, theta, axisRotZ) => { const g = new THREE.SphereGeometry(r, 32, 12, 0, Math.PI * 2, 0, theta); g.rotateZ(axisRotZ); return g; };
  const ER = 0.0112;
  for (const s of [1, -1]) {
    const ez = s * 0.0185, ey = HC.y + 0.0012;
    const ex = surfX(ey, ez) - 0.0068;
    const look = (g) => { g.rotateY(-s * 0.06); return g; }; // a hint of outward gaze
    add(new THREE.SphereGeometry(ER, 28, 20), white, ex, ey, ez);
    add(look(cap(ER * 1.004, 0.62, -Math.PI / 2)), irisRim, ex, ey, ez);
    add(look(cap(ER * 1.008, 0.54, -Math.PI / 2)), iris, ex, ey, ez);
    add(look(cap(ER * 1.012, 0.24, -Math.PI / 2)), pupil, ex, ey, ez);
    add(new THREE.SphereGeometry(0.0013, 8, 6), glint, ex + ER * 0.93, ey + 0.0032, ez + s * 0.0018);
    // upper lid covers the top third, lower lid a sliver: an almond opening
    const upRot = -0.22, loRot = Math.PI + 0.3;
    add(cap(ER * 1.1, 1.0, upRot), lidM, ex, ey, ez);
    add(cap(ER * 1.07, 0.95, loRot), lidM, ex, ey, ez);
    // lash line along the upper lid edge, thicker and flicked at the outer corner
    const edge = (th, rotZ, r, n, ph0, ph1) => {
      const pts = [];
      for (let i = 0; i <= n; i++) {
        const ph = ph0 + (ph1 - ph0) * (i / n);
        const v = new THREE.Vector3(Math.sin(th) * Math.cos(ph) * r, Math.cos(th) * r, Math.sin(th) * Math.sin(ph) * r);
        v.applyAxisAngle(new THREE.Vector3(0, 0, 1), rotZ);
        pts.push(v.add(new THREE.Vector3(ex, ey, ez)));
      }
      return pts;
    };
    const up = edge(1.0, upRot, ER * 1.12, 16, -1.35, 1.35);
    if (s < 0) up.reverse(); // run inner corner -> outer corner
    const outer = up[up.length - 1].clone();
    up.push(outer.clone().add(new THREE.Vector3(-0.001, 0.0018, s * 0.0028)));
    add(taperTube(up, (u) => 0.0003 + 0.00075 * Math.sin(Math.min(1, u * 1.15) * Math.PI * 0.85), 40, 6), lash);
    const lo = edge(0.95, loRot, ER * 1.08, 12, -1.1, 1.1);
    add(taperTube(lo, (u) => 0.00025 + 0.00025 * Math.sin(u * Math.PI), 24, 5), lash);
    // eyebrow: a soft arch sitting on the brow bone
    const bp = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10, zz = s * (0.0085 + u * 0.026);
      const yy = HC.y + 0.0142 + Math.sin(Math.min(1, u * 1.2) * Math.PI * 0.85) * 0.0036 - u * 0.0022;
      bp.push(new THREE.Vector3(surfX(yy, zz) + 0.0004, yy, zz));
    }
    add(taperTube(bp, (u) => 0.0009 * (1 - u * 0.7) * Math.min(1, 0.55 + u * 3), 30, 6), brow);
  }
  // hair: a cap over the scalp and long strands flowing back over the shoulders and down the back
  add(ellipsoid(0.058, 0.064, 0.052, 40), M({ map: hairTexture(), roughness: 0.55, sheen: 1, sheenColor: new THREE.Color('#ff9a6a') }), -0.016, 0.012, 0);
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  // side-swept front locks: from a parting on top, over the hairline and temples, back past the ears
  const capC = new THREE.Vector3(-0.016, 0.012, 0), capR = new THREE.Vector3(0.058, 0.064, 0.052);
  const crC = HC, crR = new THREE.Vector3(0.056, 0.064, 0.048), O = new THREE.Vector3(-0.008, 0.008, 0);
  const proj = (p, c, r, lift) => p.clone().sub(c).divide(r).normalize().multiplyScalar(1 + lift).multiply(r).add(c);
  const onCap = (p, lift) => { const a = proj(p, capC, capR, lift), b = proj(p, crC, crR, lift); return a.distanceTo(O) > b.distanceTo(O) ? a : b; };
  for (let k = 0; k < 96; k++) {
    const s = k % 2 ? 1 : -1, f = rnd(), lift = 0.03 + rnd() * 0.03;
    const a = new THREE.Vector3(0.03 - f * 0.05, 0.075, s * 0.003);
    const w = rnd(), q = rnd();
    const b = new THREE.Vector3(0.056 - f * 0.012, 0.032 + f * 0.016, s * (0.006 + f * 0.03));
    const c = new THREE.Vector3(0.026 - w * 0.04, -0.02 + w * 0.045, s * (0.05 + q * 0.012));
    const d = new THREE.Vector3(-0.02 - w * 0.045, -0.06 + w * 0.05, s * (0.04 + q * 0.015));
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const u = i / 12, v = u * 3, j = Math.min(2, Math.floor(v)), t = v - j;
      const P = [a, b, c, d];
      pts.push(onCap(P[j].clone().lerp(P[j + 1], t * t * (3 - 2 * t)), lift));
    }
    add(taperTube(pts, (u) => 0.0036 * (1 - u * 0.6), 24, 5), hairCols[k % hairCols.length]);
  }
  // crown: strands combed from the parting back over the top of the head
  for (let k = 0; k < 80; k++) {
    const s = k % 2 ? 1 : -1, f = rnd(), w = rnd(), lift = 0.03 + rnd() * 0.04;
    const P = [new THREE.Vector3(0.04 - f * 0.07, 0.075, s * 0.003), new THREE.Vector3(-0.015 - f * 0.02, 0.072, s * (0.01 + w * 0.04)), new THREE.Vector3(-0.07, 0.025, s * (0.012 + w * 0.04)), new THREE.Vector3(-0.08, -0.025, s * (0.01 + w * 0.035))];
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const u = i / 12, v = u * 3, j = Math.min(2, Math.floor(v)), t = v - j;
      pts.push(onCap(P[j].clone().lerp(P[j + 1], t * t * (3 - 2 * t)), lift));
    }
    add(taperTube(pts, () => 0.0036, 24, 5), hairCols[k % hairCols.length]);
  }
  setParent(up, 0);
  // the back's surface (top of the torso cross sections), so strands lie on it
  const secAt = (x) => {
    if (x <= torso[0][0]) return torso[0];
    for (let i = 0; i < torso.length - 1; i++) {
      const a = torso[i], b = torso[i + 1];
      if (x <= b[0]) { const t = (x - a[0]) / (b[0] - a[0]); return a.map((v, j) => v + (b[j] - v) * t); }
    }
    return torso[torso.length - 1];
  };
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  for (let k = 0; k < 120; k++) {
    // root on the back and top of the scalp (head frame), carried into the body frame
    const th = (rnd() - 0.5) * 2.8, ph = 0.2 + rnd() * 1.45;
    const root = new THREE.Vector3(-Math.cos(ph) * 0.052 + 0.008, Math.sin(ph) * 0.06 + 0.012, Math.sin(th) * 0.05 * Math.sin(ph + 0.3));
    root.applyEuler(H.rotation).add(H.position);
    const len = 0.24 + rnd() * 0.16, layer = rnd();
    const zEnd = root.z * 1.9 + (rnd() - 0.5) * 0.03;
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const u = i / 10;
      const x = root.x - u * len;
      const sec = secAt(x);
      let z = root.z + (zEnd - root.z) * smooth(0, 0.6, u) + Math.sin(u * 6 + k) * 0.006 * u;
      const rz = sec[4] * 1.04;
      z = Math.max(-rz * 0.97, Math.min(rz * 0.97, z));
      const ySurf = sec[1] + sec[2] * Math.sqrt(Math.max(0, 1 - (z / rz) ** 2)) + 0.005 + layer * 0.006;
      const y = root.y + (ySurf - root.y) * smooth(0, 0.42, u) + Math.sin(u * 9 + k * 0.7) * 0.003;
      pts.push(new THREE.Vector3(x, y, z));
    }
    add(taperTube(pts, (u) => 0.0068 * (1 - u * 0.8), 30, 6), hairCols[k % hairCols.length]);
  }
  // a pearl hair pin
  add(new THREE.SphereGeometry(0.009, 14, 10), pearlM, 0.35, 0.115, 0.04);
}

export function createFish(sp, lengthCm) {
  const A = buildSpeciesAssets(sp);
  const uniforms = {
    uTime: { value: Math.random() * 10 },
    uAmp: { value: 0.05 },
    uFreq: { value: 7 },
    uEel: { value: sp.swimEel || 0 },
    uVert: { value: sp.special === 'mermaid' ? 1 : 0 }, // mermaids kick up and down like dolphins
    uBend: { value: 0 },
    uTintOn: { value: 1 },
  };
  // wet, slimy skin: clear coat over the pigment, scale relief, thin-film sheen on silvery fish
  const bodyMat = new THREE.MeshPhysicalMaterial({
    map: A.skin,
    normalMap: A.scaleNormal,
    normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: sp.metallic ? 0.32 : 0.5,
    metalness: sp.metallic ? 0.5 : 0.08,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
    iridescence: sp.metallic ? 0.55 : 0.12,
    iridescenceIOR: 1.6,
    iridescenceThicknessRange: [180, 520],
    sheen: 0.2,
    sheenColor: new THREE.Color(sp.colors.belly),
    side: THREE.DoubleSide,
  });
  const finMat = new THREE.MeshPhysicalMaterial({
    color: sp.colors.fin,
    clearcoat: 0.5,
    clearcoatRoughness: 0.2,
    roughness: 0.45,
    metalness: 0.0,
    transparent: true,
    opacity: 0.82,
    side: THREE.DoubleSide,
    depthWrite: true,
  });
  const eyeMat = new THREE.MeshPhysicalMaterial({ color: sp.id === 'koi' ? '#f8e0a0' : '#d8b84a', roughness: 0.15, metalness: 0.35, clearcoat: 1, clearcoatRoughness: 0.02 });
  const pupilMat = new THREE.MeshPhysicalMaterial({ color: '#030303', roughness: 0.05, metalness: 0.0, clearcoat: 1, clearcoatRoughness: 0.0 });
  for (const m of [bodyMat, finMat, eyeMat, pupilMat]) patchSwim(m, uniforms);

  const group = new THREE.Group();
  const inner = new THREE.Group(); // allows pitch/roll separate from heading
  group.add(inner);
  const bodyMesh = new THREE.Mesh(A.body, bodyMat);
  bodyMesh.castShadow = true;
  inner.add(bodyMesh);
  inner.add(new THREE.Mesh(A.fins, finMat));
  if (sp.special !== 'mermaid') {
    inner.add(new THREE.Mesh(A.eyes, eyeMat));
    inner.add(new THREE.Mesh(A.pupils, pupilMat));
  }
  if (sp.special) addSpecial(sp, inner, uniforms);
  if (A.barbels) {
    const bm = new THREE.MeshStandardMaterial({ color: sp.colors.fin, roughness: 0.7 });
    patchSwim(bm, uniforms);
    inner.add(new THREE.Mesh(A.barbels, bm));
  }
  if (A.scutes) {
    const sm = new THREE.MeshStandardMaterial({ color: '#cfcab6', roughness: 0.5 });
    patchSwim(sm, uniforms);
    inner.add(new THREE.Mesh(A.scutes, sm));
  }
  const lenM = lengthCm / 100;
  group.scale.setScalar(lenM);
  group.userData = { sp, lengthCm, uniforms };
  // flatfish swim lying on their blind side, and are shown with the eyed side to the viewer
  const restRotX = sp.shape.flat ? -Math.PI / 2 : 0;
  const showRotX = sp.shape.flat ? Math.PI : 0;
  inner.rotation.x = restRotX;
  return { group, inner, uniforms, sp, lengthCm, lenM, restRotX, showRotX };
}

export function disposeFish(f) {
  f.group.traverse((o) => { if (o.material) o.material.dispose(); });
}
