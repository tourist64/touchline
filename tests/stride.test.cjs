// Passing on the run, the spot of a corner, and that nobody kicks the ball unasked.
const test = require('node:test'), assert = require('node:assert'); const { load, person } = require('./ground.cjs');
const med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];
const chase = (m, s, p, w) => { s.x = s.z = 0; s.held = {}; if (w && p) { const l = Math.hypot(w.x - p.x, w.z - p.z) || 1; s.x = (w.x - p.x) / l; s.z = (w.z - p.z) / l; s.held = { sprint: l > 3 }; } };
test('a pass at a sprint is played in stride, and nobody kicks unasked', async () => {
  const L = await load(), low = []; let unasked = 0;
  for (const seed of [1, 2, 3]) {
    const pad = person(), s = pad.s, m = new L.Match({ teams: [L.TEAMS[seed], L.TEAMS[seed + 3]], humans: [{ team: 0, pad }], diff: 0, half: 9000, seed }); let hold = 0, T = null, asked = -9, n = 0, was = null;
    for (let i = 0; i < 24000 && low.length < 40; i++) {
      m.step(); m.ev.length = 0; const p = m.humans[0].ctrl, d = m.dir[0], w = m.owner, l = m.lastTouch, kick = m.state === 'play' && l && l.team === 0 && !l.gk && [4, 5, 6, 8].includes(m.touchFn);
      if (kick && was !== l && m.t - asked > 2.5) unasked++; was = kick ? l : null;
      if (T && !T.hit && kick && l === T.p) { T.hit = m.t; T.min = 9; }
      if (T?.hit) { T.min = Math.min(T.min, Math.hypot(T.p.vx, T.p.vz)); if (m.state !== 'play') T = null; else if (m.t - T.hit > .6) { low.push(T.min); T = null; } } else if (T && m.t - T.t > 1) T = null;
      if (m.state === 'play' && p && w === p) { hold += .01; s.x = d; s.z = -(p.z / 34) * .3; const go = hold > 1.2 && p.x * d < 30; if (go && !T && Math.hypot(p.vx, p.vz) > 6) T = { p, t: m.t }; const on = T && !T.hit && m.t - T.t < .14; s.held = { sprint: true, ...(on && { pass: 1 }) }; if (on) asked = m.t; }
      else if (m.state !== 'play') { asked = m.t; s.x = d; s.z = 0; s.held = m.sp?.team === 0 && n++ % 50 < 8 ? { [m.sp.db ? 'lob' : 'pass']: 1 } : {}; }
      else { hold = 0; chase(m, s, p, w); }
    }
  }
  assert.ok(low.length > 8, `only ${low.length} passes`); assert.ok(med(low) > 4.5, `slows to ${med(low)}`); assert.ok(unasked === 0, `${unasked} kicks unasked`);
});
test('a corner, and every other restart, is where the ball is put', async () => {
  const L = await load(), m = new L.Match({ teams: [L.TEAMS[1], L.TEAMS[2]], humans: [], diff: 2, half: 9000, seed: 4 }); let n = 0, was = '';
  for (let i = 0; i < 60000 && n < 10; i++) { m.step(); m.ev.length = 0; if (m.state === 'set' && was !== 'set') { n++; const s = m.sp, x = s.x, z = s.z, k = s.kind; m.step(); m.ev.length = 0; assert.ok(Math.hypot(x - m.b.x, z - m.b.z) < .3, `${k} at ${x}, ${z}, ball at ${m.b.x}, ${m.b.z}`); if (k === 'corner') assert.ok(Math.abs(Math.abs(x) - 52.5) < 1 && Math.abs(Math.abs(z) - 34) < 1); } was = m.state; }
  assert.ok(n > 5, `only ${n}`);
});
