const test = require('node:test'), assert = require('node:assert/strict'), { load, person } = require('./ground.cjs');
test('how long K is held sets the pace and the height, and the arrows choose the side', async () => {
  const L = await load(), hl = 52.5, R = [], med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];
  for (const seed of [2, 5, 8, 11]) {
    const pad = person(), s = pad.s, m = new L.Match({ teams: [L.TEAMS[seed], L.TEAMS[1]], humans: [{ team: 0, pad }], diff: 0, half: 9000, seed }); let st = 0, t0 = 0, hold = 0, aim = 0, row = null, n = 0;
    for (let i = 0; i < 30000 && R.length < 60; i++) {
      const p = m.humans[0].ctrl, d = m.dir[0];
      if (row) { row.n++; if (Math.abs(m.b.vz - row.vz) > 2.5) row.hit = 1; row.vz = m.b.vz; if (m.b.x * d > hl && !row.end) { row.end = 1; if (!row.hit) { row.z = m.b.z * d; row.y = m.b.y; } } if (row.n > 120 || row.end || row.hit) { row = null; st = 0; s.held = {}; s.x = s.z = 0; } }
      else if (st === 0 && p && m.owner === p && m.state === 'play') { s.x = d; s.z = -Math.sign(p.z) * Math.min(.8, Math.abs(p.z) / 14); s.held = {}; if (hl - p.x * d < 17 && Math.abs(p.z) < 13) { st = 1; t0 = m.t; hold = R.length % 2 ? .42 : .1; aim = R.length % 4 < 2 ? 1 : -1; } }
      else if (st === 1) { s.held = m.t - t0 < hold ? { shoot: 1 } : {}; const x = hl - (p ? p.x * d : 40), z = aim * 3.2 - (p ? p.z * d : 0), l = Math.hypot(x, z); s.x = x / l * d; s.z = z / l * d; if (m.t - t0 > 1.4) st = 0; }
      else if (m.state === 'set' && m.sp?.team === 0) { s.x = d; s.z = 0; s.held = n++ % 50 < 8 ? (m.sp.db ? { lob: 1 } : { pass: 1 }) : {}; }
      else { const o = m.owner; s.held = {}; s.x = s.z = 0; if (o && o.team === 1 && p) { const l = Math.hypot(o.x - p.x, o.z - p.z) || 1; s.x = (o.x - p.x) / l; s.z = (o.z - p.z) / l; s.held = { sprint: l > 3, pass: l < 3 }; } }
      m.step(); for (const e of m.ev) if (e.type === 'shot' && e.p.team === 0 && st === 1 && !row) { row = { hold, aim, v: Math.hypot(m.b.vx, m.b.vy, m.b.vz), vz: m.b.vz, n: 0 }; if (m.b.y < .6) R.push(row); } m.ev.length = 0;
    }
  }
  const soft = R.filter(r => r.hold < .2), hard = R.filter(r => r.hold > .2), at = (a) => R.filter(r => r.aim === a && r.z !== undefined).map(r => r.z);
  assert.ok(soft.length > 7 && hard.length > 7, `only ${R.length} shots`); assert.ok(med(hard.map(r => r.v)) > med(soft.map(r => r.v)) + 4, 'a long press is no harder'); assert.ok(R.every(r => r.v < 38), 'too fast');
  const high = (a) => med(a.filter(r => r.y !== undefined).map(r => r.y)); assert.ok(high(hard) > high(soft) + .4, `no higher: ${high(soft)} and ${high(hard)}`); assert.ok(med(at(1)) > 1.5 && med(at(-1)) < -1.5, `aim ${med(at(1))} and ${med(at(-1))}`);
});
test('F with K curls, K again drives it low, I chips and U hits it hardest', async () => {
  const L = await load(), hl = 52.5, R = { shoot: [], curl: [], drive: [], chip: [], power: [] }, med = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1], kinds = Object.keys(R); let N = 0;
  for (const seed of [2, 5, 8, 11]) {
    const pad = person(), s = pad.s, m = new L.Match({ teams: [L.TEAMS[seed], L.TEAMS[1]], humans: [{ team: 0, pad }], diff: 0, half: 9000, seed }); let st = 0, t0 = 0, row = null, n = 0, kind = 'shoot';
    for (let i = 0; i < 30000 && N < 60; i++) {
      const p = m.humans[0].ctrl, d = m.dir[0];
      if (row) { row.off ||= m.lastTouch !== row.p; if (!row.off) row.top = Math.max(row.top, m.b.y); s.held = {}; if (m.t - row.t > .35) { row = null; st = 0; } }
      else if (st === 0 && p && m.owner === p && m.state === 'play') { s.x = d; s.z = -Math.sign(p.z) * Math.min(.8, Math.abs(p.z) / 14); s.held = {}; if (hl - p.x * d < 20 && Math.abs(p.z) < 13) { st = 1; t0 = m.t; kind = kinds[N % 5]; } }
      else if (st === 1) { const q = m.t - t0, on = q < .25; s.x = d; s.z = 0; s.held = kind === 'chip' || kind === 'power' ? (on ? { [kind]: 1 } : {}) : on || kind === 'drive' && q > .32 && q < .4 ? { shoot: 1, ...(kind === 'curl' && q > .1 && { finesse: 1 }) } : {}; if (q > 1.6) st = 0; }
      else if (m.state === 'set' && m.sp?.team === 0) { s.x = d; s.z = 0; s.held = n++ % 50 < 8 ? (m.sp.db ? { lob: 1 } : { pass: 1 }) : {}; }
      else { const o = m.owner; s.held = {}; s.x = s.z = 0; if (o && o.team === 1 && p) { const l = Math.hypot(o.x - p.x, o.z - p.z) || 1; s.x = (o.x - p.x) / l; s.z = (o.z - p.z) / l; s.held = { sprint: l > 3, pass: l < 3 }; } }
      m.step(); for (const e of m.ev) if (e.type === 'shot' && e.p.team === 0 && st === 1 && !row) { row = { p: e.p, t: m.t, v: Math.hypot(m.b.vx, m.b.vy, m.b.vz), up: m.b.vy, bend: Math.abs(m.b.sy), top: 0 }; if (m.b.y < .6) { R[kind].push(row); N++; } } m.ev.length = 0;
    }
  }
  const of = (k, f) => med(R[k].map(r => r[f])); assert.ok(kinds.every(k => R[k].length > 4), kinds.map(k => R[k].length).join());
  assert.ok(of('curl', 'bend') > 20 && of('shoot', 'bend') < 8, `bend ${of('curl', 'bend')} and ${of('shoot', 'bend')}`); assert.ok(of('drive', 'top') < of('shoot', 'top') - .1, `driven ${of('drive', 'top')}, regular ${of('shoot', 'top')}`);
  assert.ok(of('chip', 'up') > 6 && of('chip', 'v') < 17, `chip ${of('chip', 'up')} up at ${of('chip', 'v')}`); assert.ok(of('power', 'v') > of('shoot', 'v') + 3, `power ${of('power', 'v')}, regular ${of('shoot', 'v')}`);
});
