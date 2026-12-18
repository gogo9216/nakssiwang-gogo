// Small synthesized sound engine (no audio files needed).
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
    this._ambient();
  }

  suspend() { if (this.ctx) this.ctx.suspend(); }
  resume() { if (this.ctx && this.enabled) this.ctx.resume(); }
  setEnabled(on) {
    this.enabled = on;
    if (!this.ctx) return;
    if (on) this.ctx.resume(); else this.ctx.suspend();
  }

  _noiseSrc() {
    const s = this.ctx.createBufferSource();
    s.buffer = this.noise;
    s.loop = true;
    return s;
  }

  _ambient() {
    // gentle wind + water lapping
    const src = this._noiseSrc();
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 420;
    const g = this.ctx.createGain();
    g.gain.value = 0.05;
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.18;
    const lfoG = this.ctx.createGain();
    lfoG.gain.value = 0.03;
    lfo.connect(lfoG).connect(g.gain);
    src.connect(lp).connect(g).connect(this.master);
    src.start(); lfo.start();
    this.ambientGain = g;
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
