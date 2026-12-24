import * as THREE from 'three'; import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { loadPack } from './assets.js'; import { Crowd22 } from './human.js'; import { initAnim, Animator } from './anim.js';
(async () => {
  const W = innerWidth, H = innerHeight, r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(W, H); r.shadowMap.enabled = true; r.toneMapping = THREE.ACESFilmicToneMapping; document.body.appendChild(r.domElement);
  const sc = new THREE.Scene(); sc.background = new THREE.Color('#5a7a94'); sc.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture; sc.environmentIntensity = .5;
  const L = new THREE.DirectionalLight('#fff3e0', 3.2); L.position.set(4, 8, 6); L.castShadow = true; L.shadow.mapSize.set(2048, 2048); Object.assign(L.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); sc.add(L);
  const g = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: '#3e7a35', roughness: 1 })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; sc.add(g);
  const cam = new THREE.PerspectiveCamera(30, W / H, .05, 200); const pack = await loadPack('assets/players.wasm'); initAnim(pack); const C = new Crowd22(pack, sc);
  const crest = { c1: '#123a7a', c2: '#e8b33a', abbr: 'HBR', shape: 0, mark: 3 };
  const kits = [{ a: '#c8102e', b: '#ffffff', trim: '#ffffff', shorts: '#ffffff', socks: '#c8102e', num: '#ffffff', pat: 'plain', team: { crest, sponsor: 'NOVALINE' } }, { a: '#1d4ed8', b: '#0b1f5c', trim: '#ffd34d', shorts: '#0b1f5c', socks: '#1d4ed8', num: '#ffffff', pat: 'stripes', team: { crest, sponsor: 'ORBIT' } }];
  const tints = [[1, 1, 1], [1, .95, .9], [.95, .85, .78], [1.25, 1.2, 1.15], [.9, .9, .9], [1.6, 1.5, 1.4], [1, 1, 1], [.85, .78, .7]], hs = ['short02', 'short04', 'short01', null, 'afro01', 'short04', 'short01', 'short02'], sk = [0, 1, 1, 2, 2, 2, 3, 1], hc = ['#3a2616', '#1a120c', '#8a5a2a', '#111', '#0d0a08', '#0a0808', '#0c0b0b', '#2a1a10'];
  window.show = (q) => {
    const list = q.players; C.setPlayers(list.map((p, i) => ({ name: 'Marlowe', num: 7 + i, kit: p.kit || 0, gk: p.gk, look: { tint: tints[p.v], skin: sk[p.v], head: p.v, hair: hc[p.v], hairStyle: hs[p.v], eye: p.v === 1 ? 1 : 0, boots: ['#ff4d1a', '#e8e8e8', '#19e0c8', '#ffe600'][i % 4] } })), kits);
    list.forEach((p, i) => { const a = new Animator(.13 * i + .1), s = Object.assign({ x: 0, z: 0, face: 0, vx: 0, vz: 0, scale: 1 }, p.s); for (let k = 0; k < (p.k || 40); k++) a.update(s, 1 / 60); a.write(C.boneData, i, s); });
    cam.position.set(...q.cam); cam.fov = q.fov || 30; cam.updateProjectionMatrix(); cam.lookAt(...q.at); C.draw(cam, q.bias || 1); r.render(sc, cam); r.render(sc, cam); return r.info.render.triangles;
  }; window.AN = Animator; window.BD = C.boneData; window.ready = 1;
})().catch(e => { document.title = 'ERR ' + e.message; console.error(e.stack) });
