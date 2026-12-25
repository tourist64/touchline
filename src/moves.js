// Which football movement goes with which moment, and how it is laid over the running underneath.
// Every clip knows the instant its foot, head or glove meets the ball. That instant is lined up with
// the instant the match says contact happens, and the limb is then led the last few centimetres.
import { clamp, sst } from './util.js';
const at = (A) => A.contact ?? .1;
// Returns { c: clip, m: mirrored, k: seconds from the start of the action to contact, up: how he gets up }
export function choose(A, s, C, seed) {
  const sp = Math.hypot(s.vx, s.vz), L = A.side < 0, g = Math.abs(A.ang || 0), k = at(A), hb = A.hb || 0; let c = null, m = L, up = null, kk = k, lift = 0, drop = 0;
  switch (A.type) {
    case 'pass': c = hb > .3 ? 'pass_knee' : g > 1.15 ? (sp > 1.5 ? 'pass_90' : 'pass_90i') : g > .5 ? 'pass_45' : sp > 5.2 ? 'pass_s' : k < .1 && sp > 1 ? 'pass_q' : sp > 1.4 ? 'pass_w' : 'pass_i'; break;
    case 'shot': c = A.clip || (hb > .5 ? 'volley' : g > 1 ? 'shot_90' : k < .12 ? 'shot_c' : g > .45 ? 'shot_30' : sp > 5 ? 'shot_s' : sp > 1.3 ? 'shot_w' : 'shot_i'); if (c === 'bicycle') up = 'upb'; if (c === 'divehead') up = 'upf'; break;
    case 'lob': c = g > .9 ? 'lob_90' : k > .36 ? 'lob_l' : sp > 4.5 ? 'lob_r' : sp > 1.2 ? 'lob_w' : 'lob_i'; break;
    case 'head': c = A.clip || ((A.jump?.v || 0) < .9 ? 'head' : sp > 2.6 ? 'headr' : 'headj'); if (c === 'divehead') up = 'upf'; else drop = 1; break;
    case 'catch': c = A.h < .45 ? 'k_low' : A.h < 1 ? 'k_knee' : A.h < 1.75 ? 'k_body' : 'k_high'; m = 0; kk = A.contact ?? .16; drop = c === 'k_high' ? 1 : 0; break;
    case 'tip': c = 'k_tip'; break;
    case 'dive': kk = A.reach; c = A.smother ? (sp > 2.5 ? 'smother' : 'd_lowc') : A.h < .5 ? (A.far > 1.7 ? 'd_low' : 'd_lowc') : A.h < 1.2 ? (A.far > 1.5 ? 'd_mid' : 'd_midc') : A.h < 1.75 ? 'd_body' : 'd_high'; up = 'upf'; lift = 1; break;
    case 'slide': c = A.stay ? 'slidev' : sp > 6 ? 'slides' : 'slide'; kk = .24; if (c !== 'slidev') up = 'upf'; break;
    case 'poke': c = Math.abs(A.ang || 0) > .9 ? 'pokeside' : sp > 4.5 ? 'pokes' : sp > 1.6 ? 'pokew' : 'poke'; if (c === 'pokeside') m = A.ang > 0; break;
    case 'touch': c = hb > 1.05 ? (sp > 4 ? 'chestr' : 'chest') : hb > .62 ? 'knee' : hb > .3 ? 'highfoot' : sp > 1.6 ? (Math.abs(A.ia || 0) > .8 ? 'trapside' : 'trapw') : 'trap'; break;
    case 'stumble': c = A.push ? (sp > 2 ? 'bump' : 'bumpi') : sp > 5 ? 'stums' : seed > .5 ? 'stum' : 'stumb'; if (sp > 5 || A.push) m = A.sgn < 0; break;
    case 'fall': c = A.back ? 'fallb' : sp > 5 ? (seed > .55 ? 'fall' : 'fall45') : sp > 2 ? 'fallw' : 'falls'; up = c === 'fallb' || c === 'falls' ? 'upb' : 'upf'; m = A.sgn < 0; break;
    case 'throwin': c = 'throw'; m = 0; break;
    case 'cheer': c = 'wild'; break;
    case 'fist': c = seed > .5 ? 'happy' : null; break;
    case 'card': c = 'card'; m = 0; break;
  }
  c = c && C['g_' + c]; return c ? { c, m: !!m, k: kk, up: up && C['g_' + up], lift, drop } : null;
}
// Clip time for action time t: the wind-up is hurried or cut to fit, the follow-through runs free.
export function clipTime(l, t, A) {
  const c = l.c, T = c.touch; if (!T) return A.type === 'stumble' ? t / Math.max(A.dur, c.dur * .7) * c.dur : t;
  const pre = clamp(T / Math.max(l.k, .04), .8, A.type === 'dive' ? 2.2 : 1.35); return t < l.k ? Math.max(0, T - (l.k - t) * pre) : T + (t - l.k) * (A.type === 'slide' ? .75 : .95);
}
// The straight-line part of the travel belongs to the match, so it is taken out; what stays is the sway.
export function prepare(C, low) {
  for (const k in C) { if (!k.startsWith('g_')) continue; const c = C[k], n = c.n, h = c.h, a = [h[0], h[2]], e = [h[(n - 1) * 3], h[(n - 1) * 3 + 2]]; c.low = low(c); for (let f = 0; f < n; f++) { const u = f / (n - 1); h[f * 3] = clamp(h[f * 3] - a[0] - (e[0] - a[0]) * u, -.16, .16); h[f * 3 + 2] = clamp(h[f * 3 + 2] - a[1] - (e[1] - a[1]) * u, -.16, .16); } }
}
export const lowAt = (c, t) => { const f = clamp(t / c.fd, 0, c.n - 1), a = Math.floor(f), b = Math.min(a + 1, c.n - 1); return c.low[a] + (c.low[b] - c.low[a]) * (f - a); };
export const bump = (t, k, b, a) => t < k ? sst(k - b, k, t) : 1 - sst(k, k + a, t);
