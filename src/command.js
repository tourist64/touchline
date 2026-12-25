// What a button means, and what happens when a leg goes in for the ball. Adapted from Google Research Football
// / GameplayFootball (AIfunctions.cpp AI_GetPass and AI_GetShotDirection, humanoid.cpp on interfering and
// sliding, match.cpp on who trips whom), in JavaScript: Copyright 2019 Google LLC & Bastiaan Konings, Apache
// License 2.0. See NOTICE. Changed here: a clear lane settles a close call between two team-mates, a shot with
// the stick held straight goes to the open side, tackling skill decides how far a man can reach and whether he
// keeps the ball, and the ball stays lower.
import { clamp, wrap, dist } from './util.js';
const at = (v) => v / 100, PI = Math.PI, sk = (p, k, f) => (p.d[k] ?? p.d[f]) / 100 * p.q;
export const Command = {
  // The pass he means: the stick says which way, the button how far. The team-mate who fits both best gets it.
  pickMate(p, dir, mn, mx, o = {}) {
    const far = clamp(Math.pow(clamp(o.pow ?? 0, 0, 1) * .6, .7) * 60, 1, 100), a = Math.atan2(dir[0], dir[1]), X = p.x + dir[0] * far, Z = p.z + dir[1] * far; let best = null, bs = 1e9;
    for (const m of this.mates(p.team)) { if (m === p || m.off) continue; const t = Math.pow(clamp(.3 + dist(m, p) * .05, 0, 1), .7) * .7, x = m.x + m.vx * t, z = m.z + m.vz * t, D = Math.hypot(x - p.x, z - p.z); if (D < mn || D > mx) continue; const e = Math.abs(wrap(Math.atan2(x - p.x, z - p.z) - a)); if (e > 1.05) continue;
      let s = Math.pow(clamp(Math.hypot(x - X, z - Z) / 70, 0, 1), .8) * .8 + e / PI + (1 - this.laneSafe(p, m, 1)) * .09; if (o.through) s += ((m.x - p.x) * this.dir[p.team] > 0 ? 0 : .12) - (m.run ? .08 : 0); if (m.gk) s += .15; if (s < bs) { bs = s; best = m; } }
    return best;
  },
  // Across the goal from -1 to 1: straight at it is the middle, square of it is the post, and most of the way
  // comes in the first few degrees. Null when the stick is not asking for either side.
  aimAt(p, dir) { const d = this.dir[p.team], to = Math.atan2(52.5 * d - p.x - p.vx * .12, -p.z - p.vz * .12), r = wrap(Math.atan2(dir[0], dir[1]) - to) / (PI / 2), s = Math.pow(Math.min(1, Math.abs(r)), .7) * Math.sign(r); return Math.abs(s) < .2 ? null : -s * d; },
  // A foot goes in. It gets the ball if it can reach it and nobody's legs are in the way; there is no luck in
  // it beyond how well he has judged the moment.
  pokeHit(p) {
    const b = this.b, o = this.owner, d = Math.hypot(b.x - p.x, b.z - p.z); if (o && o.team === p.team || b.y > 1 || o && o.hold) return; const H = this.isHuman(p.team), T = sk(p, 'tac', 'def'), g = o ? at(o.d.dri) : .6;
    const off = Math.abs(this.r.g()) * (.24 + (g - T) * .4) * (H ? 1.05 / this.slider('tackle') : (o && this.isHuman(o.team) ? 2 : 1) / (this.D.tk * this.F.auto)), reach = 1.08 + .3 * T + (H ? .12 : 0) - Math.max(0, off) - (o?.shield ? .15 + .25 * sk(o, 'str', 'phy') * o.wind : 0) - (o && this.t - (o.gotAt || 0) < .25 ? .1 : 0), legs = o ? Math.max(this.through(p, o), this.behind(p, o) * .8) : 0;
    if (d < reach && legs < .5) {
      // both boots on it at once: it squirts out to nobody
      if (o && (o.tc < .06 || o.tT - o.tc < .05) && this.r() > T * .75) { this.stats[p.team].tackles++; this.own2(p, o); return; }
      this.win(p, o); return;
    }
    p.cool = .45; if (!o || dist(p, o) > 1.2) return; const v = Math.hypot(o.vx, o.vz), clip = legs > .5 ? .3 + legs * .35 : .2; if (this.r() < clip * (v < 2 ? .25 : 1)) { this.foul(p, o, 0); return; }
    if (v > 2 && d < reach + .3) { const k = .5 + .45 * (at(o.d.dri) + sk(o, 'str', 'phy')) / 2; o.vx *= k; o.vz *= k; if (!o.act) this.setAct(o, { type: 'stumble', dur: .42, lock: .01, slow: 1, sgn: this.r() < .5 ? 1 : -1 }); this.emit('ride', { p: o }); }
  },
  // Knocked away from the tackler, with something of his own run in it.
  own2(p, o) { const b = this.b, l = Math.hypot(b.x - p.x, b.z - p.z) || 1, a = Math.atan2(b.x - p.x, b.z - p.z) + this.r.g() * .6; this.owner = null; this.kick = null; this.flight = null; this.recv = null; this.last = p; this.lastTeam = p.team; b.vx = p.vx * .5 + Math.sin(a) * 4 * Math.min(1, l + .4); b.vz = p.vz * .5 + Math.cos(a) * 4 * Math.min(1, l + .4); b.vy = .5 + this.r(); p.cool = .2; if (o) { o.cool = Math.max(o.cool, .2); } this.emit('tackle', { p, o }); },
  // Sliding: the boots sweep a patch of grass in front of him. If the ball is in it he gets the ball, if a leg
  // is in it first he gets the man.
  slideHit(p, A) {
    if (A.hit || this.state !== 'play') return; const b = this.b, o = this.owner, fx = p.x + Math.sin(p.face) * .85, fz = p.z + Math.cos(p.face) * .85, there = b.y < .7 && Math.hypot(b.x - fx, b.z - fz) < .62 + .24 * sk(p, 'tac', 'def') && (!o || o.team !== p.team) && !(o && o.hold);
    if (there && !(o && Math.max(this.through(p, o), this.behind(p, o)) > .62)) { A.hit = 1; this.win(p, o, 1); if (o && Math.hypot(o.x - fx, o.z - fz) < .95 && this.r() < .7) this.trip(o, p); return; }
    for (const q of this.opp(p.team)) if (!q.off && !q.gk && Math.hypot(q.x - fx, q.z - fz) < .5 && q.act?.type !== 'fall') { A.hit = 1; if (q === o || there || this.r() < .5) this.foul(p, q, 1); else this.trip(q, p); return; }
  },
};
