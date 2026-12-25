const test = require('node:test'), assert = require('node:assert/strict'), { load, person, run, restart } = require('./ground.cjs');
test('every club has a full squad of its own, with stats and a kit that can be read', async () => {
  const { TEAMS } = await load(); assert.equal(TEAMS.length, 115); const ids = new Set(), ab = new Set();
  for (const t of TEAMS) { assert.ok(t.players.length >= 20 && t.players.filter(p => p.role === 'GK').length >= 2, t.name); assert.equal(t.players[0].role, 'GK', t.name); assert.ok(!ab.has(t.abbr), t.abbr); ab.add(t.abbr); assert.equal(new Set(t.players.map(p => p.num)).size, t.players.length, t.name + ' numbers'); assert.ok(t.ovr > 60 && t.ovr < 92); assert.notEqual(t.home.num, t.home.a);
    for (const p of t.players) { assert.ok(!ids.has(p.id), p.name + ' twice'); ids.add(p.id); assert.ok(p.name && p.h > 1.5 && p.h < 2.15 && p.age > 14 && p.age < 50, p.name); for (const k of ['ovr', 'pac', 'sho', 'pas', 'dri', 'def', 'phy', 'acc', 'sta', 'fin', 'tac', 'hea']) assert.ok(p[k] > 0 && p[k] < 100, p.name + ' ' + k + ' ' + p[k]); assert.ok(p.look.tint && Number.isInteger(p.look.skin)); } }
  assert.equal(new Set(TEAMS.map(t => t.lg)).size, 6);
});
test('without the ball you always have the man near it', async () => {
  const { Match, TEAMS } = await load(); let far = 0, n = 0; for (const seed of [1, 2, 3]) { const m = new Match({ teams: [TEAMS[0], TEAMS[1]], humans: [{ team: 0, pad: person() }], diff: 2, half: 9000, seed }); run(m, 60, m => { const p = m.humans[0].ctrl, o = m.owner; if (m.state === 'play' && p && o?.team === 1 && !p.gk) { const D = q => Math.hypot(q.x - m.b.x, q.z - m.b.z), best = Math.min(...m.sides[0].pl.filter(q => !q.off && !q.gk).map(D)); n++; if (D(p) - best > 4) far++; } return false; }); } assert.ok(n > 1000, 'seen ' + n); assert.ok(far / n < .07, 'too far ' + (far / n).toFixed(3));
});
test('goal kicks are struck at a speed a man can deal with', async () => {
  const { Match, TEAMS } = await load(), pad = person(), m = new Match({ teams: [TEAMS[0], TEAMS[1]], humans: [{ team: 0, pad }], diff: 2, half: 9000, seed: 4 }); run(m, 3);
  for (const [team, key, max] of [[0, 'pass', 25], [0, 'lob', 31], [1, null, 31]]) { await restart(m, 'goalkick', team, -50 * m.dir[team], 5); let v = 0, k = 0; run(m, 9, m => { if (team === 0) { pad.s.x = m.dir[0]; pad.s.held = (m.t * 10 | 0) % 12 < 2 ? { [key]: 1 } : {}; } if (k) { v = Math.max(v, Math.hypot(m.b.vx, m.b.vy, m.b.vz)); k++; } return k > 20; }, e => { if (e.type === 'kick' && e.p.gk) k = k || 1; }); assert.ok(k, 'taken'); assert.ok(v > 12 && v < max, `${key} ${v.toFixed(1)}`); pad.s.held = {}; }
});
