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

  /** a long, soft reverb tail (generated once) */
  _reverb() {
    const c = this.ctx;
    if (this._ir && this._ir.ctx === c) return this._ir.buf;
    const len = Math.floor(c.sampleRate * 3.2), buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) { const k = i / len; d[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 2.6) * (k < 0.01 ? k / 0.01 : 1); }
    }
    this._ir = { ctx: c, buf };
    return buf;
  }

  /**
   * Arrival sound for the travel effect (about `dur` seconds), meant to feel mysterious rather than
   * mechanical: the place's soundscape fades out, a slow shimmering chord swells up out of a breath
   * of air, crystal sparkles twinkle and echo around while the grid draws, a soft rush rises with the
   * texture sweep, and a deep bell with a glassy chime lands as the new place's sounds return.
   */
  simArrive(dur = 3.4) {
    if (!this.ctx || !this.enabled) return;
    const c = this.ctx, t = c.currentTime;
    if (this.ambBus) {
      const g = this.ambBus.gain;
      g.cancelScheduledValues(t);
      g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(0, t + 0.4);
      g.setValueAtTime(0, t + dur - 0.4);
      g.linearRampToValueAtTime(1, t + dur + 2.2);
    }
    const nodes = [];
    const keep = (n) => { nodes.push(n); return n; };
    const dry = keep(c.createGain()); dry.gain.value = 0.75; dry.connect(this.master);
    const verb = keep(c.createConvolver()); verb.buffer = this._reverb();
    const wet = keep(c.createGain()); wet.gain.value = 0.9; verb.connect(wet).connect(this.master);
    const bus = keep(c.createGain()); bus.gain.value = 1.7; bus.connect(dry); bus.connect(verb);
    // twinkle echoes (sparkles only)
    const dl = keep(c.createDelay(1)); dl.delayTime.value = 0.31;
    const fb = keep(c.createGain()); fb.gain.value = 0.48;
    const sparkBus = keep(c.createGain()); sparkBus.gain.value = 1;
    sparkBus.connect(bus); sparkBus.connect(dl); dl.connect(fb).connect(dl); fb.connect(verb);
    const pan = (v) => { if (!c.createStereoPanner) return null; const p = c.createStereoPanner(); p.pan.value = v; return p; };
    const R = t + dur; // the moment everything resolves

    // 1) the chord: D major 9 #11, slow swell, gentle vibrato, filter opening as the place appears
    const lp = keep(c.createBiquadFilter()); lp.type = 'lowpass'; lp.Q.value = 0.7;
    lp.frequency.setValueAtTime(400, t);
    lp.frequency.exponentialRampToValueAtTime(3200, R - 0.3);
    lp.frequency.exponentialRampToValueAtTime(1400, R + 2.5);
    const padG = keep(c.createGain());
    padG.gain.setValueAtTime(0, t);
    padG.gain.linearRampToValueAtTime(0.11, t + 1.4);
    padG.gain.setValueAtTime(0.11, R - 0.2);
    padG.gain.linearRampToValueAtTime(0, R + 2.6);
    lp.connect(padG).connect(bus);
    const vib = c.createOscillator(); vib.frequency.value = 4.6;
    const vibG = keep(c.createGain()); vibG.gain.value = 2.2;
    vib.connect(vibG); vib.start(t); vib.stop(R + 2.8);
    [146.83, 220, 329.63, 415.3, 554.37].forEach((f, i) => {
      for (const det of [-4, 5]) {
        const o = c.createOscillator(); o.type = i < 2 ? 'sine' : 'triangle';
        o.frequency.value = f; o.detune.value = det;
        vibG.connect(o.detune);
        const g = c.createGain(); g.gain.value = i < 2 ? 0.5 : 0.28;
        const p = pan((i % 2 ? 1 : -1) * 0.35 * (det > 0 ? 1 : -1));
        if (p) o.connect(g).connect(p).connect(lp); else o.connect(g).connect(lp);
        o.start(t + i * 0.12); o.stop(R + 2.8);
      }
    });

    // 2) breath of air: noise through a slowly rising band, swelling with the sweep
    {
      const src = this._noiseSrc();
      const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.4;
      bp.frequency.setValueAtTime(350, t);
      bp.frequency.exponentialRampToValueAtTime(2600, R - 0.2);
      const g = c.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.05, t + 1);
      g.gain.linearRampToValueAtTime(0.11, R - 0.35);
      g.gain.linearRampToValueAtTime(0, R + 0.25);
      src.connect(bp).connect(g).connect(bus); src.start(t); src.stop(R + 0.3);
    }

    // 3) crystal sparkles twinkling around, thickest while the grid is drawn, drifting upward in pitch
    const notes = [74, 76, 78, 81, 83, 86, 88, 90, 93, 95]; // D major pentatonic-ish, high register (MIDI)
    let st = t + 0.15;
    while (st < R - 0.15) {
      const k = (st - t) / dur;
      const m = notes[Math.min(notes.length - 1, Math.floor(Math.random() * 6 + k * 4))];
      const f = 440 * Math.pow(2, (m - 69) / 12);
      const v = 0.035 * (0.6 + Math.random() * 0.6);
      const p = pan(Math.random() * 1.6 - 0.8);
      for (const [mul, vv, decay] of [[1, v, 0.9], [2.76, v * 0.35, 0.4], [5.4, v * 0.12, 0.2]]) {
        const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = f * mul;
        const g = c.createGain();
        g.gain.setValueAtTime(0, st);
        g.gain.linearRampToValueAtTime(vv, st + 0.006);
        g.gain.exponentialRampToValueAtTime(0.0003, st + decay);
        if (p) o.connect(g).connect(p); else o.connect(g).connect(sparkBus);
        o.start(st); o.stop(st + decay + 0.05);
      }
      if (p) p.connect(sparkBus);
      st += (k < 0.35 ? 0.07 : 0.16) + Math.random() * 0.12;
    }

    // 4) a soft rising rush into the resolve
    {
      const src = this._noiseSrc();
      const hp = c.createBiquadFilter(); hp.type = 'highpass';
      hp.frequency.setValueAtTime(1500, R - 1.1);
      hp.frequency.exponentialRampToValueAtTime(5500, R);
      const g = c.createGain();
      g.gain.setValueAtTime(0, R - 1.1);
      g.gain.exponentialRampToValueAtTime(0.06, R - 0.02);
      g.gain.linearRampToValueAtTime(0, R + 0.08);
      src.connect(hp).connect(g).connect(bus); src.start(R - 1.1); src.stop(R + 0.1);
    }

    // 5) resolve: a deep bell under a glassy chime
    {
      const o = c.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(73.4, R); o.frequency.exponentialRampToValueAtTime(71.5, R + 3);
      const o2 = c.createOscillator(); o2.type = 'sine'; o2.frequency.value = 73.4 * 2.41;
      const g = c.createGain(), g2 = c.createGain();
      g.gain.setValueAtTime(0, R); g.gain.linearRampToValueAtTime(0.2, R + 0.02); g.gain.exponentialRampToValueAtTime(0.0005, R + 3.2);
      g2.gain.setValueAtTime(0, R); g2.gain.linearRampToValueAtTime(0.05, R + 0.01); g2.gain.exponentialRampToValueAtTime(0.0003, R + 1.6);
      o.connect(g).connect(bus); o2.connect(g2).connect(bus);
      o.start(R); o2.start(R); o.stop(R + 3.3); o2.stop(R + 1.7);
    }
    [1174.66, 1760, 2349.32, 2959.96].forEach((f, i) => {
      const at = R + i * 0.09;
      for (const [mul, v, decay] of [[1, 0.05, 2.6], [2.76, 0.012, 0.9]]) {
        const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = f * mul;
        const g = c.createGain();
        g.gain.setValueAtTime(0, at);
        g.gain.linearRampToValueAtTime(v, at + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0003, at + decay);
        o.connect(g).connect(sparkBus); o.start(at); o.stop(at + decay + 0.05);
      }
    });
    setTimeout(() => { for (const n of nodes) { try { n.disconnect(); } catch (e) { /* gone */ } } }, (dur + 7) * 1000);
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
