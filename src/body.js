// How a man moves. This is the movement of Google Research Football / GameplayFootball (humanoidbase.cpp,
// humanoid.cpp, animcollection.cpp) in JavaScript: Copyright 2019 Google LLC & Bastiaan Konings, Apache
// License 2.0, see NOTICE. He never slides about at will. He picks a real step from the table of filmed ones
// (from standing, jogging or sprinting, into one of eleven directions and four speeds), and what his legs can
// do then bends that step: how sharp he can corner at this pace, how much he can change at once, and the air
// he has to push through. A step once begun is mostly finished. On top of theirs, changed or added here:
// brakes that need room, three kinds of acceleration, tiredness, and quicker second thoughts.
import { clamp, wrap, sst } from './util.js'; import { STEPS } from './steps.js'; import { Ball } from './ball.js';
const at = (v) => v / 100, PI = Math.PI, nc = (v, a, b) => clamp((v - a) / (b - a), 0, 1);
export const curve = (x, b) => (Math.sin((x - .5) * PI) * .5 + .5) * b + x * (1 - b);
// Metres a second: standing, dribbling, jogging, sprinting, and where one becomes the next.
const VEL = [0, 3.5, 5, 8], cls = (v) => v < 1.8 ? 0 : v < 4.2 ? 1 : v < 6 ? 2 : 3, ANG = [0, 20, 45, 90, 135, 179].map(a => a * PI / 180), TOUCH = .08;
const near = (a) => { let b = 0, d = 9; for (const q of ANG) { const e = Math.abs(Math.abs(a) - q); if (e < d) { d = e; b = q; } } return a < 0 ? -b : b; };
// One step: the velocity of the body in every hundredth of a second, left and forward of where he was heading.
const finish = (s) => { const n = s.n, L = n - 1, e = [s.vs[L], s.vf[L]], v = Math.hypot(e[0], e[1]); s.in = cls(s.vf[0]); s.out = cls(v); s.ang = near(v >= 1.8 ? Math.atan2(e[0], e[1]) : s.a || 0); s.key = s.out ? s.out * 10 + ANG.indexOf(Math.abs(s.ang)) * Math.sign(s.ang || 1) * .01 : 0; s.X = new Float32Array(n + 1); s.Z = new Float32Array(n + 1); for (let i = 0; i < n; i++) { s.X[i + 1] = s.X[i] + s.vs[i] * .01; s.Z[i + 1] = s.Z[i] + s.vf[i] * .01; } return s; };
const flip = (s) => finish({ ...s, a: -(s.a || 0), b: s.b && [-s.b[0], s.b[1], s.b[2]], m: 1, vs: s.vs.map(v => -v) });
// The long turning steps were filmed by a man in no hurry: those are played up to half as fast again.
const film = (S) => { const vs = new Float32Array(S.n), vf = new Float32Array(S.n), P = S.p; for (let k = 0; k + 3 < P.length; k += 3) { const d = (P[k + 3] - P[k]) * .01; for (let i = P[k]; i < P[k + 3]; i++) { vs[i] = (P[k + 4] - P[k + 1]) / d; vf[i] = (P[k + 5] - P[k + 2]) / d; } } const k = 1 + .5 * nc(S.n, 28, 52), n = Math.round(S.n / k), at = (A) => Float32Array.from({ length: n }, (_, i) => A[Math.min(S.n - 1, Math.round(i * (S.n - 1) / (n - 1)))]); return finish({ ...S, n, t: S.t && Math.round(S.t / k), vs: at(vs), vf: at(vf) }); };
// Between the filmed ones: any two paces joined in a quarter of a second, if a man could do it.
const joined = () => { const V = [0, 3.5, 5.25, 7], O = []; for (let i = 0; i < 4; i++) for (let o = 0; o < 4; o++) for (let g = 0; g < 9; g++) {
  const a = (g + 1 >> 1) * PI / 4 * (g & 1 ? 1 : -1) * .995, A = Math.abs(a), e = .01; if (o - i > 1 || Math.round(o * Math.cos(a) - i) < -3 || i === 3 && o === 1 && A > PI / 4 + e || i && o && A > PI / 2 + e || i + o > 4 && A > PI / 4 + e) continue;
  const n = 25, vs = new Float32Array(n), vf = new Float32Array(n), ox = Math.sin(a) * V[o], of = Math.cos(a) * V[o], pw = .3 + .4 * (i + o) / 6 + .3 * clamp(Math.hypot(ox, of - V[i]) * 4 / 20, 0, 1); for (let f = 0; f < n; f++) { const b = curve(Math.pow(clamp(f - 1, 0, n - 3) / (n - 3), pw), .7); vs[f] = ox * b; vf[f] = V[i] * (1 - b) + of * b; } O.push(finish({ id: 'auto', n, a, vs, vf, auto: 1 })); } return O; };
const RUN = [[], [], [], []], BALL = [[], [], [], []];
for (const s of joined()) RUN[s.in].push(s); for (const S of STEPS) { const T = S.b ? BALL : RUN, s = film(S); for (const q of [s, flip(s)]) T[q.in].push(q); } 
// Cuts at pace: theirs has only one filmed right angle, and it all but stops him. These carry some speed through.
for (const s of RUN.flat()) if (s.auto && s.out && s.ang && Math.abs(s.ang) < 2.4 && (s.in || s.out < 3)) for (const g of [1, -1]) BALL[s.in].push(finish({ ...s, t: 11, b: [.1 * g, .4, .11], m: g < 0 ? 1 : 0, d: .3, cut: 1 }));
BALL[1] = BALL[2] = [...BALL[1], ...BALL[2]]; for (const L of BALL) L.sort((a, b) => (b.base || 0) - (a.base || 0));
// The step nearest to what he wants. The sharper the turn and the more pace he has, the more it is worth
// losing that pace first; and going straight, either way, is better than a wide loop.
const best = (L, v, a, want, all) => { const br = clamp(v / 7.5, 0, 1) * (Math.sin(Math.abs(a) - PI / 2) * .5 + .5) * .9, w = VEL[cls(want)] * (1 - br), wx = Math.sin(a) * w, wz = Math.cos(a) * w; let b = null, bv = 1e9; for (const s of L) { const V = VEL[s.out], sx = Math.sin(s.ang), sz = Math.cos(s.ang), q = Math.hypot(wx - sx * V, wz - sz * V) - Math.abs(Math.sin(a) * sx + Math.cos(a) * sz) * 4 + (s.out ? 0 : Math.abs(wrap(a - s.ang)) * .2); if (all) all.push([q, s]); if (q < bv - 1e-6) { bv = q; b = s; } } return b; };
const G = new Ball();
const KICK = { pass: 1, shot: 1, lob: 1 };
// Two ways to play. Authentic: weight, wear, bounces that fall where they fall. Competitive: quicker feet and
// touches, less left to luck, and whoever you control never tires.
export const FEEL = {
  authentic: { acc: 1, brake: 1, lat: 1, lag: .11, lagk: 1, warm: .35, reach: 1.15, touch: 1, jog: 0, pass: 1, first: 1, tidy: .55, skill: .94, fresh: 0, head: 1, cross: 1, auto: 1, up: 1 },
  competitive: { acc: 1.1, brake: 1.5, lat: 1.2, lag: .05, lagk: .8, warm: .5, reach: 1.45, touch: .84, jog: .35, pass: 1.08, first: 1.35, tidy: .95, skill: 1.08, fresh: 1, head: 1.25, cross: 1.2, auto: .78, up: .62 },
};
// Explosive: small, agile, off the mark at once. Lengthy: tall and strong, still gaining when others are done.
export function accelType(d) {
  const agi = d.agi ?? d.dri, str = d.str ?? d.phy, h = Math.round((d.h || 1.8) * 100);
  if (agi >= 65 && agi - str >= 10 && d.acc >= 80 && h <= 182) return 'explosive'; if (str >= 65 && str - agi >= 4 && d.acc >= 40 && h >= 183) return 'lengthy'; return 'controlled';
}
const TYPE = { explosive: [1.17, 1.5], controlled: [1.02, 1], lengthy: [.88, .6] }; // first push, how fast it fades
// What a few men are known for. Read off their numbers, so every squad has its own.
export function playStyles(d) {
  const g = (k, f) => d[k] ?? d[f] ?? 50, S = []; if (g('hea', 'phy') >= 80 && (d.h || 1.8) >= 1.85) S.push('fortress'); if (g('hea', 'phy') >= 78 && d.sho >= 74) S.push('header'); if ((d.skill || 2) >= 4 && d.pas >= 78) S.push('inventive');
  if (g('cur', 'sho') >= 82 && d.sho >= 78) S.push('gamechanger'); if (g('str', 'phy') >= 83) S.push('enforcer'); if (g('sta', 'phy') >= 85) S.push('relentless'); return S;
}
export const STYLE_NAMES = { fortress: 'Aerial Fortress', header: 'Precision Header', inventive: 'Inventive', gamechanger: 'Gamechanger', enforcer: 'Enforcer', relentless: 'Relentless' };
// Sliders run 0 to 100 with 50 as the normal game.
export const SLIDERS = { headShot: 'Header shot error', headPass: 'Header pass error', intercept: 'Interception error', deflect: 'Ball deflection error', tackle: 'Tackle assistance' };
export { RUN, BALL, best, cls, near, nc, TOUCH, G };
export const Body = {
  slider(k) { return .4 + (this.o.sliders?.[k] ?? 50) / 50 * .6; },
  // Plan one step from here: where the body will be in every hundredth of a second of it. Everything is worked
  // out along and across the way he is going now.
  stepTo(p, s, ws, wa, warm = 0) {
    const F = this.F, g = TYPE[p.kind], agi = at(p.d.agi ?? p.d.dri) * p.q, acc = at(p.d.acc), dri = at(p.d.dri), ball = !!s.b, a0 = p.ma, st = (.86 + .14 * this.legs(p)) * (.93 + .07 * (p.wind ?? 1)), gk = p.gk ? 1.3 : 1, cs = Math.cos(a0), sn = Math.sin(a0);
    let ms = p.vx * cs - p.vz * sn, mf = p.vx * sn + p.vz * cs, x = 0, z = 0; const n = s.n, X = new Float32Array(n + 1), Z = new Float32Array(n + 1), max = Math.max(6.05, p.top * (ball ? .97 : 1)), rel = wa === null ? 0 : wrap(wa - a0), ds = Math.sin(rel), df = Math.cos(rel);
    // how far the step can be turned towards the way he really wants to go
    let cap = 0; if (wa !== null) { const to = wrap(rel - s.ang), S8 = PI / 8; if (Math.abs(to) <= PI / 2) { let lo = S8, hi = S8; if (ball) { const b = (1 - Math.pow(nc(Math.hypot(s.vs[n - 1], mf + s.vf[n - 1]) * .5, 0, 8), .8) * .8) * (.6 + .4 * dri); lo = Math.abs(s.ang) > .06 * PI ? .2 * PI * b : .1 * PI * b; hi = Math.abs(s.ang) > .06 * PI ? 0 : lo; } const over = Math.sign(to) === Math.sign(s.ang); cap = clamp(to, over ? -hi : -lo, over ? hi : lo); } }
    const hard = s.d || 0, pen = Math.pow(clamp(hard * (1 - (agi * .2 + acc * .2)) * 2, 0, 1), .7), since = nc(this.t - (p.ltT ?? -9), 0, 1), power = 1 - clamp(Math.pow(1 - since, .8) * (.8 - dri * .3), 0, .4);
    let lag = clamp(1.0 * (1.2 - agi * .4) + (ball ? -.1 : -.2) + clamp(hard * (ball ? .4 : .2), 0, ball ? .5 : .2), .25, 4) * F.lagk; const accel = (5.9 + 1.4 * acc) * g[0] * F.acc * st * gk * (1 - pen * .4) * (.7 + .3 * acc), stop = (9.6 + 4.6 * agi) * F.brake * (p.gk ? 1.4 : 1) * .01;
    for (let t = 0; t < n; t++) {
      const fb = warm + (1 - warm) * (t + 1) / (n + 1), f = n * Math.pow(fb, ball && t < s.t ? Math.max(lag, .7) : lag), i = Math.min(n - 1, f | 0), j = Math.min(n - 1, i + 1), u = clamp(f - i, 0, 1); let as = s.vs[i] + (s.vs[j] - s.vs[i]) * u, af = s.vf[i] + (s.vf[j] - s.vf[i]) * u, av = Math.hypot(as, af), v = Math.hypot(ms, mf);
      // the filmed sprint is one man's: stretch it to this one's
      const as0 = as, af0 = af; let V = av; if (av > 6 && max > av) V = 6 + (av - 6) * (max - 6); let fast = v > V ? Math.min(1 - fb, v - V) : 0; if (fast > 0) fast *= Math.max(0, av ? (as0 * ds + af0 * df) / av : 0); V = clamp(ws, Math.max(0, V - (ball ? 1.2 : 1.6)), V + fast); if (av > .01) { as *= V / av; af *= V / av; }
      { const c = cap * fb, k = Math.cos(c), q = Math.sin(c), b = as * k + af * q; af = af * k - as * q; as = b; } let cx = as - ms, cz = af - mf;
      // cornering: more than the grip allows at this pace costs speed
      { const nx = ms + cx, nz = mf + cz, w = Math.hypot(nx, nz); if (v > 1.8 && w > 1.8) { const an = Math.acos(clamp((nx * ms + nz * mf) / (v * w), -1, 1)), m = .01 * (.7 + .3 * agi) * F.lat * gk * (ball ? p.close ? 1.2 : 1 : 1.5) * PI / (Math.min(1, v / 8) + .01); if (an > m) { const k = clamp((an - m) / PI * 3, 0, 1); cx -= ms * k; cz -= mf * k; } } }
      // so much change at once, less in the first strides of a step at pace and just after a touch
      { const vf = Math.pow(Math.min(1, v / 8), 1.5), k = vf * (ball ? 1 : .4), m = .3 * F.acc * ((1 - k) + k * curve(nc(t * 10, 0, 160), 1)) * (1.2 - vf * .4) * power * gk, l = Math.hypot(cx, cz); if (l > m) { cx *= m / l; cz *= m / l; } }
      // pushing through the air: the nearer to his best, the less there is left to gain
      { const nx = ms + cx, nz = mf + cz, w = Math.hypot(nx, nz), up = w - v; if (up > 0) { const m = accel * (1 - Math.pow(nc(v, 1.8, max), 1.8 / g[1])) * .01; if (up > m) { cx -= nx / w * (up - m); cz -= nz / w * (up - m); } } else if (-up > stop) { const k = (v - stop) / Math.max(w, .01); if (w > .05) { cx = nx * k - ms; cz = nz * k - mf; } else { cx = -ms * stop / v; cz = -mf * stop / v; } } }
      ms += cx; mf += cz; x += ms * .01; z += mf * .01; X[t + 1] = x; Z[t + 1] = z;
    }
    for (let i = 1; i <= n; i++) { const a = X[i], b = Z[i]; X[i] = b * sn + a * cs; Z[i] = b * cs - a * sn; } const vx = mf * sn + ms * cs, vz = mf * cs - ms * sn, sp = Math.hypot(vx, vz);
    return { s, X, Z, n: n * .01, t: 0, x0: p.x, z0: p.z, vx, vz, v: sp, a: sp > 1 ? Math.atan2(vx, vz) : wa !== null && Math.abs(wrap(wa - a0 - s.ang)) < 1.3 ? wa : s.out ? wrap(a0 + s.ang) : p.face, ws, wa, touch: 0, a0, cap };
  },
  // Now move him along his step, or start the next one.
  stride(p, ws, wa, has, dt) {
    let v = Math.hypot(p.vx, p.vz), P = p.step; if (ws < .06) { ws = 0; } if (p.ma === undefined || v > 1) p.ma = v > 1 ? Math.atan2(p.vx, p.vz) : p.face;
    if (P && Math.abs(p.vx - P.lx) + Math.abs(p.vz - P.lz) > .05) P = null; // someone or something has shoved him off it
    const ctl = has && !p.hold && this.state === 'play' && !(p.act && KICK[p.act.type] && !p.act.fired); if (P && P.touch && !ctl) P = null;
    // Shuffling about on the spot is not worth a step.
    if (v < 1.8 && ws < 1.8 && !(ctl && this.b.speed() > 1.2) && !P?.touch) { p.step = null; const tx = wa === null ? 0 : Math.sin(wa) * ws, tz = wa === null ? 0 : Math.cos(wa) * ws, dx = tx - p.vx, dz = tz - p.vz, d = Math.hypot(dx, dz), m = 11 * dt; p.vx += d > m ? dx / d * m : dx; p.vz += d > m ? dz / d * m : dz; p.ma = p.face; return; }
    if (ctl && ws > 1.8 && this.t - (p.trT ?? -9) < .2 && Math.abs(wrap(wa - (p.trA ?? p.ma))) > .5 && Math.hypot(this.b.x - p.x, this.b.z - p.z) < .8) { this.turnOut(p, ws, wa); P = p.step; }
    if (P && P.t >= P.n - .004) { if (P.v < 1) p.ma = P.a; P = null; } let warm = 0; if (P && this.rethink(p, P, ws, wa, ctl)) { warm = this.F.warm; P = null; }
    if (!P) { if (v < 1) p.ma = ctl || wa === null ? p.face : wa; P = p.step = ctl ? this.carry(p, ws, wa, warm) : this.stepTo(p, best(RUN[cls(v)], v, wa === null ? 0 : wrap(wa - p.ma), ws), ws, wa, warm); if (Math.abs(P.s.ang) > .7) this.footing(p, P.s.ang, v); }
    const F = (t, A) => { const f = Math.min(P.n, t) * 100, i = Math.min(A.length - 2, f | 0); return A[i] + (A[i + 1] - A[i]) * (f - i); }, t1 = Math.min(P.n, P.t + dt), h = t1 - P.t || dt; p.vx = (F(t1, P.X) - F(P.t, P.X)) / h; p.vz = (F(t1, P.Z) - F(P.t, P.Z)) / h; P.t = t1; P.lx = p.vx; P.lz = p.vz;
    if (P.touch && !P.done && P.t >= P.touch - dt * .5) { P.done = 1; this.boot(p, P); }
  },
  // Is what he wants now so different from what he is doing that he should break off?
  rethink(p, P, ws, wa, ctl) {
    if (P.t < this.F.lag || P.n - P.t < .06) return false; if (P.touch && !P.done && P.t > .08) return false; if (ctl && P.done && P.t < P.touch + .05) return false;
    const x = wa === null ? 0 : Math.sin(wa) * ws, z = wa === null ? 0 : Math.cos(wa) * ws, ox = P.wa === null ? 0 : Math.sin(P.wa) * P.ws, oz = P.wa === null ? 0 : Math.cos(P.wa) * P.ws; if (ctl && P.done && P.t > P.touch + .1 && P.n - P.t > .12 && this.b && Math.hypot(this.b.x - p.x, this.b.z - p.z) < .9) return Math.hypot(x - ox, z - oz) > .8; if (Math.hypot(x - ox, z - oz) < 1.5) return false;
    const ax = P.vx - p.vx, az = P.vz - p.vz, bx = x - p.vx, bz = z - p.vz; return !(ax * bx + az * bz > 0 && Math.hypot(ax - bx, az - bz) < 2);
  },
  // Short of breath: sprinting, shielding and barging all draw on it, and it comes back in seconds.
  breathe(p, run, dt) { const k = this.F.fresh && this.humanOf(p) ? .5 : 1; p.wind = clamp((p.wind ?? 1) + (p.shield ? -.24 : run > .85 ? -.055 : run < .5 ? .15 : .05) * dt * (p.ps.includes('relentless') && !p.shield && run < .85 ? 1.6 : 1) * (run > .85 || p.shield ? k : 1), 0, 1); },
  // What is left in his legs. In the competitive game the one you control always has all of it.
  legs(p) { return this.F.fresh && this.humanOf(p) ? 1 : p.stam; },
  // Seconds until he can be there: what he has now carries him on for a while, and from it a circle grows that
  // he can reach, slowly at first and then at close to his best.
  eta(p, x, z) { const V = p.top * .92, C = .7, R = .12, dx = x - p.x, dz = z - p.z, f = (t) => { const k = t < C ? t - t * t / (2 * C) : C / 2, r = R + V * (t < C ? t * t / (2 * C) : t - C / 2); return Math.hypot(dx - p.vx * k, dz - p.vz * k) - r; }; if (Math.hypot(dx, dz) < .05) return 0; const e = f(C); if (e > 0) return C + e / V; let lo = 0, hi = C; for (let i = 0; i < 6; i++) { const m = (lo + hi) / 2; if (f(m) > 0) lo = m; else hi = m; } return hi; },
  // Shoulder to shoulder on purpose: weight and strength decide who gives way, and by how much.
  shove(p, o, k = 1) { const d = Math.hypot(o.x - p.x, o.z - p.z) || 1, nx = (o.x - p.x) / d, nz = (o.z - p.z) / d, e = at(p.d.str ?? p.d.phy) - at(o.d.str ?? o.d.phy) + (p.ps.includes('enforcer') ? .09 : 0) + (p.wind - o.wind) * .1, f = clamp(1.5 + e * 5, .5, 3.4) * k; o.vx += nx * f; o.vz += nz * f; p.vx -= nx * f * .25; p.vz -= nz * f * .25; if (e > -.12 && !(o.act && o.act.t < o.act.lock)) { o.cool = Math.max(o.cool, .22 + Math.max(0, e) * .5); this.setAct(o, { type: 'stumble', push: 1, dur: .5, lock: .12 + Math.max(0, e) * .3, slow: .7, sgn: Math.sign(wrap(Math.atan2(-nx, -nz) - o.face)) || 1 }); } p.shoved = this.t; p.wind = Math.max(0, p.wind - .22); this.emit('jostle', { p, o }); },
};
