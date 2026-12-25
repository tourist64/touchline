// Puts the built engine where the game can load it: node tools/engine.mjs <folder engine/build.sh wrote to>
// site/engine.wasm is a gzipped bundle of the engine's code and its data (animations and models);
// src/engine.glue.js is the loader Emscripten writes for it.
import fs from 'fs'; import path from 'path'; import zlib from 'zlib'; import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), from = process.argv[2] || path.join(root, 'engine/build'), files = [];
const walk = (d, v) => { for (const f of fs.readdirSync(d).sort()) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p, v + f + '/'); else files.push([v + f, fs.readFileSync(p)]); } };
files.push(['engine.wasm', fs.readFileSync(path.join(from, 'engine.wasm'))]); walk(path.join(root, 'engine/data'), 'data/');
const head = Buffer.from(JSON.stringify(files.map(([n, b]) => [n, b.length]))), len = Buffer.alloc(4); len.writeUInt32LE(head.length);
const out = zlib.gzipSync(Buffer.concat([len, head, ...files.map(f => f[1])]), { level: 9 }); fs.writeFileSync(path.join(root, 'site/engine.wasm'), out);
fs.writeFileSync(path.join(root, 'src/engine.glue.js'), '// Written by Emscripten when engine/build.sh runs. Do not edit.\n' + fs.readFileSync(path.join(from, 'engine.mjs'), 'utf8')); console.log('site/engine.wasm', (out.length / 1e6).toFixed(2), 'MB,', files.length, 'files');
