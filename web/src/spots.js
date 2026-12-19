// Fishing points inside a location: where the angler stands, which way they face, what is under
// their feet (pier, bank, rock, ice floe, rowboat) and how that point changes the catch.
import * as THREE from 'three';
import { LAKE, terrainHeight, waveHeight } from './world.js';
import { buildYacht, DECK as YACHT_DECK } from './yacht.js';

export const HOME_POS = new THREE.Vector3(0, 2.25, -6.6);

/** Eye position, facing yaw and ground of every fishing point of the current basin. */
export function computeSpots(loc) {
  return (loc.spots || [{ id: 'pier', kind: 'pier', name: '잔교', icon: '🪵' }]).map((def) => {
    if (def.kind === 'pier') return { def, pos: HOME_POS.clone(), yaw: 0, ground: HOME_POS.y - 1.65 };
    const th = def.ang;
    const at = (e) => new THREE.Vector3(LAKE.cx + Math.cos(th) * LAKE.rx * e, 0, LAKE.cz + Math.sin(th) * LAKE.rz * e);
    let p;
    let ground = 0;
    if (def.kind === 'boat' || def.kind === 'ice' || def.kind === 'yacht') {
      p = at(def.e);
      ground = def.kind === 'ice' ? 0.16 : def.kind === 'yacht' ? YACHT_DECK : 0.25;
    } else {
      // walk outward from the water until the bank begins, then step up onto it
      let e = 0.55;
      while (e < 1.6 && terrainHeight(at(e).x, at(e).z) < 0.2) e += 0.004;
      p = at(e);
      const out = new THREE.Vector3(Math.cos(th) * LAKE.rx, 0, Math.sin(th) * LAKE.rz).normalize();
      p.addScaledVector(out, def.kind === 'rock' ? 0.4 : 1.1);
      ground = Math.max(terrainHeight(p.x, p.z), 0.25) + (def.kind === 'rock' ? 0.75 : 0);
    }
    // face the open water (the basin centre), optionally turned a little
    const dx = LAKE.cx - p.x, dz = LAKE.cz - p.z;
    const yaw = Math.atan2(-dx, -dz) + (def.turn || 0);
    const eye = def.kind === 'boat' ? 1.05 : 1.65;
    return { def, pos: new THREE.Vector3(p.x, ground + eye, p.z), yaw, ground, base: p };
  });
}

// ------------------------------------------------------------------ props
function rockPlatform(color) {
  const g = new THREE.CylinderGeometry(1.5, 2.1, 1.6, 11, 3);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const n = Math.sin(x * 2.3 + z * 1.7) * 0.18 + Math.sin(z * 3.1 - x) * 0.12 + Math.sin(y * 4 + x * 2) * 0.08;
    p.setXYZ(i, x * (1 + n), y > 0.7 ? 0.8 + n * 0.12 : y, z * (1 + n * 0.8));
  }
  g.computeVertexNormals();
  return new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color, roughness: 0.95, flatShading: true }));
}

function rowboat(woodMap) {
  const L = 3.4, N = 22, M = 12;
  const halfW = (u) => 0.68 * Math.pow(Math.sin(Math.PI * Math.min(1, Math.max(0, u))), 0.55); // closes to a stem at both ends
  const depth = (u) => 0.42 + 0.12 * Math.cos(Math.PI * (u - 0.5) * 2) * -0.5;
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const z = (u - 0.5) * L;
    const sheer = 0.12 * Math.pow(Math.abs(u - 0.5) * 2, 2); // ends sweep up
    for (let j = 0; j <= M; j++) {
      const v = j / M, ph = Math.PI * v;
      const x = Math.cos(ph) * halfW(u);
      const y = -Math.sin(ph) * depth(u) * (0.35 + 0.65 * Math.pow(Math.sin(ph), 0.5)) + sheer;
      pos.push(x, y, z);
      uv.push(v * 2, u * 4);
    }
  }
  for (let i = 0; i < N; i++) {
    for (let j = 0; j < M; j++) {
      const a = i * (M + 1) + j, b = a + M + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const hull = new THREE.BufferGeometry();
  hull.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  hull.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  hull.setIndex(idx);
  hull.computeVertexNormals();
  const wood = new THREE.MeshStandardMaterial({ map: woodMap, color: '#c49a72', roughness: 0.8, side: THREE.DoubleSide });
  const paint = new THREE.MeshStandardMaterial({ color: '#2f5a6a', roughness: 0.6, side: THREE.DoubleSide });
  const group = new THREE.Group();
  const outer = new THREE.Mesh(hull, paint);
  const inner = new THREE.Mesh(hull, wood);
  inner.scale.set(0.96, 0.96, 0.985);
  inner.position.y = 0.01;
  group.add(outer, inner);
  // gunwale rails
  const railGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(
    Array.from({ length: 13 }, (_, k) => { const u = 0.03 + (k / 12) * 0.94; return new THREE.Vector3(halfW(u), 0.12 * Math.pow(Math.abs(u - 0.5) * 2, 2) + 0.01, (u - 0.5) * L); }),
  ), 40, 0.035, 6);
  const railM = new THREE.MeshStandardMaterial({ map: woodMap, color: '#8a6040', roughness: 0.7 });
  const r1 = new THREE.Mesh(railGeo, railM), r2 = new THREE.Mesh(railGeo, railM);
  r2.scale.x = -1;
  group.add(r1, r2);
  // seats (thwarts)
  for (const [z, w] of [[0.85, 1.1], [-0.35, 1.25], [-1.15, 0.85]]) {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, 0.26), railM);
    seat.position.set(0, -0.12, z);
    group.add(seat);
  }
  // oars resting along the sides
  for (const s of [-1, 1]) {
    const oar = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.3, 8), railM);
    shaft.rotation.x = Math.PI / 2;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.02, 0.55), railM);
    blade.position.z = -1.35;
    oar.add(shaft, blade);
    oar.position.set(s * 0.5, 0.06, 0.15);
    oar.rotation.y = s * 0.08;
    group.add(oar);
  }
  group.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return group;
}

function iceFloe() {
  const g = new THREE.CylinderGeometry(2.4, 2.6, 0.5, 9, 1);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const k = 1 + Math.sin(Math.atan2(z, x) * 3 + 1) * 0.15;
    p.setX(i, x * k); p.setZ(i, z * k * 0.85);
  }
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: '#e4f2fa', roughness: 0.3, metalness: 0.02, flatShading: true }));
  m.receiveShadow = true;
  return m;
}

/** Adds the props of every fishing point to the world; returns per-spot bob functions. */
export function buildSpotProps(world, spots, woodMap) {
  const rockCol = world.loc.palette.rock;
  for (const s of spots) {
    const k = s.def.kind;
    if (k === 'rock') {
      const r = rockPlatform(rockCol);
      r.position.set(s.base.x, s.ground - 0.8, s.base.z);
      r.rotation.y = s.yaw;
      r.castShadow = true; r.receiveShadow = true;
      world.scene.add(r);
    } else if (k === 'boat') {
      const b = rowboat(woodMap);
      b.position.copy(s.base);
      // the angler sits on the stern seat, bow pointing at the water ahead
      b.rotation.order = 'YXZ';
      b.rotation.y = s.yaw;
      world.scene.add(b);
      s.prop = b;
      const fwd = new THREE.Vector3(-Math.sin(s.yaw), 0, -Math.cos(s.yaw));
      s.boatCenter = s.base.clone().addScaledVector(fwd, 1.05);
      b.position.copy(s.boatCenter);
      s.pos.x = s.base.x; s.pos.z = s.base.z;
      const slot = world.waterUniforms?.uBoats.value.find((v) => v.x > 1e4);
      if (slot) slot.set(s.boatCenter.x, s.boatCenter.z, Math.sin(s.yaw), Math.cos(s.yaw));
    } else if (k === 'yacht') {
      // the stern station is the fishing point; the yacht lies ahead of it with its bow toward the shore,
      // so the angler fishes over the stern facing the open sea
      const y = buildYacht();
      const fwd = new THREE.Vector3(-Math.sin(s.yaw), 0, -Math.cos(s.yaw));
      s.yachtCenter = s.base.clone().addScaledVector(fwd, -7.6);
      y.position.copy(s.yachtCenter);
      y.rotation.order = 'YXZ';
      y.rotation.y = s.yaw + Math.PI;
      y.visible = false; // shown once the player owns it
      world.scene.add(y);
      world.yachtSpot = s;
      s.prop = y;
    } else if (k === 'ice') {
      const f = iceFloe();
      f.position.set(s.base.x, -0.09, s.base.z);
      f.rotation.y = s.yaw;
      world.scene.add(f);
      s.prop = f;
    }
  }
  // gentle wave motion for floating props
  world.animated.push((dt, t) => {
    for (const s of spots) {
      if (!s.prop) continue;
      const yacht = s.def.kind === 'yacht';
      if (yacht && !s.prop.visible) continue;
      const b = s.def.kind === 'boat' ? s.boatCenter : yacht ? s.yachtCenter : s.base;
      const bob = spotBob(world, s, t);
      s.prop.position.y = (s.def.kind === 'boat' ? 0.02 : yacht ? 0 : -0.09) + bob.y;
      if (yacht) s.prop.userData.update(world.night, t);
      if (yacht) {
        // the yacht can be driven: heading follows its spot, and it heels into turns / lifts its bow at speed
        s.prop.rotation.y = s.yaw + Math.PI;
        s.prop.rotation.x = bob.pitch + (s.tiltX || 0);
        s.prop.rotation.z = bob.roll + (s.tiltZ || 0);
      } else if (s.def.kind === 'boat') {
        s.prop.rotation.x = bob.pitch;
        s.prop.rotation.z = bob.roll;
      }
      s.prop.position.x = b.x; s.prop.position.z = b.z;
    }
  });
}

/** How much the floor of a point moves with the waves right now (y, roll, pitch). */
export function spotBob(world, s, t) {
  const kind = s.def.kind;
  if (kind !== 'boat' && kind !== 'ice' && kind !== 'yacht') return { y: 0, roll: 0, pitch: 0 };
  const c = kind === 'boat' ? s.boatCenter : kind === 'yacht' ? s.yachtCenter : s.base;
  if (!c) return { y: 0, roll: 0, pitch: 0 };
  const calm = world.calm;
  const h = waveHeight(c.x, c.z, t, calm);
  const k = kind === 'boat' ? 1 : kind === 'yacht' ? 0.3 : 0.25;
  return {
    y: h * k,
    roll: (waveHeight(c.x + 0.6, c.z, t, calm) - waveHeight(c.x - 0.6, c.z, t, calm)) * 0.9 * k + Math.sin(t * 0.9) * 0.012 * k,
    pitch: (waveHeight(c.x, c.z - 1.2, t, calm) - waveHeight(c.x, c.z + 1.2, t, calm)) * 0.4 * k,
  };
}
