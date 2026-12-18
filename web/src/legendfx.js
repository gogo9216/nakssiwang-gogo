// 3D part of the legendary-catch cinematic: a pillar of golden light rising from the water where the
// fish broke the surface, gold motes spiralling up it (and later circling the fish), and a warm light.
import * as THREE from 'three';

function glowTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.25, 'rgba(255,230,160,.8)');
  gr.addColorStop(1, 'rgba(255,160,40,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

const BEAM_VS = `varying vec2 vUv; varying vec3 vN; varying vec3 vV;
  void main(){ vUv = uv; vec4 wp = modelMatrix * vec4(position, 1.0);
    vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp; }`;
const BEAM_FS = `uniform float uTime; uniform float uOpacity; uniform vec3 uColor; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
  float h(float n){ return fract(sin(n) * 43758.5453); }
  void main(){
    float edge = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 1.6);
    float core = 1.0 - edge;
    float fadeY = smoothstep(0.0, 0.04, vUv.y) * pow(1.0 - vUv.y, 1.4);
    // streaks rushing upward
    float a = vUv.x * 40.0;
    float st = 0.55 + 0.45 * sin(a + h(floor(a)) * 6.0) * sin(vUv.y * 9.0 - uTime * 6.0 + h(floor(a) + 3.0) * 6.0);
    float alpha = (core * 0.75 + 0.25) * fadeY * st * uOpacity;
    gl_FragColor = vec4(uColor * (1.2 + core), alpha);
  }`;

export class LegendFX {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.visible = false;
    scene.add(this.group);
    const mk = (r0, r1, h, color, k) => {
      const geo = new THREE.CylinderGeometry(r1, r0, h, 40, 1, true);
      geo.translate(0, h / 2, 0);
      const u = { uTime: { value: 0 }, uOpacity: { value: 0 }, uColor: { value: new THREE.Color(color) } };
      const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({
        uniforms: u, vertexShader: BEAM_VS, fragmentShader: BEAM_FS,
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      }));
      m.renderOrder = 12;
      m.frustumCulled = false;
      m.userData.k = k;
      this.group.add(m);
      return m;
    };
    this.beams = [mk(0.9, 2.6, 60, '#ffb347', 0.9), mk(0.35, 0.9, 60, '#fff2c0', 1.0)];
    // disc of light on the water
    const disc = new THREE.Mesh(new THREE.CircleGeometry(3.5, 40), new THREE.MeshBasicMaterial({ map: glowTex(), color: '#ffc861', transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    disc.rotation.x = -Math.PI / 2;
    disc.position.y = 0.06;
    disc.renderOrder = 11;
    this.group.add(disc);
    this.disc = disc;
    this.light = new THREE.PointLight('#ffbe5c', 0, 40, 1.4);
    this.light.position.y = 3;
    this.group.add(this.light);

    // gold motes
    this.N = 260;
    this.pos = new Float32Array(this.N * 3);
    this.col = new Float32Array(this.N * 3);
    this.p = Array.from({ length: this.N }, () => ({ a: 0, r: 0, y: 0, vy: 0, life: 0, max: 1, mode: 0 }));
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    this.motes = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.22, map: glowTex(), vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.motes.frustumCulled = false;
    this.motes.renderOrder = 13;
    scene.add(this.motes);
    this.center = new THREE.Vector3();
    this.aura = null; // object the motes circle after the leap
    this.time = 0;
    this.strength = 0;
    this.spawnRate = 0;
  }

  start(at) {
    this.center.set(at.x, 0, at.z);
    this.group.position.copy(this.center);
    this.group.visible = true;
    this.strength = 0;
    this.aura = null;
  }

  /** s: 0..1 overall intensity of the pillar; rate: motes per second */
  set(s, rate) { this.strength = s; this.spawnRate = rate; }

  stop() { this.strength = 0; this.spawnRate = 0; this.aura = null; }

  update(dt, cameraPos) {
    this.time += dt;
    const s = this.strength;
    for (const b of this.beams) {
      b.material.uniforms.uTime.value = this.time;
      b.material.uniforms.uOpacity.value += (s * b.userData.k - b.material.uniforms.uOpacity.value) * Math.min(1, dt * 3);
    }
    this.disc.material.opacity += (s * 0.9 - this.disc.material.opacity) * Math.min(1, dt * 3);
    this.disc.rotation.z += dt * 0.3;
    this.light.intensity += (s * 60 - this.light.intensity) * Math.min(1, dt * 3);
    if (this.group.visible && s === 0 && this.disc.material.opacity < 0.01) this.group.visible = false;

    // spawn
    let n = this.spawnRate * dt;
    for (let i = 0; i < this.N && n > 0; i++) {
      const q = this.p[i];
      if (q.life > 0) continue;
      if (n < 1 && Math.random() > n) break;
      n -= 1;
      q.mode = this.aura ? 1 : 0;
      q.a = Math.random() * Math.PI * 2;
      q.r = q.mode ? 0.3 + Math.random() * 0.5 : 0.4 + Math.random() * 2.2;
      q.y = q.mode ? -0.3 + Math.random() * 0.4 : Math.random() * 0.5;
      q.vy = q.mode ? 0.15 + Math.random() * 0.3 : 1.5 + Math.random() * 3.5;
      q.max = q.life = q.mode ? 1.2 + Math.random() * 1.2 : 1.5 + Math.random() * 2.5;
      q.w = (Math.random() < 0.5 ? -1 : 1) * (0.8 + Math.random() * 1.5);
    }
    const ac = this.aura ? this.aura.getWorldPosition(new THREE.Vector3()) : null;
    for (let i = 0; i < this.N; i++) {
      const q = this.p[i];
      if (q.life <= 0) { this.col[i * 3] = this.col[i * 3 + 1] = this.col[i * 3 + 2] = 0; continue; }
      q.life -= dt;
      q.a += q.w * dt;
      q.y += q.vy * dt;
      const c = q.mode && ac ? ac : this.center;
      const r = q.mode ? q.r : q.r * (1 + q.y * 0.03);
      this.pos[i * 3] = c.x + Math.cos(q.a) * r;
      this.pos[i * 3 + 1] = c.y + q.y;
      this.pos[i * 3 + 2] = c.z + Math.sin(q.a) * r;
      const f = Math.sin(Math.PI * (q.life / q.max));
      const tw = 0.7 + 0.3 * Math.sin(this.time * 20 + i);
      this.col[i * 3] = f * tw; this.col[i * 3 + 1] = f * 0.78 * tw; this.col[i * 3 + 2] = f * 0.35 * tw;
    }
    this.motes.material.size = this.aura ? 0.06 : 0.22;
    this.motes.geometry.attributes.position.needsUpdate = true;
    this.motes.geometry.attributes.color.needsUpdate = true;
  }
}
