// The angler's own body. It is never drawn in the first-person view (the camera sits inside its head),
// but it is drawn into the water reflection and casts a shadow, so walking along the water's edge the
// player sees themself mirrored in the lake and their shadow on the bank.
import * as THREE from 'three';

const DOWN = new THREE.Vector3(0, -1, 0);
const _v = new THREE.Vector3(), _d = new THREE.Vector3(), _p = new THREE.Vector3(), _e = new THREE.Vector3(), _f = new THREE.Vector3();
const _q = new THREE.Quaternion();

/** tapered limb hanging down from its pivot (rounded at both ends) */
function limb(len, r0, r1, seg = 10) {
  const pts = [];
  const n = 6;
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI / 2; pts.push(new THREE.Vector2(Math.sin(a) * r0, Math.cos(a) * r0)); }
  for (let i = 0; i <= n; i++) { const a = Math.PI / 2 + (i / n) * Math.PI / 2; pts.push(new THREE.Vector2(Math.sin(a) * r1, -len + Math.cos(a) * r1)); }
  pts.reverse();
  return new THREE.LatheGeometry(pts, seg);
}

export class Avatar {
  constructor(scene) {
    this.root = new THREE.Group();
    const M = (color, rough = 0.85, extra = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
    const mat = {
      skin: M('#c99475', 0.6),
      shirt: M('#8a6f55', 0.9),
      vest: M('#5a6638', 0.9),
      pocket: M('#4a5530', 0.95),
      waders: M('#3b4334', 0.55),
      boot: M('#2a221c', 0.6),
      hat: M('#bfae86', 0.95),
      band: M('#6b4b2e', 0.8),
      glove: M('#3a3a36', 0.7),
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

    // ---- pelvis and legs (chest waders + boots)
    const pelvis = this.pelvis = new THREE.Group();
    pelvis.position.y = 0.93;
    this.root.add(pelvis);
    const hip = add(pelvis, new THREE.SphereGeometry(0.17, 14, 10), mat.waders, 0, 0.02, 0);
    hip.scale.set(1.08, 0.75, 0.78);
    this.legs = [-1, 1].map((s) => {
      const thigh = new THREE.Group();
      thigh.position.set(s * 0.095, -0.02, 0);
      pelvis.add(thigh);
      add(thigh, limb(0.42, 0.085, 0.062), mat.waders);
      const shin = new THREE.Group();
      shin.position.y = -0.43;
      thigh.add(shin);
      add(shin, limb(0.4, 0.062, 0.05), mat.waders);
      const ankle = new THREE.Group();
      ankle.position.y = -0.43;
      shin.add(ankle);
      add(ankle, new THREE.BoxGeometry(0.1, 0.09, 0.25), mat.boot, 0, 0, -0.045);
      return { thigh, shin, ankle, s };
    });

    // ---- torso: shirt, chest waders bib, fishing vest with pockets
    const torso = this.torso = new THREE.Group();
    torso.position.y = 0.04;
    pelvis.add(torso);
    const chest = add(torso, limb(0.5, 0.15, 0.16, 14), mat.shirt, 0, 0.53, 0);
    chest.scale.set(1.12, 1, 0.72);
    const vest = add(torso, limb(0.36, 0.163, 0.172, 14), mat.vest, 0, 0.5, 0.0);
    vest.scale.set(1.13, 1, 0.76);
    for (const [x, y] of [[-0.08, 0.3], [0.08, 0.3], [-0.085, 0.42], [0.085, 0.42]]) {
      add(torso, new THREE.BoxGeometry(0.085, 0.075, 0.03), mat.pocket, x, y, -0.128);
    }
    const bib = add(torso, new THREE.BoxGeometry(0.24, 0.2, 0.05), mat.waders, 0, 0.12, -0.1);
    bib.rotation.x = 0.05;

    // ---- head: neck, face, bucket hat
    const head = this.head = new THREE.Group();
    head.position.y = 0.6;
    torso.add(head);
    add(head, new THREE.CylinderGeometry(0.05, 0.055, 0.1, 10), mat.skin, 0, 0.02, 0);
    const skull = add(head, new THREE.SphereGeometry(0.105, 16, 12), mat.skin, 0, 0.14, 0);
    skull.scale.set(0.92, 1.1, 1);
    add(head, new THREE.SphereGeometry(0.02, 8, 6), mat.skin, 0, 0.13, -0.1); // nose
    add(head, new THREE.CylinderGeometry(0.1, 0.112, 0.1, 16), mat.hat, 0, 0.24, 0.005);
    add(head, new THREE.CylinderGeometry(0.104, 0.104, 0.025, 16), mat.band, 0, 0.205, 0.005);
    const brim = add(head, new THREE.CylinderGeometry(0.175, 0.19, 0.012, 20, 1, true), mat.hat, 0, 0.19, 0.005);
    brim.material = brim.userData.mat = mat.hat.clone();
    brim.material.side = THREE.DoubleSide;

    // ---- arms (two bones each)
    this.arms = [-1, 1].map((s) => {
      const shoulder = new THREE.Group();
      shoulder.position.set(s * 0.2, 0.49, 0);
      torso.add(shoulder);
      add(shoulder, new THREE.SphereGeometry(0.06, 10, 8), mat.vest);
      const upper = new THREE.Group();
      shoulder.add(upper);
      add(upper, limb(0.29, 0.055, 0.045), mat.shirt);
      const fore = new THREE.Group();
      fore.position.y = -0.29;
      upper.add(fore);
      add(fore, limb(0.25, 0.045, 0.036), mat.shirt);
      const hand = add(fore, new THREE.SphereGeometry(0.045, 10, 8), mat.glove, 0, -0.27, 0);
      hand.scale.set(0.8, 1.15, 0.65);
      return { shoulder, upper, fore, s };
    });

    this.walkAmp = 0;
    this.t = 0;
    this.bodyYaw = null;   // smoothed heading of the body
    this.turnPh = 0;       // little steps while turning on the spot
    this.root.visible = true;
    this.setReflect(false);
    scene.add(this.root);
  }

  /** draw the body for real (reflection pass) or only into the shadow map (first-person pass) */
  setReflect(on) {
    for (const m of this.meshes) m.material = on ? m.userData.mat : this.hiddenMat;
  }

  /** two-bone IK: put the hand of arm A on the world point target, elbow bending toward pole (torso space) */
  reach(A, target, pole) {
    const UL = 0.29, FL = 0.27;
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
    this.head.rotation.set(Math.max(-0.9, Math.min(0.7, (o.headPitch || 0) - this.torso.rotation.x * 0.8 + nod)),
      Math.max(-1.2, Math.min(1.2, (o.headYaw || 0) + steady + (o.yaw - yaw))), -this.torso.rotation.z - this.pelvis.rotation.z, 'YXZ');

    // hands on the rod or the wheel when there is one; otherwise both arms hang relaxed and swing
    // against the legs on their side, elbows bending more on the forward swing and when jogging
    const [left, right] = this.arms;
    this.torso.updateWorldMatrix(true, false);
    if (o.grip) this.reach(right, o.grip, new THREE.Vector3(0.6, -0.6, 0.5));
    if (o.grip2) this.reach(left, o.grip2, new THREE.Vector3(-0.6, -0.7, 0.4));
    const legs = this.legs;
    for (const A of [left, right]) {
      if ((A === right && o.grip) || (A === left && o.grip2)) continue;
      const leg = legs.find((L) => L.s === A.s);
      const p = ph + (legs.indexOf(leg) ? Math.PI : 0);
      const fwd = -Math.sin(p) * (0.38 + run * 0.25) * a; // opposite to the leg on the same side
      const idleSway = Math.sin(this.t * 1.7 + A.s) * 0.02 * (1 - a);
      A.upper.quaternion.setFromEuler(new THREE.Euler(fwd + 0.04 + idleSway, 0, A.s * (0.09 + 0.04 * a)));
      A.fore.quaternion.setFromEuler(new THREE.Euler(0.18 + Math.max(0, fwd) * 0.7 + run * 1.0 + 0.08 * a, 0, 0));
    }
  }
}
