// The ball as a rigid body: a thin spinning shell 22 cm across. It is pushed by gravity, air and wind, bent
// by its own spin, slowed by the grass it runs through, and it bounces, skids and grips. Four small steps to a
// frame, so nothing passes through anything. Metres, seconds, radians.
export const HL = 52.5, HW = 34, GW = 3.66, GH = 2.44, BR = .11, G = 9.81, MAG = .0052, GRASS = .03;
// The day: wind in m/s and how wet the grass is, 0 to 1. Set when a match starts.
export const ENV = { wx: 0, wz: 0, wet: 0 };
// The air grips a slow ball more than a fast one: past roughly 12 m/s the flow round it turns turbulent.
export const drag = (v) => { const u = Math.min(1, Math.max(0, (v - 9) / 6)); return .0235 - .0125 * u * u * (3 - 2 * u); };
// Grass: a steady pull, plus one that grows with the square of the speed because every blade has to be
// knocked out of the way. This is what makes a pass die instead of gliding to the line.
const PULL = 1.75, BLADES = .015, MU = .46;
const wetPull = () => 1 - .3 * ENV.wet, wetBlades = () => 1 - .38 * ENV.wet;
export const slow = (v) => PULL * wetPull() + (BLADES * wetBlades() + drag(v)) * v * v;
export const lift = (w, v) => { const S = w * BR / Math.max(v, 1); return 1 / (1 + Math.max(0, S - .12) * 1.6); };
export class Ball {
  constructor() { this.x = this.z = 0; this.y = BR; this.vx = this.vy = this.vz = 0; this.sx = this.sy = this.sz = 0; this.net = 0; this.hit = null; this.knuck = 0; this.kt = 0; }
  copy(b) { this.x = b.x; this.y = b.y; this.z = b.z; this.vx = b.vx; this.vy = b.vy; this.vz = b.vz; this.sx = b.sx; this.sy = b.sy; this.sz = b.sz; this.net = b.net; this.knuck = b.knuck; this.kt = b.kt; return this; }
  speed() { return Math.hypot(this.vx, this.vy, this.vz); }
  set(x, y, z) { this.x = x; this.y = y; this.z = z; this.vx = this.vy = this.vz = this.sx = this.sy = this.sz = 0; this.net = 0; this.knuck = 0; this.kt = 0; }
  // Looking ahead (`ghost`) takes one step where the match itself takes four.
  step(dt, ghost) { this.hit = null; const n = ghost ? 1 : Math.max(1, Math.round(dt * 240)), h = dt / n; for (let i = 0; i < n; i++) this.sub(h); }
  sub(h) {
    const deep = this.y - BR, rest = deep < .002 && Math.abs(this.vy) < .35, vx0 = this.vx, vy0 = this.vy, vz0 = this.vz;
    // air: drag against the wind, and the sideways pull of spin
    { const up = Math.min(1, Math.max(0, deep) / 1.5), rx = this.vx - ENV.wx * up, rz = this.vz - ENV.wz * up, ry = this.vy, v = Math.hypot(rx, ry, rz), k = drag(v) * v, w = Math.hypot(this.sx, this.sy, this.sz), m = rest ? 0 : MAG * lift(w, v);
      let ax = -k * rx + m * (this.sy * rz - this.sz * ry), ay = -k * ry + m * (this.sz * rx - this.sx * rz), az = -k * rz + m * (this.sx * ry - this.sy * rx);
      // Struck hard with hardly any spin the seams take over and it wanders on its way.
      if (this.knuck && v > 17 && w < 14 && !rest) { this.kt = (this.kt || 0) + h; const q = this.knuck * (v - 17) * .9, l = Math.hypot(rx, rz) || 1, n = Math.sin(this.kt * 9.5 + this.knuck * 5) * q; ax += -rz / l * n; az += rx / l * n; ay += Math.sin(this.kt * 7.3 + 1) * q * .5; }
      this.vx += ax * h; this.vz += az * h; if (rest) { this.vy = 0; this.y = BR; } else this.vy += (ay - G) * h; const f = 1 - .25 * h; this.sx *= f; this.sy *= f; this.sz *= f; }
    // grass: the lower it sits, the more of it there is to push through
    if (deep < GRASS) { const g = Math.pow(1 - Math.max(0, deep) / GRASS, .7), v = Math.hypot(this.vx, this.vz); if (v > 0) { const c = Math.max(0, v - (PULL * wetPull() + BLADES * wetBlades() * v * v) * g * h) / v; this.vx *= c; this.vz *= c; if (rest) { this.sx *= c; this.sz *= c; if (Math.abs(this.sy) > 1) { const a = this.sy * MAG * .5 * h, x = this.vx; this.vx += a * this.vz; this.vz -= a * x; this.sy *= 1 - 1.4 * h; } } } if (rest) this.slip(MU * (1 - .4 * ENV.wet) * G * h); }
    const px = this.x, pz = this.z; this.x += (vx0 + this.vx) * .5 * h; this.y += (vy0 + this.vy) * .5 * h; this.z += (vz0 + this.vz) * .5 * h;
    if (this.y < BR) { this.y = BR; const i = -this.vy; if (i > .5) { const e = Math.max(.42, .67 - .009 * i) * (1 - .12 * ENV.wet); this.vy = i * e; this.slip(MU * (1 - .45 * ENV.wet) * (1 + e) * i); const c = 1 - Math.min(.16, .012 * i + .03) * (1 - .5 * ENV.wet); this.vx *= c; this.vz *= c; this.sy *= .7; if (i > .9) this.hit = ['bounce', i]; } else this.vy = 0; }
    this.goal(px, pz, h);
  }
  // Friction where the ball meets the grass: it can change the speed by at most `max`, and stops once the
  // surface of the ball is no longer sliding. A thin shell keeps 3/5 of its speed when it starts to roll.
  slip(max) { const ux = this.vx + this.sz * BR, uz = this.vz - this.sx * BR, u = Math.hypot(ux, uz); if (u < .02) return; const d = Math.min(max, u * .4), kx = ux / u * d, kz = uz / u * d; this.vx -= kx; this.vz -= kz; this.sz -= 1.5 * kx / BR; this.sx += 1.5 * kz / BR; }
  // Roll without sliding, the way a cleanly stroked pass leaves the boot.
  roll() { this.sz = -this.vx / BR; this.sx = this.vz / BR; }
  goal(px, pz, h) {
    const s = Math.sign(this.x), ax = Math.abs(this.x); if (ax < HL - 1.5) return;
    if (!this.net) { // posts and bar
      for (const g of [-1, 1]) { const dx = this.x - s * HL, dz = this.z - g * (GW + .06), d = Math.hypot(dx, dz); if (this.y < GH + .1 && d < BR + .06 && d > 0) this.bounceOff(dx / d, 0, dz / d, BR + .06 - d, 'post'); }
      if (Math.abs(this.z) < GW + .1) { const dx = this.x - s * HL, dy = this.y - (GH + .06), d = Math.hypot(dx, dy); if (d < BR + .06 && d > 0) this.bounceOff(dx / d, dy / d, 0, BR + .06 - d, 'post'); }
      if (ax > HL + BR && Math.abs(px) <= HL + BR && Math.abs(this.z) < GW && this.y < GH) { this.net = 1; this.scored = s; this.taut = 0; }
      else if (ax > HL && ax < HL + 2.1 && this.y < GH && Math.abs(this.z) < GW + .3 && Math.abs(pz) >= GW) { this.vz *= -.2; this.vx *= .4; this.z = Math.sign(pz) * (GW + .3); this.hit = ['side', 3]; }
    } else { // the net is a slack sheet: it stretches, takes the pace out of the ball and lets it drop
      const pull = (pen, v, to) => { const n = Math.max(0, v); if (n > 1.5 && !this.taut) { this.taut = 1; this.hit = ['net', n]; } return v - Math.min(n + 1.2, (260 * pen + 20 * n) * h) * to; }, back = HL + 1.75 - this.y * .35; let on = 0;
      if (ax > back) { on = 1; this.vx = s * pull(ax - back, this.vx * s, 1); this.vz *= 1 - 5 * h; this.vy *= 1 - 3 * h; if (ax > back + .55) this.x = s * (back + .55); }
      const w = Math.abs(this.z), q = Math.sign(this.z); if (w > GW - .12) { on = 1; this.vz = q * pull(w - GW + .12, this.vz * q, 1); this.vx *= 1 - 3 * h; if (w > GW + .3) this.z = q * (GW + .3); }
      if (this.y > GH - .12) { on = 1; this.vy = pull(this.y - GH + .12, this.vy, 1); if (this.y > GH + .2) this.y = GH + .2; } if (!on) this.taut = 0; if (ax < HL + .2 && this.vx * s < 0) this.vx = 0;
    }
  }
  bounceOff(nx, ny, nz, pen, what) { const d = this.vx * nx + this.vy * ny + this.vz * nz; this.x += nx * pen; this.y += ny * pen; this.z += nz * pen; if (d < 0) { const e = 1.62; this.vx -= e * d * nx; this.vy -= e * d * ny; this.vz -= e * d * nz; this.sx = this.sy = this.sz = 0; this.hit = [what, -d]; } }
}
// speed a ground ball must leave at to arrive over `dist` with speed `arr`
const roll2 = (v, s) => { const m = Math.sqrt(Math.max(.01, v * v + s * slow(v))); return Math.sqrt(Math.max(.01, v * v + 2 * s * slow(m))); }; // one step along the ground, by energy
export function rollSpeed(dist, arr) { let v = Math.max(arr, .5); const n = 24, dx = dist / n; for (let i = 0; i < n; i++) v = roll2(v, dx); return v; }
export function rollTime(dist, v0) { let v = v0, t = 0; const n = 24, dx = dist / n; for (let i = 0; i < n; i++) { const w = roll2(v, -dx); if (w < .6) return 99; t += 2 * dx / (v + w); v = w; } return t; }
const T = new Ball();
// launch velocity that drops the ball at (dx,dz) with height ty, given the launch angle
export function loft(x, z, tx, tz, ang, ty = BR, spin = 0, back = 0) {
  const D = Math.hypot(tx - x, tz - z) || .1, ux = (tx - x) / D, uz = (tz - z) / D, c = Math.cos(ang), s = Math.sin(ang); let lo = 4, hi = 45, v = 20, res = null, off = 0;
  for (let i = 0; i < 11; i++) { v = (lo + hi) / 2; T.set(x, .2, z); T.vx = ux * v * c; T.vz = uz * v * c; T.vy = v * s; T.sy = spin; T.sz = back * ux; T.sx = -back * uz; let t = 0, got = false, d = 0; while (t < 5) { T.step(1 / 40, 1); t += 1 / 40; if (T.vy < 0 && T.y <= Math.max(ty, .16) || T.hit) { got = true; break; } } d = (T.x - x) * ux + (T.z - z) * uz; off = -(T.x - x) * uz + (T.z - z) * ux; res = { v, t }; if (d < D) lo = v; else hi = v; }
  const a = Math.atan2(off, D), ca = Math.cos(a), sa = Math.sin(a), dx = ux * ca + uz * sa, dz = uz * ca - ux * sa;
  return { vx: dx * v * c, vy: v * s, vz: dz * v * c, t: res.t, sy: spin, sz: back * dx, sx: -back * dz };
}
