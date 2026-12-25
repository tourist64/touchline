// Fires shots at the keeper from set spots and reports goals, saves and how each save was made.
import { Match } from '../src/sim.js'; import { TEAMS } from '../src/teams.js';
const N = +process.argv[2] || 250;
export function volley({ dist, z = 0, gk = 85, sho = 85, kind = 'normal', n = N, diff = 2, pow = [.25, .7] }) {
  const T = [TEAMS[0], { ...TEAMS[1], players: TEAMS[1].players.map((d, i) => i ? d : { ...d, gk, ovr: gk }) }], out = { goal: 0, held: 0, parry: 0, off: 0, on: 0 }, how = {};
  const m = new Match({ teams: T, diff, half: 9999, seed: 5 });
  for (let i = 0; i < n; i++) {
    m.clearAll(); m.score = [0, 0]; m.dir = [1, -1]; m.state = 'play'; m.sp = null; m.recv = null; const p = m.sides[0].pl[9], g = m.sides[1].pl[0]; p.d = { ...p.d, sho }; for (const q of m.all) if (q !== p && q !== g) { q.off = true; q.x = 0; q.z = 60; }
    p.x = 52.5 - dist; p.z = z; p.face = Math.PI / 2; g.x = 50.5; g.z = z * .2; g.face = -Math.PI / 2; m.b.net = 0; m.b.set(p.x + .4, .11, p.z); m.own(p); for (let k = 0; k < 40; k++) { p.dirx = 1; p.dirz = 0; p.want = 0; m.keeperAI(g, 1 / 60); m.move(g, 1 / 60); }
    m.ev.length = 0; m.shoot(p, (m.r() < .5 ? -1 : 1) * (.45 + m.r() * .5), pow[0] + m.r() * (pow[1] - pow[0]), kind); p.off = true; const on = m.flight.on; let r = null, a = null;
    for (let t = 0; t < 200 && !r; t++) { m.step(); if (g.act && !a) a = g.act.type; for (const e of m.ev) { if (e.type === 'goal') r = 'goal'; else if (e.type === 'catch') r = 'held'; else if (e.type === 'save' && !r) r = m.owner === g ? 'held' : 'parry'; } m.ev.length = 0; if (m.state !== 'play' && !r) r = 'off'; } if (!r) r = 'off'; if (r === 'parry') { for (let t = 0; t < 60; t++) m.step(); if (m.score[0]) r = 'goal'; } if (on) out.on++; out[r]++; how[a] = (how[a] || 0) + 1; }
  return { ...out, how };
}
if (process.argv[1].endsWith('keepertest.mjs')) for (const [t, o] of [['6 m, straight', { dist: 6 }], ['11 m', { dist: 11 }], ['11 m, weak keeper', { dist: 11, gk: 62 }], ['16 m', { dist: 16 }], ['16 m finesse', { dist: 16, kind: 'finesse', z: 7 }], ['16 m power', { dist: 16, kind: 'power' }], ['16 m, weak keeper', { dist: 16, gk: 62 }], ['24 m', { dist: 24 }], ['30 m', { dist: 30 }], ['tight angle', { dist: 6, z: 9 }], ['chip, 14 m', { dist: 14, kind: 'chip' }]]) { const r = volley(o); console.log(t.padEnd(20), `scored ${(r.goal / N * 100).toFixed(0)}%`.padEnd(12), `on target ${(r.on / N * 100).toFixed(0)}%, of those saved ${((r.on - r.goal) / r.on * 100).toFixed(0)}%`, `held ${r.held} parried ${r.parry}`, JSON.stringify(r.how)); }
