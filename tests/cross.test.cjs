// The bar and the arrows choose the cross; the ratings show in crosses and shots.
const test = require('node:test'), assert = require('node:assert/strict'), { load, person, run, restart } = require('./ground.cjs');
const med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];
test('a second tap drills the cross low, one lifts it, and the arrows choose the post', async () => {
  const { Match, TEAMS } = await load(), R = [];
  for (let seed = 1; seed <= 60; seed++) {
    const hold = .25, twice = seed % 3 ? 0 : 1, far = seed % 2, pad = person(), s = pad.s, m = new Match({ teams: [TEAMS[seed % 40], TEAMS[(seed + 6) % 40]], humans: [{ team: 0, pad }], diff: 1, half: 9999, seed }); run(m, 3); const d = m.dir[0], side = seed % 4 < 2 ? 1 : -1; await restart(m, 'free', 0, 18 * d, 27 * side); s.x = d; run(m, .3); s.held = { pass: 1 }; run(m, .1); s.held = {};
    const wide = run(m, 9, m => { const p = m.humans[0].ctrl; if (!p) return false; const mine = m.owner === p; if (mine && p.x * d > 35 && Math.abs(p.z) > 13) return true; const x = 44 * d - p.x, z = 25 * side - p.z, l = Math.hypot(x, z); s.x = mine ? x / l : 0; s.z = mine ? z / l : 0; s.held = mine ? { sprint: 1 } : {}; return false; }); if (!wide) continue;
    const me = m.humans[0].ctrl, sg = Math.sign(me.z), tx = (far ? 43 : 47) * d - me.x, tz = (far ? -7 : 4) * sg - me.z, l = Math.hypot(tx, tz); s.x = tx / l; s.z = tz / l; s.held = { lob: 1 }; let kicked = false, top = 0, at = null; const on = e => { if (e.type === 'kick' && e.p === me) kicked = true; }; run(m, twice ? .08 : hold, null, on); s.held = {}; if (twice) { run(m, .06, null, on); s.held = { lob: 1 }; run(m, .06, null, on); s.held = {}; } if (!run(m, 1.5, () => kicked, on)) continue;
    const x0 = m.b.x, z0 = m.b.z; run(m, 4, m => { top = Math.max(top, m.b.y); if (at === null && Math.hypot(m.b.x - x0, m.b.z - z0) > 9 && m.b.y < 1.95 && m.b.vy < 0) at = -m.b.z * sg; return m.lastTouch !== me || m.state !== 'play'; }); R.push({ twice, far, top, at: at ?? -m.b.z * sg });
  }
  const low = R.filter(r => r.twice), high = R.filter(r => !r.twice), post = (f) => med(high.filter(r => r.far === f).map(r => r.at)); assert.ok(low.length > 8 && high.length > 16, `${low.length} and ${high.length} crosses`);
  assert.ok(med(low.map(r => r.top)) < 1.2 && med(high.map(r => r.top)) > 2.4, `tops ${med(low.map(r => r.top))} and ${med(high.map(r => r.top))}`); assert.ok(post(1) > post(0) + 1, `far ${post(1)}, near ${post(0)}`);
});
test('a good finisher hits the goal more often than a poor one', async () => {
  const { Match, TEAMS } = await load(), N = { 45: [0, 0], 92: [0, 0] };
  for (const rate of [45, 92]) for (const seed of [1, 2, 3, 4, 5, 6, 7]) {
    const b = TEAMS[seed], t = { ...b, players: b.players.map(p => p.role === 'GK' ? p : { ...p, fin: rate, sho: rate, lon: rate }) }, pad = person(), s = pad.s, m = new Match({ teams: [t, TEAMS[seed + 3]], humans: [{ team: 0, pad }], diff: 0, half: 9000, seed }); let st = 0, t0 = 0, row = null, n = 0;
    for (let i = 0; i < 20000 && N[rate][0] < 45; i++) {
      const p = m.humans[0].ctrl, d = m.dir[0], w = m.owner; if (row) { s.held = {}; if (row.o || m.t - row.t > 2.5) { if (row.o && row.o !== 'block') { N[rate][0]++; if (row.o !== 'miss' && row.o !== 'post') N[rate][1]++; } row = null; st = 0; } }
      else if (st === 0 && p && w === p && m.state === 'play') { s.x = d; s.z = -Math.sign(p.z) * Math.min(.8, Math.abs(p.z) / 14); s.held = {}; if (52.5 - p.x * d < 15 && Math.abs(p.z) < 14) { st = 1; t0 = m.t; } }
      else if (st === 1) { s.held = m.t - t0 < .25 ? { shoot: 1 } : {}; const x = 52.5 - (p ? p.x * d : 40), z = 3.2 - (p ? p.z * d : 0), l = Math.hypot(x, z); s.x = x / l * d; s.z = z / l * d; if (m.t - t0 > 1.4) st = 0; }
      else if (m.state === 'set' && m.sp?.team === 0) { s.x = d; s.z = 0; s.held = n++ % 50 < 8 ? { [m.sp.db ? 'lob' : 'pass']: 1 } : {}; }
      else { s.held = {}; s.x = s.z = 0; if (w && w.team === 1 && p) { const l = Math.hypot(w.x - p.x, w.z - p.z) || 1; s.x = (w.x - p.x) / l; s.z = (w.z - p.z) / l; s.held = { sprint: l > 3, pass: l < 3 }; } }
      m.step(); for (const e of m.ev) if (e.type === 'shot' && e.p.team === 0 && st === 1 && !row) row = { t: m.t, o: '' }; else if (row && !row.o && ['goal', 'save', 'block', 'miss', 'post'].includes(e.type)) row.o = e.type; m.ev.length = 0;
    }
  }
  const share = (r) => N[r][1] / N[r][0]; assert.ok(N[45][0] > 10 && N[92][0] > 10, JSON.stringify(N)); assert.ok(share(92) > share(45) + .1, JSON.stringify(N));
});
