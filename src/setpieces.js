// Dead balls. Every restart has the same life: a layout says where each man belongs, everybody walks
// there while the ball is dead, the taker sets himself behind it, runs up and strikes it, and the men
// in the box make their runs as he does. Corners and free kicks into the box follow a rehearsed routine.
import { Ball, HL, HW, GW, GH, BR, G, loft } from './ball.js';
import { clamp, lerp, sst, wrap, dist } from './util.js';
const at = (v) => v / 100, sk = (p, k, f) => (p.d[k] ?? p.d[f]) / 100 * p.q, T = new Ball(), CLEAR = 9.15;
// Where the ball goes (metres out from the goal line, metres towards the taker's side) and its flight.
export const ROUTINES = {
  far: { name: 'Far post', at: [7, -4.6], ang: .56, h: 1.95 },
  near: { name: 'Near post', at: [5.2, 3.6], ang: .4, h: 1.8 },
  spot: { name: 'Penalty spot', at: [9.8, -.4], ang: .5, h: 1.9 },
  crowd: { name: 'Crowd the keeper', at: [4.4, -.8], ang: .5, h: 2.05, curl: 1 },
  edge: { name: 'Edge of the box', at: [17.5, 2.5], ang: .3, h: .5 },
  short: { name: 'Short corner' },
};
export const STYLES = { curl: 'Curled', dip: 'Dipping', knuckle: 'Knuckleball' };
const RK = Object.keys(ROUTINES), SK = Object.keys(STYLES);
// Runs: where each attacker starts, where he ends up, and how late he goes (seconds after the strike).
const RUNS = {
  far: [[[12.5, -1.5], [6.6, -5], -.2], [[11, 2], [5.4, 2.6], -.3], [[13.5, .5], [8, -1.2], 0], [[12, -4.5], [8, -7.5], .1], [[5, .8], [3.2, -.5], 0]],
  near: [[[12, 0], [5, 3.6], -.25], [[12.5, 2.5], [6.4, 5], -.35], [[12, -3], [6, -.8], 0], [[13, -5], [5.4, -4.6], 0], [[5, .8], [3, 1.2], 0]],
  spot: [[[15.5, -2.5], [9.6, -.5], -.05], [[10.5, 1], [4.8, 3.4], -.3], [[10.5, -2], [5.4, -4.4], -.3], [[14, 2], [9.6, 2.6], 0], [[5, .8], [3, -.4], 0]],
  crowd: [[[6.5, -1.5], [4.4, -1], -.1], [[5, 1.2], [4, .6], 0], [[3.6, -.4], [3, -.6], 0], [[11, -3], [6, -4.4], -.2], [[11.5, 1.5], [6, 2.8], -.2]],
};
RUNS.edge = RUNS.far; RUNS.short = RUNS.spot;
export const SetPieces = {
  ground(p) { return p.act && ['fall', 'getup', 'slide', 'dive'].includes(p.act.type); },
  best11k(A, f) { return A.slice().sort((a, b) => f(b) - f(a)); },
  // --- the layout ---------------------------------------------------------------------------------
  layout(N) {
    const k = N.team, d = this.dir[k], b = this.b, bx = b.x, bz = b.z, { kind } = N; let { x, z } = N; if (kind === 'pen') { x = d * (HL - 11); z = 0; }
    const A = this.sides[k].pl.filter(p => !p.off && !p.sent), O = this.sides[1 - k].pl.filter(p => !p.off && !p.sent), Af = A.filter(p => !p.gk), Of = O.filter(p => !p.gk), S = new Map(), sg = Math.sign(z) || 1;
    const L = { kind, team: k, x, z, spots: S, runs: [], marks: new Map(), wall: [], indirect: N.indirect, from: null }; const put = (p, X, Z) => { if (p) S.set(p, [clamp(X, -HL + .4, HL - .4), clamp(Z, -HW + .3, HW - .3)]); };
    b.x = x; b.z = z; for (const p of [...A, ...O]) { const s = this.shape(p, p.team === k); put(p, s[0], s[1]); } b.x = bx; b.z = bz;
    const by = (f) => this.best11k(Af, f), G2 = (o, w) => [d * (HL - o), sg * w], D = Math.hypot(d * HL - x, z), up = x * d; let M; const near = (o) => by(p => -Math.hypot(p.x - x, p.z - z) - (this.ground(p) ? 20 : 0) - (o && ['CB', 'ST'].includes(p.d.role) ? 12 : 0));
    if (Af.length > 3 && (kind === 'corner' || kind === 'free' && up > 8 && D < 46)) { // into the box
      const cor = kind === 'corner', direct = L.direct = !cor && D < 33 && up > 15; L.cross = 1; L.cut = cor || direct; const foot = (p) => cor ? p.side * sg * d : 0;
      M = L.p = direct ? by(p => sk(p, 'fka', 'sho') * 1.3 + sk(p, 'cur', 'pas'))[0] : by(p => sk(p, 'cro', 'pas') + at(p.d.pas) * .5 + foot(p) * .02 - (p.d.role === 'CB' ? .3 : 0))[0];
      const rest = Af.filter(p => p !== M), box = this.best11k(rest, p => at(p.d.phy) + (p.d.h || 1.8) * 1.4 + sk(p, 'hea', 'phy') * .8 + (['CB', 'ST'].includes(p.d.role) ? .5 : 0)).slice(0, cor ? 5 : direct ? 3 : 4), out = rest.filter(p => !box.includes(p)); L.box = box;
      L.routine = N.routine || (cor ? 'far' : 'spot'); const line = cor ? 0 : Math.min(HL - 1, Math.max(HL - 17, up + 3)); L.line = line;
      box.forEach((p, i) => { if (cor) { const s = G2(...RUNS.far[i][0]); put(p, ...s); } else put(p, d * (line - .7), (i - (box.length - 1) / 2) * 2.7 - sg * 1.5); });
      const byNear = this.best11k(out, p => -Math.hypot(this.shapeZ(p) - z, 0)); const sh = byNear[0]; if (cor) { put(sh, d * (HL - 5.5), sg * (HW - 8.5)); L.short = sh; } else put(sh, x - d * 2, z + sg * Math.min(7, HW - 2 - Math.abs(z)) || 6);
      const ed = this.best11k(out.filter(p => p !== sh), p => at(p.d.sho) + (p.d.role === 'CB' ? -1 : 0)); put(ed[0], ...G2(20.5, cor ? 2.5 : -4)); L.edge = ed[0]; if (ed[1]) put(ed[1], ...G2(24, cor ? -9 : 9)); ed.slice(2).forEach((p, i) => put(p, d * (3 - i * 2), i ? 8 : -7));
      // The other side: a wall if it can be shot, the big men on their big men, two guarding space, one left up.
      const df = this.best11k(Of, p => p.d.def + (p.d.h || 1.8) * 40); let free = df.slice(); const use = (p) => { free = free.filter(q => q !== p); return p; };
      if (direct) { const n = D < 21 ? 5 : D < 27 ? 4 : 3, w = this.best11k(free, p => (p.d.h || 1.8) * 100 - p.d.def * .6 + (p.d.role === 'ST' ? -40 : 0)).slice(0, n), side = Math.abs(z) < 3 ? (M.side > 0 ? 1 : -1) * d : Math.sign(z), ga = Math.atan2(d * HL - x, side * GW * .62 - z); w.forEach((p, i) => { const o = (i - (n - 1) / 2) * .56; put(use(p), x + Math.sin(ga) * CLEAR + Math.cos(ga) * o, z + Math.cos(ga) * CLEAR - Math.sin(ga) * o); }); L.wall = w; L.wside = side; }
      const tallest = this.best11k(box, p => (p.d.h || 1.8) + at(p.d.phy) * .2); tallest.forEach((m, i) => { const q = free[0]; if (!q || i > (cor ? 4 : 5)) return; use(q); const s = S.get(m); L.marks.set(q, m); put(q, cor ? s[0] + d * .8 : d * (line + 1), s[1] * (cor ? .93 : 1) + (cor ? 0 : .4)); });
      if (cor && free.length) put(use(free[0]), ...G2(4.6, 3.2)); if (cor && free.length > 2) put(use(this.best11k(free, p => p.d.pas)[0]), ...G2(1, 3.3)); if (free.length) { const e = use(free[0]); put(e, ...G2(18.5, cor ? 1.5 : -3)); } if (free.length > 1 && L.short) { const e = use(this.best11k(free, p => -Math.abs(this.shapeZ(p) - z))[0]); put(e, d * (HL - 9), sg * (HW - 14)); } free.forEach((p, i) => put(p, d * (6 - i * 3), i % 2 ? 9 : -6));
      const g = O.find(p => p.gk); if (g) { if (direct) put(g, d * (HL - .9), -L.wside * 1.15); else put(g, d * (HL - (cor ? 1.2 : 2.2)), cor ? -sg * .5 : z * .05); }
      const ca = Math.atan2(d * HL - x, -z), back = cor ? 2.7 : 3.3, a = cor ? Math.atan2(d * (HL - 8) - x, -z) : ca, q = a + M.side * .42; L.from = cor ? [x - Math.sin(q) * back, z - Math.cos(q) * back] : [x - Math.sin(q) * back, z - Math.cos(q) * back]; L.ang = a;
    } else if (kind === 'throw') {
      M = L.p = near(1)[0]; L.hand = 1; L.from = [x, z + sg * .3]; L.ang = sg > 0 ? Math.PI : 0; const long = up > HL - 24 && at(M?.d.phy || 0) > .72; L.long = long; const nr = near().filter(p => p !== M).slice(0, 3); nr.forEach((p, i) => put(p, x + [d * 8.5, -d * 6.5, d * 1.5][i], z - sg * [5, 6.5, 11][i])); const mk = this.best11k(Of, p => -Math.hypot(p.x - x, p.z - z)).slice(0, 3); mk.forEach((p, i) => { const s = S.get(nr[i]); if (s) { put(p, s[0] - d * -1.7, s[1] - sg * .9); L.marks.set(p, nr[i]); } }); L.show = nr;
    } else if (kind === 'goalkick') {
      M = L.p = A.find(p => p.gk); L.from = [x - d * 3.1, z + .7 * (M?.side || 1)]; L.ang = d > 0 ? Math.PI / 2 : -Math.PI / 2; const cb = Af.filter(p => ['CB'].includes(this.slot(p).role)).slice(0, 2); cb.forEach((p, i) => put(p, -d * (HL - 9), (i ? 1 : -1) * 13)); for (const p of Of) { const s = S.get(p); if (s[0] * -d > HL - 18 && Math.abs(s[1]) < 22) s[0] = -d * (HL - 19); }
    } else if (kind === 'pen') {
      M = L.p = by(p => sk(p, 'pen', 'sho'))[0]; L.cut = 1; L.from = [x - d * 3.4, (M?.side || 1) * d]; L.ang = d > 0 ? Math.PI / 2 : -Math.PI / 2; const g = O.find(p => p.gk); if (g) S.set(g, [d * (HL - .12), 0]); [...Af.filter(p => p !== M), ...Of].forEach((p, i) => { const w = (i - 8.5) * 1.75; put(p, d * (HL - 17.4 - (Math.abs(w) < 7.6 ? 3.3 : 0) - (i % 3) * .8), w); });
    } else { M = L.p = near()[0]; const a = L.ang = Math.atan2(d, -z * .012); L.from = [x - Math.sin(a) * 2, z - Math.cos(a) * 2]; }
    if (!M) M = L.p = A[0]; if (!M) return L; if (!L.from) L.from = [x - d * 2, z]; S.delete(M); S.set(M, L.from); for (const p of O) if (!p.gk || kind !== 'pen') { const s = S.get(p), r = kind === 'throw' ? 2.2 : CLEAR + .15, q = Math.hypot(s[0] - x, s[1] - z); if (q < r && !L.wall.includes(p)) { const a = q > .3 ? Math.atan2(s[0] - x, s[1] - z) : Math.atan2(-d, 0); s[0] = clamp(x + Math.sin(a) * r, -HL + .5, HL - .5); s[1] = clamp(z + Math.cos(a) * r, -HW + .5, HW - .5); } }
    return L;
  },
  shapeZ(p) { const s = this.slot(p); return s.w * -this.dir[p.team] * 27; },
  // Called when the whistle's echo is over: the ball goes down and it is up to the taker.
  arrange() {
    const N = this.next; this.autoSubs(); let L = this.plan_; if (!L || L.N !== N || this.all.some(p => (p.off || p.sent) === L.spots.has(p))) { L = this.layout(N); L.N = N; } this.plan_ = null; const snap = L.cut || N.snap || this.so || this.prac, b = this.b, k = N.team, d = this.dir[k];
    if (snap) this.clearAll(); else { for (const p of this.all) { if (p.sent && !p.off) { p.off = true; p.x = 0; p.z = 60; p.act = null; } p.hold = 0; p.aimFace = null; p.jockey = p.shield = 0; p.run = p.save = null; p.cool = 0; delete p.dirx; delete p.dirz; } this.flight = null; this.offs = null; this.recv = null; }
    this.state = 'set'; this.st = 0; b.set(L.x, BR, L.z); this.poss = this.lastTeam = k; this.owner = null;
    if (snap) for (const [p, s] of L.spots) { const far = Math.hypot(p.x - s[0], p.z - s[1]); void far; p.x = p.tx = s[0]; p.z = p.tz = s[1]; p.face = Math.atan2(L.x - p.x, L.z - p.z); if (p === L.p) p.face = L.ang; }
    const sp = this.sp = Object.assign(L, { t: 0, rt: 0, ax: 0, ay: 1.1, style: 'curl', ready: 0 }); for (const p of this.all) { p.wall = 0; p.box = 0; p.sr = null; } for (const p of L.wall) p.wall = 1;
    if (sp.direct) { sp.ax = -(L.wside || 1) * -.85; sp.ay = 2.05; if (this.isHuman(k)) for (const [ax, ay] of [[.85, 1.7], [.85, 2], [.8, 2.2], [.7, 2.35], [-.8, 1.5]]) { sp.ax = (L.wside || 1) * ax; sp.ay = ay; if (!this.shut(this.fkBall(L.p, sp.ax, ay, .45, sp.style))) break; } } if (sp.cross) { if (!this.isHuman(k) && !N.routine) { const r = this.r(); sp.routine = L.kind === 'corner' ? r < .27 ? 'far' : r < .5 ? 'near' : r < .68 ? 'spot' : r < .82 ? 'crowd' : r < .9 ? 'edge' : 'short' : r < .5 ? 'spot' : 'far'; } this.route(sp.routine, 1); }
    this.ctrlSet(k, L.p); if (snap) this.emit('cut', { kind: L.kind }); this.emit('set', { kind: L.kind, team: k, direct: sp.direct, cross: sp.cross });
  },
  // Load a routine: the target for the delivery and everybody's run.
  route(name, quiet) {
    const s = this.sp, R = ROUTINES[name], d = this.dir[s.team], sg = Math.sign(s.z) || 1; s.routine = name; const w = R.at || ROUTINES.spot.at; s.mx = d * (HL - w[0]); s.mz = sg * w[1]; s.runs = [];
    if (s.kind === 'corner') { s.box.forEach((p, i) => { const q = RUNS[name][i]; if (!q) return; s.spots.set(p, [d * (HL - q[0][0]), sg * q[0][1]]); s.runs.push({ p, x: d * (HL - q[1][0]), z: sg * q[1][1], dl: q[2] }); }); if (name === 'edge' && s.edge) { s.spots.set(s.edge, [d * (HL - 24), sg * -1]); s.runs.push({ p: s.edge, x: s.mx, z: s.mz, dl: -.1 }); } if (s.short) s.spots.set(s.short, name === 'short' ? [d * (HL - 4.5), sg * (HW - 6.8)] : [d * (HL - 9), sg * (HW - 11)]); }
    else s.box.forEach((p, i) => { const n = s.box.length; s.runs.push({ p, x: d * (HL - [7, 5.5, 9.5, 6, 11][i]), z: [-sg * 4.5, sg * 2.5, 0, -sg * 1.5, sg * 4][i] * (n < 4 ? .9 : 1), dl: .02 + i * .04 }); });
    if (!quiet) this.emit('routine', { team: s.team, name: R.name });
  },
  // --- everyone but the taker while the ball is dead ------------------------------------------------
  standBy() {
    if (this.state === 'dead') { const N = this.next; if (!N || this.st < .35) { for (const p of this.all) if (!p.off) { delete p.dirx; delete p.dirz; p.want = Math.min(p.want, 1.5); p.jockey = 0; } return; } if (!this.plan_ || this.plan_.N !== N) { this.plan_ = this.layout(N); this.plan_.N = N; } }
    const s = this.state === 'dead' ? this.plan_ : this.sp, k = s.team; if (!s.p) return; const t = this.t; for (const p of this.all) {
      if (p.off || p === s.p && s.taken) continue; const q = p.sr && this.state === 'set' ? [p.sr.x, p.sr.z] : s.spots?.get(p); p.stance = p.gk && p !== s.p ? 1 : 0; p.jockey = p.stance; if (p.human_) { p.human_ = 0; continue; } delete p.dirx; delete p.dirz; if (!q || this.so) { p.tx = p.x; p.tz = p.z; p.want = 0; continue; }
      let x = q[0], z = q[1]; const m = s.marks?.get(p); if (this.state === 'set' && m && s.cross) { const gx = -HL * this.dir[p.team], gd = Math.hypot(gx - m.x, m.z) || 1; x = m.x + (gx - m.x) / gd * .85; z = m.z - m.z / gd * .85; }
      else if (this.state === 'set' && s.kind === 'corner' && p.team === k && s.box?.includes(p) && !p.sr) { x += Math.sin(t * 1.3 + p.i * 2.1) * .7; z += Math.cos(t * 1.1 + p.i * 1.7) * .8; } // never still in the box
      else if (this.state === 'set' && s.show?.includes(p)) { const w = Math.floor(t / 1.25 + p.i * .37), a = (w * 2.4 + p.i) % 6.28; x += Math.sin(a) * 2.6; z += Math.cos(a) * 1.8; }
      if (p.team !== k && !p.wall && !p.gk && s.kind !== 'throw') { const ox = x - s.x, oz = z - s.z, r = Math.hypot(ox, oz) || 1; if (r < CLEAR + .35) { x = s.x + ox / r * (CLEAR + .35); z = s.z + oz / r * (CLEAR + .35); } }
      p.tx = clamp(x, -HL + .3, HL - .1); p.tz = clamp(z, -HW + .2, HW - .2); const D = Math.hypot(p.tx - p.x, p.tz - p.z); if (p === s.p && s.from) { p.tx = s.from[0]; p.tz = s.from[1]; p.want = clamp(Math.hypot(p.tx - p.x, p.tz - p.z) * 1.6, 1.4, 5.6); } else if (p.sr && this.state === 'set' || m && m.sr) p.want = p.top * .95; else p.want = p.wall ? 2.4 : p.team !== k && Math.hypot(p.x - s.x, p.z - s.z) < CLEAR + .2 && s.kind !== 'throw' ? 4.4 : D > 14 ? 5.2 : D > 6 ? 3.6 : m && s.cross ? 3.2 : 1.9;
    }
  },
  // --- the taker -------------------------------------------------------------------------------------
  setPiece(dt) {
    const s = this.sp; s.t += dt; const p = s.p, H = this.humanOf(p), b = this.b; if (s.live) return; if (s.kind === 'kickoff') { p.want = 0; p.tx = p.x; p.tz = p.z; if (!H && s.t > .9 && !s.taken) this.takeSet(null); else if (H && s.t > 15 && !s.taken) this.takeSet(null); return; }
    if (s.go) return this.runUp(dt); if (s.taken) return;
    const D = Math.hypot(p.x - s.from[0], p.z - s.from[1]); if (!s.ready) { if (D < .45 || s.t > 5 || this.so) { s.ready = 1; s.rt = s.t; if (D > .45 && !this.so) { p.x = s.from[0]; p.z = s.from[1]; } } } if (s.ready) p.aimFace = s.aimA ?? s.ang; if (!s.ready) return;
    if (s.queued) { const q = s.queued; s.queued = null; return this.takeSet(q); }
    const w = s.t - s.rt; if (H && s.t < (this.so ? 12 : 16)) return; const walled = !s.wall.length || s.wall.every(q => { const c = s.spots.get(q); return Math.hypot(q.x - c[0], q.z - c[1]) < .9; }); if (w < (s.kind === 'throw' ? .55 : s.kind === 'pen' ? 1.5 : s.cross ? 1.5 : .7) || !walled && w < 4) return; this.takeSet(null);
  },
  // Paces it out: the last stride is timed so that the foot arrives when the leg swings through.
  runUp(dt) {
    const s = this.sp, g = s.go, p = s.p, b = this.b; g.t += dt; if (g.struck) { if (p.act?.set) this.goRuns(p.act.contact - p.act.t); else if (p.act?.type !== g.type && g.t > 4) { s.go = null; s.taken = 0; } return; } const a = g.a, L = p.side, px = b.x - Math.sin(a) * .36 - Math.cos(a) * L * -.16, pz = b.z - Math.cos(a) * .36 + Math.sin(a) * L * -.16, dx = px - p.x, dz = pz - p.z, r = Math.hypot(dx, dz) || .001, v = Math.hypot(p.vx, p.vz);
    this.goRuns(r / g.v + g.wind * .5); if (g.type === 'throwin') { if (!g.on) { g.on = g.struck = 1; p.aimFace = a; this.strike(p, g, .5); } return; }
    if (r < Math.max(v, 1.6) * g.wind + .04 || g.t > 2.4) { g.struck = 1; p.vx = dx / g.wind; p.vz = dz / g.wind; const l = Math.hypot(p.vx, p.vz); if (l > 7) { p.vx *= 7 / l; p.vz *= 7 / l; } p.dirx = dx / r; p.dirz = dz / r; p.want = Math.min(l, 7); p.aimFace = a - g.open * p.side * -1; this.strike(p, g, g.wind); return; }
    p.dirx = dx / r; p.dirz = dz / r; p.want = g.v; p.aimFace = r < 1.6 ? a : null;
  },
  strike(p, g, wind) {
    const s = this.sp; this.setAct(p, { type: g.type, contact: wind, dur: wind + (g.type === 'pass' ? .4 : .55), lock: wind + .12, side: p.side, slow: 1, hb: BR, ang: g.open * p.side * -1, set: 1, fn: () => { if (this.sp !== s || this.state !== 'set') return;
      p.aimFace = null; delete p.dirx; delete p.dirz; p.want = 1.5; s.live = 1; this.owner = null; for (const q of this.all) { q.box = 0; q.think = Math.min(q.think, .25); } this.state = 'set'; g.fn(); this.state = 'play'; this.st = 0; s.fid = this.flight?.id;
      for (const q of this.all) if (q.wall) { q.wall = 0; if (this.flight?.shot && this.r() < .85) { const j = .42 + this.r() * .2; this.setAct(q, { type: 'head', contact: Math.min(.36, CLEAR / Math.hypot(this.b.vx, this.b.vz)), dur: .72, lock: .5, slow: .3, jump: { up: Math.sqrt(2 * j / G), v: Math.sqrt(2 * G * j) }, fired: 1 }); } }
    } });
  },
  goRuns(eta) { for (const r of this.sp.runs) if (!r.off && eta <= -r.dl) { r.off = 1; if (!this.humanOf(r.p)) this.sendRun(r); } }, // seconds until the strike
  sendRun(r) { r.p.sr = { x: r.x + this.r.g() * .5, z: r.z + this.r.g() * .6, end: this.t + 2.6 }; },
  // Off-ball men keep to their run or their man until somebody touches the delivery.
  onRun(p) {
    const s = this.sp; if (!s || !s.live || !s.cross || this.flight?.id !== s.fid || this.st > 2.6) return false; if (p.sr) { p.tx = p.sr.x; p.tz = p.sr.z; const D = Math.hypot(p.tx - p.x, p.tz - p.z); p.want = D > 1 ? p.top * .96 : 2; return true; }
    const m = s.marks.get(p); if (m) { const gx = -HL * this.dir[p.team], gd = Math.hypot(gx - m.x, m.z) || 1; p.tx = m.x + m.vx * .22 + (gx - m.x) / gd * .7; p.tz = m.z + m.vz * .22 - m.z / gd * .7; p.want = p.top * .95; return true; } return false;
  },
  // --- striking it --------------------------------------------------------------------------------------
  takeSet(C) { // C = {kind: pass|lob|shot, dir: [x,z], pow, fin, low} or null for the computer's own choice
    const s = this.sp, p = s.p, b = this.b, k = s.team, d = this.dir[k]; if (s.taken || s.live) return; const dir = C?.dir || null, r = this.r;
    if (s.kind === 'kickoff') { s.taken = 1; s.runs = []; const m = dir && this.pickMate(p, dir, 2, 40) || s.to; s.go = { t: 0, struck: 1 }; p.aimFace = Math.atan2(m.x - p.x, m.z - p.z); return this.strike(p, { type: 'pass', open: 0, fn: () => this.pass(p, m, {}) }, .18); }
    if (!s.ready) { s.queued = C || {}; return; } const go = (type, x, z, fn, o = {}) => { s.taken = 1; const a = Math.atan2(x - b.x, z - b.z); s.go = { t: 0, type, a, fn, open: o.open || 0, v: o.v || 4.6, wind: o.wind || (type === 'pass' ? .16 : .24) }; };
    if (C && !C.kind) C = null;
    if (s.kind !== 'pen' && !this.mates(k).some(q => q !== p && !q.off && !q.gk)) return go('lob', b.x + d * 9, 0, () => this.launch(p, { vx: d * 12, vy: 6, vz: -Math.sign(b.z) * 3 }, { clear: 1, lob: 1, tx: b.x + d * 14, tz: 0, at: this.t + 1.3 })); // nobody else out there
    if (s.kind === 'throw') { const far = C ? C.kind === 'lob' || C.kind === 'shot' : s.long && r() < .6, mx = far ? 17 + 15 * at(p.d.phy) : 17; let m = dir ? this.pickMate(p, dir, 2, mx) : null; if (!m) { let bs = -99; for (const q of this.mates(k)) if (q !== p && !q.off && !q.gk) { const D = dist(p, q); if (D > mx) continue; const o = this.nearOpp(q, 6), v = (o ? dist(o, q) : 6) * .22 + (q.x - p.x) * d * (far ? .05 : .015) - D * .025; if (v > bs) { bs = v; m = q; } } } m = m || this.nearestTo(k, p.x, p.z, p);
      return go('throwin', m.x, m.z, () => { b.set(p.x + Math.sin(p.face) * .32, 2.15, p.z + Math.cos(p.face) * .32); const D0 = clamp(dist(p, m), 3, 32), tx = m.x + m.vx * D0 * .045, tz = m.z + m.vz * D0 * .045, e = this.passErr(p, .7) * D0, v = loft(b.x, b.z, tx + r.g() * e, tz + r.g() * e, D0 > 16 ? .52 : .2, D0 > 16 ? 1.7 : D0 > 9 ? 1.1 : .5); this.recv = m; this.switchTo(m); this.kick = { p, pass: 1 }; this.stats[k].pass++; this.tally(p).pass++; this.launch(p, v, { pass: 1, to: m, tx, tz, lob: 1, at: this.t + v.t }); }); }
    if (s.kind === 'pen') { if (!C) s.ax = [-.88, .88, -.72, .8, .06][r.i(5)]; else if (dir && !C.cursor) s.ax = clamp(dir[1] * 1.15, -1.1, 1.1); const pw = C ? C.pow : .35 + r() * .3; const gk = this.sides[1 - k].pl[0], hg = this.humans.find(h => h.team === 1 - k);
      return go('shot', d * HL, s.ax * GW * .8, () => { const aim = s.ax, g = r(); b.y = BR; this.shoot(p, aim, clamp(pw, .1, 1), 'normal'); const save = gk?.save; if (save) { const guess = hg && hg.stick ? Math.sign(hg.stick[1]) : g < .42 ? Math.sign(aim) : g < .84 ? -Math.sign(aim) : 0; if (guess !== Math.sign(aim) || Math.abs(aim) < .15 && guess) { save.z = guess * 2.2; save.y = .8; } save.go = this.t + .02; } }, { v: 4.9 }); }
    if (s.kind === 'goalkick') { if (C && C.kind !== 'pass' || !C && r() < .4) { const f = this.best11k(this.mates(k).filter(q => !q.off && !q.gk), q => q.x * d), D = 24 + 40 * (C?.pow ?? .7), m = dir && this.pickMate(p, dir, 18, 75, { pow: (D - 7) / 36 }) || f[r.i(4)], tx = C && dir && !this.pickMate(p, dir, 18, 75) ? b.x + dir[0] * D : m.x, tz = m.z; return go('lob', tx, tz, () => this.lob(p, m.x + m.vx, m.z + m.vz, m, { ang: .64, h: 1.7 }), { v: 5 }); } let m = dir && this.pickMate(p, dir, 5, 45); if (!m) m = this.safest(p, 40, .006); return go('pass', m.x, m.z, () => this.pass(p, m, {}), { v: 3 }); }
    // free kicks and corners
    const D = Math.hypot(d * HL - b.x, b.z); if (s.direct && !s.indirect && (C ? C.kind === 'shot' : r() < clamp(1.25 - D * .021 - sst(9, 20, Math.abs(b.z)) * .75, .02, .85))) { if (C?.fin) s.style = 'curl'; let pw = C ? C.pow : .5; if (!C) this.fkChoose(p, D); else s.fp = pw; return go('shot', d * HL, s.ax * GW * .7, () => this.fkShot(p, s.ax, s.ay, s.fp, s.style), { v: 5.4, open: s.style === 'curl' ? .18 : 0 }); }
    if (s.cross && s.routine !== 'short' && (!C || C.kind !== 'pass')) { const low = C?.low || C?.kind === 'shot' || s.routine === 'edge' && !C, R = ROUTINES[s.routine], pw = C ? C.pow : .5; return go('lob', s.mx, s.mz, () => { const l = this.cross_(p, s.mx, s.mz, { low, pow: pw, swing: C?.fin ? -1 : 1, R }); const m = this.mates(k).filter(q => q !== p && !q.off && !q.gk).map(q => ({ q, e: this.eta(q, l[0], l[1]) + Math.hypot((q.sr?.x ?? q.x) - l[0], (q.sr?.z ?? q.z) - l[1]) * .15 })).sort((u, v) => u.e - v.e)[0]?.q; this.lob(p, l[0], l[1], m, l[2]); }, { v: 5 }); }
    let m = dir && this.pickMate(p, dir, 2.5, 45); if (!m && s.short && s.kind === 'corner') m = s.short; if (!m) { if (C && C.kind === 'lob' && dir) { const D2 = 12 + 40 * C.pow, X = clamp(b.x + dir[0] * D2, -HL + 3, HL - 3), Z = clamp(b.z + dir[1] * D2, -HW + 2, HW - 2); return go('lob', X, Z, () => this.lob(p, X, Z, this.nearestTo(k, X, Z, p), {}), { v: 4.8 }); } m = this.safest(p, 32, .008, .01); }
    if (C?.kind === 'lob') { const D2 = 12 + 40 * C.pow; m = dir && this.pickMate(p, dir, 8, 60, { pow: (D2 - 7) / 36 }) || m; return go('lob', m.x, m.z, () => this.lob(p, m.x + m.vx * 1.2, m.z + m.vz * 1.2, m, {}), { v: 4.8 }); } return go('pass', m.x, m.z, () => this.pass(p, m, { pow: C?.pow > .3 ? C.pow : undefined }), { v: 3.2 });
  },
  safest(p, mx, cost, fwd = 0) { const d = this.dir[p.team]; let m = null, bs = -99; for (const q of this.mates(p.team)) if (q !== p && !q.off && !q.gk) { const D = dist(p, q); if (D > mx) continue; const v = this.laneSafe(p, q, 1) - D * cost + (q.x - p.x) * d * fwd; if (v > bs) { bs = v; m = q; } } return m || this.nearestTo(p.team, p.x, p.z, p) || this.mates(p.team).find(q => q !== p && !q.off); },
  // Whipped, floated or driven. An inswinger or an outswinger depends on the foot he uses.
  cross_(p, x, z, o) { const s = this.sp, d = this.dir[p.team], sg = Math.sign(s.z) || 1, q = o.R || {}, hit = clamp((o.pow - .86) * 26, 0, 4), a = Math.atan2(x - s.x, z - s.z); void d; const bend = -p.side * o.swing * (s.kind === 'corner' ? 44 : 34); void sg; return [clamp(x + Math.sin(a) * hit, -HL + 1, HL - 1), z + Math.cos(a) * hit, { cross: 1, ang: o.low ? .15 : clamp((q.ang ?? .48) + .1 - o.pow * .2, .3, .66), h: o.low ? .5 : q.h ?? 1.85, curl: o.low ? 0 : bend }]; },
  // A free kick at goal, solved so that it would hit the spot he aims for, then spoiled by his own error.
  fkSolve(tx, ty, tz, v, S, BS) {
    const b = this.b, dx = tx - b.x, dz = tz - b.z, D = Math.hypot(dx, dz), y0 = Math.max(b.y, .16); let ax = Math.atan2(dx, dz), t = D / (v * (1 - .006 * D)), vy = (ty - y0) / t + G * t / 2, V; for (let i = 0; i < 7; i++) { V = { vx: Math.sin(ax) * v, vy, vz: Math.cos(ax) * v, sy: S, sz: BS * Math.sin(ax), sx: -BS * Math.cos(ax) }; T.set(b.x, y0, b.z); T.vx = V.vx; T.vy = vy; T.vz = V.vz; T.sx = V.sx; T.sy = S; T.sz = V.sz; T.knuck = 0; let n = 0; while (Math.abs(T.x - b.x) < Math.abs(dx) - .2 && n++ < 240) T.step(1 / 60, 1); ax += clamp((tz - T.z) / D, -.3, .3) * -Math.sign(dx); vy = clamp(vy + (ty - T.y) / Math.max(n / 60, .2) * .85, -1, 16); } return V;
  },
  fkBall(p, ax, ay, pow, style) { const d = this.dir[p.team], q = sk(p, 'fka', 'sho'), v = (style === 'curl' ? 20 : style === 'dip' ? 22 : 24.5) + pow * 9 + q * 2; return this.fkSolve(d * HL, ay, ax * GW, v, style === 'curl' ? 64 * p.side * -d * d : 0, style === 'curl' ? -6 : style === 'dip' ? -34 : 0); },
  fkShot(p, ax, ay, pow, style) {
    const b = this.b, k = p.team, d = this.dir[k], D = Math.hypot(d * HL - b.x, b.z), q = sk(p, 'fka', 'sho'), er = (.038 + (1 - q) * .11) * (this.isHuman(k) ? .55 : this.D.err) * (1 + pow * .35) * D, over = Math.max(0, pow - .85) * 11, V = this.fkBall(p, ax + this.r.g() * er / GW, clamp(ay + over + this.r.g() * er * .75, .15, 9), pow, style), xg = this.xg(b.x, b.z, k) * .9 + .015;
    if (style === 'knuckle') V.knuck = (this.r() < .5 ? -1 : 1) * (.7 + this.r() * .4); this.stats[k].shots++; this.stats[k].xg += xg; { const s = this.tally(p); s.sh++; s.xg += xg; } this.kick = null; this.launch(p, V, { shot: 1, xg, kind: 'free', D }); this.emit('shot', { p, xg, team: k, D, set: 1 }); this.keeperReact(1 - k);
  },
  // Height of a struck ball where the wall stands.
  overWall(V) { const b = this.b; T.set(b.x, .16, b.z); T.vx = V.vx; T.vy = V.vy; T.vz = V.vz; T.sx = V.sx; T.sy = V.sy; T.sz = V.sz; T.knuck = 0; let n = 0; while (Math.hypot(T.x - b.x, T.z - b.z) < CLEAR && n++ < 80) T.step(1 / 60, 1); return [T.y, T.x, T.z]; },
  shut(V) { const o = this.overWall(V), s = this.sp; return o[0] < 2.3 && s.wall.some(q => { const c = s.spots.get(q) || [q.x, q.z]; return Math.hypot(c[0] - o[1], c[1] - o[2]) < .5; }); },
  fkChoose(p, D) { // the computer looks for a shot that gets past the wall
    const s = this.sp, r = this.r, w = s.wside || 1; s.style = D > 27 ? (r() < .5 ? 'knuckle' : 'dip') : r() < .6 ? 'curl' : 'dip'; const over = r() < .68; s.ax = (over ? w : -w) * (.6 + r() * .3); s.ay = over ? 1.5 + r() * .65 : .5 + r() * 1.3; s.fp = .4; for (const pw of [.7, .5, .3, .1]) { s.fp = pw; const V = this.fkBall(p, s.ax, s.ay, pw, s.style), o = this.overWall(V); let hit = false; for (const q of s.wall) if (Math.hypot(q.x - o[1], q.z - o[2]) < .55) hit = true; if (!hit || o[0] > 2.5) break; }
  },
  // --- a person on the ball, or defending it -----------------------------------------------------------
  setInput(h, p, I, dir, fire, dt) {
    const s = this.sp, P = I.pressed, k = s.team, d = this.dir[k]; if (s.kind !== 'kickoff' && s.p !== p && h.team !== k && !this.so && s.spots && !s.live) { // shift your man about while they line it up
      if (P.switch) { const q = this.switchBest(h, dir); if (q) { h.ctrl = q; h.swT = this.t; } } else if (dir && !p.wall && !p.gk) { p.human_ = 1; const nx = p.x + dir[0] - this.b.x, nz = p.z + dir[1] - this.b.z, r = Math.hypot(nx, nz), near = r < (s.kind === 'throw' ? 2.2 : CLEAR + .3); p.dirx = near ? nx / r : dir[0]; p.dirz = near ? nz / r : dir[1]; p.want = p.jog * .85; s.spots.set(p, [p.x, p.z]); s.marks.delete(p); } return; }
    if (s.p !== p) return; const gone = s.go?.struck; if (I.x && I.x * 0 === 0 && !gone) {
      if (s.kind === 'pen') s.ax = clamp(s.ax + I.z * 2.7 * dt, -1.12, 1.12); else if (s.direct && !(I.held.lob || I.held.pass)) { s.ax = clamp(s.ax + I.z * 1.5 * dt, -1.45, 1.45); s.ay = clamp(s.ay + I.x * d * 1.9 * dt, .2, 2.9); } if (s.cross && (!s.direct || I.held.lob)) { s.mx = d * clamp((s.mx + I.x * 13 * dt) * d, HL - 24, HL - 1.5); s.mz = clamp(s.mz + I.z * 13 * dt, -18, 18); } if (!s.cross && s.kind !== 'pen' && dir) s.aimA = Math.atan2(dir[0], dir[1]); }
    else if (I.z && !gone) { if (s.kind === 'pen') s.ax = clamp(s.ax + I.z * 2.7 * dt, -1.12, 1.12); else if (s.direct) s.ax = clamp(s.ax + I.z * 1.5 * dt, -1.45, 1.45); if (s.cross && (!s.direct || I.held.lob)) s.mz = clamp(s.mz + I.z * 13 * dt, -18, 18); if (!s.cross && s.kind !== 'pen' && dir) s.aimA = Math.atan2(dir[0], dir[1]); }
    if (P.switch && !s.taken) { if (s.direct) { s.style = SK[(SK.indexOf(s.style) + 1) % SK.length]; this.emit('routine', { team: k, name: STYLES[s.style] }); } else if (s.kind === 'corner') this.route(RK[(RK.indexOf(s.routine) + 1) % RK.length]); }
    if (P.skill && !s.taken && s.kind !== 'kickoff' && s.kind !== 'goalkick' && !this.so) this.nextTaker(h, s);
    if (fire && !s.taken) { const kind = fire.b === 'shoot' ? 'shot' : fire.b === 'pass' || fire.b === 'through' ? 'pass' : 'lob'; if (s.kind === 'corner' && s.routine === 'short' && kind !== 'pass') this.route('spot', 1); this.takeSet({ kind, dir: s.cross && kind === 'pass' && s.routine === 'short' ? null : dir, cursor: 1, pow: clamp(fire.t / .55, .05, 1), fin: fire.fin, low: fire.low }); }
  },
  // Somebody else can take it: the button goes round everyone fit to.
  nextTaker(h, s) {
    const A = this.mates(s.team).filter(p => !p.off && !p.gk && !s.wall.includes(p)), key = s.kind === 'pen' ? (p) => sk(p, 'pen', 'sho') : s.direct ? (p) => sk(p, 'fka', 'sho') * 1.3 + sk(p, 'cur', 'pas') : s.kind === 'throw' ? (p) => at(p.d.phy) - Math.hypot(p.x - s.x, p.z - s.z) * .02 : (p) => sk(p, 'cro', 'pas') + at(p.d.pas) * .5, L = this.best11k(A, key).slice(0, 5), old = s.p, q = L[(L.indexOf(old) + 1) % L.length]; if (!q || q === old) return;
    const o = s.spots.get(q) || [q.x, q.z], f = s.spots.get(old) || s.from; for (const A of ['box', 'show']) if (s[A]) s[A] = s[A].map(p => p === q ? old : p); for (const r of s.runs) if (r.p === q) r.p = old; if (s.short === q) s.short = old; if (s.edge === q) s.edge = old; for (const [m, t] of s.marks) if (t === q) s.marks.set(m, old);
    s.spots.set(old, o); s.spots.set(q, f); [old.x, old.z, q.x, q.z] = [q.x, q.z, old.x, old.z]; [old.face, q.face] = [q.face, old.face]; for (const p of [old, q]) { p.vx = p.vz = 0; p.act = null; p.px = p.x; p.pz = p.z; delete p.dirx; delete p.dirz; } s.p = q; this.ctrlSet(s.team, q); h.ctrl = q; this.emit('routine', { team: s.team, name: q.d.name + ' to take it' });
  },
  // What the person is about to do, for the marks on the grass and in the air.
  setPreview(h) {
    const s = this.sp, p = s?.p; if (!s || s.live || s.go?.struck || h.ctrl !== p || s.kind === 'kickoff' || s.kind === 'throw' || s.kind === 'pen') return null; const b = this.b, d = this.dir[s.team], c = h.charge, pow = c ? h.pow : s.direct && s.taken ? s.fp : .45; let V, end;
    if (s.direct && !s.indirect && !(c && c.b !== 'shoot')) { V = this.fkBall(p, s.ax, s.ay, pow, c?.fin ? 'curl' : s.style); end = .62; }
    else if (s.cross && s.routine !== 'short') { const l = this.cross_(p, s.mx, s.mz, { low: c?.low || c?.b === 'shoot', pow, swing: c?.fin ? -1 : 1, R: ROUTINES[s.routine] }); V = loft(b.x, b.z, l[0], l[1], l[2].ang, l[2].h, l[2].curl, 16); end = 1; s.land = [l[0], l[1]]; } else { if (!c || c.b !== 'lob') return null; const a = s.aimA ?? s.ang, D = 12 + 40 * pow; return { land: [clamp(b.x + Math.sin(a) * D, -HL, HL), clamp(b.z + Math.cos(a) * D, -HW, HW)], pts: [] }; }
    T.set(b.x, .16, b.z); T.vx = V.vx; T.vy = V.vy; T.vz = V.vz; T.sx = V.sx || 0; T.sy = V.sy || 0; T.sz = V.sz || 0; T.knuck = 0; const pts = [], X = Math.abs((s.direct && end < 1 ? d * HL : s.land[0]) - b.x) * end; for (let i = 0; i < 150; i++) { if (i % 3 === 0) pts.push([T.x, T.y, T.z]); T.step(1 / 60, 1); if (Math.abs(T.x - b.x) > X && s.direct && end < 1 || T.y < .15 && i > 4) break; if (end === 1 && Math.hypot(T.x - b.x, T.z - b.z) > Math.hypot(s.land[0] - b.x, s.land[1] - b.z)) break; } let shut = false; if (s.direct && end < 1) { shut = this.shut(V); } return { pts, shut, land: end === 1 ? s.land : null };
  },
};
void lerp; void sst; void wrap; void GH;
