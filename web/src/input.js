// Unified motion input: Android native bridge (gravity + gyroscope), browser DeviceMotion,
// or keyboard/touch fallback. All vectors use screen axes: x = right, y = up, z = out of screen.

const DEG = Math.PI / 180;

export class Input {
  constructor() {
    this.native = typeof window.FishingNative !== 'undefined' ? window.FishingNative : null;
    this.mode = this.native ? 'native' : 'none';
    this.grav = [0, 9.81, 0];
    this.gyro = [0, 0, 0];
    this.hasGyro = false;
    this.sensorFresh = false;
    this.lastMotion = 0;
    this.sensitivity = 1;
    this.useSensors = true;

    this.pitch = 0; // deg, 0 = phone upright, 90 = flat facing up
    this.roll = 0; // deg, + = rotated clockwise
    this.calibPitch = 35;
    this.calibRoll = 0;
    this.steer = 0; // -1..1
    this.raise = 0; // -1..1 (+ = rod lifted)
    this.gyroMag = 0;

    this.keySteer = 0;
    this.keys = {};
    this.pointerSteer = 0;
    this.pointerSteerActive = false;

    this.swingQueue = [];
    this.capturing = false;
    this.peak = 0;
    this.capT = 0;
    this.cooldown = 0;
    this.swingThreshold = 3.6; // rad/s

    this._onMotion = this._onMotion.bind(this);
    window.addEventListener('keydown', (e) => { this.keys[e.code] = true; if (e.code === 'Space') this.swingQueue.push(9); });
    window.addEventListener('keyup', (e) => { this.keys[e.code] = false; });
  }

  async enableBrowserMotion() {
    if (this.native) return true;
    try {
      if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
        const r = await DeviceMotionEvent.requestPermission();
        if (r !== 'granted') return false;
      }
      window.addEventListener('devicemotion', this._onMotion);
      return true;
    } catch (e) {
      return false;
    }
  }

  _screenAngle() {
    if (screen.orientation && typeof screen.orientation.angle === 'number') return screen.orientation.angle;
    if (typeof window.orientation === 'number') return (window.orientation + 360) % 360;
    return 0;
  }

  _remap(x, y, z, out) {
    switch (this._screenAngle()) {
      case 90: out[0] = -y; out[1] = x; break;
      case 180: out[0] = -x; out[1] = -y; break;
      case 270: out[0] = y; out[1] = -x; break;
      default: out[0] = x; out[1] = y;
    }
    out[2] = z;
  }

  _onMotion(e) {
    const a = e.accelerationIncludingGravity;
    if (!a || a.x === null) return;
    const g = [0, 0, 0];
    this._remap(a.x, a.y, a.z, g);
    // low-pass to approximate gravity
    for (let i = 0; i < 3; i++) this.grav[i] += (g[i] - this.grav[i]) * 0.25;
    const r = e.rotationRate;
    if (r && r.alpha !== null) {
      const w = [0, 0, 0];
      this._remap((r.beta || 0) * DEG, (r.gamma || 0) * DEG, (r.alpha || 0) * DEG, w);
      this.gyro = w;
      this.hasGyro = true;
    }
    this.mode = 'motion';
    this.lastMotion = performance.now();
  }

  sensorsAvailable() {
    if (!this.useSensors) return false;
    if (this.mode === 'native') return this.sensorFresh;
    if (this.mode === 'motion') return performance.now() - this.lastMotion < 1500;
    return false;
  }

  calibrate() {
    this.calibPitch = this.pitch;
    this.calibRoll = this.roll;
  }

  update(dt) {
    if (this.native) {
      try {
        const s = this.native.getSensors().split(',').map(Number);
        this.grav[0] = s[0]; this.grav[1] = s[1]; this.grav[2] = s[2];
        this.gyro[0] = s[3]; this.gyro[1] = s[4]; this.gyro[2] = s[5];
        this.hasGyro = s[6] === 1;
        this.sensorFresh = s[7] === 1;
      } catch (e) { this.sensorFresh = false; }
    }
    const [gx, gy, gz] = this.grav;
    this.pitch = Math.atan2(gz, Math.max(Math.abs(gy), 0.001) * Math.sign(gy || 1)) / DEG;
    this.roll = Math.atan2(-gx, gy) / DEG;

    // keyboard
    this.keySteer = (this.keys.ArrowRight || this.keys.KeyD ? 1 : 0) - (this.keys.ArrowLeft || this.keys.KeyA ? 1 : 0);
    const keyRaise = (this.keys.ArrowUp || this.keys.KeyW ? 1 : 0) - (this.keys.ArrowDown || this.keys.KeyS ? 1 : 0);

    if (this.sensorsAvailable()) {
      const r = this.roll - this.calibRoll;
      this.steer = clamp(r / 28, -1, 1);
      this.raise = clamp((this.calibPitch - this.pitch) / 25, -1, 1);
      if (this.keySteer) this.steer = this.keySteer;
    } else {
      const target = this.keySteer || (this.pointerSteerActive ? this.pointerSteer : 0);
      this.steer += (target - this.steer) * Math.min(1, dt * 8);
      this.raise += (keyRaise * 0.8 - this.raise) * Math.min(1, dt * 5);
    }

    // swing / jerk detection from the gyroscope
    const [wx, wy, wz] = this.gyro;
    this.gyroMag = Math.sqrt(wx * wx + wy * wy + wz * wz) * this.sensitivity;
    if (!this.useSensors || !this.hasGyro) this.gyroMag = 0;
    if (this.cooldown > 0) this.cooldown -= dt;
    if (!this.capturing && this.cooldown <= 0 && this.gyroMag > this.swingThreshold) {
      this.capturing = true; this.peak = 0; this.capT = 0;
    }
    if (this.capturing) {
      this.peak = Math.max(this.peak, this.gyroMag);
      this.capT += dt;
      if (this.capT > 0.16) {
        this.capturing = false;
        this.cooldown = 0.45;
        this.swingQueue.push(this.peak);
      }
    }
  }

  /** Returns the strength (rad/s) of a swing detected since the last call, or 0. */
  popSwing() {
    if (!this.swingQueue.length) return 0;
    const v = Math.max(...this.swingQueue);
    this.swingQueue.length = 0;
    return v;
  }

  clearSwings() { this.swingQueue.length = 0; }
}

function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
