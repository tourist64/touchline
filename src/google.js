// Loads Google's football engine (engine/, C++ compiled to WebAssembly) and passes numbers in and out of it.
// Nothing about football is decided here.
import make from './engine.glue.js';
export const HEAD = 48, BODY = 72, MEN = 25, SIZE = HEAD + BODY * MEN;
let M = null, at = 0;
const unzip = async (u) => { if (u[0] !== 0x1f) return u; const s = new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip')); return new Uint8Array(await new Response(s).arrayBuffer()); };
// The file is the engine and its data (Google's animations and models), one after the other.
export async function boot(bytes) {
  if (M) return; const u = await unzip(bytes), n = new DataView(u.buffer, u.byteOffset).getUint32(0, true), list = JSON.parse(new TextDecoder().decode(u.subarray(4, 4 + n))); let o = 4 + n; const file = {}; for (const [name, len] of list) { file[name] = u.subarray(o, o + len); o += len; }
  const m = await make({ instantiateWasm: (imports, done) => { WebAssembly.instantiate(file['engine.wasm'], imports).then(r => done(r.instance, r.module)); return {}; }, print: () => { }, printErr: () => { }, locateFile: (f) => f }); delete file['engine.wasm'];
  for (const f in file) { const d = '/' + f.slice(0, f.lastIndexOf('/')); m.FS.mkdirTree(d); m.FS.writeFile('/' + f, file[f]); } m._tl_boot(); M = m; at = m._tl_out() >> 2;
}
export async function loadEngine(url, onProgress) {
  const res = await fetch(url); if (!res.ok) throw new Error('engine ' + res.status); const total = +res.headers.get('content-length') || 1.8e6, rd = res.body.getReader(), parts = []; let n = 0;
  for (; ;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onProgress?.(Math.min(1, n / total)); } const u = new Uint8Array(n); let o = 0; for (const p of parts) { u.set(p, o); o += p.length; } await boot(u);
}
const put = (ptr, v) => M.HEAPF32.set(v, ptr >> 2);
export const G = {
  ready: () => !!M,
  spot: (t, i, v) => put(M._tl_spot(t, i), v), stats: (t, i, v, h) => { put(M._tl_stats(t, i), v); put(M._tl_height(t) + i * 4, [h]); },
  start: (o) => M._tl_start(o.people[0], o.people[1], o.men[0], o.men[1], o.level[0], o.level[1], o.minutes, o.seed, o.offsides ? 1 : 0, o.x || 0, o.y || 0),
  player: (t, i) => M._tl_player(t, i), keys: (...a) => M._tl_keys(...a), step: () => M._tl_step(1), order: (mode, team, x, y, wait) => M._tl_order(mode, team, x, y, wait), hurry: () => M._tl_hurry(),
  flight: (...a) => { const at = M._tl_flight(...a) >> 2; return M.HEAPF32.subarray(at, at + 450); }, strike: (...a) => M._tl_strike(...a), run: (...a) => M._tl_run(...a), taker: (t, i) => M._tl_taker(t, i), guess: (...a) => M._tl_guess(...a),
  shape: (t) => M._tl_shape(t), lean: (...a) => M._tl_lean(...a), level: (t, v) => M._tl_level(t, v), rest: (t, i, v) => M._tl_rest(t, i, v),
  read: (into) => { M._tl_read(); into.set(M.HEAPF32.subarray(at, at + SIZE)); },
};
