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
    shader.vertexShader = 'uniform float uTime;\nuniform float uAmp;\nuniform float uFreq;\nuniform float uEel;\nuniform float uBend;\n' +
      shader.vertexShader.replace(
        '#include <begin_vertex>',
        `vec3 transformed = vec3(position);
        float sw = clamp(0.5 - position.x, 0.0, 1.15);
        float ww = mix(sw * sw * 0.9 + 0.06 * sw, 0.12 + sw * 0.75, uEel);
        float kk = mix(5.2, 11.0, uEel);
        transformed.z += sin(uTime * uFreq - sw * kk) * uAmp * ww + uBend * sw * sw;
        transformed.x -= abs(uBend) * sw * sw * 0.15;`
      );
  };
  material.customProgramCacheKey = () => 'swim3';
}

// ------------------------------------------------------------ asset cache
const cache = new Map();

function buildSpeciesAssets(sp) {
  if (cache.has(sp.id)) return cache.get(sp.id);
  const P = makeProfile(sp);
  const body = buildBody(sp, P);

  const finGeos = [];
  const tail = tailFin(sp, P);
  if (tail) finGeos.push(tail);
  for (const f of sp.fins.dorsal || []) finGeos.push(medianFin(P, f, true));
  for (const f of sp.fins.anal || []) finGeos.push(medianFin(P, f, false));
  if (sp.fins.adipose) finGeos.push(medianFin(P, [0.8, 0.86, 0.05, 0.01, 0.4], true));
  if (sp.shape.flat) {
    // flatfish: no visible paired fins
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
export function createFish(sp, lengthCm) {
  const A = buildSpeciesAssets(sp);
  const uniforms = {
    uTime: { value: Math.random() * 10 },
    uAmp: { value: 0.05 },
    uFreq: { value: 7 },
    uEel: { value: sp.swimEel || 0 },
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
  inner.add(new THREE.Mesh(A.eyes, eyeMat));
  inner.add(new THREE.Mesh(A.pupils, pupilMat));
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
