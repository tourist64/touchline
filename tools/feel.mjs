// Measures how the controlled player moves: acceleration, turning, stopping and ball control.
import { Match, DT } from '../src/sim.js'; import { TEAMS } from '../src/teams.js';
const NO = { x: 0, z: 0, sprint: false, finesse: false, jockey: false, lb: false, skill: null, pressed: {}, released: {}, held: {} };
function run(name, keys, { assist = true, ball = true, secs = 3 } = {}) {
  let I = { ...NO }; const m = new Match({ teams: [TEAMS[0], TEAMS[1]], humans: [{ team: 0, assist, pad: { read: () => ({ ...NO, ...I }) } }], diff: 1, half: 900, seed: 4 }); m.state = 'play'; m.sp = null;
  const p = m.sides[0].pl[9]; for (const q of m.all) if (q !== p) { q.x = q.team ? 45 : -45; q.z = q.i * 5 - 28; } p.x = -20; p.z = 0; p.vx = p.vz = 0; p.face = Math.PI / 2; m.ai = () => { }; m.humans[0].ctrl = p; m.b.set(ball ? p.x + .4 : 40, .11, 0); if (ball) m.own(p); let mx = 0, lost = 0, sl = 0, n = 0; const out = [];
  for (let i = 0; i < secs * 60; i++) { const t = i * DT; I = { ...I, ...keys(t) }; m.step(); const v = Math.hypot(p.vx, p.vz), d = Math.hypot(m.b.x - p.x, m.b.z - p.z); if (ball) { mx = Math.max(mx, d); if (m.owner !== p) lost++; } if (v > 2) { const a = Math.atan2(p.vx, p.vz) - p.face; sl += Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); n++; } if (i % 15 === 14) out.push(`${v.toFixed(1)}/${(Math.atan2(p.vz, p.vx) * 57.3).toFixed(0)}`); }
  console.log(name.padEnd(26), out.join(' '), ball ? `| ball max ${mx.toFixed(2)} m, lost ${lost}` : '', `| drift ${(sl / (n || 1) * 57.3).toFixed(0)} deg`);
}
console.log('speed m/s / heading, every quarter second');
run('sprint, no ball', () => ({ x: 1, sprint: true }), { ball: false }); run('sprint with ball', () => ({ x: 1, sprint: true })); run('jog with ball', () => ({ x: 1 }));
run('jog, right angle at 1.5', (t) => t < 1.5 ? { x: 1 } : { x: 0, z: 1 }); run('sprint, right angle', (t) => t < 1.5 ? { x: 1, sprint: true } : { x: 0, z: 1 }); run('sprint, turn back', (t) => t < 1.5 ? { x: 1, sprint: true } : { x: -1, z: 0 }); run('sprint, stop', (t) => t < 1.5 ? { x: 1, sprint: true } : { x: 0 });
run('zigzag', (t) => ({ x: .7, z: Math.floor(t * 2) % 2 ? .7 : -.7 })); run('drag back', (t) => t > 1 && t < 1.02 ? { x: 1, pressed: { drag: 1 } } : { x: t > 1.02 ? -1 : 1, pressed: {} });
