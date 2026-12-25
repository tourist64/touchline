const test = require('node:test'), assert = require('node:assert'), path = require('node:path');
const src = (f) => import('file://' + path.join(__dirname, '../src', f));

test('six seasons of career mode stay consistent', async () => {
	const { TEAMS } = await src('teams.js'), K = await src('career.js');
	const C = K.newCareer(TEAMS, 'COV', { seed: 42 }); let bought = 0, sold = 0;
	for (let s = 0; s < 6; s++) {
		while (!C.done) {
			for (const o of C.offers.slice()) { const d = C.clubs[C.me].players.find((p) => p.id === o.pid); if (d && K.sell(C, d, o.to, o.fee).ok) sold++; }
			if (K.windowOpen(C)) { const x = K.market(C, { max: C.budget / 2 })[0]; if (x && K.buy(C, x.id, x.d, K.asking(C, x.id, x.d)).ok) bought++; }
			K.advance(C);
			for (const id in C.clubs) { const P = C.clubs[id].players; assert.ok(P.length >= 16 && P.length <= 33, `${id} ${P.length}`); assert.ok(P.some((d) => d.role === 'GK')); assert.equal(new Set(P.map((d) => d.id)).size, P.length); assert.equal(new Set(P.map((d) => d.num)).size, P.length, id + ' numbers'); }
			assert.ok(C.budget >= -1e-6);
		}
		for (const d of [0, 1]) { const T = K.table(C, d); assert.equal(T.length, 16); assert.ok(T.every((t) => t.p === 30)); assert.equal(T.reduce((a, t) => a + t.gd, 0), 0); }
		assert.equal(C.cup[4].length, 1);
		const sum = K.endSeason(C); assert.ok(sum.pos >= 1 && sum.pos <= 16);
		assert.equal(new Set([...C.divs[0], ...C.divs[1]]).size, 32); assert.equal(C.divs[0].length, 16);
		if (C.sacked) K.takeJob(C, K.jobs(C)[0]);
	}
	assert.ok(bought > 3, 'bought ' + bought); const J = JSON.parse(JSON.stringify(C)); K.advance(J); // survives saving
	assert.ok(JSON.stringify(C).length < 1.5e6);
	const all = Object.values(C.clubs).flatMap((c) => c.players).map((d) => d.ovr), avg = all.reduce((a, b) => a + b) / all.length; assert.ok(avg > 70 && avg < 84, 'level drifted to ' + avg);
});

test('every round gives each club one game', async () => {
	const { rounds } = await src('career.js'), { rng } = await src('util.js'); const ids = [...Array(16)].map((_, i) => 'c' + i), R = rounds(ids, rng(3)), seen = new Set();
	assert.equal(R.length, 30); for (const g of R) { assert.equal(new Set(g.flatMap((f) => [f.h, f.a])).size, 16); g.forEach((f) => seen.add(f.h + f.a)); } assert.equal(seen.size, 240);
});
