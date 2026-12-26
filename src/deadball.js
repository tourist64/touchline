// Free kicks, corners and penalties: a marker to move, a line that shows the flight, a power bar with a
// good part, bend, and for penalties a ring to time. The line comes from the engine's own ball, so what is
// drawn is where it goes; what can go wrong is the power, the timing and how good the taker is.
import { G } from './google.js'; import { HL, HW, BR, GW, GH } from './pitch.js'; import { clamp } from './util.js';
const DT = .01, BLIND = 330, WAIT = 3.5, stat = (v) => clamp(((v ?? 60) - 40) / 55, 0, 1);
export const skill = (d, kind) => stat(kind === 'pen' ? d.pen ?? d.fin ?? d.sho : kind === 'corner' ? d.cro ?? d.pas : ((d.fka ?? d.sho) * 2 + (d.cur ?? d.pas)) / 3);
// The flight of a ball kicked like this, in the page's axes: [x, y, z] every 20 ms.
function fly(m, v, s) { const f = m.f, w = G.flight(v[0] * f, -v[2] * f, v[1], s[0], s[1], s[2]), out = []; for (let i = 0; i < 150; i++) out.push([w[i * 3] * f, w[i * 3 + 2], -w[i * 3 + 1] * f]); return out; }
// spin: curl round the upright axis, dip as rolling forward along the way it goes
const spinOf = (m, az, curl, dip) => [-Math.sin(az) * m.f * dip, Math.cos(az) * m.f * dip, curl];
// The kick at this speed that goes through a point, whatever the bend.
export function through(m, to, speed, curl = 0, dip = 0) {
  const b = m.b, dx = to.x - b.x, dz = to.z - b.z, D = Math.hypot(dx, dz) || 1, ux = dx / D, uz = dz / D; let az = Math.atan2(dz, dx), el = clamp((to.y - BR) / D + 4.9 * D / (speed * speed), 0, .7), R = null;
  for (let i = 0; i < 9; i++) { const c = Math.cos(el) * speed, v = [Math.cos(az) * c, Math.sin(el) * speed, Math.sin(az) * c], s = spinOf(m, az, curl, dip), path = fly(m, v, s); let k = 1; while (k < 149 && (path[k][0] - b.x) * ux + (path[k][2] - b.z) * uz < D) k++; const p = path[k], q = path[k - 1], sp = (p[0] - b.x) * ux + (p[2] - b.z) * uz, sq = (q[0] - b.x) * ux + (q[2] - b.z) * uz, u = clamp((D - sq) / (sp - sq || 1), 0, 1), x = q[0] + (p[0] - q[0]) * u, y = q[1] + (p[1] - q[1]) * u, z = q[2] + (p[2] - q[2]) * u, side = (z - b.z) * ux - (x - b.x) * uz, up = y - to.y; R = { v, s, path: path.slice(0, k + 1), t: k * .02 }; if (Math.abs(side) < .03 && Math.abs(up) < .03) break; az -= side / D * .95; el = clamp(el - up / D * .9, 0, .85); }
  return R;
}
// The kick with this much height in it that comes down at a point.
export function onto(m, to, el, curl = 0) {
  const b = m.b, dx = to.x - b.x, dz = to.z - b.z, D = Math.hypot(dx, dz) || 1, ux = dx / D, uz = dz / D; let az = Math.atan2(dz, dx), S = Math.sqrt(9.81 * D / Math.sin(2 * el)) * 1.08, R = null;
  for (let i = 0; i < 10; i++) { const c = Math.cos(el) * S, v = [Math.cos(az) * c, Math.sin(el) * S, Math.sin(az) * c], s = spinOf(m, az, curl, -12), path = fly(m, v, s); let k = 2; while (k < 149 && !(path[k][1] < to.y && path[k][1] < path[k - 1][1])) k++; const p = path[k], d = (p[0] - b.x) * ux + (p[2] - b.z) * uz, side = (p[2] - b.z) * ux - (p[0] - b.x) * uz; R = { v, s, path: path.slice(0, k + 1), t: k * .02 }; if (Math.abs(side) < .15 && Math.abs(D - d) < .15) break; az -= side / D * .95; S *= Math.pow(clamp(D / Math.max(d, 1), .6, 1.6), .55); }
  return R;
}
// blind: how long the wall hides the ball from the keeper, in ms
const send = (m, team, k, blind = 0) => G.strike(1, blind, team, k.v[0] * m.f, -k.v[2] * m.f, k.v[1], k.s[0], k.s[1], k.s[2]);
// Best man for it: his numbers for this kind of kick, then everything else about him.
export function takers(m, team, kind) { return m.sides[team].pl.filter(p => !p.off && !p.gk).sort((a, b) => skill(b.d, kind) - skill(a.d, kind) || b.d.ovr - a.d.ovr); }

export class DeadBall {
  constructor(m, sp, h) {
    this.m = m; this.sp = sp; this.h = h; this.kind = sp.kind; this.d = m.dir[sp.team]; this.D = Math.hypot(this.d * HL - m.b.x, m.b.z); this.mode = sp.kind === 'pen' || sp.direct ? 'goal' : 'spot'; this.pow = 0; this.t = 0; this.ring = 1; this.curl = 0; this.key = null; this.state = 'aim'; this.old = '';
    const z0 = m.b.z, near = Math.sign(z0) || 1; this.sweet = sp.kind === 'pen' ? .62 : clamp(.42 + (this.D - 17) * .022, .42, .76);
    if (this.mode === 'goal') this.to = { x: this.d * HL, y: sp.kind === 'pen' ? .9 : 1.75, z: sp.kind === 'pen' ? 0 : -near * 2.6 }; else this.spot();
    if (sp.kind === 'free') this.curl = this.mode === 'goal' ? .5 * (Math.sign(this.to.z - z0) || 1) * this.d : 0; if (sp.kind === 'corner') this.curl = .45 * Math.sign(z0) * this.d;
  }
  get p() { return this.sp.p; }
  spot() { const b = this.m.b, d = this.d, s = Math.sign(b.z) || 1; if (this.kind === 'corner' || this.sp.cross || this.sp.direct) this.to = { x: d * (HL - 8.5), y: 1.9, z: -s * 1.5 }; else this.to = { x: clamp(b.x + d * 27, -HL + 4, HL - 4), y: 1, z: clamp(b.z * .9, -HW + 3, HW - 3) }; }
  // one step while the ball waits. Gives back what the engine should be told: a direction and buttons.
  step(I, H, x, z) {
    const m = this.m, T = this.to, p = this.p, S = p ? skill(p.d, this.kind) : .5, d = this.d, any = (k) => H[k], bend = H.sprint || this.key; this.t += DT;
    if (this.man) { const r = this.run(H, x, z); if (r) return r; }
    if (this.state === 'gone') { const k = this.kick, l = Math.hypot(k.v[0], k.v[2]); this.wait += DT; return { x: k.v[0] / l, z: k.v[2] / l, bits: this.wait % .9 < .14 ? this.lofted ? 4 : 8 : 0 }; }
    if (this.kind === 'pen') { const P = 1.15 + S * .75; this.ring = Math.abs((this.t / P) % 2 - 1); } // the better the taker, the calmer the ring
    // arrows: the marker; with Space, or while a kick is being powered up, the bend
    const side = I.x * d, up = -I.z, still = Math.hypot(I.x, I.z) < .15;
    if (!still) {
      if (bend && this.kind !== 'pen') this.curl = clamp(this.curl - I.x * DT * 1.9, -1, 1);
      else if (this.mode === 'goal' && !(this.kind === 'pen' && this.key)) { const v = this.kind === 'pen' ? 4.2 : 4.6, w = this.kind === 'pen' ? GW - .3 : GW + .8; T.z = clamp(T.z + side * v * DT, -w, w); T.y = clamp(T.y + up * v * .62 * DT, .2, this.kind === 'pen' ? GH - .28 : GH + .5); }
      else if (this.mode === 'spot' && !this.key) { const b = m.b; T.x = clamp(T.x + x * 15 * DT, -HL + 2, HL - 1.5); T.z = clamp(T.z + z * 15 * DT, -HW + 1, HW - 1); const dx = T.x - b.x, dz = T.z - b.z, D = Math.hypot(dx, dz), k = clamp(D, 9, 48) / (D || 1); if (k !== 1) { T.x = b.x + dx * k; T.z = b.z + dz * k; } }
    }
    if (H.switch && !this.sw) { this.sw = 1; this.change(); } else if (!H.switch) this.sw = 0;
    if (!this.sp.ready) { this.plan(); this.key = null; return { x: 0, z: 0, bits: 0 }; }
    // passes are the engine's own, towards the marker or wherever the arrows point
    if ((any('pass') || any('through')) && !this.key) { let ax = T.x - m.b.x, az = T.z - m.b.z; if (!still) { ax = x; az = z; } const l = Math.hypot(ax, az) || 1; if (this.kind === 'pen') return { x: d, z: 0, bits: 0 }; return { x: ax / l, z: az / l, bits: any('through') ? 2 : 1 }; }
    const shot = ['shoot', 'finesse', 'low'].find(any), lob = any('lob');
    if (!this.key) {
      if (this.mode === 'spot' && shot && this.kind === 'free') { const ax = d * HL - m.b.x, az = -m.b.z, l = Math.hypot(ax, az); return { x: ax / l, z: az / l, bits: 8 }; } // from far out: just hit it
      if (lob && this.kind === 'free' && this.mode === 'goal') { const keep = [this.mode, this.to]; this.mode = 'spot'; this.spot(); this.go(onto(m, this.to, .62, this.spin(.5)), 0); this.mode = keep[0]; return { x: 0, z: 0, bits: 0 }; }
      if (shot || lob && this.kind !== 'pen') { this.key = shot || 'lob'; this.pow = 0; this.hit = this.ring; }
    } else if (H[this.key]) { this.pow = Math.min(1, this.pow + DT / .95); }
    if (this.key && (!H[this.key] || this.pow >= 1)) this.release(S);
    this.plan(); return { x: 0, z: 0, bits: 0 };
  }
  spin(k = 1) { return this.curl * 46 * k; }
  speed(p) { return this.kind === 'pen' ? 15 + p * 17 : 19 + p * 15; }
  plan() { // the line on the screen
    const T = this.to, k = [T.x, T.y, T.z, this.curl, this.m.b.x, this.m.b.z].map(v => v.toFixed(2)).join(); if (k === this.old) return; this.old = k; this.line = this.solve(T, this.sweet).path;
  }
  solve(T, pow) { return this.mode === 'goal' ? through(this.m, T, this.speed(pow), this.kind === 'pen' ? 0 : this.spin(), this.kind === 'pen' ? 0 : 22) : onto(this.m, T, this.kind === 'corner' ? .52 : .62, this.spin(.5)); }
  release(S) {
    const r = this.m.r, g = () => r() + r() - 1, off = this.pow - this.sweet, T = { ...this.to }, miss = Math.max(0, Math.abs(off) - .07); let pow = this.pow;
    if (this.mode === 'goal') {
      const bad = this.kind === 'pen' ? .16 + this.hit * 1.5 * (1.15 - S * .5) : .34 + (1 - S) * .8 + miss * 1.6; T.z += g() * bad; T.y += g() * bad * .6 + Math.sign(off) * miss * (this.kind === 'pen' ? 2.6 : 4.6); T.y = Math.max(.12, T.y); if (this.key === 'low') { T.y = Math.min(T.y, .25); } if (this.key === 'finesse') pow *= .85; pow = Math.max(pow, .12);
      this.good = this.kind === 'pen' ? this.hit < .22 && miss < .05 : miss < .03;
    } else { const bad = .5 + (1 - S) * 1.8; T.x += g() * bad; T.z += g() * bad; }
    this.kick = this.solve(T, pow); if (this.kind === 'corner' && this.pickRunner()) { this.state = 'box'; this.age = 0; this.armed = 0; return; }
    this.go(this.kick);
  }
  // The second half of a corner: the kick is set, now one man in the box is yours to run until it is taken.
  men() { const { m, d } = this, T = this.to; return m.sides[this.sp.team].pl.filter(p => !p.off && !p.gk && p !== this.p && p.x * d > HL - 24 && Math.abs(p.z) < 21).sort((a, b) => Math.hypot(a.x - T.x, a.z - T.z) - Math.hypot(b.x - T.x, b.z - T.z)); }
  pickRunner() { const L = this.men(); if (!L.length) return null; return this.man = L.slice(0, 4).sort((a, b) => (b.d.hea ?? b.d.phy ?? 0) - (a.d.hea ?? a.d.phy ?? 0))[0]; }
  run(H, x, z) {
    const m = this.m, p = this.man, l = Math.hypot(x, z), kick = ['lob', 'shoot', 'finesse', 'low', 'pass', 'through'].some(k => H[k]); this.age += DT;
    G.run(1, this.sp.team, p.e % 11, x * m.f, -z * m.f, l < .15 ? 0 : H.sprint ? 7.4 : 4.6); p.dirx = x; p.dirz = z;
    if (this.state !== 'box') return null; if (H.switch && !this.sw) { const L = this.men(), q = L[(L.indexOf(p) + 1) % L.length]; if (q) { this.man = q; p.dirx = p.dirz = 0; } } this.sw = H.switch ? 1 : 0;
    if (!kick) this.armed = 1; if (kick && this.armed || this.age > WAIT) this.go(this.kick); return { x: 0, z: 0, bits: 0 };
  }
  go(k) { this.kick = k; this.lofted = this.mode === 'spot'; this.state = 'gone'; this.wait = 0; send(this.m, this.sp.team, k, this.kind === 'free' && !this.lofted ? BLIND : 0); }
  change() { const L = takers(this.m, this.sp.team, this.kind).slice(0, 5), i = L.indexOf(this.p), q = L[(i + 1) % L.length]; if (!q || q === this.p) return; this.m.retake(q); }
}

// The computer's turn: it shoots when a free kick is worth a shot, and aims its penalties.
export function computer(m, sp) {
  const p = sp.p; if (!p) return; const r = m.r, S = skill(p.d, sp.kind), d = m.dir[sp.team], D = Math.hypot(d * HL - m.b.x, m.b.z), g = () => r() + r() - 1;
  if (sp.kind === 'pen') { const side = r() < .5 ? -1 : 1, T = { x: d * HL, y: Math.max(.15, .3 + r() * 1.5 + g() * .4), z: r() < .12 ? g() * .6 : side * (2.1 + r() * 1.05) + g() * (.9 - S * .45) }; send(m, sp.team, through(m, T, 21 + r() * 6)); return; }
  if (sp.kind === 'free' && sp.direct && D < 30 && r() < .85 - (D - 18) * .035) { const near = Math.sign(m.b.z) || 1, far = r() < .7 ? -near : near, bad = .5 + (1 - S) * 1.5, T = { x: d * HL, y: Math.max(.2, 1.75 + g() * bad * .8), z: far * 2.7 + g() * bad }; send(m, sp.team, through(m, T, 23.5 + D * .16 + r() * 2, 32 * (Math.sign(T.z - m.b.z) || 1) * d, 22), BLIND - 40); }
}
