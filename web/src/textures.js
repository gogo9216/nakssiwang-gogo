// Procedural textures: detail noise, normal maps, billboard trees, lens flare sprites.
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

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

/** Tileable multi-octave value noise as a grayscale canvas. */
export function noiseCanvas(size = 256, seed = 1, octaves = 5, base = 4) {
  const r = rng(seed);
  const c = canvas(size, size);
  const g = c.getContext('2d');
  const img = g.createImageData(size, size);
  const acc = new Float32Array(size * size);
  let amp = 1, total = 0;
  for (let o = 0; o < octaves; o++) {
    const cells = base << o;
    const grid = new Float32Array(cells * cells);
    for (let i = 0; i < grid.length; i++) grid[i] = r();
    for (let y = 0; y < size; y++) {
      const gy = (y / size) * cells, y0 = Math.floor(gy), fy = gy - y0;
      const sy = fy * fy * (3 - 2 * fy);
      for (let x = 0; x < size; x++) {
        const gx = (x / size) * cells, x0 = Math.floor(gx), fx = gx - x0;
        const sx = fx * fx * (3 - 2 * fx);
        const a = grid[(y0 % cells) * cells + (x0 % cells)], b = grid[(y0 % cells) * cells + ((x0 + 1) % cells)];
        const cc = grid[((y0 + 1) % cells) * cells + (x0 % cells)], d = grid[((y0 + 1) % cells) * cells + ((x0 + 1) % cells)];
        acc[y * size + x] += amp * (a + (b - a) * sx + (cc - a) * sy + (a - b - cc + d) * sx * sy);
      }
    }
    total += amp;
    amp *= 0.5;
  }
  for (let i = 0; i < acc.length; i++) {
    const v = Math.round((acc[i] / total) * 255);
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return c;
}

/** Converts a grayscale height canvas into a tangent-space normal map texture. */
export function normalMapFrom(src, strength = 2, wrap = true) {
  const w = src.width, h = src.height;
  const sd = src.getContext('2d').getImageData(0, 0, w, h).data;
  const c = canvas(w, h);
  const g = c.getContext('2d');
  const img = g.createImageData(w, h);
  const H = (x, y) => {
    if (wrap) { x = (x + w) % w; y = (y + h) % h; } else { x = Math.min(w - 1, Math.max(0, x)); y = Math.min(h - 1, Math.max(0, y)); }
    return sd[(y * w + x) * 4] / 255;
  };
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (H(x + 1, y) - H(x - 1, y)) * strength;
      const dy = (H(x, y + 1) - H(x, y - 1)) * strength;
      const l = Math.hypot(dx, dy, 1);
      const i = (y * w + x) * 4;
      img.data[i] = (-dx / l * 0.5 + 0.5) * 255;
      img.data[i + 1] = (dy / l * 0.5 + 0.5) * 255;
      img.data[i + 2] = (1 / l * 0.5 + 0.5) * 255;
      img.data[i + 3] = 255;
    }
  }
  g.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  return t;
}

/** Ground detail: fine grain + pebbles + streaks, for multiplying into vertex colours. */
export function groundDetail(seed = 7) {
  const size = 512;
  const n = noiseCanvas(size, seed, 6, 8);
  const g = n.getContext('2d');
  const r = rng(seed + 3);
  // grass streaks and pebbles
  for (let i = 0; i < 5000; i++) {
    const x = r() * size, y = r() * size, l = 2 + r() * 6;
    const v = Math.round(90 + r() * 165);
    g.strokeStyle = `rgba(${v},${v},${v},0.35)`;
    g.lineWidth = 1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 2, y - l); g.stroke();
  }
  for (let i = 0; i < 260; i++) {
    const x = r() * size, y = r() * size, s = 1 + r() * 3;
    const v = Math.round(60 + r() * 150);
    g.fillStyle = `rgba(${v},${v},${v},0.6)`;
    g.beginPath(); g.ellipse(x, y, s, s * 0.7, r() * 3, 0, Math.PI * 2); g.fill();
  }
  const height = canvas(size, size);
  height.getContext('2d').drawImage(n, 0, 0);
  // brighten so the multiply keeps the vertex colour roughly intact
  const img = g.getImageData(0, 0, size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 150 + img.data[i] * 0.42;
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
  }
  g.putImageData(img, 0, 0);
  const map = new THREE.CanvasTexture(n);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 8;
  const normal = normalMapFrom(height, 3.5);
  return { map, normal };
}

// ------------------------------------------------------------ billboard trees
function drawNeedleBranch(g, r, x0, y0, len, dir, droop, shades) {
  const segs = 10;
  let px = x0, py = y0;
  for (let i = 0; i < segs; i++) {
    const t = (i + 1) / segs;
    const nx = x0 + dir * len * t;
    const ny = y0 + droop * len * t * t;
    // twig
    g.strokeStyle = 'rgba(60,45,30,0.9)';
    g.lineWidth = Math.max(0.6, 2.4 * (1 - t));
    g.beginPath(); g.moveTo(px, py); g.lineTo(nx, ny); g.stroke();
    // needle tufts
    const tufts = 7;
    for (let k = 0; k < tufts; k++) {
      const s = shades[Math.floor(r() * shades.length)];
      g.strokeStyle = s;
      g.lineWidth = 1.1;
      const ang = (r() - 0.5) * 2.6 + (droop > 0 ? 0.6 : 0);
      const nl = 4 + r() * 9 * (1 - t * 0.4);
      const bx = px + (nx - px) * r(), by = py + (ny - py) * r();
      g.beginPath(); g.moveTo(bx, by); g.lineTo(bx + Math.cos(ang) * nl * dir, by + Math.sin(ang) * nl); g.stroke();
    }
    px = nx; py = ny;
  }
}

export function pineTexture(seed = 3, snowy = false) {
  const W = 256, H = 512;
  const c = canvas(W, H);
  const g = c.getContext('2d');
  const r = rng(seed);
  // trunk
  g.fillStyle = '#4a3624';
  g.fillRect(W / 2 - 5, H * 0.1, 10, H * 0.9);
  const shades = snowy
    ? ['#16261c', '#1f3324', '#2a4030', '#dfe8ee', '#f2f6f8']
    : ['#0f2214', '#152b19', '#1b3420', '#243f27', '#2f4b2e', '#121f12'];
  const tiers = 30;
  for (let i = 0; i < tiers; i++) {
    const t = i / tiers; // 0 bottom .. 1 top
    const y = H * (0.92 - t * 0.86);
    const reach = (W * 0.48) * Math.pow(1 - t, 0.9) * (0.75 + r() * 0.35) + 6;
    for (const dir of [-1, 1]) drawNeedleBranch(g, r, W / 2, y + (r() - 0.5) * 6, reach, dir, 0.25 + r() * 0.2, shades);
    // a few branches pointing at the viewer
    if (r() < 0.6) drawNeedleBranch(g, r, W / 2 + (r() - 0.5) * 10, y, reach * 0.4, r() < 0.5 ? -1 : 1, 0.6, shades);
  }
  // top
  g.strokeStyle = shades[2]; g.lineWidth = 2;
  g.beginPath(); g.moveTo(W / 2, H * 0.06); g.lineTo(W / 2, H * 0.14); g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function leafTreeTexture(seed = 5) {
  const W = 512, H = 512;
  const c = canvas(W, H);
  const g = c.getContext('2d');
  const r = rng(seed);
  // trunk & limbs
  g.strokeStyle = '#4a3828';
  g.lineCap = 'round';
  const limb = (x, y, ang, len, w, depth) => {
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
    g.lineWidth = w;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
    if (depth > 0) {
      limb(x2, y2, ang - 0.35 - r() * 0.3, len * 0.72, w * 0.65, depth - 1);
      limb(x2, y2, ang + 0.35 + r() * 0.3, len * 0.72, w * 0.65, depth - 1);
    }
  };
  limb(W / 2, H, -Math.PI / 2, H * 0.3, 18, 4);
  // canopy: several irregular leaf clumps, each lit from the upper left and darker inside
  const clumps = [];
  for (let i = 0; i < 9; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 0.6;
    clumps.push([W / 2 + Math.cos(a) * d * W * 0.32, H * 0.38 + Math.sin(a) * d * H * 0.26, W * (0.12 + r() * 0.1)]);
  }
  clumps.sort((p, q) => q[1] - p[1]);
  for (const [cx, cy, rad] of clumps) {
    for (let i = 0; i < 1500; i++) {
      const a = r() * Math.PI * 2, d = Math.pow(r(), 0.6);
      const x = cx + Math.cos(a) * d * rad * 1.15;
      const y = cy + Math.sin(a) * d * rad * 0.9;
      const lx = -Math.cos(a) * 0.4 - Math.sin(a) * 0.6;
      const light = 0.35 + 0.65 * Math.max(0, lx) * d + (r() - 0.5) * 0.25;
      const l = Math.max(0.07, Math.min(0.48, 0.1 + light * 0.36));
      g.fillStyle = `hsl(${78 + r() * 30}, ${28 + r() * 22}%, ${l * 100}%)`;
      g.beginPath();
      g.ellipse(x, y, 1.4 + r() * 2.4, 0.9 + r() * 1.4, r() * 3, 0, Math.PI * 2);
      g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Crossed-plane tree geometry with normals bent outward so the billboard shades like a volume. */
export function crossedPlanes(width, height, planes = 3, topWidth = 1) {
  const pos = [], uv = [], nor = [], idx = [];
  for (let p = 0; p < planes; p++) {
    const a = (p / planes) * Math.PI;
    const cx = Math.cos(a), cz = Math.sin(a);
    const base = pos.length / 3;
    const rows = 4;
    for (let j = 0; j <= rows; j++) {
      const v = j / rows;
      // taper toward the top so less empty texture is drawn (cheaper alpha-tested overdraw)
      const wv = 1 + (topWidth - 1) * Math.pow(v, 1.15);
      for (let i = 0; i <= 1; i++) {
        const s = (i * 2 - 1) * wv;
        const x = (s * width) / 2 * cx, z = (s * width) / 2 * cz, y = v * height;
        pos.push(x, y, z);
        uv.push(0.5 + s * 0.5, v);
        const n = new THREE.Vector3(x, (v - 0.35) * width * 0.6, z).normalize();
        nor.push(n.x, n.y, n.z);
      }
    }
    for (let j = 0; j < rows; j++) {
      const a0 = base + j * 2;
      idx.push(a0, a0 + 1, a0 + 2, a0 + 1, a0 + 3, a0 + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

// ------------------------------------------------------------------- flares
export function flareTexture(kind) {
  const s = 128;
  const c = canvas(s, s);
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  if (kind === 'core') {
    gr.addColorStop(0, 'rgba(255,255,245,1)');
    gr.addColorStop(0.15, 'rgba(255,240,200,0.8)');
    gr.addColorStop(0.5, 'rgba(255,200,140,0.12)');
    gr.addColorStop(1, 'rgba(255,180,120,0)');
  } else if (kind === 'ring') {
    gr.addColorStop(0, 'rgba(120,200,255,0)');
    gr.addColorStop(0.7, 'rgba(140,210,255,0.0)');
    gr.addColorStop(0.85, 'rgba(160,220,255,0.35)');
    gr.addColorStop(1, 'rgba(160,220,255,0)');
  } else {
    gr.addColorStop(0, 'rgba(255,230,190,0.35)');
    gr.addColorStop(0.6, 'rgba(255,200,160,0.15)');
    gr.addColorStop(1, 'rgba(255,200,160,0)');
  }
  g.fillStyle = gr;
  g.fillRect(0, 0, s, s);
  return new THREE.CanvasTexture(c);
}

/** Height canvas of overlapping fish scales, for a normal map (u = along the body). */
export function scaleHeightCanvas(scaleSize = 1) {
  const W = 512, H = 256;
  const c = canvas(W, H);
  const g = c.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, W, H);
  if (scaleSize <= 0) {
    const n = noiseCanvas(128, 9, 3, 8);
    g.globalAlpha = 0.25;
    g.drawImage(n, 0, 0, W, H);
    g.globalAlpha = 1;
    return c;
  }
  const s = 6 + scaleSize * 6;
  for (let y = -s; y < H + s; y += s * 0.62) {
    const off = (Math.round(y / (s * 0.62)) % 2) * s * 0.5;
    for (let x = W + s; x > W * 0.12; x -= s) {
      const gr = g.createRadialGradient(x - s * 0.15, y, 0, x, y, s * 0.62);
      gr.addColorStop(0, '#b8b8b8');
      gr.addColorStop(0.75, '#8a8a8a');
      gr.addColorStop(1, '#505050');
      g.fillStyle = gr;
      g.beginPath();
      g.arc(x + off, y, s * 0.62, Math.PI * 0.5, Math.PI * 1.5, true);
      g.fill();
    }
  }
  return c;
}
