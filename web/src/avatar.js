// The angler's own body. In first person it is drawn only into the shadow map and the water's
// reflection; on the yacht the third-person camera shows it in full.
// It is modelled like a person: a sculpted head with a face (eyes, nose, lips, ears, stubble), a body
// lofted through anatomical cross sections, hands with jointed fingers, and painted textures for the
// skin, the flannel shirt, the fishing vest, cargo trousers, leather boots and the bucket hat.
import * as THREE from 'three';

const DOWN = new THREE.Vector3(0, -1, 0);
const _v = new THREE.Vector3(), _d = new THREE.Vector3(), _p = new THREE.Vector3(), _e = new THREE.Vector3(), _f = new THREE.Vector3();
const _q = new THREE.Quaternion();
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// ------------------------------------------------------------------ geometry helpers
const cr = (p0, p1, p2, p3, t) => 0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const spow = (v, e) => Math.sign(v) * Math.abs(v) ** e;

/**
 * Smooth body part lofted along y through cross sections [y, rx, zFront, zBack, zCentre]
 * (front is -z). Catmull-Rom between sections; u runs round from the back, v along the sections.
 * a0..a1 (radians from the back) leave an opening, e.g. the front of an open vest.
 */
function loftY(secs, nV = 24, nU = 28, { a0 = 0, a1 = Math.PI * 2, sq = 1 } = {}) {
  const pos = [], uv = [], idx = [];
  const S = secs.length;
  for (let i = 0; i <= nV; i++) {
    const u = (i / nV) * (S - 1);
    const k = Math.min(Math.floor(u), S - 2), t = u - k;
    const g = (j) => cr(secs[Math.max(0, k - 1)][j], secs[k][j], secs[k + 1][j], secs[Math.min(S - 1, k + 2)][j], t);
    const y = g(0), rx = Math.max(1e-4, g(1)), zf = Math.max(1e-4, g(2)), zb = Math.max(1e-4, g(3)), zc = secs[0].length > 4 ? g(4) : 0;
    for (let r = 0; r <= nU; r++) {
      const a = a0 + (r / nU) * (a1 - a0);
      const sa = spow(Math.sin(a), sq), ca = spow(Math.cos(a), sq);
      pos.push(sa * rx, y, zc + ca * (ca > 0 ? zb : zf));
      uv.push(a / (Math.PI * 2), i / nV);
    }
  }
  for (let i = 0; i < nV; i++) for (let r = 0; r < nU; r++) {
    const a = i * (nU + 1) + r, b = a + nU + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  // make the normals point outwards whichever way the sections run
  const n = geo.attributes.normal, p = geo.attributes.position, mid = Math.floor(nV / 2) * (nU + 1) + Math.floor(nU / 4);
  const ci = Math.floor(nV / 2) * (nU + 1);
  let cx = 0, cz = 0;
  for (let r = 0; r <= nU; r++) { cx += p.getX(ci + r); cz += p.getZ(ci + r); }
  cx /= nU + 1; cz /= nU + 1;
  if ((p.getX(mid) - cx) * n.getX(mid) + (p.getZ(mid) - cz) * n.getZ(mid) < 0) {
    for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
    geo.setIndex(idx);
    geo.computeVertexNormals();
  }
  return geo;
}

// ------------------------------------------------------------------ painted textures
function rand(seed) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }
function canvasTex(w, h, draw, { repeat = [1, 1], color = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 4;
  return t;
}
/** fine fibre noise over a filled base: woven cloth or skin pores */
function grain(g, w, h, rnd, n, alpha, light = '255,255,255', dark = '0,0,0', len = 3) {
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h;
    g.fillStyle = `rgba(${rnd() < 0.5 ? light : dark},${alpha * rnd()})`;
    g.fillRect(x, y, 1 + rnd() * len, 1);
  }
}
function blotches(g, w, h, rnd, n, cols, r0, r1, a) {
  for (let i = 0; i < n; i++) {
    const x = rnd() * w, y = rnd() * h, r = r0 + rnd() * (r1 - r0);
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    const c = cols[(rnd() * cols.length) | 0];
    gr.addColorStop(0, `rgba(${c},${a})`); gr.addColorStop(1, `rgba(${c},0)`);
    g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2);
  }
}
function stitch(g, x0, y0, x1, y1, col = 'rgba(30,25,15,.55)') {
  g.save(); g.strokeStyle = col; g.lineWidth = 1.4; g.setLineDash([4, 3]);
  g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); g.restore();
}

const TEX = {};
function textures() {
  if (TEX.skin) return TEX;
  // sun-tanned skin: warm mottling, freckles and pores
  TEX.skin = canvasTex(512, 512, (g, w, h) => {
    const r = rand(7);
    g.fillStyle = '#d8a283'; g.fillRect(0, 0, w, h);
    blotches(g, w, h, r, 140, ['196,120,96', '226,170,140', '180,110,90', '235,190,160'], 10, 60, 0.18);
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(150,85,60,${0.15 + r() * 0.25})`; g.beginPath(); g.arc(r() * w, r() * h, 0.6 + r() * 1.4, 0, 7); g.fill(); }
    grain(g, w, h, r, 26000, 0.08, '255,230,215', '120,70,50', 1);
  }, { repeat: [2, 2] });
  TEX.skinBump = canvasTex(256, 256, (g, w, h) => {
    const r = rand(9);
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(40,40,40,${0.3 * r()})`; g.fillRect(r() * w, r() * h, 1, 1); }
  }, { repeat: [6, 6], color: false });
  // red flannel check: dark bands both ways, a thin yellow line, diagonal twill
  TEX.flannel = canvasTex(256, 256, (g, w, h) => {
    const r = rand(21);
    g.fillStyle = '#8c2a22'; g.fillRect(0, 0, w, h);
    const band = (vert, p, wd, col) => { g.fillStyle = col; if (vert) g.fillRect(p, 0, wd, h); else g.fillRect(0, p, w, wd); };
    for (const v of [false, true]) {
      band(v, 20, 70, 'rgba(25,22,35,.55)');
      band(v, 40, 30, 'rgba(15,12,25,.45)');
      band(v, 150, 10, 'rgba(25,22,35,.45)');
      band(v, 196, 3, 'rgba(230,190,80,.6)');
      band(v, 120, 2, 'rgba(240,220,200,.25)');
    }
    g.globalAlpha = 0.16;
    for (let i = -h; i < w; i += 3) { g.strokeStyle = i % 6 ? '#000' : '#fff'; g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); }
    g.globalAlpha = 1;
    grain(g, w, h, r, 9000, 0.2, '255,220,210', '20,0,0', 3);
  }, { repeat: [3, 3] });
  TEX.cloth = canvasTex(128, 128, (g, w, h) => {
    const r = rand(5);
    g.fillStyle = '#808080'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(${y % 4 ? 255 : 0},${y % 4 ? 255 : 0},${y % 4 ? 255 : 0},.25)`; g.fillRect(0, y, w, 1); }
    for (let x = 0; x < w; x += 2) { g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(x, 0, 1, h); }
    grain(g, w, h, r, 2000, 0.4);
  }, { repeat: [10, 10], color: false });
  // olive fishing vest: canvas weave, chest pockets with flaps and stitching, zips, a D-ring and a patch.
  // u runs round from the back (0) to the front (0.5); the front gap is cut out of the geometry
  TEX.vest = canvasTex(1024, 512, (g, w, h) => {
    const r = rand(33);
    g.fillStyle = '#626840'; g.fillRect(0, 0, w, h);
    blotches(g, w, h, r, 60, ['80,85,50', '110,112,75', '70,72,45'], 20, 90, 0.25);
    grain(g, w, h, r, 40000, 0.18, '200,205,160', '20,25,10', 3);
    // seams down the sides and the back yoke
    stitch(g, w * 0.25, 0, w * 0.25, h); stitch(g, w * 0.75, 0, w * 0.75, h);
    stitch(g, 0, h * 0.78, w * 0.2, h * 0.78); stitch(g, w * 0.8, h * 0.78, w, h * 0.78);
    // pockets: v = 0 at the hem, 1 at the shoulders (the canvas is drawn top-down, so flip)
    const pocket = (u, v, pw, ph) => {
      const x = u * w - pw / 2, y = (1 - v) * h - ph;
      g.fillStyle = 'rgba(30,35,15,.35)'; g.fillRect(x + 3, y + 4, pw, ph);
      g.fillStyle = '#5a6038'; g.fillRect(x, y, pw, ph);
      grain(g, pw, ph, r, 0, 0);
      stitch(g, x + 3, y + 3, x + pw - 3, y + 3); stitch(g, x + 3, y + ph - 3, x + pw - 3, y + ph - 3);
      stitch(g, x + 3, y + 3, x + 3, y + ph - 3); stitch(g, x + pw - 3, y + 3, x + pw - 3, y + ph - 3);
      // flap
      g.fillStyle = '#545a33'; g.fillRect(x - 2, y - 2, pw + 4, ph * 0.32);
      g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x - 2, y - 2 + ph * 0.32, pw + 4, 3);
      stitch(g, x + 2, y + ph * 0.28, x + pw - 2, y + ph * 0.28);
      g.fillStyle = '#2a2a22'; g.fillRect(x + pw / 2 - 7, y + ph * 0.18, 14, 5); // snap
    };
    for (const u of [0.365, 0.635]) { pocket(u, 0.62, 70, 64); pocket(u - 0.012, 0.26, 92, 82); pocket(u + 0.055 * (u < 0.5 ? -1 : 1), 0.44, 46, 58); }
    // front zip edges
    for (const u of [0.452, 0.548]) { g.fillStyle = '#2e2f25'; g.fillRect(u * w - 3, 0, 6, h); for (let y = 0; y < h; y += 5) { g.fillStyle = '#8a8a7a'; g.fillRect(u * w - 2, y, 4, 2); } }
    // D-ring and a little patch with a fish
    g.strokeStyle = '#b8b8b0'; g.lineWidth = 3; g.beginPath(); g.arc(0.605 * w, (1 - 0.82) * h, 7, -1.6, 1.6); g.stroke();
    g.fillStyle = '#c9b68a'; g.fillRect(0.34 * w - 20, (1 - 0.86) * h, 40, 18);
    g.fillStyle = '#3d4a5a'; g.beginPath(); g.ellipse(0.34 * w - 3, (1 - 0.86) * h + 9, 10, 4, 0, 0, 7); g.fill();
    g.beginPath(); g.moveTo(0.34 * w + 6, (1 - 0.86) * h + 9); g.lineTo(0.34 * w + 13, (1 - 0.86) * h + 4); g.lineTo(0.34 * w + 13, (1 - 0.86) * h + 14); g.fill();
    // back: a mesh panel
    g.strokeStyle = 'rgba(30,35,15,.35)'; g.lineWidth = 1;
    for (let x = -0.12 * w; x < 0.12 * w; x += 6) for (let y = h * 0.3; y < h * 0.75; y += 6) { g.strokeRect(x + (x < 0 ? w : 0), y, 4, 4); }
  });
  // stone cargo trousers: twill, an outer seam and a cargo pocket on the outer thigh
  TEX.pants = [-1, 1].map((s) => canvasTex(512, 512, (g, w, h) => {
    const r = rand(44 + s);
    g.fillStyle = '#6e6a55'; g.fillRect(0, 0, w, h);
    blotches(g, w, h, r, 40, ['90,86,70', '120,116,95', '75,72,58'], 20, 90, 0.25);
    g.globalAlpha = 0.14;
    for (let i = -h; i < w; i += 3) { g.strokeStyle = i % 6 ? '#000' : '#fff'; g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h * 0.5, h); g.stroke(); }
    g.globalAlpha = 1;
    grain(g, w, h, r, 22000, 0.16, '220,215,190', '20,18,10', 3);
    const out = s > 0 ? 0.25 : 0.75, inn = 1 - out;
    stitch(g, out * w, 0, out * w, h); stitch(g, inn * w, 0, inn * w, h);
    // cargo pocket on the outer thigh (only drawn on the thigh texture's upper half)
    const x = out * w - 48, y = h * 0.3;
    g.fillStyle = 'rgba(30,28,18,.35)'; g.fillRect(x + 3, y + 4, 96, 120);
    g.fillStyle = '#67634e'; g.fillRect(x, y, 96, 120);
    stitch(g, x + 4, y + 4, x + 4, y + 116); stitch(g, x + 92, y + 4, x + 92, y + 116); stitch(g, x + 4, y + 116, x + 92, y + 116);
    g.fillStyle = '#5f5b47'; g.fillRect(x - 3, y - 4, 102, 34);
    g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x - 3, y + 30, 102, 3);
    stitch(g, x, y + 26, x + 96, y + 26);
    // knee wear
    blotches(g, w, h, r, 6, ['150,145,120'], 30, 60, 0.12);
  }));
  // oiled leather boots: creases, scuffs, stitched welt; laces along the top (u near 0)
  TEX.boot = canvasTex(512, 256, (g, w, h) => {
    const r = rand(55);
    g.fillStyle = '#5b3a22'; g.fillRect(0, 0, w, h);
    blotches(g, w, h, r, 80, ['80,50,28', '110,72,42', '50,30,18', '130,90,55'], 6, 40, 0.35);
    for (let i = 0; i < 90; i++) { g.strokeStyle = `rgba(30,15,5,${0.2 + r() * 0.3})`; g.lineWidth = 0.8; const x = r() * w, y = r() * h; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 6, y + (r() - 0.5) * 6, x + 12 + r() * 10, y + (r() - 0.5) * 4); g.stroke(); }
    grain(g, w, h, r, 9000, 0.12, '200,160,120', '10,5,0', 2);
    // tongue and laces near u = 0 / 1, across the instep half of v
    for (const x0 of [0, w]) {
      g.fillStyle = '#4a2e1a'; g.fillRect(x0 - 26, 0, 52, h * 0.62);
      for (let y = 12; y < h * 0.6; y += 16) {
        g.strokeStyle = '#c8b48a'; g.lineWidth = 3;
        g.beginPath(); g.moveTo(x0 - 22, y); g.lineTo(x0 + 22, y + 9); g.moveTo(x0 + 22, y); g.lineTo(x0 - 22, y + 9); g.stroke();
        g.fillStyle = '#c0c0b8'; g.beginPath(); g.arc(x0 - 22, y + 4, 2.5, 0, 7); g.arc(x0 + 22, y + 4, 2.5, 0, 7); g.fill();
      }
    }
    stitch(g, 0, h * 0.97, w, h * 0.97, 'rgba(220,200,160,.6)');
  });
  // cotton bucket hat: rows of stitching round the brim
  TEX.hat = canvasTex(512, 256, (g, w, h) => {
    const r = rand(66);
    g.fillStyle = '#b4a27a'; g.fillRect(0, 0, w, h);
    blotches(g, w, h, r, 40, ['150,135,100', '200,190,160', '140,125,95'], 10, 50, 0.3);
    grain(g, w, h, r, 16000, 0.18, '240,230,200', '40,30,10', 3);
    for (let v = 0.06; v < 0.4; v += 0.05) stitch(g, 0, v * h, w, v * h, 'rgba(70,55,30,.6)');
    g.fillStyle = '#5c4630'; g.fillRect(0, h * 0.47, w, h * 0.08); // band
    stitch(g, 0, h * 0.7, w, h * 0.7, 'rgba(70,55,30,.5)');
    for (let i = 0; i < 4; i++) { g.fillStyle = '#c8c8c0'; g.beginPath(); g.arc((i + 0.5) * w / 4, h * 0.62, 3, 0, 7); g.fill(); } // vents
  });
  // dark brown hair, strands running down
  TEX.hair = canvasTex(256, 256, (g, w, h) => {
    const r = rand(77);
    g.fillStyle = '#2e2119'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i++) {
      const x = r() * w;
      g.strokeStyle = ['#4a3526', '#1c140e', '#5a4432', '#3a2a1e'][(r() * 4) | 0];
      g.globalAlpha = 0.4 + r() * 0.5; g.lineWidth = 0.6 + r();
      g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + (r() - 0.5) * 8, h * 0.3, x + (r() - 0.5) * 8, h * 0.7, x + (r() - 0.5) * 6, h); g.stroke();
    }
    g.globalAlpha = 1;
  }, { repeat: [4, 1] });
  // eye: white with veins, brown iris with radial fibres and a dark ring, pupil and a catch-light
  TEX.eye = canvasTex(128, 128, (g, w, h) => {
    const r = rand(88), c = w / 2;
    g.fillStyle = '#efe6df'; g.fillRect(0, 0, w, h);
    const sh = g.createRadialGradient(c, c, 20, c, c, 64); sh.addColorStop(0, 'rgba(0,0,0,0)'); sh.addColorStop(1, 'rgba(190,120,110,.5)');
    g.fillStyle = sh; g.fillRect(0, 0, w, h);
    const ir = 31;
    const gi = g.createRadialGradient(c, c, 4, c, c, ir); gi.addColorStop(0, '#6a4626'); gi.addColorStop(0.6, '#4a2f18'); gi.addColorStop(1, '#22150a');
    g.fillStyle = gi; g.beginPath(); g.arc(c, c, ir, 0, 7); g.fill();
    for (let i = 0; i < 90; i++) { const a = r() * 7; g.strokeStyle = `rgba(${r() < 0.5 ? '150,110,60' : '30,18,8'},.5)`; g.lineWidth = 0.8; g.beginPath(); g.moveTo(c + Math.cos(a) * 9, c + Math.sin(a) * 9); g.lineTo(c + Math.cos(a) * (ir - 2), c + Math.sin(a) * (ir - 2)); g.stroke(); }
    g.strokeStyle = 'rgba(10,6,2,.8)'; g.lineWidth = 2.5; g.beginPath(); g.arc(c, c, ir, 0, 7); g.stroke();
    g.fillStyle = '#060404'; g.beginPath(); g.arc(c, c, 11, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.9)'; g.beginPath(); g.arc(c - 8, c - 9, 4, 0, 7); g.fill();
  }, { repeat: [1, 1] });
  TEX.eye.wrapS = TEX.eye.wrapT = THREE.ClampToEdgeWrapping;
  return TEX;
}

// ------------------------------------------------------------------ the head
// One sculpted surface: a sphere pushed into skull, brow, cheekbones, nose, lips, jaw and chin, with
// brows, lips and a day's stubble painted into its vertex colours. Front is -z, head centre at origin.
const HR = new THREE.Vector3(0.077, 0.116, 0.097);
const EYE_X = 0.031, EYE_Y = 0.004;
function headGeometry() {
  const geo = new THREE.SphereGeometry(1, 96, 72);
  const p = geo.attributes.position;
  const col = new Float32Array(p.count * 3);
  const g2 = (X, Y, x0, y0, sx, sy) => Math.exp(-(((X - x0) / sx) ** 2) - (((Y - y0) / sy) ** 2));
  const both = (X, Y, x0, y0, sx, sy) => g2(X, Y, x0, y0, sx, sy) + g2(X, Y, -x0, y0, sx, sy);
  const C = new THREE.Color(), skin = new THREE.Color(1, 1, 1);
  // (vertex colours are linear: these are the sRGB tints squared, roughly)
  const lip = new THREE.Color(0.66, 0.3, 0.28), brow = new THREE.Color(0.045, 0.03, 0.022), stub = new THREE.Color(0.4, 0.37, 0.36);
  const blush = new THREE.Color(1.0, 0.86, 0.84), lid = new THREE.Color(0.6, 0.42, 0.36);
  for (let i = 0; i < p.count; i++) {
    const nx = p.getX(i), ny = p.getY(i), nz = p.getZ(i);
    const front = ss(0.05, 0.6, -nz);
    // flatter face, rounder skull; the lower face narrows into the jaw and the back of it into the neck
    let x = spow(nx, 0.92) * HR.x, y = ny * HR.y, z = spow(nz, nz < 0 ? 1 - front * 0.32 : 0.95) * HR.z;
    const low = ss(0.05, -0.95, ny);
    x *= 1 - low * (0.13 + 0.07 * ss(-0.72, -1, ny));
    if (nz > 0) z *= 1 - low * 0.5; else z *= 1 - low * 0.1;
    const top = ss(0.4, 1, ny);
    x *= 1 - top * 0.08;
    const X = x, Y = y;
    let dz = 0; // outward (toward -z) on the face
    dz -= 0.0065 * both(X, Y, EYE_X, EYE_Y, 0.014, 0.01);                 // eye sockets
    dz += 0.0042 * both(X, Y, 0.03, 0.022, 0.02, 0.006);                  // brow ridge
    dz += 0.003 * g2(X, Y, 0, 0.018, 0.012, 0.01);                        // glabella
    const t = Math.min(1, Math.max(0, (0.008 - Y) / 0.044));
    dz += (0.002 + 0.019 * t ** 1.6) * Math.exp(-((X / (0.0055 + 0.0065 * t)) ** 2)) * ss(0.014, 0.004, Y) * ss(-0.05, -0.04, Y); // nose
    dz += 0.004 * g2(X, Y, 0, -0.037, 0.008, 0.007);                      // nose tip
    dz += 0.0045 * both(X, Y, 0.012, -0.041, 0.0055, 0.005);              // nostril wings
    dz -= 0.002 * g2(X, Y, 0, -0.047, 0.012, 0.003);                      // under the nose
    dz += 0.004 * both(X, Y, 0.045, -0.014, 0.017, 0.013);                // cheekbones
    dz += 0.0035 * g2(X, Y, 0, -0.059, 0.021, 0.0045);                    // upper lip
    dz += 0.004 * g2(X, Y, 0, -0.068, 0.018, 0.005);                      // lower lip
    dz -= 0.0022 * g2(X, Y, 0, -0.0635, 0.022, 0.0016);                   // mouth line
    dz -= 0.0018 * g2(X, Y, 0, -0.078, 0.02, 0.004);                      // under the lip
    dz += 0.0075 * g2(X, Y, 0, -0.096, 0.02, 0.013);                      // chin
    dz -= 0.0015 * both(X, Y, 0.026, -0.05, 0.004, 0.014);                // smile lines
    z -= dz * front;
    // the jaw corner
    x += 0.007 * both(nx, ny, 0.8, -0.6, 0.3, 0.22) * Math.sign(nx) * ss(-0.3, 0.3, nz);
    p.setXYZ(i, x, y, z);
    // colours
    C.copy(skin);
    const fr = front;
    const browM = both(X, Y + 0.0025 * Math.cos((Math.abs(X) - 0.03) * 60), 0.031, 0.0225, 0.017, 0.0052) * fr;
    C.lerp(brow, Math.min(1, browM * 1.3));
    const lipM = (g2(X, Y, 0, -0.0595, 0.019, 0.0042) + g2(X, Y, 0, -0.0675, 0.016, 0.0048)) * fr;
    C.lerp(lip, Math.min(1, lipM * 1.1));
    C.multiplyScalar(1 - 0.45 * g2(X, Y, 0, -0.0635, 0.02, 0.0014) * fr); // the parting of the lips
    const stubM = (ss(-0.045, -0.075, Y) * (1 - Math.min(1, lipM * 1.6)) + g2(X, Y, 0, -0.052, 0.02, 0.004)) * ss(-0.4, 0.1, -nz) * ss(-0.15, 0.2, -nz + 0.5);
    C.lerp(stub, Math.min(1, stubM) * 0.8);
    C.multiply(C.clone().set(1, 1, 1).lerp(blush, both(X, Y, 0.045, -0.025, 0.02, 0.015) * fr * 0.6));
    C.lerp(lid, both(X, Y, EYE_X, EYE_Y + 0.009, 0.015, 0.004) * fr * 0.5);
    col[i * 3] = C.r; col[i * 3 + 1] = C.g; col[i * 3 + 2] = C.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.computeVertexNormals();
  return geo;
}
/** z of the face surface at (X, Y) on the front, found from the sculpted mesh */
function faceZ(geo, X, Y) {
  const p = geo.attributes.position;
  let best = 0, bd = 1e9;
  for (let i = 0; i < p.count; i++) {
    if (p.getZ(i) > 0) continue;
    const d = (p.getX(i) - X) ** 2 + (p.getY(i) - Y) ** 2;
    if (d < bd) { bd = d; best = p.getZ(i); }
  }
  return best;
}
function eyeballGeometry(r) {
  const g = new THREE.SphereGeometry(r, 20, 16);
  const p = g.attributes.position, uv = g.attributes.uv;
  // iris painted on the front (-z): project straight on
  for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + (p.getX(i) / r) * 0.5 * (p.getZ(i) < 0 ? 1 : 3), 0.5 + (p.getY(i) / r) * 0.5 * (p.getZ(i) < 0 ? 1 : 3));
  return g;
}
function earGeometry() {
  const g = new THREE.SphereGeometry(1, 20, 16);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const rim = Math.hypot(y, z);
    if (x > 0) x -= 0.9 * Math.max(0, 1 - rim * 1.3); // the bowl of the ear on the outside
    y *= 0.031; z *= 0.019 * (y > 0 ? 1 : 0.8); x *= 0.009;
    p.setXYZ(i, x, y, z);
  }
  g.computeVertexNormals();
  return g;
}

export class Avatar {
  constructor(scene) {
    this.root = new THREE.Group();
    const T = textures();
    const S = (o) => new THREE.MeshStandardMaterial(o);
    const mat = {
      skin: S({ color: '#ffffff', map: T.skin, bumpMap: T.skinBump, bumpScale: 0.6, roughness: 0.55 }),
      face: S({ color: '#ffffff', map: T.skin, bumpMap: T.skinBump, bumpScale: 0.4, roughness: 0.5, vertexColors: true }),
      flannel: S({ map: T.flannel, bumpMap: T.cloth, bumpScale: 0.8, roughness: 0.95 }),
      cuff: S({ map: T.flannel, bumpMap: T.cloth, bumpScale: 0.8, roughness: 0.95, color: '#c8b8b0' }),
      vest: S({ map: T.vest, bumpMap: T.cloth, bumpScale: 1, roughness: 0.92, side: THREE.DoubleSide }),
      pantsL: S({ map: T.pants[0], bumpMap: T.cloth, bumpScale: 0.8, roughness: 0.93 }),
      pantsR: S({ map: T.pants[1], bumpMap: T.cloth, bumpScale: 0.8, roughness: 0.93 }),
      pants: S({ map: T.pants[1], bumpMap: T.cloth, bumpScale: 0.8, roughness: 0.93 }),
      belt: S({ color: '#3a2618', roughness: 0.5 }),
      metal: S({ color: '#b9b4a8', roughness: 0.3, metalness: 0.9 }),
      boot: S({ map: T.boot, roughness: 0.55 }),
      sole: S({ color: '#1e1b19', roughness: 0.9 }),
      hat: S({ map: T.hat, bumpMap: T.cloth, bumpScale: 0.8, roughness: 0.95, side: THREE.DoubleSide }),
      hair: S({ map: T.hair, roughness: 0.6 }),
      eye: S({ map: T.eye, roughness: 0.12 }),
      lid: S({ color: '#ecd2c6', map: T.skin, roughness: 0.6 }),
      lash: S({ color: '#1c1410', roughness: 0.8 }),
      nail: S({ color: '#e8c0b0', roughness: 0.3 }),
      watch: S({ color: '#202224', roughness: 0.4 }),
      glass: S({ color: '#1a2a30', roughness: 0.05, metalness: 0.5 }),
    };
    this.hiddenMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
    this.meshes = [];
    const add = (parent, geo, m, x = 0, y = 0, z = 0) => {
      const mesh = new THREE.Mesh(geo, m);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.userData.mat = m;
      mesh.frustumCulled = false;
      parent.add(mesh);
      this.meshes.push(mesh);
      return mesh;
    };

    // ---- pelvis: hips in the trousers, a leather belt with a buckle
    const pelvis = this.pelvis = new THREE.Group();
    pelvis.position.y = 0.93;
    this.root.add(pelvis);
    add(pelvis, loftY([[0.1, 0.148, 0.094, 0.1], [0.06, 0.152, 0.096, 0.104], [-0.02, 0.163, 0.1, 0.112], [-0.09, 0.16, 0.094, 0.11], [-0.13, 0.12, 0.07, 0.08], [-0.15, 0.05, 0.04, 0.04]], 16, 30), mat.pants);
    add(pelvis, loftY([[0.075, 0.153, 0.098, 0.106], [0.065, 0.155, 0.1, 0.108], [0.04, 0.157, 0.1, 0.109], [0.03, 0.155, 0.099, 0.108]], 3, 30), mat.belt);
    const buckle = add(pelvis, new THREE.BoxGeometry(0.05, 0.036, 0.008), mat.metal, 0, 0.052, -0.101);
    buckle.rotation.x = 0.04;
    this.legs = [-1, 1].map((s) => {
      const pm = s < 0 ? mat.pantsL : mat.pantsR;
      const thigh = new THREE.Group();
      thigh.position.set(s * 0.09, -0.02, 0);
      pelvis.add(thigh);
      // loose trousers over the thigh: fuller at the top, the knee showing through
      add(thigh, loftY([[0.05, 0.08, 0.085, 0.09], [-0.03, 0.084, 0.088, 0.086], [-0.14, 0.078, 0.082, 0.076], [-0.27, 0.068, 0.07, 0.066], [-0.37, 0.06, 0.064, 0.058], [-0.44, 0.058, 0.064, 0.056]], 20, 24), pm);
      const shin = new THREE.Group();
      shin.position.y = -0.43;
      thigh.add(shin);
      add(shin, loftY([[0.03, 0.058, 0.064, 0.056], [-0.04, 0.056, 0.058, 0.06, 0.004], [-0.13, 0.058, 0.054, 0.068, 0.008], [-0.25, 0.054, 0.054, 0.058], [-0.34, 0.054, 0.056, 0.056], [-0.37, 0.058, 0.06, 0.06]], 18, 24), pm);
      const ankle = new THREE.Group();
      ankle.position.y = -0.43;
      shin.add(ankle);
      // hiking boot: padded ankle shaft and a lofted foot with laces, on a rubber sole
      add(ankle, loftY([[0.12, 0.05, 0.055, 0.055], [0.1, 0.053, 0.058, 0.058], [0.04, 0.047, 0.05, 0.052], [-0.01, 0.046, 0.05, 0.052]], 6, 22), mat.boot);
      const foot = loftY([[-0.085, 0.006, 0.006, 0.006, -0.012], [-0.078, 0.032, 0.03, 0.03, -0.012], [-0.06, 0.042, 0.04, 0.05, -0.004], [-0.02, 0.045, 0.046, 0.06, 0.004], [0.03, 0.048, 0.04, 0.05, -0.004],
        [0.08, 0.05, 0.03, 0.036, -0.014], [0.13, 0.049, 0.026, 0.026, -0.019], [0.17, 0.043, 0.024, 0.02, -0.021], [0.195, 0.03, 0.02, 0.015, -0.024], [0.208, 0.006, 0.006, 0.006, -0.03]], 20, 22);
      foot.rotateX(-Math.PI / 2);
      add(ankle, foot, mat.boot);
      const sole = loftY([[-0.088, 0.006, 0.006, 0.006], [-0.08, 0.036, 0.008, 0.008], [0.0, 0.048, 0.008, 0.008], [0.13, 0.054, 0.008, 0.008], [0.2, 0.034, 0.008, 0.008], [0.214, 0.006, 0.006, 0.006]], 12, 18);
      sole.rotateX(-Math.PI / 2);
      add(ankle, sole, mat.sole, 0, -0.047, 0);
      return { thigh, shin, ankle, s };
    });

    // ---- torso: flannel shirt over a body with chest, ribs and shoulders; the fishing vest over it
    const torso = this.torso = new THREE.Group();
    torso.position.y = 0.04;
    pelvis.add(torso);
    add(torso, loftY([[-0.04, 0.148, 0.093, 0.1], [0.06, 0.15, 0.098, 0.098], [0.2, 0.157, 0.105, 0.092], [0.32, 0.168, 0.113, 0.096], [0.41, 0.178, 0.112, 0.1], [0.48, 0.19, 0.098, 0.095],
      [0.53, 0.165, 0.074, 0.078], [0.565, 0.1, 0.055, 0.06], [0.585, 0.06, 0.05, 0.052]], 30, 32, { sq: 0.9 }), mat.flannel);
    // collar standing round the neck
    add(torso, loftY([[0.555, 0.07, 0.062, 0.064, 0.004], [0.6, 0.064, 0.058, 0.06, 0.006], [0.615, 0.066, 0.06, 0.062, 0.006]], 3, 26, { a0: 0.25, a1: Math.PI * 2 - 0.25 }), mat.cuff);
    // vest: open at the front
    add(torso, loftY([[0.02, 0.163, 0.106, 0.112], [0.16, 0.166, 0.114, 0.106], [0.31, 0.178, 0.124, 0.108], [0.41, 0.186, 0.123, 0.112], [0.48, 0.17, 0.106, 0.104], [0.525, 0.125, 0.084, 0.084]],
      18, 34, { a0: -Math.PI + 0.3, a1: Math.PI - 0.3, sq: 0.9 }), mat.vest);

    // ---- head: neck, sculpted face, eyes with lids, ears, hair under a bucket hat
    const head = this.head = new THREE.Group();
    head.position.y = 0.6;
    torso.add(head);
    add(head, loftY([[-0.03, 0.05, 0.05, 0.054], [0.04, 0.046, 0.045, 0.05], [0.1, 0.045, 0.04, 0.05, 0.006]], 6, 20), mat.skin);
    const face = new THREE.Group();
    this.eyes = []; this.lids = [];
    face.position.set(0, 0.145, 0.005);
    face.scale.setScalar(1.05);
    head.add(face);
    const hg = headGeometry();
    add(face, hg, mat.face);
    for (const s of [-1, 1]) {
      const zs = faceZ(hg, s * EYE_X, EYE_Y);
      const er = 0.0115;
      const ez = zs + er * 0.5;
      const eye = add(face, eyeballGeometry(er), mat.eye, s * EYE_X, EYE_Y, ez);
      eye.rotation.y = s * 0.08;
      this.eyes.push(eye);
      const lidG = new THREE.Group();
      lidG.position.set(s * EYE_X, EYE_Y, ez);
      face.add(lidG);
      this.lids.push(lidG);
      // upper and lower lids wrap the eyeball, with a dark lash line along the upper one
      const up = add(lidG, new THREE.SphereGeometry(er * 1.08, 20, 8, 0, Math.PI * 2, 0, 0.82), mat.lid);
      up.rotation.x = -0.5;
      const lash = add(lidG, new THREE.TorusGeometry(er * 1.08 * Math.sin(0.82), 0.0009, 4, 24, Math.PI), mat.lash);
      lash.position.add(new THREE.Vector3(0, Math.cos(0.82) * er * 1.08, 0).applyEuler(new THREE.Euler(-0.5, 0, 0)));
      lash.rotation.set(Math.PI / 2 - 0.5, 0, Math.PI);
      const lo = add(face, new THREE.SphereGeometry(er * 1.05, 20, 6, 0, Math.PI * 2, 0, 0.6), mat.lid, s * EYE_X, EYE_Y, ez);
      lo.rotation.x = Math.PI + 0.35;
      const ear = add(face, earGeometry(), mat.skin, s * (HR.x - 0.004), -0.012, 0.012);
      ear.scale.x = s;
      ear.rotation.y = s * -0.25;
    }
    // short hair at the back and sides
    const hair = add(face, new THREE.SphereGeometry(1, 40, 24, Math.PI / 2 - 1.75, 3.5, 0, 1.95), mat.hair);
    hair.scale.set(HR.x * 1.06, HR.y * 1.04, HR.z * 1.07);
    // bucket hat: crown, band and a soft sloping brim
    const hatPts = [[0.0, 0.118], [0.05, 0.118], [0.085, 0.112], [0.097, 0.095], [0.102, 0.06], [0.104, 0.03], [0.106, 0.02], [0.125, 0.01], [0.155, -0.004], [0.175, -0.014], [0.176, -0.018], [0.15, -0.008], [0.11, 0.012], [0.098, 0.025]]
      .map(([r, y]) => new THREE.Vector2(r, y));
    const hatG = new THREE.LatheGeometry(hatPts, 40);
    const hat = add(face, hatG, mat.hat, 0, 0.078, 0.004);
    hat.scale.set(0.86, 1, 1.04);
    hat.rotation.x = -0.06;

    // ---- arms: rolled flannel sleeves, bare forearms, hands with jointed fingers
    this.arms = [-1, 1].map((s) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(s * 0.19, 0.49, 0);
      torso.add(shoulder);
      const upper = new THREE.Group();
      shoulder.add(upper);
      add(upper, loftY([[0.06, 0.02, 0.02, 0.02], [0.04, 0.05, 0.05, 0.05], [0.0, 0.058, 0.055, 0.054], [-0.06, 0.053, 0.05, 0.048], [-0.16, 0.047, 0.046, 0.044], [-0.24, 0.044, 0.042, 0.042]], 16, 20), mat.flannel);
      add(upper, loftY([[-0.22, 0.049, 0.047, 0.047], [-0.25, 0.052, 0.05, 0.05], [-0.28, 0.051, 0.049, 0.049], [-0.3, 0.046, 0.044, 0.044]], 5, 20), mat.cuff);
      const fore = new THREE.Group();
      fore.position.y = -0.29;
      upper.add(fore);
      add(fore, loftY([[0.02, 0.036, 0.036, 0.038], [-0.04, 0.04, 0.037, 0.04], [-0.12, 0.034, 0.03, 0.032], [-0.22, 0.026, 0.02, 0.021], [-0.265, 0.024, 0.018, 0.019]], 14, 18), mat.skin);
      if (s < 0) { // wristwatch on the left
        add(fore, loftY([[-0.205, 0.029, 0.023, 0.024], [-0.225, 0.028, 0.022, 0.023]], 2, 18), mat.watch);
        const face = add(fore, new THREE.CylinderGeometry(0.014, 0.014, 0.006, 18), mat.glass, s * -0.028, -0.215, 0);
        face.rotation.z = Math.PI / 2;
      }
      const hand = new THREE.Group();
      hand.position.y = -0.265;
      fore.add(hand);
      // palm: thin across (x), wide front to back (z); the palm faces the body
      add(hand, loftY([[0.0, 0.016, 0.02, 0.022], [-0.03, 0.017, 0.038, 0.036], [-0.07, 0.014, 0.04, 0.038], [-0.085, 0.012, 0.037, 0.035], [-0.09, 0.008, 0.03, 0.03]], 10, 18), mat.skin);
      const fingers = [];
      const fdef = [[-0.026, 0.94], [-0.009, 1.04], [0.009, 1.0], [0.025, 0.8]]; // index (front) .. little
      for (const [fz, k] of fdef) {
        let parent = hand, y = -0.082;
        const chain = [];
        [0.043, 0.027, 0.021].forEach((L, j) => {
          const jt = new THREE.Group();
          jt.position.set(0, y, j === 0 ? fz : 0);
          parent.add(jt);
          const r = (0.0092 - j * 0.0009) * (0.9 + k * 0.1);
          const seg = new THREE.CapsuleGeometry(r, L * k - r, 3, 8);
          seg.translate(0, -(L * k) / 2, 0);
          add(jt, seg, mat.skin);
          if (j === 2) { const n = add(jt, new THREE.SphereGeometry(r * 0.8, 8, 6), mat.nail, -s * r * 0.45, -L * k + r * 0.6, 0); n.scale.set(0.35, 1, 0.9); }
          chain.push(jt);
          parent = jt; y = -L * k;
        });
        fingers.push(chain);
      }
      // thumb from the front edge of the palm, folding across it
      const thumb = new THREE.Group();
      thumb.position.set(-s * 0.006, -0.02, -0.03);
      hand.add(thumb);
      const tchain = [thumb];
      {
        let parent = thumb, y = 0;
        [0.036, 0.03, 0.024].forEach((L, j) => {
          const jt = j === 0 ? thumb : new THREE.Group();
          if (j) { jt.position.y = y; parent.add(jt); tchain.push(jt); }
          const r = 0.0115 - j * 0.0011;
          const seg = new THREE.CapsuleGeometry(r, L - r, 3, 8);
          seg.translate(0, -L / 2, 0);
          add(jt, seg, mat.skin);
          parent = jt; y = -L;
        });
      }
      return { shoulder, upper, fore, hand, fingers, thumb: tchain, s, curl: 0.35 };
    });

    this.walkAmp = 0;
    this.t = 0;
    this.bodyYaw = null;   // smoothed heading of the body
    this.turnPh = 0;       // little steps while turning on the spot
    // idle life: where the eyes wander, blinking, a resting weight shift
    this.gaze = { yaw: 0, pitch: 0, tYaw: 0, tPitch: 0, next: 1.5 };
    this.blink = { t: 2.5, ph: 0 };
    this.wrist = [0, 0];
    this.root.visible = true;
    this.head.traverse((o) => { o.userData.isHead = true; });
    this.eyeWorld = new THREE.Vector3();
    this.setReflect(false);
    scene.add(this.root);
  }

  /** draw the body for real (reflection pass) or only into the shadow map (first-person pass) */
  setReflect(on, noHead = false) {
    // noHead: seen from inside its own head (lying in bed): draw the body, leave out the head
    for (const m of this.meshes) m.material = on && !(noHead && m.userData.isHead) ? m.userData.mat : this.hiddenMat;
  }

  /**
   * Lying on the back in bed, propped up on the pillows: o.anchor is the world point of the hips,
   * o.yaw the heading the feet point along, o.raise how far the upper body is propped up,
   * o.lookYaw / o.lookPitch where the eyes look. Leaves the eye's world point in this.eyeWorld.
   */
  lie(dt, o) {
    const br = Math.sin(this.t * 1.2) * (o.eyesClosed ? 1.3 : 1);
    this.root.rotation.set(Math.PI / 2, o.yaw, 0, 'YXZ');
    this.pelvis.position.set(0, 0.93, 0);
    this.pelvis.rotation.set(0, 0, 0);
    // legs out straight, knees soft, feet falling slightly outward
    for (const L of this.legs) {
      L.thigh.rotation.set(-0.04, L.s * 0.08, -L.s * 0.07);
      L.shin.rotation.x = -0.1;
      L.ankle.rotation.set(-0.45, L.s * 0.25, 0);
    }
    const raise = o.raise || 0.5;
    this.torso.rotation.set(-raise + br * 0.01, 0, 0);
    // eyes follow the view; turning the head on the pillow
    const yaw = Math.max(-1.2, Math.min(1.2, o.lookYaw || 0));
    this.head.rotation.set(Math.max(-1.05, Math.min(0.7, (o.lookPitch || 0) - Math.PI / 2 + raise)), yaw, 0, 'YXZ');
    for (const e of this.eyes) { e.rotation.set(0, e.position.x > 0 ? 0.08 : -0.08, 0); }
    // one hand resting on the belly, the other beside the body
    const [left, right] = this.arms;
    right.shoulder.position.y = left.shoulder.position.y = 0.49 + br * 0.003;
    right.hand.rotation.set(0.3, 0, 0.6);
    left.upper.quaternion.setFromEuler(new THREE.Euler(0.08, 0, -0.2));
    left.fore.quaternion.setFromEuler(new THREE.Euler(0.25, 0.2, 0));
    left.hand.rotation.set(0, 0, 0);
    this.curlHand(right, 0.45, dt);
    this.curlHand(left, 0.6, dt);
    // blinking, or shut while asleep
    const B = this.blink;
    B.t -= dt;
    if (B.t <= 0 && B.ph <= 0) { B.ph = 1; B.t = 2 + Math.random() * 4; }
    if (B.ph > 0) B.ph = Math.max(0, B.ph - dt * 7);
    const shut = o.eyesClosed ? 1 : B.ph > 0 ? Math.sin(B.ph * Math.PI) : 0;
    for (const l of this.lids) l.rotation.x = -shut * 0.95;
    // put the hips on the anchor
    this.root.position.set(0, 0, 0);
    this.root.updateMatrixWorld(true);
    this.pelvis.getWorldPosition(_v);
    this.root.position.set(o.anchor.x - _v.x, o.anchor.y - _v.y, o.anchor.z - _v.z);
    this.root.updateMatrixWorld(true);
    // right hand laid on the belly (reached for with the arm's IK, elbow out to the side)
    this.reach(right, this.torso.localToWorld(_f.set(-0.03, 0.16, -0.135)), new THREE.Vector3(0.9, -0.2, 0.3));
    // the eye: between the eyes, a little in front of them
    this.head.localToWorld(this.eyeWorld.set(0, 0.145 + EYE_Y * 1.05, -0.13));
    this.walkAmp = 0;
    this.bodyYaw = null;
  }

  /** fingers relaxed (0) to a closed fist (1.4) */
  curlHand(A, c, dt) {
    A.curl += (c - A.curl) * Math.min(1, dt * 10);
    const k = A.curl, s = A.s;
    A.fingers.forEach((ch, i) => {
      const spread = (i - 1.5) * 0.06 * (1 - k / 1.4);
      ch[0].rotation.set(spread, 0, -s * k * 0.9);
      ch[1].rotation.z = -s * k * 1.15;
      ch[2].rotation.z = -s * k * 0.8;
    });
    // the thumb lies along the side of the index finger, closing over the fingers in a fist
    A.thumb[0].rotation.set(-0.5 - k * 0.25, -s * (0.3 + k * 0.4), -s * (0.25 + k * 0.35));
    A.thumb[1].rotation.z = -s * k * 0.5;
    A.thumb[2].rotation.z = -s * k * 0.6;
  }

  /** two-bone IK: put the hand of arm A on the world point target, elbow bending toward pole (torso space) */
  reach(A, target, pole) {
    const UL = 0.29, FL = 0.305;
    this.torso.updateWorldMatrix(true, false);
    const t = _v.copy(target);
    this.torso.worldToLocal(t);
    const s = A.shoulder.position;
    _d.copy(t).sub(s);
    const L = Math.min(Math.max(_d.length(), 0.08), UL + FL - 0.005);
    _d.normalize();
    const cosA = (UL * UL + L * L - FL * FL) / (2 * UL * L);
    const alpha = Math.acos(Math.min(1, Math.max(-1, cosA)));
    _p.copy(pole).addScaledVector(_d, -pole.dot(_d)).normalize();
    _e.copy(_d).multiplyScalar(Math.cos(alpha)).addScaledVector(_p, Math.sin(alpha)).normalize(); // upper arm direction
    A.upper.quaternion.setFromUnitVectors(DOWN, _e);
    // forearm: from elbow to target, expressed in the upper arm's frame
    _f.copy(_d).multiplyScalar(L).sub(_e.clone().multiplyScalar(UL)).normalize();
    _q.copy(A.upper.quaternion).invert();
    _f.applyQuaternion(_q);
    A.fore.quaternion.setFromUnitVectors(DOWN, _f);
  }

  /**
   * o: { eye (camera position), yaw (body heading), headYaw, headPitch, eyeH, seated,
   *      walkPhase, walking (0..1), roll, pitch, grip (world point of the rod handle) }
   */
  update(dt, o) {
    this.t += dt;
    if (o.lying) { this.lie(dt, o); return; }
    // the body turns smoothly toward the heading (a person cannot snap round); turning on the spot
    // makes it shuffle its feet
    if (this.bodyYaw === null || !o.smoothTurn) this.bodyYaw = o.yaw;
    const dy = Math.atan2(Math.sin(o.yaw - this.bodyYaw), Math.cos(o.yaw - this.bodyYaw));
    const turnRate = o.smoothTurn ? dy * Math.min(1, dt * 9) : 0;
    this.bodyYaw += o.smoothTurn ? turnRate : 0;
    const yaw = this.bodyYaw;
    const fwdX = -Math.sin(yaw), fwdZ = -Math.cos(yaw);
    // the eye sits a little in front of the skull's centre
    this.root.position.set(o.eye.x - fwdX * 0.07, o.eye.y - o.eyeH, o.eye.z - fwdZ * 0.07);
    this.root.rotation.set(o.pitch || 0, yaw, o.roll || 0, 'YXZ');
    this.walkAmp += ((o.walking || 0) - this.walkAmp) * Math.min(1, dt * 5);
    let a = Math.min(1, this.walkAmp);
    const run = Math.max(0, Math.min(1, this.walkAmp - 1.2));
    let ph = o.walkPhase || 0;
    const spin = dt > 0 ? Math.abs(turnRate / dt) : 0;
    if (a < 0.25 && spin > 0.6 && !o.seated) { this.turnPh += dt * 7; ph = this.turnPh; a = Math.max(a, 0.3); }

    if (o.seated) {
      // sitting on the boat bench, knees up
      this.pelvis.position.y = 0.33;
      for (const L of this.legs) { L.thigh.rotation.set(1.45, 0, L === this.legs[0] ? 0.08 : -0.08); L.shin.rotation.x = -1.5; }
      this.torso.rotation.x = -0.12;
      for (const L of this.legs) L.ankle.rotation.x = 0.3;
      this.pelvis.position.x = 0; this.pelvis.rotation.set(0, 0, 0);
      this.torso.rotation.y = 0; this.torso.rotation.z = 0;
    } else {
      // gait: the hip swings each leg through, the knee folds while the leg swings forward and gives a
      // little as the foot takes the weight, the ankle keeps the boot near level and rolls off the toe
      const stride = 0.4 + run * 0.25;
      this.legs.forEach((L, i) => {
        const p = ph + (i ? Math.PI : 0);
        const hip = Math.sin(p) * stride * a;
        const swing = Math.max(0, Math.cos(p - 0.35)); // leg travelling forward
        const load = Math.max(0, -Math.cos(p)) * Math.max(0, Math.sin(-p)); // just after heel strike
        const knee = (0.05 + swing ** 1.6 * (0.85 + run * 0.6) + load * 0.18) * a + 0.04;
        L.thigh.rotation.set(hip, 0, -L.s * (0.02 + 0.02 * a));
        L.shin.rotation.x = -knee;
        const toeOff = Math.max(0, -Math.sin(p)) * Math.max(0, Math.cos(p + 0.6)) * 0.5 * a;
        L.ankle.rotation.x = -(hip - knee) * 0.85 - toeOff;
      });
      // the hips rise over the standing leg, drop between steps, sway sideways and twist with the stride;
      // standing still the body breathes and slowly shifts its weight
      const breathe = Math.sin(this.t * 1.7);
      const idle = 1 - a;
      this.pelvis.position.y = 0.93 + Math.cos(ph * 2) * 0.022 * a - 0.03 * a - run * 0.04;
      this.pelvis.position.x = Math.sin(ph) * 0.03 * a + Math.sin(this.t * 0.45) * 0.012 * idle;
      this.pelvis.rotation.set(0, Math.sin(ph) * 0.14 * a, -Math.sin(ph) * 0.045 * a + Math.sin(this.t * 0.45) * 0.015 * idle);
      // the chest counter-rotates against the hips, leans into the walk (more when jogging) and breathes
      this.torso.rotation.y = -Math.sin(ph) * 0.2 * a;
      this.torso.rotation.z = Math.sin(ph) * 0.03 * a;
      this.torso.rotation.x = -(0.05 + run * 0.14) * a + breathe * 0.012 * idle;
    }
    // lean over the water: bend at the hips, eye position is kept by moving the feet back
    const lean = o.lean || 0;
    this.torso.rotation.x -= lean * 1.0;
    this.root.position.x += Math.sin(o.yaw) * lean * 0.6; // the eye moved forward, the feet stay put
    this.root.position.z += Math.cos(o.yaw) * lean * 0.6;
    this.root.position.y += lean * 0.24;
    // the head stays level and looks where the player looks, undoing the chest's twist and sway
    const steady = -(this.torso.rotation.y + this.pelvis.rotation.y);
    const nod = o.seated ? 0 : Math.sin(ph * 2) * 0.02 * a;
    // when nobody steers the head (seen from outside) the angler glances about by themself: a look out
    // to sea, down at the deck, back ahead; while walking mostly ahead along the way
    const G = this.gaze;
    if (o.freeHead) {
      const camFront = o.camRel !== null && o.camRel !== undefined && Math.abs(o.camRel) < 1.1;
      if (camFront && !G.camFront) G.next = Math.min(G.next, 0.4);
      G.camFront = camFront;
      G.next -= dt;
      if (G.next <= 0) {
        const walkingNow = a > 0.3;
        const r1 = Math.random(), r2 = Math.random();
        if (walkingNow) { G.tYaw = (r1 - 0.5) * 0.5; G.tPitch = -0.12 + (r2 - 0.5) * 0.15; G.next = 1.5 + Math.random() * 2; }
        // the camera is out in front: now and then look straight into it
        else if (o.camRel !== null && o.camRel !== undefined && Math.abs(o.camRel) < 1.1 && r1 < 0.55) { G.tYaw = o.camRel; G.tPitch = -0.02; G.next = 2 + Math.random() * 2.5; }
        else if (r1 < 0.35) { G.tYaw = 0; G.tPitch = -0.05; G.next = 1.5 + Math.random() * 2.5; }
        else { G.tYaw = (r2 - 0.5) * 1.6; G.tPitch = -0.25 + Math.random() * 0.35; G.next = 1.2 + Math.random() * 3; }
      }
    } else { G.tYaw = 0; G.tPitch = 0; }
    // the eyes jump first, the head follows smoothly
    G.yaw += (G.tYaw - G.yaw) * Math.min(1, dt * 3);
    G.pitch += (G.tPitch - G.pitch) * Math.min(1, dt * 3);
    const hYaw = wrap(o.headYaw || 0) + steady + wrap(o.yaw - yaw) + G.yaw;
    this.head.rotation.set(Math.max(-0.9, Math.min(0.7, (o.headPitch || 0) + G.pitch - this.torso.rotation.x * 0.8 + nod)),
      Math.max(-1.2, Math.min(1.2, hYaw)), -this.torso.rotation.z - this.pelvis.rotation.z + Math.sin(this.t * 0.37) * 0.03 * (1 - a), 'YXZ');
    for (const e of this.eyes) { e.rotation.y = (e.position.x > 0 ? 0.08 : -0.08) + (G.tYaw - G.yaw) * 0.6; e.rotation.x = -(G.tPitch - G.pitch) * 0.5; }
    // blink every few seconds (sometimes twice), and when the gaze jumps far
    const B = this.blink;
    B.t -= dt;
    if (B.t <= 0 && B.ph <= 0) { B.ph = 1; B.t = 2 + Math.random() * 4; if (Math.random() < 0.15) B.t = 0.35; }
    if (B.ph > 0) B.ph = Math.max(0, B.ph - dt * 7);
    const shut = B.ph > 0 ? Math.sin(B.ph * Math.PI) : 0;
    for (const l of this.lids) l.rotation.x = -shut * 0.95;
    // breathing lifts the shoulders a little
    const br = Math.sin(this.t * 1.7);
    for (const A of this.arms) A.shoulder.position.y = 0.49 + br * 0.004 * (1 - a) + (o.seated ? 0 : Math.abs(Math.sin(ph)) * 0.006 * a);

    // hands on the rod or the wheel when there is one; otherwise both arms hang relaxed and swing
    // against the legs on their side, elbows bending more on the forward swing and when jogging
    const [left, right] = this.arms;
    this.torso.updateWorldMatrix(true, false);
    if (o.grip) this.reach(right, o.grip, new THREE.Vector3(0.6, -0.6, 0.5));
    if (o.grip2) this.reach(left, o.grip2, new THREE.Vector3(-0.6, -0.7, 0.4));
    this.curlHand(right, o.grip ? 1.35 : 0.35 + run * 0.6, dt);
    this.curlHand(left, o.grip2 ? 1.35 : 0.35 + run * 0.6, dt);
    const legs = this.legs;
    for (const A of [left, right]) {
      if ((A === right && o.grip) || (A === left && o.grip2)) { A.hand.rotation.set(0, 0, 0); continue; }
      const leg = legs.find((L) => L.s === A.s);
      const p = ph + (legs.indexOf(leg) ? Math.PI : 0);
      const fwd = -Math.sin(p) * (0.38 + run * 0.25) * a; // opposite to the leg on the same side
      const idleSway = Math.sin(this.t * 1.7 + A.s) * 0.02 * (1 - a);
      A.upper.quaternion.setFromEuler(new THREE.Euler(fwd + 0.06 + idleSway, A.s * -0.12, A.s * (0.1 + 0.04 * a)));
      A.fore.quaternion.setFromEuler(new THREE.Euler(0.22 + Math.max(0, fwd) * 0.7 + run * 1.0 + 0.08 * a, A.s * 0.25, 0));
      // the hand trails the swing of the forearm
      const wi = A.s < 0 ? 0 : 1;
      this.wrist[wi] += (-fwd * 0.35 - this.wrist[wi]) * Math.min(1, dt * 6);
      A.hand.rotation.set(this.wrist[wi], 0, -A.s * 0.08);
    }
  }
}
