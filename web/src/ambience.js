// Location soundscapes, all synthesized with Web Audio (no sound files). Each place has continuous
// layers (wind, water, surf, drone) and creatures/events scheduled at random (birds, frogs, gulls,
// ice cracks...), different by day and night. Changing place cross-fades the old scene out.
//   lake     : soft wind and lapping; songbirds by day, crickets and frogs at night, an owl
//   valley   : rushing stream and drips with a canyon echo; cuckoo and woodpecker, owl at night
//   sea      : swells that build and break, gulls, a far ship horn, a buoy bell at night
//   glacier  : howling gusts, ice creaks and the eerie "pew" of a frozen lake cracking
//   hidden   : a strange drone chord, swirling air and sparkling chimes

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

export class Ambience {
  constructor(ctx, dest, noise) {
    this.ctx = ctx; this.dest = dest; this.noise = noise;
    this.scene = null; this.id = null; this.hour = 12;
    this.timer = setInterval(() => this._tick(), 200);
  }

  setHour(h) { this.hour = h; if (this.scene) this._applyHour(); }
  get night() { return this.hour < 5.3 || this.hour >= 19.6; }
  get dawn() { return (this.hour >= 5 && this.hour < 8) || (this.hour >= 17 && this.hour < 19.6); }

  setScene(id) {
    if (id === this.id) return;
    this.id = id;
    const t = this.ctx.currentTime;
    if (this.scene) {
      const old = this.scene;
      old.bus.gain.cancelScheduledValues(t);
      old.bus.gain.setValueAtTime(old.bus.gain.value, t);
      old.bus.gain.linearRampToValueAtTime(0, t + 2);
      setTimeout(() => { old.stop.forEach((s) => { try { s.stop(); } catch (e) { /* stopped */ } }); old.bus.disconnect(); }, 2600);
    }
    const bus = this.ctx.createGain();
    bus.gain.setValueAtTime(0, t);
    bus.gain.linearRampToValueAtTime(1, t + 2.5);
    bus.connect(this.dest);
    this.scene = { bus, stop: [], layers: {}, events: [], echo: null };
    const build = SCENES[id] || SCENES.lake;
    build(this, this.scene);
    this._applyHour();
  }

  // ------------------------------------------------------------ building blocks
  noiseLayer(sc, { type = 'lowpass', freq = 500, Q = 0.7, gain = 0.05, lfo = 0, lfoDepth = 0, sweep = 0, sweepRate = 0.1 }) {
    const c = this.ctx;
    const src = c.createBufferSource(); src.buffer = this.noise; src.loop = true;
    src.playbackRate.value = rand(0.9, 1.1);
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = Q;
    const g = c.createGain(); g.gain.value = gain;
    src.connect(f).connect(g).connect(sc.bus);
    src.start(c.currentTime, Math.random() * 1.5);
    sc.stop.push(src);
    if (lfo) {
      const o = c.createOscillator(); o.frequency.value = lfo;
      const og = c.createGain(); og.gain.value = lfoDepth;
      o.connect(og).connect(g.gain); o.start(); sc.stop.push(o);
    }
    if (sweep) {
      const o = c.createOscillator(); o.frequency.value = sweepRate;
      const og = c.createGain(); og.gain.value = sweep;
      o.connect(og).connect(f.frequency); o.start(); sc.stop.push(o);
    }
    return { g, f };
  }

  echo(sc, time = 0.3, fb = 0.35, wet = 0.4) {
    const c = this.ctx;
    const d = c.createDelay(1.5); d.delayTime.value = time;
    const f = c.createGain(); f.gain.value = fb;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200;
    const w = c.createGain(); w.gain.value = wet;
    d.connect(lp).connect(f).connect(d);
    lp.connect(w).connect(sc.bus);
    sc.echo = d;
  }

  /** route a one-shot voice: dry to the bus, and into the echo if the scene has one */
  out(sc, node, pan = rand(-0.8, 0.8)) {
    const p = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    if (p) { p.pan.value = pan; node.connect(p); p.connect(sc.bus); if (sc.echo) p.connect(sc.echo); }
    else { node.connect(sc.bus); if (sc.echo) node.connect(sc.echo); }
  }

  env(g, t, a, peak, d) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  tone(sc, { type = 'sine', f0, f1 = f0, t = 0, a = 0.01, d = 0.2, vol = 0.05, pan, vib = 0, vibRate = 6, filter }) {
    const c = this.ctx, at = c.currentTime + t;
    const o = c.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f0, at);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, at + a + d);
    if (vib) {
      const v = c.createOscillator(); v.frequency.value = vibRate;
      const vg = c.createGain(); vg.gain.value = vib;
      v.connect(vg).connect(o.frequency); v.start(at); v.stop(at + a + d + 0.05);
    }
    const g = c.createGain();
    this.env(g, at, a, vol, d);
    let n = o;
    if (filter) { const f = c.createBiquadFilter(); f.type = filter[0]; f.frequency.value = filter[1]; f.Q.value = filter[2] || 1; o.connect(f); n = f; }
    n.connect(g);
    this.out(sc, g, pan);
    o.start(at); o.stop(at + a + d + 0.05);
  }

  burst(sc, { type = 'bandpass', freq = 800, f1, Q = 1, t = 0, a = 0.05, d = 0.5, vol = 0.05, pan }) {
    const c = this.ctx, at = c.currentTime + t;
    const s = c.createBufferSource(); s.buffer = this.noise;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, at); f.Q.value = Q;
    if (f1) f.frequency.exponentialRampToValueAtTime(f1, at + a + d);
    const g = c.createGain();
    this.env(g, at, a, vol, d);
    s.connect(f).connect(g);
    this.out(sc, g, pan);
    s.start(at, Math.random()); s.stop(at + a + d + 0.05);
  }

  // ------------------------------------------------------------ creatures and events
  songbird(sc, vol = 0.03) {
    const base = rand(2400, 4200), n = 3 + Math.floor(Math.random() * 6), pan = rand(-0.9, 0.9);
    let t = 0;
    for (let i = 0; i < n; i++) {
      const up = Math.random() < 0.5;
      const f0 = base * rand(0.8, 1.25);
      this.tone(sc, { f0, f1: f0 * (up ? rand(1.2, 1.6) : rand(0.6, 0.85)), t, a: 0.01, d: rand(0.05, 0.14), vol: vol * rand(0.6, 1), pan });
      t += rand(0.07, 0.2);
    }
  }
  crickets(sc) {
    const f = rand(4200, 4900), pan = rand(-0.9, 0.9);
    for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) {
      this.tone(sc, { f0: f, t: k * 0.28 + i * 0.035, a: 0.004, d: 0.02, vol: 0.022, pan });
    }
  }
  frog(sc) {
    const t0 = 0, pan = rand(-0.8, 0.8), n = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      this.tone(sc, { type: 'sawtooth', f0: rand(110, 160), f1: rand(90, 120), t: t0 + i * 0.32, a: 0.02, d: 0.18, vol: 0.05, pan, vib: 30, vibRate: 28, filter: ['lowpass', 700, 2] });
    }
  }
  owl(sc) {
    const f = rand(360, 420), pan = rand(-0.7, 0.7);
    this.tone(sc, { f0: f, f1: f * 0.93, t: 0, a: 0.08, d: 0.35, vol: 0.04, pan, vib: 4, vibRate: 7 });
    this.tone(sc, { f0: f * 0.97, f1: f * 0.9, t: 0.7, a: 0.1, d: 0.55, vol: 0.035, pan, vib: 4, vibRate: 7 });
  }
  cuckoo(sc) {
    const pan = rand(-0.8, 0.8), k = rand(0.95, 1.05);
    for (let r = 0; r < 2 + Math.floor(Math.random() * 2); r++) {
      this.tone(sc, { f0: 680 * k, t: r * 1.1, a: 0.04, d: 0.22, vol: 0.04, pan });
      this.tone(sc, { f0: 560 * k, t: r * 1.1 + 0.32, a: 0.04, d: 0.3, vol: 0.04, pan });
    }
  }
  woodpecker(sc) {
    const pan = rand(-0.9, 0.9), n = 10 + Math.floor(Math.random() * 8);
    for (let i = 0; i < n; i++) this.burst(sc, { type: 'bandpass', freq: 1400, Q: 4, t: i * 0.055, a: 0.002, d: 0.03, vol: 0.06, pan });
  }
  /** a skein of wild geese passing over: nasal honks from several birds, panning across */
  geese(sc) {
    const n = 4 + Math.floor(Math.random() * 6), p0 = rand(-0.9, 0), dir = Math.random() < 0.5 ? 1 : -1;
    for (let i = 0; i < n; i++) {
      const t = i * rand(0.25, 0.6), f = rand(330, 430), pan = Math.max(-1, Math.min(1, (p0 + i * 0.12) * dir));
      this.tone(sc, { type: 'sawtooth', f0: f, f1: f * 0.88, t, a: 0.015, d: rand(0.1, 0.18), vol: 0.018, pan, filter: ['bandpass', 900, 3] });
    }
  }
  /** a gust through dry leaves */
  rustle(sc) {
    const pan = rand(-0.8, 0.8);
    this.burst(sc, { type: 'bandpass', freq: rand(2600, 4200), Q: 0.8, a: rand(0.3, 0.6), d: rand(0.8, 1.6), vol: 0.03, pan });
    this.burst(sc, { type: 'highpass', freq: 5200, t: 0.15, a: 0.2, d: 0.6, vol: 0.012, pan });
  }
  crow(sc) {
    const pan = rand(-0.8, 0.8), n = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) this.tone(sc, { type: 'sawtooth', f0: rand(520, 600), f1: rand(380, 440), t: i * 0.42, a: 0.01, d: 0.22, vol: 0.022, pan, filter: ['bandpass', 1300, 2] });
  }
  drip(sc) {
    const f = rand(700, 1500);
    this.tone(sc, { f0: f, f1: f * 1.9, a: 0.003, d: 0.08, vol: 0.025 });
  }
  gull(sc) {
    const pan = rand(-0.9, 0.9), n = 2 + Math.floor(Math.random() * 4), base = rand(1100, 1500);
    for (let i = 0; i < n; i++) {
      this.tone(sc, { type: 'sawtooth', f0: base, f1: base * rand(1.4, 1.7), t: i * rand(0.28, 0.4), a: 0.05, d: 0.18, vol: 0.022, pan, filter: ['bandpass', 1800, 2.5] });
    }
  }
  horn(sc) {
    for (const f of [98, 98.6]) this.tone(sc, { type: 'sawtooth', f0: f, t: 0, a: 0.6, d: 3.2, vol: 0.02, pan: rand(-0.4, 0.4), filter: ['lowpass', 380, 1] });
  }
  wave(sc) {
    // a swell rolls in and breaks: low rumble, then a hiss
    const pan = rand(-0.5, 0.5);
    this.burst(sc, { type: 'lowpass', freq: 300, f1: 900, a: 1.4, d: 1.6, vol: 0.12, pan });
    this.burst(sc, { type: 'highpass', freq: 1500, f1: 3500, t: 1.2, a: 0.15, d: 2.2, vol: 0.05, pan });
  }
  bell(sc) {
    for (const [f, v] of [[880, 0.02], [1320, 0.012], [2210, 0.006]]) this.tone(sc, { f0: f, a: 0.005, d: 2.4, vol: v, pan: -0.3 });
  }
  iceCreak(sc) {
    const pan = rand(-0.8, 0.8);
    this.tone(sc, { type: 'sawtooth', f0: rand(60, 110), f1: rand(140, 220), a: 0.05, d: rand(0.4, 0.9), vol: 0.03, pan, filter: ['bandpass', 400, 3] });
    for (let i = 0; i < 6; i++) this.burst(sc, { type: 'highpass', freq: 3000, t: rand(0, 0.5), a: 0.002, d: 0.02, vol: 0.02, pan });
  }
  icePew(sc) {
    // sound travels through lake ice: high frequencies arrive first, a falling "pew" with echoes
    const pan = rand(-0.7, 0.7);
    for (let e = 0; e < 3; e++) this.tone(sc, { f0: rand(2600, 3400), f1: rand(250, 400), t: e * 0.22, a: 0.003, d: 0.45, vol: 0.03 / (e + 1), pan });
  }
  chime(sc) {
    const scale = [523.3, 587.3, 659.3, 784, 880, 1046.5, 1174.7, 1318.5];
    const n = 2 + Math.floor(Math.random() * 4), pan = rand(-0.9, 0.9);
    for (let i = 0; i < n; i++) this.tone(sc, { f0: pick(scale) * 2, t: i * rand(0.08, 0.18), a: 0.003, d: 1.6, vol: 0.02, pan });
  }
  swirl(sc) {
    this.burst(sc, { type: 'bandpass', freq: 300, f1: 2400, Q: 3, a: 1.2, d: 1.4, vol: 0.05, pan: rand(-0.8, 0.8) });
  }

  // ------------------------------------------------------------ scheduling
  _applyHour() {
    const L = this.scene.layers, n = this.night;
    const t = this.ctx.currentTime;
    if (L.nightBed) L.nightBed.g.gain.linearRampToValueAtTime(n ? 0.03 : 0, t + 3);
  }
  _tick() {
    if (!this.scene || this.ctx.state !== 'running') return;
    for (const ev of this.scene.events) {
      const rate = typeof ev.rate === 'function' ? ev.rate(this) : ev.rate; // events per second
      if (Math.random() < rate * 0.2) ev.fire(this.scene);
    }
  }
}

const SCENES = {
  lake(A, sc) {
    A.noiseLayer(sc, { type: 'lowpass', freq: 420, gain: 0.04, lfo: 0.18, lfoDepth: 0.025 });
    A.noiseLayer(sc, { type: 'bandpass', freq: 700, Q: 1.2, gain: 0.012, lfo: 0.5, lfoDepth: 0.01 }); // lapping
    sc.layers.nightBed = A.noiseLayer(sc, { type: 'bandpass', freq: 4600, Q: 12, gain: 0 }); // insect hum
    sc.events.push(
      { rate: (a) => (a.night ? 0 : a.dawn ? 0.5 : 0.22), fire: (s) => A.songbird(s) },
      { rate: (a) => (a.night ? 1.6 : 0), fire: (s) => A.crickets(s) },
      { rate: (a) => (a.night ? 0.18 : a.dawn ? 0.05 : 0), fire: (s) => A.frog(s) },
      { rate: (a) => (a.night ? 0.025 : 0), fire: (s) => A.owl(s) },
    );
  },
  valley(A, sc) {
    A.echo(sc, 0.34, 0.38, 0.45);
    A.noiseLayer(sc, { type: 'bandpass', freq: 1300, Q: 0.6, gain: 0.05, lfo: 0.3, lfoDepth: 0.008 }); // stream
    A.noiseLayer(sc, { type: 'lowpass', freq: 260, gain: 0.05 }); // falls rumble
    A.noiseLayer(sc, { type: 'lowpass', freq: 600, gain: 0.015, lfo: 0.07, lfoDepth: 0.012 }); // mist wind
    sc.events.push(
      { rate: 1.2, fire: (s) => A.drip(s) },
      { rate: (a) => (a.night ? 0 : 0.035), fire: (s) => A.cuckoo(s) },
      { rate: (a) => (a.night ? 0 : 0.03), fire: (s) => A.woodpecker(s) },
      { rate: (a) => (a.night ? 0 : 0.08), fire: (s) => A.songbird(s, 0.018) },
      { rate: (a) => (a.night ? 0.04 : 0), fire: (s) => A.owl(s) },
    );
  },
  autumn(A, sc) {
    A.noiseLayer(sc, { type: 'lowpass', freq: 420, gain: 0.035, lfo: 0.16, lfoDepth: 0.02 });
    A.noiseLayer(sc, { type: 'bandpass', freq: 700, Q: 1.2, gain: 0.01, lfo: 0.45, lfoDepth: 0.008 }); // lapping
    A.noiseLayer(sc, { type: 'bandpass', freq: 3200, Q: 0.7, gain: 0.006, lfo: 0.11, lfoDepth: 0.005 }); // leaves stirring
    sc.events.push(
      { rate: 0.12, fire: (s) => A.rustle(s) },
      { rate: (a) => (a.night ? 2.2 : 0.5), fire: (s) => A.crickets(s) },          // autumn crickets, all day
      { rate: (a) => (a.night ? 0 : 0.02), fire: (s) => A.geese(s) },
      { rate: (a) => (a.night ? 0 : 0.03), fire: (s) => A.crow(s) },
      { rate: (a) => (a.night ? 0 : a.dawn ? 0.3 : 0.1), fire: (s) => A.songbird(s, 0.02) },
      { rate: (a) => (a.night ? 0 : 0.02), fire: (s) => A.woodpecker(s) },
      { rate: (a) => (a.night ? 0.03 : 0), fire: (s) => A.owl(s) },
    );
  },
  sea(A, sc) {
    A.noiseLayer(sc, { type: 'lowpass', freq: 500, gain: 0.05, lfo: 0.13, lfoDepth: 0.035 }); // swell
    A.noiseLayer(sc, { type: 'highpass', freq: 2500, gain: 0.008, lfo: 0.13, lfoDepth: 0.006 }); // foam hiss
    A.noiseLayer(sc, { type: 'lowpass', freq: 900, gain: 0.015, lfo: 0.05, lfoDepth: 0.01 }); // sea breeze
    sc.events.push(
      { rate: 0.14, fire: (s) => A.wave(s) },
      { rate: (a) => (a.night ? 0.01 : 0.12), fire: (s) => A.gull(s) },
      { rate: 0.008, fire: (s) => A.horn(s) },
      { rate: (a) => (a.night ? 0.08 : 0.02), fire: (s) => A.bell(s) },
    );
  },
  glacier(A, sc) {
    A.noiseLayer(sc, { type: 'bandpass', freq: 500, Q: 5, gain: 0.13, lfo: 0.09, lfoDepth: 0.09, sweep: 260, sweepRate: 0.06 }); // howl
    A.noiseLayer(sc, { type: 'bandpass', freq: 900, Q: 8, gain: 0.05, sweep: 380, sweepRate: 0.11 });
    A.noiseLayer(sc, { type: 'highpass', freq: 3000, gain: 0.004, lfo: 0.2, lfoDepth: 0.003 }); // blowing snow
    sc.events.push(
      { rate: 0.07, fire: (s) => A.iceCreak(s) },
      { rate: 0.04, fire: (s) => A.icePew(s) },
      { rate: (a) => (a.night ? 0.015 : 0), fire: (s) => A.owl(s) },
    );
  },
  hidden(A, sc) {
    A.echo(sc, 0.45, 0.5, 0.5);
    const c = A.ctx;
    for (const [f, v] of [[110, 0.02], [164.8, 0.014], [220.6, 0.012], [277.2, 0.008], [329.6, 0.006]]) {
      const o = c.createOscillator(); o.type = 'sine'; o.frequency.value = f * rand(0.998, 1.002);
      const g = c.createGain(); g.gain.value = v * 0.35;
      const l = c.createOscillator(); l.frequency.value = rand(0.08, 0.25);
      const lg = c.createGain(); lg.gain.value = v * 0.25;
      l.connect(lg).connect(g.gain);
      o.connect(g).connect(sc.bus);
      o.start(); l.start(); sc.stop.push(o, l);
    }
    A.noiseLayer(sc, { type: 'bandpass', freq: 700, Q: 4, gain: 0.02, sweep: 500, sweepRate: 0.17 }); // swirling air
    sc.events.push(
      { rate: 0.35, fire: (s) => A.chime(s) },
      { rate: 0.08, fire: (s) => A.swirl(s) },
    );
  },
};
