// How a side likes to play, and the runs men make for each other.
import { HL, HW } from './ball.js';
import { clamp, dist } from './util.js';
// wid: how far they spread | patience: how long they wait for the right ball | cross: how readily they cross
// deep: a liking for balls in behind | runs: how often somebody goes | over: full-backs going round the outside
export const STYLE = {
  balanced: { name: 'Balanced', wid: 1, patience: 0, cross: 1, deep: 0, runs: 1, over: 1 },
  possession: { name: 'Keep the ball', wid: 1.04, patience: .1, cross: .7, deep: -.08, runs: .8, over: 1.1 },
  direct: { name: 'Direct', wid: .96, patience: -.08, cross: 1.1, deep: .12, runs: 1.25, over: .6 },
  wings: { name: 'Down the wings', wid: 1.12, patience: 0, cross: 1.7, deep: 0, runs: 1, over: 1.8 },
  counter: { name: 'Counter-attack', wid: 1, patience: -.05, cross: .9, deep: .16, runs: 1.1, over: .5 },
};
export const styleOf = (t) => STYLE[t.style] ? t.style : t.poss > .72 ? 'possession' : t.poss < .45 ? t.press > .7 ? 'direct' : 'counter' : t.players.slice(1, 11).filter(p => ['LW', 'RW', 'LM', 'RM'].includes(p.role) && p.pac > 82).length > 1 ? 'wings' : 'balanced';
const free = (m, p, own) => p !== own && !p.run && !m.humanOf(p) && p !== m.recv;
export const Tactics = {
  // The computer's manager changes his mind with the score and the clock.
  manage(S) { if (this.isHuman(S.k) || this.so || this.prac) return; const t = this.minute(), g = this.score[S.k] - this.score[1 - S.k]; S.mental = g < 0 && t > 68 || g < -1 && t > 45 ? 1 : g > 0 && t > 78 || g > 2 ? -1 : 0; S.line = S.mental > 0 ? 1 : S.mental < 0 ? -1 : 0; S.press = S.line; },
  startRun(S, P, L, own) {
    const d = this.dir[S.k], b = this.b, st = STYLE[S.style] || STYLE.balanced, u = b.x * d, wide = Math.abs(b.z) > 14, sg = Math.sign(b.z) || 1, r = this.r, ok = P.filter(p => free(this, p, own)); if (!ok.length) return;
    // Round the outside: the full-back goes past the man on the ball while he holds up the defender.
    if (wide && u > -12 && r() < .38 * st.over) { const f = this.best(ok.filter(p => ['LB', 'RB', 'LWB', 'RWB'].includes(this.slot(p).role) && Math.sign(p.z || 1) === sg && p.x * d < u + 3 && dist(p, own) < 24), p => p.stam); if (f) { const out = Math.abs(own.z) < HW - 7; f.run = { t: 3.6, kind: 'over', x: d, z: 0, to: () => [own.x + d * 12, clamp(own.z + sg * (out ? 6.5 : -7), -HW + 1.6, HW - 1.6)] }; return; } }
    // Third man: a midfielder breaks late from behind the ball into the box.
    if (u > 8 && r() < .3) { const c = this.best(ok.filter(p => { const s = this.slot(p); return s.d > .28 && s.d < .72 && !['LB', 'RB'].includes(s.role) && p.x * d < u + 4 && p.x * d > u - 20; }), p => p.d.sho * .01 + p.stam * .4 + r() * .4); if (c) { const z = clamp(c.z * .5 + r.g() * 3, -9, 9); c.run = { t: 3, kind: 'late', x: d, z: 0, to: () => [d * (HL - 8.5), z] }; return; } }
    // Show for it: the striker comes short, drags his marker out and offers a wall pass.
    if (!wide && u > -20 && r() < .24) { const f = this.best(ok.filter(p => this.slot(p).d > .8 && dist(p, own) > 13 && dist(p, own) < 30), () => r()); if (f) { f.run = { t: 1.5, kind: 'short', x: -d, z: 0, to: () => { const D = dist(f, own) || 1; return [own.x + (f.x - own.x) / D * 8, own.z + (f.z - own.z) / D * 8]; } }; return; } }
    // In behind.
    const c = ok.filter(p => this.slot(p).d > .3 && Math.abs(L - p.x * d) < 16 && dist(p, own) < 42); if (!c.length) return; const p = this.best(c, q => q.d.pac * .01 + r() * .8 + (this.slot(q).d > .8 ? .4 : 0)), w = Math.abs(p.z) > 16, z = w && r() < .55 ? -Math.sign(p.z) * .45 : r.g() * .3, l = Math.hypot(1, z); p.run = { t: 2.6, x: d / l, z: z / l, wait: 1, c: !w && r() < .4 ? (r() < .5 ? -1 : 1) * .5 : 0 };
  },
};
