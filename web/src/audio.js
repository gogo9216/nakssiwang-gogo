// Small synthesized sound engine (no audio files needed).
import { Ambience } from './ambience.js';
export class Sound {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.master = null;
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.7;
    this.master.connect(this.ctx.destination);
    // noise buffer
    const len = this.ctx.sampleRate * 2;
    this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    // each fishing place has its own soundscape (ambience.js)
    // the soundscape has its own bus so it can be ducked (arrival effect)
    this.ambBus = this.ctx.createGain();
    this.ambBus.connect(this.master);
    this.amb = new Ambience(this.ctx, this.ambBus, this.noise);
    this.amb.setHour(this.sceneHour ?? 12);
    this.amb.setScene(this.sceneId || 'lake');
  }

  /** switch the background soundscape to a place (cross-fades); safe before init */
  setScene(id) { this.sceneId = id; if (this.amb) this.amb.setScene(id); }
  setHour(h) { this.sceneHour = h; if (this.amb) this.amb.setHour(h); }

  suspend() { if (this.ctx) this.ctx.suspend(); }
  resume() { if (this.ctx && this.enabled) this.ctx.resume(); }
  setEnabled(on) {
    this.enabled = on;
    if (!this.ctx) return;
    if (on) this.ctx.resume(); else this.ctx.suspend();
  }

  /**
   * Arrival "simulation" sound for the wireframe-to-texture travel effect (about `dur` seconds):
   * the place's soundscape drops out, a low power-up hum and a flurry of data blips draw the grid,
   * a rising filtered scan sweeps the textures in, and a soft glassy chime resolves it as the
   * ambience fades back in.
   */
  simArrive(dur = 3.4) {
    if (!this.ctx || !this.enabled) return;
    const c = this.ctx, t = c.currentTime;
    // duck the soundscape for the whole effect
    if (this.ambBus) {
      const g = this.ambBus.gain;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(0, t + 0.25);
      g.setValueAtTime(0, t + dur - 0.5);
      g.linearRampToValueAtTime(1, t + dur + 1.2);
    }
    const bus = c.createGain();
    bus.gain.value = 0.9;
    // a short feedback echo gives it a cavernous, synthetic space
    const dl = c.createDelay(1); dl.delayTime.value = 0.23;
    const fb = c.createGain(); fb.gain.value = 0.32;
    const wet = c.createGain(); wet.gain.value = 0.35;
    const lpE = c.createBiquadFilter(); lpE.type = 'lowpass'; lpE.frequency.value = 3500;
    bus.connect(this.master);
    bus.connect(dl); dl.connect(lpE).connect(fb).connect(dl); lpE.connect(wet).connect(this.master);
    const stops = [];
    const end = t + dur + 3;

    // 1) power-up: sub hum sweeping up, with a slow beat between two detuned oscillators
    for (const det of [0, 3]) {
      const o = c.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(38 + det, t);
      o.frequency.exponentialRampToValueAtTime(96 + det, t + 1.2);
      o.frequency.exponentialRampToValueAtTime(72 + det, t + dur);
      const g = c.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.5);
      g.gain.setValueAtTime(0.16, t + dur - 0.8);
      g.gain.linearRampToValueAtTime(0, t + dur + 0.4);
      o.connect(g).connect(bus); o.start(t); o.stop(t + dur + 0.5); stops.push(o);
    }

    // 2) the grid being drawn: a burst of quantised data blips, thinning out
    const scale = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22];
    let bt = t + 0.05;
    while (bt < t + 1.25) {
      const k = (bt - t) / 1.25;
      const f = 880 * Math.pow(2, scale[(Math.random() * scale.length) | 0] / 12) * (Math.random() < 0.3 ? 2 : 1);
      const o = c.createOscillator(); o.type = Math.random() < 0.5 ? 'square' : 'sine';
      o.frequency.setValueAtTime(f, bt);
      const g = c.createGain();
      const v = (o.type === 'square' ? 0.018 : 0.04) * (1 - k * 0.6);
      g.gain.setValueAtTime(0, bt);
      g.gain.linearRampToValueAtTime(v, bt + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0005, bt + 0.05);
      o.connect(g).connect(bus); o.start(bt); o.stop(bt + 0.06);
      bt += 0.022 + Math.random() * 0.04 + k * 0.05;
    }
    // digital crackle under the blips
    {
      const src = this._noiseSrc();
      const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 5000;
      const g = c.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.05, t + 0.1);
      g.gain.linearRampToValueAtTime(0, t + 1.3);
      src.connect(hp).connect(g).connect(bus); src.start(t); src.stop(t + 1.4);
    }

    // 3) the scan front: band-passed noise and a resonant saw sweeping upward
    const s0 = t + 0.55, s1 = t + dur - 0.45;
    {
      const src = this._noiseSrc();
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 6;
      bp.frequency.setValueAtTime(260, s0);
      bp.frequency.exponentialRampToValueAtTime(7000, s1);
      const g = c.createGain();
      g.gain.setValueAtTime(0, s0);
      g.gain.linearRampToValueAtTime(0.22, s0 + 0.5);
      g.gain.setValueAtTime(0.22, s1 - 0.3);
      g.gain.linearRampToValueAtTime(0, s1 + 0.15);
      src.connect(bp).connect(g).connect(bus); src.start(s0); src.stop(s1 + 0.2);
    }
    {
      const o = c.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(110, s0);
      o.frequency.exponentialRampToValueAtTime(440, s1);
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 9;
      lp.frequency.setValueAtTime(300, s0);
      lp.frequency.exponentialRampToValueAtTime(4200, s1);
      // pulsing like a scanner pass
      const trem = c.createGain(); trem.gain.value = 0.5;
      const lfo = c.createOscillator(); lfo.frequency.setValueAtTime(7, s0); lfo.frequency.linearRampToValueAtTime(18, s1);
      const lfoG = c.createGain(); lfoG.gain.value = 0.5;
      lfo.connect(lfoG).connect(trem.gain);
      const g = c.createGain();
      g.gain.setValueAtTime(0, s0);
      g.gain.linearRampToValueAtTime(0.06, s0 + 0.6);
      g.gain.setValueAtTime(0.06, s1 - 0.2);
      g.gain.linearRampToValueAtTime(0, s1 + 0.1);
      o.connect(lp).connect(trem).connect(g).connect(bus);
      o.start(s0); lfo.start(s0); o.stop(s1 + 0.2); lfo.stop(s1 + 0.2);
    }

    // 4) resolve: a soft glassy chord, arpeggiated
    const r0 = t + dur - 0.5;
    [1318.5, 1975.5, 2637, 3322.4].forEach((f, i) => {
      const at = r0 + i * 0.07;
      for (const [mul, v] of [[1, 0.07], [2.01, 0.018]]) {
        const o = c.createOscillator(); o.type = 'sine';
        o.frequency.value = f * mul;
        const g = c.createGain();
        g.gain.setValueAtTime(0, at);
        g.gain.linearRampToValueAtTime(v, at + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0004, at + 1.8);
        o.connect(g).connect(bus); o.start(at); o.stop(at + 1.9);
      }
    });
    setTimeout(() => { try { bus.disconnect(); dl.disconnect(); lpE.disconnect(); fb.disconnect(); wet.disconnect(); } catch (e) { /* gone */ } }, (end - t) * 1000 + 500);
  }

  _noiseSrc() {
    const s = this.ctx.createBufferSource();
    s.buffer = this.noise;
    s.loop = true;
    return s;
  }

  splash(size = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const src = this._noiseSrc();
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1800 / Math.sqrt(size), t);
    bp.frequency.exponentialRampToValueAtTime(400, t + 0.4 * size);
    bp.Q.value = 0.8;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.5 * Math.min(1.5, size), t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5 * size + 0.1);
    src.connect(bp).connect(g).connect(this.master);
    src.start(t, Math.random()); src.stop(t + 0.7 * size + 0.2);
    this.plop(0.6);
  }

  /** footstep: 'wood' knock on planks, soft crunch on earth/snow/stone, small slosh in shallow water */
  step(kind = 'earth') {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const src = this._noiseSrc();
    const f = this.ctx.createBiquadFilter();
    const P = { wood: [520, 2.2, 0.16, 0.09], earth: [900, 0.7, 0.07, 0.07], snow: [2600, 0.6, 0.09, 0.12], stone: [1500, 1.2, 0.08, 0.05], water: [700, 0.9, 0.1, 0.18] }[kind] || [900, 0.7, 0.07, 0.07];
    f.type = 'bandpass';
    f.frequency.value = P[0] * (0.85 + Math.random() * 0.3);
    f.Q.value = P[1];
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(P[2], t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + P[3]);
    src.connect(f).connect(g).connect(this.master);
    src.start(t, Math.random()); src.stop(t + P[3] + 0.05);
    if (kind === 'wood') this.tone(110 + Math.random() * 30, 0, 0.07, 'sine', 0.12);
  }
  plop(vol = 1) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(520, t);
    o.frequency.exponentialRampToValueAtTime(140, t + 0.12);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.25 * vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + 0.16);
  }

  whoosh() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const src = this._noiseSrc();
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(400, t);
    bp.frequency.exponentialRampToValueAtTime(2500, t + 0.25);
    bp.Q.value = 2;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.35, t + 0.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    src.connect(bp).connect(g).connect(this.master);
    src.start(t); src.stop(t + 0.4);
    // line zipping off the reel
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(60, t);
    o.frequency.linearRampToValueAtTime(30, t + 0.8);
    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.04, t);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    o.connect(g2).connect(this.master);
    o.start(t); o.stop(t + 0.9);
  }

  click(vol = 0.12, freq = 2400) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'square';
    o.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.02);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + 0.03);
  }

  drag(level) {
    // line drag "zzz" when the fish pulls line out
    this.click(0.05 + level * 0.08, 900 + Math.random() * 300);
  }

  snap() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(1400, t);
    o.frequency.exponentialRampToValueAtTime(90, t + 0.35);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.35, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + 0.42);
  }

  tone(freq, start, dur, type = 'triangle', vol = 0.18) {
    const t = this.ctx.currentTime + start;
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + dur + 0.05);
  }

  fanfare(rarity = 1) {
    if (!this.ctx) return;
    const base = [523.25, 659.25, 783.99, 1046.5];
    base.forEach((f, i) => this.tone(f, i * 0.09, 0.35));
    if (rarity >= 3) [1174.66, 1318.5, 1567.98].forEach((f, i) => this.tone(f, 0.4 + i * 0.08, 0.5, 'sine', 0.14));
    if (rarity >= 5) [783.99, 987.77, 1174.66, 1567.98].forEach((f) => this.tone(f, 0.75, 1.2, 'sine', 0.08));
  }

  /** legendary catch: a deep boom as the fish breaks the surface, then a swelling golden chord */
  legend() {
    if (!this.ctx) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(95, t);
    o.frequency.exponentialRampToValueAtTime(32, t + 1.4);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.9, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + 1.9);
    this.splash(2.2);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(300, t + 0.2);
    lp.frequency.exponentialRampToValueAtTime(3200, t + 3);
    lp.Q.value = 2;
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.0001, t + 0.2);
    sg.gain.exponentialRampToValueAtTime(0.16, t + 2.6);
    sg.gain.setValueAtTime(0.16, t + 3.6);
    sg.gain.exponentialRampToValueAtTime(0.0001, t + 6.5);
    lp.connect(sg).connect(this.master);
    for (const f of [220, 277.18, 329.63, 440, 554.37]) {
      for (const det of [-7, 7]) {
        const v = ctx.createOscillator();
        v.type = 'sawtooth';
        v.frequency.value = f;
        v.detune.value = det;
        v.connect(lp);
        v.start(t + 0.2); v.stop(t + 6.6);
      }
    }
  }

  /** bells when the title of a legendary catch appears */
  legendTitle() {
    if (!this.ctx) return;
    [880, 1108.73, 1318.51, 1760, 2217.46].forEach((f, i) => this.tone(f, i * 0.11, 1.6, 'sine', 0.12));
    [440, 554.37, 659.25].forEach((f) => this.tone(f, 0, 2.4, 'triangle', 0.07));
  }

  fail() {
    if (!this.ctx) return;
    [392, 329.63, 261.63].forEach((f, i) => this.tone(f, i * 0.14, 0.3, 'triangle', 0.14));
  }

  coin() {
    if (!this.ctx) return;
    this.tone(987.77, 0, 0.08, 'square', 0.06);
    this.tone(1318.5, 0.07, 0.25, 'square', 0.06);
  }
}
