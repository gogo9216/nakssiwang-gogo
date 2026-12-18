// Fishing rod with a bending tapered blank, reel, line, bobber, splash particles and ripples.
import * as THREE from 'three';
import { softCircleTexture } from './world.js';

const V = () => new THREE.Vector3();

export class Rod {
  constructor(scene) {
    this.scene = scene;
    this.segs = 24;
    this.radial = 8;
    this.length = 2.5;
    const n = (this.segs + 1) * (this.radial + 1);
    const pos = new Float32Array(n * 3);
    const idx = [];
    const row = this.radial + 1;
    for (let i = 0; i < this.segs; i++) {
      for (let j = 0; j < this.radial; j++) {
        const a = i * row + j, b = a + row;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    this.geo.setIndex(idx);
    this.blankMat = new THREE.MeshStandardMaterial({ color: '#c8a45a', roughness: 0.35, metalness: 0.25 });
    this.blank = new THREE.Mesh(this.geo, this.blankMat);
    this.blank.frustumCulled = false;
    scene.add(this.blank);

    // handle (cork) + reel
    this.handle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.026, 0.55, 12), new THREE.MeshStandardMaterial({ color: '#a8835a', roughness: 0.95 }));
    scene.add(this.handle);
    this.reel = new THREE.Group();
    const spool = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 20), new THREE.MeshStandardMaterial({ color: '#30343a', metalness: 0.8, roughness: 0.3 }));
    spool.rotation.z = Math.PI / 2;
    this.reel.add(spool);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.006, 6, 20), new THREE.MeshStandardMaterial({ color: '#c0c4c8', metalness: 0.9, roughness: 0.2 }));
    rim.rotation.y = Math.PI / 2;
    rim.position.x = 0.027;
    this.reel.add(rim);
    this.crank = new THREE.Group();
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.075, 0.012), new THREE.MeshStandardMaterial({ color: '#b8bcc0', metalness: 0.9, roughness: 0.25 }));
    arm.position.y = 0.035;
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 10), new THREE.MeshStandardMaterial({ color: '#202020', roughness: 0.6 }));
    knob.rotation.z = Math.PI / 2;
    knob.position.set(0.018, 0.07, 0);
    this.crank.add(arm, knob);
    this.crank.position.x = 0.04;
    this.reel.add(this.crank);
    const stem = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.05, 0.02), new THREE.MeshStandardMaterial({ color: '#30343a', metalness: 0.7, roughness: 0.3 }));
    stem.position.y = 0.05;
    this.reel.add(stem);
    scene.add(this.reel);

    // line
    this.linePts = 40;
    const lp = new Float32Array(this.linePts * 3);
    this.lineGeo = new THREE.BufferGeometry();
    this.lineGeo.setAttribute('position', new THREE.BufferAttribute(lp, 3));
    this.lineMat = new THREE.LineBasicMaterial({ color: '#f4f4f0', transparent: true, opacity: 0.85 });
    this.line = new THREE.Line(this.lineGeo, this.lineMat);
    this.line.frustumCulled = false;
    scene.add(this.line);

    this.tip = V();
    this.base = V();
    this.crankAngle = 0;
  }

  setColor(c) { this.blankMat.color.set(c); }
  /** look of the equipped rod: colour, length, metal finish and a faint glow */
  setStyle(r) {
    this.blankMat.color.set(r.color);
    this.length = r.len || 2.5;
    this.blankMat.metalness = r.metal != null ? r.metal : 0.25;
    this.blankMat.roughness = r.metal ? 0.22 : 0.35;
    this.baseGlow = r.glow || null;
    this.blankMat.emissive.set(r.glow || '#000000');
    this.blankMat.emissiveIntensity = r.glow ? 0.35 : 0;
  }

  /**
   * base: world position of the butt; dir: unit direction of the unbent rod;
   * bendTarget: world point the line pulls towards; bend: 0..1
   */
  update(base, dir, up, bendTarget, bend) {
    const L = this.length;
    this.base.copy(base);
    const pull = V().subVectors(bendTarget, base);
    const along = pull.dot(dir);
    const perp = pull.sub(V().copy(dir).multiplyScalar(along)).normalize();
    const pts = [];
    for (let i = 0; i <= this.segs; i++) {
      const s = i / this.segs;
      const p = V().copy(base).addScaledVector(dir, L * s * (1 - bend * 0.18 * s * s));
      p.addScaledVector(perp, L * bend * 0.55 * s * s * s);
      pts.push(p);
    }
    this.tip.copy(pts[this.segs]);
    const pos = this.geo.attributes.position.array;
    const nor = this.geo.attributes.normal.array;
    const t = V(), nrm = V(), bin = V(), tmp = V();
    let k = 0;
    for (let i = 0; i <= this.segs; i++) {
      const s = i / this.segs;
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(this.segs, i + 1)];
      t.subVectors(b, a).normalize();
      nrm.crossVectors(t, up).normalize();
      bin.crossVectors(nrm, t).normalize();
      const r = 0.017 * (1 - s) + 0.0035 * s;
      for (let j = 0; j <= this.radial; j++) {
        const th = (j / this.radial) * Math.PI * 2;
        tmp.copy(nrm).multiplyScalar(Math.cos(th)).addScaledVector(bin, Math.sin(th));
        pos[k] = pts[i].x + tmp.x * r; nor[k++] = tmp.x;
        pos[k] = pts[i].y + tmp.y * r; nor[k++] = tmp.y;
        pos[k] = pts[i].z + tmp.z * r; nor[k++] = tmp.z;
      }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.normal.needsUpdate = true;

    // handle sits just behind the base
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    this.handle.quaternion.copy(q);
    this.handle.position.copy(base).addScaledVector(dir, -0.18);
    // reel hangs below the rod, a bit in front of the handle
    const right = V().crossVectors(dir, up).normalize();
    const down = V().crossVectors(right, dir).normalize().negate();
    this.reel.position.copy(base).addScaledVector(dir, 0.05).addScaledVector(down, 0.085);
    const m = new THREE.Matrix4().makeBasis(right, V().copy(down).negate(), V().copy(dir).negate());
    this.reel.quaternion.setFromRotationMatrix(m);
    this.crank.rotation.x = this.crankAngle;
  }

  updateLine(end, tension, visible = true) {
    this.line.visible = visible;
    if (!visible) return;
    const a = this.tip;
    const dist = a.distanceTo(end);
    const sag = Math.max(0, 1 - tension) * (0.15 + dist * 0.045);
    const p = this.lineGeo.attributes.position.array;
    for (let i = 0; i < this.linePts; i++) {
      const s = i / (this.linePts - 1);
      p[i * 3] = a.x + (end.x - a.x) * s;
      p[i * 3 + 1] = a.y + (end.y - a.y) * s - sag * 4 * s * (1 - s);
      p[i * 3 + 2] = a.z + (end.z - a.z) * s;
    }
    this.lineGeo.attributes.position.needsUpdate = true;
  }
}

export class Bobber {
  constructor(scene) {
    this.group = new THREE.Group();
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#f4f4f4', roughness: 0.3 }));
    const bot = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshStandardMaterial({ color: '#e0281e', roughness: 0.3 }));
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.16, 6), new THREE.MeshStandardMaterial({ color: '#f4f4f4' }));
    stick.position.y = 0.1;
    const tipMat = new THREE.MeshStandardMaterial({ color: '#ff8a00', emissive: '#ff6a00', emissiveIntensity: 0.6 });
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), tipMat);
    tip.position.y = 0.18;
    this.tipMat = tipMat;
    this.group.add(top, bot, stick, tip);
    scene.add(this.group);
    this.group.visible = false;
  }
}

export class Effects {
  constructor(scene) {
    this.scene = scene;
    // splash particles (additive points)
    this.max = 400;
    this.pos = new Float32Array(this.max * 3);
    this.col = new Float32Array(this.max * 3);
    this.vel = new Float32Array(this.max * 3);
    this.life = new Float32Array(this.max);
    this.maxLife = new Float32Array(this.max);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.points = new THREE.Points(g, new THREE.PointsMaterial({
      size: 0.14, map: softCircleTexture(), vertexColors: true, transparent: true,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
    }));
    this.points.frustumCulled = false;
    this.points.renderOrder = 8;
    scene.add(this.points);
    this.next = 0;

    // ripple rings
    this.rings = [];
    const rg = new THREE.RingGeometry(0.85, 1.0, 40);
    rg.rotateX(-Math.PI / 2);
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(rg, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthWrite: false }));
      m.visible = false;
      m.renderOrder = 7;
      m.userData = { t: 0, dur: 1, size: 1 };
      scene.add(m);
      this.rings.push(m);
    }
    this.ringIdx = 0;
  }

  splash(p, size = 1, count = 40) {
    for (let i = 0; i < count; i++) {
      const k = this.next;
      this.next = (this.next + 1) % this.max;
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.15 * size;
      this.pos[k * 3] = p.x + Math.cos(a) * r;
      this.pos[k * 3 + 1] = p.y + 0.02;
      this.pos[k * 3 + 2] = p.z + Math.sin(a) * r;
      const sp = (0.5 + Math.random() * 1.6) * size;
      this.vel[k * 3] = Math.cos(a) * sp * 0.6;
      this.vel[k * 3 + 1] = (1.5 + Math.random() * 2.5) * Math.sqrt(size);
      this.vel[k * 3 + 2] = Math.sin(a) * sp * 0.6;
      this.life[k] = this.maxLife[k] = 0.5 + Math.random() * 0.6;
    }
    this.ripple(p, size * 1.4, 1.4);
    this.ripple(p, size * 0.8, 1.0);
  }

  ripple(p, size = 1, dur = 1.6) {
    const m = this.rings[this.ringIdx];
    this.ringIdx = (this.ringIdx + 1) % this.rings.length;
    m.position.set(p.x, 0.04, p.z);
    m.userData.t = 0; m.userData.dur = dur; m.userData.size = size;
    m.visible = true;
  }

  update(dt, world) {
    for (let k = 0; k < this.max; k++) {
      if (this.life[k] <= 0) { this.col[k * 3] = this.col[k * 3 + 1] = this.col[k * 3 + 2] = 0; continue; }
      this.life[k] -= dt;
      this.vel[k * 3 + 1] -= 9.8 * dt;
      this.pos[k * 3] += this.vel[k * 3] * dt;
      this.pos[k * 3 + 1] += this.vel[k * 3 + 1] * dt;
      this.pos[k * 3 + 2] += this.vel[k * 3 + 2] * dt;
      if (this.pos[k * 3 + 1] < -0.05) this.life[k] = 0;
      const f = Math.max(0, this.life[k] / this.maxLife[k]) * 0.75;
      this.col[k * 3] = f * 0.95; this.col[k * 3 + 1] = f * 0.98; this.col[k * 3 + 2] = f;
    }
    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.geometry.attributes.color.needsUpdate = true;

    for (const m of this.rings) {
      if (!m.visible) continue;
      const u = m.userData;
      u.t += dt;
      const f = u.t / u.dur;
      if (f >= 1) { m.visible = false; continue; }
      const s = 0.1 + f * u.size;
      m.scale.set(s, 1, s);
      m.position.y = world.waterHeight(m.position.x, m.position.z) + 0.02;
      m.material.opacity = (1 - f) * 0.5;
    }
  }
}
