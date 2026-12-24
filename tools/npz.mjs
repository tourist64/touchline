import fs from 'fs'; import zlib from 'zlib';
export function npz(f){const b=fs.readFileSync(f);const o={};let e=b.length-22;while(b.readUInt32LE(e)!==0x06054b50)e--;let n=b.readUInt16LE(e+10),p=b.readUInt32LE(e+16);
 for(let i=0;i<n;i++){const m=b.readUInt16LE(p+10),cs=b.readUInt32LE(p+20),nl=b.readUInt16LE(p+28),xl=b.readUInt16LE(p+30),cl=b.readUInt16LE(p+32),lo=b.readUInt32LE(p+42);const nm=b.toString('utf8',p+46,p+46+nl);p+=46+nl+xl+cl;
  const ds=lo+30+b.readUInt16LE(lo+26)+b.readUInt16LE(lo+28);let d=b.subarray(ds,ds+cs);if(m===8)d=zlib.inflateRawSync(d);
  const hl=d.readUInt16LE(8),h=d.toString('latin1',10,10+hl),t=/descr': '([^']+)'/.exec(h)[1],s=/shape': \(([^)]*)\)/.exec(h)[1].split(',').filter(x=>x.trim()).map(Number);
  const r=d.subarray(10+hl);const ab=r.buffer.slice(r.byteOffset,r.byteOffset+r.length);const T={'<f4':Float32Array,'<f8':Float64Array,'|u1':Uint8Array,'<u4':Uint32Array}[t];o[nm.replace('.npy','')]={data:new T(ab),shape:s};}
 return o;}
