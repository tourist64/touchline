import json,numpy as np
D=__import__('os').environ.get('TL_WORK','work')+'/mh/package/public/data/'
J=json.load(open(D+'models/human_full_size.json'))
_t=sorted(json.load(open(D+'../../src/json/targets/target-list.json'))['targets'])
_b=np.memmap(D+'targets/targets.bin',dtype='<i2',mode='r').reshape(len(_t),-1,3)
TI={x[len('data/targets/'):-len('.target')]:i for i,x in enumerate(_t)}
def tgt(n): return _b[TI[n]].astype(np.float32)/1000
def quads(J):
    f=np.array(J['faces'],dtype=np.int64); out=[]; i=0
    # type 11 = quad+mat+facevertexuv ; type 10 = tri
    nuv=True
    while i<len(f):
        t=f[i]
        if t==11: out.append((f[i+1:i+5],f[i+6:i+10],f[i+5])); i+=10
        elif t==10: out.append((np.r_[f[i+1:i+4],f[i+1]],np.r_[f[i+5:i+8],f[i+5]],f[i+4])); i+=8
        else: raise Exception(t)
    return np.array([o[0] for o in out]),np.array([o[1] for o in out]),np.array([o[2] for o in out])
V0=np.array(J['vertices'],np.float32).reshape(-1,3)
Q,QUV,QM=quads(J); UV=np.array(J['uvs'][0],np.float32).reshape(-1,2)
SI=np.array(J['skinIndices']).reshape(-1,4); SW=np.array(J['skinWeights'],np.float32).reshape(-1,4)
BN=[b['name'] for b in J['bones']]
MN=[m['DbgName'] for m in J['materials']]
def joint(V,name):
    m=MN.index(name); return V[np.unique(Q[QM==m])].mean(0)
def morph(d):
    V=V0.copy()
    for k,w in d.items(): V+=tgt(k)*w
    return V
class Proxy:
    def __init__(s,p):
        d=json.load(open(D+'proxies/'+p)); s.d=d; md=d['metadata']
        s.r=np.array(d['ref_vIdxs']); s.w=np.array(d['weights'],np.float32); s.o=np.array(d['offsets'],np.float32)
        s.Q,s.QUV,s.QM=quads(d); s.UV=np.array(d['uvs'][0],np.float32).reshape(-1,2)
        n=d.get('influencesPerVertex',4); si=np.array(d['skinIndices']).reshape(-1,n); sw=np.array(d['skinWeights'],np.float32).reshape(-1,n)
        s.SI=np.zeros((len(si),4),int); s.SW=np.zeros((len(si),4),np.float32); s.SI[:,:n]=si[:,:4]; s.SW[:,:n]=sw[:,:4]
        s.V0=np.array(d['vertices'],np.float32).reshape(-1,3); s.md={k:v for k,v in md.items() if k not in('offsets','weights','ref_vIdxs')}
    def fit(s,V):
        return (V[s.r]*s.w[:,:,None]).sum(1)+s.o
