// A glass fish tank where kept fish swim around. Rendered with the main renderer while open.
import * as THREE from 'three';
import { createFish, disposeFish } from './fishmodel.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { softCircleTexture } from './world.js';

const TW = 4.2, TH = 2.3, TD = 2.0; // tank inner size

export class Aquarium {
  constructor() {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#0b1016');
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.yaw = 0; this.pitch = 0.08; this.dist = 5.4;
    this.fish = [];
    this.time = 0;
    this.build();
  }

  build() {
    const s = this.scene;
    s.add(new THREE.HemisphereLight('#bfe6ff', '#20262c', 0.9));
    const top = new THREE.DirectionalLight('#ffffff', 2.4);
    top.position.set(0.5, 6, 2);
    s.add(top);
    const front = new THREE.DirectionalLight('#9fd8ff', 0.8);
    front.position.set(0, 1, 6);
    s.add(front);

    // cabinet
    const wood = new THREE.MeshStandardMaterial({ color: '#3a2a1e', roughness: 0.7 });
    const cab = new THREE.Mesh(new THREE.BoxGeometry(TW + 0.5, 1.2, TD + 0.4), wood);
    cab.position.y = -TH / 2 - 0.68;
    s.add(cab);
    const rim = new THREE.MeshStandardMaterial({ color: '#15181c', roughness: 0.4, metalness: 0.5 });
    const lid = new THREE.Mesh(new THREE.BoxGeometry(TW + 0.2, 0.12, TD + 0.2), rim);
    lid.position.y = TH / 2 + 0.08;
    s.add(lid);
    const baseRim = new THREE.Mesh(new THREE.BoxGeometry(TW + 0.2, 0.1, TD + 0.2), rim);
    baseRim.position.y = -TH / 2 - 0.05;
    s.add(baseRim);
    // lamp glow under the lid
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(TW * 0.9, TD * 0.6), new THREE.MeshBasicMaterial({ color: '#eaffff' }));
    glow.rotation.x = Math.PI / 2;
    glow.position.y = TH / 2 + 0.015;
    s.add(glow);

    // water volume (back faces tinted, so fish in front stay clear)
    const water = new THREE.Mesh(new THREE.BoxGeometry(TW, TH, TD), new THREE.MeshStandardMaterial({
      color: '#2d7f9a', transparent: true, opacity: 0.35, side: THREE.BackSide, roughness: 0.1, depthWrite: false,
    }));
    s.add(water);
    // background panel with a gradient
    const c = document.createElement('canvas');
    c.width = 4; c.height = 256;
    const g = c.getContext('2d');
    const gr = g.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#5ec4dc'); gr.addColorStop(0.6, '#1d6a86'); gr.addColorStop(1, '#0c3446');
    g.fillStyle = gr; g.fillRect(0, 0, 4, 256);
    const bgTex = new THREE.CanvasTexture(c);
    bgTex.colorSpace = THREE.SRGBColorSpace;
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(TW, TH), new THREE.MeshBasicMaterial({ map: bgTex }));
    bg.position.z = -TD / 2 + 0.01;
    s.add(bg);
    // glass front with a faint sheen
    this.glass = new THREE.Mesh(new THREE.BoxGeometry(TW + 0.04, TH + 0.04, TD + 0.04), new THREE.MeshStandardMaterial({
      color: '#d8f4ff', transparent: true, opacity: 0.07, roughness: 0.02, metalness: 0.4, depthWrite: false,
    }));
    this.glass.renderOrder = 10;
    s.add(this.glass);

    // sand with gentle dunes
    const sand = new THREE.PlaneGeometry(TW, TD, 40, 20);
    sand.rotateX(-Math.PI / 2);
    const p = sand.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      p.setY(i, Math.sin(x * 2.1) * 0.04 + Math.cos(z * 3 + x) * 0.03 - z * 0.06);
    }
    sand.computeVertexNormals();
    const sandMesh = new THREE.Mesh(sand, new THREE.MeshStandardMaterial({ color: '#d8c49a', roughness: 1 }));
    sandMesh.position.y = -TH / 2 + 0.12;
    s.add(sandMesh);

    // rocks and driftwood
    const rockMat = new THREE.MeshStandardMaterial({ color: '#6a6a66', roughness: 0.9, flatShading: true });
    for (const [x, z, r] of [[-1.5, -0.5, 0.35], [-1.15, -0.65, 0.22], [1.4, -0.55, 0.4], [0.6, -0.7, 0.18], [1.75, 0.3, 0.2]]) {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), rockMat);
      m.position.set(x, -TH / 2 + 0.1 + r * 0.5, z);
      m.rotation.set(Math.random(), Math.random(), Math.random());
      m.scale.y = 0.7;
      s.add(m);
    }
    const drift = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 1.6, 7), new THREE.MeshStandardMaterial({ color: '#5a4030', roughness: 1 }));
    drift.position.set(-0.2, -TH / 2 + 0.3, -0.6);
    drift.rotation.set(0.2, 0.4, 1.2);
    s.add(drift);

    // swaying plants
    this.plantU = { uTime: { value: 0 } };
    const plantMat = new THREE.MeshStandardMaterial({ color: '#ffffff', side: THREE.DoubleSide, roughness: 0.7, vertexColors: true });
    plantMat.onBeforeCompile = (sh) => {
      sh.uniforms.uTime = this.plantU.uTime;
      sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>',
        `vec3 transformed = vec3(position);
         float k = max(position.y, 0.0);
         transformed.x += sin(uTime * 1.3 + position.x * 4.0 + position.z * 3.0) * 0.08 * k * k;
         transformed.z += cos(uTime * 1.1 + position.x * 3.0) * 0.05 * k * k;`);
    };
    const blades = [];
    const col = new THREE.Color();
    const addBlade = (x, z, h, hue) => {
      const g2 = new THREE.PlaneGeometry(0.07, h, 1, 6);
      g2.translate(0, h / 2, 0);
      g2.rotateY(Math.random() * 3);
      g2.translate(x, 0, z);
      const cols = [];
      for (let i = 0; i < g2.attributes.position.count; i++) {
        col.setHSL(hue, 0.55, 0.22 + g2.attributes.position.getY(i) * 0.12);
        cols.push(col.r, col.g, col.b);
      }
      g2.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
      blades.push(g2);
    };
    for (const [cx, cz, n, hue] of [[-1.7, 0.2, 14, 0.3], [1.0, -0.6, 18, 0.33], [-0.6, -0.75, 10, 0.27], [1.85, -0.2, 9, 0.02], [0.2, 0.55, 6, 0.32]]) {
      for (let i = 0; i < n; i++) addBlade(cx + (Math.random() - 0.5) * 0.4, cz + (Math.random() - 0.5) * 0.3, 0.5 + Math.random() * 1.2, hue);
    }
    const merged = mergeAll(blades);
    const plants = new THREE.Mesh(merged, plantMat);
    plants.position.y = -TH / 2 + 0.1;
    s.add(plants);

    // bubbles
    this.bubbleN = 90;
    this.bubblePos = new Float32Array(this.bubbleN * 3);
    for (let i = 0; i < this.bubbleN; i++) this.resetBubble(i, true);
    const bg2 = new THREE.BufferGeometry();
    bg2.setAttribute('position', new THREE.BufferAttribute(this.bubblePos, 3));
    this.bubbles = new THREE.Points(bg2, new THREE.PointsMaterial({ size: 0.05, map: softCircleTexture(), transparent: true, depthWrite: false, color: '#e8ffff' }));
    s.add(this.bubbles);

    // room floor
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshStandardMaterial({ color: '#16120e', roughness: 0.9 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -TH / 2 - 1.28;
    s.add(floor);
  }

  resetBubble(i, anywhere) {
    const src = i % 3 === 0 ? [-1.65, -0.3] : i % 3 === 1 ? [1.5, -0.5] : [(Math.random() - 0.5) * TW * 0.8, (Math.random() - 0.5) * TD * 0.6];
    this.bubblePos[i * 3] = src[0] + (Math.random() - 0.5) * 0.08;
    this.bubblePos[i * 3 + 1] = anywhere ? -TH / 2 + Math.random() * TH : -TH / 2 + 0.15;
    this.bubblePos[i * 3 + 2] = src[1] + (Math.random() - 0.5) * 0.08;
  }

  /** records: [{ sp, len, ... }] */
  setFish(records) {
    for (const f of this.fish) { this.scene.remove(f.group); disposeFish(f); }
    this.fish = records.map((rec, i) => {
      const f = createFish(rec.sp, rec.len);
      f.uniforms.uTintOn.value = 0;
      const L = Math.min(1.35, Math.max(0.3, 0.32 + f.lenM * 0.45));
      f.group.scale.setScalar(L);
      f.dispLen = L;
      f.index = i;
      f.group.position.set((Math.random() - 0.5) * (TW - L - 0.4), (Math.random() - 0.4) * (TH - 0.8), (Math.random() - 0.5) * (TD - 0.6));
      f.flat = !!rec.sp.shape.flat;
      f.data = { heading: Math.random() * 6.28, target: this.randomPoint(L, f.flat), speed: 0.25 + Math.random() * 0.2, pause: 0 };
      f.group.traverse((o) => { o.userData.fishIndex = i; });
      this.scene.add(f.group);
      return f;
    });
  }

  randomPoint(L, flat = false) {
    return new THREE.Vector3(
      (Math.random() - 0.5) * (TW - L - 0.4),
      -TH / 2 + 0.35 + Math.random() * (TH - 0.8) * (flat ? 0.2 : 1),
      (Math.random() - 0.5) * (TD - 0.7),
    );
  }

  resize(w, h) {
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1.3 ? 60 : 45;
    this.camera.updateProjectionMatrix();
  }

  rotate(dx, dy) {
    this.yaw = Math.max(-0.9, Math.min(0.9, this.yaw - dx * 0.005));
    this.pitch = Math.max(-0.2, Math.min(0.5, this.pitch + dy * 0.004));
  }

  zoom(d) { this.dist = Math.max(3.6, Math.min(9, this.dist * (1 + d))); }

  pick(ndcX, ndcY) {
    const rc = new THREE.Raycaster();
    rc.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const hits = rc.intersectObjects(this.fish.map((f) => f.group), true);
    return hits.length ? hits[0].object.userData.fishIndex : -1;
  }

  update(dt) {
    this.time += dt;
    this.plantU.uTime.value = this.time;
    for (const f of this.fish) {
      const d = f.data;
      const p = f.group.position;
      const t = d.target;
      if (d.pause > 0) { d.pause -= dt; }
      const dx = t.x - p.x, dy = t.y - p.y, dz = t.z - p.z;
      const dist = Math.hypot(dx, dz);
      const desired = Math.atan2(-dz, dx);
      let diff = desired - d.heading;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      d.heading += Math.max(-1.2 * dt, Math.min(1.2 * dt, diff));
      const sp = d.pause > 0 ? 0.03 : d.speed * (0.4 + Math.min(1, dist));
      p.x += Math.cos(d.heading) * sp * dt;
      p.z -= Math.sin(d.heading) * sp * dt;
      p.y += Math.max(-0.15, Math.min(0.15, dy)) * dt;
      // stay inside the glass
      const mx = TW / 2 - f.dispLen * 0.5 - 0.1, mz = TD / 2 - f.dispLen * 0.3 - 0.1;
      p.x = Math.max(-mx, Math.min(mx, p.x));
      p.z = Math.max(-mz, Math.min(mz, p.z));
      p.y = Math.max(-TH / 2 + 0.3, Math.min(TH / 2 - 0.3, p.y));
      f.group.rotation.y = d.heading;
      f.uniforms.uBend.value += (Math.max(-0.12, Math.min(0.12, -diff * 0.25)) - f.uniforms.uBend.value) * Math.min(1, dt * 3);
      f.uniforms.uFreq.value = 1;
      f.uniforms.uTime.value += dt * (d.pause > 0 ? 3 : 7);
      f.uniforms.uAmp.value = d.pause > 0 ? 0.025 : 0.055;
      if (dist < 0.25) {
        d.target = this.randomPoint(f.dispLen, f.flat);
        if (Math.random() < 0.3) d.pause = 1 + Math.random() * 2;
      }
    }
    for (let i = 0; i < this.bubbleN; i++) {
      this.bubblePos[i * 3 + 1] += dt * (0.35 + (i % 5) * 0.08);
      this.bubblePos[i * 3] += Math.sin(this.time * 3 + i) * dt * 0.05;
      if (this.bubblePos[i * 3 + 1] > TH / 2 - 0.05) this.resetBubble(i, false);
    }
    this.bubbles.geometry.attributes.position.needsUpdate = true;
    const c = this.camera;
    c.position.set(Math.sin(this.yaw) * this.dist * Math.cos(this.pitch), 0.15 + Math.sin(this.pitch) * this.dist, Math.cos(this.yaw) * this.dist * Math.cos(this.pitch));
    c.lookAt(0, -0.1, 0);
  }

  render(renderer) {
    if (!this.envRT) {
      const pm = new THREE.PMREMGenerator(renderer);
      this.envRT = pm.fromScene(new RoomEnvironment(), 0.04);
      pm.dispose();
      this.scene.environment = this.envRT.texture;
      this.scene.environmentIntensity = 0.55;
    }
    renderer.render(this.scene, this.camera);
  }
}

function mergeAll(geos) {
  let total = 0;
  for (const g of geos) total += g.attributes.position.count;
  const pos = new Float32Array(total * 3), col = new Float32Array(total * 3), nor = new Float32Array(total * 3);
  const idx = [];
  let off = 0;
  for (const g of geos) {
    pos.set(g.attributes.position.array, off * 3);
    col.set(g.attributes.color.array, off * 3);
    nor.set(g.attributes.normal.array, off * 3);
    for (const i of g.index.array) idx.push(i + off);
    off += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setIndex(idx);
  return out;
}
