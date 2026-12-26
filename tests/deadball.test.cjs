const test = require('node:test'), assert = require('node:assert/strict'), { load, person, run, restart } = require('./ground.cjs');
const game = async (seed) => { const L = await load(), pad = person(), m = new L.Match({ teams: [L.TEAMS[0], L.TEAMS[1]], humans: [{ team: 0, pad }], diff: 2, half: 9000, seed }); run(m, 3); return { m, s: pad.s }; };
const hit = (m, s, key) => { const D = m.sp.db; s.held = { [key]: 1 }; run(m, 2, () => D.pow >= D.sweet || D.state === 'gone'); s.held = {}; if (D.kind === 'corner') { run(m, .1); s.held = { lob: 1 }; run(m, .1); s.held = {}; } assert.ok(run(m, 3, m => m.state === 'play'), 'never kicked'); };
test('free kicks, corners and penalties wait for the player, whoever was selected before', async () => {
  for (const seed of [1, 4]) { const { m } = await game(seed), d = m.dir[0]; for (const [k, x, z] of [['pen', 41.5, 0], ['corner', 52.5, 34], ['free', 0, 5], ['free', 33, 9], ['free', -30, -20]]) { await restart(m, k, 0, x * d, z); run(m, 3); assert.equal(m.state, 'set', k + ' was taken by itself'); assert.ok(m.sp.db, k + ' has a marker'); assert.equal(m.humans[0].ctrl, m.sp.p, k + ': the taker is yours'); } }
});
test('the ball goes where the marker is', async () => {
  const { m, s } = await game(2), d = m.dir[0]; await restart(m, 'corner', 0, 52.5 * d, 34); const D = m.sp.db, x0 = D.to.x; s.z = -1; run(m, .3); s.z = 0; assert.ok(Math.hypot(D.to.x - x0, D.to.z + 1.5) > 1, 'the marker moves'); const to = { ...D.to }, by = m.sp.p; hit(m, s, 'lob'); run(m, 5, m => m.lastTouch !== by || m.b.y < .3 && m.st > .5); assert.ok(Math.hypot(m.b.x - to.x, m.b.z - to.z) < 5, 'the corner lands at the marker'); assert.ok(!m.stats[0].shots, 'a corner is not a shot');
  let ok = 0; for (let i = 0; i < 6; i++) { await restart(m, 'pen', 0, 41.5 * d, 0); const P = m.sp.db; s.x = (i % 2 ? 1 : -1) * d; run(m, .6); s.x = 0; run(m, 4, () => P.ring < .1); const z = P.to.z; hit(m, s, 'shoot'); let at = null; run(m, 1.5, m => { if (Math.abs(m.b.x) > 51) at = m.b.z; return at !== null; }); if (at !== null && Math.abs(at - z) < .8) ok++; run(m, 2); } assert.ok(ok >= 4, `penalties on the marker ${ok} of 6`);
});
test('at a corner a man in the box is yours to run, and stays yours', async () => {
  const { m, s } = await game(4), d = m.dir[0]; let kept = 0; for (const z of [34, -34]) {
    await restart(m, 'corner', 0, 52.5 * d, z); s.held = { lob: 1 }; run(m, .1); s.held = {}; run(m, .1); const D = m.sp.db, p = D.man; assert.ok(p && p !== m.sp.p, 'nobody to run'); assert.equal(m.state, 'set', 'it was taken before he could run');
    const x0 = p.x, z0 = p.z; s.x = -d; run(m, 1.2); assert.ok((x0 - p.x) * d > 3, `he ran ${((x0 - p.x) * d).toFixed(1)} m`); s.x = 0; s.held = { lob: 1 }; run(m, .1); s.held = {}; assert.ok(run(m, 3, m => m.state === 'play'), 'never kicked'); run(m, .15); if (m.humans[0].ctrl === p) kept++; run(m, 4); }
  assert.equal(kept, 2, 'he was taken away from you'); await restart(m, 'corner', 0, 52.5 * d, 34); s.held = { lob: 1 }; run(m, .1); s.held = {}; assert.ok(run(m, 7, m => m.state === 'play'), 'without another key it is taken all the same');
});
test('Q gives the kick to somebody else, and the marker stays', async () => { const { m, s } = await game(3); await restart(m, 'free', 0, 32 * m.dir[0], 6); const a = m.sp.p; s.x = m.dir[0]; run(m, .3); s.x = 0; const z = m.sp.db.to.z; s.held = { switch: 1 }; run(m, .1); s.held = {}; assert.ok(run(m, 6, m => m.state === 'set' && m.sp.ready && m.sp.p !== a), 'nobody else came'); assert.equal(m.sp.db.to.z, z); });
test('the whistle waits until an attack is over', async () => {
  const { Match, TEAMS } = await load(); let waited = 0, ends = 0;
  for (const seed of [1, 2, 3, 4, 5, 6, 7, 8]) { const m = new Match({ teams: [TEAMS[seed], TEAMS[seed + 9]], diff: 2, half: 30, seed }); let over = 0, last = 0, sp; /* a new restart: the ball went out or play was stopped, and the attack with it */ assert.ok(run(m, 200, m => { if (m.sp !== sp) { sp = m.sp; last = 0; } if (m.state === 'half') return true; if (m.added && m.minute() >= m.cap() + m.added) { over++; if (m.state === 'play') last = m.owner ? m.b.x * m.dir[m.owner.team] : 0; } return false; }), 'half time never came'); ends++; if (over > 50) waited++; assert.ok(last < 12, `seed ${seed}: stopped with the ball ${last.toFixed(0)} m into an attack`); assert.ok(!m.flight?.shot, 'stopped during a shot'); }
  assert.ok(waited >= 1, 'it never had to wait');
});
test('a focus moves a man, and every formation has eleven men in their places', async () => {
  const { Match, TEAMS, FORMATIONS } = await load(), m = new Match({ teams: [TEAMS[0], TEAMS[1]], diff: 2, half: 60, seed: 2 }), S = m.sides[0]; for (const f in FORMATIONS) { assert.equal(FORMATIONS[f].length, 10, f); S.form = f; S.focus = {}; m.refit(); run(m, .3); const p = S.pl[1], x = m.slot(p).x; S.focus[p.i] = 1; assert.ok(m.slot(p).x > x, f); m.refit(); run(m, .3); }
});
