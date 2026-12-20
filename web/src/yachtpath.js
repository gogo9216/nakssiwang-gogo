// Tap-to-walk on the yacht: a fine grid over the deck plan (from yachtFloor), A* through it, and the
// path pulled tight so the angler walks in straight lines and smooth turns instead of grid steps.
import { yachtFloor } from './yacht.js';

const C = 0.1, X0 = -2.6, Z0 = -9.6, NX = 53, NZ = 190;
// one grid per level: 0 the main deck, 1 the flybridge
const GR = [null, null];
let grid = null, near = null, LV = 0;
const floor = (x, z) => yachtFloor(x, z, LV);
function use(lvl) {
  LV = lvl;
  if (!GR[lvl]) { build(); GR[lvl] = { grid, near }; }
  ({ grid, near } = GR[lvl]);
}
function build() {
  grid = new Float32Array(NX * NZ);
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    const f = floor(X0 + i * C, Z0 + j * C);
    grid[j * NX + i] = f === null ? NaN : f;
  }
  // how close each cell is to a wall or a piece of furniture (0 = touching, 3+ = clear): the path
  // keeps a little away from them so the walker does not scrape along edges and corners
  near = new Uint8Array(NX * NZ).fill(3);
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) {
    if (!Number.isNaN(grid[j * NX + i])) continue;
    for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
      const ni = i + di, nj = j + dj;
      if (ni < 0 || nj < 0 || ni >= NX || nj >= NZ) continue;
      const k = nj * NX + ni, d = Math.max(Math.abs(di), Math.abs(dj));
      if (d < near[k]) near[k] = d;
    }
  }
}
/** the walkable grid cell nearest to (x, z) within r metres (the cell a point rounds to may lie just
 *  inside a wall even when the point itself is walkable, e.g. standing right against a table) */
function nearestCell(x, z, r = 0.6) {
  const [ci, cj] = cell(x, z);
  if (!Number.isNaN(at(ci, cj))) return [ci, cj];
  const n = Math.ceil(r / C);
  let best = null, bd = 1e9;
  for (let dj = -n; dj <= n; dj++) for (let di = -n; di <= n; di++) {
    if (Number.isNaN(at(ci + di, cj + dj))) continue;
    const [px, pz] = pos(ci + di, cj + dj);
    const d = (px - x) ** 2 + (pz - z) ** 2;
    if (d < bd) { bd = d; best = [ci + di, cj + dj]; }
  }
  return best;
}
const at = (i, j) => (i < 0 || j < 0 || i >= NX || j >= NZ ? NaN : grid[j * NX + i]);
const cell = (x, z) => [Math.round((x - X0) / C), Math.round((z - Z0) / C)];
const pos = (i, j) => [X0 + i * C, Z0 + j * C];

/** the walkable spot nearest to local (x, z) within r metres, or null */
export function nearestWalkable(x, z, r = 2, lvl = 0) {
  use(lvl);
  if (floor(x, z) !== null) return [x, z];
  const [ci, cj] = cell(x, z);
  const n = Math.ceil(r / C);
  let best = null, bd = 1e9;
  for (let dj = -n; dj <= n; dj++) for (let di = -n; di <= n; di++) {
    if (Number.isNaN(at(ci + di, cj + dj))) continue;
    const [px, pz] = pos(ci + di, cj + dj);
    const d = (px - x) ** 2 + (pz - z) ** 2;
    if (d < bd && d < r * r) { bd = d; best = [px, pz]; }
  }
  return best;
}

/** can the angler walk straight from a to b (no wall, furniture or step in between)? */
function clear(ax, az, bx, bz) {
  const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 0.05));
  let prev = floor(ax, az);
  for (let k = 1; k <= n; k++) {
    const f = floor(ax + (bx - ax) * (k / n), az + (bz - az) * (k / n));
    if (f === null || (prev !== null && Math.abs(f - prev) > 0.3)) return false;
    prev = f;
  }
  return true;
}

/** path from local (sx, sz) to (gx, gz) as [[x, z], ...] (first point excluded), or null */
export function findPath(sx, sz, gx, gz, lvl = 0) {
  use(lvl);
  if (clear(sx, sz, gx, gz)) return [[gx, gz]];
  const sc = nearestCell(sx, sz), gc = nearestCell(gx, gz);
  if (!sc || !gc) return null;
  const [si, sj] = sc, [gi, gj] = gc;
  const g = floor(gx, gz) !== null ? [gx, gz] : pos(gi, gj);
  const N = NX * NZ, start = sj * NX + si, goal = gj * NX + gi;
  const gs = new Float32Array(N).fill(Infinity), from = new Int32Array(N).fill(-1), closed = new Uint8Array(N);
  // binary heap of [f, index]
  const heap = [];
  const push = (f, i) => {
    heap.push([f, i]);
    let k = heap.length - 1;
    while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; }
  };
  const pop = () => {
    const top = heap[0], last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      let k = 0;
      for (;;) {
        const l = 2 * k + 1, r = l + 1;
        let m = k;
        if (l < heap.length && heap[l][0] < heap[m][0]) m = l;
        if (r < heap.length && heap[r][0] < heap[m][0]) m = r;
        if (m === k) break;
        [heap[m], heap[k]] = [heap[k], heap[m]]; k = m;
      }
    }
    return top;
  };
  const h = (i) => Math.hypot((i % NX) - gi, Math.floor(i / NX) - gj);
  gs[start] = 0;
  push(h(start), start);
  let found = false;
  while (heap.length) {
    const [, cur] = pop();
    if (closed[cur]) continue;
    closed[cur] = 1;
    if (cur === goal) { found = true; break; }
    const ci = cur % NX, cj = (cur - ci) / NX, cf = grid[cur];
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      if (!di && !dj) continue;
      const ni = ci + di, nj = cj + dj, nf = at(ni, nj);
      if (Number.isNaN(nf) || Math.abs(nf - cf) > 0.3) continue;
      if (di && dj && (Number.isNaN(at(ci + di, cj)) || Number.isNaN(at(ci, cj + dj)))) continue; // no cutting corners
      const ni_ = nj * NX + ni;
      if (closed[ni_]) continue;
      const ng = gs[cur] + (di && dj ? Math.SQRT2 : 1) * (1 + [1.2, 0.5, 0.15, 0][near[ni_]]);
      if (ng < gs[ni_]) { gs[ni_] = ng; from[ni_] = cur; push(ng + h(ni_), ni_); }
    }
  }
  if (!found) return null;
  const raw = [];
  for (let i = goal; i !== -1; i = from[i]) raw.push(pos(i % NX, Math.floor(i / NX)));
  raw.reverse();
  raw[raw.length - 1] = g;
  // pull the string tight: from each corner jump to the farthest point still in straight sight
  const out = [];
  let cx = sx, cz = sz, k = 0;
  while (k < raw.length) {
    let far = k;
    for (let j = raw.length - 1; j > k; j--) if (clear(cx, cz, raw[j][0], raw[j][1])) { far = j; break; }
    out.push(raw[far]);
    [cx, cz] = raw[far];
    k = far + 1;
  }
  return out;
}
