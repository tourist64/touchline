// Bodies and the ball meeting: where it is going, who gets off the ground for it, what it does when it
// hits a leg, and two men leaning on each other. Everything here is geometry and momentum first; a
// player's ability decides how well he gets himself to the right place at the right time.
// Two men meeting (collide) and the ball coming off a body (carom) follow Google Research Football /
// GameplayFootball (match.cpp): Copyright 2019 Google LLC & Bastiaan Konings, Apache License 2.0, see NOTICE.
// Changed: written for our own players and time step, and bumps end in our own stumbles.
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
    const rv = (b.vx - p.vx) * cx + (b.vz - p.vz) * cz; if (rv > 0) return false; this.carom(p, cx / (d || 1), cz / (d || 1), (1 - d / r) * .9 + .1); return true;
  },
  // Away from the body it struck, most of the pace kept if it hit him full on, little changed if it only brushed him.
  carom(p, nx, nz, bias) {
    const b = this.b, F = this.flight, v0 = b.speed(), j = this.r.g() * .3 * this.slider('deflect'), c = Math.cos(j), s = Math.sin(j); [nx, nz] = [nx * c - nz * s, nz * c + nx * s]; const k = 6 + v0 * .6, q = clamp(bias, .1, 1) * .5 + .5; nx = nx * .9 + p.vx * .1; nz = nz * .9 + p.vz * .1; let x = b.vx + (nx * k - b.vx * 1.2) * q, z = b.vz + (nz * k - b.vz * 1.2) * q; const l = Math.hypot(x, z) || 1, m = Math.min(1, v0 / l) * .7; b.vx = x * m; b.vz = z * m; b.vy = Math.abs(b.vy) * .4 + this.r() * Math.min(4.5, v0 * .16); b.sy = (this.r() - .5) * 40; b.sx = b.sz = 0; b.knuck = 0;
    this.last = p; this.lastTeam = p.team; this.kick = null; this.recv = null; p.cool = .22; { const h0 = Math.hypot(b.vx, b.vz), a0 = Math.atan2(b.vx, b.vz), foe = F && F.team !== p.team; if (foe && h0 > 2) { const a = this.tidy(p, a0, h0, F.shot ? 1.1 : .8, at(p.d.def), F.shot ? .6 : -.5); b.vx = Math.sin(a) * h0; b.vz = Math.cos(a) * h0; } } this.emit('block', { p, v: v0, shot: F?.shot });
    // a shot that is only touched on the way through is still a shot, and the keeper has to think again
    const g = F?.shot && F.team !== p.team ? this.dir[F.team] : 0; if (g && b.vx * g > 9) { this.fid = (this.fid || 0) + 1; this.flight = { ...F, id: this.fid, t: this.t, defl: 1, wide: 0 }; const on = this.stats[F.team].on; this.keeperReact(p.team); if (F.on) this.stats[F.team].on = on; } else this.flight = null;
  },
  // Two men in the same space. Neither is stopped dead: they are eased apart, the one with his back to the
  // other, the ball and the better balance giving up less ground, and running close they drag each other along.
  collide() {
    const A = this.all, n = A.length, R = .72, S = 1.872, u = 100 * H60, down = (q) => q.act && (q.act.type === 'slide' || q.act.type === 'fall' || q.act.type === 'dive'), live = this.state === 'play', B = this.b, bx = B.x + B.vx * .01, bz = B.z + B.vz * .01, bal = (p) => at(p.d.bal_ ?? p.d.phy) * .5 + at(p.d.str ?? p.d.phy) * .5 + (p.ps.includes('enforcer') ? .06 : 0);
    for (const p of A) p.bnc = p.bnx = p.bnz = 0;
    for (let i = 0; i < n; i++) { const a = A[i]; if (a.off) continue; for (let j = i + 1; j < n; j++) {
      const b = A[j]; if (b.off) continue; let dx = a.x - b.x, dz = a.z - b.z; if (Math.abs(dx) > S || Math.abs(dz) > S) continue; const d = Math.hypot(dx, dz); if (d >= S) continue; if (d < 1e-3) { dx = 1e-3; dz = 0; } const nx = dx / (d || 1e-3), nz = dz / (d || 1e-3), foe = a.team !== b.team;
      if (down(a) || down(b)) { if (d > R || down(a) && down(b)) continue; const w = down(a) ? b : a, v = Math.hypot(w.vx, w.vz), l = down(a) ? a : b; if (!w.act && !w.gk && v > 2.6 && l.act.type !== 'dive' && (w.vx * (l.x - w.x) + w.vz * (l.z - w.z)) > 0) this.setAct(w, { type: 'hop', dur: .5, lock: .02, slow: .95, contact: .2, fired: 1, jump: { up: .2, v: 1.96 } }); continue; }
      const fa = clamp((Math.sin(a.face) * nx + Math.cos(a.face) * nz) * .5 + .5, 0, 1), fb = clamp(-(Math.sin(b.face) * nx + Math.cos(b.face) * nz) * .5 + .5, 0, 1), va = Math.hypot(a.vx, a.vz), vb = Math.hypot(b.vx, b.vz), oa = this.owner === a, ob = this.owner === b, da = Math.hypot(bx - a.x, bz - a.z), db = Math.hypot(bx - b.x, bz - b.z), ba = bal(a), bb = bal(b);
      let w = (fa - fb) * .8 - clamp((va - vb) / 8 * .2, -.2, .2) + ba - bb; if (foe) w += clamp(Math.min(db, 1.2) - Math.min(da, 1.2), -.6, .6);
      // Alongside: part of the other man's movement comes across to you.
      if (live && foe) { const q = clamp(w + (oa ? .6 : ob ? -.6 : 0), -1, 1) * .45 + .5, f = Math.pow(clamp(1 - Math.max(0, d - R) / 1.152, 0, 1), .2) * .25; a.bnx += (b.vx - a.vx) * f * f * (1 - q) * (1 - q); a.bnz += (b.vz - a.vz) * f * f * (1 - q) * (1 - q); a.bnc += f * (1 - q); b.bnx += (a.vx - b.vx) * f * f * q * q; b.bnz += (a.vz - b.vz) * f * f * q * q; b.bnc += f * q; }
      if (d >= R) continue; const q = clamp(w + (oa ? .4 : ob ? -.4 : 0), -1, 1) * .25 + .5, g = (R - d) * u; let ax = nx * g * (1 - q), az = nz * g * (1 - q), cx = -nx * g * q, cz = -nz * g * q;
      // whoever has not got the ball slips round to the nearer shoulder of the man who has
      const side = (o, p, k) => { let X = 0, Z = 0, m = 9; for (const s of [.3, -.3]) { const e = Math.atan2(o.vx, o.vz) || o.face, h = (Math.hypot(o.vx, o.vz) > .5 ? e : o.face) + s * Math.PI, x = o.x + Math.sin(h) * R - p.x, z = o.z + Math.cos(h) * R - p.z, l = Math.hypot(x, z); if (l < m) { m = l; X = x; Z = z; } } const f = Math.min(1, .01 / (m || 1)) * k * .3 * u; return [X * f, Z * f]; };
      if (ob) { const t = side(b, a, ba); ax += t[0]; az += t[1]; } else if (oa) { const t = side(a, b, bb); cx += t[0]; cz += t[1]; }
      const mv = (p, x, z) => { const l = Math.hypot(x, z), m = 8 * H60, k = l > m ? m / l : 1; p.x += x * k; p.z += z * k; }; mv(a, ax, az); mv(b, cx, cz); if (!live || !foe) continue;
      // How near is either of them to going over? Hit from behind, at pace, on the ball, badly balanced, and above all how hard they have run into each other.
      const pen = Math.pow(1 - clamp(Math.hypot(a.x - b.x + (a.vx - b.vx) * .03, a.z - b.z + (a.vz - b.vz) * .03) / R, 0, 1), .4) * 6, trip = (p, o, f, v, own, l, k, sx, sz) => {
        const s = (1 - f + clamp((v - 1.8) / 6.2, 0, 1) + (own ? 1 : 0) + (1 - k) * 3 + pen + 1 - clamp(l / .7, 0, 1)) / 14; if (s < .48 || p.gk || this.t - (p.bumpT || -9) < 1.1 || p.act && (p.act.t < p.act.lock || !p.act.fired && p.act.fn)) return; p.bumpT = this.t; const hard = s > .58, x = p.vx * .1 + o.vx * .06 + sx, z = p.vz * .1 + o.vz * .06 + sz, h = Math.hypot(x, z) || 1, push = hard ? 1.7 : .8; p.vx = p.vx * (hard ? .7 : .9) + x / h * push; p.vz = p.vz * (hard ? .7 : .9) + z / h * push; this.setAct(p, { type: 'stumble', push: 1, dur: hard ? .62 : .46, lock: hard ? .2 : .01, slow: hard ? .6 : .92, sgn: Math.sign(wrap(Math.atan2(-sx, -sz) - p.face)) || 1 }); this.emit('jostle', { p: o, o: p }); if (own && hard) { this.owner = null; p.cool = .3; this.last = p; this.lastTeam = p.team; } };
      trip(a, b, fa, va, oa, da, ba, nx, nz); trip(b, a, fb, vb, ob, db, bb, -nx, -nz);
    } }
    for (const p of A) if (p.bnc > 0) { p.x += p.bnx / p.bnc * H60; p.z += p.bnz / p.bnc * H60; }
  },
  // Where a man wants to go is not where he is already going: intentions are smoothed, and one who has
  // arrived stays put until he really has to move, instead of shuffling on the spot.
  steer(p, wx, wz, dt) { if (this.humanOf(p) && (p === this.owner || p.dirx !== undefined)) { p.swx = wx; p.swz = wz; return [wx, wz]; } const k = 1 - Math.exp(-dt * (this.humanOf(p) ? 24 : p === this.owner ? 12 : 8)); if (p.swx === undefined) { p.swx = wx; p.swz = wz; } p.swx += (wx - p.swx) * k; p.swz += (wz - p.swz) * k; return [p.swx, p.swz]; },
  turnTo(p, f, dt, vv) { const W = p.gk ? 17 : vv > 5 ? 12 : 15; p.av = clamp((p.av || 0) + (wrap(f - p.face) * W * W - 2 * W * (p.av || 0)) * dt, -10, 10); p.face = wrap(p.face + p.av * dt); },
};
