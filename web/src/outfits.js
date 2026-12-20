// Outfits (v8.9): the angler's clothes, bought in the shop and changed in the inventory.
// The body's painted texture keeps its check, twill, seams and pockets; an outfit only dyes them:
//   shirt: { style: 'check', c: main colour, c2: colour of the dark check lines } — flannel in new colours
//          { style: 'solid', c }  — plain cotton (the check is flattened away)
//          { style: 'camo', c: [three colours] } — blotchy hunting camouflage
//   pants: colour the stone twill is dyed to, vest: colour (null = no vest), hat: colour of the canvas hat
import * as THREE from 'three';
import { HUMAN } from './human_data.js';

export const OUTFITS = [
  { id: 'basic', name: '기본 낚시복', icon: '🧑‍🌾', price: 0,
    desc: '빨간 플란넬 셔츠에 카키 조끼 · 처음부터 입고 있던 옷',
    shirt: null, pants: null, vest: undefined, hat: null, sw: ['#a8322c', '#6f6a54', '#60663e'] },
  { id: 'blue', name: '블루 플란넬', icon: '🔵', price: 3000,
    desc: '파란 체크 셔츠와 진청 바지, 회색 조끼 · 호숫가에 잘 어울려요',
    shirt: { style: 'check', c: '#2f5f9e', c2: '#14223a' }, pants: '#2e3a52', vest: '#6c6f72', hat: '#3a4a64', sw: ['#2f5f9e', '#2e3a52', '#6c6f72'] },
  { id: 'forest', name: '숲속 플란넬', icon: '🌲', price: 3500,
    desc: '초록·검정 체크 셔츠와 갈색 바지 · 안개계곡 감성',
    shirt: { style: 'check', c: '#3c6b3a', c2: '#141a12' }, pants: '#5a4630', vest: '#4a3a28', hat: '#6b5a3c', sw: ['#3c6b3a', '#5a4630', '#4a3a28'] },
  { id: 'linen', name: '여름 리넨', icon: '👒', price: 6000,
    desc: '조끼 없이 하얀 리넨 셔츠와 베이지 면바지 · 가볍고 시원하게',
    shirt: { style: 'solid', c: '#e9e4d8' }, pants: '#c4b291', vest: null, hat: '#e0d3a8', sw: ['#e9e4d8', '#c4b291', '#e0d3a8'] },
  { id: 'black', name: '블랙 워크웨어', icon: '🖤', price: 9000,
    desc: '검정·회색 체크 셔츠에 차콜 바지, 검은 조끼 · 시크한 밤낚시 룩',
    shirt: { style: 'check', c: '#4a4c50', c2: '#0d0d0f' }, pants: '#2a2b2e', vest: '#1c1d1f', hat: '#26272a', sw: ['#4a4c50', '#2a2b2e', '#1c1d1f'] },
  { id: 'safety', name: '바다 안전복', icon: '🦺', price: 12000,
    desc: '네이비 셔츠 위에 주황 구명조끼 · 방파제·먼바다에서 눈에 확 띄어요',
    shirt: { style: 'solid', c: '#25324e' }, pants: '#33363c', vest: '#f06a1c', hat: '#f0f0ea', sw: ['#25324e', '#f06a1c', '#33363c'] },
  { id: 'camo', name: '헌터 카모', icon: '🪖', price: 15000,
    desc: '얼룩무늬 위장 셔츠와 올리브 바지 · 물고기도 못 알아봐요',
    shirt: { style: 'camo', c: ['#5b6440', '#3a3a28', '#8a8460'] }, pants: '#4c4e34', vest: '#3e4230', hat: '#55583c', sw: ['#5b6440', '#3a3a28', '#8a8460'] },
  { id: 'marine', name: '요트 마린룩', icon: '⚓', price: 40000,
    desc: '네이비 셔츠에 하얀 바지, 하얀 모자 · 요트 주인의 품격',
    shirt: { style: 'solid', c: '#1d2c52' }, pants: '#ecebe4', vest: null, hat: '#f4f3ee', sw: ['#1d2c52', '#ecebe4', '#f4f3ee'] },
  { id: 'king', name: '낚시왕의 예복', icon: '👑', price: 120000, lv: 10,
    desc: '버건디 셔츠에 금빛 조끼와 모자 · 낚시왕만 입을 수 있는 옷',
    shirt: { style: 'solid', c: '#6e1a2a' }, pants: '#1e1e24', vest: '#c79a3a', hat: '#d4a843', sw: ['#6e1a2a', '#c79a3a', '#1e1e24'] },
];
export const outfitById = (id) => OUTFITS.find((o) => o.id === id) || OUTFITS[0];

// ------------------------------------------------------------------ dyeing
const rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const lumOf = (d, i) => 0.3 * d[i] + 0.59 * d[i + 1] + 0.11 * d[i + 2];
function loadImg(src) {
  return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
}
function pixels(img, w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(img, 0, 0, w, h);
  return { c, g, id: g.getImageData(0, 0, w, h) };
}
function toTex(c, ref) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (ref) { t.flipY = ref.flipY; t.wrapS = ref.wrapS; t.wrapT = ref.wrapT; t.repeat.copy(ref.repeat); }
  return t;
}
// soft blobs for the camo: value noise on a coarse grid, smoothly interpolated
function camoNoise(w, h, cell, seed) {
  const gw = Math.ceil(w / cell) + 2, gh = Math.ceil(h / cell) + 2, grid = new Float32Array(gw * gh);
  let s = seed;
  for (let i = 0; i < grid.length; i++) grid[i] = ((s = (s * 16807) % 2147483647) / 2147483647);
  return (x, y) => {
    const fx = x / cell, fy = y / cell, ix = fx | 0, iy = fy | 0;
    let tx = fx - ix, ty = fy - iy; tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
    const a = grid[iy * gw + ix], b = grid[iy * gw + ix + 1], c = grid[(iy + 1) * gw + ix], d = grid[(iy + 1) * gw + ix + 1];
    return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
  };
}

let base = null; // the undyed images, loaded once
async function bases() {
  if (!base) {
    base = Promise.all([loadImg(HUMAN.tex.body), loadImg(HUMAN.tex.cloth), loadImg(HUMAN.tex.vest)]).then(([body, cloth, vest]) => {
      const W = body.width, H = body.height;
      const B = pixels(body, W, H).id.data, M = pixels(cloth, W, H).id.data;
      // mean brightness of the shirt and the trousers as painted, and the spread of the check
      let ss = 0, sn = 0, ps = 0, pn = 0;
      for (let i = 0; i < B.length; i += 4) {
        if (M[i] > 200) { ss += lumOf(B, i); sn++; }
        if (M[i + 1] > 200) { ps += lumOf(B, i); pn++; }
      }
      const V = pixels(vest, vest.width, vest.height).id.data;
      // (only the painted cloth: the black outside the uv islands would drag the mean down)
      let vs = 0, vn = 0;
      for (let i = 0; i < V.length; i += 4) { const l = lumOf(V, i); if (l > 24) { vs += l; vn++; } }
      return { W, H, B, M, vest, V, shirtL: ss / Math.max(1, sn), pantsL: ps / Math.max(1, pn), vestL: vs / Math.max(1, vn) };
    });
  }
  return base;
}

/** a body texture with the outfit's shirt and trousers */
async function dyeBody(o, ref) {
  const S = await bases();
  const { W, H, B, M } = S;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const out = g.createImageData(W, H), D = out.data;
  D.set(B);
  const sh = o.shirt, pc = o.pants && rgb(o.pants);
  const c1 = sh && (sh.style === 'camo' ? sh.c.map(rgb) : rgb(sh.c)), c2 = sh && sh.c2 && rgb(sh.c2);
  const n1 = sh && sh.style === 'camo' ? camoNoise(W, H, W / 48, 7) : null, n2 = n1 && camoNoise(W, H, W / 90, 19);
  for (let i = 0, p = 0; i < D.length; i += 4, p++) {
    const ms = M[i] / 255, mp = M[i + 1] / 255;
    if (sh && ms > 0.02) {
      const L = lumOf(B, i) / S.shirtL, shade = Math.min(1.25, (M[i + 2] / 255) * 1.2 || 1);
      let r, gg, b;
      if (sh.style === 'check') {
        // the painted check's light and dark run between the dark line colour and the main colour
        const t = Math.max(0, Math.min(1.15, (L - 0.45) / 0.75));
        r = c2[0] + (c1[0] - c2[0]) * t; gg = c2[1] + (c1[1] - c2[1]) * t; b = c2[2] + (c1[2] - c2[2]) * t;
      } else if (sh.style === 'camo') {
        const x = p % W, y = (p / W) | 0, v = n1(x, y) * 0.7 + n2(x, y) * 0.3;
        const k = v < 0.42 ? c1[1] : v < 0.6 ? c1[0] : c1[2];
        r = k[0] * shade; gg = k[1] * shade; b = k[2] * shade;
      } else {
        // plain cloth: the check is flattened to a faint weave, the folds stay
        const f = shade * (0.94 + 0.06 * Math.min(1.6, L));
        r = c1[0] * f; gg = c1[1] * f; b = c1[2] * f;
      }
      D[i] = D[i] * (1 - ms) + r * ms; D[i + 1] = D[i + 1] * (1 - ms) + gg * ms; D[i + 2] = D[i + 2] * (1 - ms) + b * ms;
    } else if (pc && mp > 0.02) {
      const L = Math.min(1.6, lumOf(B, i) / S.pantsL);
      D[i] = D[i] * (1 - mp) + pc[0] * L * mp; D[i + 1] = D[i + 1] * (1 - mp) + pc[1] * L * mp; D[i + 2] = D[i + 2] * (1 - mp) + pc[2] * L * mp;
    }
  }
  g.putImageData(out, 0, 0);
  return toTex(c, ref);
}
/** the vest (or the canvas hat) dyed to a colour, keeping its own light and dark */
function dyeImage(src, L0, col, ref) {
  const w = src.width, h = src.height;
  const { c, g, id } = pixels(src, w, h);
  const d = id.data, k = rgb(col);
  for (let i = 0; i < d.length; i += 4) {
    const L = Math.min(1.7, lumOf(d, i) / L0);
    d[i] = k[0] * L; d[i + 1] = k[1] * L; d[i + 2] = k[2] * L;
  }
  g.putImageData(id, 0, 0);
  return toTex(c, ref);
}

const cache = new Map();
/** dress the avatar in an outfit: swaps the textures (made once per outfit, then reused) */
export async function dress(avatar, o) {
  const m = avatar.mat;
  if (!m) return;
  if (!m.orig) m.orig = { body: m.body.map, vest: m.vest.map, hat: m.hat.map };
  avatar.outfitId = o.id;
  let T = cache.get(o.id);
  if (!T) {
    const S = await bases();
    T = {
      body: o.shirt || o.pants ? await dyeBody(o, m.orig.body) : m.orig.body,
      vest: o.vest ? dyeImage(S.vest, S.vestL, o.vest, m.orig.vest) : m.orig.vest,
      hat: o.hat ? dyeImage(m.orig.hat.image, hatL(m.orig.hat.image), o.hat, m.orig.hat) : m.orig.hat,
    };
    cache.set(o.id, T);
  }
  if (avatar.outfitId !== o.id) return; // changed again meanwhile
  m.body.map = T.body; m.vest.map = T.vest; m.hat.map = T.hat;
  m.body.needsUpdate = m.vest.needsUpdate = m.hat.needsUpdate = true;
  avatar.vestMesh.visible = o.vest !== null;
}
function hatL(c) {
  const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
  let s = 0;
  for (let i = 0; i < d.length; i += 4) s += lumOf(d, i);
  return s / (d.length / 4);
}
/** an outfit's swatch for the shop and the inventory: shirt, trousers / vest, accent */
export const outfitSwatch = (o) => `background:linear-gradient(135deg, ${o.sw[0]} 0 45%, ${o.sw[1]} 45% 75%, ${o.sw[2]} 75%)`;
