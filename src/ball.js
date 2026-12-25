// Ball flight and roll in metres and seconds. Drag, spin (Magnus), bounce, grass friction, woodwork, net.
export const HL = 52.5, HW = 34, GW = 3.66, GH = 2.44, BR = .11, G = 9.81, MAG = .0052;
const C0 = .95, C1 = .135; // rolling: dv/dt = -(C0 + C1 v)
// The air grips a slow ball far more than a fast one: past roughly 12 m/s the flow round it turns
// turbulent and the drag falls away, so a driven shot carries and a floated pass dies.
export const drag = (v) => { const u = Math.min(1, Math.max(0, (v - 9) / 6)); return .0235 - .0125 * u * u * (3 - 2 * u); };
// Grip of boot-length grass on leather, and how the sideways pull levels off once the spin is high for the speed.
const MU = .42; export const lift = (w, v) => { const S = w * BR / Math.max(v, 1); return 1 / (1 + Math.max(0, S - .12) * 1.6); };
export class Ball {
  constructor() { this.x = this.z = 0; this.y = BR; this.vx = this.vy = this.vz = 0; this.sx = this.sy = this.sz = 0; this.net = 0; this.hit = null; this.knuck = 0; this.kt = 0; }
  copy(b) { this.x = b.x; this.y = b.y; this.z = b.z; this.vx = b.vx; this.vy = b.vy; this.vz = b.vz; this.sx = b.sx; this.sy = b.sy; this.sz = b.sz; this.net = b.net; this.knuck = b.knuck; this.kt = b.kt; return this; }
  speed() { return Math.hypot(this.vx, this.vy, this.vz); }
  set(x, y, z) { this.x = x; this.y = y; this.z = z; this.vx = this.vy = this.vz = this.sx = this.sy = this.sz = 0; this.net = 0; this.knuck = 0; this.kt = 0; }
  // Angular velocity (sx, sy, sz) is real spin in rad/s about each axis. It bends the flight, and the
  // grass turns it into speed and back again: backspin checks, topspin runs on, a skidding ball grips.
  step(dt, ghost) {
    this.hit = null; const air = this.y > BR + .015 || Math.abs(this.vy) > .4;
    if (air) {
      const v = this.speed(), k = drag(v) * v, w = Math.hypot(this.sx, this.sy, this.sz), m = MAG * lift(w, v); let ax = -k * this.vx + m * (this.sy * this.vz - this.sz * this.vy), ay = -G - k * this.vy + m * (this.sz * this.vx - this.sx * this.vz), az = -k * this.vz + m * (this.sx * this.vy - this.sy * this.vx);
      // Struck hard with hardly any spin the seams take over and it wanders on its way.
      if (this.knuck && v > 17 && w < 14) { this.kt = (this.kt || 0) + dt; const q = this.knuck * (v - 17) * .9, l = Math.hypot(this.vx, this.vz) || 1, n = Math.sin(this.kt * 9.5 + this.knuck * 5) * q; ax += -this.vz / l * n; az += this.vx / l * n; ay += Math.sin(this.kt * 7.3 + 1) * q * .5; }
      this.vx += ax * dt; this.vy += ay * dt; this.vz += az * dt; const f = 1 - .25 * dt; this.sx *= f; this.sy *= f; this.sz *= f;
    } else {
      this.slip(MU * G * dt); const v = Math.hypot(this.vx, this.vz); if (v > 0) { const c = Math.max(0, v - (C0 + C1 * v) * dt) / v; this.vx *= c; this.vz *= c; if (Math.abs(this.sy) > 1) { const a = this.sy * MAG * .5 * dt, x = this.vx; this.vx += a * this.vz; this.vz -= a * x; this.sy *= 1 - 1.2 * dt; } this.sz = this.sz * .5 - this.vx / BR * .5; this.sx = this.sx * .5 + this.vz / BR * .5; } this.vy = 0; this.y = BR;
    }
    const px = this.x, pz = this.z; this.x += this.vx * dt; this.y += this.vy * dt; this.z += this.vz * dt;
    if (this.y < BR) { this.y = BR; if (this.vy < -.9) { const i = -this.vy, e = .64 - .008 * Math.min(i, 14); this.vy = i * e; this.slip(MU * (1 + e) * i); this.vx *= .93; this.vz *= .93; this.sy *= .7; this.hit = ['bounce', i]; } else this.vy = 0; }
    this.goal(px, pz, dt, ghost);
  }
  // Friction where the ball meets the grass: it can change the speed by at most `max`, and stops once the
  // surface of the ball is no longer sliding. A thin shell keeps 3/5 of its speed when it starts to roll.
  slip(max) { const ux = this.vx + this.sz * BR, uz = this.vz - this.sx * BR, u = Math.hypot(ux, uz); if (u < .02) return; const d = Math.min(max, u * .4), kx = ux / u * d, kz = uz / u * d; this.vx -= kx; this.vz -= kz; this.sz -= 1.5 * kx / BR; this.sx += 1.5 * kz / BR; }
  // Roll without sliding, the way a cleanly stroked pass leaves the boot.
  roll() { this.sz = -this.vx / BR; this.sx = this.vz / BR; }
  goal(px, pz, dt, ghost) {
    const s = Math.sign(this.x), ax = Math.abs(this.x); if (ax < HL - 1.5) return;
    if (!this.net) { // posts and bar
      for (const g of [-1, 1]) { const dx = this.x - s * HL, dz = this.z - g * (GW + .06), d = Math.hypot(dx, dz); if (this.y < GH + .1 && d < BR + .06 && d > 0) this.bounceOff(dx / d, 0, dz / d, BR + .06 - d, 'post'); }
      if (Math.abs(this.z) < GW + .1) { const dx = this.x - s * HL, dy = this.y - (GH + .06), d = Math.hypot(dx, dy); if (d < BR + .06 && d > 0) this.bounceOff(dx / d, dy / d, 0, BR + .06 - d, 'post'); }
      if (ax > HL + BR && Math.abs(px) <= HL + BR && Math.abs(this.z) < GW && this.y < GH) { this.net = 1; this.scored = s; }
      else if (ax > HL && ax < HL + 2.1 && this.y < GH && Math.abs(this.z) < GW + .3 && Math.abs(pz) >= GW) { this.vz *= -.2; this.vx *= .4; this.z = Math.sign(pz) * (GW + .3); this.hit = ['side', 3]; }
    } else { // inside the net: it gives, then drops the ball
      const back = HL + 2.0 - this.y * .35; let h = 0;
      if (ax > back) { this.x = s * back; h = Math.abs(this.vx); this.vx *= -.08; this.vz *= .35; this.vy *= .5; }
      if (Math.abs(this.z) > GW - .05) { this.z = Math.sign(this.z) * (GW - .05); h = Math.max(h, Math.abs(this.vz)); this.vz *= -.1; this.vx *= .5; }
      if (this.y > GH - .05) { this.y = GH - .05; h = Math.max(h, this.vy); this.vy *= -.1; } if (ax < HL + .15 && this.vx * s < 0) { this.vx = 0; }
      if (h > 1) this.hit = ['net', h];
    }
  }
  bounceOff(nx, ny, nz, pen, what) { const d = this.vx * nx + this.vy * ny + this.vz * nz; this.x += nx * pen; this.y += ny * pen; this.z += nz * pen; if (d < 0) { const e = 1.62; this.vx -= e * d * nx; this.vy -= e * d * ny; this.vz -= e * d * nz; this.sx = this.sy = this.sz = 0; this.hit = [what, -d]; } }
}
// speed a ground ball must leave at to arrive over `dist` with speed `arr`
export function rollSpeed(dist, arr) { let v = Math.max(arr, .5); const n = 24, dx = dist / n; for (let i = 0; i < n; i++) v += (C0 / v + C1) * dx; return v; }
export function rollTime(dist, v0) { let v = v0, t = 0; const n = 16, dx = dist / n; for (let i = 0; i < n; i++) { if (v < .6) return 99; t += dx / v; v -= (C0 / v + C1) * dx; } return t; }
const T = new Ball();
// launch velocity that drops the ball at (dx,dz) with height ty, given the launch angle
export function loft(x, z, tx, tz, ang, ty = BR, spin = 0, back = 0) {
  const D = Math.hypot(tx - x, tz - z) || .1, ux = (tx - x) / D, uz = (tz - z) / D, c = Math.cos(ang), s = Math.sin(ang); let lo = 4, hi = 45, v = 20, res = null, off = 0;
  for (let i = 0; i < 11; i++) { v = (lo + hi) / 2; T.set(x, .2, z); T.vx = ux * v * c; T.vz = uz * v * c; T.vy = v * s; T.sy = spin; T.sz = back * ux; T.sx = -back * uz; let t = 0, got = false, d = 0; while (t < 5) { T.step(1 / 40, 1); t += 1 / 40; if (T.vy < 0 && T.y <= Math.max(ty, .16) || T.hit) { got = true; break; } } d = (T.x - x) * ux + (T.z - z) * uz; off = -(T.x - x) * uz + (T.z - z) * ux; res = { v, t }; if (d < D) lo = v; else hi = v; }
  const a = Math.atan2(off, D), ca = Math.cos(a), sa = Math.sin(a), dx = ux * ca + uz * sa, dz = uz * ca - ux * sa;
  return { vx: dx * v * c, vy: v * s, vz: dz * v * c, t: res.t, sy: spin, sz: back * dx, sx: -back * dz };
}
