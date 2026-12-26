// Marks on the grass for the person playing, as few as will do: a ring under your man with a pointer the way
// you are steering, one lane to the team-mate the pass key would find, a target where a high ball comes down,
// and a trail behind a struck ball. The team-mate and the landing spot are the engine's own answers.
import * as THREE from 'three';
const MAX = 6000, clamp = (x, a, b) => x < a ? a : x > b ? b : x, Y = .035;
export class Guides {
  constructor(scene) {
    this.p = new Float32Array(MAX * 3); this.c = new Float32Array(MAX * 4); const g = this.geo = new THREE.BufferGeometry();
    this.pa = new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage); this.ca = new THREE.BufferAttribute(this.c, 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('position', this.pa); g.setAttribute('col', this.ca);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, vertexShader: 'attribute vec4 col; varying vec4 k; void main(){ k=col; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }', fragmentShader: 'varying vec4 k; void main(){ gl_FragColor=k; }' }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; scene.add(this.mesh); this.tr = []; this.t = 0; this.to = null; this.fade = 0;
  }
  clear() { this.tr.length = 0; this.to = null; this.fade = 0; this.geo.setDrawRange(0, 0); }
  v(x, y, z, c, a) { const n = this.n; if (n >= MAX) return; this.p[n * 3] = x; this.p[n * 3 + 1] = y; this.p[n * 3 + 2] = z; this.c[n * 4] = c[0]; this.c[n * 4 + 1] = c[1]; this.c[n * 4 + 2] = c[2]; this.c[n * 4 + 3] = a; this.n++; }
  quad(a, b, c, d, k, A, B = A) { this.v(...a, k, A); this.v(...b, k, A); this.v(...c, k, B); this.v(...b, k, A); this.v(...d, k, B); this.v(...c, k, B); }
  ring(x, z, r, w, k, a, seg = 36, dash = 0, rot = 0) { for (let i = 0; i < seg; i++) { if (dash && i % dash === dash - 1) continue; const p = i / seg * 6.28319 + rot, q = (i + 1) / seg * 6.28319 + rot, R = r + w; this.quad([x + Math.sin(p) * r, Y, z + Math.cos(p) * r], [x + Math.sin(p) * R, Y, z + Math.cos(p) * R], [x + Math.sin(q) * r, Y, z + Math.cos(q) * r], [x + Math.sin(q) * R, Y, z + Math.cos(q) * R], k, a); } }
  head(x, z, ux, uz, s, k, a) { this.v(x + ux * s, Y, z + uz * s, k, a); this.v(x - uz * s * .62, Y, z + ux * s * .62, k, a); this.v(x + uz * s * .62, Y, z - ux * s * .62, k, a); }
  chev(x, z, ux, uz, s, k, a) { const w = s * .6; this.v(x + ux * s, Y, z + uz * s, k, a); this.v(x - ux * s - uz * w, Y, z - uz * s + ux * w, k, a * .55); this.v(x - ux * s * .45, Y, z - uz * s * .45, k, a); this.v(x + ux * s, Y, z + uz * s, k, a); this.v(x - ux * s * .45, Y, z - uz * s * .45, k, a); this.v(x - ux * s + uz * w, Y, z - uz * s - ux * w, k, a * .55); }
  // darts flowing from one spot to another
  flow(x0, z0, x1, z1, k, a, gap = 1.8, s = .36) { const dx = x1 - x0, dz = z1 - z0, D = Math.hypot(dx, dz); if (D < 2.4) return; const ux = dx / D, uz = dz / D; for (let d = 1.1 + (this.t * 3.4) % gap; d < D - 1.1; d += gap) { const e = Math.min(1, (d - .9) / 1.5, (D - .9 - d) / 1.5); this.chev(x0 + ux * d, z0 + uz * d, ux, uz, s, k, a * e); } }
  // one clean lane: a soft strip, brightest at the far end
  lane(x0, z0, x1, z1, k, a) { const dx = x1 - x0, dz = z1 - z0, D = Math.hypot(dx, dz); if (D < 2) return; const ux = dx / D, uz = dz / D, w = .11, n = 12, p = .7, L = D - p - .75; if (L < .5) return; for (let i = 0; i < n; i++) { const u = p + L * i / n, v = p + L * (i + 1) / n, A = a * (.18 + .82 * i / n), B = a * (.18 + .82 * (i + 1) / n); this.quad([x0 + ux * u - uz * w, Y, z0 + uz * u + ux * w], [x0 + ux * u + uz * w, Y, z0 + uz * u - ux * w], [x0 + ux * v - uz * w, Y, z0 + uz * v + ux * w], [x0 + ux * v + uz * w, Y, z0 + uz * v - ux * w], k, A, B); } this.head(x1 - ux * 1.15, z1 - uz * 1.15, ux, uz, .5, k, a); }
  update(V, m, dt) {
    this.n = 0; this.t += dt; const on = V.mode === 'broadcast' && (m.state === 'play' || m.state === 'set') && m.humans.length; if (V.mode === 'broadcast') this.trail(V, m, dt); else this.tr.length = 0;
    if (on) { const D = m.state === 'set' && m.sp?.db; if (D && D.h) this.dead(V, m, D); m.humans.forEach((h, i) => { if (!(D && D.h === h)) this.person(V, m, h, i, dt); else if (D.man) this.person(V, m, { ctrl: D.man, team: h.team }, i, dt); }); const L = m.land; if (L && !m.holder && L.t > .25) { const u = clamp(L.t / 1.6, 0, 1), me = m.humans.some(h => h.team === m.lastTeam), k = me ? WHITE : FOE; this.ring(L.x, L.z, .34, .1, k, .9); this.ring(L.x, L.z, .5 + u * 1.7, .07, k, .7 * (1 - u * .6)); } }
    this.pa.needsUpdate = this.ca.needsUpdate = true; this.geo.setDrawRange(0, this.n);
  }
  person(V, m, h, i, dt) {
    const p = h.ctrl; if (!p || p.off) return; const s = V.s[p.vi], k = TINT[i], l = p.dirx !== undefined ? Math.hypot(p.dirx, p.dirz) : 0, c = V.close ? 1.4 : 1; this.ring(s.x, s.z, .5 * c, .1 * c, k, .95); this.ring(s.x, s.z, 0, .5 * c, k, .12, 24); // where he is told to go: a bold arrow from his feet. Without keys, faintly the way he faces.
    const go = l > .1, ux = go ? p.dirx / l : Math.sin(p.face), uz = go ? p.dirz / l : Math.cos(p.face), n = go ? 1.75 * c : 1.05 * c, w = (go ? .12 : .07) * c, r = .68 * c, A = go ? 1 : .45, K = i ? k : AIM; if (go) this.quad([s.x + ux * r - uz * w, Y, s.z + uz * r + ux * w], [s.x + ux * r + uz * w, Y, s.z + uz * r - ux * w], [s.x + ux * n - uz * w, Y, s.z + uz * n + ux * w], [s.x + ux * n + uz * w, Y, s.z + uz * n - ux * w], K, .35, A); this.head(s.x + ux * n, s.z + uz * n, ux, uz, (go ? .62 : .34) * c, K, A);
    const has = m.owner === p && m.state === 'play' || m.state === 'set' && m.sp?.p === p && m.sp.kind !== 'kickoff' && m.sp.kind !== 'pen', q = has ? m.aim[h.team] : null; if (q !== this.to) { this.to = q; this.fade = 0; } if (!q || q.off || q === p) return; this.fade = Math.min(1, this.fade + dt * 9); const u = V.s[q.vi]; this.lane(V.bp.x, V.bp.z, u.x, u.z, WHITE, .55 * this.fade); this.ring(u.x, u.z, .56 * c, .12 * c, WHITE, .95 * this.fade, 32, 4, this.t);
  }
  // upright rings, facing along the pitch
  hoop(x, y, z, r, w, k, a, seg = 36) { for (let i = 0; i < seg; i++) { const p = i / seg * 6.28319, q = (i + 1) / seg * 6.28319, R = r + w; this.quad([x, y + Math.cos(p) * r, z + Math.sin(p) * r], [x, y + Math.cos(p) * R, z + Math.sin(p) * R], [x, y + Math.cos(q) * r, z + Math.sin(q) * r], [x, y + Math.cos(q) * R, z + Math.sin(q) * R], k, a); } }
  // a free kick, corner or penalty being lined up: the flight, the marker, and the ring to time a penalty by
  dead(V, m, D) {
    const T = D.to, k = D.state === 'gone' ? HOT : AIM, L = D.line, cp = V.cam.position; if (L && D.kind !== 'pen') { const n = L.length; for (let i = 1; i < n - 1; i++) { if ((i + Math.floor(this.t * 16)) % 4 > 2) continue; const p = L[i], q = L[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], dz = q[2] - p[2], ex = cp.x - p[0], ey = cp.y - p[1], ez = cp.z - p[2]; let x = dy * ez - dz * ey, y = dz * ex - dx * ez, z = dx * ey - dy * ex; const l = Math.hypot(x, y, z) || 1, far = Math.hypot(ex, ey, ez), w = (.012 + far * .0009) / l, a = .3 + .6 * i / n; this.quad([p[0] + x * w, p[1] + y * w, p[2] + z * w], [p[0] - x * w, p[1] - y * w, p[2] - z * w], [q[0] + x * w, q[1] + y * w, q[2] + z * w], [q[0] - x * w, q[1] - y * w, q[2] - z * w], k, a); } }
    if (D.mode === 'goal') { const x = T.x - D.d * .12, s = D.kind === 'pen' ? .22 : .27; this.hoop(x, T.y, T.z, s, .055, k, 1); this.hoop(x, T.y, T.z, 0, .06, k, 1, 16); for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const o = s + .04, e = s + .22, h = .028; this.quad([x, T.y + a * o + b * h, T.z + b * o + a * h], [x, T.y + a * o - b * h, T.z + b * o - a * h], [x, T.y + a * e + b * h, T.z + b * e + a * h], [x, T.y + a * e - b * h, T.z + b * e - a * h], k, 1); } }
    else { this.ring(T.x, T.z, 1.15, .16, k, 1, 40, 5, this.t * .8); this.ring(T.x, T.z, .28, .14, k, 1, 20); this.ring(T.x, T.z, 0, 1.15, k, .16, 28); }
    if (D.kind === 'pen' && D.state !== 'gone') { const r = D.key ? D.hit : D.ring, c = r < .22 ? GOOD : WHITE, b = V.bp, x = b.x - D.d * .16; this.hoop(x, b.y + .02, b.z, .15 + r * .55, .035, c, 1, 44); this.hoop(x, b.y + .02, b.z, .135, .018, GOOD, .9, 30); }
  }
  trail(V, m, dt) { // a ribbon that faces the camera, bright for a shot, faint for a pass
    const b = V.bp, T = this.tr, sp = m.b.speed ? m.b.speed() : 0, L = T[T.length - 1]; if (L && Math.hypot(b.x - L.x, b.z - L.z) > 6) T.length = 0; for (const q of T) q.t += dt; while (T.length && T[0].t > .42) T.shift();
    const F = m.flight, live = !m.owner && F && sp > 9; if (dt > 0) T.push({ x: b.x, y: b.y, z: b.z, t: 0, a: live ? clamp((sp - 9) / 11, .12, 1) * (F.shot ? .75 : F.lob ? .5 : .4) : 0 }); if (T.length < 3) return;
    const cp = V.cam.position, S = []; for (let i = 0; i < T.length; i++) { const q = T[i], n = T[Math.min(i + 1, T.length - 1)], o = T[Math.max(i - 1, 0)], dx = n.x - o.x, dy = n.y - o.y, dz = n.z - o.z, ex = cp.x - q.x, ey = cp.y - q.y, ez = cp.z - q.z; let x = dy * ez - dz * ey, y = dz * ex - dx * ez, z = dx * ey - dy * ex; const l = Math.hypot(x, y, z) || 1, w = .105 * (1 - q.t / .42) / l; S.push([[q.x + x * w, Math.max(Y, q.y + y * w), q.z + z * w], [q.x - x * w, Math.max(Y, q.y - y * w), q.z - z * w], q.a * (1 - q.t / .42)]); }
    const k = F?.shot ? HOT : WHITE; for (let i = 1; i < S.length; i++) if (S[i][2] + S[i - 1][2] > .02) this.quad(S[i - 1][0], S[i - 1][1], S[i][0], S[i][1], k, S[i - 1][2], S[i][2]);
  }
}
const AIM = [1.5, 1.15, .1], GOOD = [.25, 1.5, .4], WHITE = [1, 1, 1], HOT = [1.6, .75, .25], FOE = [1.3, .35, .3], TINT = [[1.25, 1.25, 1.25], [.12, .85, 1.6]];
