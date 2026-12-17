// Vibration: native Android vibrator with amplitude control, else navigator.vibrate.
const native = typeof window.FishingNative !== 'undefined' ? window.FishingNative : null;

export const Haptics = {
  enabled: true,
  strength: 1,
  _lastRumble: 0,

  available() {
    if (native) { try { return native.hasVibrator(); } catch (e) { return false; } }
    return typeof navigator.vibrate === 'function';
  },

  /** Single buzz. amp 0..255 */
  buzz(ms, amp = 255) {
    if (!this.enabled) return;
    amp = Math.round(Math.min(255, amp * this.strength));
    if (amp <= 0) return;
    if (native) { try { native.vibrate(Math.round(ms), amp); } catch (e) { /* ignore */ } return; }
    if (navigator.vibrate) navigator.vibrate(Math.max(5, Math.round(ms * Math.max(0.3, amp / 255))));
  },

  /** pairs: [[ms, amp], ...]; amp 0 = pause */
  pattern(pairs) {
    if (!this.enabled) return;
    if (native) {
      try {
        native.pattern(pairs.map((p) => Math.round(p[0])).join(','), pairs.map((p) => Math.round(Math.min(255, p[1] * this.strength))).join(','));
      } catch (e) { /* ignore */ }
      return;
    }
    if (!navigator.vibrate) return;
    // browser: alternate on/off durations starting with "on"
    const seq = [];
    let on = true;
    for (const [ms, amp] of pairs) {
      const isOn = amp > 0;
      if (seq.length === 0 && !isOn) { seq.push(0); on = false; }
      if (isOn === on) { seq.push(ms); on = !on; } else { seq[seq.length - 1] += ms; }
    }
    navigator.vibrate(seq);
  },

  /** Continuous rumble while called each frame. level 0..1 */
  rumble(level, now) {
    if (!this.enabled || level <= 0.02) return;
    const interval = native ? 95 : 140;
    if (now - this._lastRumble < interval) return;
    this._lastRumble = now;
    if (native) {
      this.buzz(interval + 15, 25 + level * 230);
    } else if (navigator.vibrate) {
      navigator.vibrate(Math.round(10 + level * 90));
    }
  },

  stop() {
    if (native) { try { native.cancelVibration(); } catch (e) { /* ignore */ } } else if (navigator.vibrate) navigator.vibrate(0);
  },

  // ---- named effects
  nibble() { this.buzz(28, 90); },
  bite() { this.pattern([[140, 255], [70, 0], [220, 255], [60, 0], [90, 200]]); },
  cast() { this.pattern([[18, 120], [40, 0], [30, 200]]); },
  land() { this.buzz(25, 70); },
  hookSet() { this.pattern([[60, 255], [30, 0], [40, 180]]); },
  jump() { this.pattern([[80, 255], [40, 0], [120, 220]]); },
  snap() { this.pattern([[350, 255], [60, 0], [80, 120]]); },
  catch() { this.pattern([[60, 180], [60, 0], [60, 220], [60, 0], [200, 255]]); },
  tick() { this.buzz(12, 60); },
};
