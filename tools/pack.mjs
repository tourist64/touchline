// Quantise the meshes, add LODs and join everything into one file.
import fs from 'fs'; import {npz} from './npz.mjs'; import {MeshoptSimplifier as S} from 'meshoptimizer';
await S.ready; const I=process.argv[2],O=process.argv[3]; const head={mesh:{},img:{}}; const bufs=[]; let off=0;
function add(a){const b=Buffer.from(a.buffer,a.byteOffset,a.byteLength);const pad=(4-off%4)%4;if(pad){bufs.push(Buffer.alloc(pad));off+=pad}const o=off;bufs.push(b);off+=b.length;return [o,b.length]}
const RATIO={head:[.45,.14],arms:[.3,.08],gloves:[.4,.1],jersey:[.5,.16],shorts:[.8,.35],socks:[.4,.12],boots:[.45,.12],legs:[.7,.3],eyes:[1,.4],brows:[1,1],hair_short01:[1,.6],hair_short02:[.6,.3],hair_short04:[1,.8],hair_afro01:[1,.6]};
for(const f of fs.readdirSync(I).filter(f=>f.endsWith('.npz')).sort()){
 const n=f.slice(0,-4),m=npz(I+'/'+f),nv=m.pos.shape[0],q={n:nv};
 const Q=(p)=>{const r=new Int16Array(p.length);for(let i=0;i<p.length;i++)r[i]=Math.round(p[i]*15000);return add(r)}; const N8=(p)=>{const r=new Int8Array(p.length/3*4);for(let i=0;i<p.length/3;i++)for(let k=0;k<3;k++)r[i*4+k]=Math.round(p[i*3+k]*127);return add(r)};
 if(m.alt){q.pos=Q(m.alt.data);q.nrm=N8(m.altn.data);q.alts=m.alt.shape[0]}else{q.pos=Q(m.pos.data);q.nrm=N8(m.nrm.data);q.alts=1}
 q.uv=add(Float32Array.from(m.uv.data)); q.ji=add(m.ji.data);
 const w=new Uint8Array(m.jw.data.length);for(let i=0;i<nv;i++){let s=0;for(let k=1;k<4;k++){w[i*4+k]=Math.round(m.jw.data[i*4+k]*255);s+=w[i*4+k]}w[i*4]=255-s}q.jw=add(w);
 if(m.ext)q.ext=add(Float32Array.from(m.ext.data));
 const src=m.idx.data;q.lod=[];
 const at=new Float32Array(nv*3);at.set(m.nrm.data);
 for(const r of [1,...RATIO[n]]){let ix=src;if(r<1){ix=S.simplifyWithAttributes(src,Float32Array.from(m.pos.data),3,at,3,[.4,.4,.4],null,Math.floor(src.length*r/3)*3,.08,[])[0]}
  q.lod.push([...add(Uint16Array.from(ix)),ix.length])}
 console.log(n,nv,q.lod.map(l=>l[2]/3).join('/'));head.mesh[n]=q}
for(const f of fs.readdirSync(I).filter(f=>f.endsWith('.webp')).sort())head.img[f.slice(0,-5)]=add(new Uint8Array(fs.readFileSync(I+'/'+f)));
head.rig=JSON.parse(fs.readFileSync(I+'/rig.json'));head.anim=JSON.parse(fs.readFileSync(I+'/anim.json'));head.animBin=add(new Uint8Array(fs.readFileSync(I+'/anim.bin')));
const h=Buffer.from(JSON.stringify(head));const hp=Buffer.alloc((4-(h.length+8)%4)%4,32);const p=Buffer.alloc(8);p.write('TLPK');p.writeUInt32LE(h.length+hp.length,4);
fs.writeFileSync(O,Buffer.concat([p,h,hp,...bufs]));console.log((fs.statSync(O).size/1e6).toFixed(2),'MB');
