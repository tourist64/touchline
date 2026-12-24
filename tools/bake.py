import sys; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from mocap import *
from scipy.spatial.transform import Slerp
F=np.array([0,0,1.])
MIR=[B.index(b[:-1]+('R' if b[-1]=='L' else 'L')) if len(b)>1 and b[-1] in'LR' else B.index(b) for b in B]
def yawof(w): f=w[:,0]@F; return np.unwrap(np.arctan2(f[:,0],f[:,2]))
def ry(a): c,s=np.cos(a),np.sin(a); z=np.zeros_like(a); o=z+1; return np.stack([np.stack([c,z,s],-1),np.stack([z,o,z],-1),np.stack([-s,z,c],-1)],-2)
def heading(w,h,k=9):
    """travel direction for locomotion"""
    v=h[-1]-h[0]; return np.arctan2(v[0],v[2])
def mirror(w,h):
    M=np.diag([-1,1,1.]); return M@w[:,MIR]@M, h*[-1,1,1]
def resamp(w,h,t):
    n=len(w); ti=np.arange(n); out=np.zeros((len(t),len(B),3,3))
    for b in range(len(B)): out[:,b]=Slerp(ti,R.from_matrix(w[:,b]))(t).as_matrix()
    return out,np.stack([np.interp(t,ti,h[:,k]) for k in range(3)],1)
def ground(w,h):
    ps=fk(w,h); lo=ps[:,[B.index(x) for x in('toeL','toeR')],1].min(1); return ps,lo
SOLE=.03
clips={}
def cyc(name,k,a,b,face='travel',N=32,mir=False,pmin=12):
    w,h=retarget('CMU_'+k); w=w[a:b]; h=h[a:b]
    if mir: w,h=mirror(w,h)
    if len(w)<6: raise Exception(k)
    # find the period
    q=np.concatenate([w[:,B.index(x)].reshape(len(w),-1) for x in('thighL','thighR','shinL','shinR','uarmL','uarmR')],1)
    best=None
    for P_ in range(pmin,min(48,len(w)-2)):
        for s in range(0,len(w)-P_):
            e=np.abs(q[s]-q[s+P_]).mean()+ (np.abs(q[s+1]-q[s+P_+1]).mean() if s+P_+1<len(w) else .05)
            if best is None or e<best[0]: best=(e,s,P_)
    e,s,P_=best; per=P_*.03
    v=(h[s+P_]-h[s]); sp=np.hypot(v[0],v[2])/per
    ang=np.arctan2(v[0],v[2]) if face=='travel' else yawof(w)[s:s+P_].mean()
    rot=ry(np.array([-ang]))[0]
    w2=rot@w; h2=h@rot.T
    t=s+np.arange(N)/N*P_
    W2,H2=resamp(w2,h2,t); W3,H3=resamp(w2,h2,np.minimum(t+P_,len(w)-1)); 
    # close the loop by spreading the end mismatch
    We,He=resamp(w2,h2,np.array([s+P_*1.0])); W0,H0=resamp(w2,h2,np.array([s*1.0]))
    for b_ in range(len(B)):
        er=R.from_matrix(W0[0,b_]@We[0,b_].T).as_rotvec()
        for i in range(N): W2[i,b_]=R.from_rotvec(er*(i/N-.5)).as_matrix()@W2[i,b_]
    u=np.arange(N)/N; lin=H0[0]+(He[0]-H0[0])*u[:,None]; hh=H2-lin; hh[:,1]=H2[:,1]-(He[0,1]-H0[0,1])*(u-.5)
    hh[:,[0,2]]-=hh[:,[0,2]].mean(0)
    ps,lo=ground(W2,hh); hh[:,1]-=np.percentile(lo,8)-SOLE*0-.012
    # phase 0 = left foot lowest/most forward contact
    ps,lo=ground(W2,hh); fl=ps[:,B.index('footL')]; fr=ps[:,B.index('footR')]
    c=np.argmax(fl[:,2]-fr[:,2]) if face=='travel' else np.argmax(np.abs(fl[:,0]-fr[:,0])); W2=np.roll(W2,-c,0); hh=np.roll(hh,-c,0)
    clips[name]=dict(w=W2,h=hh,dur=per,loop=True,speed=sp); print(name,k,'period %.2f speed %.2f err %.3f'%(per,sp,e))
def shot(name,k,a,b,face0=True,fps=30,mir=False,rootmotion=False,flat=False):
    w,h=retarget('CMU_'+k); w=w[a:b]; h=h[a:b]
    if mir: w,h=mirror(w,h)
    if face0=='travel': ang=heading(w,h)
    elif face0=='end': ang=yawof(w)[-1]
    else: ang=yawof(w)[0]
    rot=ry(np.array([-ang]))[0]; w=rot@w; h=h@rot.T; h[:,[0,2]]-=h[0,[0,2]]
    if not rootmotion: h[:,[0,2]]=0
    ps,lo=ground(w,h); h[:,1]-=np.percentile(lo,10)-.012
    if flat:  # lying clips: nothing below the ground
        mn=fk(w,h)[:,:,1].min(1); h[:,1]+=np.maximum(0,.05-mn)
    clips[name]=dict(w=w,h=h,dur=len(w)*.03,loop=False,speed=0); print(name,k,len(w),'f hip',h[:,1].min().round(2),h[:,1].max().round(2))
cyc('walk','035_01',0,None); cyc('jog','016_35',0,None); cyc('run','016_45',0,None); cyc('sprint','143_01',0,None,pmin=19)
cyc('back','006_07',96,157,face='body'); cyc('left','006_09',12,81,face='body'); cyc('right','006_09',12,81,face='body',mir=True)
cyc('idle','026_02',100,190,face='body',N=32) if False else shot('idle','040_12',300,400); clips['idle']['loop']=True
shot('stance','143_41',30,130); clips['stance']['loop']=True
shot('head','013_41',24,80); shot('jump','016_03',32,82)
shot('slide','128_09',24,45,face0='travel',flat=True)
shot('getup','139_16',58,124,face0='end',flat=True)
shot('fall','128_10',4,62,face0='travel',flat=True)
shot('volley','090_06',80,150)
shot('fist','124_05',84,150)
shot('cheer','075_15',440,500)
# loops made from non-cyclic clips: ping-pong is done by the player
rig['par']=PAR
out={'bones':B,'clips':{}}; buf=[]; off=0
for n,c in clips.items():
    w=c['w']; N=len(w); loc=np.zeros((N,len(B),4),np.float32)
    for i in range(len(B)):
        r=w[:,i] if PAR[i]<0 else np.transpose(w[:,PAR[i]],(0,2,1))@w[:,i]
        q=R.from_matrix(r).as_quat()
        for k in range(1,N):
            if (q[k]@q[k-1])<0: q[k]*=-1
        loc[:,i]=q
    a=(loc*32767).round().astype('<i2').tobytes(); h=c['h'].astype('<f4').tobytes()
    out['clips'][n]=dict(n=N,dur=round(c['dur'],3),loop=c['loop'],speed=round(float(c['speed']),2),q=off,h=off+len(a)); buf+=[a,h]; off+=len(a)+len(h)
open(TL+'out/anim.bin','wb').write(b''.join(buf)); json.dump(out,open(TL+'out/anim.json','w')); print(off)
