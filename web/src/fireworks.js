// Fireworks: shells bought in the shop are launched over the water at night.
// Everything is one additive THREE.Points cloud (rocket trails, bursts, glow flashes), simulated on the CPU.
import * as THREE from 'three';
import { terrainHeight } from './world.js';

const MAX = 7000;
const G = 9.0; // gravity used for the sparks (a little lighter than real, so bursts hang in the sky)

const PALETTES = [
  ['#ff3b3b', '#ffd23b'], ['#3bb0ff', '#ffffff'], ['#a64bff', '#ff6be0'], ['#3bff8a', '#d8ff3b'],
  ['#ffb03b', '#ff5a1e'], ['#ff6be0', '#6be6ff'], ['#ffffff', '#ffe08a'], ['#ff3b3b', '#3bb0ff'],
];
const GOLD = '#ffc45a';
export const BURSTS = ['peony', 'peony', 'chrys', 'willow', 'ring', 'strobe', 'palm', 'double'];

const rnd = (a, b) => a + Math.random() * (b - a);
const tmpC = new THREE.Color();

export class Fireworks {
  constructor(scene) {
    this.scene = scene;
    this.n = 0; // live particles, packed at the front of the arrays
    this.pos = new Float32Array(MAX * 3);
    this.col = new Float32Array(MAX * 3);
    this.size = new Float32Array(MAX);
    this.alpha = new Float32Array(MAX);
    this.seed = new Float32Array(MAX);
    this.vel = new Float32Array(MAX * 3);
    this.life = new Float32Array(MAX);
    this.max = new Float32Array(MAX);
    this.drag = new Float32Array(MAX);
    this.grav = new Float32Array(MAX);
    this.s0 = new Float32Array(MAX);
    this.twk = new Float32Array(MAX); // twinkle (strobe) amount, carried in the seed's sign
    this.shells = [];
    this.queue = []; // [time, fn] scheduled launches of a show
    this.time = 0;
    this.onBurst = null; // (distance, kind) for sound/haptics
    this.onLaunch = null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('alpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setAttribute('seed', new THREE.BufferAttribute(this.seed, 1).setUsage(THREE.DynamicDrawUsage));
    geo.setDrawRange(0, 0);
    this.u = { uScale: { value: 400 }, uTime: { value: 0 } };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.u,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      vertexShader: `
        attribute vec3 color; attribute float size; attribute float alpha; attribute float seed;
        uniform float uScale; uniform float uTime;
        varying vec3 vCol; varying float vA;
        void main() {
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(size * uScale / max(1.0, -mv.z), 2.0, 220.0);
          float tw = seed < 0.0 ? step(0.45, fract(uTime * 11.0 + seed * 7.3)) : 1.0; // strobes blink
          vCol = color; vA = alpha * tw;
        }`,
      fragmentShader: `
        varying vec3 vCol; varying float vA;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          float r = dot(q, q);
          if (r > 1.0) discard;
          float glow = exp(-r * 3.2);
          float core = exp(-r * 18.0);
          gl_FragColor = vec4((vCol * glow * 1.5 + vec3(core) * 0.9) * vA, 1.0);
        }`,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 8;
    this.geo = geo;
    scene.add(this.points);
    // the reflection on the water: every spark mirrored below the surface, drawn where its ray meets the water
    // (so land and the pier still hide it), as a narrow shimmering streak. Works at every graphics quality.
    this.ru = { uScale: this.u.uScale, uTime: this.u.uTime, uCam: { value: new THREE.Vector3() } };
    this.refl = new THREE.Points(geo, new THREE.ShaderMaterial({
      uniforms: this.ru,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      vertexShader: `
        attribute vec3 color; attribute float size; attribute float alpha; attribute float seed;
        uniform float uScale; uniform float uTime; uniform vec3 uCam;
        varying vec3 vCol; varying float vA; varying float vSeed;
        void main() {
          vec3 m = vec3(position.x, -position.y, position.z);
          m.x += sin(m.z * 0.21 + uTime * 2.6 + position.y * 0.15) * (0.4 + position.y * 0.03); // ripples bend it
          vec3 d = m - uCam;
          float t = uCam.y / max(1e-3, uCam.y - m.y) * 0.997;
          vec3 w = uCam + d * t;
          vec4 mv = viewMatrix * vec4(w, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = clamp(size * uScale / max(1.0, length(d)) * 1.35, 2.0, 240.0);
          float tw = seed < 0.0 ? step(0.45, fract(uTime * 11.0 + seed * 7.3)) : 1.0;
          vCol = color; vSeed = abs(seed);
          vA = alpha * tw * 1.05 * smoothstep(0.3, 4.0, position.y);
        }`,
      fragmentShader: `
        uniform float uTime;
        varying vec3 vCol; varying float vA; varying float vSeed;
        void main() {
          vec2 q = gl_PointCoord * 2.0 - 1.0;
          q.x *= 2.2; // a tall, thin streak
          float r = dot(q, q);
          if (r > 1.0) discard;
          float glow = exp(-r * 2.0) * 1.3;
          float shim = 0.7 + 0.45 * sin(gl_FragCoord.y * 0.7 + uTime * 18.0 + vSeed * 40.0);
          gl_FragColor = vec4(vCol * glow * shim * vA, 1.0);
        }`,
    }));
    this.refl.frustumCulled = false;
    this.refl.renderOrder = 9;
    scene.add(this.refl);
  }

  get busy() { return this.n > 0 || this.shells.length > 0 || this.queue.length > 0; }

  add(x, y, z, vx, vy, vz, color, size, life, drag, grav, twinkle = 0) {
    if (this.n >= MAX) return;
    const k = this.sc || 1; // burst scale of the shell being burst (nearer shells burst smaller)
    vx *= k; vy *= k; vz *= k; size *= k; grav *= k;
    const i = this.n++;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    tmpC.set(color);
    this.col[i * 3] = tmpC.r; this.col[i * 3 + 1] = tmpC.g; this.col[i * 3 + 2] = tmpC.b;
    this.size[i] = this.s0[i] = size;
    this.life[i] = 0; this.max[i] = life; this.drag[i] = drag; this.grav[i] = grav;
    this.alpha[i] = 1;
    this.seed[i] = (twinkle ? -1 : 1) * (0.05 + Math.random());
  }

  /** a single shell from just in front of the camera, out over the water */
  /**
   * Where a shell fired at elevation `angle` (degrees, as seen from the angler) goes: the hand it leaves from,
   * the burst point above open water and the flight. jitter: small random spread (off for the aiming preview).
   */
  aim(camera, angle = 35, jitter = true) {
    const d = new THREE.Vector3(); camera.getWorldDirection(d); d.y = 0;
    if (d.lengthSq() < 1e-4) d.set(0, 0, -1);
    d.normalize();
    const side = new THREE.Vector3(-d.z, 0, d.x);
    const th = THREE.MathUtils.degToRad(angle + (jitter ? rnd(-3, 3) : 0));
    // the burst point: above open water, with no hill between it and the angler (a shell hidden behind a hill
    // would show its reflection on the near water before itself)
    const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z;
    const clear = (x, z) => {
      if (terrainHeight(x, z) > -0.4) return false;
      for (let s = 0.06; s < 1; s += 0.03) { // and no hill in between, so the arc stays in sight
        if (terrainHeight(cx + (x - cx) * s, cz + (z - cz) * s) > cy + (0.5 - cy) * s - 0.25) return false;
      }
      return true;
    };
    // a steeper shot bursts nearer and higher: the flight length stays about the same
    const reach = 185 * Math.cos(th);
    let x = 0, z = 0, dist = 0, ok = false;
    for (let i = 0; i < 40 && !ok; i++) {
      const f = i < 10 ? 1 : i < 20 ? 0.62 : i < 30 ? 0.4 : 0.24;
      dist = Math.max(12, (jitter ? rnd(0.88, 1.08) : 1) * reach * f);
      const lat = (jitter ? rnd(-0.12, 0.12) : 0) * dist;
      x = cx + d.x * dist + side.x * lat; z = cz + d.z * dist + side.z * lat;
      ok = clear(x, z);
    }
    if (!ok) { dist = Math.max(12, 30 * Math.cos(th)); x = cx + d.x * dist; z = cz + d.z * dist; }
    const apex = Math.min(150, dist * Math.tan(th));
    // the same look from any distance: burst size follows the distance to the burst
    const sc = Math.min(1, Math.max(0.2, Math.hypot(dist, apex) / 185));
    // fired by the angler: the rocket leaves from just in front of their hands and climbs to the burst point
    const x0 = cx + d.x * 1.2 + side.x * 0.35, z0 = cz + d.z * 1.2 + side.z * 0.35, y0 = cy - 0.55;
    const g = 3, T = 2.2 + sc * 1.0; // light gravity: an almost straight climb, so the rocket stays in view
    return { x0, y0, z0, x, z, apex, sc, g, T, vx: (x - x0) / T, vz: (z - z0) / T, vy: (apex - y0 + 0.5 * g * T * T) / T };
  }

  launch(camera, kind, angle = 35) {
    const a = this.aim(camera, angle);
    const { x0, y0, z0, vx, vy, vz } = a;
    // the launch: a burst of sparks and a puff of light at the hands
    for (let i = 0; i < 26; i++) this.add(x0, y0, z0, rnd(-2.5, 2.5) + vx * 0.05, rnd(0, 3), rnd(-2.5, 2.5) + vz * 0.05, i % 3 ? '#ffd890' : '#ffffff', 0.05, rnd(0.2, 0.5), 3, 0.8);
    this.add(x0, y0, z0, 0, 0, 0, '#ffb060', 0.9, 0.25, 0, 0);
    this.shells.push({ x: x0, y: y0, z: z0, vx, vy, vz, T: a.T, t: 0, g: a.g, sc: a.sc, kind: kind || BURSTS[Math.floor(Math.random() * BURSTS.length)], pal: PALETTES[Math.floor(Math.random() * PALETTES.length)], cam: camera, emit: 0 });
    if (this.onLaunch) this.onLaunch(Math.hypot(a.x - camera.position.x, a.z - camera.position.z));
  }

  /** the aiming guide: a dotted line along the flight and a ring where it will burst, fading after a moment */
  preview(camera, angle) {
    const a = this.aim(camera, angle, false);
    const cam = camera.position;
    for (let i = 1; i <= 26; i++) {
      const t = a.T * i / 26;
      const px = a.x0 + a.vx * t, py = a.y0 + a.vy * t - 0.5 * a.g * t * t, pz = a.z0 + a.vz * t;
      const near = Math.min(1, Math.max(0.05, Math.hypot(px - cam.x, py - cam.y, pz - cam.z) / 45));
      this.add(px, py, pz, 0, 0, 0, '#7fe8ff', 1.1 * near, 2.4, 0, 0);
    }
    const bx = a.x0 + a.vx * a.T, by = a.y0 + a.vy * a.T - 0.5 * a.g * a.T * a.T, bz = a.z0 + a.vz * a.T;
    const r = 14 * a.sc;
    const f = new THREE.Vector3(cam.x - bx, 0, cam.z - bz).normalize();
    for (let i = 0; i < 24; i++) {
      const u = i / 24 * Math.PI * 2;
      this.add(bx - f.z * Math.cos(u) * r, by + Math.sin(u) * r, bz + f.x * Math.cos(u) * r, 0, 0, 0, '#ffe27a', 1.8 * a.sc, 2.4, 0, 0);
    }
  }

  /** a short show: a volley of shells and a big finale */
  show(camera, angle = 35) {
    const t = this.time;
    const seq = ['peony', 'ring', 'chrys', 'strobe', 'willow', 'palm', 'double', 'peony', 'heart', 'ring'];
    seq.forEach((k, i) => this.queue.push([t + i * 0.75 + rnd(0, 0.25), () => this.launch(camera, k, angle + rnd(-4, 4))]));
    const fin = t + seq.length * 0.75 + 0.8;
    for (let i = 0; i < 9; i++) this.queue.push([fin + i * 0.12, () => this.launch(camera, i === 8 ? 'willow' : i % 3 === 0 ? 'chrys' : 'peony', angle + rnd(-6, 6))]);
  }

  burst(s) {
    const { x, y, z, pal } = s;
    const kind = s.kind;
    this.sc = s.sc || 1;
    const c1 = pal[0], c2 = pal[1];
    // the flash: one big soft glow
    this.add(x, y, z, 0, 0, 0, '#ffffff', 28, 0.3, 0, 0);
    this.add(x, y, z, 0, 0, 0, c1, 50, 0.55, 0, 0);
    const sphere = (n, speed, color, size, life, drag, grav, tw = 0, jitter = 0.1) => {
      speed *= 1.6; size *= 2.3;
      for (let i = 0; i < n; i++) {
        const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u);
        const sp = speed * (1 - jitter + Math.random() * jitter * 2);
        this.add(x, y, z, r * Math.cos(th) * sp, u * sp, r * Math.sin(th) * sp, color, size, life * rnd(0.8, 1.15), drag, grav, tw);
      }
    };
    if (kind === 'peony') { sphere(150, 19, c1, 1.1, 1.9, 1.6, 0.5); sphere(40, 11, c2, 0.9, 1.6, 1.6, 0.5); }
    else if (kind === 'double') { sphere(130, 21, c1, 1.1, 1.9, 1.6, 0.5); sphere(110, 11, c2, 1.0, 1.9, 1.6, 0.5); }
    else if (kind === 'chrys') sphere(220, 20, GOLD, 0.8, 2.4, 1.4, 0.6, 0, 0.05);
    else if (kind === 'willow') sphere(200, 15, GOLD, 0.9, 4.2, 1.1, 1.0, 0, 0.2);
    else if (kind === 'strobe') { sphere(150, 17, '#ffffff', 1.0, 2.6, 1.5, 0.45, 1); sphere(30, 9, c1, 1.0, 1.8, 1.5, 0.5); }
    else if (kind === 'palm') {
      for (let a = 0; a < 9; a++) {
        const th = a / 9 * Math.PI * 2, el = rnd(0.2, 0.7);
        for (let k = 0; k < 16; k++) {
          const sp = 31 * (0.55 + k / 16 * 0.5);
          this.add(x, y, z, Math.cos(th) * Math.cos(el) * sp, Math.sin(el) * sp + 2, Math.sin(th) * Math.cos(el) * sp, k % 4 ? GOLD : c1, 2.4, 2.8, 1.2, 0.9);
        }
      }
    } else if (kind === 'ring' || kind === 'heart') {
      // a flat figure facing the angler, slightly tilted
      const cam = s.cam.position;
      const f = new THREE.Vector3(cam.x - x, 0, cam.z - z).normalize();
      const right = new THREE.Vector3(-f.z, 0, f.x), up = new THREE.Vector3(0, 1, 0);
      const tilt = rnd(-0.35, 0.35);
      const n = kind === 'heart' ? 120 : 90;
      for (let i = 0; i < n; i++) {
        const t = i / n * Math.PI * 2;
        let a, b;
        if (kind === 'heart') { a = 16 * Math.sin(t) ** 3 / 16; b = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16; }
        else { a = Math.cos(t); b = Math.sin(t); }
        const ra = a * Math.cos(tilt) - b * Math.sin(tilt), rb = a * Math.sin(tilt) + b * Math.cos(tilt);
        const sp = 27;
        this.add(x, y, z, (right.x * ra) * sp, rb * sp, (right.z * ra) * sp, kind === 'heart' ? '#ff4f8a' : c1, 2.6, 2.2, 1.7, 0.2);
      }
      if (kind === 'ring') sphere(40, 7, c2, 0.9, 1.4, 1.6, 0.5);
    }
    this.sc = 1;
    if (this.onBurst) this.onBurst(Math.hypot(x - s.cam.position.x, y - s.cam.position.y, z - s.cam.position.z), kind);
  }

  update(dt, viewH, fov, camera) {
    if (camera) this.ru.uCam.value.copy(camera.position);
    this.time += dt;
    this.u.uTime.value = this.time;
    this.u.uScale.value = viewH / (2 * Math.tan(fov * Math.PI / 360));
    for (let i = this.queue.length - 1; i >= 0; i--) if (this.queue[i][0] <= this.time) { this.queue[i][1](); this.queue.splice(i, 1); }
    // rising shells leave a spark trail
    for (let i = this.shells.length - 1; i >= 0; i--) {
      const s = this.shells[i];
      s.t += dt;
      s.vy -= s.g * dt;
      s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
      s.emit += dt;
      // the trail's sparks are sized for their distance, so they are not huge right in front of the eyes
      const cam = s.cam.position;
      const near = Math.min(1, Math.max(0.04, Math.hypot(s.x - cam.x, s.y - cam.y, s.z - cam.z) / 45));
      while (s.emit > 0.012) {
        s.emit -= 0.012;
        this.add(s.x + rnd(-0.1, 0.1) * near, s.y, s.z + rnd(-0.1, 0.1) * near, rnd(-0.6, 0.6) * near, rnd(-2, 0) * near, rnd(-0.6, 0.6) * near, '#ffcf80', 1.3 * near, rnd(0.35, 0.6), 2, 0.6 * near);
      }
      if (s.t >= s.T) { this.shells.splice(i, 1); this.burst(s); }
    }
    // sparks: drag, gravity, fade, shrink; dead ones are swapped out with the last live one
    const P = this.pos, V = this.vel;
    for (let i = 0; i < this.n; i++) {
      this.life[i] += dt;
      const k = this.life[i] / this.max[i];
      if (k >= 1) {
        const j = --this.n;
        if (i !== j) {
          P[i * 3] = P[j * 3]; P[i * 3 + 1] = P[j * 3 + 1]; P[i * 3 + 2] = P[j * 3 + 2];
          V[i * 3] = V[j * 3]; V[i * 3 + 1] = V[j * 3 + 1]; V[i * 3 + 2] = V[j * 3 + 2];
          this.col[i * 3] = this.col[j * 3]; this.col[i * 3 + 1] = this.col[j * 3 + 1]; this.col[i * 3 + 2] = this.col[j * 3 + 2];
          this.size[i] = this.size[j]; this.s0[i] = this.s0[j]; this.alpha[i] = this.alpha[j]; this.seed[i] = this.seed[j];
          this.life[i] = this.life[j]; this.max[i] = this.max[j]; this.drag[i] = this.drag[j]; this.grav[i] = this.grav[j];
        }
        i--;
        continue;
      }
      const dr = Math.exp(-this.drag[i] * dt);
      V[i * 3] *= dr; V[i * 3 + 1] = V[i * 3 + 1] * dr - G * this.grav[i] * dt; V[i * 3 + 2] *= dr;
      P[i * 3] += V[i * 3] * dt; P[i * 3 + 1] += V[i * 3 + 1] * dt; P[i * 3 + 2] += V[i * 3 + 2] * dt;
      this.alpha[i] = k < 0.08 ? 1 : Math.pow(1 - (k - 0.08) / 0.92, 1.4);
      this.size[i] = this.s0[i] * (1 - k * 0.45);
    }
    this.geo.setDrawRange(0, this.n);
    if (this.n) for (const a of ['position', 'color', 'size', 'alpha', 'seed']) {
      const at = this.geo.attributes[a];
      at.clearUpdateRanges(); at.addUpdateRange(0, this.n * at.itemSize); at.needsUpdate = true;
    }
    this.points.visible = this.refl.visible = this.n > 0;
  }

  clear() { this.n = 0; this.shells.length = 0; this.queue.length = 0; this.geo.setDrawRange(0, 0); this.points.visible = this.refl.visible = false; }
}
