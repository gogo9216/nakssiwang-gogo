// What hangs under the bobber while the line is out of the water: a short leader, a hook and the bait
// that is on it (one small procedural model per bait type).
import * as THREE from 'three';

const S = 2.2; // shown a little larger than life so it reads from the angler's eye

function std(color, o = {}) { return new THREE.MeshStandardMaterial({ color, roughness: 0.55, ...o }); }

/** a tube along a list of points */
function tube(points, r, mat, seg = 24, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)));
  return new THREE.Mesh(new THREE.TubeGeometry(curve, seg, r, 8, closed), mat);
}

/** a worm: segmented pink tube looped around the hook, with a band (clitellum) */
function worm() {
  const g = new THREE.Group();
  const pts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    pts.push([Math.sin(t * 7.5) * 0.009, -t * 0.05 + Math.sin(t * 3) * 0.004, Math.cos(t * 7.5) * 0.006]);
  }
  // tail end hangs free below the hook
  pts.push([0.004, -0.062, 0.002], [0.010, -0.074, -0.002], [0.006, -0.086, 0]);
  const tex = (() => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 8;
    const x = c.getContext('2d');
    x.fillStyle = '#c4626a'; x.fillRect(0, 0, 128, 8);
    for (let i = 0; i < 128; i += 3) { x.fillStyle = 'rgba(90,20,30,.35)'; x.fillRect(i, 0, 1, 8); }
    x.fillStyle = '#e09a8a'; x.fillRect(30, 0, 12, 8);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  g.add(tube(pts, 0.0028, std('#ffffff', { map: tex, roughness: 0.35 }), 60));
  g.userData.wiggle = 1;
  return g;
}

/** a ball of fish-meal dough, lumpy */
function paste() {
  const geo = new THREE.IcosahedronGeometry(0.012, 3);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(p, i);
    const n = 1 + 0.12 * Math.sin(v.x * 900) * Math.sin(v.y * 700 + 1) * Math.sin(v.z * 800 + 2);
    v.multiplyScalar(n); p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, std('#b58c56', { roughness: 0.95 }));
  m.position.y = -0.012;
  const g = new THREE.Group(); g.add(m);
  // crumbs
  for (let i = 0; i < 6; i++) {
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.0025, 5, 4), std('#9a7444', { roughness: 1 }));
    const a = i * 1.1;
    c.position.set(Math.cos(a) * 0.012, -0.012 + Math.sin(a * 1.7) * 0.01, Math.sin(a) * 0.012);
    g.add(c);
  }
  return g;
}

/** two kernels of sweetcorn threaded on the hook */
function corn() {
  const g = new THREE.Group();
  const mat = std('#f2c230', { roughness: 0.35, emissive: '#3a2a00', emissiveIntensity: 0.25 });
  const tip = std('#f8e6a0', { roughness: 0.5 });
  for (let i = 0; i < 2; i++) {
    const k = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 12, 8), mat);
    body.scale.set(1, 0.8, 0.62);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.0035, 8, 6), tip);
    cap.position.set(-0.0055, 0, 0);
    k.add(body, cap);
    k.position.set(0.002 * (i ? 1 : -1), -0.008 - i * 0.011, 0);
    k.rotation.z = i ? 0.5 : -0.4;
    g.add(k);
  }
  return g;
}

/** a krill: curled translucent body, tail fan, black eyes, feelers */
function krill() {
  const g = new THREE.Group();
  const pts = [];
  for (let i = 0; i <= 10; i++) { const a = -0.3 + i * 0.25; pts.push([Math.cos(a) * 0.012, -0.004 - Math.sin(a) * 0.014 - i * 0.0012, 0]); }
  const body = tube(pts, 0.0032, std('#f29a7e', { roughness: 0.25, transparent: true, opacity: 0.88, emissive: '#5a1a10', emissiveIntensity: 0.2 }), 30);
  g.add(body);
  const fan = new THREE.Mesh(new THREE.ConeGeometry(0.0045, 0.006, 6), std('#f4b4a0', { transparent: true, opacity: 0.8 }));
  fan.position.set(pts[10][0] - 0.002, pts[10][1] - 0.002, 0); fan.rotation.z = 2.6;
  g.add(fan);
  for (const z of [-0.0022, 0.0022]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.0013, 6, 5), std('#080808', { roughness: 0.2 }));
    eye.position.set(pts[0][0] + 0.002, pts[0][1] + 0.001, z);
    g.add(eye);
    g.add(tube([[pts[0][0] + 0.002, pts[0][1], z], [0.02, 0.004, z * 3], [0.03, -0.002, z * 5]], 0.0003, std('#e8a088'), 8));
  }
  return g;
}

/** a dry fly: brown dubbed body, grizzly hackle, upright wings and a tail */
function fly() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.0022, 0.0032, 0.016, 8), std('#7a5a34', { roughness: 1 }));
  body.rotation.z = Math.PI / 2; body.position.set(0, -0.014, 0);
  g.add(body);
  const hackleMat = std('#b89a70', { roughness: 1, side: THREE.DoubleSide });
  for (let i = 0; i < 14; i++) {
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.0002, 0.0003, 0.012, 3), hackleMat);
    const a = (i / 14) * Math.PI * 2;
    f.position.set(0.006, -0.014 + Math.cos(a) * 0.006, Math.sin(a) * 0.006);
    f.rotation.x = a;
    g.add(f);
  }
  const wingMat = std('#d8d4cc', { roughness: 0.6, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
  for (const z of [-0.003, 0.003]) {
    const w = new THREE.Mesh(new THREE.CircleGeometry(0.006, 10), wingMat);
    w.scale.set(0.6, 1.4, 1); w.position.set(0.004, -0.004, z); w.rotation.y = z * 60;
    g.add(w);
  }
  g.add(tube([[-0.008, -0.014, 0], [-0.016, -0.012, 0.001], [-0.022, -0.011, 0]], 0.0005, std('#8a6a40'), 6));
  return g;
}

/** a strip of squid: pale, slightly curled, with fine pink spots */
function squid() {
  const c = document.createElement('canvas'); c.width = 32; c.height = 64;
  const x = c.getContext('2d');
  x.fillStyle = '#f4eee4'; x.fillRect(0, 0, 32, 64);
  for (let i = 0; i < 60; i++) { x.fillStyle = `rgba(${180 + Math.random() * 40},80,90,${0.2 + Math.random() * 0.4})`; x.beginPath(); x.arc(Math.random() * 32, Math.random() * 64, 0.6 + Math.random() * 1.2, 0, 7); x.fill(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const geo = new THREE.PlaneGeometry(0.012, 0.05, 2, 10);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setZ(i, Math.sin((y + 0.025) * 40) * 0.004); }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, std('#ffffff', { map: tex, roughness: 0.3, side: THREE.DoubleSide, transparent: true, opacity: 0.95 }));
  m.position.y = -0.026;
  const g = new THREE.Group(); g.add(m);
  g.userData.wiggle = 0.6;
  return g;
}

/** a casting spoon: dished metal blade, red stripe, split ring and treble hook (replaces the single hook) */
function spoon() {
  const g = new THREE.Group();
  const geo = new THREE.SphereGeometry(0.02, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.32);
  const blade = new THREE.Mesh(geo, std('#e4e8ec', { metalness: 1, roughness: 0.15, side: THREE.DoubleSide }));
  blade.scale.set(0.55, 1, 1.5); blade.rotation.x = Math.PI / 2; blade.position.y = -0.024;
  const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.03), std('#d02a20', { roughness: 0.4, side: THREE.DoubleSide }));
  stripe.position.set(0, -0.024, 0.0035);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0025, 0.0005, 6, 12), std('#c0c4c8', { metalness: 1, roughness: 0.2 }));
  ring.position.y = -0.002;
  g.add(blade, stripe, ring);
  const hookMat = std('#9aa0a6', { metalness: 1, roughness: 0.3 });
  for (let i = 0; i < 3; i++) {
    const h = new THREE.Mesh(new THREE.TorusGeometry(0.004, 0.0006, 5, 10, Math.PI * 1.2), hookMat);
    h.position.y = -0.056; h.rotation.y = (i / 3) * Math.PI * 2; h.rotation.z = Math.PI * 0.9;
    g.add(h);
  }
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.0006, 0.0006, 0.012, 5), hookMat).translateY(-0.05));
  g.userData.noHook = true;
  g.userData.flutter = true;
  return g;
}

/** golden bait: a glowing gold pellet with a halo of sparkles */
function golden() {
  const g = new THREE.Group();
  const ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.011, 2), std('#ffd24a', { metalness: 1, roughness: 0.18, emissive: '#c88a10', emissiveIntensity: 0.9 }));
  ball.position.y = -0.012;
  g.add(ball);
  const spark = new THREE.MeshBasicMaterial({ color: '#fff4b0', transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
  for (let i = 0; i < 8; i++) {
    const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.0022, 0), spark);
    s.userData.a = (i / 8) * Math.PI * 2;
    g.add(s);
  }
  g.userData.sparkle = true;
  return g;
}

export class BaitRig {
  /** makeLive(): returns a small fish model ({ group, uniforms, lenM }) for the live bait */
  constructor(scene, makeLive, scale = S) {
    this.root = new THREE.Group();
    scene.add(this.root);
    this.makeLive = makeLive;
    // leader from the bobber down to the hook
    this.leaderGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
    this.leader = new THREE.Line(this.leaderGeo, new THREE.LineBasicMaterial({ color: '#e8e8e0', transparent: true, opacity: 0.7 }));
    this.leader.frustumCulled = false;
    scene.add(this.leader);
    // hook: eye, shank and bend with a barb
    this.hook = new THREE.Group();
    const hm = std('#a0a6ac', { metalness: 1, roughness: 0.25 });
    const eye = new THREE.Mesh(new THREE.TorusGeometry(0.002, 0.0006, 6, 10), hm);
    const shank = new THREE.Mesh(new THREE.CylinderGeometry(0.0007, 0.0007, 0.022, 6), hm);
    shank.position.y = -0.012;
    const bend = new THREE.Mesh(new THREE.TorusGeometry(0.0055, 0.0007, 6, 14, Math.PI * 1.15), hm);
    bend.position.set(0.0055, -0.023, 0); bend.rotation.z = Math.PI;
    const point = new THREE.Mesh(new THREE.ConeGeometry(0.0009, 0.004, 5), hm);
    point.position.set(0.011, -0.019, 0);
    this.hook.add(eye, shank, bend, point);
    this.hook.scale.setScalar(scale);
    this.root.add(this.hook);
    this.bait = null;
    this.id = null;
    this.t = 0;
  }

  setBait(id) {
    if (id === this.id) return;
    if (this.bait) {
      this.hook.remove(this.bait);
      this.bait.traverse((o) => { if (o.geometry) o.geometry.dispose(); });
      if (this.live) { this.live = null; }
    }
    this.id = id;
    const make = { worm, paste, corn, krill, fly, squid, spoon, golden }[id];
    if (id === 'live' && this.makeLive) {
      const f = this.makeLive();
      // hooked through the lips, hanging head up
      f.group.rotation.z = Math.PI / 2;
      f.group.position.y = -f.lenM * 0.5 - 0.003;
      this.live = f;
      this.bait = new THREE.Group();
      this.bait.add(f.group);
    } else {
      this.bait = make ? make() : worm();
    }
    this.hook.add(this.bait);
    this.hook.children.slice(0, 4).forEach((m) => { m.visible = !this.bait.userData.noHook; });
  }

  /** top: where the leader starts (under the bobber); visible: line out of the water */
  update(top, dt, visible) {
    this.root.visible = this.leader.visible = visible;
    if (!visible) return;
    this.t += dt;
    const t = this.t;
    // hangs like a pendulum, swaying a little
    const len = this.len || 0.3;
    const sw = this.sway ?? 1;
    const sx = Math.sin(t * 1.3) * 0.018 * sw, sz = Math.cos(t * 1.1) * 0.012 * sw;
    this.root.position.set(top.x + sx, top.y - len, top.z + sz);
    this.root.rotation.set(sz * 2, sw < 1 ? Math.sin(t * 0.7) * 0.45 : t * 0.4, -sx * 2);
    const p = this.leaderGeo.attributes.position;
    p.setXYZ(0, top.x, top.y, top.z);
    p.setXYZ(1, this.root.position.x, this.root.position.y, this.root.position.z);
    p.needsUpdate = true;
    const b = this.bait;
    if (!b) return;
    if (b.userData.wiggle) { b.rotation.x = Math.sin(t * 5) * 0.25 * b.userData.wiggle; b.rotation.z = Math.sin(t * 3.3) * 0.2 * b.userData.wiggle; }
    if (b.userData.flutter) b.rotation.y = t * 3;
    if (b.userData.sparkle) {
      b.children.forEach((s, i) => {
        if (!s.userData.a && s.userData.a !== 0) return;
        const a = s.userData.a + t * 1.6;
        s.position.set(Math.cos(a) * 0.02, -0.012 + Math.sin(a * 2 + i) * 0.008, Math.sin(a) * 0.02);
        s.scale.setScalar(0.6 + 0.5 * Math.sin(t * 6 + i * 1.7));
      });
    }
    if (this.live) {
      this.live.uniforms.uTime.value += dt * 9;
      this.live.uniforms.uAmp.value = 0.09;
      this.live.uniforms.uFreq.value = 1;
    }
  }
}

/** close-up of the current bait, drawn into the bait button (a small 3D window on the main canvas) */
export class BaitCloseup {
  constructor(makeLive) {
    this.scene = new THREE.Scene();
    this.scene.add(new THREE.HemisphereLight('#ffffff', '#40506a', 1.6));
    const d = new THREE.DirectionalLight('#ffffff', 2.4); d.position.set(0.6, 1, 1.2); this.scene.add(d);
    this.rig = new BaitRig(this.scene, makeLive, 1);
    this.rig.len = 0.07; this.rig.sway = 0.25;
    this.cam = new THREE.PerspectiveCamera(32, 1, 0.01, 5);
    this.cam.position.set(0.02, -0.035, 0.21);
    this.cam.lookAt(0.004, -0.045, 0);
    this.top = new THREE.Vector3(0, 0.07, 0);
  }
  /**
   * A still picture of the bait (drawn once per bait, then just shown): rendered off screen at
   * 2x and scaled down for clean edges. Returns a 2D canvas of w x h pixels.
   */
  snapshot(renderer, id, w, h) {
    if (this.rig.id !== id) { this.rig.setBait(id); this.fitId = null; }
    this.rig.update(this.top, 0.016, true);
    this.rig.root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(this.rig.hook);
    const c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
    const r = Math.max(sz.y, sz.x * 1.1, 0.03) * 0.62;
    const dist = r / Math.tan(THREE.MathUtils.degToRad(16)) * 1.1;
    this.cam.position.set(c.x + dist * 0.18, c.y + dist * 0.08, c.z + dist);
    this.cam.lookAt(c);
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    const W = Math.max(8, Math.round(w * 2)), H = Math.max(8, Math.round(h * 2));
    const rt = new THREE.WebGLRenderTarget(W, H);
    rt.texture.colorSpace = THREE.SRGBColorSpace;
    const prevClear = renderer.getClearColor(new THREE.Color()), prevAlpha = renderer.getClearAlpha();
    const prevShadow = renderer.shadowMap.enabled;
    renderer.shadowMap.enabled = false;
    renderer.setRenderTarget(rt);
    renderer.setClearColor('#17324a', 1);
    renderer.clear(true, true, false);
    renderer.render(this.scene, this.cam);
    const px = new Uint8Array(W * H * 4);
    renderer.readRenderTargetPixels(rt, 0, 0, W, H, px);
    renderer.setRenderTarget(null);
    renderer.setClearColor(prevClear, prevAlpha);
    renderer.shadowMap.enabled = prevShadow;
    rt.dispose();
    // flip rows (GL is bottom-up) into a 2x canvas, then scale down
    const big = document.createElement('canvas'); big.width = W; big.height = H;
    const img = big.getContext('2d').createImageData(W, H);
    for (let y = 0; y < H; y++) img.data.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4);
    big.getContext('2d').putImageData(img, 0, 0);
    const out = document.createElement('canvas'); out.width = Math.round(w); out.height = Math.round(h);
    const g = out.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(big, 0, 0, out.width, out.height);
    return out;
  }

  /** rect: the element's client rect; canvas: the renderer's canvas */
  render(renderer, rect, dt, id) {
    if (this.rig.id !== id) { this.rig.setBait(id); this.fitId = null; }
    this.rig.update(this.top, dt, true);
    if (this.fitId !== id) {
      // frame hook + bait (without the sway) so each bait fills the window
      this.fitId = id;
      this.rig.root.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(this.rig.hook);
      const c = box.getCenter(new THREE.Vector3()), sz = box.getSize(new THREE.Vector3());
      const r = Math.max(sz.y, sz.x * 1.1, 0.03) * 0.62;
      const dist = r / Math.tan(THREE.MathUtils.degToRad(16)) * 1.1;
      this.cam.position.set(c.x + dist * 0.18, c.y + dist * 0.08, c.z + dist);
      this.cam.lookAt(c);
    }
    const c = renderer.domElement.getBoundingClientRect();
    const x = rect.left - c.left, y = c.bottom - rect.bottom, w = rect.width, h = rect.height;
    if (w < 4 || h < 4) return;
    this.cam.aspect = w / h; this.cam.updateProjectionMatrix();
    const prevAuto = renderer.autoClear;
    renderer.setScissorTest(true);
    renderer.setScissor(x, y, w, h);
    renderer.setViewport(x, y, w, h);
    renderer.autoClear = false;
    renderer.setClearColor('#17324a', 1);
    renderer.clear(true, true, false);
    renderer.render(this.scene, this.cam);
    renderer.autoClear = prevAuto;
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, c.width, c.height);
  }
}
