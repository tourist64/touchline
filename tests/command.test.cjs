const test = require('node:test'), assert = require('node:assert'), path = require('node:path'), fs = require('node:fs');
const src = (f) => import('file://' + path.join(__dirname, '../src', f));
const setup = async () => {
	const { Match } = await src('sim.js'), { TEAMS } = await src('teams.js');
	const m = new Match({ teams: [TEAMS[0], TEAMS[1]], diff: 2, half: 60, seed: 5 });
	m.state = 'play'; m.sp = null; m.all.forEach((p, i) => { p.x = -45; p.z = -30 + i * 2.8; p.vx = p.vz = 0; p.act = null; p.cool = 0; });
	return m;
};

test('a tap finds the near man and a long hold the far one', async () => {
	const m = await setup(), [, p, a, b] = m.sides[0].pl;
	Object.assign(p, { x: 0, z: 0 }); Object.assign(a, { x: 9, z: 1 }); Object.assign(b, { x: 36, z: -1 }); m.b.set(0.4, 0.11, 0);
	assert.equal(m.pickMate(p, [1, 0], 2, 52), a);
	assert.equal(m.pickMate(p, [1, 0], 2, 52, { pow: 1 }), b);
});

test('a leg gets the ball when it can reach it, and not through the man', async () => {
	const { Command } = await src('command.js'), run = async (x) => {
		let won = 0;
		for (let i = 0; i < 40; i++) {
			const m = await setup(), p = m.sides[0].pl[5], o = m.sides[1].pl[9];
			for (let k = 0; k < i; k++) m.r();
			Object.assign(o, { x: 0, z: 0, face: -Math.PI / 2, tc: .2, tT: .5, gotAt: -9 }); Object.assign(p, { x, z: 0, face: x > 0 ? -Math.PI / 2 : Math.PI / 2 });
			m.b.set(-.6, .11, 0); m.owner = o; Command.pokeHit.call(m, p); if (m.owner !== o && m.lastTeam === 0) won++;
		}
		return won;
	};
	assert.ok(await run(-1.3) > 24); // from the front
	assert.equal(await run(.7), 0); // from behind, with his legs in between
});

test('every step the engine can plan has its clip', async () => {
	const { STEPS } = await src('steps.js'), b = fs.readFileSync(path.join(__dirname, '../site/players.wasm')), n = b.readUInt32LE(4), c = JSON.parse(b.subarray(8, 8 + n)).anim.clips;
	for (const s of STEPS) assert.ok(c['s_' + s.id], s.id);
	for (const k of ['r_drib', 'r_walk', 'r_sprint', 'r_drib45', 'r_walk45', 'r_drib135']) assert.ok(c[k].loop, k);
});
