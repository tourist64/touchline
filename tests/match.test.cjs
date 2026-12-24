const test = require('node:test'), assert = require('node:assert'), path = require('node:path');
const src = (f) => import('file://' + path.join(__dirname, '../src', f));

test('a Touchline match plays through both halves and a shoot-out', async () => {
	const { Match } = await src('sim.js'), { TEAMS } = await src('teams.js');
	const m = new Match({ teams: [TEAMS[0], TEAMS[1]], diff: 2, half: 60, seed: 11 });
	let steps = 0;
	while (!(m.state === 'full' && m.so) && steps++ < 60 * 900) {
		m.step();
		if (m.state === 'half') m.secondHalf();
		if (m.state === 'full' && !m.so) m.startShootout();
		m.ev.length = 0;
	}
	assert.equal(m.state, 'full');
	assert.notEqual(m.so.s[0], m.so.s[1]);
	assert.ok(m.stats[0].pass + m.stats[1].pass > 20);
	assert.ok(m.all.every((p) => Number.isFinite(p.x + p.z)));
});
