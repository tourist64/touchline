// Bodies and the ball meeting: where it is going, who gets off the ground for it, what it does when it
// hits a leg, and two men leaning on each other. Everything here is geometry and momentum first; a
// player's ability decides how well he gets himself to the right place at the right time.
import { Ball, HL, GW, GH, BR, G } from './ball.js';
import { clamp, wrap, sst } from './util.js';
const H60 = 1 / 60, P = new Ball(), at = (v) => v / 100;
const FREE = (p) => !p.off && !(p.act && (['fall', 'slide', 'dive', 'getup', 'block'].includes(p.act.type) || p.act.t < p.act.lock));
export const Contact = {
  // The next two and a half seconds of the ball's flight, worked out once and shared by everybody.
  path() {
    const b = this.b, id = this.flight?.id || 0; let c = this.pc; if (c && c.id === id && this.t - c.t < .05 && Math.hypot(c.vx - b.vx, c.vz - b.vz) < 1.2) return c; const n = 50, dt = .05; c = this.pc = { t: this.t, id, dt, x: [], y: [], z: [], v: [], vx: b.vx, vz: b.vz }; P.copy(b);
    for (let i = 0; i <= n; i++) { c.x.push(P.x); c.y.push(P.y); c.z.push(P.z); c.v.push(P.vy); for (let j = 0; j < 3; j++) P.step(H60, 1); } return c;
  },
  reach(p) { const h = p.d.h || 1.8; return p.gk ? h + .62 + .22 * (p.d.jum ?? p.d.phy) / 100 : h - .04 + .30 + .26 * (p.d.jum ?? p.d.phy) / 100; },
  // Earliest place this man can be when the ball comes down into range; `top` is how high he will take it.
  airMeet(p, top) { const c = this.path(), el = this.t - c.t; for (let i = 1; i < c.x.length; i++) { const t = i * c.dt - el; if (t < 0 || c.v[i] > 0 && c.y[i] > 1) continue; if (c.y[i] <= top && this.eta(p, c.x[i], c.z[i]) <= t + .1) return [c.x[i], c.z[i], t, c.y[i]]; } return null; },
  duel(p) { const u = Math.abs(p.x) > HL - 20 && Math.abs(p.z) < 22; return u || !!this.nearOpp(p, 3); },
  // Before the ball gets to him: shape up for the first touch, or time the jump.
  anticipate() {
    const b = this.b, F = this.flight; if (this.owner || this.so || b.net || b.speed() < 3) return; const c = this.path(), el = this.t - c.t;
    for (const p of this.all) {
      if (!FREE(p) || p.cool > .05 || F && F.p === p && this.t - F.t < .4) continue; if (Math.abs(p.x - b.x) > 14 || Math.abs(p.z - b.z) > 14) continue; if (F?.shot && F.team === p.team) continue;
      const H = this.humanOf(p), top = this.reach(p), h = p.d.h || 1.8, want = p.gk ? this.claims(p) : H ? !!(H.buf && this.t - H.buf.t < .9) : this.duel(p) && (p === this.recv || !F || F.team !== p.team || this.nearestTo(p.team, b.x, b.z) === p);
      for (let i = 0; i < 10; i++) {
        const t = i * c.dt - el; if (t < 0) continue; const x = c.x[i], y = c.y[i], z = c.z[i], d = Math.hypot(x - p.x - p.vx * t, z - p.z - p.vz * t);
        // up for it: leave the ground so that the top of the jump meets the ball
        if (want && !(p.act?.air) && c.v[i] < 2 && y > (p.gk ? 1.7 : 1.45) && y <= top && d < (p.gk ? .85 : .52)) { const j = clamp(y - (p.gk ? h + .3 : h - .08), 0, .8), v = Math.sqrt(2 * G * j), up = v / G; if (t > up + .07 && t > .1) break; const k = Math.max(t, .04); this.setAct(p, p.gk ? { type: 'catch', contact: k, dur: k + .55, lock: k + .2, h: y, slow: .5, air: 1, fired: 1, jump: { up: Math.min(up, k) || .01, v } } : { type: 'head', contact: k, dur: k + .45, lock: k + .06, slow: .8, air: 1, fired: 1, jump: { up: Math.min(up, k) || .01, v } }); if (!p.gk) p.aimFace = Math.atan2(b.x - p.x, b.z - p.z); break; }
        // coming to feet, thigh or chest
        if (!p.gk && !p.act && (p === this.recv || H) && y < 1.5 && d < .62 && t < .24 && t > .03) { const q = H?.buf && this.t - H.buf.t < .9 ? H.buf.b : null, type = q === 'shoot' ? 'shot' : q === 'lob' ? 'lob' : q ? 'pass' : 'touch'; this.setAct(p, { type, contact: t, dur: t + .36, lock: 0, slow: .94, fired: 1, pre: 1, hb: y, ia: wrap(Math.atan2(-b.vx, -b.vz) - p.face), side: this.footFor(p, { x, z }) }); break; }
      }
    }
    this.aerial();
  },
  // Ball at head height with one or more men up for it: height, timing, strength and a bit of luck.
  aerial() {
    const b = this.b; let best = null, bs = -9; const up = []; for (const p of this.all) { const A = p.act; if (!A?.air || A.met || A.type !== 'head') continue; const hy = p.y + (p.d.h || 1.8) - .1, d = Math.hypot(b.x - p.x - Math.sin(p.face) * .12, (b.y - hy) * .9, b.z - p.z - Math.cos(p.face) * .12); if (d > .5) { if (A.t > A.contact + .12) A.met = 1; continue; } up.push(p); const s = -d * 1.3 + (p.d.hea ?? p.d.phy) / 100 * .55 + at(p.d.phy) * .3 + p.y * .5 + this.r() * .5 + (p.ps.includes('fortress') ? .16 : 0); if (s > bs) { bs = s; best = p; } }
    if (!best) return; for (const p of up) p.act.met = 1; if (this.checkOffside(best)) return; const H = this.humanOf(best), B = H?.buf; if (H) H.buf = null; if (up.length > 1) { best.rushed = 1; for (const q of up) if (q !== best && q.team !== best.team) { const a = Math.atan2(q.x - best.x, q.z - best.z), k = .6 + at(best.d.phy) * .8; q.vx += Math.sin(a) * k; q.vz += Math.cos(a) * k; q.cool = .35; } this.emit('duel', { p: best }); } best.aimFace = null; this.header(best, B || null); best.rushed = 0;
  },
  // Does the keeper come for it?
  claims(p) { const k = p.team, d = this.dir[k], b = this.b, F = this.flight; if (F?.shot && F.team !== k || F && F.team === k && F.pass && !F.lob) return false; return p.x * -d > HL - 15 && Math.abs(p.z) < 18 && b.y > .8; },
  // A moving ball and a standing body. Legs to the hip, trunk to the shoulder, then the head.
  bodyHit(p, bs) {
    const b = this.b, F = this.flight, A = p.act, h = (p.d.h || 1.8) + p.y; if (b.y > h || bs < 6 || p.gk) return false; const low = A && (A.type === 'slide' || A.type === 'fall'); if (low && b.y > .75) return false; const r = (low ? .42 : b.y < .95 ? .15 : b.y < 1.5 ? .2 : .11) + BR;
    // closest approach over the last step, so that a hard shot cannot slip through him
    const ex = (b.vx - p.vx) * H60, ez = (b.vz - p.vz) * H60, x = b.x - p.x, z = b.z - p.z, l2 = ex * ex + ez * ez || 1, u = clamp((x * ex + z * ez) / l2, 0, 1), cx = x - ex * u, cz = z - ez * u, d = Math.hypot(cx, cz); if (d > r) return false;
    const rv = (b.vx - p.vx) * cx + (b.vz - p.vz) * cz; if (rv > 0) return false; this.carom(p, cx / (d || 1), cz / (d || 1), .32); return true;
  },
  carom(p, nx, nz, e) {
    const b = this.b, F = this.flight, v0 = b.speed(), j = this.r.g() * .3 * this.slider('deflect'), c = Math.cos(j), s = Math.sin(j); [nx, nz] = [nx * c - nz * s, nz * c + nx * s]; const rx = b.vx - p.vx, rz = b.vz - p.vz, vn = rx * nx + rz * nz, tx = rx - vn * nx, tz = rz - vn * nz; b.vx = p.vx * .6 + tx * .72 - vn * nx * e; b.vz = p.vz * .6 + tz * .72 - vn * nz * e; b.vy = Math.abs(b.vy) * .4 + this.r() * Math.min(4.5, v0 * .16); b.sy = (this.r() - .5) * 40; b.sx = b.sz = 0; b.knuck = 0;
    this.last = p; this.lastTeam = p.team; this.kick = null; this.recv = null; p.cool = .22; { const h0 = Math.hypot(b.vx, b.vz), a0 = Math.atan2(b.vx, b.vz), foe = F && F.team !== p.team; if (foe && h0 > 2) { const a = this.tidy(p, a0, h0, F.shot ? 1.1 : .8, at(p.d.def), F.shot ? .6 : -.5); b.vx = Math.sin(a) * h0; b.vz = Math.cos(a) * h0; } } this.emit('block', { p, v: v0, shot: F?.shot });
    // a shot that is only touched on the way through is still a shot, and the keeper has to think again
    const g = F?.shot && F.team !== p.team ? this.dir[F.team] : 0; if (g && b.vx * g > 9) { this.fid = (this.fid || 0) + 1; this.flight = { ...F, id: this.fid, t: this.t, defl: 1, wide: 0 }; const on = this.stats[F.team].on; this.keeperReact(p.team); if (F.on) this.stats[F.team].on = on; } else this.flight = null;
  },
  // Two men in the same space. Momentum is shared by weight; running shoulder to shoulder the stronger one tells.
  collide() {
    const A = this.all, n = A.length; for (let i = 0; i < n; i++) { const a = A[i]; if (a.off) continue; for (let j = i + 1; j < n; j++) { const b = A[j]; if (b.off) continue; const dx = b.x - a.x, dz = b.z - a.z; if (Math.abs(dx) > .75 || Math.abs(dz) > .75) continue; const d = Math.hypot(dx, dz), foe = a.team !== b.team, R = foe ? .56 : .7; if (d >= R || d < 1e-3) continue; const down = (q) => q.act && (q.act.type === 'slide' || q.act.type === 'fall' || q.act.type === 'dive'); if (down(a) || down(b)) { const u = down(a) ? b : a, v = Math.hypot(u.vx, u.vz), l = down(a) ? a : b; if (!u.act && !u.gk && v > 2.6 && l.act.type !== 'dive' && (u.vx * (l.x - u.x) + u.vz * (l.z - u.z)) > 0) this.setAct(u, { type: 'hop', dur: .5, lock: .02, slow: .95, contact: .2, fired: 1, jump: { up: .2, v: 1.96 } }); continue; }
      const ma = 62 + a.d.phy * .3 + (this.owner === a ? 8 : 0), mb = 62 + b.d.phy * .3 + (this.owner === b ? 8 : 0), fa = mb / (ma + mb), fb = 1 - fa, nx = dx / d, nz = dz / d, q = (R - d) * .55; a.x -= nx * q * fa; a.z -= nz * q * fa; b.x += nx * q * fb; b.z += nz * q * fb;
      const rv = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz; if (rv < 0) { const J = -rv * .8; a.vx -= nx * J * fa; a.vz -= nz * J * fa; b.vx += nx * J * fb; b.vz += nz * J * fb; }
      if (!foe || this.state !== 'play') continue; const va = Math.hypot(a.vx, a.vz), vb = Math.hypot(b.vx, b.vz); if (va < 2.6 || vb < 2.6 || Math.hypot(this.b.x - a.x, this.b.z - a.z) > 5) continue; if ((a.vx * b.vx + a.vz * b.vz) / (va * vb) < .5) continue;
      // shoulder to shoulder
      const pa = at(a.d.str ?? a.d.phy) + a.stam * .1, pb = at(b.d.str ?? b.d.phy) + b.stam * .1, w = clamp((pa - pb) * 5, -3, 3) * H60; a.vx -= nx * Math.max(0, -w); a.vz -= nz * Math.max(0, -w); b.vx += nx * Math.max(0, w); b.vz += nz * Math.max(0, w); const lose = pa > pb ? b : a, win = lose === a ? b : a, gap = Math.abs(pa - pb), sd = lose === a ? -1 : 1;
      if (this.t - (lose.bumpT || -9) > 1.1 && !(lose.act && lose.act.t < lose.act.lock) && this.r() < (.012 + gap * .1)) { lose.bumpT = this.t; const push = .7 + gap * 2.2; lose.vx = lose.vx * .9 + sd * nx * push; lose.vz = lose.vz * .9 + sd * nz * push; if (!lose.act) this.setAct(lose, { type: 'stumble', push: 1, dur: .46, lock: .01, slow: .92, sgn: Math.sign(wrap(Math.atan2(-sd * nx, -sd * nz) - lose.face)) || 1 }); this.emit('jostle', { p: win, o: lose }); if (this.owner === lose && this.r() < .16 + gap * .9) { this.owner = null; lose.cool = .3; this.b.vx = lose.vx * 1.05 + nx * sd * 1.6; this.b.vz = lose.vz * 1.05 + nz * sd * 1.6; this.last = win; this.lastTeam = win.team; } }
    } }
  },
  // Where a man wants to go is not where he is already going: intentions are smoothed, and one who has
  // arrived stays put until he really has to move, instead of shuffling on the spot.
  steer(p, wx, wz, dt) { const k = 1 - Math.exp(-dt * (this.humanOf(p) ? 24 : p === this.owner ? 12 : 8)); if (p.swx === undefined) { p.swx = wx; p.swz = wz; } p.swx += (wx - p.swx) * k; p.swz += (wz - p.swz) * k; return [p.swx, p.swz]; },
  turnTo(p, f, dt, vv) { const W = p.gk ? 17 : vv > 5 ? 12 : 15; p.av = clamp((p.av || 0) + (wrap(f - p.face) * W * W - 2 * W * (p.av || 0)) * dt, -10, 10); p.face = wrap(p.face + p.av * dt); },
};
