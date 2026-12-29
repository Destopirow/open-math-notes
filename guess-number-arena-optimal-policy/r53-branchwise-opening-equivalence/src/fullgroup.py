"""Intrinsic posterior and physical experiment symmetries; exact finite color refinement."""
import sys,json,itertools,collections,math
from pathlib import Path
import numpy as np
ROOT=Path(__file__).resolve().parents[1]
W=json.loads((ROOT/'inputs/names.json').read_text())
N=len(W); weight=np.array([math.factorial(9-len(t)) for t in W],dtype='i4')
chars=np.array([list(t.ljust(9,'x')) for t in W]); pos=np.array([[t.find(str(a)) for a in range(10)] for t in W],dtype='int8')
def canon(row):
    a=np.asarray(row,dtype='int16')
    uniq,ind,inv=np.unique(a,return_index=True,return_inverse=True)
    m=len(uniq); code=np.argsort(np.argsort(ind))
    return code[inv].astype('uint8').tobytes()
def bank(width):
    D={}
    for ds in itertools.product(range(10),repeat=width):
        q=''.join(map(str,ds)); pp=pos[:,ds]
        for mode,v in [('Y',(pp>=0).sum(1)),('L',((pp>=0).any(1).astype('i2')+( ((pp[:,0]>=0)&(pp[:,0]<pp[:,-1])) if width==2 else 0))),('R',np.fromiter((q in t for t in W),int) if width==2 else np.zeros(N,dtype='i1'))]:
            D.setdefault(canon(v),[]).append((mode,q))
        hit=(pp==np.arange(width))
        v=hit[:,0] if width==1 else hit[:,0]*2+hit[:,1]
        D.setdefault(canon(v),[]).append(('G',q))
    return D
def parts(D):
    P=[]
    for raw,actions in D.items():
        lab=np.frombuffer(raw,dtype='uint8'); arity=max(raw)+1
        cells=[]; rep=[]
        for i in range(arity):
            m=lab==i;cells.append(int.from_bytes(np.packbits(m,bitorder='little').tobytes(),'little'));rep.append(int(np.flatnonzero(m)[0]))
        P.append((lab,cells,rep,actions))
    return P
def maximal(P):
    idx=sorted(range(len(P)),key=lambda j:-len(P[j][1]));mx=[]
    for j in idx:
        q,c,_,_=P[j]
        for i in mx:
            _,d,reps,_=P[i]
            if len(d)<=len(c):continue
            if all((b&c[q[u]])==b for b,u in zip(d,reps)):break
        else:mx.append(j)
    return [P[i] for i in mx]
def ranks(keys):
    d={}
    return [d.setdefault(k,len(d)) for k in keys]
def cellsplit(X,sc):
    C=[];indices=[]
    for a,cells,reps,acts in X:
        rows=[]; cats=[]
        for k in range(len(cells)):
            ix=np.flatnonzero(a==k);indices.append(ix);cats.append(len(indices)-1)
        C.append(cats)
    prev,inv=np.unique(sc,axis=0,return_inverse=True)
    colors=inv.astype('i4')
    stats=[]
    last=-1
    for turn in range(20):
        # multiset of target colors in each cell. Sort within a partition to forget output labels.
        cs=ranks([tuple(sorted(map(int,colors[ix]))) for ix in indices])
        ps=ranks([(int(w),tuple(sorted(cs[i] for i in cs0))) for w,cs0 in zip(widths,C)])
        cc=ranks([(ps[j],cs[k]) for j,c in enumerate(C) for k in c])
        inc=np.empty((N,len(X)),dtype='int32')
        for j,(a,c,_,_) in enumerate(X):inc[:,j]=np.array(cc[C[j][0]:C[j][-1]+1],dtype='int32')[a]
        inc.sort(1); sig=np.column_stack([colors,inc])
        _,inv,ct=np.unique(sig,axis=0,return_inverse=True,return_counts=True)
        colors=inv.astype('i4')
        stats.append({'pass':turn+1,'name_colors':len(ct),'max_name_color':int(np.max(ct)),'name_sizes':{str(k):v for k,v in sorted(collections.Counter(map(int,ct)).items())},'partition_colors':len(set(ps)),'cell_colors':len(set(cc))})
        if len(ct)==last or len(ct)==N:break
        last=len(ct)
    return colors,stats
def main():
    global widths
    flavor=sys.argv[1] if len(sys.argv)>1 else '12'
    X=[];widths=[];meta={}
    for w in map(int,flavor):
        D=bank(w);p=parts(D);mx=maximal(p)
        meta[w]={'distinct':len(p),'maximal':len(mx),'arities':dict(collections.Counter(len(z[1]) for z in mx))}
        print('bank',w,meta[w],flush=True)
        widths.extend([w]*len(mx));X.extend(mx)
    c,start=cellsplit(X,weight[:,None]);print(start,flush=True)
    # Native involution: exact 1<->2 conjugation of words/guesses, all widths/modes/cuts.
    lookup={t:i for i,t in enumerate(W)};tau=np.array([lookup[t.translate(str.maketrans('12','21'))] for t in W])
    assert sorted(tau)==list(range(N)) and np.all(weight[tau]==weight) and np.all(c[tau]==c)
    sizes=np.bincount(c); candidates=[i for i in range(N) if tau[i]!=i and sizes[c[i]]==2]
    if candidates:
        u=candidates[0];ci,spot=cellsplit(X,np.column_stack([weight,np.arange(N)==u]));print('anchor',u,W[u],W[tau[u]],spot,flush=True)
        print('END',meta,start[-1],spot[-1],flush=True)
    else:u=None;spot=[]
    (Path(sys.argv[2]) if len(sys.argv)>2 else ROOT/('cert/group-'+flavor+'.json')).write_text(json.dumps({'widths':flavor,'bank':meta,'base':start,'anchor':None if u is None else [u,W[u],int(tau[u]),W[tau[u]]],'pointed':spot,'fixed_tau':int(np.sum(tau==np.arange(N)))},indent=2)+'\n')
if __name__=='__main__':main()
