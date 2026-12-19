// Arrival effect when moving to another fishing spot: the new place first appears as a glowing
// wireframe "simulation" (world-space grid lines on every surface plus outlines from depth edges),
// drawn outward from the angler, then a scan front sweeps out and the real textured scene replaces it.
// While running, the scene is drawn into a render target with a depth texture and composited here.
import * as THREE from 'three';

const T_GRID = 1.1; // the grid races out to the horizon
const T_REVEAL0 = 0.55; // texture sweep starts
const T_END = 3.4;
const ease = (x) => x * x * (3 - 2 * x);

export class SimReveal {
  constructor() {
    this.active = false;
    this.t = 0;
    this.rt = null;
    this.u = {
      tColor: { value: null }, tDepth: { value: null },
      uInvProj: { value: new THREE.Matrix4() }, uCamWorld: { value: new THREE.Matrix4() },
      uGridR: { value: 0 }, uR: { value: 0 }, uSky: { value: 0 }, uTime: { value: 0 }, uTexel: { value: new THREE.Vector2() },
      uTint: { value: new THREE.Color('#5ff2ff') },
      tSnap: { value: null }, uSnapMix: { value: 0 }, uFlash: { value: 0 },
    };
    this.mat = new THREE.ShaderMaterial({
      uniforms: this.u,
      depthTest: false, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `
        uniform sampler2D tColor; uniform sampler2D tDepth; uniform mat4 uInvProj; uniform mat4 uCamWorld;
        uniform float uGridR; uniform float uR; uniform float uSky; uniform float uTime; uniform vec2 uTexel; uniform vec3 uTint;
        uniform sampler2D tSnap; uniform float uSnapMix; uniform float uFlash;
        varying vec2 vUv;
        vec3 viewPos(vec2 uv) {
          float d = texture2D(tDepth, uv).x;
          vec4 p = uInvProj * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0);
          return p.xyz / p.w;
        }
        float gridLine(vec3 w, float s) {
          vec3 q = w / s;
          vec3 g = abs(fract(q - 0.5) - 0.5) / max(fwidth(q), vec3(1e-4));
          return 1.0 - min(min(g.x, g.y), min(g.z, 1.0));
        }
        void main() {
          vec3 col = texture2D(tColor, vUv).rgb;
          float d = texture2D(tDepth, vUv).x;
          bool sky = d > 0.99999;
          vec3 vp = viewPos(vUv);
          vec3 wp = (uCamWorld * vec4(vp, 1.0)).xyz;
          float dist = sky ? 1e4 : length(vp);
          // outlines where the depth jumps (silhouettes of trees, rocks, the pier)
          float zc = -vp.z;
          float zl = -viewPos(vUv - vec2(uTexel.x, 0.0)).z, zr = -viewPos(vUv + vec2(uTexel.x, 0.0)).z;
          float zu = -viewPos(vUv + vec2(0.0, uTexel.y)).z, zd = -viewPos(vUv - vec2(0.0, uTexel.y)).z;
          float edge = sky ? 0.0 : smoothstep(0.02, 0.12, abs(zl + zr + zu + zd - 4.0 * zc) / max(zc, 0.1));
          // world-space mesh grid: fine near, coarse far
          float fine = sky ? 0.0 : gridLine(wp, 1.0) * (1.0 - smoothstep(25.0, 70.0, dist));
          float coarse = sky ? 0.0 : gridLine(wp, 8.0);
          float lum = dot(col, vec3(0.3, 0.55, 0.15));
          vec3 holo = vec3(0.01, 0.035, 0.05) + uTint * (lum * 0.06);
          float lines = max(fine * 0.55, coarse * 0.8);
          // the grid is drawn outward from the angler, with a bright leading ring
          float drawn = sky ? 0.0 : 1.0 - smoothstep(uGridR - 6.0, uGridR, dist);
          float gring = sky ? 0.0 : exp(-pow((dist - uGridR) / 2.5, 2.0));
          holo += uTint * (lines * 0.75 + edge * 1.1) * drawn + uTint * gring * 0.5;
          // sky: faint horizontal scan rows
          if (sky) holo += uTint * 0.05 * smoothstep(0.6, 1.0, sin(gl_FragCoord.y * 0.9 - uTime * 30.0));
          holo *= 0.9 + 0.1 * sin(gl_FragCoord.y * 1.7 + uTime * 40.0); // scanline shimmer
          // reveal: textures fill in behind the scan front
          float k = sky ? 1.0 - uSky : smoothstep(uR - 5.0, uR, dist);
          float band = sky ? 0.0 : exp(-pow((dist - uR) / 1.6, 2.0));
          vec3 outc = mix(col, holo, k);
          // just behind the front the fresh texture still glows and shows the mesh
          float behind = sky ? 0.0 : smoothstep(uR - 14.0, uR, dist) * (1.0 - k);
          outc += uTint * (lines * 0.35 + edge * 0.4) * behind;
          outc += uTint * band * 1.2;
          outc += uTint * uFlash * (0.25 + lines * 0.8 + edge); // the instant switch to the mesh flashes
          gl_FragColor = vec4(outc, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
          // arriving: dissolve from the held frame of the place just left (already display-ready)
          if (uSnapMix > 0.0) {
            float n = fract(sin(dot(floor(gl_FragCoord.xy / 3.0), vec2(12.9898, 78.233))) * 43758.5453);
            float m = smoothstep(n - 0.25, n + 0.25, uSnapMix * 1.5 - 0.25);
            gl_FragColor.rgb = mix(gl_FragColor.rgb, texture2D(tSnap, vUv).rgb, m);
          }
        }`,
    });
    this.quad = new THREE.Mesh(new THREE.BufferGeometry(), this.mat);
    this.quad.geometry.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.quad.geometry.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 2, 0, 0, 2], 2));
    this.quad.frustumCulled = false;
    this.qScene = new THREE.Scene();
    this.qScene.add(this.quad);
    this.qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    // the held frame while the next place loads: the snapshot with a live scanline shimmer
    this.holdU = { tSnap: { value: null }, uTime: { value: 0 }, uTint: this.u.uTint };
    this.holdQuad = new THREE.Mesh(this.quad.geometry, new THREE.ShaderMaterial({
      uniforms: this.holdU, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `uniform sampler2D tSnap; uniform float uTime; uniform vec3 uTint; varying vec2 vUv;
        void main() {
          vec3 c = texture2D(tSnap, vUv).rgb;
          c *= 0.92 + 0.08 * sin(gl_FragCoord.y * 1.7 + uTime * 40.0);
          float band = exp(-pow((fract(vUv.y * 0.5 - uTime * 0.35) - 0.5) * 18.0, 2.0));
          c += uTint * band * 0.12;
          gl_FragColor = vec4(c, 1.0);
        }`,
    }));
    this.holdQuad.frustumCulled = false;
    this.holdScene = new THREE.Scene();
    this.holdScene.add(this.holdQuad);
    this.snap = null;
    this.holding = false;
  }

  start() { this.active = true; this.out = false; this.holding = false; this.t = 0; this.last = performance.now(); }
  /** the reverse, before leaving: the textures recede into the grid towards the angler (then it holds) */
  startOut(dur = 0.55) { this.active = true; this.out = true; this.holding = false; this.outDur = dur; this.t = 0; this.last = performance.now(); }
  /** resolves once the departure has finished and its last frame is held on screen */
  whenHeld() { return new Promise((res) => { const chk = () => (this.holding ? res() : setTimeout(chk, 30)); chk(); setTimeout(res, 2000); }); }

  /** compile the effect's shaders once in advance */
  warm(renderer) {
    try { renderer.compile(this.qScene, this.qCam); renderer.compile(this.holdScene, this.qCam); } catch (e) { /* compiled on first use */ }
  }

  ensureRT(renderer) {
    const s = renderer.getDrawingBufferSize(new THREE.Vector2());
    if (this.rt && this.rt.width === s.x && this.rt.height === s.y) return;
    if (this.rt) { this.rt.depthTexture.dispose(); this.rt.dispose(); }
    this.rt = new THREE.WebGLRenderTarget(s.x, s.y, { type: THREE.HalfFloatType, depthBuffer: true });
    this.rt.depthTexture = new THREE.DepthTexture(s.x, s.y, THREE.UnsignedIntType);
    this.u.uTexel.value.set(1.5 / s.x, 1.5 / s.y);
  }

  /** Draws the scene through the effect. Returns false once the effect has finished. */
  render(renderer, scene, camera) {
    const now = performance.now();
    this.t = this.hold != null ? this.hold : this.t + Math.min(0.1, (now - this.last) / 1000); // hold: freeze for tests
    this.last = now;
    const t = this.t;
    if (this.holding) {
      // safety net: never stay on the held mesh frame — after a few seconds draw the place in anyway
      if (now - this.holdSince > 4000) { this.start(); this.last = now; return this.render(renderer, scene, camera); }
      // only the snapshot: the next place is being built and compiled meanwhile
      this.holdU.uTime.value = performance.now() / 1000;
      renderer.setRenderTarget(null);
      renderer.render(this.holdScene, this.qCam);
      return true;
    }
    if (!this.out && t >= T_END) { this.stop(); return false; }
    this.ensureRT(renderer);
    const far = 420;
    if (this.out) {
      // the whole place turns into the mesh at once, with a bright flash that fades, then holds
      const k = Math.min(1, t / this.outDur);
      this.u.uGridR.value = far * 2;
      this.u.uR.value = -10;
      this.u.uSky.value = 0;
      this.u.uFlash.value = 1 - ease(k);
    } else {
      this.u.uGridR.value = 2 + far * ease(Math.min(1, t / T_GRID)) * 0.6 + (t > T_GRID ? far : 0);
      const r = Math.max(0, (t - T_REVEAL0) / (T_END - 0.5 - T_REVEAL0));
      this.u.uR.value = r <= 0 ? -10 : Math.pow(r, 2.2) * far;
      this.u.uSky.value = ease(Math.min(1, Math.max(0, (t - (T_END - 0.9)) / 0.8)));
    }
    this.u.uTime.value = t;
    if (!this.out) this.u.uFlash.value = 0;
    this.u.uSnapMix.value = !this.out && this.snap ? 1 - ease(Math.min(1, t / 0.7)) : 0;
    this.u.tSnap.value = this.snap;
    camera.updateMatrixWorld();
    this.u.uInvProj.value.copy(camera.projectionMatrixInverse);
    this.u.uCamWorld.value.copy(camera.matrixWorld);
    renderer.setRenderTarget(this.rt);
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    this.u.tColor.value = this.rt.texture;
    this.u.tDepth.value = this.rt.depthTexture;
    renderer.render(this.qScene, this.qCam);
    if (this.out && t >= this.outDur) {
      // departure complete: keep this exact frame for the hold and the dissolve into the new place
      const s = renderer.getDrawingBufferSize(new THREE.Vector2());
      if (!this.snap || this.snap.image.width !== s.x || this.snap.image.height !== s.y) { this.snap?.dispose(); this.snap = new THREE.FramebufferTexture(s.x, s.y); }
      renderer.copyFramebufferToTexture(this.snap);
      this.holdU.tSnap.value = this.snap;
      this.holding = true;
      this.holdSince = now;
    }
    return true;
  }

  stop() {
    this.active = false;
    if (this.rt) { this.rt.depthTexture.dispose(); this.rt.dispose(); this.rt = null; }
  }
}
