// What the tests share: the engine loaded, a person made of numbers, and a way to run a match without a screen.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const src = (f) => import('file://' + path.join(__dirname, '../src', f));
const load = async () => { const g = await src('google.js'); await g.boot(new Uint8Array(fs.readFileSync(path.join(__dirname, '../site/engine.wasm')))); return { ...g, ...(await src('match.js')), ...(await src('teams.js')) }; };
const person = () => { const s = { x: 0, z: 0, held: {} }; return { s, read: () => ({ x: s.x, z: s.z, sprint: !!s.held.sprint, held: s.held, pressed: {}, released: {} }) }; };
// Steps until stop() or the time is up; hands every event to on().
const run = (m, sec, stop, on) => { for (let i = 0; i < sec * 100; i++) { if (stop && stop(m)) return true; m.step(); if (on) for (const e of m.ev) on(e); m.ev.length = 0; if (i % 10 === 0) for (const q of [m.b, ...m.all]) if (!Number.isFinite(q.x + q.z)) assert.fail('a position is not a number'); } return !!(stop && stop(m)); };
const restart = async (m, kind, team, x, z) => { m.order(kind, team, x, z, 1); run(m, .1); assert.ok(run(m, 9, m => m.state === 'set' && m.sp?.ready), 'the restart never got ready'); };
module.exports = { src, load, person, run, restart };
