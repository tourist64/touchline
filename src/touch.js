// The ball and the boot. This is the ball control of Google Research Football / GameplayFootball
// (humanoid.cpp, humanoid_utils.cpp, AIfunctions.cpp) in JavaScript: Copyright 2019 Google LLC & Bastiaan
// Konings, Apache License 2.0, see NOTICE. Nothing holds the ball to a man. He looks for a step whose boot can
// reach it, and at the frame that boot arrives the ball is pushed to where he will be a few strides later. On
// top of theirs: close control, knocking it past a man, care over the first touch, and shielding.
import { BR, HL, HW, slow } from './ball.js'; import { clamp, lerp, wrap } from './util.js'; import { BALL, RUN, best, cls, nc, curve, TOUCH, G } from './body.js';
const at = (v) => v / 100, KICK = { pass: 1, shot: 1, lob: 1 }, N = 90, BX = new Float32Array(N + 1), BY = new Float32Array(N + 1), BZ = new Float32Array(N + 1);
const lead = (v) => .34 + v * TOUCH, again = (v) => Math.pow(Math.min(1, v / 8), 2) * .6 + .25; // where the ball belongs ahead of the foot, and how long until he wants it back
const TRY = [0, -1, -2, -3, -4, 1, 2, 3, 4];
export const Touch = {
  // The next step of a man who has the ball: one that touches it if there is one, or after it if there is not.
  carry(p, ws, wa, warm) {
    const b = this.b, v = Math.hypot(p.vx, p.vz), rel = wa === null ? 0 : wrap(wa - p.ma); G.copy(b); for (let i = 0; i <= N; i++) { BX[i] = G.x; BY[i] = G.y; BZ[i] = G.z; if (i < N) G.step(.01, 1); }
    if (this.needs(p, ws, rel, v)) { const L = BALL[cls(v)], C = []; best(L, v, rel, ws, C); const m = C.reduce((a, c) => Math.min(a, c[0]), 9e9); for (const c of C) c[0] += (c[1].base || c[1].cut ? 0 : .3) + (c[1].far ? 2 : 0) + (c[1].cut ? .1 : 0) + ((c[1].m || 0) === p.sm ? .05 : 0); C.sort((x, y) => x[0] - y[0]); let n = 0;
      // theirs only looks among the steps that go exactly where he wants; if none of those can reach it, the next nearest will do
      for (const [q, s] of C) { if (q > m + 3.2 || n++ > 13) break; if (!s.out && Math.abs(wrap(rel - s.ang)) > .8 && ws > 1.8 || Math.abs(rel) < .15 && ws > 1.8 && Math.abs(s.ang) > .2 && v > 4) continue; const P = this.stepTo(p, s, ws, wa), t = this.reaches(p, P, s, v); if (t) { P.touch = t * .01; p.sm = s.m || 0; this.lean(p, P, s, t); return P; } } }
    // after the ball: where it will be a third of a second from now
    const dx = BX[33] - p.x, dz = BZ[33] - p.z, d = Math.hypot(dx, dz), k = d < .4 ? Math.sqrt(nc(d, .2, .4)) : 1; let ux = d ? dx / d * k : 0, uz = d ? dz / d * k : 0; ux += Math.sin(p.ma) * (1 - k); uz += Math.cos(p.ma) * (1 - k); let q = d * 2.6; if (v < 1.8 && ws > 1.8 && d < .7) { ux = Math.sin(wa); uz = Math.cos(wa); q = Math.min(ws, 3.5); } else if (q >= 3.5) q = Math.max(ws, q); else if (ws > 1.8) q = Math.max(q, Math.min(ws, v)); q = Math.min(q, p.top);
    const a = q < .3 ? wa : Math.atan2(ux, uz), P = this.stepTo(p, best(RUN[cls(v)], v, a === null ? 0 : wrap(a - p.ma), q), q, a, warm); P.ws = ws; P.wa = wa; P.after = 1;
    // and a little sideways as he goes, so that it is in front of him when he gets there
    const f = Math.round(Math.min(N, Math.max(P.s.n + 8, d / Math.max(v, 2) * 100))), l = lead(P.v), n = P.X.length - 1; let ex = BX[f] - p.x - P.X[n] - Math.sin(P.a) * l, ez = BZ[f] - p.z - P.Z[n] - Math.cos(P.a) * l; const T = P.n, w = Math.hypot(P.vx + ex / T, P.vz + ez / T); if (w > P.v && w > 4.2) { const o = ex * Math.sin(P.a) + ez * Math.cos(P.a); if (o > 0) { ex -= o * Math.sin(P.a); ez -= o * Math.cos(P.a); } } const e = Math.hypot(ex, ez), m = Math.min(1.6 * T, Math.max(0, e - .06)); if (e > .01) for (let i = 1; i <= n; i++) { const u = i / n; P.X[i] += ex / e * m * u; P.Z[i] += ez / e * m * u; } return P;
  },
  // The ball has only just arrived and he changes his mind about where to take it: the same touch still counts.
  turnOut(p, ws, wa) {
    const b = this.b, V = this.control(p, this.now(p, ws, wa), ws, wa, 0, .3); p.trT = -9; b.vx = V[0]; b.vz = V[1]; if (b.y > BR + .05) b.vy = Math.min(b.vy, 0); this.met(p, wa, 0);
  },
  // Is there any call to touch it at all?
  needs(p, ws, rel, v) {
    const b = this.b, bv = Math.hypot(b.vx, b.vz); if (v < 1.8) return ws > 1.8 || bv > 2 || Math.abs(rel) > .4 && ws > .3; if (ws < 1.8 || Math.abs(rel) > .3 || p.close || p.knock) return true;
    // running along with it: leave it be while it rolls at about his pace, straight ahead of him
    const vx = p.vx * .7 + Math.sin(p.ma + rel) * ws * .3, vz = p.vz * .7 + Math.cos(p.ma + rel) * ws * .3, w = Math.hypot(vx, vz), cx = BX[25], cz = BZ[25], u = Math.hypot(BX[26] - cx, BZ[26] - cz) * 100, dx = cx - p.x - vx * .25, dz = cz - p.z - vz * .25; if (w - u < -1.4 || w - u >= .7 || dx * vx + dz * vz < .3 * w) return true; return (vx * (BX[26] - cx) + vz * (BZ[26] - cz)) * 100 / (w * u) < .975 || Math.abs(dx * vz - dz * vx) / w > .22;
  },
  // Can the boot of this step get to the ball? The frame it was filmed at first, then a few either side. How
  // much he may reach grows when he is slow and when the ball is by his feet, and is least just after a touch.
  reaches(p, P, s, v) {
    const c = Math.cos(p.ma), n = Math.sin(p.ma), ctl = at(p.d.dri), since = this.t - (p.ltT ?? -9);
    for (const o of TRY) {
      const t = s.t + o; if (t < 3 || t >= s.n) continue; const px = P.X[t], pz = P.Z[t], bx = BX[t] - p.x, bz = BZ[t] - p.z, by = BY[t]; if (by > .62) continue; const ax = px + s.b[1] * n + s.b[0] * c, az = pz + s.b[1] * c - s.b[0] * n, tvx = (P.X[t + 1] - px) * 100, tvz = (P.Z[t + 1] - pz) * 100, tv = Math.hypot(tvx, tvz);
      const awk = Math.pow(Math.abs(o) / 4, 2) * .5; let ff = Math.pow(t / 24, .7); if (ff > 1) ff = 1 + (ff - 1) * .5; let r = .3 * (1 - awk) * this.F.reach; const lt = curve(1 - clamp((since + t * .01) / .6, 0, 1), 1); r *= 1 - lt * .97 * (1 - ctl * .1); r *= ff;
      const fl = lead(tv), fx = tv > 1.8 ? tvx / tv : n, fz = tv > 1.8 ? tvz / tv : c, q = (x, z, k) => 1 - curve(nc(Math.hypot(px + fx * .1 - x, pz + fz * .1 - z), 0, .7), k), A = q(ax, az, .7), B = q(bx, bz, .4), io = Math.hypot(p.vx + P.vx, p.vz + P.vz) * .5; void fl; r *= 1 + A + .6 * B + .8 * A * B + 1 - nc(io, 0, 8);
      const ox = P.v > 1.8 ? P.vx / P.v : Math.sin(P.a), oz = P.v > 1.8 ? P.vz / P.v : Math.cos(P.a); let hx = -(p.vx * .1 + tvx * .2 + P.vx * .7), hz = -(p.vz * .1 + tvz * .2 + P.vz * .7); const hl = Math.hypot(hx, hz) || 1, hk = Math.sqrt(Math.min(1, hl / 8)) / hl * (.5 + clamp((n * ox + c * oz) * .5 + .5, 0, 1) * .5); hx *= hk; hz *= hk;
      let ex = bx - ax, ez = bz - az; const lat = .6 - .3 * Math.pow(Math.min(1, v / 8), .7), sx = v > .1 ? p.vx / v : ox, sz = v > .1 ? p.vz / v : oz, al = ex * sx + ez * sz, sd = (ex * sz - ez * sx) / lat; r *= Math.sqrt(1 / lat); ex = sx * al + sz * sd; ez = sz * al - sx * sd;
      if (Math.hypot(ex - hx * r * .5, ez - hz * r * .5) <= r * .5 + .02) return t;
    } return 0;
  },
  // The last few centimetres are made up by the man, not the ball: he leans his run that way.
  lean(p, P, s, t) {
    const c = Math.cos(p.ma), n = Math.sin(p.ma); let ex = BX[t] - p.x - P.X[t] - s.b[1] * n - s.b[0] * c, ez = BZ[t] - p.z - P.Z[t] - s.b[1] * c + s.b[0] * n; const l = Math.hypot(ex, ez); P.bx = BX[t]; P.bz = BZ[t]; if (l < .02) return; const m = Math.max((l - .02) * .6, l - .2) / l; ex *= m; ez *= m; const fx = Math.sin(P.a), fz = Math.cos(P.a), al = ex * fx + ez * fz, mx = .25 * (1 - Math.pow(nc(P.v, 0, 6), .6)) * t * .1; { const o = clamp(al, -.07, mx) - al; ex += fx * o; ez += fz * o; }
    for (let i = 1; i < P.X.length; i++) { const u = Math.min(1, i / t), k = u * u * (3 - 2 * u); P.X[i] += ex * k; P.Z[i] += ez * k; }
  },
  // The frame the boot gets there. If the ball is not quite where he thought, some of the touch is lost.
  boot(p, P) {
    const b = this.b, l = Math.hypot(b.x - P.bx, b.z - P.bz); if (this.owner !== p || l > .4 || b.y > 1.1) return; const k = clamp(l / .4 - .001, 0, 1), miss = curve(curve(k, 1), .5), s = Math.sin(P.wa ?? p.face), c = Math.cos(P.wa ?? p.face);
    if (p.knock) { p.knock = 0; const v = Math.hypot(p.vx, p.vz) + 5.6; this.owner = null; p.cool = .3; b.vx = s * v; b.vz = c * v; b.vy = .8; this.last = p; p.ltT = this.t; this.emit('touch', { p, v }); return; }
    const V = this.control(p, P, P.ws, P.wa, 0, .7); b.vx = V[0] * (1 - miss) + b.vx * miss; b.vz = V[1] * (1 - miss) + b.vz * miss; b.vy = V[2] * (1 - miss); this.met(p, P.wa ?? p.face, Math.abs(P.s.ang) > 1);
  },
  met(p, wa, effort) { const b = this.b, v = Math.hypot(b.vx, b.vz), sp = Math.hypot(p.vx, p.vz), k = Math.max(0, 1 - 30 * Math.pow(Math.min(1, v / 10), .7) * .11 / Math.max(v * 2 * Math.PI * .11, .1)); b.sz = -b.vx / BR * k; b.sx = b.vz / BR * k; b.sy = 0; p.tc = 0; p.tT = 9; p.ltT = this.t; p.ballA = wa; if (sp > 1) this.emit('touch', { p, v: Math.min(v, sp + 2), effort: effort ? 1 : 0 }); },
  // Where to send it, and how hard. Mostly where his body is really going, partly where he would like to go.
  control(p, P, ws, wa, off, bias) {
    const b = this.b, n = P.X.length - 1, d = p.d, ea = P.a, idle = P.v < 1.8, want = wa ?? ea; if (idle) bias = 1; let over = ws < 4.2 || idle ? 0 : ws > 6 ? 1.2 : .6; over *= clamp(Math.min(Math.cos(wrap(p.ma - want)), Math.cos(wrap(ea - want))) * .5 + .5, 0, 1);
    const man = this.nearOpp(p, 1.5), v = clamp(ws, P.v, P.v + over), fuss = man ? (1 - nc(Math.hypot(man.x - p.x, man.z - p.z), .5, 1.5)) * (1 - at(d.com ?? d.dri) * .5 - at(d.bal_ ?? d.dri) * .3) * curve(Math.min(1, v / 8), .7) : 0, L = lead(v) + off + fuss * 1.2, T = again(v) * (p.close ? .45 : 1) * this.F.touch;
    const na = idle && wa !== null && ws > .3 ? want : ea, dx = Math.sin(ea) * bias + Math.sin(want) * (1 - bias), dz = Math.cos(ea) * bias + Math.cos(want) * (1 - bias), tx = P.x0 + P.X[n] + dx * v * T + Math.sin(na) * L - b.x, tz = P.z0 + P.Z[n] + dz * v * T + Math.cos(na) * L - b.z, D = Math.hypot(tx, tz) || .01, go = P.n - P.t + T + TOUCH;
    const pw = Math.pow(D / (go * (.38 + .02 * at(d.dri)) * 1.1), .7), fast = nc(v, 5, 7.2), k = pw * lerp(1, p.close ? 1.04 : 1.35 - at(d.dri) * .05, fast), err = (1.05 - at(d.dri) * p.q) * (.2 + .8 * fast) * (p.close ? .5 : 1), a = Math.atan2(tx, tz) + this.r.g() * err * .09, q = k * (1 + this.r.g() * err * .1);
    return [Math.sin(a) * q, Math.cos(a) * q, clamp(.1 + 1.5 * Math.pow(pw / 10, 1.6), 0, 1.5)];
  },
  wants(p) { const d = p.dirx !== undefined; return [d ? p.want : Math.min(p.want, Math.hypot(p.tx - p.x, p.tz - p.z) * 2.6), d ? Math.atan2(p.dirx, p.dirz) : Math.atan2(p.tx - p.x, p.tz - p.z)]; },
  // Whose ball it is, how long since he touched it, and what he does with it standing still.
  dribble(p, dt) {
    const b = this.b, sp = Math.hypot(p.vx, p.vz), dx = b.x - p.x, dz = b.z - p.z, d = Math.hypot(dx, dz); if (d > 2.9 || b.y > 1.5) { this.owner = null; return; } if (p.act && KICK[p.act.type] && !p.act.fired) { this.set_(p, dt); return; }
    p.tc = (p.fresh ? 9 : p.tc ?? 9) + dt; p.fresh = 0; const P = p.step; p.tT = P?.touch && !P.done ? p.tc + P.touch - P.t : p.tc + 9; p.touchT = clamp(p.tT - p.tc, 0, .5); const [ws] = this.wants(p);
    if (sp < 1.2 && d < 1 && (ws < .3 || p.shield) && Math.hypot(b.vx - p.vx, b.vz - p.vz) < 2.4) { const l = p.shield ? .5 : .38; if (sp > .25 || d > .5 || d < .24 || b.speed() > .25) { const q = Math.min(1, dt * 9); b.vx = lerp(b.vx, (p.x + Math.sin(p.face) * l - b.x) * 5 + p.vx, q); b.vz = lerp(b.vz, (p.z + Math.cos(p.face) * l - b.z) * 5 + p.vz, q); b.roll(); } }
  },
  // A touch right now, whatever his legs were doing: tricks, and a ball that arrives between two steps.
  now(p, ws, wa) { const v = Math.hypot(p.vx, p.vz); p.ma = v > 1 ? Math.atan2(p.vx, p.vz) : wa ?? p.face; const P = p.step = this.stepTo(p, best((BALL[cls(v)].length && Math.abs(wrap((wa ?? p.ma) - p.ma)) > .3 ? BALL : RUN)[cls(v)].filter(s => !s.far), v, wa === null ? 0 : wrap(wa - p.ma), ws), ws, wa); P.lx = p.vx; P.lz = p.vz; return P; },
  tap(p, ws, wa) { const b = this.b, V = this.control(p, this.now(p, ws, ws > .3 ? wa : null), ws, wa, 0, .5); b.vx = V[0]; b.vz = V[1]; b.vy = b.y > BR + .05 ? Math.min(b.vy, 0) : 0; this.met(p, wa, 0); },
  // The last step before a kick: the ball is stroked in beside the standing foot.
  set_(p, dt) { const b = this.b, l = Math.max(.03, p.act.contact - p.act.t), k = Math.min(1, dt / l * 1.6), x = p.x + Math.sin(p.face) * .45 + p.vx * l, z = p.z + Math.cos(p.face) * .45 + p.vz * l; let ux = (x - b.x) / l, uz = (z - b.z) / l; const u = Math.hypot(ux, uz), m = 9 + Math.hypot(p.vx, p.vz) * .5; if (u > m) { ux *= m / u; uz *= m / u; } b.vx = lerp(b.vx, ux, k); b.vz = lerp(b.vz, uz, k); b.roll(); if (b.vy > 0) b.vy = 0; },
  // First touch. What makes it hard: how fast it comes at him, how far he has to reach, being shoved, and an
  // opponent having played it only just now. What makes it easy: being good at it, and taking care over it.
  // A poor one runs further from the foot, sits up, or keeps going the way it was.
  trap(p, bs, H) {
    const b = this.b, F = this.F, [ws, wa] = this.wants(p), care = H?.care ? clamp((this.t - H.care) * 1.6 + .35, .35, 1) : 0, rel = Math.hypot(b.vx - p.vx, b.vz - p.vz), hb = b.y, d = Math.hypot(b.x - p.x - Math.sin(p.face) * .2, b.z - p.z - Math.cos(p.face) * .2), shove = clamp(1 - (this.t - (p.bumpT ?? -9)) * 2, 0, 1);
    const speed = Math.pow(nc(rel, 10, 50), 1.5) * 5, far = Math.pow(nc(d, .7, 1.3), 2) * 2, foe = this.last && this.last.team !== p.team && this.flight ? Math.pow(clamp(1 - (this.t - this.flight.t) / (1 - at(p.d.rea ?? p.d.def) * .5), 0, 1), .6) * 1.6 : 0, high = nc(hb, .45, 1.3) * .5, crowd = this.crowd(p); const ctl = (at(p.d.bal_ ?? p.d.dri) * .75 + at(p.d.com ?? p.d.dri) * .25) * p.q, k = (1 - ctl * .5) * (.5 + this.r() * .5) * (1 - .6 * care) * (F.fresh ? .8 : 1); if (H) H.care = 0;
    const off = clamp((shove * 2 + speed + far * 4 + foe + high + crowd) * k, 0, 1), up = clamp((shove + speed * 2 + far + foe * .6) * k, 0, 1), keep = clamp(foe * .1, 0, .9) * k, side = this.footFor(p, b), idle = p.shield || ws < .6; this.own(p); p.fresh = 0; this.emit('trap', { p, v: bs, heavy: off > .5 }); if (!p.act && bs > 3.5) this.setAct(p, { type: 'touch', dur: .32, contact: .05, lock: .02, slow: care ? .6 : .94, hb, side, fired: 1 });
    const P = this.now(p, idle ? 0 : ws, idle ? null : wa), V = this.control(p, P, idle ? 0 : ws, idle ? null : wa, off * (idle ? .6 : 1), this.humanOf(p) ? .3 : .55), a = this.r.g() * off * .3, c = Math.cos(a), s = Math.sin(a), vx = b.vx, vz = b.vz; b.vx = (V[0] * c + V[1] * s) * (1 - keep) + vx * keep; b.vz = (V[1] * c - V[0] * s) * (1 - keep) + vz * keep; p.trT = this.t; p.trA = idle ? null : wa; b.vy = hb > .5 ? -.6 : (V[2] + up * 2.2) * (1 - keep); this.met(p, wa, 0); if (off > .85 && up > .6) { this.owner = null; p.cool = .2; this.recv = p; }
  },
  // Where should it go? A man who wins the ball, blocks a shot or saves one tries to put it somewhere useful:
  // to his own side, into space, or out of play, but not back to them. How well depends on the man and the mode.
  tidy(p, a, v, spread, skill, out) {
    const k = this.F.tidy * (.55 + .45 * skill); if (this.r() > k + .12) return a; const b = this.b, D = clamp(v * v / (2 * slow(v * .7)), 3, 14); let best = a, bs = -1e9;
    for (let i = -4; i <= 4; i++) { const g = a + i / 4 * spread, x = b.x + Math.sin(g) * D, z = b.z + Math.cos(g) * D; let foe = 9, mate = 9; for (const q of this.all) { if (q.off || q === p) continue; const t = clamp(((q.x - b.x) * Math.sin(g) + (q.z - b.z) * Math.cos(g)), 0, D), e = Math.hypot(q.x - b.x - Math.sin(g) * t, q.z - b.z - Math.cos(g) * t) * .7 + Math.hypot(q.x - x, q.z - z) * .3; if (q.team === p.team) mate = Math.min(mate, e); else foe = Math.min(foe, e); } const gone = Math.abs(z) > HW || Math.abs(x) > HL, s = Math.min(foe, 6) * 1.2 - Math.min(mate, 7) * .8 + (gone ? out ?? -2 : 0) - Math.abs(i) * .22 - (x * -this.dir[p.team] > HL - 12 && Math.abs(z) < 9 && !gone ? 3 : 0); if (s > bs) { bs = s; best = g; } }
    return a + wrap(best - a) * (.6 + .4 * k);
  },
};
