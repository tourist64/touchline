// A match. Google's engine plays it: every run, touch, pass, shot, tackle, save, collision, referee's
// decision and team move is its own. This file keeps the score sheet: it hands the engine the squads and the
// keys, reads back where everybody is, and tells the camera, crowd, commentary and scoreboard what happened.
import { G, SIZE, HEAD, BODY } from './google.js'; import { FORMATIONS, fit } from './teams.js'; import { HL, HW, GW, GH, BR } from './pitch.js'; import { clamp, rng } from './util.js'; import { leans, shift, styleOf } from './tactics.js'; import { DeadBall, computer, takers } from './deadball.js';
export const DT = .01; // the engine's own step
const ROLE = { GK: 0, CB: 1, LB: 2, RB: 3, DM: 4, CM: 5, LM: 6, LW: 6, RM: 7, RW: 7, AM: 8, ST: 9 }, KIND = ['', 'kickoff', 'goalkick', 'free', 'corner', 'throw', 'pen'], MODE = { kickoff: 1, goalkick: 2, free: 3, corner: 4, throw: 5, pen: 6 };
const LEVEL = [.1, .35, .6, .82, 1], AIR = 1.25;
// what the engine calls the things a player does with the ball
const CONTROL = 2, TRAP = 3, SHORT = 4, LONG = 5, HIGH = 6, HEADER = 7, SHOT = 8, DEFLECT = 9, CATCH = 10, INTERFERE = 11, SLIDE = 13;
export class Player { constructor(d, team, i) { this.d = d; this.team = team; this.i = i; this.gk = i === 0; this.x = this.y = this.z = this.vx = this.vz = this.face = 0; this.stam = d.fitn ?? 1; this.off = false; this.yellow = 0; this.e = -1; this.touched = 0; this.fn = 0; this.reach = 9; } }
// Our ratings, 1 to 99, as the numbers the engine works with, 0 to 1, in its order.
// EA's three ways to accelerate: small agile men are quick off the mark, tall strong ones get up to a higher speed
export function burst(d) {
  const h = (d.h || 1.8) * 100, agi = d.agi ?? d.dri, str = d.str ?? d.phy, acc = d.acc ?? d.pac;
  return agi >= 65 && agi - str >= 10 && acc >= 80 && h <= 182 ? 'explosive' : str >= 65 && str - agi >= 4 && acc >= 40 && h >= 183 ? 'lengthy' : 'controlled';
}
export function ratings(d, q = 1) {
  const n = (v) => clamp((v - 38) / 58, .08, 1) * q, or = (v, w) => n(v ?? w), gk = d.role === 'GK', K = d.gk || d.ovr;
  if (gk) return [n(80), or(d.gre, K), n(70), n(62), n(70), or(d.gdi, K), n(80), n(45), n(40), or(d.gha, K), n(45), n(d.pas + 12), or(d.gki, d.pas + 12), n(50), n(35), n(40), n(K), n(70), n(K), or(d.gpo, K), n(35), n(65)];
  const B = burst(d), ax = B === 'explosive' ? 6 : B === 'lengthy' ? -4 : 0, vx = B === 'lengthy' ? 4 : B === 'explosive' ? -1 : 0;
  return [or(d.str, d.phy), n((d.ovr + d.dri) / 2), n((d.acc ?? d.pac) + ax), n(d.pac + vx), or(d.sta, 72), or(d.agi, d.dri), or(d.lon, d.sho), or(d.tac, d.def), n(d.def - 3), n(d.dri), n(d.dri), n(d.pas), or(d.cro === undefined || d.lpa === undefined ? d.cro ?? d.lpa : d.cro * .6 + d.lpa * .4, d.pas - 2), or(d.hea, (d.phy + d.def * .4 + d.sho * .6) / 2), or(d.fin, d.sho), n(d.sho - 4), n(d.ovr), or(d.sta, 74), n(d.ovr), n(d.def), n(d.sho * .6 + d.dri * .4), n(d.pas)];
}
export class Match {
  constructor(o) { // {teams:[A,B], humans:[{team,pad}], diff, half, seed, practice}
    this.o = o; this.r = rng(o.seed || (Math.random() * 1e9 | 0)); this.half = o.half || 240; this.t = 0; this.period = 1; this.added = 0; this.dir = [1, -1]; this.f = 1; this.score = [0, 0]; this.base = [0, 0]; this.ev = []; this.log = []; this.b = { x: 0, y: BR, z: 0, vx: 0, vy: 0, vz: 0, speed() { return Math.hypot(this.vx, this.vy, this.vz); } };
    this.stats = [0, 1].map(() => ({ shots: 0, on: 0, xg: 0, poss: 0, pass: 0, ok: 0, tackles: 0, corners: 0, fouls: 0, yellow: 0, red: 0, saves: 0, offs: 0 })); this.owner = null; this.last = null; this.lastTeam = 0; this.poss = 0; this.recv = null; this.flight = null; this.fid = 0; this.state = 'set'; this.st = 0; this.subs = [5, 5]; this.ps = new Map(); this.prac = o.practice || null; this.sp = null; this.c0 = 0; this.clk = 0; this.so = null; this.land = null;
    this.sides = o.teams.map((t, k) => ({ t, k, form: o.forms?.[k] || t.form, focus: {}, mental: 0, line: 0, press: 0, style: styleOf(t), bench: t.players.slice(11), pl: t.players.slice(0, 11).map((d, i) => new Player(d, k, i)) })); this.all = [...this.sides[0].pl, ...this.sides[1].pl];
    this.humans = (o.humans || []).map(h => ({ team: h.team, pad: h.pad, ctrl: null, pow: 0 })); for (const h of this.humans) h.n = this.humans.filter(q => q.team === h.team).indexOf(h); this.cur = new Float32Array(SIZE); this.was = new Float32Array(SIZE); this.kicks = 0; this.minutes = this.half / 60; if (this.prac) this.resetPractice(); else this.begin();
  }
  slot(p) { const F = FORMATIONS[this.sides[p.team].form]; if (p.gk) return { role: 'GK', x: 0, z: 0 }; const [role, x, z] = F[p.i - 1], [u, w] = shift(role, this.sides[p.team].focus[p.i] || 0); return { role, x: Math.max(-.03, Math.min(1.02, x + u)), z: z + Math.sign(z) * w }; }
  levels() { const own = this.humans.length ? this.humans[0].team : -1, vs = LEVEL[this.o.diff ?? 1]; return [0, 1].map(k => own < 0 || this.isHuman(k) ? 1 : vs); }
  // Everything the engine wants to know about the two sides.
  tell(kick) {
    const start = [0, 1].map(k => { const front = this.men[k].filter(p => !p.gk).sort((a, b) => this.slot(b).x - this.slot(a).x || Math.abs(this.slot(a).z) - Math.abs(this.slot(b).z)); const two = [front.find(p => Math.abs(this.slot(p).z) < .3) || front[0]]; return this.men[k].map(p => { const s = this.slot(p); if (p.gk) return [-1, 0]; if (k === kick && p === two[0]) return [0, .012]; const y = -s.z * .62; let x = -.5 + s.x * (k === kick ? .47 : .3); if (Math.hypot(x * HL, y * HW) < 9.6) x = -Math.sqrt(9.6 ** 2 - Math.min(9, Math.abs(y * HW)) ** 2) / HL; return [Math.min(x, -.012), y]; }); });
    // For the second side's kick-off the engine lends each side the other's places: hand them over crossed.
    if (kick === 1 && this.men[0].length === this.men[1].length) start.reverse();
    for (const k of [0, 1]) this.men[k].forEach((p, i) => { const s = this.slot(p); G.spot(k, i, [p.gk ? -1 : s.x * 2 - 1, -s.z, ROLE[s.role] ?? 5, ...(p.at || start[k][i])]); G.stats(k, i, ratings(p.d, p.gk ? 1 : Math.max(.85, Math.sqrt(fit(p.d, s.role)))), p.d.h || 1.8); });
  }
  begin(x = 0, y = 0) {
    const all = !this.prac || ['pen', 'fk', 'corner'].includes(this.prac); if (all) this.men = this.sides.map(S => S.pl.slice()); for (const p of this.all) p.e = -1; for (const k of [0, 1]) this.men[k].forEach((p, i) => { p.e = k * 11 + i; }); this.byE = new Array(22).fill(null); for (const p of this.all) { p.off = p.e < 0; if (p.e >= 0) this.byE[p.e] = p; }
    this.tell(0); G.start({ people: [0, 1].map(k => this.humans.filter(h => h.team === k).length), men: this.men.map(q => q.length), level: this.levels(), minutes: this.prac ? 90 : this.minutes, seed: 1 + this.r() * 1e9 | 0, offsides: !this.prac, x, y }); for (const p of this.all) if (p.e >= 0) G.player(p.team, p.e % 11); this.lean(); G.read(this.cur); this.was.set(this.cur); this.lay = null; this.pull(); this.state = this.prac ? 'play' : 'set'; this.st = 0; this.kickTeam = 0; if (!this.prac) this.piece(1, 0);
  }
  // --- what the menus ask ---------------------------------------------------------------------
  refit() { this.tell(this.kickTeam); G.shape(0); G.shape(1); for (const p of this.all) if (p.e >= 0) G.player(p.team, p.e % 11); this.lean(); }
  lean() { if (this.men[0].length > 10) for (const S of this.sides) G.lean(S.k, ...leans(S)); }
  level(n) { this.o.diff = n; this.levels().forEach((v, k) => G.level(k, v)); }
  trade(a, b) { const d = a.d; a.d = b.d; b.d = d; const s = a.stam; a.stam = b.stam; b.stam = s; this.moved = [a, b]; this.refit(); }
  sub(k, i, d) { const S = this.sides[k], p = S.pl[i]; if (this.subs[k] < 1 || !S.bench.includes(d) || p.off) return false; const out = p.d; this.subs[k]--; S.bench.splice(S.bench.indexOf(d), 1); p.d = d; p.yellow = 0; this.tally(p); this.refit(); G.rest(k, p.e % 11, 1); this.emit('sub', { p, team: k, in: d, out }); return true; }
  tally(p) { let s = this.ps.get(p.d); if (!s) this.ps.set(p.d, s = { d: p.d, team: p.team, on: this.minute(), g: 0, a: 0, sh: 0, xg: 0, pass: 0, ok: 0, tk: 0, sv: 0, fl: 0, og: 0, lost: 0, y: 0, r: 0 }); return s; }
  // Match rating out of ten, from what he did and how it went for his side.
  rate(d) { const s = this.ps.get(d); if (!s) return 6; const f = this.score[s.team], a = this.score[1 - s.team], back = d.role === 'GK' || ['CB', 'LB', 'RB'].includes(d.role); return clamp(6.2 + s.g * 1.05 + s.a * .7 + Math.min(s.sh, 6) * .05 + (s.pass > 3 ? (s.ok / s.pass - .72) * 1.6 : 0) + Math.min(s.ok, 40) * .012 + s.tk * .16 + s.sv * .28 - s.fl * .1 - s.y * .3 - s.r * 1.6 - s.og * 1.2 + clamp(f - a, -3, 3) * .13 + (back ? (a ? -.12 * a : .45) : 0), 3, 10); }
  emit(type, d) { const e = Object.assign({ type, t: this.t, min: this.minute() }, d); if (e.p) e.d = e.p.d; this.ev.push(e); if (['goal', 'yellow', 'red', 'shot', 'sub', 'half', 'full'].includes(type)) this.log.push(e); return e; }
  minute() { return this.prac ? 0 : [0, 45, 90, 105][this.period - 1] + (this.clk - this.c0) / 60; }
  cap() { return [45, 90, 105, 120][this.period - 1]; }
  addedMin() { return this.added; }
  isHuman(k) { return this.humans.some(h => h.team === k); }
  humanOf(p) { return this.humans.find(h => h.ctrl === p); }
  // --- one step ---------------------------------------------------------------------------------
  step() { this.t += DT; this.st += DT; this.people(); const a = this.was; this.was = this.cur; this.cur = a; G.step(); G.read(this.cur); this.pull(); this.watch(); this.watchClock(); if (this.so) this.shootout(); if (this.prac) this.drill(); }
  // The keys. The same key passes with the ball and tackles without it; whose ball it is decides.
  people() {
    const f = this.f, C = this.cur; for (const h of this.humans) {
      const I = h.pad.read(), H = I.held, p = h.ctrl, foe = this.poss !== h.team && this.owner && this.owner.team !== h.team, def = foe && this.state === 'play' && this.b.y < AIR && !(p && this.owner && p.reach + .15 < this.owner.reach), yaw = this.yaw || 0; let x = I.x, z = I.z; if (yaw) { const c = Math.cos(yaw), s = Math.sin(yaw); [x, z] = [c * x - s * z, s * x + c * z]; }
      const sp = this.sp; if (this.state === 'set' && sp && sp.team === h.team && h === this.humans.find(q => q.team === h.team) && ['free', 'corner', 'pen'].includes(sp.kind)) { const db = sp.db || (sp.db = Object.assign(new DeadBall(this, sp, h), this.kept)), o = (this.kept = null, db.step(I, H, x, z)); h.pow = 0; h.auto = false; h.kt = this.t; if (this.sp === sp) G.keys(h.team, h.n, 1, o.x * f, -o.z * f, o.bits, 0); if (p) { p.dirx = 0; p.dirz = 0; } continue; }
      if (this.state === 'set' && sp?.kind === 'pen' && sp.team !== h.team) { if (Math.abs(I.x) > .4) h.dive = Math.sign(I.x) * this.dir[sp.team]; else if (Math.abs(I.z) > .4) h.dive = 0; if (h.dive !== undefined) G.guess(1, h.team, -h.dive * 2.7 * f); }
      // A key keeps the meaning it had when it went down: winning the ball with J held is not also a pass.
      const as = h.as || (h.as = {}), on = (k) => { if (!H[k]) { as[k] = 0; return 0; } if (!as[k]) as[k] = def ? 2 : 1; return as[k]; }, J = on('pass'), L = on('lob'), T = on('through'), K = on('shoot'), O = on('low'), I3 = on('chip'), P4 = on('power');
      // Shoot again before the ball is struck, and it is driven low.
      // F held at any moment of the press curls it.
      if (K !== 1) h.curl = 0; else if (H.finesse) h.curl = 1;
      const down = K === 1, again = down && !h.kd && h.style === 0 && this.t - h.styleT < .45 && this.owner === p && !((this.lastShot?.t ?? -9) >= h.styleT); h.kd = down; if (again) { h.drive = 1; h.style = 2; } else if (!down) h.drive = 0;
      // L twice before the ball is struck fires a cross in low.
      const lb = L === 1; if (lb && !h.ld) { h.twice = this.t - (h.lt ?? -9) < .45 && this.owner === p && !((this.flight?.t ?? -9) >= h.lt); if (h.twice) { h.style = 2; h.styleT = this.t; } else { h.lt = this.t; if (h.style === 2) h.style = 0; } } else if (!lb) { if (h.ld && !h.twice) h.lt = this.t; h.twice = false; } h.ld = lb;
      let bits = (I.sprint ? 64 : 0) | (H.switch ? 128 : 0) * (foe ? 1 : 0), style = O === 1 ? 2 : P4 === 1 ? 4 : I3 === 1 ? 3 : h.curl ? 1 : 0; bits |= (J === 2 || def && H.tackle ? 32 : 0) | (L === 2 ? 16 : 0) | (J === 1 ? 1 : 0) | (T === 1 ? 2 : 0) | (lb && !h.twice ? 4 : 0) | (K === 1 && !h.drive || style ? 8 : 0);
      // The arrows let go in the same moment as the key still count as the aim.
      if (Math.hypot(x, z) > .3) { h.ax = x; h.az = z; h.at = this.t; } else if ((bits & 15 || this.t - (h.kt || -9) < .12) && this.t - (h.at || -9) < .25) { x = h.ax; z = h.az; h.at = this.t; } if (bits & 15) h.kt = this.t;
      if (h.style && !(bits & 8) && this.t - h.styleT < 1.2) style = h.style; else if (bits & 8) { h.style = style; h.styleT = this.t; }
      const gauge = bits & 14; h.pow = gauge ? Math.min(1, (h.pow || 0) + DT / .5) : 0;
      // Hands off as a pass comes to you: he goes to meet it. Hands off while the other side has it: the engine's own defender closes down, contains and tackles for you.
      const Y = this.flight, meet = Y && !Y.shot && Y.team === h.team && Y.by !== p && !this.holder && this.t - Y.t < 4 && C[29] === (p ? p.e : -9); h.auto = !!((foe || meet) && this.state === 'play' && !bits && !((h.kt || -9) > Math.max(this.t - 1.2, Y ? Y.t + .02 : -9)) && Math.hypot(x, z) < .1); if (this.state === 'set' && C[17] === 5 && bits & 15) bits = bits & ~15 | 1; /* every key throws */ G.keys(h.team, h.n, h.auto ? 0 : 1, x * f, -z * f, bits, style); p && (p.dirx = x, p.dirz = z);
    }
  }
  // Everything back from the engine, in the page's axes (x along the pitch, y up, z across, turned round after half-time).
  pull() {
    const C = this.cur, f = this.f, b = this.b; b.x = C[0] * f; b.z = -C[1] * f; b.y = Math.max(BR, C[2]); b.vx = C[3] * f; b.vz = -C[4] * f; b.vy = C[5]; b.sx = C[6] * f * 1000; b.sz = -C[7] * f * 1000; b.sy = C[8] * 1000; this.clk = C[11];
    for (const p of this.all) { if (p.e < 0) continue; const o = HEAD + p.e * BODY; p.off = !C[o + 59]; if (p.off) continue; p.x = C[o] * f; p.z = -C[o + 1] * f; p.vx = C[o + 64] * f; p.vz = -C[o + 65] * f; p.face = Math.atan2(C[o + 66] * f, -C[o + 67] * f); p.stam = C[o + 63]; p.fn = C[o + 60]; p.reach = C[o + 68]; }
    const g = (i) => C[i] < 0 ? null : this.byE[C[i]] || null; for (const h of this.humans) h.ctrl = g((h.n ? 40 : 31) + h.team); this.aim = [g(33), g(34)]; this.des = g(29); this.holder = g(30); this.land = C[44] ? { x: C[42] * f, z: -C[43] * f, t: C[44] } : null; if (this.des) this.poss = this.des.team;
    const d = this.des, own = this.holder || (d && !d.off && C[HEAD + d.e * BODY + 61] && Math.hypot(d.x - b.x, d.z - b.z) < 2.6 ? d : null); if (own && own !== this.owner) { own.gotAt = this.t; if (this.last && own.team !== this.lastTeam) this.turnover = this.t; } this.owner = own; if (own) { this.last = own; this.lastTeam = own.team; }
  }
  xg(x, z, team, head) { const d = this.dir[team], D = Math.hypot(HL - x * d, z), A = Math.abs(Math.atan2(GW - z, HL - x * d) - Math.atan2(-GW - z, HL - x * d)); return clamp((head ? .5 : 1) * .95 / (1 + Math.exp(.13 * D - 2.1 * A + .55)), .01, .9); }
  watch() {
    const C = this.cur, P = this.was, b = this.b, S = this.stats; if (this.state === 'play' && this.last) S[this.lastTeam].poss += DT;
    // touches
    for (const p of this.all) if (p.e >= 0 && !p.off) { const o = HEAD + p.e * BODY; if (C[o + 71] !== P[o + 71] && C[o + 71] > P[o + 71]) this.touch(p, C[o + 60]); const y = C[o + 62]; if (y > P[o + 62]) { const red = y >= 2; p.yellow = y; S[p.team][red ? 'red' : 'yellow']++; const s = this.tally(p); if (red) s.r = 1; else s.y++; if (y < 3) this.emit('yellow', { p, team: p.team, n: y }); if (red) this.emit('red', { p, team: p.team }); } }
    // the ball on its own: ground, frame and net
    const vz0 = P[5], hop = P[2] < .5 && vz0 < -.7 && C[5] > 0; if (hop) this.emit('ballhit', { what: 'bounce', x: b.x, y: b.y, z: b.z, v: -vz0 }); if (C[35] && !P[35]) this.emit('ballhit', { what: 'net', x: b.x, y: b.y, z: b.z, v: Math.hypot(P[3], P[4], P[5]) });
    const ax = Math.abs(b.x), bar = Math.abs(Math.abs(b.z) - GW) < .5 && b.y < GH + .4 || Math.abs(b.y - GH) < .5 && Math.abs(b.z) < GW + .4, turn = Math.hypot(C[3] - P[3], C[4] - P[4]); if (ax > HL - .7 && ax < HL + .5 && bar && turn > 4 && Math.hypot(P[3], P[4]) > 5 && !this.justTouched && !C[35] && this.t - (this.postT || -9) > .4) { this.postT = this.t; this.emit('ballhit', { what: 'post', x: b.x, y: b.y, z: b.z, v: turn }); this.emit('post', {}); } this.justTouched = 0;
    // a goal
    for (const k of [0, 1]) if (C[9 + k] > P[9 + k]) this.goal(k);
    // where the match stands
    const now = C[12], on = C[16] > 0, play = C[14] > 0, inSet = C[15] > 0; if (on && (C[19] !== this.stopAt || !this.ordered && C[17] !== this.kindAt)) { this.stopAt = C[19]; this.kindAt = C[17]; if (!this.fresh) this.piece(C[17], C[18]); this.fresh = 0; }
    // one step after the engine's own mark: only then is the ball on its spot
    const s = !this.goalOn && on && (inSet || !play && now >= C[20] + .005) || on && inSet ? 'set' : this.goalOn && on && !play && now < C[20] + .005 ? 'goal' : on && !play ? (now >= C[20] + .005 ? 'set' : 'dead') : 'play'; if (['half', 'full'].includes(this.state)) return; if (s !== this.state) { const from = this.state; this.state = s; this.st = 0; if (s === 'set') { this.goalOn = 0; this.ready(); } if (s === 'play' && this.sp) { this.sp.live = true; } if (from === 'goal') this.cele = null; }
    if (s === 'set' && this.sp) { this.sp.p = this.sp.kind === 'kickoff' ? this.des || this.sp.p : this.taker() || this.sp.p; this.sp.ready = inSet; }
  }
  taker() { const k = this.sp.team; if (['free', 'corner', 'pen'].includes(this.sp.kind) && this.who?.team === k && !this.who.off) return this.who; let q = null, d = 9; for (const p of this.sides[k].pl) if (!p.off) { const e = Math.hypot(p.x - this.b.x, p.z - this.b.z); if (e < d) { d = e; q = p; } } return q; }
  // The referee has stopped play, or the ball is out: what for, and whose is it?
  piece(mode, team) {
    G.strike(0, 0, 0, 0, 0, 0, 0, 0, 0); G.run(0); if (KIND[mode] !== 'pen') { G.guess(0, 0, 0); G.guess(0, 1, 0); } this.choose(KIND[mode], team);
    const C = this.cur, f = this.f, kind = KIND[mode] || 'free', x = C[22] * f, z = -C[23] * f, d = this.dir[team], S = this.stats, F = this.flight, D = Math.hypot(HL - x * d, z); this.sp = { kind, team, x, z, p: null, live: false, ready: false, hand: kind === 'throw', direct: kind === 'free' && D < 32 && Math.abs(z) < 22, cross: kind === 'free' && D < 45 && Math.abs(z) >= 14, lob: 0 }; if (kind === 'kickoff') this.kickTeam = team;
    if (this.goalOn) return; if (F?.shot && !F.done && (kind === 'goalkick' || kind === 'corner') && !this.so) { F.done = 1; const b = this.b, near = Math.abs(b.z) < GW + 1.8 && b.y < GH + 1.3; if (kind === 'goalkick') this.emit('miss', { p: F.by, near, xg: F.xg }); } this.flight = null;
    if (kind === 'corner') { S[team].corners++; this.emit('corner', { team }); } if (kind === 'free' || kind === 'pen') { const type = C[24], q = C[25] >= 0 ? this.byE[C[25]] : null; if (type > 0 && q && !this.ordered) { S[q.team].fouls++; this.tally(q).fl++; const o = this.near(1 - q.team, x, z); this.emit('foul', { p: q, o, pen: kind === 'pen' }); } else if (kind === 'free' && !this.ordered) { S[1 - team].offs++; this.emit('offside', { team: 1 - team }); } }
  }
  near(k, x, z) { let b = null, v = 1e9; for (const p of this.sides[k].pl) if (!p.off) { const d = Math.hypot(p.x - x, p.z - z); if (d < v) { v = d; b = p; } } return b; }
  // the best man for the job takes it, unless the player has picked another
  choose(kind, team, q = this.picked) { if (!['free', 'corner', 'pen'].includes(kind)) return; const L = takers(this, team, kind), p = q && L.includes(q) ? q : kind === 'pen' && this.so ? L[this.so.n[team] % L.length] : L[0]; this.who = p || null; if (p) G.taker(team, p.e % 11); }
  retake(q) { const s = this.sp, d = s.db; this.picked = q; this.order(s.kind, s.team, s.x, s.z); this.kept = d && { to: d.to, curl: d.curl, sw: 1 }; }
  ready() { const s = this.sp; if (!s) return; s.p = this.taker(); this.picked = null; if (s.kind === 'pen') { for (const k of [0, 1]) if (k !== s.team) { const u = this.r(); G.guess(1, k, (u < .4 ? -1 : u < .8 ? 1 : 0) * 2.7); } for (const h of this.humans) h.dive = undefined; } if (!this.isHuman(s.team)) computer(this, s);  s.x = this.b.x; s.z = this.b.z; this.flight = null; this.ordered = 0; this.emit('cut', {}); this.emit('set', { kind: s.kind, direct: s.direct, cross: s.cross, team: s.team }); }
  // Somebody has got a foot, a head or a glove to it.
  touch(p, fn) {
    if ((fn === SHORT || fn === LONG || fn === HIGH || fn === SHOT) && this.b.speed() < 1.5) return; // still in his hands or under his foot: the engine reports it at every step until it goes
    this.justTouched = 1; const F = this.flight, b = this.b, S = this.stats, kick = fn === SHORT || fn === LONG || fn === HIGH || fn === SHOT || fn === HEADER, C = this.cur, P = this.was, v = b.speed(), pre = Math.hypot(P[3], P[4], P[5]), head = !p.gk && P[2] > 1.35;
    if (F && !F.done && p !== F.by) { F.done = 1; if (F.shot) { if (p.team !== F.team) { if (p.gk) { S[F.team].on++; S[p.team].saves++; this.tally(p).sv++; this.emit('save', { p, xg: F.xg, v: pre }); } else if (Math.abs(b.x) > HL - 25) this.emit('block', { p }); } } else if (p.team === F.team) { S[F.team].ok++; this.tally(F.by).ok++; this.assist = { from: F.by, to: p, t: this.t }; } else { this.tally(F.by).lost++; } }
    if (kick) {
      const shot = fn === SHOT, D = Math.hypot(HL - b.x * this.dir[p.team], b.z), lob = !shot && (fn === HIGH || b.vy > 5), wide = b.x * this.dir[p.team] > HL - 26 && Math.abs(b.z) > 13, to = this.aim[p.team]; this.flight = { id: ++this.fid, by: p, team: p.team, shot, pass: !shot && !lob, lob, cross: lob && wide, kind: head ? 'head' : this.sp?.live === false || this.st < .6 && this.sp?.kind === 'free' ? 'free' : 'open', D, t: this.t, xg: 0, y0: b.y, to: to === p ? null : to }; if (this.sp && !this.sp.fid) this.sp.fid = this.fid;
      this.emit('kick', { v: Math.max(v, 8), lob, p }); const T = this.tally(p); if (shot) { const xg = this.flight.xg = this.sp?.kind === 'pen' && this.st < 1.5 ? .76 : this.xg(b.x, b.z, p.team, head); this.lastShot = this.flight; if (!this.so) { S[p.team].shots++; S[p.team].xg += xg; T.sh++; T.xg += xg; } this.emit('shot', { p, team: p.team, xg, D }); } else { S[p.team].pass++; T.pass++; }
    } else {
      this.flight = null; if (fn === INTERFERE || fn === SLIDE) { if (this.lastTeam !== p.team || F && F.team !== p.team) { S[p.team].tackles++; this.tally(p).tk++; this.emit(fn === SLIDE ? 'slide' : 'tackle', { p }); if (fn === SLIDE) this.emit('tackle', { p, slide: 1 }); } }
      else if (fn === CATCH || p.gk && fn === DEFLECT) this.emit(fn === CATCH ? 'catch' : 'touch', { p }); else if (fn === TRAP || pre > 9) this.emit('trap', { p, v: pre }); else if (fn === CONTROL || C) this.emit('touch', { p });
    }
    this.lastTouch = p; this.touchFn = fn;
  }
  goal(k) {
    if (this.so) { this.so.hit = k === this.so.k ? 1 : this.so.hit; this.base[k]++; return; } const F = this.lastShot, l = this.lastTouch, shot = F && F.team === k && this.t - F.t < 5 && F, p = shot ? F.by : l || this.sides[k].pl[9], own = p.team !== k, a = this.assist, as = !own && a && a.to === p && a.from !== p && this.t - a.t < 14 ? a.from : null, D = shot ? F.D : 9; this.score[k]++; this.goalTeam = k; this.goalOn = 1; if (shot && !(F.done)) this.stats[k].on++; if (F) F.done = 1; this.flight = shot ? { ...F, done: 1 } : null; if (own) this.tally(p).og++; else { this.tally(p).g++; if (as) this.tally(as).a++; } this.cele = { p: own ? this.near(k, this.b.x, this.b.z) : p }; this.assist = null; this.emit('goal', { team: k, p, as, own, D, d: p.d });
    if (!this.prac) { this.kickTeam = 1 - k; this.tell(1 - k); G.shape(0); G.shape(1); }
  }
  skip() { if (this.state === 'goal' && !this.prac) G.hurry(); }
  // --- the watch ----------------------------------------------------------------------------------
  watchClock() {
    if (this.so || this.prac || this.state === 'goal' || this.state === 'half' || this.state === 'full') return; const m = this.minute(), cap = this.cap(); if (m >= cap && !this.added) { this.added = 1 + Math.floor(this.r() * (this.period > 2 ? 2 : 3)); this.emit('added', { n: this.added }); }
    if (this.added && m >= cap + this.added && !this.attacking()) { this.state = this.period % 2 ? 'half' : 'full'; this.st = 0; this.emit(this.state); }
  }
  secondHalf() { this.nextPeriod(this.period === 3 ? 4 : 2); }
  // Time is up, but the whistle waits for an attack to end: until the ball is lost, cleared, saved or out of play.
  attacking() {
    if (this.flight?.shot) return true; const s = this.sp;
    if (this.state !== 'play') { if (!s) return true; const X = s.x * this.dir[s.team]; this.att = s.team; return s.kind === 'pen' || s.kind === 'corner' || s.kind === 'free' && X > 15 || s.kind === 'throw' && X > 30; }
    if (s?.kind === 'pen' && this.st < 2.5) return true;
    const o = this.owner; if (this.att === undefined) this.att = o ? o.team : this.lastTeam; if (o && o.team !== this.att) { this.lost = (this.lost || 0) + DT; if (this.lost > .4) this.att = o.team; else return true; } else this.lost = 0;
    return this.b.x * this.dir[this.att] > 8;
  }
  extraTime() { this.nextPeriod(3); }
  nextPeriod(n) { this.period = n; this.added = 0; this.att = undefined; this.lost = 0; this.turn(-this.f); this.c0 = this.clk; for (const p of this.all) if (p.e >= 0 && !p.off) G.rest(p.team, p.e % 11, n === 2 ? .25 : n === 3 ? .15 : .06); this.autoSubs(); this.tell(n % 2 ? 0 : 1); G.shape(0); G.shape(1); this.order('kickoff', n % 2 ? 0 : 1, 0, 0); }
  // The engine always has the first side attacking the same way. Changing ends is the page turning the pitch round.
  turn(f) { this.f = f; this.dir = [f, -f]; }
  order(kind, team, x, z, wait = 0) { const f = this.f; this.kept = null; this.choose(kind, team); this.ordered = 1; this.goalOn = 0; G.order(MODE[kind], team, x * f, -z * f, wait); this.state = 'dead'; this.st = 0; this.flight = null; }
  autoSubs() { for (const S of this.sides) { if (this.isHuman(S.k)) continue; const tired = S.pl.filter(p => !p.off && !p.gk).sort((a, b) => a.stam - b.stam).slice(0, 2); for (const p of tired) { const d = S.bench.filter(d => !d.inj && d.role !== 'GK').sort((a, b) => fit(b, this.slot(p).role) * b.ovr - fit(a, this.slot(p).role) * a.ovr)[0]; if (d && p.stam < .72 && d.ovr > p.d.ovr - 9) this.sub(S.k, p.i, d); } } }
  startShootout() { const k = this.r() < .5 ? 0 : 1; this.so = { s: [0, 0], n: [0, 0], k, sd: this.r() < .5 ? 1 : -1, first: k }; this.nextPen(); }
  nextPen() { const S = this.so; S.live = S.done = S.hit = 0; this.turn(S.k ? -S.sd : S.sd); this.order('pen', S.k, S.sd * (HL - 11), 0); }
  shootout() { // five each, then sudden death
    const S = this.so, k = S.k; if (this.state === 'full') return; if (S.done) { S.w += DT; if (S.w < 2.4) return; const [a, c] = S.s, [x, y] = S.n, rem = (q) => Math.max(0, 5 - S.n[q]), over = x <= 5 && y <= 5 ? a > c + rem(1) || c > a + rem(0) : x === y && a !== c; if (over) { this.state = 'full'; this.st = 0; this.emit('full'); return; } S.k = 1 - k; this.nextPen(); return; }
    if (this.sp?.kind === 'pen' && this.state === 'play' && this.flight?.shot || S.live) S.live += DT; const away = this.b.vx * this.dir[k] < -1; if (S.hit || S.live > 2.6 || S.live > .5 && (away || this.holder || this.state !== 'play') || this.sp?.live && this.st > 6) { S.done = 1; S.w = 0; S.n[k]++; if (S.hit) S.s[k]++; this.emit('pen', { ok: !!S.hit, team: k }); }
  }
  // --- training ground: the engine's own small situations, set up again after every attempt -------------
  resetPractice() {
    const K = this.prac, d = this.dir[0], r = this.r, z = (r() - .5) * 26, A = this.sides[0].pl, O = this.sides[1].pl; this.goalOn = 0; this.pt = 0; this.lost = 0; this.lastTouch = null; for (const p of this.all) p.at = null;
    if (['pen', 'fk', 'corner'].includes(K)) { this.begin(); const D = 18 + r() * 9; if (K === 'pen') this.order('pen', 0, d * (HL - 11), 0); else if (K === 'fk') this.order('free', 0, d * (HL - D), z * .8); else this.order('corner', 0, d * HL, (r() < .5 ? -1 : 1) * HW); return; }
    const x = K === 'solo' ? 27 : 20, put = (p, px, pz, side) => { p.at = [px / HL * side, -pz / HW * side]; }; this.men = [K === 'attack' ? [A[0], A[9], A[10], A[8], A[6]] : [A[0], A[9]], K === 'solo' ? [O[0]] : K === '1v1' ? [O[0], O[3]] : [O[0], O[2], O[3], O[4]]]; put(A[0], -HL, 0, 1); put(O[0], HL - 2, 0, -1); put(A[9], x, z, 1); if (K !== 'solo') { put(O[3], x + 15, z * .6, -1); } if (K === 'attack') { put(A[10], x + 3, z > 0 ? z - 14 : z + 14, 1); put(A[8], x + 1, z > 0 ? z - 25 : z + 25, 1); put(A[6], x - 9, z * .3, 1); put(O[2], x + 13, z > 0 ? z - 12 : z + 12, -1); put(O[4], x + 9, z > 0 ? z - 22 : z + 22, -1); }
    this.begin(x / HL, -z / HW); for (const h of this.humans) G.keys(h.team, h.n, 1, 0, 0, 0, 0); for (let i = 0; i < 400; i++) { G.step(); G.read(this.cur); if (this.cur[14] > 0 && !(this.cur[15] > 0)) break; } this.was.set(this.cur); this.pull(); this.sp = null; this.state = 'play'; this.emit('cut', {});
  }
  drill() { this.pt = (this.pt ?? 99) + DT; if (this.pt > 90) return this.resetPractice(); if (this.state === 'set' || this.state === 'dead' && this.ordered) { return; } const foe = (this.owner || this.lastTouch)?.team === 1; this.lost = foe ? (this.lost || 0) + DT : 0; const over = this.goalOn ? this.state === 'goal' && this.st > 2.2 : this.state === 'dead' && this.st > .9 || this.lost > 1.8; if (over) this.resetPractice(); }
}
