import * as THREE from 'three';
// Reads players.wasm (a plain data pack: quantised meshes, webp images, animation curves).
export async function loadPack(url, onProgress) {
  const res = await fetch(url); if (!res.ok) throw new Error('pack ' + res.status);
  let buf;
  const total = +res.headers.get('content-length') || 3.1e6;
  if (res.body && res.body.getReader) {
    const rd = res.body.getReader(), parts = []; let n = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onProgress && onProgress(Math.min(1, n / total)); }
    const u = new Uint8Array(n); let o = 0; for (const p of parts) { u.set(p, o); o += p.length; } buf = u.buffer;
  } else buf = await res.arrayBuffer();
  const dv = new DataView(buf), hl = dv.getUint32(4, true);
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, hl))); const base = 8 + hl;
  const arr = (T, r) => new T(buf, base + r[0], r[1] / T.BYTES_PER_ELEMENT);
  const pack = { mesh: {}, img: {}, rig: head.rig, anim: head.anim };
  for (const [k, m] of Object.entries(head.mesh)) {
    const p = arr(Int16Array, m.pos), P = new Float32Array(p.length); for (let i = 0; i < p.length; i++) P[i] = p[i] / 15000;
    const n = arr(Int8Array, m.nrm), N = new Float32Array(n.length / 4 * 3); for (let i = 0, j = 0; i < n.length; i += 4) { N[j++] = n[i] / 127; N[j++] = n[i + 1] / 127; N[j++] = n[i + 2] / 127; }
    pack.mesh[k] = { n: m.n, alts: m.alts, pos: P, nrm: N, uv: arr(Float32Array, m.uv).slice(), ji: arr(Uint8Array, m.ji).slice(), jw: arr(Uint8Array, m.jw).slice(), ext: m.ext ? arr(Float32Array, m.ext).slice() : null, lod: m.lod.map(l => arr(Uint16Array, l).slice()) };
  }
  await Promise.all(Object.entries(head.img).map(async ([k, r]) => {
    const blob = new Blob([new Uint8Array(buf, base + r[0], r[1])], { type: 'image/webp' });
    pack.img[k] = await createImageBitmap(blob);
  }));
  const ab = base + head.animBin[0]; pack.clips = {};
  for (const [k, c] of Object.entries(head.anim.clips)) {
    const nb = head.anim.bones.length, q = new Int16Array(buf.slice(ab + c.q, ab + c.q + c.n * nb * 8)), Q = new Float32Array(q.length); for (let i = 0; i < q.length; i++) Q[i] = q[i] / 32767;
    pack.clips[k] = { n: c.n, dur: c.dur, loop: c.loop, speed: c.speed, fd: c.fd || .03, touch: c.touch || 0, ball: c.ball || null, q: Q, h: new Float32Array(buf.slice(ab + c.h, ab + c.h + c.n * 12)) };
  }
  return pack;
}
export function canvasTex(c, srgb = true, rep = false) {
  const t = new THREE.CanvasTexture(c); t.flipY = false; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
export const mkCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
