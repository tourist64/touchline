// The steps men take: reads the movement and ball control clips of GameplayFootball / Google Research
// Football and writes src/steps.js, the table the running and the dribbling are planned from.
//   node tools/steps.mjs football/third_party/gfootball_engine/data/media/animations
import fs from 'fs'; import path from 'path';
const DIR = process.argv[2], out = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.anim') ? [path.join(d, e.name)] : []);
for (const kind of ['movement', 'ballcontrol']) for (const f of walk(path.join(DIR, kind)).sort()) {
  const id = path.relative(DIR, f).replace('.anim', ''); if (/angled|newangles|highballs|todo|strongfoot/.test(id)) continue; const T = fs.readFileSync(f, 'utf8'), L = T.split('\n'), c = L.find(l => l.startsWith('player,')).trim().split(',').slice(1).map(Number), K = []; for (let i = 0; i + 3 < c.length; i += 4) K.push(c.slice(i, i + 4)); if (K.length < 2) continue;
  const e = L.find(l => l.startsWith('extension')), t = e ? e.trim().split(',').slice(2).map(Number) : null, n = K[K.length - 1][0], at = (f) => { let i = 0; while (i < K.length - 2 && f > K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = (f - a[0]) / (b[0] - a[0]); return [a[1] + (b[1] - a[1]) * u, -(a[2] + (b[2] - a[2]) * u)]; };
  const r = (v) => Math.round(v * 1000) / 1000, o = at(0), P = K.map(k => [k[0], r(k[1] - o[0]), r(-k[2] - o[1])]), tag = (g) => { const m = T.match(new RegExp(`<${g}>\\s*([^<]*?)\\s*</${g}>`)); return m ? m[1] : null; };
  const q = L.find(l => l.startsWith('body,')).trim().split(',').map(Number).slice(-4), S = { id, n, a: r(2 * Math.atan2(q[2], q[3])), p: P.flat() }; S.a = r(Math.atan2(Math.sin(S.a), Math.cos(S.a))); if (t) { const b = at(t[0]); S.t = t[0]; S.b = [r(t[1] - b[0]), r(-t[2] - b[1]), r(t[3])]; } if (tag('baseanim') === 'true') S.base = 1; if (/lastditch/.test(id)) S.far = 1; const d = tag('animdifficultyfactor'); if (d) S.d = +d; out.push(S);
}
fs.writeFileSync('src/steps.js', `// Made by tools/steps.mjs from the clips of GameplayFootball (Bastiaan Konings Schuiling, public domain) as\n// kept in Google Research Football. n: length in hundredths of a second, a: which way the body ends up, p: [frame, left, forward] keys,\n// t and b: the frame the boot meets the ball and where the ball is from the body, d: how hard it is.\nexport const STEPS = ${JSON.stringify(out).replace(/\},\{/g, '},\n{')};\n`);
console.log(out.length, 'steps'); for (const s of out) console.log(s.id.padEnd(48), s.n, s.t ?? '-', (s.b || []).join(' '), s.base ? 'base' : '', s.d ?? '');
