import * as THREE from 'three';
import { canvasTex, mkCanvas } from './assets.js';
import { drawKit, drawPlate } from './kits.js';
export const MAXP = 24;
// All players are drawn instanced: bone matrices for everybody live in one float texture.
export class Crowd22 {
  constructor(pack, scene, q) {
    this.pack = pack; this.scene = scene; this.nb = pack.rig.bones.length;
    this.boneData = new Float32Array(this.nb * 3 * MAXP * 4);
    this.boneTex = new THREE.DataTexture(this.boneData, this.nb * 3, MAXP, THREE.RGBAFormat, THREE.FloatType);
    // per player: 0 skin tint+skin id, 1 hair rgb + head variant, 2 kit id, glove, boots.. 3 plate cell
    this.info = new Float32Array(8 * MAXP * 4); this.infoTex = new THREE.DataTexture(this.info, 8, MAXP, THREE.RGBAFormat, THREE.FloatType);
    this.u = { boneTex: { value: this.boneTex }, infoTex: { value: this.infoTex }, kitTex: { value: null }, plateTex: { value: null }, uTime: { value: 0 } };
    this.makeTextures(); this.parts = {}; this.players = [];
    const I = pack.img, u = this.u;
    const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ metalness: 0, envMapIntensity: .75 }, o));
    const skin = () => std({ roughness: .52, map: this.skinAtlas });
    const FR = {
      skin: { map: `vec2 suv=vMapUv; float sk=floor(vInf0.w+.5); suv.y=1.0-suv.y; vec4 c0=texture2D(map,(clamp(suv,0.002,0.998)+vec2(mod(sk,2.),floor(sk/2.)))*.5); c0.rgb*=vInf0.rgb; diffuseColor*=c0;`, sss: 1 },
      eyes: { map: `vec2 suv=vMapUv; suv.y=1.0-suv.y; vec4 c0=texture2D(map,vec2((suv.x+floor(vInf3.z+.5))*.5,suv.y)); diffuseColor*=c0;` },
      hair: { map: `vec2 suv=vMapUv; suv.y=1.0-suv.y; vec4 c0=texture2D(map,suv); float l=dot(c0.rgb,vec3(.33)); diffuseColor=vec4(vInf1.rgb*(.55+1.6*l),c0.a);` },
    };
    this.add('head', skin(), FR.skin, 'pos'); this.add('arms', skin(), FR.skin); this.add('legs', skin(), FR.skin);
    this.add('eyes', std({ roughness: .12, map: this.eyeAtlas }), FR.eyes);
    this.add('brows', std({ roughness: .9, map: this.tex(I.brows), alphaTest: .35, side: 2 }), FR.hair);
    for (const h of ['short01', 'short02', 'short04', 'afro01']) this.add('hair_' + h, std({ roughness: h === 'afro01' ? .95 : .62, map: this.tex(I['hair_' + h]), alphaTest: .42, side: 2 }), FR.hair);
    const jerseyFrag = `
      vec2 k=vec2(vExt.x/.62+.5,1.0-(vExt.y-.93)/.62); float kit=floor(vInf2.x+.5); float back=vExt.z<0.?1.:0.; float slv=smoothstep(.42,.5,vExt.w);
      vec2 cell=vec2((clamp(k.x,.004,.996)+back)*.5,(clamp(k.y,.004,.996)+kit)/5.0);
      vec4 kc=texture2D(kitTex,cell); vec4 sc=texture2D(kitTex,vec2((clamp((abs(vExt.x)-.17)/.2,.01,.99)*.12+.44+back*.0)*.5,(.03+kit)/5.0));
      vec3 col=mix(kc.rgb,texelFetch(infoTex,ivec2(4,int(vPid+.5)),0).rgb,slv);
      float cuff=smoothstep(.775,.785,vExt.w*0.+clamp((abs(vExt.x)-.19)/.12,0.,1.)); col=mix(col,texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb,cuff*slv);
      col=mix(col,texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb,smoothstep(-.28,-.34,vExt.w));
      if(slv<.5){ vec2 pc=back>.5?vec2(1.-k.x,k.y):vec2(k.x,k.y);
        vec2 pu=back>.5?(pc-vec2(.2,.17))/vec2(.6,.56):(pc-vec2(.44,.60))/vec2(.12,.12); 
        if(pu.x>0.&&pu.x<1.&&pu.y>0.&&pu.y<1.){ if(back<.5)pu=vec2(pu.x*.6+.2,.36+pu.y*.62); float pn=floor(vPid+.5); vec2 cc=vec2(mod(pn,6.),floor(pn/6.)); vec4 pl=texture2D(plateTex,(pu+cc)/vec2(6.,4.)); col=mix(col,pl.rgb/max(pl.a,.01),pl.a);} }
      diffuseColor.rgb=pow(col,vec3(1.)); diffuseColor.rgb*=mix(1.,texture2D(aoT,vec2(vMapUv.x,1.-vMapUv.y)).r,.75);`;
    this.clothN = this.tex(I.cloth_n, false); this.aoT = this.tex(I.cloth_ao, false);
    const cloth = (o = {}) => { const m = new THREE.MeshPhysicalMaterial(Object.assign({ roughness: .78, metalness: 0, sheen: .35, sheenRoughness: .5, sheenColor: new THREE.Color(.25, .25, .28), envMapIntensity: .7, map: this.white, normalMap: this.clothN, normalScale: new THREE.Vector2(1.5, -1.5), side: 2 }, o)); return m; };
    this.add('jersey', cloth(), { map: jerseyFrag, ao: 1 });
    this.add('shorts', cloth(), { map: `vec4 a=texelFetch(infoTex,ivec2(6,int(vPid+.5)),0); vec3 col=a.rgb; float st=smoothstep(.018,.012,abs(abs(vExt.x)-.205)*1.)*0.; col=mix(col,texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb,smoothstep(.93,.95,vExt.w)); diffuseColor.rgb=col*mix(1.,texture2D(aoT,vec2(vMapUv.x,1.-vMapUv.y)).r,.8);`, ao: 1 });
    this.add('socks', std({ roughness: .9, map: this.white, side: 2 }), { map: `vec3 col=texelFetch(infoTex,ivec2(7,int(vPid+.5)),0).rgb; vec3 tr=texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb; float b=smoothstep(.215,.21,vExt.x); col=mix(col,tr,b); col*=.86+.14*sin(vExt.x*420.); diffuseColor.rgb=col;` });
    this.add('boots', std({ roughness: .32, map: this.white }), { map: `vec3 col=vInf2.yzw; vec3 ac=dot(col,vec3(.33))>.45?vec3(.03):vec3(.92); float y=vExt.y,z=vExt.z; 
        float sw=smoothstep(.006,.003,abs(y-.030-.35*(z-.02)-.02*sin(z*9.))-.004)*step(-.03,z)*step(z,.12); float hl=smoothstep(-.035,-.045,z)*smoothstep(.05,.056,y);
        col=mix(col,ac,max(sw,hl*.8)); col*=.93+.07*sin(z*420.)*step(.07,z); col=mix(col,ac*.6+.12,smoothstep(.020,.017,y)); diffuseColor.rgb=col;` });
    this.add('gloves', std({ roughness: .7, map: this.white }), { map: `diffuseColor.rgb=mix(texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb,vec3(.93),.5);` });
    this.mats();
  }
  tex(img, srgb = true) { const c = mkCanvas(img.width, img.height); c.getContext('2d').drawImage(img, 0, 0); return canvasTex(c, srgb); }
  makeTextures() {
    const I = this.pack.img; let c = mkCanvas(2048, 2048), g = c.getContext('2d');
    for (let i = 0; i < 4; i++) g.drawImage(I['skin' + i], (i % 2) * 1024, (i >> 1) * 1024); this.skinAtlas = canvasTex(c);
    c = mkCanvas(512, 256); g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 512, 256); g.drawImage(I.eye0, 0, 0); g.drawImage(I.eye1, 256, 0); this.eyeAtlas = canvasTex(c);
    c = mkCanvas(4, 4); g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, 4, 4); this.white = canvasTex(c);
    this.kitCanvas = mkCanvas(2048, 5120 / 2); this.plateCanvas = mkCanvas(2304, 1536);
    this.u.kitTex.value = canvasTex(this.kitCanvas); this.u.plateTex.value = canvasTex(this.plateCanvas); this.u.aoT = { value: null };
  }
  add(name, mat, fr) {
    const m = this.pack.mesh[name], G = [];
    if (m.alts > 1) { // face variants in a texture: xyz + packed normal
      const W = 2048, H = Math.ceil(m.n * m.alts / W), d = new Float32Array(W * H * 4);
      for (let i = 0; i < m.n * m.alts; i++) { d[i * 4] = m.pos[i * 3]; d[i * 4 + 1] = m.pos[i * 3 + 1]; d[i * 4 + 2] = m.pos[i * 3 + 2]; const x = Math.round((m.nrm[i * 3] * .5 + .5) * 255), y = Math.round((m.nrm[i * 3 + 1] * .5 + .5) * 255), z = Math.round((m.nrm[i * 3 + 2] * .5 + .5) * 255); d[i * 4 + 3] = x * 65536 + y * 256 + z; }
      const t = new THREE.DataTexture(d, W, H, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; m.altTex = t;
    }
    const mkAttr = (a, s, norm) => new THREE.BufferAttribute(a, s, norm);
    const P = mkAttr(m.pos.subarray(0, m.n * 3), 3), N = mkAttr(m.nrm.subarray(0, m.n * 3), 3), U = mkAttr(m.uv, 2), J = mkAttr(m.ji, 4), W = mkAttr(m.jw, 4, true), X = m.ext ? mkAttr(m.ext, 4) : null, VID = m.altTex ? mkAttr(Float32Array.from({ length: m.n }, (_, i) => i), 1) : null;
    const patch = (mt, depth) => { mt.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, this.u, { altTex: { value: m.altTex || null }, aoT: { value: this.aoT } }); this.patch(sh, m, fr, depth, X); }; mt.customProgramCacheKey = () => name + (depth ? 'd' : ''); return mt; };
    patch(mat, false); const dm = patch(new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: mat.side, map: mat.alphaTest ? mat.map : null, alphaTest: mat.alphaTest }), true);
    const meshes = m.lod.map((ix, l) => {
      const g = new THREE.InstancedBufferGeometry(); g.setIndex(mkAttr(ix, 1)); g.setAttribute('position', P); g.setAttribute('normal', N); g.setAttribute('uv', U); g.setAttribute('ji', J); g.setAttribute('jw', W); if (X) g.setAttribute('ext', X); if (VID) g.setAttribute('vid', VID);
      const pid = new THREE.InstancedBufferAttribute(new Float32Array(MAXP), 1); pid.setUsage(THREE.DynamicDrawUsage); g.setAttribute('pid', pid); g.instanceCount = 0;
      const me = new THREE.Mesh(g, mat); me.frustumCulled = false; me.castShadow = !['eyes', 'brows'].includes(name); me.receiveShadow = true; me.customDepthMaterial = dm; me.visible = false; this.scene.add(me); return me;
    });
    this.parts[name] = { meshes, mat };
  }
  mats() { }
  patch(sh, m, fr, depth, X) {
    const alt = !!m.altTex;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
      attribute vec4 ji; attribute vec4 jw; attribute float pid; ${X ? 'attribute vec4 ext; varying vec4 vExt;' : ''} ${alt ? 'attribute float vid; uniform highp sampler2D altTex;' : ''}
      uniform highp sampler2D boneTex; uniform highp sampler2D infoTex; varying vec4 vInf0; varying vec4 vInf1; varying vec4 vInf2; varying vec4 vInf3; varying float vPid;
      mat4 tlB(float b){ int x=int(b+.5)*3; int y=int(pid+.5); vec4 a=texelFetch(boneTex,ivec2(x,y),0),c=texelFetch(boneTex,ivec2(x+1,y),0),d=texelFetch(boneTex,ivec2(x+2,y),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
      mat4 tlSkin(){ return tlB(ji.x)*jw.x+tlB(ji.y)*jw.y+tlB(ji.z)*jw.z+tlB(ji.w)*jw.w; }`);
    const fetch = alt ? `float hv=texelFetch(infoTex,ivec2(3,int(pid+.5)),0).x; int ai=int(vid+.5)+int(hv+.5)*${m.n}; vec4 av=texelFetch(altTex,ivec2(ai%2048,ai/2048),0); tlP=av.xyz; float an=av.w; tlN=vec3(floor(an/65536.),floor(mod(an,65536.)/256.),mod(an,256.))/127.5-1.;` : '';
    const pre = `mat4 tlM=tlSkin(); vec3 tlP=position; vec3 tlN=normal; ${fetch} int pi=int(pid+.5); vPid=pid; vInf0=texelFetch(infoTex,ivec2(0,pi),0); vInf1=texelFetch(infoTex,ivec2(1,pi),0); vInf2=texelFetch(infoTex,ivec2(2,pi),0); vInf3=texelFetch(infoTex,ivec2(3,pi),0); ${X ? 'vExt=ext;' : ''}`;
    if (sh.vertexShader.includes('#include <beginnormal_vertex>') && !depth) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', pre + ' vec3 objectNormal=normalize(mat3(tlM)*tlN);').replace('#include <begin_vertex>', 'vec3 transformed=(tlM*vec4(tlP,1.)).xyz;');
    else sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', pre + ' vec3 transformed=(tlM*vec4(tlP,1.)).xyz;');
    if (depth) { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#ifdef USE_MAP\n diffuseColor.a*=texture2D(map,vec2(vMapUv.x,1.-vMapUv.y)).a;\n#endif'); return; }
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      ${X ? 'varying vec4 vExt;' : ''} varying vec4 vInf0; varying vec4 vInf1; varying vec4 vInf2; varying vec4 vInf3; varying float vPid; uniform highp sampler2D infoTex; uniform sampler2D kitTex; uniform sampler2D plateTex; uniform sampler2D aoT;`)
      .replace('#include <map_fragment>', fr.map);
    if (fr.ao) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', `vec3 mapN=texture2D(normalMap,vec2(vNormalMapUv.x,1.-vNormalMapUv.y)).xyz*2.-1.; mapN.xy*=normalScale; normal=normalize(tbn*mapN);`);
    if (fr.sss) sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { float w=1.-abs(dot(normal,normalize(vViewPosition))); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.10,.028,.016)*(.35+w); reflectedLight.indirectDiffuse*=vec3(1.06,1.0,.98); }`);
  }
  // --- who's playing ----------------------------------------------------------------------
  setPlayers(list, kits) {
    this.players = list; const kg = this.kitCanvas.getContext('2d'), pg = this.plateCanvas.getContext('2d');
    kits.forEach((k, i) => drawKit(kg, k, i, this.kitCanvas)); pg.clearRect(0, 0, 9999, 9999);
    const col = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
    list.forEach((p, i) => {
      const k = kits[p.kit], a = p.look, I = this.info, o = i * 32, put = (s, ...v) => { for (let j = 0; j < 4; j++) I[o + s * 4 + j] = v[j] || 0; };
      put(0, ...a.tint, a.skin); put(1, ...col(a.hair), 0); const b = col(a.boots).map(v => Math.min(.98, v)); put(2, p.kit, ...b); put(3, a.head, 0, a.eye, 0);
      put(4, ...col(k.sleeve || k.a), 0); put(5, ...col(k.trim), 0); put(6, ...col(k.shorts), 0); put(7, ...col(k.socks), 0);
      drawPlate(pg, p, k, i);
    });
    this.infoTex.needsUpdate = true; this.u.kitTex.value.needsUpdate = true; this.u.plateTex.value.needsUpdate = true;
  }
  // distances decide the level of detail
  draw(cam, lodBias = 1) {
    for (const n in this.parts) for (const m of this.parts[n].meshes) m.geometry.instanceCount = 0;
    const put = (n, l, i) => { const p = this.parts[n], m = p.meshes[Math.min(l, p.meshes.length - 1)], g = m.geometry; g.attributes.pid.array[g.instanceCount++] = i; };
    this.players.forEach((p, i) => {
      if (p.hidden) return; const x = this.boneData[i * this.nb * 12 + 3], z = this.boneData[i * this.nb * 12 + 11];
      const d = Math.hypot(cam.position.x - x, cam.position.y - 1, cam.position.z - z) * Math.tan(cam.fov * Math.PI / 360) * lodBias, l = d < 3.2 ? 0 : d < 16 ? 1 : 2;
      put('head', l, i); put('arms', l, i); put('legs', l, i); put('jersey', l, i); put('shorts', l, i); put('socks', l, i); put('boots', l, i);
      if (l < 2) { put('eyes', l, i); put('brows', l, i); } if (p.look.hairStyle) put('hair_' + p.look.hairStyle, l, i); if (p.gk) put('gloves', l, i);
    });
    for (const n in this.parts) for (const m of this.parts[n].meshes) { const c = m.geometry.instanceCount; m.visible = c > 0; if (c) m.geometry.attributes.pid.needsUpdate = true; }
    this.boneTex.needsUpdate = true;
  }
}
