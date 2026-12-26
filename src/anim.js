// Skeletons. In a match every joint comes straight from Google's engine (its animations, its blending);
// Joints.write fits it to our players' bones. Standing about behind the menus is a motion-capture clip.
import { HEAD, BODY } from './google.js';
const NB = 21, IX = {}; let PAR, REST, OFF, CL, SC = 1; const AL = {};
export function initAnim(pack) {
  PAR = pack.rig.parent; REST = pack.rig.pos; CL = pack.clips; pack.rig.bones.forEach((b, i) => IX[b] = i); OFF = REST.map((p, i) => PAR[i] < 0 ? [0, 0, 0] : [p[0] - REST[PAR[i]][0], p[1] - REST[PAR[i]][1], p[2] - REST[PAR[i]][2]]);
  // Their limbs hang straight down at rest, ours stand a little out: the turn from ours to theirs.
  for (const g of ['L', 'R']) { for (const [a, b] of [['uarm', 'farm'], ['farm', 'hand'], ['thigh', 'shin'], ['shin', 'foot']]) AL[a + g] = turn(OFF[IX[b + g]], [0, -1, 0]); AL['hand' + g] = AL['farm' + g]; } const leg = (g) => Math.hypot(...OFF[IX['shin' + g]]) + Math.hypot(...OFF[IX['foot' + g]]); SC = leg('L') / (.42 + Math.hypot(.44, .04));
}
export const bones = IX; export const clips = () => CL;
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], qc = (q) => [-q[0], -q[1], -q[2], q[3]];
const turn = (a, b) => { const la = Math.hypot(...a), x = a.map(v => v / la), c = [x[1] * b[2] - x[2] * b[1], x[2] * b[0] - x[0] * b[2], x[0] * b[1] - x[1] * b[0], 1 + x[0] * b[0] + x[1] * b[1] + x[2] * b[2]], l = Math.hypot(...c); return c.map(v => v / l); };
const halfway = (q) => { const s = q[3] < 0 ? -1 : 1, w = q[3] * s + 1, l = Math.hypot(q[0], q[1], q[2], w) || 1; return [q[0] * s / l, q[1] * s / l, q[2] * s / l, w / l]; };
const TMPR = new Float32Array(NB * 9), TMPP = new Float32Array(NB * 3);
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
const getq = (P, b) => { const k = IX[b] * 4; return [P.q[k], P.q[k + 1], P.q[k + 2], P.q[k + 3]]; }, putq = (P, b, v) => { const k = IX[b] * 4, l = Math.hypot(...v) || 1; for (let j = 0; j < 4; j++) P.q[k + j] = v[j] / l; };
const blendq = (P, b, e, w) => { const q = getq(P, b), s = (q[0] * e[0] + q[1] * e[1] + q[2] * e[2] + q[3] * e[3]) < 0 ? -w : w; putq(P, b, q.map((x, j) => x * (1 - w) + e[j] * s)); };
const arm = (P, g, pitch, out, twist, elbow, w = 1) => { const m = g === 'L' ? 1 : -1, u = eul(pitch, m * twist, m * out); blendq(P, 'clav' + g, [0, 0, 0, 1], w); blendq(P, 'uarm' + g, qm(u, AL['uarm' + g]), w); blendq(P, 'farm' + g, qm(qc(AL['uarm' + g]), qm(eul(elbow, 0, 0), AL['farm' + g])), w); blendq(P, 'hand' + g, [0, 0, 0, 1], w * .7); };
export class Idler {
  constructor(seed) { this.idle = seed * 97 % 90; this.P = new Pose(); this.look = [0, 0]; this.seed = seed; }
  update(s, dt) {
    const P = this.P, L = CL.idle.n - 1, t0 = (this.idle += dt * 24) % (2 * L); P.clear(); P.add(CL.idle, t0 > L ? 2 * L - t0 : t0, 1); P.norm(); P.rot('clavL', 0, 0, -.13); P.rot('clavR', 0, 0, .13);
    const br = Math.sin(this.idle * .05) * .03, e = this.seed % .1; arm(P, 'L', .05 + br, .13 + e, .1, -.28 - e - br, .9); arm(P, 'R', .05 - br, .13 + e, .1, -.28 - e + br, .9);
    let y = Math.atan2(s.lookX - s.x, s.lookZ - s.z) - s.face; while (y > Math.PI) y -= 2 * Math.PI; while (y < -Math.PI) y += 2 * Math.PI; const k = 1 - Math.exp(-dt * 5); this.look[0] += (clamp(y, -1.1, 1.1) - this.look[0]) * k; P.rot('neck', 0, this.look[0] * .4, 0); P.rot('head', 0, this.look[0] * .45, 0);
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

// One body of the engine, as it stands between its last two steps (a: 0 the one before, 1 the latest).
const Q = Array.from({ length: 14 }, () => [0, 0, 0, 1]), W = new Array(NB), POS = [0, 0, 0];
const MID = 0, NECK = 1, THIGH = 2, KNEE = 4, ANKLE = 6, SHOULDER = 8, ELBOW = 10, TRUNK = 12, WHOLE = 13;
// Feet that stand still. The engine's animations slide over the grass; here a foot that comes down is held where it
// landed, and hip and knee bend to reach it. When it lifts, or is dragged too far, it eases back to the animation.
const rotv = (q, v) => { const [x, y, z, w] = q, a = y * v[2] - z * v[1] + w * v[0], b = z * v[0] - x * v[2] + w * v[1], c = x * v[1] - y * v[0] + w * v[2]; return [v[0] + 2 * (y * c - z * b), v[1] + 2 * (z * a - x * c), v[2] + 2 * (x * b - y * a)]; };
const REACH = .3, DOWN = .05, UP = .085;
// low: how far the hips have come down, which the knees take up
function plant(s, T0, sc, dt, jump, low = 0) {
  const F = s.foot ||= [{ x: 0, z: 0, ox: 0, oz: 0 }, { x: 0, z: 0, ox: 0, oz: 0 }], v = Math.hypot(s.vx || 0, s.vz || 0);
  for (const [g, i] of [['L', 0], ['R', 1]]) {
    const at = (p, bone, par) => { const d = rotv(W[IX[par]], OFF[IX[bone]]); return [p[0] + d[0] * sc, p[1] + d[1] * sc, p[2] + d[2] * sc]; };
    const H = at(T0, 'thigh' + g, 'hips'), K = at(H, 'shin' + g, 'thigh' + g), A = at(K, 'foot' + g, 'shin' + g), toe = at(A, 'toe' + g, 'foot' + g), o = F[i];
    if (jump || !o.live) { o.live = 1; o.on = 0; o.ox = o.oz = 0; o.x = toe[0]; o.z = toe[2]; continue; }
    if (dt > 0) { // the last frame's foot tells how fast it moves over the grass by itself
      const slide = Math.hypot(toe[0] - o.x, toe[2] - o.z) / dt; o.sp = o.sp === undefined ? slide : o.sp + (slide - o.sp) * Math.min(1, dt * 45);
      const slow = o.sp < v * .75 + .35; if (!o.on && slow && toe[1] + low < DOWN) { o.on = 1; } else if (o.on && (toe[1] + low > UP || o.sp > v * .95 + .7)) o.on = 0;
      if (o.on) { o.ox -= toe[0] - o.x; o.oz -= toe[2] - o.z; const l = Math.hypot(o.ox, o.oz); if (l > REACH) { o.ox *= REACH / l; o.oz *= REACH / l; } } else { const k = Math.exp(-dt / .055); o.ox *= k; o.oz *= k; }
      o.x = toe[0]; o.z = toe[2];
    }
    if (Math.abs(o.ox) + Math.abs(o.oz) < .002 && low < .004) continue;
    // hip and knee to the moved ankle, the knee bending the way it did
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], len = (a) => Math.hypot(a[0], a[1], a[2]), l1 = len(sub(K, H)), l2 = len(sub(A, K)); const D = [A[0] + o.ox - H[0], A[1] + low - H[1], A[2] + o.oz - H[2]], far = len(D), d = clamp(far, Math.abs(l1 - l2) + .02, (l1 + l2) * .998), n = D.map(x => x / far);
    const B = sub(K, H), bn = B[0] * n[0] + B[1] * n[1] + B[2] * n[2]; let side = [B[0] - n[0] * bn, B[1] - n[1] * bn, B[2] - n[2] * bn], sl = len(side); if (sl < .01) { side = rotv(W[IX['thigh' + g]], [0, 0, 1]); sl = len(side); }
    const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d), out = Math.sqrt(Math.max(0, l1 * l1 - along * along)) / sl, k1 = [0, 1, 2].map(j => n[j] * along + side[j] * out), k2 = [0, 1, 2].map(j => n[j] * d - k1[j]), S = sub(A, K);
    const unit = (a) => { const l = len(a); return a.map(x => x / l); }; W[IX['thigh' + g]] = qm(turn(B, unit(k1)), W[IX['thigh' + g]]); W[IX['shin' + g]] = qm(turn(S, unit(k2)), W[IX['shin' + g]]);
  }
}
// A body leans into its run, and into a turn or a stop: the trunk goes over the way the speed and its change point.
function lean(s, dt, fn) {
  const L = s.lean ||= { x: 0, z: 0, ax: 0, az: 0, vx: s.vx || 0, vz: s.vz || 0 }, vx = s.vx || 0, vz = s.vz || 0;
  if (dt > 0) {
    const k = 1 - Math.exp(-dt / .06), ox = L.vx, oz = L.vz; L.vx += (vx - L.vx) * k; L.vz += (vz - L.vz) * k; const j = 1 - Math.exp(-dt / .08); L.ax += (clamp((L.vx - ox) / dt, -9, 9) - L.ax) * j; L.az += (clamp((L.vz - oz) / dt, -9, 9) - L.az) * j;
    const on = fn < 4 ? 1 : 0, v = Math.hypot(L.vx, L.vz), run = .25 * clamp((v - 3) / 4, 0, 1) / (v || 1), i = 1 - Math.exp(-dt / .1); let x = (L.vx * run + L.ax * .045) * on, z = (L.vz * run + L.az * .045) * on; const l = Math.hypot(x, z); if (l > .42) { x *= .42 / l; z *= .42 / l; } const deep = .13 * clamp((Math.hypot(L.ax, L.az) - 2.2) / 4.5, 0, 1) * on; L.low = (L.low || 0) + (deep - (L.low || 0)) * i; L.x += (x - L.x) * i; L.z += (z - L.z) * i;
  }
  const a = Math.hypot(L.x, L.z); return a < .004 ? null : (w) => { const h = a * w / 2, n = Math.sin(h) / a; return [L.z * n, 0, -L.x * n, Math.cos(h)]; };
}
export function writeJoints(out, row, was, cur, e, a, f, s, dt = 0) {
  const o = HEAD + e * BODY; if (Math.hypot(cur[o] - was[o], cur[o + 1] - was[o + 1]) > .6) a = 1; for (let k = 0; k < 3; k++) POS[k] = was[o + k] + (cur[o + k] - was[o + k]) * a;
  for (let i = 0; i < 14; i++) { const n = o + 3 + i * 4, d = was[n] * cur[n] + was[n + 1] * cur[n + 1] + was[n + 2] * cur[n + 2] + was[n + 3] * cur[n + 3], g = d < 0 ? -(1 - a) : 1 - a; const x = was[n] * g + cur[n] * a, y = was[n + 1] * g + cur[n + 1] * a, z = was[n + 2] * g + cur[n + 2] * a, w = was[n + 3] * g + cur[n + 3] * a, l = Math.hypot(x, y, z, w) || 1, q = Q[i]; q[0] = x / l; q[1] = z / l; q[2] = -y / l; q[3] = w / l; } // their axes (left, back, up) to ours (left, up, forward)
  const moved = Math.hypot(POS[0] - (s.px ?? 1e9), POS[1] - s.pz) > .8; s.px = POS[0]; s.pz = POS[1]; let whole = Q[WHOLE]; if (f < 0) whole = qm([0, 1, 0, 0], whole); const tilt = lean(s, dt, cur[o + 60]), body = qm(whole, Q[TRUNK]), over = (q, w) => tilt ? qm(tilt(w), q) : q, chest = over(qm(body, Q[MID]), 1), set = (n, q) => { W[IX[n]] = q; }; set('hips', over(body, .35)); set('spine', over(qm(body, halfway(Q[MID])), .7)); set('chest', chest); set('neck', qm(chest, halfway(Q[NECK]))); set('head', over(qm(chest, Q[NECK]), -.45));
  for (const [g, i] of [['L', 0], ['R', 1]]) { set('clav' + g, chest); const u = qm(chest, Q[SHOULDER + i]), fa = qm(u, Q[ELBOW + i]), th = qm(body, Q[THIGH + i]), kn = qm(th, Q[KNEE + i]), an = qm(kn, Q[ANKLE + i]); set('uarm' + g, qm(u, AL['uarm' + g])); set('farm' + g, qm(fa, AL['farm' + g])); set('hand' + g, qm(fa, AL['hand' + g])); set('thigh' + g, qm(th, AL['thigh' + g])); set('shin' + g, qm(kn, AL['shin' + g])); set('foot' + g, an); set('toe' + g, an); }
  const sc = s.scale || 1, gx = (s.girth || 1) * sc, T = TMPP; T[0] = POS[0] * f; T[1] = (.945 + POS[2]) * SC * sc; T[2] = -POS[1] * f; const low = s.lean.low || 0; T[1] -= low; plant(s, [T[0], T[1], T[2]], sc, dt, moved, low);
  for (let i = 0; i < NB; i++) {
    const [x, y, z, w] = W[i], k = i * 9, R = TMPR; R[k] = 1 - 2 * (y * y + z * z); R[k + 1] = 2 * (x * y - w * z); R[k + 2] = 2 * (x * z + w * y); R[k + 3] = 2 * (x * y + w * z); R[k + 4] = 1 - 2 * (x * x + z * z); R[k + 5] = 2 * (y * z - w * x); R[k + 6] = 2 * (x * z - w * y); R[k + 7] = 2 * (y * z + w * x); R[k + 8] = 1 - 2 * (x * x + y * y);
    const p = PAR[i], t = i * 3, r = REST[i], M = (row * NB + i) * 12; if (p >= 0) { const O = OFF[i], v = p * 3, u = p * 9; for (let l = 0; l < 3; l++) T[t + l] = T[v + l] + (R[u + l * 3] * O[0] + R[u + l * 3 + 1] * O[1] + R[u + l * 3 + 2] * O[2]) * sc; }
    for (let l = 0; l < 3; l++) { const A = R[k + l * 3] * gx, B = R[k + l * 3 + 1] * sc, C = R[k + l * 3 + 2] * gx; out[M + l * 4] = A; out[M + l * 4 + 1] = B; out[M + l * 4 + 2] = C; out[M + l * 4 + 3] = T[t + l] - (A * r[0] + B * r[1] + C * r[2]); }
  }
  s.x = T[0]; s.z = T[2]; s.y = 0; const l = IX.toeL * 3, r = IX.toeR * 3; s.lx = T[l]; s.lz = T[l + 2]; s.rx = T[r]; s.rz = T[r + 2]; s.ly = T[l + 1]; s.ry = T[r + 1]; return Math.min(T[IX.toeL * 3 + 1], T[IX.toeR * 3 + 1]);
}
