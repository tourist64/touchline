// The ball. This is the ball of Google Research Football / GameplayFootball (ball.cpp) in JavaScript:
// Copyright 2019 Google LLC & Bastiaan Konings, Apache License 2.0, see NOTICE. Changed: spin is kept as a
// vector in radians a second, frames are 1/60 s, and weather, wandering shots and our own net sit on top.
export const HL = 52.5, HW = 34, GW = 3.66, GH = 2.44, BR = .11, G = 9.81, GRASS = .025;
// The day: wind in m/s and how wet the grass is, 0 to 1. Set when a match starts.
export const ENV = { wx: 0, wz: 0, wet: 0, wear: 0 };
// Theirs, as they are: how much of a bounce comes back, what it loses besides, the air, and the grass twice
// over: a part that grows with the square of the speed and a part that is always there.
const BOUNCE = .62, LOSS = .06, DRAG = .015, FRICTION = .04, LINEAR = 1.6, POST = .8;
const wetPull = () => (1 - .3 * ENV.wet) * (1 + .3 * ENV.wear), wetBlades = () => (1 - .38 * ENV.wet) * (1 + .3 * ENV.wear);
export const drag = () => DRAG;
export const slow = (v) => LINEAR * wetPull() + (FRICTION * wetBlades() + DRAG) * v * v;
// The pull of spin: nothing much on a slow ball, most round 37 m/s, less again beyond.
export const swerve = (v) => .3 * Math.pow(Math.sin(Math.min(1, v / 70) * Math.PI * .94), 2.6);
export class Ball {
  constructor() { this.x = this.z = 0; this.y = BR; this.vx = this.vy = this.vz = 0; this.sx = this.sy = this.sz = 0; this.net = 0; this.hit = null; this.knuck = 0; this.kt = 0; }
  copy(b) { this.x = b.x; this.y = b.y; this.z = b.z; this.vx = b.vx; this.vy = b.vy; this.vz = b.vz; this.sx = b.sx; this.sy = b.sy; this.sz = b.sz; this.net = b.net; this.knuck = b.knuck; this.kt = b.kt; return this; }
  speed() { return Math.hypot(this.vx, this.vy, this.vz); }
  set(x, y, z) { this.x = x; this.y = y; this.z = z; this.vx = this.vy = this.vz = this.sx = this.sy = this.sz = 0; this.net = 0; this.knuck = 0; this.kt = 0; }
  // Looking ahead (`ghost`) takes one step where the match itself takes two.
  step(dt, ghost) { this.hit = null; const n = ghost ? 1 : Math.max(1, Math.round(dt * 120)), h = dt / n; for (let i = 0; i < n; i++) this.sub(h); }
  sub(h) {
    const u = h / .01, deep = this.y - BR, rest = deep < .002 && Math.abs(this.vy) < .3, g = Math.pow(Math.min(1, Math.max(0, 1 - deep / GRASS)), .7), vy0 = this.vy; let slam = 0;
    // gravity and air
    if (rest) { this.vy = 0; this.y = BR; } else this.vy -= G * h;
    { const up = Math.min(1, Math.max(0, deep) / 1.5), rx = this.vx - ENV.wx * up, rz = this.vz - ENV.wz * up, k = DRAG * Math.hypot(rx, this.vy, rz) * h; this.vx -= rx * k; this.vy -= this.vy * k; this.vz -= rz * k; }
    // Struck hard with hardly any spin the seams take over and it wanders on its way.
    if (this.knuck && !rest) { const v = Math.hypot(this.vx, this.vz), w = Math.hypot(this.sx, this.sy, this.sz); if (v > 17 && w < 14) { this.kt = (this.kt || 0) + h; const q = this.knuck * (v - 17) * .9 * h, n = Math.sin(this.kt * 9.5 + this.knuck * 5) * q, x = this.vx; this.vx += -this.vz / v * n; this.vz += x / v * n; this.vy += Math.sin(this.kt * 7.3 + 1) * q * .5; } }
    // bounce
    let yv = (vy0 + this.vy) * .5; if (this.y + yv * h < BR && !rest) { const i = -this.vy; if (i > 0) { slam = Math.min(1, Math.max(0, i - .5) / 12); this.vy = Math.max(0, i * BOUNCE * (1 - .1 * ENV.wet) - LOSS); if (i > .9) this.hit = ['bounce', i]; } this.y = BR; yv = this.vy; }
    // grass
    if (deep < GRASS || slam) {
      const v = Math.hypot(this.vx, this.vz), k = slam ? 1 : g; if (v > 0) { const c = Math.max(0, v - (FRICTION * wetBlades() * v * v + LINEAR * wetPull()) * k * h) / v; this.vx *= c; this.vz *= c; }
      // The ground turns the ball towards rolling, and the turning ball drags itself along the ground.
      const wx = -this.sz * BR, wz = this.sx * BR, q = Math.min(1, .01 * k * u + .5 * slam), tx = this.vz / BR, tz = -this.vx / BR, dx = tx - this.sx, dz = tz - this.sz, d = Math.hypot(dx, dz, this.sy), m = (Math.PI * k * u + (slam ? 4 * Math.PI : 0)) * (1 - .3 * ENV.wet), f = d > m ? m / d : 1;
      this.vx += (wx - this.vx) * q; this.vz += (wz - this.vz) * q; this.sx += dx * f; this.sz += dz * f; this.sy *= 1 - f;
    }
    // swerve
    { const v = Math.hypot(this.vx, this.vy, this.vz), k = v > .5 ? swerve(v) / v * h : 0; if (k) { const { vx, vy, vz, sx, sy, sz } = this; this.vx += k * (sy * vz - sz * vy); this.vz += k * (sx * vy - sy * vx); if (!rest) this.vy += k * (sz * vx - sx * vz); } }
    const px = this.x, pz = this.z; this.x += this.vx * h; this.z += this.vz * h; this.y = Math.max(BR, this.y + yv * h); this.goal(px, pz, h);
  }
  // Roll without sliding, the way a cleanly stroked pass leaves the boot.
  roll() { this.sz = -this.vx / BR; this.sx = this.vz / BR; }
  goal(px, pz, h) {
    const s = Math.sign(this.x), ax = Math.abs(this.x); if (ax < HL - 1.5) return;
    if (!this.net) { // posts and bar
      for (const g of [-1, 1]) { const dx = this.x - s * HL, dz = this.z - g * (GW + .06), d = Math.hypot(dx, dz); if (this.y < GH + .1 && d < BR + .06 && d > 0) this.wood(dx / d, 0, dz / d, BR + .06 - d); }
      if (Math.abs(this.z) < GW + .1) { const dx = this.x - s * HL, dy = this.y - (GH + .06), d = Math.hypot(dx, dy); if (d < BR + .06 && d > 0) this.wood(dx / d, dy / d, 0, BR + .06 - d); }
      if (ax > HL + BR && Math.abs(px) <= HL + BR && Math.abs(this.z) < GW && this.y < GH) { this.net = 1; this.scored = s; this.taut = 0; }
      else if (ax > HL && ax < HL + 2.1 && this.y < GH && Math.abs(this.z) < GW + .3 && Math.abs(pz) >= GW) { this.vz *= -.2; this.vx *= .4; this.z = Math.sign(pz) * (GW + .3); this.hit = ['side', 3]; }
    } else { // the net is a slack sheet: it stretches, takes the pace out of the ball and lets it drop
      const pull = (pen, v, to) => { const n = Math.max(0, v); if (n > 1.5 && !this.taut) { this.taut = 1; this.hit = ['net', n]; } return v - Math.min(n + 1.2, (260 * pen + 20 * n) * h) * to; }, back = HL + 1.75 - this.y * .35; let on = 0;
      if (ax > back) { on = 1; this.vx = s * pull(ax - back, this.vx * s, 1); this.vz *= 1 - 5 * h; this.vy *= 1 - 3 * h; if (ax > back + .55) this.x = s * (back + .55); }
      const w = Math.abs(this.z), q = Math.sign(this.z); if (w > GW - .12) { on = 1; this.vz = q * pull(w - GW + .12, this.vz * q, 1); this.vx *= 1 - 3 * h; if (w > GW + .3) this.z = q * (GW + .3); }
      if (this.y > GH - .12) { on = 1; this.vy = pull(this.y - GH + .12, this.vy, 1); if (this.y > GH + .2) this.y = GH + .2; } if (!on) this.taut = 0; if (ax < HL + .2 && this.vx * s < 0) this.vx = 0;
    }
  }
  // Off the woodwork: part of the way it was going, part straight off the post, and a fifth of the pace gone.
  wood(nx, ny, nz, pen) {
    this.x += nx * pen; this.y += ny * pen; this.z += nz * pen; const d = this.vx * nx + this.vy * ny + this.vz * nz; if (d >= 0) return; const y = ny ? this.vy : 0, z = ny ? 0 : this.vz, v = Math.hypot(this.vx, y, z) || 1, r = 2 * d; // reflect first, then lean towards the normal
    let ax = (this.vx - r * nx) / v + nx * .35, ay = ny ? (y - r * ny) / v + ny * .35 : 0, az = ny ? 0 : (z - r * nz) / v + nz * .35; const l = Math.hypot(ax, ay, az) || 1, k = v * POST / l; this.vx = ax * k; if (ny) this.vy = ay * k; else this.vz = az * k; this.sx = this.sy = this.sz = 0; this.hit = ['post', -d];
  }
}
// speed a ground ball must leave at to arrive over `dist` with speed `arr`
const roll2 = (v, s) => { const m = Math.sqrt(Math.max(.01, v * v + s * slow(v))); return Math.sqrt(Math.max(.01, v * v + 2 * s * slow(m))); }; // one step along the ground, by energy
export function rollSpeed(dist, arr) { let v = Math.max(arr, .5); const n = 24, dx = dist / n; for (let i = 0; i < n; i++) v = roll2(v, dx); return v; }
export function rollTime(dist, v0) { let v = v0, t = 0; const n = 24, dx = dist / n; for (let i = 0; i < n; i++) { const w = roll2(v, -dx); if (w < .6) return 99; t += 2 * dx / (v + w); v = w; } return t; }
const T = new Ball();
// launch velocity that drops the ball at (dx,dz) with height ty, given the launch angle
export function loft(x, z, tx, tz, ang, ty = BR, spin = 0, back = 0) {
  const D = Math.hypot(tx - x, tz - z) || .1, ux = (tx - x) / D, uz = (tz - z) / D, c = Math.cos(ang), s = Math.sin(ang); let lo = 4, hi = 45, v = 20, res = null, off = 0;
  for (let i = 0; i < 11; i++) { v = (lo + hi) / 2; T.set(x, .2, z); T.vx = ux * v * c; T.vz = uz * v * c; T.vy = v * s; T.sy = spin; T.sz = back * ux; T.sx = -back * uz; let t = 0, d = 0; while (t < 5) { T.step(1 / 40, 1); t += 1 / 40; if (T.vy < 0 && T.y <= Math.max(ty, .16) || T.hit) break; } d = (T.x - x) * ux + (T.z - z) * uz; off = -(T.x - x) * uz + (T.z - z) * ux; res = { v, t }; if (d < D) lo = v; else hi = v; }
  const a = Math.atan2(off, D), ca = Math.cos(a), sa = Math.sin(a), dx = ux * ca + uz * sa, dz = uz * ca - ux * sa;
  return { vx: dx * v * c, vy: v * s, vz: dz * v * c, t: res.t, sy: spin, sz: back * dx, sx: -back * dz };
}
