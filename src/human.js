import * as THREE from 'three';
import { canvasTex, mkCanvas } from './assets.js';
import { drawKit, drawPlate } from './kits.js';
export const MAXP = 25;
// Detail worked out in the shader, in the space of the body at rest so that it stays put as he moves.
const NOISE = `
  float h31(vec3 p){ p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
  float n3(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
  vec3 tlBump(vec3 N,vec3 V,float h,float fd){ vec3 dx=dFdx(-V),dy=dFdy(-V),r1=cross(dy,N),r2=cross(N,dx); float d=dot(dx,r1)*fd; vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2); return normalize(abs(d)*N-g); }
  float strand(vec3 p){ float a=atan(p.x,p.z-.015),f=smoothstep(.0011,.0004,length(fwidth(p))); return n3(vec3(a*24.,p.y*30.,p.z*14.))*.6+mix(.5,n3(vec3(a*75.,p.y*46.,5.)),f)*.4; }
  float folds(vec3 p,float id,float t,float s){ vec3 q=vec3(p.x*10.,p.y*7.+p.x*4.*sign(p.x),p.z*10.)+id*7.; q+=vec3(sin(t*5.+p.y*9.),cos(t*4.),0.)*min(s,8.)*.035; float n=n3(q),m=n3(q*2.3+9.); return (1.-abs(2.*n-1.))*.65+(1.-abs(2.*m-1.))*.35; }
`;
const SWAY = (w) => `{ float sw=${w}; float q=sin(tlP.y*21.+tlP.x*15.+uTime*10.5+vPid*3.)*sin(tlP.x*18.-uTime*7.+tlP.z*14.)+.35*sin(uTime*17.+tlP.y*34.); tlP+=tlN*(sw*min(vInf3.y,9.)*.00115*(q+.5)); }`;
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
      brow: `vec2 suv=vMapUv; suv.y=1.0-suv.y; vec4 c0=texture2D(map,suv); diffuseColor=vec4(vInf1.rgb*(.4+.9*dot(c0.rgb,vec3(.33))),c0.a);`,
      skin: { map: `vec2 suv=vMapUv; float sk=floor(vInf0.w+.5); suv.y=1.0-suv.y; vec4 c0=texture2D(map,(clamp(suv,0.002,0.998)+vec2(mod(sk,2.),floor(sk/2.)))*.5); c0.rgb*=vInf0.rgb;
        if(vRest.y>1.5){ vec3 hc=vInf1.rgb*.55; float g=n3(vRest*1300.),jaw=smoothstep(1.668,1.648,vRest.y)*smoothstep(1.592,1.606,vRest.y)*smoothstep(.0,.035,vRest.z); jaw*=1.-smoothstep(.030,.016,length((vRest.xy-vec2(0.,1.634))*vec2(.75,1.9)))*step(.10,vRest.z);
          c0.rgb=mix(c0.rgb,hc,jaw*vInf1.w*(.35+.6*g)); float line=mix(1.672,1.764,smoothstep(.015,.115,vRest.z)),sc=smoothstep(line-.012,line+.010,vRest.y+(n3(vRest*160.)-.5)*.012); c0.rgb=mix(c0.rgb,hc*(.75+.5*g),sc*vInf3.w); }
        c0.rgb*=.94+.12*n3(vRest*55.); diffuseColor*=c0;`, sss: 1, bump: `normal=tlBump(normal,vViewPosition,n3(vRest*900.)*.00022*smoothstep(.0012,.0003,px),faceDirection);`, rough: `float oil=vRest.y>1.5?smoothstep(.09,.15,vRest.z)*.13:0.; roughnessFactor=clamp(roughnessFactor-oil+(n3(vRest*240.)-.5)*.16,.28,.9);` },
      eyes: { map: `vec2 suv=vMapUv; suv.y=1.0-suv.y; vec4 c0=texture2D(map,vec2((suv.x+floor(vInf3.z+.5))*.5,suv.y)); diffuseColor*=c0;` },
      hair: { map: `vec2 suv=vMapUv; suv.y=1.0-suv.y; vec4 c0=texture2D(map,suv); float l=dot(c0.rgb,vec3(.33)); float st=strand(vRest); diffuseColor=vec4(vInf1.rgb*(.55+1.2*l)*(.35+1.25*st),c0.a); if(HAIR>0.){
        float side=smoothstep(1.742,1.690,vRest.y)*smoothstep(.115,.07,vRest.z),fr=smoothstep(1.782,1.756,vRest.y)*smoothstep(.085,.12,vRest.z); diffuseColor.a*=step(side*.97*HAIR,mix(.5,n3(vRest*1100.),smoothstep(.002,.0006,length(fwidth(vRest))))*.75+st*.35)*step(fr*.5*HAIR,st+.14); diffuseColor.rgb*=1.-.35*side; }`, bump: `normal=tlBump(normal,vViewPosition,strand(vRest)*.0026*smoothstep(.0016,.0005,px),faceDirection);`, rough: `roughnessFactor=clamp(roughnessFactor-.12+.25*strand(vRest),.3,1.);` },
    };
    this.add('head', skin(), FR.skin, 'pos'); this.add('arms', skin(), FR.skin); this.add('legs', skin(), { ...FR.skin, map: FR.skin.map + 'diffuseColor.rgb*=1.09;' });
    this.add('eyes', std({ roughness: .12, map: this.eyeAtlas }), FR.eyes);
    this.add('brows', std({ roughness: .9, map: this.tex(I.brows), alphaTest: .35, side: 2 }), { map: FR.brow });
    for (const h of ['short01', 'short02', 'short04', 'afro01']) this.add('hair_' + h, std({ roughness: h === 'afro01' ? .95 : .62, map: this.tex(I['hair_' + h]), alphaTest: .42, side: 2 }), { ...FR.hair, map: FR.hair.map.replaceAll('HAIR', h === 'afro01' ? '0.' : '1.') });
    const jerseyFrag = `
      vec2 k=vec2(vExt.x/.62+.5,1.0-(vExt.y-.93)/.62); float kit=floor(vInf2.x+.5); float back=vExt.z<0.?1.:0.; float slv=smoothstep(.42,.5,vExt.w);
      vec2 cell=vec2((clamp(k.x,.004,.996)+back)*.5,(clamp(k.y,.004,.996)+kit)/5.0);
      vec4 kc=textureGrad(kitTex,cell,dFdx(k)*vec2(.5,.2),dFdy(k)*vec2(.5,.2)); vec4 sc=texture2D(kitTex,vec2((clamp((abs(vExt.x)-.17)/.2,.01,.99)*.12+.44+back*.0)*.5,(.03+kit)/5.0));
      vec3 col=mix(kc.rgb,texelFetch(infoTex,ivec2(4,int(vPid+.5)),0).rgb,slv);
      float cuff=smoothstep(.775,.785,vExt.w*0.+clamp((abs(vExt.x)-.19)/.12,0.,1.)); col=mix(col,texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb,cuff*slv);
      col=mix(col,texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb,smoothstep(-.28,-.34,vExt.w));
      if(slv<.5){ vec2 pc=back>.5?vec2(1.-k.x,k.y):vec2(k.x,k.y);
        vec2 pu=back>.5?(pc-vec2(.2,.17))/vec2(.6,.56):(pc-vec2(.44,.60))/vec2(.12,.12); 
        if(pu.x>0.&&pu.x<1.&&pu.y>0.&&pu.y<1.){ if(back<.5)pu=vec2(pu.x*.6+.2,.36+pu.y*.62); float pn=floor(vPid+.5); vec2 cc=vec2(mod(pn,6.),floor(pn/6.)); vec4 pl=texture2D(plateTex,(pu+cc)/vec2(6.,4.)); col=mix(col,pl.rgb/max(pl.a,.01),pl.a);} }
      diffuseColor.rgb=pow(col,vec3(1.)); diffuseColor.rgb*=mix(1.,texture2D(aoT,vec2(vMapUv.x,1.-vMapUv.y)).r,.75); { float fo=folds(vRest,vPid,uTime,vInf3.y); diffuseColor.rgb*=.955+.07*fo; }`;
    this.clothN = this.tex(I.cloth_n, false); this.aoT = this.tex(I.cloth_ao, false);
    const cloth = (o = {}) => { const m = new THREE.MeshPhysicalMaterial(Object.assign({ roughness: .78, metalness: 0, sheen: .35, sheenRoughness: .5, sheenColor: new THREE.Color(.25, .25, .28), envMapIntensity: .7, map: this.white, normalMap: this.clothN, normalScale: new THREE.Vector2(1.5, -1.5), side: 2 }, o)); return m; };
    this.add('jersey', cloth(), { map: jerseyFrag, ao: 1, move: `tlP+=tlN*(.002+.0055*smoothstep(1.16,1.02,tlP.y));` + SWAY('smoothstep(1.32,.98,tlP.y)+.6*smoothstep(.2,.3,abs(tlP.x))'), bump: `float fo=folds(vRest,vPid,uTime,vInf3.y); float lo=.35+.65*smoothstep(1.36,1.08,vRest.y)+.4*smoothstep(.15,.2,abs(vRest.x)); float kn=(sin(vRest.x*2400.)*sin(vRest.y*2400.+vRest.z*1200.))*.00010*smoothstep(.0011,.0004,px); normal=tlBump(normal,vViewPosition,fo*.0062*lo*smoothstep(.02,.004,px)+kn,faceDirection);` });
    this.add('shorts', cloth(), { map: `vec4 a=texelFetch(infoTex,ivec2(6,int(vPid+.5)),0); vec3 col=a.rgb; float st=smoothstep(.018,.012,abs(abs(vExt.x)-.205)*1.)*0.; col=mix(col,texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb,smoothstep(.93,.95,vExt.w)); diffuseColor.rgb=col*mix(1.,texture2D(aoT,vec2(vMapUv.x,1.-vMapUv.y)).r,.8); { float fo=folds(vRest,vPid,uTime,vInf3.y); diffuseColor.rgb*=.955+.07*fo; }`, ao: 1, move: SWAY('1.5*smoothstep(.95,.70,tlP.y)'), bump: `float fo=folds(vRest,vPid,uTime,vInf3.y); float kn=(sin(vRest.x*2400.)*sin(vRest.y*2400.+vRest.z*1200.))*.00010*smoothstep(.0011,.0004,px); normal=tlBump(normal,vViewPosition,fo*.0065*smoothstep(.02,.004,px)+kn,faceDirection);` });
    this.add('socks', std({ roughness: .9, map: this.white, side: 2 }), { map: `vec3 col=texelFetch(infoTex,ivec2(7,int(vPid+.5)),0).rgb; vec3 tr=texelFetch(infoTex,ivec2(5,int(vPid+.5)),0).rgb; float b=smoothstep(.215,.21,vExt.x); col=mix(col,tr,b); float px0=fwidth(vExt.x); col*=1.-.14*smoothstep(.012,.004,px0)*(.5-.5*sin(vExt.x*420.)); diffuseColor.rgb=col*(.9+.16*n3(vRest*60.));`, bump: `normal=tlBump(normal,vViewPosition,(sin(atan(vRest.x-.17*sign(vRest.x),vRest.z)*46.)*.0004+sin(vRest.y*900.)*.0002)*smoothstep(.002,.0006,px)+n3(vRest*vec3(20.,34.,20.))*.004*smoothstep(.02,.004,px),faceDirection);` });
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
      uniform highp sampler2D boneTex; uniform highp sampler2D infoTex; varying vec4 vInf0; varying vec4 vInf1; varying vec4 vInf2; varying vec4 vInf3; varying float vPid; varying vec3 vRest; uniform float uTime;
      mat4 tlB(float b){ int x=int(b+.5)*3; int y=int(pid+.5); vec4 a=texelFetch(boneTex,ivec2(x,y),0),c=texelFetch(boneTex,ivec2(x+1,y),0),d=texelFetch(boneTex,ivec2(x+2,y),0); return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.); }
      mat4 tlSkin(){ return tlB(ji.x)*jw.x+tlB(ji.y)*jw.y+tlB(ji.z)*jw.z+tlB(ji.w)*jw.w; }`);
    const fetch = alt ? `float hv=texelFetch(infoTex,ivec2(3,int(pid+.5)),0).x; int ai=int(vid+.5)+int(hv+.5)*${m.n}; vec4 av=texelFetch(altTex,ivec2(ai%2048,ai/2048),0); tlP=av.xyz; float an=av.w; tlN=vec3(floor(an/65536.),floor(mod(an,65536.)/256.),mod(an,256.))/127.5-1.;` : '';
    const pre = `mat4 tlM=tlSkin(); vec3 tlP=position; vec3 tlN=normal; ${fetch} int pi=int(pid+.5); vPid=pid; vInf0=texelFetch(infoTex,ivec2(0,pi),0); vInf1=texelFetch(infoTex,ivec2(1,pi),0); vInf2=texelFetch(infoTex,ivec2(2,pi),0); vInf3=texelFetch(infoTex,ivec2(3,pi),0); ${X ? 'vExt=ext;' : ''} vRest=tlP; ${fr.move || ''}`;
    if (sh.vertexShader.includes('#include <beginnormal_vertex>') && !depth) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', pre + ' vec3 objectNormal=normalize(mat3(tlM)*tlN);').replace('#include <begin_vertex>', 'vec3 transformed=(tlM*vec4(tlP,1.)).xyz;');
    else sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', pre + ' vec3 transformed=(tlM*vec4(tlP,1.)).xyz;');
    if (depth) { sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', '#ifdef USE_MAP\n diffuseColor.a*=texture2D(map,vec2(vMapUv.x,1.-vMapUv.y)).a;\n#endif'); return; }
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
      ${X ? 'varying vec4 vExt;' : ''} varying vec4 vInf0; varying vec4 vInf1; varying vec4 vInf2; varying vec4 vInf3; varying float vPid; uniform highp sampler2D infoTex; uniform sampler2D kitTex; uniform sampler2D plateTex; uniform sampler2D aoT; varying vec3 vRest; uniform float uTime; ${NOISE}`)
      .replace('#include <map_fragment>', fr.map);
    const bump = fr.bump ? `{ float px=length(fwidth(vRest)); ${fr.bump} }` : ''; if (!fr.ao && bump) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + bump);
    if (fr.rough) sh.fragmentShader = sh.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n{' + fr.rough + '}');
    if (fr.ao) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', `vec3 mapN=texture2D(normalMap,vec2(vNormalMapUv.x,1.-vNormalMapUv.y)).xyz*2.-1.; mapN.xy*=normalScale; normal=normalize(tbn*mapN); ${bump}`);
    if (fr.sss) sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { float w=1.-abs(dot(normal,normalize(vViewPosition))); reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.13,.034,.018)*(.3+w); reflectedLight.indirectSpecular*=1.+.8*w; reflectedLight.indirectDiffuse*=vec3(1.06,1.0,.98); }`);
  }
  // --- who's playing ----------------------------------------------------------------------
  setPlayers(list, kits) {
    this.players = list; const kg = this.kitCanvas.getContext('2d'), pg = this.plateCanvas.getContext('2d');
    kits.forEach((k, i) => drawKit(kg, k, i, this.kitCanvas)); pg.clearRect(0, 0, 9999, 9999);
    const col = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
    list.forEach((p, i) => {
      const k = kits[p.kit], a = p.look, I = this.info, o = i * 32, put = (s, ...v) => { for (let j = 0; j < 4; j++) I[o + s * 4 + j] = v[j] || 0; };
      put(0, ...a.tint, a.skin); const hs = [...(p.name || 'x')].reduce((u, c) => (u * 31 + c.charCodeAt(0)) >>> 0, p.num || 7) % 97 / 97; put(1, ...col(a.hair), Math.max(0, hs * 1.25 - .35)); const b = col(a.boots).map(v => Math.min(.98, v)); put(2, p.kit, ...b); put(3, a.head, 0, a.eye, a.hairStyle ? .88 : hs * .75);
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
    this.boneTex.needsUpdate = true; this.infoTex.needsUpdate = true;
  }
}
