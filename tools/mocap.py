"""CMU motion capture (free for any use) -> world rotation deltas for our skeleton."""
import h5py,numpy as np,json,os,sys,re
from scipy.spatial.transform import Rotation as R
os.environ.setdefault('MUJOCO_GL','disable')
import mujoco
TL=__import__('os').environ.get('TL_WORK','work')+'/'
H=h5py.File(TL+'cmu.h5','r')
rig=json.load(open(TL+'out/rig.json')); B=rig['bones']; P=np.array(rig['pos'])
xml=open(TL+'dl/dm/dm_control/locomotion/walkers/assets/humanoid_CMU_V2019.xml').read()
xml=re.sub(r'<include[^>]*/>','',xml); xml=re.sub(r'<(texture|material)[^>]*/>','',xml); xml=re.sub(r' material="[^"]*"','',xml)
m=mujoco.MjModel.from_xml_string(xml); d=mujoco.MjData(m); mujoco.mj_forward(m,d)
names=[m.body(i).name for i in range(1,m.nbody)]
if __name__=='__main__': print(names)
C2=np.array([[0,1,0],[0,0,1],[1,0,0]],float) # cmu (x fwd, y left, z up) -> ours (z fwd, x left, y up)
MAP={'hips':'root','spine':'lowerback','chest':'thorax','neck':'lowerneck','head':'head'}
for s,l in(('l','L'),('r','R')): MAP.update({'clav'+l:s+'clavicle','uarm'+l:s+'humerus','farm'+l:s+'radius','hand'+l:s+'hand','thigh'+l:s+'femur','shin'+l:s+'tibia','foot'+l:s+'foot','toe'+l:s+'toes'})
ix=[names.index(MAP[b]) for b in B]
restR=np.array([d.xmat[i+1].reshape(3,3) for i in range(len(names))]); restP=np.array([d.xpos[i+1] for i in range(len(names))])
fwd=None
def clip(k):
    w=H[k]['walkers/walker_0']; n=w['position'].shape[1]
    q=w['body_quaternions'][:].reshape(31,4,n) if False else w['body_quaternions'][:].T.reshape(n,31,4)
    p=w['body_positions'][:].T.reshape(n,31,3)
    # stored order: every body but the root (same pose as its hip joint), plus an extra head marker
    o=[0]+[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]+list(range(17,31))
    p=p[:,o]; q=q[:,o]
    return p,q
CH={'uarm':'farm','farm':'hand','thigh':'shin','shin':'foot','foot':'toe'}
# alignment: our rest bone direction -> cmu rest bone direction (in our axes)
def restdir(b):
    c=CH.get(b[:-1]); 
    if not c: return None
    a=ix[B.index(b)]; e=ix[B.index(c+b[-1])]
    return restP[e]-restP[a]
def minrot(a,b):
    a=a/np.linalg.norm(a); b=b/np.linalg.norm(b); v=np.cross(a,b); s=np.linalg.norm(v); c=a@b
    if s<1e-8: return np.eye(3)
    return R.from_rotvec(v/s*np.arctan2(s,c)).as_matrix()
ALIGN=[]
for i,b in enumerate(B):
    r=restdir(b)
    if r is None:
        ALIGN.append(np.eye(3) if not b.startswith('hand') else ALIGN[B.index('farm'+b[-1])]); 
        if b.startswith('toe'): ALIGN[-1]=ALIGN[B.index('foot'+b[-1])]
    else: ALIGN.append(minrot(P[B.index(CH[b[:-1]]+b[-1])]-P[i],r))
ALIGN=np.array(ALIGN)
PAR=rig['parent']
def fk(world,hip):
    n=len(world); pos=np.zeros((n,len(B),3)); pos[:,0]=hip
    for i in range(1,len(B)):
        p=PAR[i]; pos[:,i]=pos[:,p]+np.einsum('nij,j->ni',world[:,p],P[i]-P[p])
    return pos
def retarget(k,a=0,b=None):
    p,q=clip(k); p=p[a:b]; q=q[a:b]; n=len(p)
    Rm=R.from_quat(q.reshape(-1,4)[:,[1,2,3,0]]).as_matrix().reshape(n,31,3,3)
    out=np.zeros((n,len(B),3,3))
    for i,j in enumerate(ix):
        D=np.einsum('nij,jk->nik',Rm[:,j],restR[j].T)      # world delta from rest, cmu axes
        out[:,i]=C2@D@ALIGN[i]
    hip=(C2@p[:,0].T).T
    # leg length ratio
    n_=names.index; lc=np.linalg.norm(p[0,n_('ltibia')]-p[0,n_('lfemur')])+np.linalg.norm(p[0,n_('lfoot')]-p[0,n_('ltibia')])
    lo=np.linalg.norm(P[B.index('shinL')]-P[B.index('thighL')])+np.linalg.norm(P[B.index('footL')]-P[B.index('shinL')])
    hip=hip*lo/lc
    return out,hip
if __name__=='__main__':
    print('cmu rest',{b:np.round(restdir(b),2).tolist() for b in B if restdir(b) is not None and b[-1]=='L'})
    w,h=retarget('CMU_143_01'); ps=fk(w,h); print(ps.shape, 'hip y',h[:,1].min(),h[:,1].max(),'feet min y',ps[:,B.index('footL'),1].min(),ps[:,B.index('toeL'),1].min(), 'travel',(h[-1]-h[0]).round(2))
    p,q=clip('CMU_143_01'); print('src feet min z', p[:,names.index('lfoot'),2].min(), 'hip',p[:,0,2].min(),'left hand side',ps[0,B.index('handL')],ps[0,B.index('hips')])
