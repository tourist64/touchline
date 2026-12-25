// How a man runs. He is a mass that can only be moved by what his boots can push against the ground: so much
// forwards, less the faster he already goes; so much to stop; so much sideways. A gentle bend at pace is a
// wide arc. A sharp one is a planted foot, a drop of speed, then a drive out the other way.
import { clamp, wrap, sst } from './util.js';
const at = (v) => v / 100;
// Two ways to play. Authentic: weight, wear, bounces that fall where they fall. Competitive: quicker feet and
// touches, less left to luck, and whoever you control never tires.
export const FEEL = {
  authentic: { acc: 1, brake: 1, lat: 1, lag: .075, touch: 1, jog: 0, pass: 1, first: 1, tidy: .55, skill: .94, fresh: 0, head: 1, cross: 1, auto: 1, up: 1 },
  competitive: { acc: 1.1, brake: 1.24, lat: 1.2, lag: .045, touch: .84, jog: .35, pass: 1.08, first: 1.35, tidy: .95, skill: 1.08, fresh: 1, head: 1.25, cross: 1.2, auto: .78, up: .62 },
};
// Explosive: small, agile, off the mark at once. Lengthy: tall and strong, still gaining when others are done.
export function accelType(d) {
  const agi = d.agi ?? d.dri, str = d.str ?? d.phy, h = Math.round((d.h || 1.8) * 100);
  if (agi >= 65 && agi - str >= 10 && d.acc >= 80 && h <= 182) return 'explosive'; if (str >= 65 && str - agi >= 4 && d.acc >= 40 && h >= 183) return 'lengthy'; return 'controlled';
}
const TYPE = { explosive: [1.18, 1.24], controlled: [1.02, 1], lengthy: [.91, .74] }; // first push, how fast it fades
// What a few men are known for. Read off their numbers, so every squad has its own.
export function playStyles(d) {
  const g = (k, f) => d[k] ?? d[f] ?? 50, S = []; if (g('hea', 'phy') >= 80 && (d.h || 1.8) >= 1.85) S.push('fortress'); if (g('hea', 'phy') >= 78 && d.sho >= 74) S.push('header'); if ((d.skill || 2) >= 4 && d.pas >= 78) S.push('inventive');
  if (g('cur', 'sho') >= 82 && d.sho >= 78) S.push('gamechanger'); if (g('str', 'phy') >= 83) S.push('enforcer'); if (g('sta', 'phy') >= 85) S.push('relentless'); return S;
}
export const STYLE_NAMES = { fortress: 'Aerial Fortress', header: 'Precision Header', inventive: 'Inventive', gamechanger: 'Gamechanger', enforcer: 'Enforcer', relentless: 'Relentless' };
// Sliders run 0 to 100 with 50 as the normal game.
export const SLIDERS = { headShot: 'Header shot error', headPass: 'Header pass error', intercept: 'Interception error', deflect: 'Ball deflection error', tackle: 'Tackle assistance' };
export const Body = {
  slider(k) { return .4 + (this.o.sliders?.[k] ?? 50) / 50 * .6; },
  power(p) { const g = TYPE[p.kind]; return (6.3 + 2.5 * at(p.d.acc)) * g[0] * this.F.acc * (p.gk ? 1.25 : 1); },
  stride(p, ws, wa, has, dt) {
    const F = this.F, g = TYPE[p.kind], agi = at(p.d.agi ?? p.d.dri) * p.q, st = (.86 + .14 * this.legs(p)) * (.93 + .07 * (p.wind ?? 1)), low = p.jockey ? 1.25 : 1;
    let v = Math.hypot(p.vx, p.vz); const push = this.power(p) * st * Math.max(.05, Math.pow(Math.max(0, 1 - v / (p.top * 1.03)), g[1])), stop = (8.3 + 3.8 * agi) * F.brake * (p.gk ? 1.4 : v < 2.5 ? 1.3 : 1) * low, side = (7.4 + 3.8 * agi) * F.lat * (p.gk ? 1.3 : has ? p.close ? 1.18 : .94 : 1) * low;
    if (p.ax === undefined) p.ax = p.az = 0; const go = wa !== null && ws > .06, a = v > .35 ? Math.atan2(p.vx, p.vz) : go ? wa : p.face, s = Math.sin(a), c = Math.cos(a); let al, an = 0, cut = 0;
    if (!go) al = -Math.min(stop, v * 14);
    else {
      const da = wrap(wa - a), off = Math.abs(da);
      if (off < 1.1 || v < 1.2) { al = clamp((ws * (1 - .3 * sst(.3, 1.1, off)) - v) * 11, -stop, push); an = clamp(v * da * 10, -side, side); }
      else { cut = v > 2.2 ? 1 : 0; al = clamp((ws * Math.cos(off) - v) * 9, -stop * 1.22, push); an = clamp(ws * Math.sin(da) * 7, -side, side); }
      const q = Math.hypot(al / (al < 0 ? stop * 1.25 : 12), an / (side * 1.04)); if (q > 1) { al /= q; an /= q; } // only so much grip to share out
    }
    p.plant = cut; const tx = s * al + c * an, tz = c * al - s * an, k = 1 - Math.exp(-dt / (F.lag * (p.gk ? .6 : 1) * (v < 1.5 ? .6 : 1))); p.ax += (tx - p.ax) * k; p.az += (tz - p.az) * k;
    const nx = p.vx + p.ax * dt, nz = p.vz + p.az * dt; if (!go && (nx * p.vx + nz * p.vz <= 0 || v < .12)) { p.vx = p.vz = p.ax = p.az = 0; return; } p.vx = nx; p.vz = nz; v = Math.hypot(nx, nz); const m = p.top * 1.02; if (v > m) { p.vx *= m / v; p.vz *= m / v; }
  },
  // Short of breath: sprinting, shielding and barging all draw on it, and it comes back in seconds.
  breathe(p, run, dt) { const k = this.F.fresh && this.humanOf(p) ? .5 : 1; p.wind = clamp((p.wind ?? 1) + (p.shield ? -.24 : run > .85 ? -.055 : run < .5 ? .15 : .05) * dt * (p.ps.includes('relentless') && !p.shield && run < .85 ? 1.6 : 1) * (run > .85 || p.shield ? k : 1), 0, 1); },
  // What is left in his legs. In the competitive game the one you control always has all of it.
  legs(p) { return this.F.fresh && this.humanOf(p) ? 1 : p.stam; },
  // Where he will be, and how fast, if he goes on asking for the same thing.
  ahead(p, ws, wa, T) { const g = Object.create(p); g.vx = p.vx; g.vz = p.vz; g.ax = p.ax; g.az = p.az; const n = Math.max(2, Math.round(T * 30)), h = T / n; let x = p.x, z = p.z; for (let i = 0; i < n; i++) { this.stride(g, ws, wa, 1, h); x += g.vx * h; z += g.vz * h; } return [x, z, g.vx, g.vz]; },
  // Seconds until he can be there: speed closes in on his best along a curve, from whatever he has now.
  eta(p, x, z) { const dx = x - p.x, dz = z - p.z, d = Math.hypot(dx, dz); if (d < .05) return 0; const v = (p.vx * dx + p.vz * dz) / d, V = p.top * .96, tau = V / (this.power(p) * .92), A = (V - v) * tau; let t = d / V + .4 * tau; for (let i = 0; i < 4; i++) { const e = Math.exp(-t / tau), f = V * t - A * (1 - e) - d, q = V - (V - v) * e; t = Math.max(.01, t - f / Math.max(q, .8)); } return t; },
  // Shoulder to shoulder on purpose: weight and strength decide who gives way, and by how much.
  shove(p, o, k = 1) { const d = Math.hypot(o.x - p.x, o.z - p.z) || 1, nx = (o.x - p.x) / d, nz = (o.z - p.z) / d, e = at(p.d.str ?? p.d.phy) - at(o.d.str ?? o.d.phy) + (p.ps.includes('enforcer') ? .09 : 0) + (p.wind - o.wind) * .1, f = clamp(1.5 + e * 5, .5, 3.4) * k; o.vx += nx * f; o.vz += nz * f; p.vx -= nx * f * .25; p.vz -= nz * f * .25; if (e > -.12 && !(o.act && o.act.t < o.act.lock)) { o.cool = Math.max(o.cool, .22 + Math.max(0, e) * .5); this.setAct(o, { type: 'stumble', push: 1, dur: .5, lock: .12 + Math.max(0, e) * .3, slow: .7, sgn: Math.sign(wrap(Math.atan2(-nx, -nz) - o.face)) || 1 }); } p.shoved = this.t; p.wind = Math.max(0, p.wind - .22); this.emit('jostle', { p, o }); },
};
