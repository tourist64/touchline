// Marks drawn on the grass for the person playing: who you control and where the stick points, who a
// pass would reach, where a high ball will land, runs you have called, and a trail behind a struck ball.
import * as THREE from 'three';
const MAX = 6000, clamp = (x, a, b) => x < a ? a : x > b ? b : x, Y = .035;
export const GUIDES = ['Off', 'Simple', 'Full'];
export class Guides {
  constructor(scene) {
    this.p = new Float32Array(MAX * 3); this.c = new Float32Array(MAX * 4); const g = this.geo = new THREE.BufferGeometry();
    this.pa = new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage); this.ca = new THREE.BufferAttribute(this.c, 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', this.pa); g.setAttribute('col', this.ca);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, vertexShader: 'attribute vec4 col; varying vec4 k; void main(){ k=col; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec4 k; void main(){ gl_FragColor=k; }' }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; scene.add(this.mesh); this.tr = []; this.calls = []; this.at = 0; this.t = 0; this.to = null; this.fade = 0;
  }
  clear() { this.tr.length = this.calls.length = 0; this.to = null; this.fade = 0; this.geo.setDrawRange(0, 0); }
  v(x, y, z, c, a) { const n = this.n; if (n >= MAX) return; this.p[n * 3] = x; this.p[n * 3 + 1] = y; this.p[n * 3 + 2] = z; this.c[n * 4] = c[0]; this.c[n * 4 + 1] = c[1]; this.c[n * 4 + 2] = c[2]; this.c[n * 4 + 3] = a; this.n++; }
  quad(a, b, c, d, k, A, B = A) { this.v(...a, k, A); this.v(...b, k, A); this.v(...c, k, B); this.v(...b, k, A); this.v(...d, k, B); this.v(...c, k, B); }
  ring(x, z, r, w, k, a, seg = 36, dash = 0, rot = 0) { for (let i = 0; i < seg; i++) { if (dash && i % dash === dash - 1) continue; const p = i / seg * 6.28319 + rot, q = (i + 1) / seg * 6.28319 + rot, R = r + w; this.quad([x + Math.sin(p) * r, Y, z + Math.cos(p) * r], [x + Math.sin(p) * R, Y, z + Math.cos(p) * R], [x + Math.sin(q) * r, Y, z + Math.cos(q) * r], [x + Math.sin(q) * R, Y, z + Math.cos(q) * R], k, a); } }
  head(x, z, ux, uz, s, k, a) { this.v(x + ux * s, Y, z + uz * s, k, a); this.v(x - uz * s * .62, Y, z + ux * s * .62, k, a); this.v(x + uz * s * .62, Y, z - ux * s * .62, k, a); }
  chev(x, z, ux, uz, s, k, a) { const w = s * .6; this.v(x + ux * s, Y, z + uz * s, k, a); this.v(x - ux * s - uz * w, Y, z - uz * s + ux * w, k, a * .55); this.v(x - ux * s * .45, Y, z - uz * s * .45, k, a); this.v(x + ux * s, Y, z + uz * s, k, a); this.v(x - ux * s * .45, Y, z - uz * s * .45, k, a); this.v(x - ux * s + uz * w, Y, z - uz * s - ux * w, k, a * .55); }
  // darts flowing from one spot to another
  flow(x0, z0, x1, z1, k, a, gap = 1.8, s = .36) { const dx = x1 - x0, dz = z1 - z0, D = Math.hypot(dx, dz); if (D < 2.4) return; const ux = dx / D, uz = dz / D; for (let d = 1.1 + (this.t * 3.4) % gap; d < D - 1.1; d += gap) { const e = Math.min(1, (d - .9) / 1.5, (D - .9 - d) / 1.5); this.chev(x0 + ux * d, z0 + uz * d, ux, uz, s, k, a * e); } }
  call(p, m) { this.calls.push({ p, t: 0 }); }
  update(V, m, level, dt) {
    this.n = 0; this.t += dt; const on = level > 0 && V.mode === 'broadcast' && (m.state === 'play' || m.state === 'set'), b = V.bp;
    if (V.mode === 'broadcast' && level > 0) this.trail(V, m, dt); else this.tr.length = 0;
    if (on) m.humans.forEach((h, i) => this.person(V, m, h, i, level, dt));
    if (on && m.humans.length) this.flightMark(V, m, b); if (V.mode === 'broadcast' && m.state === 'set' && m.humans.length) this.setMarks(V, m, dt); else this.sv = null;
    if (on) { this.calls = this.calls.filter(c => (c.t += dt) < 1.3 && !c.p.off); for (const c of this.calls) { const r = c.p.run, s = V.s[c.p.vi]; if (!r) continue; const a = .8 * Math.min(1, (1.3 - c.t) * 2.5); this.flow(s.x, s.z, s.x + r.x * 9, s.z + r.z * 9, WHITE, a, 1.5, .34); this.ring(s.x, s.z, .5, .08, WHITE, a); } }
    this.pa.needsUpdate = this.ca.needsUpdate = true; this.geo.setDrawRange(0, this.n);
  }
  person(V, m, h, i, level, dt) {
    const p = h.ctrl; if (!p || p.off) return; const s = V.s[p.vi], k = TINT[i], l = p.dirx !== undefined ? Math.hypot(p.dirx, p.dirz) : 0, tired = .55 + .45 * p.stam;
    this.ring(s.x, s.z, .46, .06, k, .85 * tired); this.ring(s.x, s.z, .54, .12, k, .12);
    if (l > .1) { const ux = p.dirx / l, uz = p.dirz / l; this.head(s.x + ux * .78, s.z + uz * .78, ux, uz, .3, k, .95); }
    if (h.second && m.owner && m.owner.team !== h.team) { const q = m.sides[h.team].pl.filter(q => q !== p && !q.off && !q.gk).sort((a, c) => Math.hypot(a.x - m.b.x, a.z - m.b.z) - Math.hypot(c.x - m.b.x, c.z - m.b.z))[0]; if (q) { const u = V.s[q.vi]; this.ring(u.x, u.z, .46, .07, k, .7, 32, 4, this.t * 2); } }
    // Who gets it if you pass now: looked up a few times a second so it does not flicker between two men.
    const has = m.owner === p && m.state === 'play' && !p.hold; if (has && level > 1) {
      if ((this.at -= dt) <= 0) { this.at = .1; const d = l > .1 ? [p.dirx / l, p.dirz / l] : [Math.sin(p.face), Math.cos(p.face)], c = h.charge, q = c && c.b === 'shoot' ? null : m.pickMate(p, d, c?.b === 'through' ? 4 : 2, c ? 52 : 34, c?.b === 'through' ? { through: 1 } : c && c.t > .14 ? { pow: h.pow * .85 } : {}); if (q !== this.to) { this.to = q; this.fade = 0; } }
      this.fade = Math.min(1, this.fade + dt * 7); const q = this.to; if (q && !q.off) { const u = V.s[q.vi], c = h.charge ? 1 : .7, lead = h.charge?.b === 'through' ? .9 : .15, tx = u.x + u.vx * lead, tz = u.z + u.vz * lead; this.flow(V.bp.x, V.bp.z, tx, tz, WHITE, .75 * c * this.fade); this.ring(tx, tz, .52, .13, WHITE, c * this.fade, 32, 4, this.t); }
    } else if (!has) this.to = null;
    if (has && h.charge?.b === 'shoot') { const d = m.dir[p.team], a = clamp((p.dirz || 0) * 1.25, -1, 1) * 3.24, D = Math.hypot(52.5 * d - V.bp.x, a - V.bp.z); if (D < 45) { const w = .1 + h.pow * .12; this.flow(V.bp.x, V.bp.z, 52.5 * d, a, h.pow > .85 ? HOT : k, .8, 1.5, .24 + w); } }
  }
  // Lining up a dead ball: the arc it will fly on, where it comes down, and which way it will be hit.
  setMarks(V, m, dt) {
    const s = m.sp, h = m.humans.find(h => h.team === s.team && h.ctrl === s.p); if (!h || !s.ready) { this.sv = null; return; } if ((this.st = (this.st || 0) - dt) <= 0) { this.st = .05; this.sv = m.setPreview(h); }
    const q = this.sv, k = TINT[m.humans.indexOf(h)] || WHITE, hot = q?.shut ? FOE : h.pow > .86 ? HOT : WHITE, cp = V.cam.position; if (s.kind === 'throw' || s.kind === 'goalkick' || !q && s.kind === 'free') { const a = s.aimA ?? s.ang; this.flow(m.b.x, m.b.z, m.b.x + Math.sin(a) * 9, m.b.z + Math.cos(a) * 9, k, .7, 1.5, .3); } if (!q) return;
    for (let i = 1; i < q.pts.length; i++) { const A = q.pts[i - 1], B = q.pts[i], dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2], ex = cp.x - A[0], ey = cp.y - A[1], ez = cp.z - A[2]; let x = dy * ez - dz * ey, y = dz * ex - dx * ez, z = dx * ey - dy * ex; const l = Math.hypot(x, y, z) || 1, w = (.035 + Math.hypot(ex, ey, ez) * .0016) / l, u = i / q.pts.length, a = .85 * (1 - u * (q.land ? .5 : .95)), e = .62; x *= w; y *= w; z *= w; this.quad([A[0] + x, A[1] + y, A[2] + z], [A[0] - x, A[1] - y, A[2] - z], [A[0] + dx * e + x, A[1] + dy * e + y, A[2] + dz * e + z], [A[0] + dx * e - x, A[1] + dy * e - y, A[2] + dz * e - z], hot, a); }
    if (q.land) { const [x, z] = q.land, p = .5 + .5 * Math.sin(this.t * 5); const f = V.close ? 1.7 : 1; this.ring(x, z, .5 * f, .13 * f, k, .95); this.ring(x, z, (1.15 + p * .25) * f, .08 * f, k, .6, 36, 4, this.t); this.ring(x, z, 0, .16 * f, k, .95, 14); }
  }
  flightMark(V, m, b) { // where the ball is going, and where to meet it
    const F = m.flight; if (!F || m.owner || m.state !== 'play') return; const me = m.humans.some(h => h.team === F.team), left = F.at - m.t, r = m.recv, k = me ? WHITE : FOE;
    if (F.lob && left > 0) { const u = clamp(left / 1.6, 0, 1); this.ring(F.tx, F.tz, .34, .09, k, .9); this.ring(F.tx, F.tz, .5 + u * 1.9, .07, k, .7 * (1 - u * .6)); }
    else if (F.pass && r && !r.off) { const s = V.s[r.vi], q = m.meet(r); this.ring(q[0], q[1], .3, .08, k, .8); if (Math.hypot(q[0] - s.x, q[1] - s.z) > 1.8) this.flow(s.x, s.z, q[0], q[1], k, .45, 1.4, .2); }
  }
  trail(V, m, dt) { // a ribbon that faces the camera, bright for a shot, faint for a pass
    const b = V.bp, T = this.tr, sp = m.b.speed(), L = T[T.length - 1]; if (L && Math.hypot(b.x - L.x, b.z - L.z) > 6) T.length = 0; for (const q of T) q.t += dt; while (T.length && T[0].t > .42) T.shift();
    const F = m.flight, live = !m.owner && F && sp > 9; if (dt > 0) T.push({ x: b.x, y: b.y, z: b.z, t: 0, a: live ? clamp((sp - 9) / 11, .12, 1) * (F.shot ? .75 : F.lob ? .5 : .4) : 0 }); if (T.length < 3) return;
    const cp = V.cam.position, S = []; for (let i = 0; i < T.length; i++) { const q = T[i], n = T[Math.min(i + 1, T.length - 1)], o = T[Math.max(i - 1, 0)], dx = n.x - o.x, dy = n.y - o.y, dz = n.z - o.z, ex = cp.x - q.x, ey = cp.y - q.y, ez = cp.z - q.z; let x = dy * ez - dz * ey, y = dz * ex - dx * ez, z = dx * ey - dy * ex; const l = Math.hypot(x, y, z) || 1, w = .105 * (1 - q.t / .42) / l; S.push([[q.x + x * w, Math.max(Y, q.y + y * w), q.z + z * w], [q.x - x * w, Math.max(Y, q.y - y * w), q.z - z * w], q.a * (1 - q.t / .42)]); }
    const k = F?.shot ? HOT : WHITE; for (let i = 1; i < S.length; i++) if (S[i][2] + S[i - 1][2] > .02) this.quad(S[i - 1][0], S[i - 1][1], S[i][0], S[i][1], k, S[i - 1][2], S[i][2]);
  }
}
const WHITE = [1, 1, 1], HOT = [1.6, .75, .25], FOE = [1.3, .35, .3], TINT = [[1.25, 1.25, 1.25], [.12, .85, 1.6]];
