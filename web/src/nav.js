// Yacht navigation: a sea chart rendered from the terrain, a minimap around the yacht, and route
// planning for the autopilot (A* over a coarse grid of open water, then straightened).
//
// Chart orientation: the shore (z ≈ 0) at the bottom, the open sea (-z) at the top, x to the right.

const CELL = 16;      // planning grid, metres
const CLEAR = 13;     // the hull needs this much open water around a route point

export class SeaChart {
  /**
   * ext: { x0, x1, z0, z1 } world bounds (z0 = far sea, z1 = shore side)
   * heightAt(x, z): terrain height; canBe(x, z): open, deep water the yacht may be at
   */
  constructor(ext, heightAt, canBe, opts = {}) {
    this.ext = ext; this.heightAt = heightAt; this.canBe = canBe;
    this.W = Math.round((ext.x1 - ext.x0) / 4);
    this.H = Math.round((ext.z1 - ext.z0) / 4);
    this.landmarks = opts.landmarks || [];
    this.canvas = this.render();
    this.buildGrid();
  }
  /** world -> chart pixel */
  toPx(x, z) { const e = this.ext; return [(x - e.x0) / (e.x1 - e.x0) * this.W, (z - e.z0) / (e.z1 - e.z0) * this.H]; }
  /** chart pixel -> world */
  toWorld(px, py) { const e = this.ext; return [e.x0 + px / this.W * (e.x1 - e.x0), e.z0 + py / this.H * (e.z1 - e.z0)]; }

  render() {
    const cv = document.createElement('canvas');
    cv.width = this.W; cv.height = this.H;
    const g = cv.getContext('2d'), img = g.createImageData(this.W, this.H), d = img.data;
    const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    const DEEP = [14, 46, 86], MID = [26, 92, 140], SHAL = [70, 170, 190], SAND = [222, 206, 160], GRASS = [92, 128, 64], ROCK = [128, 122, 112], SNOW = [236, 240, 244];
    for (let j = 0; j < this.H; j++) {
      for (let i = 0; i < this.W; i++) {
        const [x, z] = this.toWorld(i + 0.5, j + 0.5);
        const h = this.heightAt(x, z);
        let c;
        if (h < -6) c = mix(MID, DEEP, Math.min(1, (-h - 6) / 10));
        else if (h < 0) c = mix(SHAL, MID, Math.min(1, -h / 6));
        else if (h < 1.2) c = SAND;
        else if (h < 26) c = mix(GRASS, ROCK, Math.max(0, (h - 14) / 12));
        else c = mix(ROCK, SNOW, Math.min(1, (h - 40) / 30));
        // a faint lighter band for water the yacht can't use (too shallow)
        if (h < 0 && h > -2.6) c = mix(c, [150, 210, 210], 0.35);
        const k = (j * this.W + i) * 4;
        d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    // landmarks (lighthouse, breakwater)
    g.globalAlpha = 0.9;
    for (const L of this.landmarks) {
      const [px, py] = this.toPx(L.x, L.z);
      g.font = `${L.size || 12}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(L.icon, px, py);
    }
    g.globalAlpha = 1;
    return cv;
  }

  // ------------------------------------------------------------- planning
  buildGrid() {
    const e = this.ext;
    this.gw = Math.ceil((e.x1 - e.x0) / CELL); this.gh = Math.ceil((e.z1 - e.z0) / CELL);
    this.open = new Uint8Array(this.gw * this.gh);
    for (let j = 0; j < this.gh; j++) for (let i = 0; i < this.gw; i++) {
      const [x, z] = this.cellCenter(i, j);
      this.open[j * this.gw + i] = this.clear(x, z) ? 1 : 0;
    }
  }
  cellCenter(i, j) { return [this.ext.x0 + (i + 0.5) * CELL, this.ext.z0 + (j + 0.5) * CELL]; }
  cellOf(x, z) { return [Math.floor((x - this.ext.x0) / CELL), Math.floor((z - this.ext.z0) / CELL)]; }
  clear(x, z) {
    if (!this.canBe(x, z)) return false;
    for (let a = 0; a < 8; a++) {
      const t = a * Math.PI / 4;
      if (!this.canBe(x + Math.cos(t) * CLEAR, z + Math.sin(t) * CLEAR)) return false;
    }
    return true;
  }
  /** open water along a straight leg (sampled every few metres) */
  lineClear(ax, az, bx, bz) {
    const L = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.ceil(L / 5));
    for (let k = 1; k <= n; k++) {
      const t = k / n, x = ax + (bx - ax) * t, z = az + (bz - az) * t;
      if (!this.canBe(x, z)) return false;
      // a little clearance to the sides too
      const nx = -(bz - az) / L * 8, nz = (bx - ax) / L * 8;
      if (!this.canBe(x + nx, z + nz) || !this.canBe(x - nx, z - nz)) return false;
    }
    return true;
  }
  /** nearest open cell to a point (within maxR metres), or null */
  nearestOpen(x, z, maxR = 80) {
    const [ci, cj] = this.cellOf(x, z), R = Math.ceil(maxR / CELL);
    let best = null, bd = 1e9;
    for (let dj = -R; dj <= R; dj++) for (let di = -R; di <= R; di++) {
      const i = ci + di, j = cj + dj;
      if (i < 0 || j < 0 || i >= this.gw || j >= this.gh || !this.open[j * this.gw + i]) continue;
      const [cx, cz] = this.cellCenter(i, j), dd = (cx - x) ** 2 + (cz - z) ** 2;
      if (dd < bd && dd <= maxR * maxR) { bd = dd; best = [i, j]; }
    }
    return best;
  }
  /**
   * A route from (sx, sz) to (tx, tz) as world waypoints [[x, z], ...] ending at the goal, or null
   * when the goal can't be reached. The goal is moved onto open water nearby if it is on land.
   */
  route(sx, sz, tx, tz) {
    const goalCell = this.nearestOpen(tx, tz, 90);
    if (!goalCell) return null;
    const goal = this.clear(tx, tz) ? [tx, tz] : this.cellCenter(...goalCell);
    if (this.lineClear(sx, sz, goal[0], goal[1])) return { pts: [goal], goal };
    const startCell = this.nearestOpen(sx, sz, 60);
    if (!startCell) return null;
    const W = this.gw, idx = (i, j) => j * W + i;
    const s = idx(...startCell), t = idx(...goalCell);
    const gScore = new Float32Array(W * this.gh).fill(Infinity), from = new Int32Array(W * this.gh).fill(-1);
    const closed = new Uint8Array(W * this.gh);
    const heap = []; // [f, node]
    const push = (f, n) => { heap.push([f, n]); let k = heap.length - 1; while (k > 0) { const p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; [heap[p], heap[k]] = [heap[k], heap[p]]; k = p; } };
    const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let k = 0; for (;;) { const l = 2 * k + 1, r = l + 1; let m = k; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === k) break; [heap[m], heap[k]] = [heap[k], heap[m]]; k = m; } } return top; };
    const [gi, gj] = goalCell;
    const hz = (i, j) => Math.hypot(i - gi, j - gj);
    gScore[s] = 0; push(hz(...startCell), s);
    let found = false;
    while (heap.length) {
      const [, n] = pop();
      if (closed[n]) continue;
      closed[n] = 1;
      if (n === t) { found = true; break; }
      const i = n % W, j = (n / W) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const a = i + di, b = j + dj;
        if (a < 0 || b < 0 || a >= W || b >= this.gh) continue;
        const m = idx(a, b);
        if (!this.open[m] || closed[m]) continue;
        if (di && dj && (!this.open[idx(i + di, j)] || !this.open[idx(i, j + dj)])) continue; // no corner cutting
        const g2 = gScore[n] + (di && dj ? 1.4142 : 1);
        if (g2 < gScore[m]) { gScore[m] = g2; from[m] = n; push(g2 + hz(a, b), m); }
      }
    }
    if (!found) return null;
    const cells = [];
    for (let n = t; n !== -1; n = from[n]) cells.push(this.cellCenter(n % W, (n / W) | 0));
    cells.reverse();
    cells[cells.length - 1] = goal;
    // straighten: from each point jump to the farthest one still in clear sight
    const pts = [];
    let cur = [sx, sz], k = 0;
    while (k < cells.length) {
      let far = k;
      for (let q = cells.length - 1; q > k; q--) if (this.lineClear(cur[0], cur[1], cells[q][0], cells[q][1])) { far = q; break; }
      pts.push(cells[far]);
      cur = cells[far]; k = far + 1;
    }
    return { pts, goal };
  }
}
