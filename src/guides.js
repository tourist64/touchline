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
    if (on) { m.humans.forEach((h, i) => this.person(V, m, h, i, dt)); const L = m.land; if (L && !m.holder && L.t > .25) { const u = clamp(L.t / 1.6, 0, 1), me = m.humans.some(h => h.team === m.lastTeam), k = me ? WHITE : FOE; this.ring(L.x, L.z, .34, .1, k, .9); this.ring(L.x, L.z, .5 + u * 1.7, .07, k, .7 * (1 - u * .6)); } }
    this.pa.needsUpdate = this.ca.needsUpdate = true; this.geo.setDrawRange(0, this.n);
  }
  person(V, m, h, i, dt) {
    const p = h.ctrl; if (!p || p.off) return; const s = V.s[p.vi], k = TINT[i], l = p.dirx !== undefined ? Math.hypot(p.dirx, p.dirz) : 0, c = V.close ? 1.4 : 1; this.ring(s.x, s.z, .5 * c, .1 * c, k, .95); this.ring(s.x, s.z, 0, .5 * c, k, .12, 24); if (l > .1) this.head(s.x + p.dirx / l * .84 * c, s.z + p.dirz / l * .84 * c, p.dirx / l, p.dirz / l, .42 * c, k, .95);
    const has = m.owner === p && m.state === 'play' || m.state === 'set' && m.sp?.p === p && m.sp.kind !== 'kickoff' && m.sp.kind !== 'pen', q = has ? m.aim[h.team] : null; if (q !== this.to) { this.to = q; this.fade = 0; } if (!q || q.off || q === p) return; this.fade = Math.min(1, this.fade + dt * 9); const u = V.s[q.vi]; this.lane(V.bp.x, V.bp.z, u.x, u.z, WHITE, .55 * this.fade); this.ring(u.x, u.z, .56 * c, .12 * c, WHITE, .95 * this.fade, 32, 4, this.t);
  }
  trail(V, m, dt) { // a ribbon that faces the camera, bright for a shot, faint for a pass
    const b = V.bp, T = this.tr, sp = m.b.speed ? m.b.speed() : 0, L = T[T.length - 1]; if (L && Math.hypot(b.x - L.x, b.z - L.z) > 6) T.length = 0; for (const q of T) q.t += dt; while (T.length && T[0].t > .42) T.shift();
    const F = m.flight, live = !m.owner && F && sp > 9; if (dt > 0) T.push({ x: b.x, y: b.y, z: b.z, t: 0, a: live ? clamp((sp - 9) / 11, .12, 1) * (F.shot ? .75 : F.lob ? .5 : .4) : 0 }); if (T.length < 3) return;
    const cp = V.cam.position, S = []; for (let i = 0; i < T.length; i++) { const q = T[i], n = T[Math.min(i + 1, T.length - 1)], o = T[Math.max(i - 1, 0)], dx = n.x - o.x, dy = n.y - o.y, dz = n.z - o.z, ex = cp.x - q.x, ey = cp.y - q.y, ez = cp.z - q.z; let x = dy * ez - dz * ey, y = dz * ex - dx * ez, z = dx * ey - dy * ex; const l = Math.hypot(x, y, z) || 1, w = .105 * (1 - q.t / .42) / l; S.push([[q.x + x * w, Math.max(Y, q.y + y * w), q.z + z * w], [q.x - x * w, Math.max(Y, q.y - y * w), q.z - z * w], q.a * (1 - q.t / .42)]); }
    const k = F?.shot ? HOT : WHITE; for (let i = 1; i < S.length; i++) if (S[i][2] + S[i - 1][2] > .02) this.quad(S[i - 1][0], S[i - 1][1], S[i][0], S[i][1], k, S[i - 1][2], S[i][2]);
  }
}
const WHITE = [1, 1, 1], HOT = [1.6, .75, .25], FOE = [1.3, .35, .3], TINT = [[1.25, 1.25, 1.25], [.12, .85, 1.6]];
