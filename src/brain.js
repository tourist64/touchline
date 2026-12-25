// How a team thinks. The team play of Google Research Football / GameplayFootball in JavaScript
// (teamAIcontroller.cpp, elizacontroller.cpp, playercontroller.cpp, AIfunctions.cpp and the off-the-ball
// strategies): Copyright 2019 Google LLC & Bastiaan Konings, Apache License 2.0, see NOTICE. A shape that
// breathes with the ball, men who swap places when it is shorter, pulls and pushes that find space, runs in
// behind, a line that holds and drops, and marking. Changed here: styles of play and the manager's mood bend
// the shape, wide forwards have a mind of their own, and roles are shared out by one squared-distance pass.
import { HL, HW } from './ball.js'; import { clamp, dist, lerp } from './util.js'; import { nc, curve } from './body.js'; import { STYLE } from './tactics.js';
const SPRINT = 8, at = (v) => v / 100;
const MIND = { GK: 0, CB: 0, LB: .25, RB: .25, LWB: .3, RWB: .3, DM: .25, CM: .5, LM: .5, RM: .5, AM: .75, LW: .85, RW: .85, ST: 1 }, BACK = { CB: 1, LB: 1, RB: 1, LWB: 1, RWB: 1 };
export const mind = (r) => MIND[r] ?? .5;
const SHY = (r) => BACK[r] ? 2.2 : r === 'DM' ? 2 : r === 'AM' ? 1.2 : r === 'ST' ? 1 : 1.6;
// attacking and defending values: how long and wide the block is, how far up, who follows the ball
const T = { depth: [.9, .75], width: [.9, .8], own: [.52, .54], mid: [.6, .5], midK: [.35, .35], side: [.1, .4], micro: [.7, .8] };
const MIX = { CB: { width: [.2, 0] }, LB: { own: [-.1, -.075], width: [.2, 0] }, LM: { own: [-.1, -.05] }, AM: { depth: [0, .125] }, ST: { depth: [0, .125] } }; MIX.RB = MIX.LWB = MIX.RWB = MIX.LB; MIX.RM = MIX.LM; MIX.LW = MIX.RW = MIX.ST;
const push = (F, x, z, pow, scale, exp = 1) => F.push([x, z, -pow, scale, exp]), pull = (F, x, z, pow, scale = 0, exp = 1) => F.push([x, z, pow, scale, exp]);
// Add up every pull and push at a point. scale 0 never fades.
const field = (F, x, z, damp) => { let X = 0, Z = 0, S = 0; for (const [fx, fz, pw, sc, ex] of F) { const dx = fx - x, dz = fz - z, D = Math.hypot(dx, dz); let k = sc ? clamp(1 - D / sc, 0, 1) : 1; if (ex !== 1) k = Math.pow(k, ex); if (k <= 0) continue; const f = Math.abs(pw) * k, u = D > 1e-4 ? 1 / D : 0, g = pw > 0 && D < damp ? D / damp : 1; X += dx * u * g * f * Math.sign(pw); Z += dz * u * g * f * Math.sign(pw); S += f; } return S ? [X / S * SPRINT, Z / S * SPRINT] : [0, 0]; };
// Who takes which place, so that nobody has far to go (Hungarian method).
const assign = (C) => { const n = C.length, u = Array(n + 1).fill(0), v = Array(n + 1).fill(0), P = Array(n + 1).fill(0), way = Array(n + 1).fill(0); for (let i = 1; i <= n; i++) { P[0] = i; let j0 = 0; const mn = Array(n + 1).fill(1e18), used = Array(n + 1).fill(false); do { used[j0] = true; const i0 = P[j0]; let del = 1e18, j1 = 0; for (let j = 1; j <= n; j++) if (!used[j]) { const c = C[i0 - 1][j - 1] - u[i0] - v[j]; if (c < mn[j]) { mn[j] = c; way[j] = j0; } if (mn[j] < del) { del = mn[j]; j1 = j; } } for (let j = 0; j <= n; j++) if (used[j]) { u[P[j]] += del; v[j] -= del; } else mn[j] -= del; j0 = j1; } while (P[j0]); do { const j1 = way[j0]; P[j0] = P[j1]; j0 = j1; } while (j0); } const R = []; for (let j = 1; j <= n; j++) R[P[j] - 1] = j - 1; return R; };
// The formations here give depth from 0 (centre-back) to 1 (striker). This turns it into the engine's -1 to 1.
const DEEP = [[0, -1], [.04, -.7], [.24, -.4], [.36, 0], [.84, .6], [1, 1]], deepOf = (v) => { for (let i = 1; i < DEEP.length; i++) if (v <= DEEP[i][0]) { const [a, A] = DEEP[i - 1], [c, C] = DEEP[i]; return A + (C - A) * (v - a) / (c - a); } return 1; };
export const Brain = {
  // How the chosen style bends the shape: length, width, how far up, how close the passing web is, how often men go.
  styleNow(S) { const s = STYLE[S.style] || STYLE.balanced; S.bend ??= {}; const B = S.bend; B.width = (s.wid - 1) * 1.2; B.own = -(S.line * .05 + S.mental * .03); B.depth = S.mental > 0 ? .05 : 0; B.web = s.web; B.runs = (s.runs - 1) * 4 + S.mental; return B; },
  // Ten times a second: who goes to the ball, who helps him, and a place for everyone else.
  plan(S, att) {
    this.manage(S); const k = S.k, d = this.dir[k], b = this.b, P = S.pl.filter(p => !p.off && !p.gk), own = this.owner, F = this.flight, H = this.isHuman(k), hum = new Set(this.humans.map(h => h.ctrl)); if (!P.length) return;
    let bx = b.x + b.vx * .35, bz = b.z + b.vz * .35; if (F?.lob) { bx = F.tx; bz = F.tz; } const idle = !own && this.freeT > .9 && !this.so; // nobody has gone for it, so a team-mate does
    this.holdLine(S); if (!(S.swapT > this.t)) { S.swapT = this.t + .5; this.swapPlaces(S, P); this.mark(S, P, hum); } for (const p of P) if (p.dyn?.off) p.dyn = p;
    if (!(S.helpT > this.t)) { S.helpT = this.t + 1.5; const m = S.des; S.help = this.best(P.filter(p => p !== m && !hum.has(p)), p => -Math.hypot(p.x - m.x - d * 1.5, p.z - m.z)); } if (!(S.runT > this.t)) { S.runT = this.t + .5; if (att) this.runs(S, P, hum); }
    const pr = this.best(P, p => { if (hum.has(p) && !H) return -99; let t = this.eta(p, bx, bz); if (!att && own && (own.x - p.x) * d < -.8) t += .75; if (p === S.chase) t -= .3; return -t; }); let aid = null;
    if (att) S.chase = !own && !this.recv ? idle && hum.has(pr) ? this.best(P.filter(p => !hum.has(p)), p => -this.eta(p, bx, bz)) : pr : null;
    else {
      S.chase = pr; const c = this.humans.find(h => h.team === k)?.ctrl, second = this.humans.find(h => h.team === k)?.second; // a human who is on the case is left to it
      if (c) { const cn = dist(c, b) < 3.2 && (b.x - c.x) * d > -.6; if (pr === c || cn && !second) S.chase = null; if (pr === c && (!cn || second)) S.chase = this.best(P.filter(q => q !== c && !hum.has(q)), q => -this.eta(q, bx, bz) - ((bx - q.x) * d < -.8 ? .75 : 0)); } if (idle && (!S.chase || hum.has(S.chase))) S.chase = this.best(P.filter(q => !hum.has(q)), q => -this.eta(q, bx, bz));
      // Nobody is dragged out by a man with the ball far from goal: he has to be inside hunting distance.
      const q = S.chase, far = q && own && dist(q, b), hunt = q && (10 + (1 - mind(this.slot(q.dyn || q).role)) * 10) * (.5 * q.stam + .5) * (.5 + (S.t.press + S.press * .3) * .7) * (.3 + .7 * this.D.press); if (far > Math.max(9, hunt) && b.x * d > -5 && this.t - (own.gotAt || 0) < 4) S.chase = null;
      if (own) { aid = this.best(P.filter(p => p !== S.chase && !hum.has(p) && (!p.mk || p.mk === own)), p => -dist(p, own)); if (aid && dist(aid, own) > hunt * .8) aid = null; }
    }
    for (const p of P) { if (p === own || p === S.chase || hum.has(p) && !this.isHuman(k)) continue; p.role2 = p === aid ? this.shepherd(p, own, d) : this.station(p, S); }
  },
  // Cut him off on the line from him to the goal, wherever I can be there first.
  shepherd(p, o, d) { const gx = -HL * d - o.x, gz = -o.z, l = Math.hypot(gx, gz) || 1, mx = o.x - p.x, mz = o.z - p.z, den = 2 * (gx * -mx + gz * -mz), u = Math.abs(den) > 1e-3 ? clamp((mx * mx + mz * mz) / den, 0, 1) : 0, D = Math.max(u * l + .8 + 3, 3.5) ; const k = Math.min(D, l * .9); return [o.x + gx / l * k + o.vx * .14, o.z + gz / l * k + o.vz * .14, 0]; },
  // The state of the game as both sides see it: whose ball it is becoming, and where it has been lately.
  sense(dt) {
    const b = this.b, o = this.owner, F = this.flight; let M = this.mem; if (!M) M = this.mem = { q: [], ax: [], az: [], n: 0, sd: 0 };
    if ((M.n -= dt) <= 0) {
      M.n = .1; M.q.unshift([b.x, b.z]); if (M.q.length > 40) M.q.pop(); let x = 0, z = 0; M.q.forEach((q, i) => { x += q[0]; z += q[1]; M.ax[i] = x / (i + 1); M.az[i] = z / (i + 1); });
      const bx = F?.pass && !o ? F.tx : b.x + b.vx * .4, bz = F?.pass && !o ? F.tz : b.z + b.vz * .4, wait = F?.pass && !o ? Math.max(0, F.at - this.t) : 0, best = [null, null], t = [9, 9];
      for (const p of this.all) { if (p.off || p.gk && p !== o) continue; const e = p === o ? .1 : Math.max(wait, this.eta(p, bx, bz)) + (o ? .3 : 0); if (e < t[p.team]) { t[p.team] = e; best[p.team] = p; } }
      for (const S of this.sides) { const k = S.k; S.des = o?.team === k ? o : this.recv?.team === k ? this.recv : best[k] || S.pl[5]; const g = this.score[1 - k] - this.score[k], tm = .5 + .5 * clamp(this.minute() / 105, 0, 1); S.keen = clamp(.5 + clamp(g * .25, -.5, .5) * tm + S.mental * .2 + (S.t.press - .6) * .15, 0, 1); S.amt = clamp((t[1 - k] + 1.5) / (t[k] + 1.5), .5, 1.5); }
      this.des = t[0] < t[1] ? this.sides[0].des : this.sides[1].des;
    }
    for (const S of this.sides) { S.fade ??= S.amt; S.fade += (S.amt - S.fade) * Math.min(1, .5 * dt); if (o?.hold) S.fade = o.team === S.k ? 1.5 : .5; }
    M.sd += ((this.sides[0].fade - .5) * this.dir[0] + (this.sides[1].fade - .5) * this.dir[1] - M.sd) * Math.min(1, dt / 3);
  },
  ballWas(s) { const M = this.mem, i = clamp(Math.round(s * 10), 1, M.q.length) - 1; return [M.ax[i], M.az[i]]; },
  // Where the shape wants the man with q's job, as p sees it.
  place(p, q, S) {
    const k = S.k, d = this.dir[k], s = this.slot(q), r = s.role, mn = mind(r), D = this.des, near = 1 - nc(dist(D, p), 2, 30), bx = this.ballWas(3.5 * (1 - near * .7))[0], bz = this.ballWas(4 * (1 - near * .5))[1], mix = MIX[r] || {}, st = this.styleNow(S), keen = S.keen;
    const V = (n) => { const m = mix[n]; return [clamp(T[n][0] + (m ? m[0] : 0) + (st[n] || 0), 0, 1), clamp(T[n][1] + (m ? m[1] : 0) + (st[n] || 0) * .4, 0, 1)]; };
    const poss = nc(S.fade - .5, .3, .7), up = nc(bx / HL * d, -.7, .7), bb = (1 - Math.abs(poss * 2 - 1)) * .6, A = clamp(poss * (1 - bb) + up * bb + (keen - .5) * .3, 0, 1), mixv = (v) => v[0] * A + v[1] * (1 - A);
    const dep = .45 * mixv(V('depth')), wid = .95 * mixv(V('width')), ow = V('own'), off = -HL * d * ((ow[0] * 2 - 1) * A + (ow[1] * 2 - 1) * (1 - A)); const sv = V('side'), side = clamp(sv[0] + (mn - .5) * .2 - .3 + keen * .3, 0, 1) * A + clamp(sv[1] + (.5 - mn) * .2 - .3 + (1 - keen) * .3, 0, 1) * (1 - A);
    const sx = .2 * (A * 2 - 1) * d * HL + .8 * this.mem.sd * HL; let cx = clamp(bx * (1 - side) + sx * side + off, -HL, HL), cz = clamp(bz, -HW, HW); cx *= (1 - dep) * .95 + .05; cz *= (1 - wid) * .9 + .1;
    let back = cx - dep * HL * d, front = cx + dep * HL * d; if (back * -d > S.trap * -d) back = clamp(S.trap, -HL, HL);
    let px = deepOf(s.d); const mv = V('mid'), md = (mixv(mv) * .7 + nc(bx / HL * d, -.8, .8) * .3) * 2 - 1, stv = curve(clamp(1 - Math.abs(px * 1.2), 0, 1), 1) * .35; px = px * (1 - stv) + md * stv;
    let x = back + (px * .5 + .5) * (front - back), z = cz - clamp(s.w * (1 + .3 * A), -1.05, 1.05) * d * wid * HW; const X0 = x, Z0 = z;
    { const g = (1 - clamp(Math.abs(bz - z) / (2 * wid * HW), 0, 1)) * (.2 + .8 * Math.abs(bz) / HW) * (.5 * A + .2 * (1 - A)); z = z * (1 - g) + bz * g; }
    // those near the ball gather round it
    const a3 = this.ballWas(3), a2 = this.ballWas(2), fx = a3[0] * A + (a2[0] + D.x) * .5 * (1 - A), fz = a3[1] * A + (a2[1] + D.z) * .5 * (1 - A), bk = back * -d, mx = clamp(fx + d, -HL, HL) * A + Math.min((fx - d * 2) * -d, bk) * -d * (1 - A), mz = fz * .9;
    const ms = nc(bx / HL * d, -.7, .7) * .7 + .3, mk = mixv([.7, .8]) * (.2 + .8 * (Math.pow(ms, .8) * A + Math.pow(1 - ms, .6) * (1 - A))), ds = Math.hypot(mx - X0, (mz - Z0) * .8) / 50;
    if (ds < 1) { const g = clamp(curve(1 - ds, .3) + (1 - nc(Math.abs(ds - .15), 0, .25)) * .1, 0, 1) * mk; x = x * (1 - g) + mx * g; z = z * (1 - g) + (mz * .6 + z * .4) * g; }
    return [clamp(x, -HL, HL), clamp(z, -HW, HW)];
  },
  // Holding the line: how deep the back of the team is willing to be.
  holdLine(S) {
    const d = -this.dir[S.k], b = this.b, k = S.keen, start = 30 + 20 * k, off = 20 + 10 * (1 - k); let deep = HL - start, a = b.x * d; a += off * (1 - nc(a, HL - start - off, HL - 6)); deep = Math.max(deep, a, (b.x + b.vx * .7) * d); const o = this.sides[1 - S.k].des; if (o) deep = Math.max(deep, (o.x + o.vx * .1) * d + 4);
    let l1 = -99, l2 = -99; for (const p of S.pl) if (!p.off) { const u = p.x * d; if (u > l1) { l2 = l1; l1 = u; } else if (u > l2) l2 = u; } deep = Math.max(deep, Math.max(l2, b.x * d, 0) - 4); S.trap = Math.min(deep, HL) * d;
  },
  trapped(x, S) { const d = -this.dir[S.k], a = x * d, f = S.trap * d - 2; return a > f ? (f + 2 * clamp((a - f) / 4, 0, 1)) * d : x; },
  // The three most dangerous of theirs each get a man: goal side, close, and in front of him.
  mark(S, P, hum) {
    const d = -this.dir[S.k], b = this.b, gx = (HL - 2) * d * .8 + b.x * .2, gz = b.z * .2, L = this.opp(S.k).filter(q => !q.off && !q.gk).map(q => [Math.hypot(q.x - gx, q.z - gz) - (q === this.owner ? 5 : 0) - (q.run ? 6 : 0), q]).sort((a, c) => a[0] - c[0]).slice(0, 4); const free = P.filter(p => !hum.has(p)); for (const p of P) p.mk = null;
    for (const [, q] of L) { let m = null, bq = -1; for (const p of free) if (!p.mk) { const v = this.markFit(p, q, d); if (v > bq) { bq = v; m = p; } } if (m) m.mk = q; }
  },
  markFit(p, q, d) {
    const ox = q.x + q.vx * .1, oz = q.z + q.vz * .1, x = p.x + p.vx * .1, z = p.z + p.vz * .1, gx = HL * d - x, gz = -z, l = Math.hypot(gx, gz) || 1, ux = gx / l, uz = gz / l, L = clamp(l, 4, 14), rx = ox - x + ux * .5, rz = oz - z + uz * .5, al = -(rx * ux + rz * uz), ac = Math.abs(rx * uz - rz * ux) / L, good = al > 0;
    let r = clamp(1 - Math.sqrt(nc(good ? Math.abs(al - 2) : Math.abs(al), 0, 60)) * .5 - Math.sqrt(clamp(ac, 0, 1)) * .5, 0, 1); if (!good) r *= .6; return r * .8 + (1 - nc(Math.hypot(ox - x, oz - z), 0, HL * 2)) * .2;
  },
  // Pulled goal side of the man he marks, tighter the nearer that man is to where he could shoot.
  guard(p, x, z, k, S) {
    const q = p.mk; if (!q || k <= 0) return [x, z]; const d = -this.dir[S.k], ox = q.x + q.vx * .5, oz = q.z + q.vz * .5, gx = HL * d - ox, gz = -oz, l = Math.hypot(gx, gz) || 1; let r = clamp(l - (q === this.des ? 24 : 8), 1.1, HL), sx = ox + gx / l * r, sz = oz + gz / l * r; if (sx * d > S.trap * d && Math.abs(gx) > .5) { const u = clamp((S.trap - ox) / gx, 0, 1); sx = ox + gx * u; sz = oz + gz * u; r = Math.hypot(sx - ox, sz - oz); }
    const mx = sx - x, mz = sz - z, m = Math.hypot(mx, mz) || 1, sl = clamp(m - (r - 4), 0, m); let tx = x + mx / m * sl, tz = z + mz / m * sl; const late = Math.hypot(sx - p.x - p.vx * .14, sz - p.z - p.vz * .14) - r; if (late > 0) { const hx = HL * d - tx, hz = -tz, h = Math.hypot(hx, hz) || 1; tx += hx / h * late * .7; tz += hz / h * late * .7; } return [x * (1 - k) + tx * k, z * (1 - k) + tz * k];
  },
  // Offering himself: towards his place, away from whoever blocks the pass, off his team-mates' toes, neither
  // on top of the man with the ball nor out of his reach. A runner is pulled at the goal instead.
  offer(p, bx, bz, S, run) {
    const k = S.k, d = this.dir[k], b = this.b, r = this.slot(p.dyn || p).role, mn = mind(r), m = S.des, x = p.x + p.vx * .1, z = p.z + p.vz * .1, mx = m.x + m.vx * .1, mz = m.z + m.vz * .1, F = [], web = .75 * (this.styleNow(S).web || 1);
    { let hx = bx; if (p === S.help) hx += d * (.3 + .7 * mn) * 12; else hx += d * Math.pow(mn, 1.5) * 22 * curve(1 - nc(Math.abs(-(Math.sign(mz) || 1) * 8 - z), 0, 30), 1); pull(F, hx, bz, .7 * (.3 + .7 * nc(Math.hypot(hx - x, bz - z), 0, 20))); }
    if (run) pull(F, d * HL, z * .5, 2);
    const near = (L, X, Z, n) => L.filter(q => !q.off).map(q => [Math.hypot(q.x - X, q.z - Z), q]).sort((a, c) => a[0] - c[0]).slice(0, n);
    for (const [, q] of near(this.opp(k), mx * .3 + x * .7, mz * .3 + z * .7, 3)) { const ox = q.x + q.vx * .1, oz = q.z + q.vz * .1, l = Math.hypot(ox - mx, oz - mz) || 1; push(F, ox + (ox - mx) / l * 2, oz + (oz - mz) / l * 2, .3 * SHY(r) * (run ? .5 : 1), run ? 2 : 5, .7); }
    if (S.fade >= 1.02) for (const [, q] of near(this.mates(k), x, z, 6)) if (q !== p) push(F, q.x + q.vx * .1, q.z + q.vz * .1, .4, 14 * web);
    if (S.fade >= 1.06) for (const t of [.2, .35, .5, .65]) push(F, b.x + b.vx * t, b.z + b.vz * t, 1, 2, .5);
    pull(F, mx, mz, .45, 28 * web); push(F, mx, mz, .45, 16 * web); const v = field(F, x, z, 7), L = this.offLine(k); let X = x + v[0]; if (X * d > L - .3) X = (L - .3) * d; return [clamp(X, -HL + .5, HL - .5), clamp(z + v[1], -HW + .5, HW - .5)];
  },
  // Everybody without the ball: where to be now.
  station(p, S) {
    const s = this.slot(p), r = s.role, b1 = BACK[r], fw = mind(r) > .8, w = fw ? .8 : b1 ? 1 : .9, g = curve(w * nc(dist(p, this.des), 15, 20), 1), A = this.place(p, p, S), B = p.dyn && p.dyn !== p ? this.place(p, p.dyn, S) : A; let x = A[0] * g + B[0] * (1 - g), z = A[1] * g + B[1] * (1 - g); p.home = [x, z];
    const k = nc(S.fade - .5, b1 ? .2 : .1, b1 ? .9 : fw ? .6 : .7), run = S.runner === p && this.t < S.runEnd && k > (fw ? .7 : .8) && !b1, o = this.offer(p, x, z, S, run); if (run) { x = o[0]; z = o[1]; } else { x = x * (1 - k) + o[0] * k; z = z * (1 - k) + o[1] * k; }
    const mn = mind(this.slot(p.dyn || p).role), q = this.guard(p, x, z, Math.pow(clamp((b1 ? 1.9 : fw ? 1.3 : 1.5) - mn - S.fade, 0, 1), .7), S); x = q[0]; z = q[1]; if (!fw) x = this.trapped(x, S); return [clamp(x, -HL + 1, HL - 1), clamp(z, -HW + .8, HW - .8), run ? 1 : 0];
  },
  // Nobody sprints ninety minutes: how hard he goes depends on how far away the play is, and what he has left.
  effort(p, D, S) {
    let v = D * 2.6; if (v > p.top) v = p.top + (v - p.top) * .1; const o = this.sides[1 - S.k].des, f = p.stam, a = o ? dist(p, o) : 0, tp = clamp(S.fade - .5, 0, 1), mn = mind(this.slot(p.dyn || p).role), lazy = nc(a, 20 * (f * .8 + .2), 65 * (f * .5 + .5)) * (.5 + (mn + tp * (1 - mn * 2)) * .5); p.av = lerp(p.av ?? 0, Math.hypot(p.vx, p.vz), .02);
    let r = v * (1 - lazy); if (v >= 3.5) r = Math.max(r, 3.5); const br = clamp(Math.pow(1 - nc(p.av, 0, SPRINT), .8 - at(p.d.sta ?? p.d.phy) * .2) * 1.2, 0, 1); return Math.min(r, p.top, p.top * (br * lazy + 1 - lazy));
  },
  // Is there a run to be made? Somebody about 26 m ahead of the ball, not too far from it, with room to go into.
  runs(S, P, hum) {
    if (this.t < (S.runEnd ?? 0) || S.fade < 1 || this.lastTeam !== S.k) return; const m = S.des, d = this.dir[S.k]; let R = null, bd = 99; for (const p of P) { if (p === m || hum.has(p) || p.run || BACK[this.slot(p).role]) continue; const e = Math.hypot(p.x - m.x - d * 26, p.z - m.z); if (e < bd) { bd = e; R = p; } } if (!R) return;
    let v = Math.sqrt(1 - nc(dist(R, m), 0, 40)); const sx = R.x + d * 10, sz = R.z * .8, L = this.opp(S.k).filter(q => !q.off).map(q => Math.hypot(q.x - sx, q.z - sz)).sort((a, c) => a - c).slice(0, 4); let room = 1; for (const o of L) room -= Math.sqrt(curve(1 - nc(o, 0, 15), 1)) * .3; if (v * room >= .5 - .1 * (this.styleNow(S).runs || 0) - (this.isHuman(S.k) ? .1 : 0)) { S.runner = R; S.runEnd = this.t + 4; }
  },
  swapPlaces(S, P) { const A = P.map(p => this.place(p, p, S)), C = P.map(p => A.map(a => { const e = Math.hypot(p.x + p.vx * .5 - a[0], p.z + p.vz * .5 - a[1]); return e * e; })), R = assign(C); P.forEach((p, i) => { p.dyn = P[R[i]]; }); },
  // --- the man on the ball -----------------------------------------------------------------------
  room(k, x, z, r, t) { let s = 0; for (const q of this.opp(k)) { if (q.off || q.gk) continue; let ox = q.x + q.vx * .2, oz = q.z + q.vz * .2; const dx = x - ox, dz = z - oz, D = Math.hypot(dx, dz) || 1, g = Math.min(D, SPRINT * Math.max(0, t - .2)); s += 1 - Math.min(D - g, r) / r; } return 1 - nc(s, 0, 2.5); },
  worth(q, mn) { const k = q.team, d = this.dir[k], w = 2 + mn * 6, f = Math.pow(1 - clamp(Math.hypot(HL * d - q.x, q.z) / (HL * 2), 0, 1), 1.5); return (this.room(k, q.x + d * SPRINT * .5, q.z, 5, .5) * .4 + this.room(k, q.x + q.vx * .1, q.z + q.vz * .1, 5, .1) * .3 + f * w) / (.7 + w); },
  // The chance that a ball gets there. kind: 0 along the grass, 1 ahead of him, 2 over the top.
  odds(p, x, z, kind, fast = 1) {
    const ox = p.x + p.vx * .12, oz = p.z + p.vz * .12, dx = x - ox, dz = z - oz, l2 = dx * dx + dz * dz || 1, l = Math.sqrt(l2); let bad = kind === 2 ? .4 : 0; for (const q of this.opp(p.team)) { if (q.off) continue; const qx = q.x + q.vx * .2 - ox, qz = q.z + q.vz * .2 - oz, u = (qx * dx + qz * dz) / l2; if (u < 0 || u > 1.2 || kind === 2 && u >= .2 && u <= .65) continue; const e = Math.abs(qx * dz - qz * dx) / l, c = Math.min(u, 1); bad += clamp((.4 + l * c * .065 + (kind === 2 && u > .5 ? 2.5 : 0)) / fast - (e + 1) / SPRINT + .5, 0, 1); } return 1 - clamp(bad, 0, 1);
  },
  pickPass(p, held) {
    const k = p.team, d = this.dir[k], mn = mind(this.slot(p.dyn || p).role), here = this.worth(p, mn), long = Math.pow(nc(held, 0, 5), 2), need = .06 * (1 - mn), tw = 1 + mn * mn * 10, min = .2 * (1 - mn) - long * .1, L = this.offLine(k); let best = null, bv = .1 - long * .05;
    for (const m of this.mates(k)) { if (m === p || m.off || m.x * d > L + .2 && m.x * d > this.b.x * d) continue; const D = dist(p, m); if (D < 4 || D > 48) continue; const v = this.worth(m, mn) * (m.gk ? .7 : 1) - here; if (v <= need) continue; const t = clamp(.7 + D * .03, 0, .5), x = m.x + m.vx * t, z = m.z + m.vz * t, o0 = this.odds(p, x, z, 0), o1 = this.odds(p, x + d * D * .2, z, 1), o2 = D < 10 ? 0 : this.odds(p, x, z, 2), o = Math.max(o0, o1, o2), kind = o0 >= o1 && o0 >= o2 ? 0 : o1 >= o2 ? 1 : 2, r = (v * tw + o) / (tw + 1); if (r > bv && o > min) { bv = r; best = { m, kind, o, v }; } } return best;
  },
  // Which way to run with it: away from them, away from the lines, towards their goal.
  weave(p) {
    const k = p.team, d = this.dir[k], x = p.x + p.vx * .25, z = p.z + p.vz * .25, F = [], L = this.opp(k).filter(q => !q.off).map(q => [dist(p, q), q]).sort((a, c) => a[0] - c[0]).slice(0, 5); for (const [, q] of L) push(F, q.x + q.vx * .25, q.z + q.vz * .25, 2, 10);
    push(F, p.x, (HW + 5) * (Math.sign(p.z) || 1), 4, 20, .7); push(F, (HL + 5) * (Math.sign(p.x) || 1), p.z, 4, 20, .7); pull(F, HL * d, p.z * .25 * (1 - Math.pow(Math.abs(p.x) / HL, 2)), .725 + mind(this.slot(p.dyn || p).role) * .05); const v = field(F, x, z, 1); return [Math.atan2(v[0], v[1]), Math.hypot(v[0], v[1]) * 2.6];
  },
};
