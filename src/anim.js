// Skeletal animation: motion captured clips blended by movement, with hand authored kicks,
// tackles and saves on top. Poses are local quaternions; the result is world skin matrices.
import { choose, clipTime, prepare, lowAt, bump } from './moves.js';
const NB = 21, IX = {}; let PAR, REST, OFF, CL;
export function initAnim(pack) { PAR = pack.rig.parent; REST = pack.rig.pos; CL = pack.clips; pack.rig.bones.forEach((b, i) => IX[b] = i); OFF = REST.map((p, i) => PAR[i] < 0 ? [0, 0, 0] : [p[0] - REST[PAR[i]][0], p[1] - REST[PAR[i]][1], p[2] - REST[PAR[i]][2]]); setup(); }
export const bones = IX; export const clips = () => CL;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x, sst = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
export class Pose {
  constructor() { this.q = new Float32Array(NB * 4); this.h = new Float32Array(3); this.clear(); }
  clear() { this.q.fill(0); this.h.fill(0); this.w = 0; }
  add(c, t, w) { // accumulate a clip at frame t (float), weight w
    if (w <= .001) return; const n = c.n; let a = Math.floor(t), f = t - a, b = a + 1; if (c.loop) { a = ((a % n) + n) % n; b = (a + 1) % n; } else { a = clamp(a, 0, n - 1); b = clamp(b, 0, n - 1); }
    const Q = c.q, o = this.q; for (let i = 0; i < NB; i++) {
      const A = (a * NB + i) * 4, B = (b * NB + i) * 4, k = i * 4; let x = Q[A] + (Q[B] - Q[A]) * f, y = Q[A + 1] + (Q[B + 1] - Q[A + 1]) * f, z = Q[A + 2] + (Q[B + 2] - Q[A + 2]) * f, s = Q[A + 3] + (Q[B + 3] - Q[A + 3]) * f;
      const g = (o[k] * x + o[k + 1] * y + o[k + 2] * z + o[k + 3] * s) < 0 ? -w : w; o[k] += x * g; o[k + 1] += y * g; o[k + 2] += z * g; o[k + 3] += s * g;
    }
    for (let j = 0; j < 3; j++) this.h[j] += (c.h[a * 3 + j] + (c.h[b * 3 + j] - c.h[a * 3 + j]) * f) * w; this.w += w;
  }
  norm() { const q = this.q; for (let k = 0; k < NB * 4; k += 4) { const l = Math.hypot(q[k], q[k + 1], q[k + 2], q[k + 3]) || 1; q[k] /= l; q[k + 1] /= l; q[k + 2] /= l; q[k + 3] /= l; } if (this.w > 0) for (let j = 0; j < 3; j++) this.h[j] /= this.w; this.w = 1; }
  mix(P, w, mask) { if (w <= .001) return; const a = this.q, b = P.q; for (let i = 0; i < NB; i++) { const k = i * 4, m = w * (mask ? mask[i] : 1); if (!m) continue; const s = (a[k] * b[k] + a[k + 1] * b[k + 1] + a[k + 2] * b[k + 2] + a[k + 3] * b[k + 3]) < 0 ? -m : m; for (let j = 0; j < 4; j++) a[k + j] = a[k + j] * (1 - m) + b[k + j] * s; const l = Math.hypot(a[k], a[k + 1], a[k + 2], a[k + 3]) || 1; for (let j = 0; j < 4; j++) a[k + j] /= l; } const m = w * (mask ? mask[0] : 1); for (let j = 0; j < 3; j++) this.h[j] += (P.h[j] - this.h[j]) * m; }
  // rotate a bone in its parent's frame: pitch x (+ = forward swing of the limb is negative x), yaw y, roll z
  rot(b, x, y, z, w = 1) { const k = IX[b] * 4, q = this.q; const e = eul(x * w, y * w, z * w); const [ax, ay, az, aw] = e, bx = q[k], by = q[k + 1], bz = q[k + 2], bw = q[k + 3]; q[k] = aw * bx + ax * bw + ay * bz - az * by; q[k + 1] = aw * by - ax * bz + ay * bw + az * bx; q[k + 2] = aw * bz + ax * by - ay * bx + az * bw; q[k + 3] = aw * bw - ax * bx - ay * by - az * bz; }
  set(b, x, y, z, w = 1) { const k = IX[b] * 4, q = this.q, e = eul(x, y, z); const s = (q[k] * e[0] + q[k + 1] * e[1] + q[k + 2] * e[2] + q[k + 3] * e[3]) < 0 ? -w : w; for (let j = 0; j < 4; j++) q[k + j] = q[k + j] * (1 - w) + e[j] * s; const l = Math.hypot(q[k], q[k + 1], q[k + 2], q[k + 3]) || 1; for (let j = 0; j < 4; j++) q[k + j] /= l; }
}
function eul(x, y, z) { const c1 = Math.cos(x / 2), c2 = Math.cos(y / 2), c3 = Math.cos(z / 2), s1 = Math.sin(x / 2), s2 = Math.sin(y / 2), s3 = Math.sin(z / 2); return [s1 * c2 * c3 + c1 * s2 * s3, c1 * s2 * c3 - s1 * c2 * s3, c1 * c2 * s3 + s1 * s2 * c3, c1 * c2 * c3 - s1 * s2 * s3]; }
// Kick keyframes: [time, thigh pitch, thigh out, thigh twist, knee, support knee, lean x, torso twist, opp arm lift, opp arm fwd] ; contact at t=0
const KICKS = {
  pass: [[-.22, .55, .1, -.35, .75, .12, .05, -.18, .35, -.2], [-.06, .15, .12, -.75, .7, .3, .06, -.05, .55, .2], [0, -.35, .1, -.9, .32, .32, .04, .12, .5, .45], [.12, -.8, .02, -.75, .25, .2, 0, .3, .35, .5], [.34, -.2, 0, -.1, .3, .1, 0, .08, .1, .1]],
  shot: [[-.26, .95, .22, .05, 1.35, .15, -.05, -.45, 1.0, -.45], [-.1, .75, .3, 0, 1.75, .45, .02, -.4, 1.25, -.3], [0, -.25, .3, -.1, .45, .5, .14, .1, 1.05, .45], [.1, -1.25, .12, -.1, .08, .32, .2, .45, .7, .8], [.24, -1.45, -.05, 0, .3, .15, .16, .5, .5, .75], [.46, -.3, 0, 0, .4, .1, .05, .15, .15, .2]],
  lob: [[-.26, .75, .2, 0, 1.2, .15, -.08, -.35, .9, -.3], [-.1, .55, .28, -.15, 1.45, .4, -.1, -.3, 1.1, -.1], [0, -.35, .28, -.35, .35, .45, -.16, .1, 1.0, .4], [.14, -1.35, .15, -.35, .15, .3, -.2, .4, .8, .75], [.42, -.3, 0, 0, .3, .1, -.04, .1, .2, .2]],
  touch: [[-.1, .15, .1, -.3, .5, .15, .04, 0, .3, 0], [0, -.35, .1, -.6, .4, .2, .04, .05, .35, .2], [.22, 0, 0, 0, .2, .1, 0, 0, .1, 0]],
  poke: [[-.14, .2, .05, 0, .5, .3, .15, -.1, .5, 0], [0, -1.05, .1, -.1, .12, .75, .28, .2, .6, .5], [.14, -1.0, .1, -.1, .2, .7, .26, .2, .55, .4], [.4, 0, 0, 0, .2, .1, .04, 0, .1, 0]],
};
// both hands on the ball at a given height, solved from the rig: [hand height, upper arm x y z, elbow]
const HANDS = [[.8, -.32, -.1, -.82, -.05], [1.12, .24, -1.16, -.1, -.72], [1.4, -.69, -1.1, -.26, -.58], [1.85, -2.28, -.25, -.82, -.05], [2.2, -2.61, -.09, -.83, -.05]], TB = [-3.1, -.35, -.82, -.05], TF = [-2.11, -.37, -.77, -.05];
const hands = (P, q, w) => { for (const [s, g] of [['L', 1], ['R', -1]]) { P.set('uarm' + s, q[0], g * q[1], g * q[2], w); P.set('farm' + s, q[3], 0, 0, w); P.set('clav' + s, 0, 0, 0, w); } };
const handsAt = (P, h, w) => { let i = 0; while (i < 3 && h > HANDS[i + 1][0]) i++; const a = HANDS[i], b = HANDS[i + 1], f = clamp((h - a[0]) / (b[0] - a[0]), 0, 1); hands(P, [1, 2, 3, 4].map(j => a[j] + (b[j] - a[j]) * f), w); };
const smp = (K, t, o) => { const n = K.length; if (t <= K[0][0]) { for (let i = 1; i < 10; i++)o[i] = K[0][i]; return; } for (let i = 1; i < n; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i], u = (t - a[0]) / (b[0] - a[0]), s = i === 1 || i === n - 1 ? u * u * (3 - 2 * u) : u; for (let j = 1; j < 10; j++)o[j] = a[j] + (b[j] - a[j]) * s; return; } for (let j = 1; j < 10; j++)o[j] = K[n - 1][j]; };
const kv = new Float32Array(10), P2 = new Pose(), UP = {}; let upMask, armMask;
const TMPR = new Float32Array(NB * 9), TMPP = new Float32Array(NB * 3);
const qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qc = (a) => [-a[0], -a[1], -a[2], a[3]], qv = (q, v) => { const [x, y, z, w] = q, a = 2 * (y * v[2] - z * v[1]), b = 2 * (z * v[0] - x * v[2]), c = 2 * (x * v[1] - y * v[0]); return [v[0] + w * a + y * c - z * b, v[1] + w * b + z * a - x * c, v[2] + w * c + x * b - y * a]; };
const len = (v) => Math.hypot(v[0], v[1], v[2]), sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const getq = (P, b) => { const k = IX[b] * 4; return [P.q[k], P.q[k + 1], P.q[k + 2], P.q[k + 3]]; }, putq = (P, b, q) => { const k = IX[b] * 4, l = Math.hypot(q[0], q[1], q[2], q[3]) || 1; for (let j = 0; j < 4; j++) P.q[k + j] = q[j] / l; };
const leg = (P, g) => { const qh = getq(P, 'hips'), hip = add([P.h[0], P.h[1], P.h[2]], qv(qh, OFF[IX['thigh' + g]])), qt = qm(qh, getq(P, 'thigh' + g)), knee = add(hip, qv(qt, OFF[IX['shin' + g]])), qs = qm(qt, getq(P, 'shin' + g)), foot = add(knee, qv(qs, OFF[IX['foot' + g]])); return { qh, hip, qt, knee, qs, foot }; };
// Bend one leg so that the ankle lands on a spot (body space), keeping the way the boot points.
const reachTo = (P, g, T) => {
  let L = leg(P, g); const qf = qm(L.qs, getq(P, 'foot' + g)), a = len(OFF[IX['shin' + g]]), b = len(OFF[IX['foot' + g]]);
  for (let i = 0; i < 2; i++) { const d = Math.min(len(sub(T, L.hip)), (a + b) * .996), u = sub(L.knee, L.hip), v = sub(L.foot, L.knee), now = Math.acos(clamp((u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (a * b), -1, 1)), want = Math.acos(clamp((d * d - a * a - b * b) / (2 * a * b), -1, 1)); P.rot('shin' + g, want - now, 0, 0); L = leg(P, g); }
  const f = sub(L.foot, L.hip), t = sub(T, L.hip), lf = len(f), lt = len(t) || 1; let q = [(f[1] * t[2] - f[2] * t[1]) / lf / lt, (f[2] * t[0] - f[0] * t[2]) / lf / lt, (f[0] * t[1] - f[1] * t[0]) / lf / lt, 1 + (f[0] * t[0] + f[1] * t[1] + f[2] * t[2]) / lf / lt]; const l = Math.hypot(...q) || 1; q = q.map(x => x / l);
  putq(P, 'thigh' + g, qm(qc(L.qh), qm(q, L.qt))); L = leg(P, g); putq(P, 'foot' + g, qm(qc(L.qs), qf));
};
// Arms measured from hanging straight down, whatever way the body was modelled standing.
const AL = {}; const turn = (a, b) => { const l = len(a) * len(b), q = [(a[1] * b[2] - a[2] * b[1]) / l, (a[2] * b[0] - a[0] * b[2]) / l, (a[0] * b[1] - a[1] * b[0]) / l, 1 + (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / l], m = Math.hypot(...q) || 1; return q.map(x => x / m); };
const blendq = (P, b, e, w) => { const q = getq(P, b), s = (q[0] * e[0] + q[1] * e[1] + q[2] * e[2] + q[3] * e[3]) < 0 ? -w : w; putq(P, b, q.map((x, j) => x * (1 - w) + e[j] * s)); };
const arm = (P, g, pitch, out, twist, elbow, w = 1) => { const m = g === 'L' ? 1 : -1, u = eul(pitch, m * twist, m * out); blendq(P, 'clav' + g, [0, 0, 0, 1], w); blendq(P, 'uarm' + g, qm(u, AL['uarm' + g]), w); blendq(P, 'farm' + g, qm(qc(AL['uarm' + g]), qm(eul(elbow, 0, 0), AL['farm' + g])), w); blendq(P, 'hand' + g, [0, 0, 0, 1], w * .7); };
const SWP = []; function setup() {
  for (const g of ['L', 'R']) { AL['uarm' + g] = turn(OFF[IX['farm' + g]], [0, -1, 0]); AL['farm' + g] = turn(OFF[IX['hand' + g]], [0, -1, 0]); }
  for (const b in IX) SWP[IX[b]] = b.length > 1 && /[LR]$/.test(b) ? IX[b.slice(0, -1) + (b.endsWith('L') ? 'R' : 'L')] : IX[b];
  prepare(CL, (c) => { const o = new Float32Array(c.n), T = new Pose(); for (let f = 0; f < c.n; f++) { T.clear(); T.add(c, f, 1); T.norm(); o[f] = Math.min(leg(T, 'L').foot[1], leg(T, 'R').foot[1]) - REST[IX.footL][1]; } return o; });
}
const flip = (P) => { const q = P.q, o = flip.o = flip.o || new Float32Array(NB * 4); o.set(q); P.h[0] *= -1; for (let i = 0; i < NB; i++) { const a = i * 4, b = SWP[i] * 4; q[a] = o[b]; q[a + 1] = -o[b + 1]; q[a + 2] = -o[b + 2]; q[a + 3] = o[b + 3]; } };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], axq = (a, t) => { const l = len(a) || 1, s = Math.sin(t / 2) / l; return [a[0] * s, a[1] * s, a[2] * s, Math.cos(t / 2)]; };
// Lead a hand to a spot (body space): bend at the elbow until the distance is right, then swing the arm.
const handTo = (P, g, T, w, most = .6) => {
  if (w < .01) return; const chain = () => { let q = getq(P, 'hips'), p = [P.h[0], P.h[1], P.h[2]]; for (const b of ['spine', 'chest', 'clav' + g]) { p = add(p, qv(q, OFF[IX[b]])); q = qm(q, getq(P, b)); } const sh = add(p, qv(q, OFF[IX['uarm' + g]])), qu = qm(q, getq(P, 'uarm' + g)), el = add(sh, qv(qu, OFF[IX['farm' + g]])), qf = qm(qu, getq(P, 'farm' + g)), ha = add(el, qv(qf, OFF[IX['hand' + g]])); return { qc: q, sh, qu, el, qf, ha }; };
  let c = chain(), dv = sub(T, c.ha); const dl = len(dv); if (dl > most) dv = dv.map(x => x * most / dl); const G = add(c.ha, dv.map(x => x * w)), a = len(OFF[IX['farm' + g]]), b = len(OFF[IX['hand' + g]]);
  const d = clamp(len(sub(G, c.sh)), .15, (a + b) * .99), u = sub(c.el, c.sh), v = sub(c.ha, c.el), now = Math.acos(clamp((u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (a * b), -1, 1)), want = Math.acos(clamp((d * d - a * a - b * b) / (2 * a * b), -1, 1)); let ax = cross(u, v); if (len(ax) < 1e-3) ax = qv(c.qu, [-1, 0, 0]);
  putq(P, 'farm' + g, qm(qc(c.qu), qm(axq(ax, want - now), c.qf))); c = chain(); putq(P, 'uarm' + g, qm(qc(c.qc), qm(turn(sub(c.ha, c.sh), sub(G, c.sh)), c.qu)));
};
export class Animator {
  constructor(seed) { this.ph = seed % 1; this.idle = seed * 97 % 90; this.P = new Pose(); this.w = {}; this.lx = 0; this.lz = 0; this.vf = 0; this.vs = 0; this.look = [0, 0]; this.act = 0; this.seed = seed; if (!upMask) { upMask = new Float32Array(NB); armMask = new Float32Array(NB); for (const b of ['spine', 'chest', 'neck', 'head', 'clavL', 'clavR', 'uarmL', 'uarmR', 'farmL', 'farmR', 'handL', 'handR']) upMask[IX[b]] = 1; for (const b of ['clavL', 'clavR', 'uarmL', 'uarmR', 'farmL', 'farmR', 'handL', 'handR']) armMask[IX[b]] = 1; } }
  // s: {x,y,z,face,vx,vz,stance,action:{type,t,dur,side,...},lookX,lookZ,scale,tired}
  update(s, dt) {
    const P = this.P, c = Math.cos(s.face), n = Math.sin(s.face); const vf = s.vx * n + s.vz * c, vs = s.vx * c - s.vz * n, k = 1 - Math.exp(-dt * 12);
    const af = (vf - this.pvf || 0) / Math.max(dt, .001), as = (vs - this.pvs || 0) / Math.max(dt, .001); this.pvf = vf; this.pvs = vs;
    this.vf += (vf - this.vf) * k; this.vs += (vs - this.vs) * k; const sp = Math.hypot(this.vf, this.vs), F = Math.max(0, this.vf), Bk = Math.max(0, -this.vf), S = Math.abs(this.vs);
    // blend weights
    const mv = sst(.12, .8, sp), dirF = sp > .01 ? F / sp : 1, dirB = sp > .01 ? Bk / sp : 0, dirS = Math.max(0, 1 - dirF - dirB); let W = { walk: 0, jog: 0, run: 0, sprint: 0, back: 0, left: 0, right: 0 };
    const v = sp; let a; if (v < 1.5) W.walk = 1; else if (v < 3) { a = (v - 1.5) / 1.5; W.walk = 1 - a; W.jog = a; } else if (v < 4.8) { a = (v - 3) / 1.8; W.jog = 1 - a; W.run = a; } else { a = Math.min(1, (v - 4.8) / 2.0); W.run = 1 - a; W.sprint = a; }
    const tot = dirF * dirF + dirB * dirB + dirS * dirS || 1, wf = dirF * dirF / tot, wb = dirB * dirB / tot, ws = dirS * dirS / tot; for (const q of ['walk', 'jog', 'run', 'sprint']) W[q] *= wf; W.back = wb; W[this.vs > 0 ? 'left' : 'right'] = ws;
    let stride = 0; for (const q in W) stride += W[q] * CL[q].speed * CL[q].dur; const rate = clamp(sp / Math.max(stride, .5), 0, 2.35); this.ph = (this.ph + rate * dt) % 1; this.idle += dt * 30 * .8;
    P.clear(); const idl = 1 - mv, stn = clamp(s.stance || 0, 0, 1); const pp = (c) => { const L = c.n - 1, t = this.idle % (2 * L); return t > L ? 2 * L - t : t; };
    P.add(CL.idle, pp(CL.idle), idl * (1 - stn)); P.add(CL.stance, pp(CL.stance), idl * stn); for (const q in W) P.add(CL[q], this.ph * CL[q].n, W[q] * mv); P.norm(); { const a = .10 * idl * (1 - stn) - .04; P.rot('uarmL', 0, 0, -a); P.rot('uarmR', 0, 0, a); P.rot('clavL', 0, 0, -.13); P.rot('clavR', 0, 0, .13); }
    { // Arms: hang loose when standing, and drive against the legs when running (the clips keep both hands in front).
      const st = idl * (1 - stn) * .9, br = Math.sin(this.idle * .05) * .03, e = this.seed % .1; if (st > .01) { arm(P, 'L', .05 + br, .13 + e, .1, -.28 - e - br, st); arm(P, 'R', .05 - br, .13 + e, .1, -.28 - e + br, st); }
      const dr = sst(2.6, 6.5, F) * .9; if (dr > .01) { const q = P.q, th = (b) => { const k = IX[b] * 4; return clamp(2 * Math.atan2(q[k], q[k + 3]), -1.6, 1.2); }, d = clamp((th('thighL') - th('thighR')) * .62, -.95, .95), pw = .55 + .45 * sst(4, 8, F); for (const [b, g] of [['L', 1], ['R', -1]]) { const w = -d * g * pw; arm(P, b, .22 + w * 1.05, .14 + Math.max(0, w) * .12, -.12 - Math.max(0, -w) * .35, -1.35 + w * .45, dr); } P.rot('chest', 0, d * .16 * dr, 0); P.rot('hips', 0, -d * .07 * dr, 0); } }
    // weight and balance: lean into acceleration and turns
    const tl = clamp(as * .026 * mv, -.36, .36), tf = clamp(af * .026, -.24, .26) + (sp > 5 ? .05 : 0); this.lz += (tl - this.lz) * k * .42; this.lx += (tf - this.lx) * k * .42; P.rot('hips', this.lx * .7, 0, -this.lz); P.rot('chest', this.lx * .4, 0, this.lz * .45);
    if (s.jockey) { const j = s.jockey; P.rot('uarmL', 0, 0, .25 * j); P.rot('uarmR', 0, 0, -.25 * j); P.h[1] -= .06 * j; P.rot('thighL', -.28 * j, 0, .06 * j); P.rot('thighR', -.28 * j, 0, -.06 * j); P.rot('shinL', .5 * j, 0, 0); P.rot('shinR', .5 * j, 0, 0); P.rot('spine', .16 * j, 0, 0); }
    if (s.shield) { P.rot('uarmL', 0, 0, .5 * s.shield); P.rot('uarmR', 0, 0, -.5 * s.shield); P.h[1] -= .05 * s.shield; }
    if (s.tired > .5 && sp < .6) { const q = (s.tired - .5) * 2; P.rot('spine', .35 * q, 0, 0); P.rot('chest', .2 * q, 0, 0); }
    if (s.hold) handsAt(P, 1.12, s.hold);
    if (!this.layers(P, s, dt)) this.action(P, s, dt);
    this.plant(P, s, dt); this.meet(P, s);
    // eyes on the ball
    if (s.lookX !== undefined && !(s.action && s.action.noLook)) { const dx = s.lookX - s.x, dz = s.lookZ - s.z; let y = Math.atan2(dx, dz) - s.face; while (y > Math.PI) y -= 2 * Math.PI; while (y < -Math.PI) y += 2 * Math.PI; const d = Math.hypot(dx, dz); const ty = Math.abs(y) > 2.2 ? 0 : clamp(y, -1.15, 1.15), tp = d < 6 ? clamp((6 - d) * .09, 0, .42) - clamp((s.lookY || 0) * .24, 0, .6) : -clamp((s.lookY || 0) * .025, 0, .4); this.look[0] += (ty - this.look[0]) * k * .5; this.look[1] += (tp - this.look[1]) * k * .5; P.rot('neck', this.look[1] * .4, this.look[0] * .4, 0); P.rot('head', this.look[1] * .6, this.look[0] * .45, 0); P.rot('chest', 0, this.look[0] * .15, 0); }
  }
  // Filmed-style movements are laid over the running, and fade out over whatever comes next.
  layers(P, s, dt) {
    const A = s.action; if (A !== this.ref) { if (this.lay && this.lay.w > .02) this.old = this.lay; this.lay = null; this.ref = A; if (A) { const l = choose(A, s, CL, this.seed % 1); if (l) { l.w = 0; l.A = A; l.t = A.t; this.lay = l; } } }
    const put = (l, w) => { const A = l.A, c = l.c; let ct = Math.min(clipTime(l, l.t, A), c.dur); P2.clear(); P2.add(c, ct / c.fd, 1); let h = 0; if (l.drop) h = -Math.max(0, lowAt(c, ct)); if (l.up) { const g = sst(A.dur - l.up.dur - .22, A.dur - l.up.dur + .04, l.t); if (g > 0) { P2.norm(); const P3 = this.P3 = this.P3 || new Pose(); P3.clear(); P3.add(l.up, clamp((l.t - (A.dur - l.up.dur)) / l.up.fd, 0, l.up.n - 1), 1); P3.norm(); P2.mix(P3, g); } }
      P2.norm(); if (l.m) flip(P2); if (l.lift) h += clamp((A.h || 1) - (c.ball ? c.ball[1] : 1), -.25, .5) * bump(l.t, l.k, .25, .3) - (l === this.lay ? (s.y || 0) / (s.scale || 1) : 0); P2.h[1] += h; P.mix(P2, w); };
    const O = this.old; if (O) { O.t += dt; O.w -= dt / .2; if (O.w <= .01) this.old = null; else if (!this.lay || this.lay.w < 1) put(O, sst(0, 1, O.w)); }
    const l = this.lay; if (!l) return false; l.t = A.t; const kick = !l.up && A.type !== 'fall', end = l.k + (l.c.dur - l.c.touch) / .95; l.w = Math.min(sst(0, Math.min(.12, Math.max(.05, l.k)), A.t), kick ? 1 - sst(end - .2, end, A.t) : 1 - sst(A.dur - .14, A.dur + .06, A.t)); if (l.w > .001) put(l, l.w); return true;
  }
  // The last few centimetres: boot to ball, glove to ball.
  meet(P, s) {
    // On the run: the nearer boot goes to the ball as each touch is due, and follows it a little way.
    if (s.tc !== undefined && !(s.action && s.action.type !== 'touch' && s.action.type !== 'stumble') && s.lookX !== undefined) {
      const sc = s.scale || 1, c = Math.cos(s.face), n = Math.sin(s.face), dx = s.lookX - s.x, dz = s.lookZ - s.z, T = [(c * dx - n * dz) / sc, Math.max(.09, (s.lookY || .11) / sc), (n * dx + c * dz) / sc - .16], w = Math.max(sst(.11, 0, (s.tT || .3) - s.tc), 1 - sst(.02, .13, s.tc)); if (w < .02) this.tapF = null;
      else { const a = leg(P, 'L').foot, b = leg(P, 'R').foot, g = this.tapF = this.tapF || (len(sub(T, a)) - (a[1] - b[1]) * .5 < len(sub(T, b)) ? 'L' : 'R'), f = g === 'L' ? a : b, e = sub(T, f), d = len(e); if (d < .8) { const k = w * Math.min(1, .3 / Math.max(d, .01)); reachTo(P, g, [f[0] + e[0] * k, Math.max(.075, f[1] + e[1] * k), f[2] + e[2] * k]); } }
    }
    const l = this.lay, A = s.action; if (!l || !A || s.lookX === undefined) return; const sc = s.scale || 1, c = Math.cos(s.face), n = Math.sin(s.face), dx = s.lookX - s.x, dz = s.lookZ - s.z, T = [(c * dx - n * dz) / sc, ((s.lookY || 0) - (s.y || 0)) / sc, (n * dx + c * dz) / sc], t = A.t;
    if (KICKS[A.type] && A.type !== 'touch' || A.type === 'touch' && (A.hb || 0) < .6) { const g = A.side < 0 ? 'L' : 'R', w = t <= l.k + .02 ? sst(l.k - .11, l.k, t) : 1 - sst(l.k + .02, l.k + .12, t); if (t <= l.k + .001 || !l.T) l.T = T; if (w < .02 || l.T[1] > 1.3) return; const f = leg(P, g).foot, e = sub([l.T[0], Math.max(.09, l.T[1] - .02), l.T[2] - .17], f), d = len(e); if (d < .75) { const k = w * Math.min(1, .42 / Math.max(d, .01)); reachTo(P, g, [f[0] + e[0] * k, Math.max(.075, f[1] + e[1] * k), f[2] + e[2] * k]); } }
    else if (['dive', 'catch', 'tip'].includes(A.type) && !A.saved && len(T) < 2.8) { const w = sst(l.k - .16, l.k, t) * (1 - sst(l.k + .1, l.k + .3, t)); for (const [g, m] of [['L', 1], ['R', -1]]) handTo(P, g, [T[0] + m * .09, T[1], T[2] - .06], w, .5); }
    else if (A.held) { const w = sst(0, .1, t - (A.at || l.k)) * (1 - sst(A.dur - .25, A.dur, t)); const hp = leg(P, 'L').qh, o = add([P.h[0], P.h[1], P.h[2]], qv(hp, [0, .3, .3])); for (const [g, m] of [['L', 1], ['R', -1]]) handTo(P, g, add(o, qv(hp, [m * .1, 0, 0])), w, 1.2); }
  }
  // A boot that is on the grass stays where it came down until it leaves again. The clips alone let it
  // slide at anything other than the speed they were filmed at, which reads as skating.
  plant(P, s, dt) {
    const A = s.action, sc = s.scale || 1, c = Math.cos(s.face), n = Math.sin(s.face), F = this.feet = this.feet || { L: { o: [0, 0] }, R: { o: [0, 0] } }, kick = A && KICKS[A.type], swing = kick ? (A.side < 0 ? 'L' : 'R') : 0, off = (A && !kick) || s.y > .02; const v = Math.hypot(s.vx, s.vz), ld = off ? 0 : clamp(v * .04, 0, .3) / (v || 1), lx = s.vx * ld, lz = s.vz * ld; const y = { L: leg(P, 'L').foot, R: leg(P, 'R').foot };
    for (const g of ['L', 'R']) { const f = F[g], p = y[g], rest = REST[IX['foot' + g]][1], low = p[1] - rest, al = (p[2] * this.vf + p[0] * this.vs) / Math.max(.3, Math.hypot(this.vf, this.vs)), fwd = f.al === undefined ? 0 : (al - f.al) / Math.max(dt, .001); f.al = al; const free = off || g === swing || low > (f.on ? .13 : .075) || v > .5 && fwd > (f.on ? .9 : 0);
      const wx = s.x + (c * p[0] + n * p[2]) * sc, wz = s.z + (c * p[2] - n * p[0]) * sc;
      if (free) f.on = 0; else if (!f.on) { f.on = 1; f.x = wx + f.o[0]; f.z = wz + f.o[1]; }
      if (f.on) { f.o[0] = f.x - wx; f.o[1] = f.z - wz; if (Math.hypot(f.o[0], f.o[1]) > .7) { f.on = 0; if (Math.hypot(f.o[0], f.o[1]) > 1.2) f.o = [0, 0]; } }
      if (!f.on) { const k = Math.exp(-dt * (off ? 22 : 11)); f.o[0] = lx + (f.o[0] - lx) * k; f.o[1] = lz + (f.o[1] - lz) * k; }
      const ox = f.o[0] / sc, oz = f.o[1] / sc; if (Math.abs(ox) + Math.abs(oz) < .004) continue; reachTo(P, g, [p[0] + c * ox - n * oz, p[1] + (f.on || off ? 0 : .16 * Math.min(1, Math.hypot(f.o[0] - lx, f.o[1] - lz) * 2.4) * Math.min(1, v / 4)), p[2] + n * ox + c * oz]); }
  }
  action(P, s, dt) {
    const A = s.action; if (!A) return; const t = A.t, D = A.dur, R = A.side < 0 ? 'L' : 'R', L = R === 'R' ? 'L' : 'R', m = R === 'R' ? 1 : -1;
    const env = (i, o) => Math.min(sst(0, i, t), 1 - sst(D - o, D, t));
    if (KICKS[A.type]) {
      const K = KICKS[A.type]; smp(K, t - A.contact, kv); const w = Math.min(sst(0, .09, t), 1 - sst(D - .2, D, t));
      P.set('thigh' + R, kv[1], -m * kv[3] * .9, -m * kv[2], w); P.set('shin' + R, kv[4], 0, 0, w); P.set('foot' + R, A.type === 'pass' ? -.1 : .45, 0, 0, w * .9); P.set('thigh' + L, -.22 - kv[5] * .5 - kv[6], 0, m * .06, w * .8); P.set('shin' + L, .1 + kv[5], 0, 0, w * .8); P.h[1] -= w * (.02 + kv[5] * .07);
      P.rot('hips', kv[6] * .6, m * -kv[7] * -.35, 0, w); P.rot('chest', kv[6], m * kv[7], 0, w); P.set('uarm' + L, -kv[9], 0, m * (.55 + kv[8] * .75), w * .85); P.set('uarm' + R, kv[9] * .8, 0, -m * .55, w * .75); P.set('farm' + L, -.35, 0, 0, w * .6); P.set('farm' + R, -.5, 0, 0, w * .6); return;
    }
    const play = (c, t0, sp, w, mask) => { P2.clear(); P2.add(c, clamp(t0 + t * 30 * 1.1 * sp, 0, c.n - 1), 1); P2.norm(); P.mix(P2, w, mask); };
    switch (A.type) {
      case 'head': { const c = CL.head, f = 14 + (t / A.contact) * 16; P2.clear(); P2.add(c, clamp(t < A.contact ? f : 30 + (t - A.contact) * 33, 0, c.n - 1), 1); P2.norm(); const w = env(.08, .22); const h = P.h[1]; P.mix(P2, w); P.h[1] = h * (1 - w) + w * Math.min(P2.h[1], .97) ; const q = clamp((t - A.contact) / .12, -1, 1); P.rot('spine', w * (q < 0 ? -.28 * (1 + q) : .34 * (1 - q)), 0, 0); P.rot('neck', w * (q < 0 ? -.3 * (1 + q) : .5 * (1 - q)), 0, 0); break; }
      case 'slide': { const c = CL.slide; const e = sst(0, .22, t), up = sst(D - .62, D - .1, t); P2.clear(); P2.add(c, 4 + e * 14, 1); P2.norm(); P.mix(P2, e * (1 - up)); const w = e * (1 - up); P.h[1] = P.h[1] * (1 - w) + .2 * w; P.set('hips', -.95, m * -.25, m * .35, w); P.set('spine', .35, 0, 0, w); P.set('chest', .3, m * .15, 0, w); P.set('neck', .3, 0, 0, w); P.set('thigh' + R, -.75, 0, -m * .12, w); P.set('shin' + R, .08, 0, 0, w); P.set('thigh' + L, -.7, m * .35, m * .35, w); P.set('shin' + L, 1.7, 0, 0, w); P.set('uarm' + L, .9, 0, m * .75, w); P.set('uarm' + R, .2, 0, -m * 1.0, w); P.set('farm' + L, -.2, 0, 0, w); P.set('farm' + R, -.5, 0, 0, w); break; }
      case 'fall': { const c = CL.fall, G = CL.getup, dn = .95, up = 1.5; if (t < dn) { P2.clear(); P2.add(c, 4 + t / dn * 32, 1); P2.norm(); P.mix(P2, sst(0, .12, t)); } else { const w = 1 - sst(D - .25, D, t); P2.clear(); const u = clamp((t - Math.max(dn, D - up)) / up, 0, 1); P2.add(G, u * (G.n - 1), 1); P2.norm(); P.mix(P2, w); } break; }
      case 'stumble': { const w = Math.sin(clamp(t / D, 0, 1) * Math.PI); P.rot('hips', .35 * w, 0, m * .18 * w); P.rot('chest', .3 * w, 0, 0); P.rot('uarmL', -.5 * w, 0, .9 * w); P.rot('uarmR', -.3 * w, 0, -.9 * w); P.h[1] -= .1 * w; break; }
      case 'volley': play(CL.volley, 12, 1.25, env(.1, .25)); break;
      case 'fist': play(CL.fist, 0, 1, env(.2, .3)); break;
      case 'cheer': play(CL.cheer, 0, 1, env(.2, .3)); break;
      case 'arms': { const w = env(.3, .4), q = Math.sin(t * 5) * .08; P.set('uarmL', -.1, 0, 1.75 + q, w); P.set('uarmR', -.1, 0, -1.75 - q, w); P.set('farmL', -.15, 0, 0, w); P.set('farmR', -.15, 0, 0, w); P.rot('chest', -.18, 0, 0, w); P.rot('neck', -.25, 0, 0, w); break; }
      case 'knees': { const w = env(.18, .6); P.h[1] = P.h[1] * (1 - w) + .5 * w; P.set('hips', -.2, 0, 0, w); P.set('spine', -.12, 0, 0, w); for (const [q, g] of [['L', 1], ['R', -1]]) { P.set('thigh' + q, .12, 0, g * .22, w); P.set('shin' + q, 1.72, 0, 0, w); P.set('foot' + q, .9, 0, 0, w); P.set('uarm' + q, -.35, 0, g * 1.55, w); P.set('farm' + q, -1.5, 0, 0, w); } P.set('neck', -.35, 0, 0, w); break; }
      case 'despair': { const w = env(.35, .5); for (const [q, g] of [['L', 1], ['R', -1]]) { P.set('uarm' + q, -1.3, 0, g * 1.75, w); P.set('farm' + q, -1.2, g * 1.9, 0, w); } P.rot('neck', .3, 0, 0, w); P.rot('chest', .12, 0, 0, w); break; }
      case 'throwin': { const u = t / A.contact, w = env(.2, .3), k = u < .75 ? sst(0, .7, u) : 1 - 2.2 * sst(.75, 1.05, u); const f = clamp((1 - k) / 2, 0, 1); hands(P, TB.map((x, j) => x + (TF[j] - x) * f), w); P.rot('spine', -.25 * k, 0, 0, w); P.rot('chest', -.15 * k, 0, 0, w); break; }
      case 'gthrow': { const u = t / A.contact, w = env(.15, .3), k = u < .7 ? sst(0, .7, u) : 1 - sst(.7, 1.1, u) * 2; P.set('uarm' + R, -1.4 + 1.9 * k, 0, -m * (1.0 + .4 * k), w); P.set('farm' + R, -.5 * k - .1, 0, 0, w); P.set('uarm' + L, -1.1, 0, m * .5, w * .8); P.rot('chest', 0, -m * .7 * k, 0, w); break; }
      case 'catch': { const w = env(.12, .3); handsAt(P, A.h, w); if (A.h < .6) { P.rot('spine', .8, 0, 0, w); P.rot('thighL', -1, 0, 0, w); P.rot('thighR', -1, 0, 0, w); P.rot('shinL', 1.5, 0, 0, w); P.rot('shinR', 1.5, 0, 0, w); P.h[1] -= .32 * w; } break; }
      case 'dive': { // load the near leg, drive off it, stretch, land on the side, then roll up. A.side -1 is his left.
        const go = Math.max(.14, A.reach * .55), load = sst(0, .07, t) * (1 - sst(.07, go, t)), e = sst(.03, go, t), up = sst(D - .62, D - .06, t), w = e * (1 - up), high = clamp((A.h - 1.2) / 1.1, 0, 1), low = 1 - clamp((A.h - .35) / .8, 0, 1), land = sst(A.reach, A.reach + .22, t);
        if (load > 0) { P.h[1] -= .16 * load; P.rot('hips', .12, 0, -m * .28, load); for (const q of ['L', 'R']) { P.rot('thigh' + q, -.55, 0, 0, load); P.rot('shin' + q, .95, 0, 0, load); } P.rot('uarmL', .5, 0, .3, load); P.rot('uarmR', .5, 0, -.3, load); }
        P.set('hips', .05 - .25 * land, -m * (.18 + .3 * land), -m * (1.02 + .42 * low + .12 * land), w); P.set('spine', -.12 + .3 * land, 0, -m * (.16 - .1 * high), w); P.set('chest', -.1 + .2 * land, 0, -m * .18, w); P.set('neck', -.12, -m * .1, m * .24, w);
        const held = A.held ? sst(0, .22, t - A.reach) : 0; // gloves to the ball, then hugged in to the chest
        P.set('uarm' + R, -.45 - .25 * low, 0, -m * (2.5 - .35 * low), w); P.set('uarm' + L, -.95 - .3 * low, 0, m * (2.35 - 1.1 * high * .4 - .5 * low), w * (1 - high * .25)); P.set('farm' + R, -.08, 0, 0, w); P.set('farm' + L, -.22, 0, 0, w); P.set('clav' + R, 0, 0, -m * .34, w); P.set('clav' + L, 0, 0, m * .3, w); if (held) handsAt(P, 1.15, held * w);
        P.set('thigh' + R, -.12 - .5 * land, 0, -m * .05, w); P.set('shin' + R, .22 + .6 * land, 0, 0, w); P.set('foot' + R, .5, 0, 0, w); P.set('thigh' + L, -.95 + .2 * land, 0, m * (.22 + .1 * high), w); P.set('shin' + L, 1.35 - .3 * land, 0, 0, w); if (up > 0) { const g = Math.sin(up * Math.PI); P.h[1] -= .3 * g; P.rot('thighL', -.9 * g, 0, 0); P.rot('thighR', -.5 * g, 0, 0); P.rot('shinL', 1.3 * g, 0, 0); P.rot('shinR', 1.1 * g, 0, 0); P.rot('spine', .5 * g, 0, 0); } break; }
      case 'punch': { const w = env(.06, .25), k = sst(0, .1, t); for (const [q, g] of [['L', 1], ['R', -1]]) { P.set('uarm' + q, -2.3 - .3 * k, 0, g * .12, w); P.set('farm' + q, -1.3 * (1 - k) - .1, 0, 0, w); } P.rot('chest', -.12, 0, 0, w); break; }
      case 'stepover': { const u = clamp(t / D, 0, 1), w = env(.08, .16), c = Math.cos(u * 6.283), q = Math.sin(u * 6.283); P.rot('chest', .06, m * .35 * q, m * .14 * q, w); P.rot('hips', 0, -m * .18 * q, -m * .1 * q, w); P.set('thigh' + R, -.65 + .3 * c, -m * .35, -m * (.12 + .5 * Math.max(0, q)), w * .9); P.set('shin' + R, .55 - .25 * c, 0, 0, w * .9); P.rot('thigh' + L, -.25, 0, m * .06, w); P.rot('shin' + L, .4, 0, 0, w); P.h[1] -= .06 * w; P.rot('uarmL', 0, 0, .5, w); P.rot('uarmR', 0, 0, -.5, w); break; }
      case 'roll': { const u = clamp(t / D, 0, 1), w = env(.07, .16), q = Math.sin(u * Math.PI); P.set('thigh' + R, -.5, 0, -m * (.4 - .8 * u), w); P.set('shin' + R, .55, 0, 0, w); P.set('foot' + R, .25, 0, 0, w); P.rot('shin' + L, .35 * q, 0, 0, w); P.rot('thigh' + L, -.2 * q, 0, 0, w); P.rot('hips', 0, 0, m * .12 * q, w); P.rot('chest', .08, m * .2, 0, w); P.rot('uarmL', 0, 0, .45, w); P.rot('uarmR', 0, 0, -.45, w); P.h[1] -= .05 * w; break; }
      case 'spin': { const u = clamp(t / D, 0, 1), k = u * u * (3 - 2 * u), w = env(.08, .14); P.rot('hips', .1 * w, m * 6.2832 * k, 0); P.rot('uarmL', 0, 0, .8, w); P.rot('uarmR', 0, 0, -.8, w); P.rot('farmL', -.5, 0, 0, w); P.rot('farmR', -.5, 0, 0, w); P.rot('thigh' + R, -.35 * Math.sin(k * 6.283), 0, 0, w); P.h[1] -= .06 * w; break; }
      case 'block': { const w = env(.06, .26), lo = 1 - clamp(((A.h ?? .4) - .3) / .8, 0, 1); P.rot('hips', .1, 0, -m * .16, w); P.set('thigh' + R, -.25, 0, -m * (.95 + .2 * lo), w); P.set('shin' + R, .12, 0, 0, w); P.set('foot' + R, .1, 0, 0, w); P.set('thigh' + L, -.75, 0, m * .35, w); P.set('shin' + L, 1.55, 0, 0, w); P.set('uarm' + R, -.35, 0, -m * (.85 + .55 * (1 - lo)), w); P.set('uarm' + L, -.3, 0, m * 1.15, w); P.set('farm' + R, -.12, 0, 0, w); P.set('farm' + L, -.2, 0, 0, w); P.rot('spine', .22, 0, 0, w); P.h[1] -= .43 * w; break; }
      case 'point': { const w = env(.2, .3); P.set('uarm' + R, -1.45, 0, -m * .25, w); P.set('farm' + R, -.08, 0, 0, w); break; }
      case 'getup': play(CL.getup, 0, 1.15, 1 - sst(D - .25, D, t)); break;
    }
  }
  // world matrices into the shared texture (row-major 3x4 per bone)
  write(out, row, s) {
    const q = this.P.q, sc = s.scale || 1, gx = s.girth || 1, cf = Math.cos(s.face), sf = Math.sin(s.face), R = TMPR, T = TMPP, o = row * NB * 12, hh = this.P.h;
    for (let i = 0; i < NB; i++) {
      const x = q[i * 4], y = q[i * 4 + 1], z = q[i * 4 + 2], w = q[i * 4 + 3], x2 = x + x, y2 = y + y, z2 = z + z, xx = x * x2, xy = x * y2, xz = x * z2, yy = y * y2, yz = y * z2, zz = z * z2, wx = w * x2, wy = w * y2, wz = w * z2;
      const m0 = 1 - yy - zz, m1 = xy - wz, m2 = xz + wy, m3 = xy + wz, m4 = 1 - xx - zz, m5 = yz - wx, m6 = xz - wy, m7 = yz + wx, m8 = 1 - xx - yy, k = i * 9; const p = PAR[i];
      let a, b, c, d, e, f, g, h, j; if (p < 0) { a = cf; b = 0; c = sf; d = 0; e = 1; f = 0; g = -sf; h = 0; j = cf; } else { const u = p * 9; a = R[u]; b = R[u + 1]; c = R[u + 2]; d = R[u + 3]; e = R[u + 4]; f = R[u + 5]; g = R[u + 6]; h = R[u + 7]; j = R[u + 8]; }
      R[k] = a * m0 + b * m3 + c * m6; R[k + 1] = a * m1 + b * m4 + c * m7; R[k + 2] = a * m2 + b * m5 + c * m8; R[k + 3] = d * m0 + e * m3 + f * m6; R[k + 4] = d * m1 + e * m4 + f * m7; R[k + 5] = d * m2 + e * m5 + f * m8; R[k + 6] = g * m0 + h * m3 + j * m6; R[k + 7] = g * m1 + h * m4 + j * m7; R[k + 8] = g * m2 + h * m5 + j * m8;
      const O = OFF[i], t3 = i * 3; if (p < 0) { T[0] = s.x + (cf * hh[0] + sf * hh[2]) * sc; T[1] = (s.y || 0) + hh[1] * sc; T[2] = s.z + (-sf * hh[0] + cf * hh[2]) * sc; } else { const v = p * 3; T[t3] = T[v] + (a * O[0] + b * O[1] + c * O[2]) * sc; T[t3 + 1] = T[v + 1] + (d * O[0] + e * O[1] + f * O[2]) * sc; T[t3 + 2] = T[v + 2] + (g * O[0] + h * O[1] + j * O[2]) * sc; }
      const r = REST[i], sx = sc * gx, sz = sc * gx; const M = o + i * 12;
      for (let l = 0; l < 3; l++) { const A = R[k + l * 3] * sx, B_ = R[k + l * 3 + 1] * sc, C = R[k + l * 3 + 2] * sz; out[M + l * 4] = A; out[M + l * 4 + 1] = B_; out[M + l * 4 + 2] = C; out[M + l * 4 + 3] = T[t3 + l] - (A * r[0] + B_ * r[1] + C * r[2]); }
    }
  }
  bonePos(name, v) { const i = IX[name] * 3; v.x = TMPP[i]; v.y = TMPP[i + 1]; v.z = TMPP[i + 2]; return v; } // only right after write()
}
