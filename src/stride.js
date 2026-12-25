// The running you see is the running that is happening. The match plans every step from the clips of Google
// Research Football (body.js, touch.js); here the same clip is played for it, over the same hundredths of a
// second, with its touch on the ball when the ball is touched. Between filmed steps the legs run on a loop of
// the engine's own footfalls, mixed by pace and by how far the body is turned from the way it is going, which
// is how the engine makes its running too. Walking pace, which it has no clips for, is motion capture.
import { clamp, wrap, sst } from './util.js'; import { STEPS } from './steps.js';
const LAP = .48, Q = Math.PI / 4; let CL, K, LAG = 0, T0, T1, T2; const TURN = Object.fromEntries(STEPS.map(s => [s.id, s.a]));
// Quick turns with the ball that the engine never filmed use the nearest one it did.
const CUT = [[.6, 'ballcontrol/walk/045'], [1.2, 'ballcontrol/walk/045_decel_decel'], [2, 'ballcontrol/walk/090_decel_decel'], [4, 'ballcontrol/walk/135_decel_decel']];
const yawOf = (q) => { const k = K.IX.hips * 4; return wrap(2 * Math.atan2(q[k + 1], q[k + 3])); };
const turn = (P, a) => P.rot('hips', 0, a, 0);
const LEGS = ['thighL', 'thighR', 'shinL', 'shinR'];
const apart = (a, b) => { let d = 0; for (const n of LEGS) { const k = K.IX[n] * 4; d += 1 - Math.abs(a[k] * b[k] + a[k + 1] * b[k + 1] + a[k + 2] * b[k + 2] + a[k + 3] * b[k + 3]); } return d; };
const pose = (c, f, w = 1) => { const P = new K.Pose(); P.add(c, f, w); P.norm(); return P; };
const mod = (x) => ((x % 1) + 1) % 1;
export class Stride {
  static setup(clips, kit) {
    CL = clips; K = kit; T0 = new K.Pose(); T1 = new K.Pose(); T2 = new K.Pose(); const loops = ['r_drib', 'r_walk', 'r_sprint'].map(n => CL[n]), at = loops.map(c => Array.from({ length: c.n }, (_, i) => pose(c, i).q));
    // where in the loop a clip starts and ends, so that the next step begins on the other foot
    const where = (q) => { let b = 9, r = 0; for (const L of at) L.forEach((p, i) => { const d = apart(q, p); if (d < b) { b = d; r = i / L.length; } }); return r; };
    for (const k in CL) if (k.startsWith('s_')) { const c = CL[k]; c.p0 = where(pose(c, 0).q); c.p1 = where(pose(c, c.n - 1).q); }
    // and how far the walk is out of step with the run
    const W = CL.walk, n = 48; let b = 9e9; for (let o = 0; o < n; o++) { let d = 0; for (let i = 0; i < n; i++) d += apart(pose(CL.r_drib, i / n * CL.r_drib.n).q, pose(W, (i + o) / n * W.n).q); if (d < b) { b = d; LAG = o / n; } }
  }
  constructor(an) { this.ph = an.seed % 1; this.yaw = 0; this.side = 1; this.fast = 0; this.film = null; this.last = null; this.D = new Float32Array(K ? K.NB * 4 : 84); this.dh = 0; this.dw = 0; }
  get lag() { return LAG; }
  // How much of each walking clip, and one tick of the clock both kinds of legs run on.
  walk(vf, vs, sp, dt) {
    this.vf = vf; this.vs = vs; this.sp = sp; this.fast = sst(1.9, 3.1, sp); const F = Math.max(0, vf), B = Math.max(0, -vf), s = sp || 1, f = F / s, b = B / s, l = Math.max(0, 1 - f - b), t = f * f + b * b + l * l || 1, W = { walk: (sp > .01 ? f * f : 1) / t, back: b * b / t, left: 0, right: 0 }; W[vs > 0 ? 'left' : 'right'] = l * l / t;
    let L = 0; for (const q in W) L += W[q] * CL[q].speed * CL[q].dur; const slow = clamp(sp / Math.max(L, .5), 0, 2.35), quick = Math.pow(Math.max(sp, 7) / 7, .7) / LAP; this.ph = mod(this.ph + (slow + (quick - slow) * this.fast) * dt); return W;
  }
  // Lays the run over P, which is standing or walking.
  run(P, s, dt) {
    const S = s.step, was = this.film; let jolt = 0; if (S !== this.ref) { this.leave(); this.ref = S; this.film = S ? this.pick(S, s) : null; if (this.film || was) jolt = 1; }
    const F = this.film; let yaw = 0;
    if (F) { const t = clamp(S.t - (s.late || 0), 0, S.n), c = F.c, u = t / S.n, ct = c.touch > .03 && S.touch > .03 && S.touch < S.n - .03 ? (t < S.touch ? t / S.touch * c.touch : c.touch + (t - S.touch) / (S.n - S.touch) * (c.dur - c.touch)) : u * c.dur; F.u = u; T0.clear(); T0.add(c, ct / c.fd, 1); T0.norm(); if (F.m) K.flip(T0); turn(T0, wrap(S.a0 - s.face) + F.more * u); P.mix(T0, 1); yaw = yawOf(P.q); }
    else if (this.fast > .001) jolt |= this.loop(P, s); else this.yaw *= .8;
    // Going from one clip to another, the difference is let go over a few frames instead of all at once.
    if (jolt && this.last) { const q = P.q, l = this.last, D = this.D; for (let k = 0; k < q.length; k += 4) { const ax = l[k], ay = l[k + 1], az = l[k + 2], aw = l[k + 3], bx = -q[k], by = -q[k + 1], bz = -q[k + 2], bw = q[k + 3]; let w = aw * bw - ax * bx - ay * by - az * bz; const g = w < 0 ? -1 : 1; D[k] = g * (aw * bx + ax * bw + ay * bz - az * by); D[k + 1] = g * (aw * by - ax * bz + ay * bw + az * bx); D[k + 2] = g * (aw * bz + ax * by - ay * bx + az * bw); D[k + 3] = g * w; } this.dh = this.lh - P.h[1]; this.dw = 1; }
    if (this.dw > 0) { const w = sst(0, 1, this.dw), q = P.q, D = this.D; for (let k = 0; k < q.length; k += 4) { let x = D[k] * w, y = D[k + 1] * w, z = D[k + 2] * w, r = D[k + 3] * w + 1 - w; const l = Math.hypot(x, y, z, r) || 1; x /= l; y /= l; z /= l; r /= l; const bx = q[k], by = q[k + 1], bz = q[k + 2], bw = q[k + 3]; q[k] = r * bx + x * bw + y * bz - z * by; q[k + 1] = r * by - x * bz + y * bw + z * bx; q[k + 2] = r * bz + x * by - y * bx + z * bw; q[k + 3] = r * bw - x * bx - y * by - z * bz; } P.h[1] += this.dh * w; this.dw -= dt / .17; }
    this.last = this.last || new Float32Array(P.q.length); this.last.set(P.q); this.lh = P.h[1]; if (F) this.yaw = yaw;
  }
  // The clip this step was planned from, or none if it is one of the engine's joined-up ones.
  pick(S, s) {
    const T = S.s, cut = T.cut || T.id === 'auto' && S.touch; let id = T.id; if (id === 'auto') { const a = Math.abs(T.ang); if (!cut || a < .3) return null; id = CUT.find(c => a < c[0])[1]; } const c = CL['s_' + id]; if (!c || Math.abs(wrap(S.a0 - s.face)) > .9) return null;
    const near = (p) => Math.abs(mod(p - this.ph + .5) - .5); let m = cut ? T.ang < 0 !== TURN[id] < 0 : !!T.m; if (Math.abs(T.ang) < .1 && Math.abs(T.a || 0) < .1) m = near(c.p0 + .5) < near(c.p0); return { c, m, u: 0, more: (S.cap || 0) + (cut ? T.ang - TURN[id] * (m ? -1 : 1) : 0) };
  }
  // Pick the loop up on the foot the last clip left off on.
  leave() { const F = this.film; if (!F) return; const o = F.m ? .5 : 0, a = F.c.p0 + o, b = a + F.c.dur / LAP, e = b + mod(F.c.p1 + o - b + .5) - .5; this.ph = mod(a + (e - a) * F.u); }
  loop(P, s) {
    const f = Math.atan2(this.vs, this.vf), x = Math.abs(f), sd = f < 0 ? -1 : 1; let jolt = 0; if (sd !== this.side && (x < 2.75 || this.fast < .05)) { if (x > .3) jolt = 1; this.side = sd; } const a = sst(3.5, 5.1, this.sp), b = sst(5.3, 7, this.sp), on = sst(.18, .72, x), back = sst(1.35, 1.8, x), n = CL.r_drib.n, ph = this.ph;
    T1.clear(); T1.add(CL.r_drib, ph * n, 1 - a); T1.add(CL.r_walk, ph * n, a * (1 - b)); T1.add(CL.r_sprint, ph * n, a * b); T1.norm();
    if (on > .001) { const m = this.side < 0, h = (m ? ph + .5 : ph) * n; T2.clear(); T2.add(CL.r_drib45, h, (1 - back) * (1 - a)); T2.add(CL.r_walk45, h, (1 - back) * a); T2.add(CL.r_drib135, h, back); T2.norm(); if (m) K.flip(T2); T1.mix(T2, on); }
    // the legs go where he is going; what is left between hips and shoulders is a twist at the waist
    const g = this.side < 0 && f > 0 ? f - 2 * Math.PI : this.side > 0 && f < 0 ? f + 2 * Math.PI : f, r = clamp(-g + this.side * on * (Q + back * 2 * Q), -.9, .9); turn(T1, f); T1.rot('spine', 0, r * .45, 0); T1.rot('chest', 0, r * .4, 0); P.mix(T1, this.fast); this.yaw = -r * .15 * this.fast; return jolt;
  }
}
