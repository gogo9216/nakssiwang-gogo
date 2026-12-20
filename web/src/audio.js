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
    // background mute (the aquarium is quiet): soundscape, weather and the yacht's engine go through it
    this.bgMute = this.ctx.createGain();
    this.bgMute.gain.value = this.bgMuted ? 0 : 1;
    this.bgMute.connect(this.master);
    this.ambBus.connect(this.bgMute);
    this.amb = new Ambience(this.ctx, this.ambBus, this.noise);
    this.amb.setHour(this.sceneHour ?? 12);
    this.amb.setScene(this.sceneId || 'lake');
    if (this.wxWant) this.setWeather(this.wxWant);
  }

  /** switch the background soundscape to a place (cross-fades); safe before init */
  setScene(id) { this.sceneId = id; if (this.amb) this.amb.setScene(id); }
  setHour(h) { this.sceneHour = h; if (this.amb) this.amb.setHour(h); }
  /** fade the background (soundscape, weather, engine) out or back in; safe before init */
  setBgMuted(on) {
    this.bgMuted = on;
    if (!this.bgMute) return;
    const g = this.bgMute.gain, t = this.ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(on ? 0 : 1, t + (on ? 0.35 : 0.8));
  }

  suspend() { if (this.ctx) this.ctx.suspend(); }
  resume() { if (this.ctx && this.enabled) this.ctx.resume(); }
  setEnabled(on) {
    this.enabled = on;
    if (!this.ctx) return;
    if (on) this.ctx.resume(); else this.ctx.suspend();
  }

  /** a long, soft reverb tail (generated once) */
  /** build the reverb tail ahead of time */
  warm() { if (this.ctx) this._reverb(); }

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
  simArrive(dur = 3.4, style = this.simStyle || 'teleport') {
    if (!this.ctx || !this.enabled) return;
    if (style !== 'mystic' && SF[style]) { this._simSF(dur, style); return; }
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

  /** shared set-up of the sci-fi arrival styles: ambience duck, dry + reverb bus, then the style's voices */
  _simSF(dur, style) {
    const c = this.ctx, t = c.currentTime, R = t + dur;
    if (this.ambBus) {
      const g = this.ambBus.gain;
      g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
      g.linearRampToValueAtTime(0, t + 0.3);
      g.setValueAtTime(0, R - 0.3);
      g.linearRampToValueAtTime(1, R + 1.8);
    }
    const nodes = [];
    const keep = (n) => { nodes.push(n); return n; };
    const verb = keep(c.createConvolver()); verb.buffer = this._reverb();
    const wet = keep(c.createGain()); wet.gain.value = SF[style].wet ?? 0.5; verb.connect(wet).connect(this.master);
    const bus = keep(c.createGain()); bus.gain.value = SF[style].gain ?? 1; bus.connect(this.master); bus.connect(verb);
    // small helpers: an oscillator with a gain envelope [[time, value], ...] (exponential after the first point)
    const env = (g, pts) => { g.gain.setValueAtTime(pts[0][1], pts[0][0]); for (let i = 1; i < pts.length; i++) { const [tt, v] = pts[i]; if (v <= 0.0001 || pts[i - 1][1] <= 0.0001) g.gain.linearRampToValueAtTime(v, tt); else g.gain.exponentialRampToValueAtTime(v, tt); } };
    const osc = (type, f, t0, t1, pts, out = bus) => {
      const o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t0);
      const g = c.createGain(); env(g, pts); o.connect(g).connect(out); o.start(t0); o.stop(t1); return o;
    };
    const noise = (t0, t1, pts, filt, out = bus) => {
      const src = this._noiseSrc(); const g = c.createGain(); env(g, pts);
      let n = src; for (const f of filt) { n.connect(f); n = f; } n.connect(g).connect(out); src.start(t0); src.stop(t1); return src;
    };
    const filter = (type, f, q = 1) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
    const pan = (v, out = bus) => { const p = c.createStereoPanner ? c.createStereoPanner() : c.createGain(); if (p.pan) p.pan.value = v; p.connect(out); return p; };
    SF[style].play({ c, t, R, dur, bus, verb, keep, env, osc, noise, filter, pan, self: this });
    setTimeout(() => { for (const n of nodes) { try { n.disconnect(); } catch (e) { /* gone */ } } }, (dur + 6) * 1000);
  }

  /**
   * the aquarium's own quiet water sound (v9.3): a low hum of water in the glass, the filter's
   * outflow trickling at the surface, streams of tiny bubbles from the air stone and now and then a
   * deeper glug. It plays on its own bus, not through the background mute.
   */
  setAqua(on) {
    this.aquaWant = on;
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime;
    if (on) {
      if (this.aqua) { const g = this.aqua.bus.gain; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(1, t + 1.2); clearTimeout(this.aqua.kill); return; }
      const bus = c.createGain();
      bus.gain.setValueAtTime(0, t);
      bus.gain.linearRampToValueAtTime(1, t + 1.6);
      bus.connect(this.master);
      const A = { bus, src: [], timer: null, kill: null, glugAt: t + 4 + Math.random() * 5, streamLeft: 0 };
      const lfo = (rate, depth, param) => {
        const o = c.createOscillator(); o.frequency.value = rate;
        const g = c.createGain(); g.gain.value = depth;
        o.connect(g).connect(param); o.start(); A.src.push(o);
      };
      const layer = (type, freq, Q, gain) => {
        const n = this._noiseSrc();
        const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = Q;
        const g = c.createGain(); g.gain.value = gain;
        n.connect(f).connect(g).connect(bus);
        n.start(t, Math.random() * 1.5); A.src.push(n);
        return { f, g };
      };
      // the water body: a soft low rumble that slowly breathes
      const hum = layer('lowpass', 300, 0.6, 0.075);
      lfo(0.07, 70, hum.f.frequency);
      lfo(0.11, 0.02, hum.g.gain);
      // the filter's outflow: a gentle trickle that swells and settles
      const tr = layer('bandpass', 950, 0.9, 0.02);
      lfo(0.17, 0.012, tr.g.gain);
      lfo(0.05, 180, tr.f.frequency);
      const sp = layer('highpass', 3200, 0.5, 0.004);
      lfo(0.23, 0.003, sp.g.gain);
      // bubbles: the classic bubble "plink", a sine whose pitch rises as it decays
      const bubble = (when, f, vol, dur) => {
        const o = c.createOscillator(); o.type = 'sine';
        o.frequency.setValueAtTime(f, when);
        o.frequency.exponentialRampToValueAtTime(f * (1.5 + Math.random() * 0.6), when + dur);
        const g = c.createGain();
        g.gain.setValueAtTime(0.0001, when);
        g.gain.exponentialRampToValueAtTime(vol, when + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
        const pan = c.createStereoPanner ? c.createStereoPanner() : null;
        if (pan) { pan.pan.value = Math.random() * 1.2 - 0.6; o.connect(g).connect(pan).connect(bus); } else o.connect(g).connect(bus);
        o.start(when); o.stop(when + dur + 0.02);
      };
      A.timer = setInterval(() => {
        if (!this.ctx || this.ctx.state !== 'running') return;
        const now = c.currentTime;
        // the air stone sends up bubbles in little streams
        if (A.streamLeft <= 0 && Math.random() < 0.18) A.streamLeft = 3 + (Math.random() * 7 | 0);
        if (A.streamLeft > 0) {
          A.streamLeft--;
          bubble(now + Math.random() * 0.08, 900 + Math.random() * 900, 0.008 + Math.random() * 0.012, 0.03 + Math.random() * 0.04);
        } else if (Math.random() < 0.12) bubble(now + Math.random() * 0.08, 700 + Math.random() * 1200, 0.006 + Math.random() * 0.008, 0.04);
        // now and then a bigger bubble breaks the surface: a deeper glug
        if (now > A.glugAt) {
          A.glugAt = now + 6 + Math.random() * 9;
          bubble(now, 260 + Math.random() * 140, 0.03, 0.12);
          bubble(now + 0.09, 380 + Math.random() * 160, 0.018, 0.09);
        }
      }, 90);
      this.aqua = A;
    } else if (this.aqua) {
      const A = this.aqua;
      this.aqua = null;
      const g = A.bus.gain;
      g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + 0.6);
      clearInterval(A.timer);
      A.kill = setTimeout(() => { A.src.forEach((x) => { try { x.stop(); } catch (e) { /* stopped */ } }); A.bus.disconnect(); }, 800);
    }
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

  /** the yacht's diesels: a low rumble and wash that rise with the throttle (0 stops it) */
  engine(level) {
    if (!this.ctx) return;
    const c = this.ctx;
    if (!this.eng) {
      const o = c.createOscillator(); o.type = 'sawtooth';
      const o2 = c.createOscillator(); o2.type = 'square';
      const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260;
      const g = c.createGain(); g.gain.value = 0;
      const n = this._noiseSrc();
      const nb = c.createBiquadFilter(); nb.type = 'bandpass'; nb.frequency.value = 600; nb.Q.value = 0.6;
      const ng = c.createGain(); ng.gain.value = 0;
      o.connect(lp); o2.connect(lp); lp.connect(g).connect(this.bgMute || this.master);
      n.connect(nb).connect(ng).connect(this.bgMute || this.master);
      o.start(); o2.start(); n.start();
      this.eng = { o, o2, lp, g, ng };
    }
    const t = c.currentTime, e = this.eng, on = level > 0;
    e.o.frequency.setTargetAtTime(36 + level * 50, t, 0.4);
    e.o2.frequency.setTargetAtTime(54.5 + level * 74, t, 0.4);
    e.lp.frequency.setTargetAtTime(200 + level * 520, t, 0.4);
    e.g.gain.setTargetAtTime(on ? 0.05 + level * 0.07 : 0, t, on ? 0.3 : 0.6);
    e.ng.gain.setTargetAtTime(on ? level * 0.07 : 0, t, on ? 0.4 : 0.6);
  }

  /** running shower: filtered noise hiss with a gentle swell, fading in and out */
  shower(dur = 6) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const src = this._noiseSrc();
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 900;
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 7000;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.22, t + 0.6);
    g.gain.setValueAtTime(0.22, t + dur - 1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(hp).connect(lp).connect(g).connect(this.master);
    src.start(t, Math.random()); src.stop(t + dur + 0.1);
    // drips splashing on the grate
    for (let i = 0; i < 18; i++) setTimeout(() => this.click(0.025, 1800 + Math.random() * 2200), Math.random() * (dur - 0.8) * 1000);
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

  /** weather sounds: steady rain hiss with heavier drops, and a cold wind for snow (eased in and out) */
  setWeather(w) {
    this.wxWant = w;
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime;
    if (!this.wxNodes) {
      const mk = (type, f, q) => { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
      const rain = this._noiseSrc(), rg = c.createGain(); rg.gain.value = 0;
      rain.connect(mk('highpass', 500, 0.5)).connect(mk('lowpass', 7000, 0.5)).connect(rg).connect(this.ambBus || this.master);
      const drops = this._noiseSrc(), dg = c.createGain(); dg.gain.value = 0;
      drops.playbackRate.value = 0.37;
      drops.connect(mk('bandpass', 1800, 2.5)).connect(dg).connect(this.ambBus || this.master);
      const wind = this._noiseSrc(), wf = mk('bandpass', 380, 0.8), wg = c.createGain(); wg.gain.value = 0;
      const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 0.09; lg.gain.value = 160;
      lfo.connect(lg).connect(wf.frequency); lfo.start();
      wind.connect(wf).connect(wg).connect(this.ambBus || this.master);
      rain.start(); drops.start(); wind.start();
      this.wxNodes = { rg, dg, wg };
    }
    const n = this.wxNodes;
    n.rg.gain.setTargetAtTime((w.rain || 0) * 0.11, t, 4);
    n.dg.gain.setTargetAtTime((w.rain || 0) * 0.07, t, 4);
    n.wg.gain.setTargetAtTime((w.snow || 0) * 0.06 + (w.storm ? 0.05 : 0) + (w.fog || 0) * 0.015, t, 5);
  }

  /** a thunderclap: a sharp crack then a long low rumble */
  thunder() {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime;
    const src = this._noiseSrc(), lp = c.createBiquadFilter(), g = c.createGain();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(1200, t); lp.frequency.exponentialRampToValueAtTime(90, t + 1.2);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.18, t + 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + 4.2);
    src.connect(lp).connect(g).connect(this.master);
    src.playbackRate.value = 0.5;
    src.start(t); src.stop(t + 4.3);
  }

  /** cooking: sizzle (grill), bubbling (stew) or knife taps (raw) */
  cook(m = 'grill') {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    if (m === 'raw') { for (let i = 0; i < 5; i++) this.tone(2400 + Math.random() * 600, i * 0.13, 0.04, 'square', 0.05); return; }
    if (m === 'stew') {
      for (let i = 0; i < 9; i++) {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain(), s = t + i * 0.11 + Math.random() * 0.05;
        o.type = 'sine'; o.frequency.setValueAtTime(280 + Math.random() * 200, s); o.frequency.exponentialRampToValueAtTime(700 + Math.random() * 300, s + 0.06);
        g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.12, s + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.07);
        o.connect(g).connect(this.master); o.start(s); o.stop(s + 0.08);
      }
      return;
    }
    const src = this._noiseSrc();
    const hp = this.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3000;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.16, t + 0.05);
    g.gain.setValueAtTime(0.16, t + 0.6); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);
    src.connect(hp).connect(g).connect(this.master);
    src.start(t); src.stop(t + 1.25);
  }

  /** eating: two soft munches and a happy chime */
  eat() {
    if (!this.ctx) return;
    // three munches, then a bright rising arpeggio with a shimmer
    for (let i = 0; i < 3; i++) {
      this.tone(170 - i * 22, i * 0.15, 0.08, 'triangle', 0.16);
      const t = this.ctx.currentTime + i * 0.15, src = this._noiseSrc();
      const bp = this.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900 + i * 200; bp.Q.value = 1.2;
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      src.connect(bp).connect(g).connect(this.master); src.start(t); src.stop(t + 0.08);
    }
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => { this.tone(f, 0.55 + i * 0.075, 0.5, 'triangle', 0.08); this.tone(f * 2, 0.55 + i * 0.075, 0.25, 'sine', 0.03); });
    for (let i = 0; i < 10; i++) this.tone(2600 + Math.random() * 2200, 0.95 + i * 0.05, 0.12, 'sine', 0.025);
  }

  /** a firework rocket: a rising whistle over a hiss */
  fwLaunch() {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime, dur = 1.5 + Math.random() * 0.4;
    const o = c.createOscillator(), g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(900 + Math.random() * 300, t);
    o.frequency.exponentialRampToValueAtTime(2600 + Math.random() * 900, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.035, t + 0.15);
    g.gain.setValueAtTime(0.035, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + dur + 0.05);
    const src = this._noiseSrc(), hp = c.createBiquadFilter(), g2 = c.createGain();
    hp.type = 'highpass'; hp.frequency.value = 2500;
    g2.gain.setValueAtTime(0.0001, t); g2.gain.exponentialRampToValueAtTime(0.06, t + 0.05); g2.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.9);
    src.connect(hp).connect(g2).connect(this.master); src.start(t, Math.random()); src.stop(t + dur);
  }

  /** a firework burst: a deep boom, then crackles for the glittering kinds */
  fwBoom(dist = 80, kind = 'peony') {
    if (!this.ctx) return;
    const c = this.ctx, t = c.currentTime, v = Math.min(1, 70 / Math.max(30, dist));
    const src = this._noiseSrc(), lp = c.createBiquadFilter(), g = c.createGain();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(70, t + 1.4);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.55 * v, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
    src.playbackRate.value = 0.6;
    src.connect(lp).connect(g).connect(this.master); src.start(t, Math.random()); src.stop(t + 2.3);
    const o = c.createOscillator(), og = c.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(90, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.5);
    og.gain.setValueAtTime(0.4 * v, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    o.connect(og).connect(this.master); o.start(t); o.stop(t + 0.75);
    if (kind === 'strobe' || kind === 'chrys' || kind === 'willow' || kind === 'palm') {
      const n = kind === 'willow' ? 22 : 34;
      for (let i = 0; i < n; i++) {
        const s = t + 0.5 + Math.random() * (kind === 'willow' ? 2.2 : 1.3);
        const ns = this._noiseSrc(), bp = c.createBiquadFilter(), ng = c.createGain();
        bp.type = 'bandpass'; bp.frequency.value = 2500 + Math.random() * 4000; bp.Q.value = 3;
        ng.gain.setValueAtTime(0.0001, s); ng.gain.exponentialRampToValueAtTime(0.07 * v, s + 0.003); ng.gain.exponentialRampToValueAtTime(0.0001, s + 0.04);
        ns.connect(bp).connect(ng).connect(this.master); ns.start(s, Math.random()); ns.stop(s + 0.05);
      }
    }
  }

  /** XP orbs landing on the level chip */
  xpGain() {
    if (!this.ctx) return;
    this.tone(1046.5, 0, 0.12, 'sine', 0.07); this.tone(1568, 0.06, 0.3, 'sine', 0.06);
  }

  /** camera shutter: the mirror flips up (a sharp click with a short hiss) and drops back */
  shutter() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    for (const [dt, vol, f] of [[0, 0.5, 3200], [0.075, 0.35, 2200]]) {
      const src = this._noiseSrc();
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'bandpass'; hp.frequency.value = f; hp.Q.value = 1.2;
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.0001, t + dt);
      g.gain.exponentialRampToValueAtTime(vol, t + dt + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.045);
      src.connect(hp).connect(g).connect(this.master);
      src.start(t + dt, Math.random()); src.stop(t + dt + 0.06);
      this.ctx && setTimeout(() => this.click(vol * 0.25, f * 0.6), (dt * 1000) | 0);
    }
  }

  coin() {
    if (!this.ctx) return;
    this.tone(987.77, 0, 0.08, 'square', 0.06);
    this.tone(1318.5, 0.07, 0.25, 'square', 0.06);
  }
}

// ---------------------------------------------------------------- sci-fi arrival sounds (selectable)
export const SIM_STYLES = [
  { id: 'mystic', name: '신비 (현재)' },
  { id: 'warp', name: 'A · 워프 점프' },
  { id: 'holo', name: 'B · 홀로그램 스캐너' },
  { id: 'teleport', name: 'C · 전송 빔' },
  { id: 'reactor', name: 'D · 리액터 기동' },
  { id: 'glitch', name: 'E · 디지털 재구성' },
];
const SF = {
  // A) warp jump: an engine spools up with a rising FM whine, space stretches with a doppler rush,
  //    then a deep sub drop and a bright "arrival" ping
  warp: {
    wet: 0.45, gain: 1.3,
    play({ c, t, R, bus, osc, noise, filter, keep }) {
      // engine whine: carrier swept up, modulated by a faster sine (FM)
      const car = c.createOscillator(); car.type = 'sawtooth';
      car.frequency.setValueAtTime(60, t); car.frequency.exponentialRampToValueAtTime(900, R - 0.15);
      const mod = c.createOscillator(); mod.frequency.setValueAtTime(30, t); mod.frequency.exponentialRampToValueAtTime(420, R - 0.15);
      const mg = c.createGain(); mg.gain.setValueAtTime(20, t); mg.gain.exponentialRampToValueAtTime(500, R - 0.15);
      mod.connect(mg).connect(car.frequency);
      const lp = keep(filter('lowpass', 600, 4)); lp.frequency.setValueAtTime(400, t); lp.frequency.exponentialRampToValueAtTime(6000, R - 0.15);
      const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.05, t + 0.8); g.gain.linearRampToValueAtTime(0.09, R - 0.2); g.gain.linearRampToValueAtTime(0, R);
      car.connect(lp).connect(g).connect(bus); car.start(t); mod.start(t); car.stop(R + 0.05); mod.stop(R + 0.05);
      // stretching space: band noise rushing up, then snapping
      const bp = filter('bandpass', 300, 2); bp.frequency.setValueAtTime(200, t + 0.5); bp.frequency.exponentialRampToValueAtTime(8000, R - 0.05);
      noise(t + 0.5, R + 0.05, [[t + 0.5, 0], [R - 0.3, 0.18], [R, 0]], [bp]);
      // jump: sub drop + boom tail
      const sub = osc('sine', 110, R, R + 2.5, [[R, 0], [R + 0.01, 0.45], [R + 2.4, 0.0005]]);
      sub.frequency.setValueAtTime(110, R); sub.frequency.exponentialRampToValueAtTime(32, R + 1.2);
      noise(R, R + 1.6, [[R, 0], [R + 0.01, 0.25], [R + 1.5, 0.0005]], [filter('lowpass', 500, 0.7)]);
      // arrival ping (two clean sines a fifth apart)
      osc('sine', 1568, R + 0.35, R + 2.2, [[R + 0.35, 0], [R + 0.36, 0.07], [R + 2.1, 0.0003]]);
      osc('sine', 2349, R + 0.45, R + 2.2, [[R + 0.45, 0], [R + 0.46, 0.045], [R + 2.1, 0.0003]]);
    },
  },
  // B) hologram scanner: a laser line sweeps with a ring-modulated buzz, rows of data ticks, a
  //    "scan complete" double chirp and a soft power hum underneath
  holo: {
    wet: 0.35, gain: 1.9,
    play({ c, t, R, dur, bus, osc, noise, filter, pan }) {
      osc('triangle', 55, t, R + 0.6, [[t, 0], [t + 0.3, 0.12], [R, 0.12], [R + 0.5, 0]]);
      // scan beams: three passes left-right, each a ring-modulated sweep
      for (let i = 0; i < 3; i++) {
        const t0 = t + 0.25 + i * (dur - 0.6) / 3, t1 = t0 + (dur - 0.8) / 3;
        const o = c.createOscillator(); o.type = 'square'; o.frequency.setValueAtTime(320 + i * 160, t0); o.frequency.exponentialRampToValueAtTime(1300 + i * 400, t1);
        const rm = c.createGain(); rm.gain.value = 0;
        const m = c.createOscillator(); m.frequency.value = 73 + i * 11; m.connect(rm.gain);
        const g = c.createGain(); g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.06, t0 + 0.05); g.gain.setValueAtTime(0.06, t1 - 0.05); g.gain.linearRampToValueAtTime(0, t1);
        const p = c.createStereoPanner ? c.createStereoPanner() : null;
        const lp = filter('lowpass', 2500, 2);
        if (p) { p.pan.setValueAtTime(i % 2 ? 0.8 : -0.8, t0); p.pan.linearRampToValueAtTime(i % 2 ? -0.8 : 0.8, t1); o.connect(rm).connect(lp).connect(g).connect(p).connect(bus); }
        else o.connect(rm).connect(lp).connect(g).connect(bus);
        o.start(t0); m.start(t0); o.stop(t1 + 0.02); m.stop(t1 + 0.02);
      }
      // data ticks
      for (let tt = t + 0.1; tt < R - 0.2; tt += 0.045 + Math.random() * 0.05) {
        const out = pan(Math.random() * 1.4 - 0.7);
        osc('square', [2093, 2637, 3136, 4186][(Math.random() * 4) | 0], tt, tt + 0.03, [[tt, 0], [tt + 0.002, 0.012], [tt + 0.025, 0.0002]], out);
      }
      // scan complete
      osc('sine', 1760, R - 0.1, R + 0.15, [[R - 0.1, 0], [R - 0.09, 0.08], [R + 0.1, 0.0003]]);
      osc('sine', 2637, R + 0.08, R + 0.9, [[R + 0.08, 0], [R + 0.09, 0.08], [R + 0.85, 0.0003]]);
    },
  },
  // C) transport beam: a dense shimmering cluster with fast tremolo materialises the traveller,
  //    combed noise sparkles through it, and it settles on a pure chord
  teleport: {
    wet: 0.7, gain: 2,
    play({ c, t, R, bus, osc, noise, filter, keep }) {
      const trem = keep(c.createGain()); trem.gain.value = 0.5; trem.connect(bus);
      const lfo = c.createOscillator(); lfo.frequency.setValueAtTime(9, t); lfo.frequency.linearRampToValueAtTime(26, R);
      const lg = c.createGain(); lg.gain.value = 0.5; lfo.connect(lg).connect(trem.gain); lfo.start(t); lfo.stop(R + 1.6);
      const freqs = [880, 1108.7, 1318.5, 1661.2, 1760, 2217.5];
      freqs.forEach((f, i) => {
        const o = osc('sine', f * 0.5, t, R + 1.5, [[t, 0], [t + 1.2 + i * 0.1, 0.03], [R, 0.04], [R + 1.4, 0.0003]], trem);
        o.frequency.exponentialRampToValueAtTime(f, R - 0.4);
        o.detune.value = (i - 2.5) * 6;
      });
      // combed noise: short feedback delay makes a metallic hiss that rises in pitch
      const d = keep(c.createDelay(0.05)); d.delayTime.setValueAtTime(0.004, t); d.delayTime.exponentialRampToValueAtTime(0.0006, R);
      const fb = keep(c.createGain()); fb.gain.value = 0.85; d.connect(fb).connect(d);
      const hp = filter('highpass', 2000, 0.7);
      const nOut = keep(c.createGain()); nOut.gain.value = 1; d.connect(nOut).connect(bus);
      noise(t + 0.2, R + 0.2, [[t + 0.2, 0], [t + 1, 0.025], [R - 0.2, 0.04], [R + 0.15, 0]], [hp], d);
      // settle
      for (const [f, v] of [[440, 0.06], [659.3, 0.045], [1108.7, 0.03]]) osc('sine', f, R, R + 2.4, [[R, 0], [R + 0.05, v], [R + 2.3, 0.0003]]);
    },
  },
  // D) reactor start-up: relays clunk on, a turbine spins up with rising harmonics, an alarm-like
  //    two-tone pulses twice, then everything locks in with a heavy hit and a stable hum
  reactor: {
    wet: 0.4,
    play({ c, t, R, dur, bus, osc, noise, filter }) {
      for (const tt of [t + 0.05, t + 0.35, t + 0.6]) {
        noise(tt, tt + 0.12, [[tt, 0], [tt + 0.003, 0.35], [tt + 0.1, 0.0005]], [filter('bandpass', 900, 3)]);
        osc('sine', 70, tt, tt + 0.15, [[tt, 0], [tt + 0.005, 0.3], [tt + 0.14, 0.0005]]);
      }
      for (const [mul, v] of [[1, 0.07], [2, 0.04], [3, 0.03], [5, 0.015]]) {
        const o = osc('sawtooth', 30 * mul, t + 0.6, R + 0.1, [[t + 0.6, 0], [R - 0.3, v], [R + 0.05, 0]], bus);
        o.frequency.exponentialRampToValueAtTime(110 * mul, R - 0.1);
      }
      const lp = filter('lowpass', 300, 6); lp.frequency.setValueAtTime(200, t + 0.6); lp.frequency.exponentialRampToValueAtTime(4000, R);
      noise(t + 0.6, R, [[t + 0.6, 0], [R - 0.2, 0.1], [R, 0]], [lp]);
      const a0 = t + dur * 0.45;
      for (let k = 0; k < 2; k++) {
        osc('square', 660, a0 + k * 0.5, a0 + k * 0.5 + 0.22, [[a0 + k * 0.5, 0], [a0 + k * 0.5 + 0.01, 0.025], [a0 + k * 0.5 + 0.21, 0]], bus);
        osc('square', 880, a0 + k * 0.5 + 0.22, a0 + k * 0.5 + 0.45, [[a0 + k * 0.5 + 0.22, 0], [a0 + k * 0.5 + 0.23, 0.025], [a0 + k * 0.5 + 0.44, 0]], bus);
      }
      osc('sine', 55, R, R + 2.2, [[R, 0], [R + 0.01, 0.5], [R + 2.1, 0.0005]]);
      noise(R, R + 1, [[R, 0], [R + 0.005, 0.3], [R + 0.9, 0.0005]], [filter('lowpass', 1200, 0.7)]);
      osc('triangle', 110, R, R + 1.8, [[R, 0], [R + 0.2, 0.06], [R + 1.7, 0]]);
    },
  },
  // E) digital reconstruction: bit-crushed stutters and random grains assemble, a tape-stop glitch,
  //    then a clean, crisp synth tone as the world snaps into place
  glitch: {
    wet: 0.3,
    play({ c, t, R, bus, osc, noise, filter, keep, pan }) {
      const crush = keep(c.createWaveShaper());
      const curve = new Float32Array(1024); for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; curve[i] = Math.round(x * 6) / 6; }
      crush.curve = curve;
      // quiet signals would round to silence: drive the crusher hot, then bring the level back down
      const post = keep(c.createGain()); post.gain.value = 0.4; crush.connect(post).connect(bus);
      const drive = keep(c.createGain()); drive.gain.value = 7; drive.connect(crush);
      // stutters: a repeating short blip whose rate and pitch jump around
      let tt = t + 0.05;
      while (tt < R - 0.35) {
        const rate = [0.03, 0.045, 0.06, 0.09][(Math.random() * 4) | 0], n = 2 + ((Math.random() * 5) | 0);
        const f = [220, 330, 440, 660, 880, 1320][(Math.random() * 6) | 0];
        const out = pan(Math.random() * 1.6 - 0.8, drive);
        for (let k = 0; k < n && tt < R - 0.35; k++, tt += rate) osc(Math.random() < 0.5 ? 'square' : 'sawtooth', f, tt, tt + rate, [[tt, 0], [tt + 0.002, 0.06], [tt + rate * 0.8, 0.0005]], out);
        tt += 0.03 + Math.random() * 0.12;
      }
      noise(t, R - 0.3, [[t, 0], [t + 0.2, 0.05], [R - 0.4, 0.04], [R - 0.3, 0]], [filter('bandpass', 3000, 0.8)], drive);
      // tape stop
      const ts = osc('sawtooth', 600, R - 0.35, R, [[R - 0.35, 0], [R - 0.34, 0.08], [R - 0.02, 0.02], [R, 0]], drive);
      ts.frequency.exponentialRampToValueAtTime(40, R);
      // clean snap-in
      for (const [f, v] of [[523.25, 0.08], [783.99, 0.05], [1046.5, 0.04]]) {
        const lp = filter('lowpass', 6000, 1); lp.connect(bus);
        osc('sawtooth', f, R, R + 1.6, [[R, 0], [R + 0.005, v], [R + 1.5, 0.0003]], lp);
      }
      osc('sine', 65.4, R, R + 1.4, [[R, 0], [R + 0.01, 0.35], [R + 1.3, 0.0005]]);
    },
  },
};
