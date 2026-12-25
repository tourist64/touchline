// The ball and the boot. Nothing holds the ball to a man: between touches it is free and rolls on by itself.
// Every touch is a push that sends it to where he will be a step or two from now, worked out from how he is
// moving. If he changes his mind first, he has to go and get it.
import { BR, HL, HW, slow } from './ball.js'; import { clamp, lerp, sst, wrap } from './util.js';
const at = (v) => v / 100, KICK = { pass: 1, shot: 1, lob: 1 };
export const Touch = {
  wants(p) { const d = p.dirx !== undefined; return [d ? p.want : Math.min(p.want, Math.hypot(p.tx - p.x, p.tz - p.z) * 2.6), d ? Math.atan2(p.dirx, p.dirz) : Math.atan2(p.tx - p.x, p.tz - p.z)]; },
  // While it is running loose in front of him he follows it as well as his own idea.
  follow(p, wx, wz) { const b = this.b, w = Math.hypot(wx, wz); if (w < .5 || p.shield) { const dx = b.x - p.x, dz = b.z - p.z, d = Math.hypot(dx, dz); if (d > .62) { const q = Math.min(3.4, (d - .4) * 5) / d; return [wx + dx * q, wz + dz * q]; } return [wx, wz]; } const gx = wx / w, gz = wz / w, ex = b.x - p.x - gx * .45, ez = b.z - p.z - gz * .45, al = ex * gx + ez * gz, px = ex - gx * al, pz = ez - gz * al, k = clamp(al < -.2 ? (al + .2) * 3.2 : (al - .3) * 1.4, -w * .75, 1.4); return [wx + px * 3.4 + gx * k, wz + pz * 3.4 + gz * k]; },
  dribble(p, dt) {
    const b = this.b, sp = Math.hypot(p.vx, p.vz), dx = b.x - p.x, dz = b.z - p.z, d = Math.hypot(dx, dz); if (d > 2.7 || b.y > 1.5) { this.owner = null; return; }
    if (p.act && KICK[p.act.type] && !p.act.fired) { this.set_(p, dt); return; }
    p.tc = (p.fresh ? 9 : p.tc ?? 9) + dt; p.fresh = 0; p.touchT = Math.max(0, (p.tT || 0) - p.tc); let [ws, wa] = this.wants(p); const go = ws > .3; if (!go || p.shield) wa = p.face;
    if (d > (p.act?.type === 'touch' ? .95 : .8) || p.tc < .13) return; const bv = Math.hypot(b.vx, b.vz), gx = Math.sin(wa), gz = Math.cos(wa), front = dx * gx + dz * gz;
    if (!go || p.shield) { // standing over it
      if (sp < 1.2) { if (bv > .25 || d > .5 || d < .24) { const f = p.face, tx = p.x + Math.sin(f) * (p.shield ? .5 : .38), tz = p.z + Math.cos(f) * (p.shield ? .5 : .38), q = Math.min(1, dt * 9); b.vx = lerp(b.vx, (tx - b.x) * 5 + p.vx, q); b.vz = lerp(b.vz, (tz - b.z) * 5 + p.vz, q); b.roll(); } return; } if (bv < sp + .4 && front > .2) return; return this.tap(p, 0, p.face, .3); }
    const turn = bv > .8 ? Math.abs(wrap(Math.atan2(b.vx, b.vz) - wa)) : Math.abs(wrap(Math.atan2(dx, dz) - wa)), along = b.vx * gx + b.vz * gz, mine = p.vx * gx + p.vz * gz, sharp = turn > .42 && p.tc > (p.close ? .13 : .17);
    if (sharp || front < .5 && along < Math.max(mine + .5, ws * .72)) this.tap(p, ws, wa, 0, sharp && turn > 1);
  },
  // One touch. A big change of direction is a harder, wider one that takes the ball out of his path first.
  tap(p, ws, wa, T0, effort) {
    const b = this.b, F = this.F, sp = Math.hypot(p.vx, p.vz), skill = at(p.d.dri) * p.q, spr = sst(5.4, 7.6, Math.max(sp, ws * .8)), man = this.nearOpp(p, 2.4), T = T0 || (p.close ? .22 : lerp(.34, .66, spr)) * F.touch * (man && spr < .6 ? .82 : 1) * (effort ? .8 : 1);
    if (p.knock) { p.knock = 0; const v = sp + 6.4; this.owner = null; p.cool = .3; b.vx = Math.sin(wa) * v; b.vz = Math.cos(wa) * v; b.roll(); this.last = p; this.emit('touch', { p, v }); return; }
    const [px, pz] = this.ahead(p, ws, ws > .3 ? wa : null, T); p.foot = -(p.foot || 1); const L = p.close ? .34 : .46, sd = .09 * p.foot, s = Math.sin(wa), c = Math.cos(wa); let tx = px + s * L + c * sd - b.x, tz = pz + c * L - s * sd - b.z; const D = Math.hypot(tx, tz) || .01, u = D / T;
    let v = u + slow(u) * T * .5, a = Math.atan2(tx, tz); const miss = (1.12 - skill) * (.25 + .75 * spr) * (man ? 1.25 : 1) * (p.close ? .5 : 1) * (effort ? 1.4 : 1); v = Math.min(v * (1 + this.r.g() * miss * .13), 13); a += this.r.g() * miss * .1;
    b.vx = Math.sin(a) * v; b.vz = Math.cos(a) * v; b.vy = b.y > BR + .05 ? Math.min(b.vy, 0) : 0; b.sy = 0; b.roll(); p.tc = 0; p.tT = T; p.touchT = T; p.ballA = wa; if (sp > 1) this.emit('touch', { p, v: Math.min(v, sp + 2), effort: effort ? 1 : 0 });
  },
  // The last step before a kick: the ball is stroked in beside the standing foot.
  set_(p, dt) { const b = this.b, l = Math.max(.03, p.act.contact - p.act.t), k = Math.min(1, dt / l * 1.6), x = p.x + Math.sin(p.face) * .45 + p.vx * l, z = p.z + Math.cos(p.face) * .45 + p.vz * l; let ux = (x - b.x) / l, uz = (z - b.z) / l; const u = Math.hypot(ux, uz), m = 9 + Math.hypot(p.vx, p.vz) * .5; if (u > m) { ux *= m / u; uz *= m / u; } b.vx = lerp(b.vx, ux, k); b.vz = lerp(b.vz, uz, k); b.roll(); if (b.vy > 0) b.vy = 0; },
  // First touch. What makes it hard: how fast it comes at him, how high, where he wants to take it, who is
  // on him, how far he has to reach. What makes it easy: being good at it, and taking care over it.
  trap(p, bs, hu) {
    const b = this.b, F = this.F, H = hu, [ws, wa] = this.wants(p), care = H?.care ? clamp((this.t - H.care) * 1.6 + .35, .35, 1) : 0, rel = Math.hypot(b.vx - p.vx, b.vz - p.vz), out = ws > 1 ? Math.abs(wrap(Math.atan2(b.vx, b.vz) - wa)) : 0, d = Math.hypot(b.x - p.x, b.z - p.z), hb = b.y;
    const q = clamp(at(p.d.bal_ ?? p.d.dri) * .6 + at(p.d.pas) * .25 + at(p.d.com ?? p.d.dri) * .15, 0, 1) * p.q; let hard = sst(6, 27, rel) * .62 + sst(.45, 1.3, hb) * .2 + sst(.9, 2.8, out) * .16 * (ws > 5.5 ? 1.3 : 1) + (this.nearOpp(p, 1.5) ? .14 : 0) + sst(.5, .95, d) * .2; hard *= (1.42 - q) * (1 - .6 * care) * (F.fresh ? .85 : 1); const slack = Math.max(0, hard - .1) * (.4 + this.r() * .9); if (H) H.care = 0;
    const side = this.footFor(p, b); this.own(p); p.fresh = 0; b.vy = b.y > .5 ? -.6 : 0; b.sx = b.sy = b.sz = 0; this.emit('trap', { p, v: bs, heavy: slack > .34 }); if (!p.act && bs > 3.5) this.setAct(p, { type: 'touch', dur: .32, contact: .05, lock: .02, slow: care ? .6 : .92, hb, side, fired: 1 });
    if (slack > .34) { const v = clamp(rel * (.16 + slack * .3), 2.6, 7), a = Math.atan2(b.vx, b.vz) + this.r.g() * .45; b.vx = Math.sin(a) * v + p.vx * .3; b.vz = Math.cos(a) * v + p.vz * .3; b.roll(); this.owner = null; p.cool = .2; this.recv = p; return; }
    if (p.shield || ws < .6) { b.vx = p.vx + b.vx * (.05 + slack * .3); b.vz = p.vz + b.vz * (.05 + slack * .3); b.roll(); p.tc = .05; p.tT = .2; return; } this.tap(p, ws, wa, .36 + slack * .5); b.vx += this.r.g() * slack * 2.2; b.vz += this.r.g() * slack * 2.2;
  },
  // Where should it go? A man who wins the ball, blocks a shot or saves one tries to put it somewhere useful:
  // to his own side, into space, or out of play, but not back to them. How well depends on the man and the mode.
  tidy(p, a, v, spread, skill, out) {
    const k = this.F.tidy * (.55 + .45 * skill); if (this.r() > k + .12) return a; const b = this.b, D = clamp(v * v / (2 * slow(v * .7)), 3, 14); let best = a, bs = -1e9;
    for (let i = -4; i <= 4; i++) { const g = a + i / 4 * spread, x = b.x + Math.sin(g) * D, z = b.z + Math.cos(g) * D; let foe = 9, mate = 9; for (const q of this.all) { if (q.off || q === p) continue; const t = clamp(((q.x - b.x) * Math.sin(g) + (q.z - b.z) * Math.cos(g)), 0, D), e = Math.hypot(q.x - b.x - Math.sin(g) * t, q.z - b.z - Math.cos(g) * t) * .7 + Math.hypot(q.x - x, q.z - z) * .3; if (q.team === p.team) mate = Math.min(mate, e); else foe = Math.min(foe, e); } const gone = Math.abs(z) > HW || Math.abs(x) > HL, s = Math.min(foe, 6) * 1.2 - Math.min(mate, 7) * .8 + (gone ? out ?? -2 : 0) - Math.abs(i) * .22 - (x * -this.dir[p.team] > HL - 12 && Math.abs(z) < 9 && !gone ? 3 : 0); if (s > bs) { bs = s; best = g; } }
    return a + wrap(best - a) * (.6 + .4 * k);
  },
};
