// Football movements for the match: reads the hand-made clips of GameplayFootball / Google Research
// Football (public domain, Unlicense), fits them to our skeleton and adds them to site/players.wasm.
//   git clone https://github.com/google-research/football
//   node tools/moves.mjs football/third_party/gfootball_engine/data/media/animations
import fs from 'fs'; import { STEPS } from '../src/steps.js';
const DIR = process.argv[2], PACK = process.argv[3] || 'site/players.wasm', FD = .02; // seconds a stored frame
// our name: [file, options]. Every clip is stored right-footed or diving to the right; the game mirrors it.
export const LIST = {
  g_pass_i: 'pass/idle/000', g_pass_w: 'pass/walk/000', g_pass_s: 'pass/sprint/000', g_pass_q: 'pass/walk/000_short', g_pass_45: 'pass/walk/045', g_pass_90: 'pass/walk/090', g_pass_90i: 'pass/idle/090', g_pass_reach: 'pass/walk/lastditch/040_reach', g_pass_knee: 'pass/walk/nonbase/000_kneeheight',
  g_shot_i: 'shot/idle/020', g_shot_w: 'shot/walk/010_short_bit_longer', g_shot_s: 'shot/sprint/010_short_bit_longer', g_shot_c: 'shot/sprint/010_close', g_shot_30: 'shot/sprint/030', g_shot_90: 'shot/walk/090_2step', g_volley: 'shot/dribble/090_zidane', g_bicycle: 'shot/idle/180_bicycle', g_divehead: 'shot/sprint/000_headerdive',
  g_lob_i: 'highpass/idle/020', g_lob_w: 'highpass/walk/000', g_lob_l: 'highpass/walk/000_long', g_lob_r: 'highpass/dribble/000', g_lob_90: 'highpass/walk/080',
  g_head: 'pass/idle/nonbase/000_header', g_headj: 'interfere/idle/000_header_jump', g_headr: 'interfere/sprint/000_header_jump', g_throw: 'pass/idle/special/000_throw',
  g_k_low: 'deflect/idle/000_ground_holdball', g_k_knee: 'deflect/idle/000_kneeheight_holdball', g_k_body: 'deflect/idle/000_trunk_holdball', g_k_high: 'deflect/idle/000_high_holdball', g_k_tip: 'deflect/idle/000_high_deflect_far',
  g_d_low: 'deflect/idle/090_ground_deflect_far', g_d_lowc: 'deflect/idle/090_ground_holdball_close', g_d_mid: 'deflect/idle/090_midheight_deflect_far', g_d_midc: 'deflect/idle/090_midheight_holdball_close', g_d_body: 'deflect/idle/090_trunk_deflect_far', g_d_high: 'deflect/idle/090_high_deflect_far', g_smother: 'deflect/sprint/000_ground_holdball',
  g_slide: 'sliding/walk/000', g_slides: 'sliding/sprint/000', g_slidev: 'sliding/sprint/000_ballside',
  g_poke: 'interfere/idle/000_front', g_pokew: 'interfere/walk/000_stretch', g_pokes: 'interfere/sprint/000_reach', g_pokeside: 'interfere/idle/000_side',
  g_stum: 'trip/trip_t1/walk/000_protectfront', g_stumb: 'trip/trip_t1/walk/000_protectback', g_stums: 'trip/trip_t1/sprint/000_decel', g_bump: 'trip/trip_t1/sprint/000_sidebump', g_bumpi: 'trip/trip_t1/idle/000_protectside',
  g_fall: 'trip/trip_t3/sprint/000', g_fall45: 'trip/trip_t3/sprint/045', g_fallw: 'trip/trip_t3/walk/000_000', g_falls: 'trip/trip_t2/idle/000_090', g_fallb: 'trip/trip_t2/idle/000_180',
  g_upf: 'movement_special/idle/special/000_stand_up_from_front', g_upb: 'movement_special/idle/special/000_stand_up_from_back',
  g_trap: 'trap/idle/000_IB000', g_trapw: 'trap/walk/000_D000_IB000_short', g_trapside: 'trap/walk/000_D000_IB090', g_chest: 'trap/idle/highballs/000_chest', g_chestr: 'trap/sprint/highballs/000_chest', g_knee: 'trap/walk/highballs/000_knee', g_highfoot: 'trap/walk/highballs/000_control_highball_decel',
  g_happy: 'celebration/happy_normal/000', g_wild: 'celebration/happy_extreme/000_decel_decel', g_sad: 'celebration/sad_normal/000', g_card: 'special/000_showcard', g_brake: 'movement/sprint/000_decel_decel_decel_todo',
};
// which way a clip is stored and which way it should be: these are turned so that they go to his right
const TO_RIGHT = new Set(['g_d_low', 'g_d_lowc', 'g_d_mid', 'g_d_midc', 'g_d_body', 'g_d_high', 'g_pokeside', 'g_falls', 'g_fall45', 'g_bumpi']);
const buf = fs.readFileSync(PACK), hl = buf.readUInt32LE(4), head = JSON.parse(buf.subarray(8, 8 + hl)), B = head.rig.bones, PAR = head.rig.parent, P = head.rig.pos, NB = B.length, ix = Object.fromEntries(B.map((b, i) => [b, i]));
const mul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]], conj = (q) => [-q[0], -q[1], -q[2], q[3]];
const norm = (q) => { const l = Math.hypot(...q) || 1; return q.map(x => x / l); }, rot = (q, v) => { const r = mul(mul(q, [...v, 0]), conj(q)); return r.slice(0, 3); };
const between = (a, b) => { const la = Math.hypot(...a), lb = Math.hypot(...b); a = a.map(x => x / la); b = b.map(x => x / lb); const c = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; return norm([...c, 1 + a[0] * b[0] + a[1] * b[1] + a[2] * b[2]]); };
const slerpI = (q, t) => { if (q[3] < 0) q = q.map(x => -x); const w = Math.min(1, q[3]), a = Math.acos(w), s = Math.sin(a) || 1, k = a < 1e-4 ? t : Math.sin(a * t) / s; return norm([q[0] * k, q[1] * k, q[2] * k, a < 1e-4 ? 1 : Math.cos(a * t)]); };
// their limbs hang straight down at rest, ours stand a little out: the turn from ours to theirs
const DOWN = [0, -1, 0], dir = (a, b) => P[ix[b]].map((v, k) => v - P[ix[a]][k]), AL = B.map(() => [0, 0, 0, 1]);
for (const s of ['L', 'R']) { for (const [a, b] of [['uarm', 'farm'], ['farm', 'hand'], ['thigh', 'shin'], ['shin', 'foot']]) AL[ix[a + s]] = between(dir(a + s, b + s), DOWN); AL[ix['hand' + s]] = AL[ix['farm' + s]]; }
const cv = (q) => [q[0], q[2], -q[1], q[3]]; // their axes (left, back, up) to ours (left, up, forward)
function read(f) {
  const N = {}, O = {}; let touch = null, tag = null, last = 0;
  for (const line of fs.readFileSync(f, 'utf8').split('\n')) {
    const c = line.trim().split(','); if (c[0] === 'extension') { touch = { t: +c[2] / 100, p: [+c[3], +c[5], -c[4]] }; continue; }
    if (c.length > 4 && isNaN(+c[0])) { const w = c[0] === 'player' ? 3 : 4, K = []; for (let i = 1; i + w < c.length + 0; i += w + 1) K.push({ t: +c[i] / 100, v: c.slice(i + 1, i + 1 + w).map(Number) }); N[c[0]] = K; last = Math.max(last, K[K.length - 1].t); continue; }
    const m = line.match(/<(\/?)(\w+)>/); if (m) { tag = m[1] ? null : m[2]; continue; } if (tag && line.trim()) O[tag] = line.trim();
  }
  return { N, touch, O, last };
}
// Smooth curve through the keys. The original eases in straight lines from key to key, which shows as a tick at each one.
function curve(K, quat) {
  const n = K.length, V = K.map(k => k.v.slice()); if (quat) for (let i = 1; i < n; i++) if (V[i].reduce((s, x, j) => s + x * V[i - 1][j], 0) < 0) V[i] = V[i].map(x => -x);
  const W = V[0].length, M = V.map((v, i) => Array.from({ length: W }, (_, j) => { if (n < 2) return 0; const s = (a) => (V[a + 1][j] - V[a][j]) / Math.max(1e-6, K[a + 1].t - K[a].t); if (!i) return s(0) * .6; if (i === n - 1) return s(n - 2) * .6; const a = s(i - 1), b = s(i); if (a * b <= 0) return 0; const h0 = K[i].t - K[i - 1].t, h1 = K[i + 1].t - K[i].t; return (h0 + h1) * 3 / ((2 * h1 + h0) / a + (h1 + 2 * h0) / b); }));
  return (t) => { if (t <= K[0].t || n < 2) return V[0].slice(); if (t >= K[n - 1].t) return V[n - 1].slice(); let i = 0; while (t > K[i + 1].t) i++; const h = K[i + 1].t - K[i].t, u = (t - K[i].t) / h, u2 = u * u, u3 = u2 * u; const o = V[i].map((a, j) => a * (2 * u3 - 3 * u2 + 1) + M[i][j] * h * (u3 - 2 * u2 + u) + V[i + 1][j] * (3 * u2 - 2 * u3) + M[i + 1][j] * h * (u3 - u2)); return quat ? norm(o) : o; };
}
const legL = Math.hypot(...dir('thighL', 'shinL')) + Math.hypot(...dir('shinL', 'footL')), SC = legL / (.42 + Math.hypot(.44, .04)), HIP0 = .96;
// How men run: one long stride (left foot, right foot) at each pace, with the body square to the way they
// go, half turned from it, or turned most of the way round. The engine keeps single footfalls, the second of
// which is the first in a mirror, and builds its running from those; here they are joined into a loop.
export const GAIT = { r_drib: ['dribbleD000', 'dribbleD000'], r_walk: ['walkD000', 'walkD000'], r_sprint: ['sprintD000', 'sprintD000'], r_drib45: ['dribbleD045', 'dribbleD045_left'], r_walk45: ['walkD045', 'walkD045_left'], r_drib135: ['dribbleD135', 'dribbleD135_left'] };
const LAP = .48, swap = (k) => k.replace(/left|right/, m => m === 'left' ? 'right' : 'left');
function gait([a, b]) {
  const A = read(`${DIR}/templates/${a}.anim`), B = read(`${DIR}/templates/${b}.anim`), N = {};
  for (const k in A.N) { const one = A.N[k].filter(q => q.t < .235), two = B.N[swap(k)].filter(q => q.t < .235).map(q => ({ t: q.t + LAP / 2, v: k === 'player' ? [0, 0, q.v[2]] : [q.v[0], -q.v[1], -q.v[2], q.v[3]] })); if (k === 'player') one.forEach(q => { q.v = [0, 0, q.v[2]]; }); N[k] = [0, 1, 2].flatMap(i => [...one, ...two].map(q => ({ t: q.t + i * LAP, v: q.v }))); }
  return { N, touch: null, O: {}, last: LAP - FD, t0: LAP };
}
function bake(name, file, step) {
  const A = Array.isArray(file) ? gait(file) : read(`${DIR}/${file}.anim`), t0 = A.t0 || 0, C = {}; for (const k in A.N) C[k] = curve(A.N[k], k !== 'player'); const n = Math.max(2, Math.round(A.last / FD) + 1), Q = new Float32Array(n * NB * 4), H = new Float32Array(n * 3); let tp = A.touch && A.touch.p, end = C.player(A.last), flip = TO_RIGHT.has(name) && (tp ? tp[0] : end[0]) > 0;
  const p0 = C.player(0); for (let f = 0; f < n; f++) {
    const t = t0 + f * FD, q = (k) => cv(C[k](t)), body = q('body'), W = new Array(NB), I = [0, 0, 0, 1], mid = q('middle');
    W[ix.hips] = body; W[ix.spine] = mul(body, slerpI(mid, .5)); W[ix.chest] = mul(body, mid); const nk = q('neck'); W[ix.neck] = mul(W[ix.chest], slerpI(nk, .5)); W[ix.head] = mul(W[ix.chest], nk);
    for (const [s, l] of [['L', 'left_'], ['R', 'right_']]) { W[ix['clav' + s]] = W[ix.chest]; const u = mul(W[ix.chest], q(l + 'shoulder')), fa = mul(u, q(l + 'elbow')), th = mul(body, q(l + 'thigh')), kn = mul(th, q(l + 'knee')), an = mul(kn, q(l + 'ankle')); W[ix['uarm' + s]] = mul(u, AL[ix['uarm' + s]]); W[ix['farm' + s]] = mul(fa, AL[ix['farm' + s]]); W[ix['hand' + s]] = mul(fa, AL[ix['hand' + s]]); W[ix['thigh' + s]] = mul(th, AL[ix['thigh' + s]]); W[ix['shin' + s]] = mul(kn, AL[ix['shin' + s]]); W[ix['foot' + s]] = an; W[ix['toe' + s]] = an; }
    for (let i = 0; i < NB; i++) { const l = norm(PAR[i] < 0 ? W[i] : mul(conj(W[PAR[i]]), W[i])), o = (f * NB + i) * 4; const s = f && l.reduce((a, x, j) => a + x * Q[o - NB * 4 + j], 0) < 0 ? -1 : 1; for (let j = 0; j < 4; j++) Q[o + j] = l[j] * s; }
    const pl = C.player(t); H[f * 3] = (pl[0] - p0[0]) * SC; H[f * 3 + 1] = (HIP0 + pl[2]) * SC; H[f * 3 + 2] = -(pl[1] - p0[1]) * SC;
  }
  // stand it on the grass: the lowest boot over the clip touches down
  const off = P.map((p, i) => PAR[i] < 0 ? [0, 0, 0] : p.map((v, k) => v - P[PAR[i]][k])), low = []; let lefty = false; for (let f = 0; f < n; f++) { const W = [], X = []; let lo = 9; for (let i = 0; i < NB; i++) { const q = [...Q.subarray((f * NB + i) * 4, (f * NB + i) * 4 + 4)], p = PAR[i]; W[i] = p < 0 ? q : mul(W[p], q); X[i] = p < 0 ? [H[f * 3], H[f * 3 + 1], H[f * 3 + 2]] : rot(W[p], off[i]).map((v, k) => v + X[p][k]); if (/toe|foot/.test(B[i])) lo = Math.min(lo, X[i][1] - (B[i].startsWith('foot') ? .075 : .008)); } low.push(lo); if (tp && /pass|shot|lob|volley|bicycle|trap|highfoot|knee|poke/.test(name) && !flip && f === Math.round(A.touch.t / FD)) { const b = [(tp[0] - p0[0]) * SC, tp[1] * SC, (tp[2] + p0[1]) * SC], D = (n) => Math.hypot(...X[ix[n]].map((v, k) => v - b[k])); lefty = D('footL') < D('footR'); } }
  if (step || t0) { for (let f = 0; f < n; f++) H[f * 3] = H[f * 3 + 2] = 0; lefty = flip = false; }
  const g = low.slice().sort((a, b) => a - b)[Math.floor(n * .15)]; for (let f = 0; f < n; f++) H[f * 3 + 1] -= g;
  flip = flip || lefty; if (flip) mirror(Q, H, n); if (tp) tp = [(flip ? -1 : 1) * (tp[0] - p0[0]) * SC, tp[1] * SC, (tp[2] + p0[1]) * SC];
  return { n, dur: +((n - 1) * FD).toFixed(3), loop: !!t0, speed: 0, fd: FD, touch: A.touch ? A.touch.t : 0, ball: tp ? tp.map(v => +v.toFixed(3)) : 0, Q, H, info: `${(H[(n - 1) * 3 + 2]).toFixed(2)} fwd ${(H[(n - 1) * 3]).toFixed(2)} side, out ${A.O.outgoingballdirection || '-'}` };
}
const SW = B.map(b => /[LR]$/.test(b) && b.length > 1 ? ix[b.slice(0, -1) + (b.endsWith('L') ? 'R' : 'L')] : ix[b]);
function mirror(Q, H, n) { const o = Q.slice(); for (let f = 0; f < n; f++) { H[f * 3] *= -1; for (let i = 0; i < NB; i++) { const a = (f * NB + i) * 4, b = (f * NB + SW[i]) * 4; Q[a] = o[b]; Q[a + 1] = -o[b + 1]; Q[a + 2] = -o[b + 2]; Q[a + 3] = o[b + 3]; } } }
// write the pack back with the new clips on the end; running it twice replaces them
const base = 8 + hl, C = head.anim.clips; let end = 0; for (const k in C) if (/^[grs]_/.test(k)) delete C[k]; else end = Math.max(end, C[k].h + C[k].n * 12); const keep = buf.subarray(base, base + head.animBin[0] + end), add = []; let at = end;
// and every step the running and dribbling are planned from, so that what you see is the step being taken
const JOBS = [...Object.entries(LIST), ...Object.entries(GAIT), ...STEPS.map(s => ['s_' + s.id, s.id, 1])];
for (const [k, f, st] of JOBS) { const c = bake(k, f, st), q = new Int16Array(c.Q.length); for (let i = 0; i < q.length; i++) q[i] = Math.round(c.Q[i] * 32767); const a = Buffer.from(q.buffer), h = Buffer.from(c.H.buffer), pad = Buffer.alloc((4 - (a.length % 4)) % 4); C[k] = { n: c.n, dur: c.dur, loop: c.loop, speed: 0, fd: FD, touch: c.touch, ball: c.ball, q: at, h: at + a.length + pad.length }; add.push(a, pad, h); at += a.length + pad.length + h.length; console.log(k.padEnd(14), `${c.dur.toFixed(2)} s, touch ${c.touch}`, c.ball || '', c.info); }
head.animBin[1] = at; const j = Buffer.from(JSON.stringify(head)), hp = Buffer.alloc((4 - (j.length + 8) % 4) % 4, 32), h8 = Buffer.alloc(8); h8.write('TLPK'); h8.writeUInt32LE(j.length + hp.length, 4); fs.writeFileSync(PACK, Buffer.concat([h8, j, hp, keep, ...add])); console.log((fs.statSync(PACK).size / 1e6).toFixed(2), 'MB');
