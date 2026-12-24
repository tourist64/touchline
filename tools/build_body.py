import sys,os; sys.path.insert(0,os.path.dirname(__file__))
from mh import *
import random
from PIL import Image
OUT=sys.argv[1]; os.makedirs(OUT,exist_ok=True)
M='macrodetails/'
def base(mus=.55,race=(1,0,0),ideal=.6,h=.35):
    d={}
    for r,w in zip(('caucasian','african','asian'),race): d[M+r+'-male-young']=w
    for m,w in(('maxmuscle',mus),('averagemuscle',1-mus)):
        d[f'{M}universal-male-young-{m}-averageweight']=w*.55
        d[f'{M}universal-male-young-{m}-minweight']=w*.45
        d[f'{M}proportions/male-young-{m}-averageweight-idealproportions']=w*ideal
        d[f'{M}height/male-young-{m}-averageweight-maxheight']=w*h
    return d
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
BASE=morph(base(race=(.5,.4,.1)))
# ---- face variants -------------------------------------------------------
FACE=[k for k in TI if k.split('/')[0] in('nose','chin','cheek','mouth','eyes','forehead','head','eyebrows','ears','neck') and not any(s in k for s in('age','-in','bag'))]
rng=random.Random(27)
RACES=[(1,0,0),(1,0,0),(.85,.15,0),(0,1,0),(0,1,0),(.35,.65,0),(0,0,1),(.5,.1,.4)]
SKINS=[0,1,1,2,2,2,3,1]
heads=[]
for i,r in enumerate(RACES):
    d=base(race=r)
    ks=sorted(FACE); rng.shuffle(ks); seen=set(); n=0
    for k in ks:
        stem=k.rsplit('-',1)[0]
        if stem in seen or k.startswith('head/head-age') or 'fat' in k: continue
        seen.add(stem); a=.42 if k.split('/')[0]in('nose','chin','cheek','mouth') else .22
        d[k]=rng.uniform(.1,1)*a; n+=1
        if n>=22: break
    H=morph(d)
    # line the head up on the shared body at the neck
    f=ss(5.5,6.3,V0[:,1])[:,None]
    off=(joint(BASE,'joint-neck')-joint(H,'joint-neck'))
    heads.append(BASE*(1-f)+(H+off)*f)
# ---- skeleton ------------------------------------------------------------
B=['hips','spine','chest','neck','head']
par={'hips':-1,'spine':0,'chest':1,'neck':2,'head':3}
def J_(n): return joint(BASE,'joint-'+n)
jp={'hips':J_('pelvis'),'spine':J_('spine-4'),'chest':J_('spine-2'),'neck':J_('neck'),'head':J_('head')}
jp['hips']=(J_('l-upper-leg')+J_('r-upper-leg'))/2+[0,.35,0]
mp={'root':'hips','pelvis.L':'hips','pelvis.R':'hips','spine05':'spine','spine04':'spine','spine03':'chest','spine02':'chest','spine01':'chest','breast.L':'chest','breast.R':'chest','neck01':'neck','neck02':'neck','neck03':'neck','head':'head'}
for s,l in(('l','L'),('r','R')):
    for n,j,p in(('clav','clavicle','chest'),('uarm','shoulder','clav'),('farm','elbow','uarm'),('hand','hand','farm'),('thigh','upper-leg','hips'),('shin','knee','thigh'),('foot','ankle','shin'),('toe','foot-1','foot')):
        nm=n+l; B.append(nm); jp[nm]=J_(f'{s}-{j}'); par[nm]=B.index(p if p in('chest','hips') else p+l)
    for a,b in(('clavicle','clav'),('shoulder01','clav'),('upperarm01','uarm'),('upperarm02','uarm'),('lowerarm01','farm'),('lowerarm02','farm'),('wrist','hand'),('upperleg01','thigh'),('upperleg02','thigh'),('lowerleg01','shin'),('lowerleg02','shin'),('foot','foot')): mp[f'{a}.{l}']=b+l
def mapb(n):
    n=n.replace('____head','')
    if n in mp: return B.index(mp[n])
    s=n[-1] if n[-2:-1]=='.' else ''
    if n.startswith(('metacarpal','finger')): return B.index('hand'+s)
    if n.startswith('toe'): return B.index('toe'+s)
    return B.index('head')
BM=np.array([mapb(n) for n in BN])
def dense(SI,SW):
    W=np.zeros((len(SI),len(B)),np.float32)
    for k in range(4): np.add.at(W,(np.arange(len(SI)),BM[SI[:,k]]),SW[:,k])
    s=W.sum(1,keepdims=True); W/=np.maximum(s,1e-6); return W
W=dense(SI,SW)
# ---- relaxed fingers (curl), done with the original finger bones ---------
def curl(V):
    V=V.copy()
    for s,l in(('l','L'),('r','R')):
        base_=V.copy()
        pk=joint(V,f'joint-{s}-finger-2-1')-joint(V,f'joint-{s}-finger-5-1')
        for f in range(2,6):
            js=[joint(V,f'joint-{s}-finger-{f}-{k}') for k in(1,2,3,4)]
            ax=pk/np.linalg.norm(pk); d=js[1]-js[0]
            # curl towards the palm (thumb side)
            palm=np.cross(ax,d); th=joint(V,f'joint-{s}-finger-1-4')-js[0]
            sg=1 if np.dot(palm,th)>0 else -1
            for k,a in((3,.35),(2,.55),(1,.30+.06*f)):
                ids=[i for i,n in enumerate(BN) if any(n.replace('____head','')==f'finger{f}-{q}.{l}' for q in range(k,4))]
                w=np.where(np.isin(SI,ids),SW,0).sum(1)[:,None]
                c=js[k-1]; r=V-c; t=sg*a
                rot=r*np.cos(t)+np.cross(ax,r)*np.sin(t)+ax*(r@ax)[:,None]*(1-np.cos(t))
                V=V*(1-w)+(c+rot)*w
    return V
BASE=curl(BASE)
# ---- mesh helpers ---------------------------------------------------------
S=1.80/(BASE[QM==0 if False else np.unique(Q[QM==0])][:,1].max()-BASE[np.unique(Q[QM==0])][:,1].min())
Y0=BASE[np.unique(Q[QM==0])][:,1].min()
def T(v): v=v.copy(); v[:,1]-=Y0; return v*S
def normals(V,Q):
    n=np.zeros_like(V); 
    fn=np.cross(V[Q[:,2]]-V[Q[:,0]],V[Q[:,3]]-V[Q[:,1]])
    for k in range(4): np.add.at(n,Q[:,k],fn)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
def smooth(V,Q,it,lam=.5,fix=None):
    n=len(V); a=np.r_[Q[:,0],Q[:,1],Q[:,2],Q[:,3]]; b=np.r_[Q[:,1],Q[:,2],Q[:,3],Q[:,0]]
    for _ in range(it):
        s=np.zeros_like(V); c=np.zeros((n,1)); np.add.at(s,a,V[b]); np.add.at(c,a,1); np.add.at(s,b,V[a]); np.add.at(c,b,1)
        m=np.where(c>0,s/np.maximum(c,1),V); w=lam*np.ones((n,1)); 
        if fix is not None: w[fix]=0
        V=V*(1-w)+m*w
    return V
def emit(name,V,Q,QU,UVa,W,extra=None,Vn=None,alts=None):
    """unweld on uv, triangulate, top-4 weights"""
    N=normals(V if Vn is None else Vn,Q)
    key={}; idx=[]; vi=[]; ui=[]
    for q,u in zip(Q,QU):
        r=[]
        for a,b in zip(q,u):
            k=(a,b)
            if k not in key: key[k]=len(vi); vi.append(a); ui.append(b)
            r.append(key[k])
        idx+=[(r[0],r[1],r[2])]
        if r[3]!=r[0]: idx+=[(r[0],r[2],r[3])]
    vi=np.array(vi); ui=np.array(ui)
    o=np.argsort(-W[vi],1)[:,:4]; w=np.take_along_axis(W[vi],o,1); w/=w.sum(1,keepdims=True)
    d=dict(pos=T(V)[vi],nrm=N[vi],uv=UVa[ui],ji=o.astype(np.uint8),jw=w.astype(np.float32),idx=np.array(idx,np.uint32))
    if extra is not None: d['ext']=extra[vi].astype(np.float32)
    if alts is not None:
        d['alt']=np.stack([T(a)[vi] for a in alts]); d['altn']=np.stack([normals(a,Q)[vi] for a in alts])
    np.savez(f'{OUT}/{name}.npz',**d); print(name,len(vi),'v',len(idx),'t')
body=Q[QM==0]; bodyU=QUV[QM==0]
def bw(n): return W[:,B.index(n)]
def along(V,a,b):
    p,q=jp[a],jp[b]; d=q-p; return ((V-p)@d)/(d@d)
aL=np.where(BASE[:,0]>0,along(BASE,'uarmL','farmL'),along(BASE,'uarmR','farmR'))
lL=np.where(BASE[:,0]>0,along(BASE,'thighL','shinL'),along(BASE,'thighR','shinR'))
sL=np.where(BASE[:,0]>0,along(BASE,'shinL','footL'),along(BASE,'shinR','footR'))
armw=sum(W[:,B.index(n+s)] for n in('uarm','farm','hand') for s in'LR')
legw=sum(W[:,B.index(n+s)] for n in('thigh','shin','foot','toe') for s in'LR')
headw=bw('head')+bw('neck')
# --- skin body: forearms+hands, knees; head separate
arm=(armw>.5)&(aL>.42); thigh=(legw>.5)&(lL>.42)&(sL<.30)
kA=arm[body].all(1); kL=thigh[body].all(1)
kH=(BASE[body][:,:,1]>5.35).all(1)&(np.abs(BASE[body][:,:,0])<1.25).all(1)&~kA
emit('arms',BASE,body[kA],bodyU[kA],UV,W); emit('legs',BASE,body[kL],bodyU[kL],UV,W)
emit('head',heads[0],body[kH],bodyU[kH],UV,W,alts=heads)
# gloves: hands blown up a little
hv=(bw('handL')+bw('handR')>.5); kG=hv[body].any(1)
N0=normals(BASE,body); G=smooth(BASE+N0*.11,body,2,.4); emit('gloves',G,body[kG],bodyU[kG],UV,W)
# --- eyes
E=Proxy('eyes/Low-Poly/Low-Poly.json'); ev=[E.fit(h) for h in heads]; EW=dense(E.SI,E.SW); emit('eyes',ev[0],E.Q,E.QUV,E.UV,EW,alts=ev)
E=Proxy('eyebrows/eyebrow001/eyebrow001.json'); ev=[E.fit(h) for h in heads]; emit('brows',ev[0],E.Q,E.QUV,E.UV,dense(E.SI,E.SW),alts=ev)
for h in('short01','short02','short04','afro01'):
    E=Proxy(f'hair/{h}/{h}.json'); ev=[E.fit(x) for x in heads]; emit('hair_'+h,ev[0],E.Q,E.QUV,E.UV,dense(E.SI,E.SW),alts=ev)
# --- jersey (t-shirt part of the suit)
P=Proxy('clothes/male_casualsuit06/male_casualsuit06.json'); PV=P.fit(BASE); PW=dense(P.SI,P.SW)
import scipy.sparse as sp, scipy.sparse.csgraph as cg
def comps(P):
    n=len(P.r); a=np.r_[P.Q[:,0],P.Q[:,1],P.Q[:,2]]; b=np.r_[P.Q[:,1],P.Q[:,2],P.Q[:,3]]
    return cg.connected_components(sp.coo_matrix((np.ones(len(a)),(a,b)),(n,n)),directed=False)[1]
lab=comps(P); top=lab==np.argmax(np.bincount(lab)); kq=top[P.Q[:,0]]
JV=PV.copy(); jn=normals(PV,P.Q[kq])
hipy=jp['hips'][1]
aw0=PW[:,[B.index(x) for x in('uarmL','uarmR','farmL','farmR','clavL','clavR')]].sum(1)
JV=JV+jn*(.03+.07*ss(3.6,1.2,PV[:,1])*(np.abs(PV[:,0])<2.0)-.055*aw0)[:,None]*top[:,None]
for sd in 'LR':  # less padded shoulders: pull cloth above and outside the joint back towards it
    j=jp['uarm'+sd]; g=np.sign(j[0]); d=JV-j; k=np.exp(-(d**2).sum(-1)/1.6)*top; o=np.maximum(0,d@np.array([g*.75,.66,0])); JV=JV-(np.array([g*.75,.66,0])[None]*(o*.42*k)[:,None])
ext=np.zeros((len(PV),4)); c=T(PV); cz=np.interp(PV[:,1],[1,3,5.2,6],[.05,.15,.05,-.1])*S
ext[:,0]=c[:,0]; ext[:,1]=c[:,1]; ext[:,2]=np.where(jn[:,2]>0,1,-1); aw=PW[:,[B.index(x) for x in('uarmL','uarmR','farmL','farmR')]].sum(1); 
from collections import Counter
ec=Counter(tuple(sorted((q[k],q[(k+1)%4]))) for q in P.Q[kq] for k in range(4)); bv=np.unique([v for e_,n_ in ec.items() if n_==1 for v in e_]); nb_=bv[(PV[bv][:,1]>5.2)&(np.abs(PV[bv][:,0])<1.1)]
dn=np.sqrt(((PV[:,None]-PV[nb_][None])**2).sum(-1)).min(1)*S; ext[:,3]=aw-np.clip(1-dn/.034,0,1)*(aw<.2)
emit('jersey',JV,P.Q[kq],P.QUV[kq],P.UV,PW,ext)
# --- shorts from the trousers
leg=~top; V=PV.copy(); s=np.where(V[:,0]>=0,1,-1)
def ax(V):
    o=np.zeros_like(V); t=np.zeros(len(V))
    for sg,l in((1,'L'),(-1,'R')):
        m=s==sg; p,q=jp['thigh'+l],jp['shin'+l]; d=q-p; t_=((V-p)@d)/(d@d); o[m]=(p+t_[:,None]*d)[m]; t[m]=t_[m]
    return o,t
o,t=ax(V); CUT=.70
keep=leg[P.Q].all(1)&(t[P.Q].min(1)<CUT)&(PV[P.Q][:,:,1].min(1)>-3.6)
V[leg&(t>CUT)]=(V-(o-0)*0)[leg&(t>CUT)]
o,t=ax(V); d_=np.array([jp['shinL']-jp['thighL'],jp['shinR']-jp['thighR']]); dd=np.where((s>0)[:,None],d_[0],d_[1])
over=np.maximum(t-CUT,0)[:,None]; V=np.where(leg[:,None],V-over*dd,V); o,t=ax(V)
fl=ss(.0,CUT,t)[:,None]; r=V-o; ang=np.arctan2(r[:,2],r[:,0]*s)
rip=1+.045*np.sin(ang*5+s)*fl[:,0]
V=np.where(leg[:,None],o+r*(1.05+.30*fl)*rip[:,None],V)
V[:,1]+=0; V=smooth(V,P.Q[keep],2,.35,fix=np.where(t>CUT-.02)[0])
ext=np.zeros((len(PV),4)); c=T(V); ext[:,0]=c[:,0];ext[:,1]=c[:,1];sn=normals(V,P.Q[keep]);ext[:,2]=np.where(sn[:,2]>0,1,-1);ext[:,3]=np.clip(t/CUT,0,1)
emit('shorts',V,P.Q[keep],P.QUV[keep],P.UV,PW,ext)
# --- socks and boots
sk=(legw>.5)&(sL>.06)&((sL<1.02)|(BASE[:,1]>-7.75))
kS=sk[body].all(1); SV=BASE+N0*(.06+.10*ss(.2,.1,sL)*(sL>.05))[:,None]; SV=smooth(SV,body,2,.4)
dsh=np.where((BASE[:,0]>0)[:,None],jp['footL']-jp['shinL'],jp['footR']-jp['shinR']); SV=SV+np.maximum(0,.135-sL)[:,None]*(sL>0)[:,None]*dsh; ext=np.zeros((len(BASE),4)); ext[:,0]=np.maximum(sL,.135)
emit('socks',SV,body[kS],bodyU[kS],UV,W,ext)
P=Proxy('clothes/shoes05/shoes05.json'); PV=P.fit(BASE); lab=comps(P); big=np.isin(lab,np.where(np.bincount(lab)>400)[0]); kq=big[P.Q[:,0]]
ext=np.zeros((len(PV),4)); ext[:,1]=(PV[:,1]-PV[:,1].min())*S; ext[:,0]=np.abs(PV[:,0]*S); ext[:,2]=PV[:,2]*S
emit('boots',PV,P.Q[kq],P.QUV[kq],P.UV,dense(P.SI,P.SW),ext)
jj=np.array([jp[b] for b in B]); jj=T(jj)
json.dump(dict(bones=B,parent=[int(par[b]) for b in B],pos=jj.round(5).tolist(),skins=SKINS),open(f'{OUT}/rig.json','w'))
for b,p in zip(B,jj): print(b,p.round(3))
def tex(src,dst,sz,q=82):
    im=Image.open(D+src); im=im.convert('RGBA' if im.mode in('RGBA','LA','P') and 'A' in im.convert('RGBA').getbands() and im.convert('RGBA').getextrema()[3][0]<255 else 'RGB').resize((sz,sz),Image.LANCZOS); im.save(f'{OUT}/{dst}.webp',quality=q); print(dst,im.mode,os.path.getsize(f'{OUT}/{dst}.webp'))
for i,s_ in enumerate(['young_caucasian_male/textures/young_lightskinned_male_diffuse.png','young_caucasian_male/textures/young_lightskinned_male_diffuse2.png','young_african_male/textures/young_darkskinned_male_diffuse.png','young_asian_male/textures/young_lightskinned_male_diffuse3.png']): tex('skins/'+s_,f'skin{i}',1024)
for h in('short01','short02','short04','afro01'):
    f=[x for x in os.listdir(D+f'proxies/hair/{h}/textures') if 'diff' in x][0]; tex(f'proxies/hair/{h}/textures/{f}','hair_'+h,512)
tex('proxies/eyebrows/eyebrow001/textures/eyebrow001.png','brows',256); tex('proxies/eyes/Low-Poly/textures/brown_eye.png','eye0',256); tex('proxies/eyes/Low-Poly/textures/blue_eye.png','eye1',256)
tex('proxies/clothes/male_casualsuit06/textures/male_casualsuit06_normal.png','cloth_n',1024,88); tex('proxies/clothes/male_casualsuit06/textures/male_casualsuit06_ao.png','cloth_ao',512)
