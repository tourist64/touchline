// What the body does to a kick. The shot model of Google Research Football / GameplayFootball
// (humanoid_utils.cpp GetShotVector, humanoid.cpp GetBestPossibleTouch) in JavaScript: Copyright 2019 Google
// LLC & Bastiaan Konings, Apache License 2.0, with the changes zocram4cc's GameplayFootball made to it (how far
// skill narrows a mishit, pressure and blind side on the first touch, worn and wet grass, how bad a foul is),
// same licence. See NOTICE. Changed here: scaled to this game's aiming, and heads and chips are gentler.
import { ENV } from './ball.js'; import { clamp, wrap } from './util.js'; import { nc, curve } from './body.js';
const at = (v) => v / 100, PI = Math.PI;
export const Strike = {
  // How well placed he is to hit a ball towards a: the ideal is about 36 degrees open, at a jog, with the ball
  // beside the standing foot. Gives how much of his power gets into it and how easy it is to hit true.
  swing(p, a) {
    const b = this.b, dead = this.state === 'set', sp = dead ? 3.5 : Math.hypot(p.vx, p.vz), h = dead ? a + .2 * PI : sp > 1.8 ? Math.atan2(p.vx, p.vz) : p.face;
    const open = Math.min(Math.abs(wrap(h - a - .2 * PI)), Math.abs(wrap(h - a + .2 * PI))), dir = Math.pow(curve(clamp(1 - open / PI, 0, 1), .8), .8), off = dead ? 0 : nc(Math.hypot(b.x - p.x - Math.sin(p.face) * .45, b.z - p.z - Math.cos(p.face) * .45), .2, .9), rel = dead ? 0 : nc(Math.hypot(b.vx - p.vx, b.vz - p.vz), 1, 11);
    const power = Math.min(1.04, (.7 + .3 * dir) * (.86 + .14 * Math.pow(nc(sp, 0, 8), .3)) * (.4 + .6 * (1 - off)) / .93) * (1 + rel * .12);
    return { h, power, ease: (.4 + .6 * dir) * (.7 + .3 * (1 - nc(Math.abs(sp - 3.5), 0, 4))) * (.3 + .7 * (1 - off)) * (.6 + .4 * (1 - rel * (.5 - at(p.d.vol ?? p.d.sho) * .3))) };
  },
  // Between the shot he meant and the worst one this position could give him. Good finishers rarely come near
  // the worst. A bad one drags towards the way he was running, climbs, and loses its pace.
  mishit(p, V, S, skill, k = 1, lift = 1) {
    const v = Math.hypot(V.vx, V.vy, V.vz), e = S.ease * (.6 + .4 * curve(1 - nc(v, 30, 100), 1)), hard = clamp((1 - e) * k, 0, 1), w = Math.pow(this.r(), 1 / Math.max(.06, 1 - clamp(skill, 0, 1) * .95)), g = Math.hypot(V.vx, V.vz) || 1, lag = hard * .8;
    let x = V.vx / g * (1 - lag) + Math.sin(S.h) * lag, z = V.vz / g * (1 - lag) + Math.cos(S.h) * lag; let l = Math.hypot(x, z) || 1; x = x / l + (this.r() * 2 - 1) * .5 * hard; z = z / l + (this.r() * 2 - 1) * .5 * hard; l = Math.hypot(x, z) || 1; x /= l; z /= l;
    const y = curve(Math.pow(hard, .7), .7) * .7 * lift, u = v * (1 - Math.pow(hard, .7) * .5) / Math.hypot(1, y); V.vx += (x * u - V.vx) * w; V.vz += (z * u - V.vz) * w; V.vy += (Math.max(y * u, V.vy * .5) - V.vy) * w; V.bad = w * hard; return V;
  },
  // A pass hit from an awkward body or off a moving ball loses pace and hops off the grass.
  scuff(p, a, skill) { const S = this.swing(p, a), hard = clamp(1 - S.ease, 0, 1) * (1 - .8 * skill); return { pace: 1 - hard * .3 * this.r(), hop: hard * 1.6 * (.2 + .8 * this.r()) }; },
  // Being closed down, and a ball he has to take without facing it.
  crowd(p) {
    const b = this.b, o = this.nearOpp(p, 1.6), v = Math.hypot(b.vx, b.vz), calm = at(p.d.com ?? p.d.dri) * .65 + at(p.d.bal_ ?? p.d.dri) * .35, near = o ? clamp((1.6 - Math.hypot(o.x - p.x, o.z - p.z)) / 1.2, 0, 1) : 0, facing = v > .1 ? -(Math.sin(p.face) * b.vx + Math.cos(p.face) * b.vz) / v : 1;
    return Math.min(.14, near * (1 - calm * .8) * .08 + clamp((v - 4) / 10, 0, 1) * clamp((.25 - facing) / 1.25, 0, 1) * (1 - calm * .6) * .08);
  },
  // The grass cuts up as the match goes on: it slows the ball, and with rain on it a sharp turn can go from under him.
  footing(p, turn, v) { if (p.gk || p.act || v < 3.5 || !(ENV.wet || ENV.wear)) return; const c = Math.min(.2, (.14 * ENV.wet + .05 * ENV.wear) * (1 - Math.cos(turn)) * .5 * (1 - .7 * at(p.d.bal_ ?? p.d.dri))); if (this.r() < c) { this.setAct(p, { type: 'stumble', dur: .8, lock: .3, slow: .5, sgn: Math.sign(turn) || 1 }); this.emit('slip', { p }); } },
  // How bad was it? Over 1.3 is a booking, 2 is off: from behind, late, and nowhere near the ball all add up.
  severity(p, o, slide) {
    const b = this.b, far = clamp(Math.hypot(b.x - o.x, b.z - o.z) / 2, 0, 1), d = Math.hypot(o.x - p.x, o.z - p.z) || 1, beh = clamp(((o.x - p.x) * Math.sin(o.face) + (o.z - p.z) * Math.cos(o.face)) / d * .5 + .5, 0, 1); if (!slide) return 1.05 + beh * .5 * far + far * .25;
    const late = clamp(Math.hypot(b.x - p.x - Math.sin(p.face) * .85, b.z - p.z - Math.cos(p.face) * .85), 0, 1); return Math.pow(late, .7) * .5 + far * .5 + beh;
  },
  // Is the man in the way of the leg? 0 with a clear sight of the ball, 1 when it has to go through him.
  through(p, o) { const b = this.b, dx = b.x - p.x, dz = b.z - p.z, l = dx * dx + dz * dz || 1, t = clamp(((o.x - p.x) * dx + (o.z - p.z) * dz) / l, 0, 1); return t > .97 ? 0 : 1 - nc(Math.hypot(p.x + dx * t - o.x, p.z + dz * t - o.z), .12, .42); },
};
