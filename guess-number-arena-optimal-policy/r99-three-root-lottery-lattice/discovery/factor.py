import json,random,math,time
from fractions import Fraction as F
from collections import Counter,defaultdict
from pathlib import Path as P
import numpy as np,scipy.sparse as sp, scipy.optimize as so
g=json.load(open('par/discovery/menu.json'))
C=defaultdict(dict)
for l in open('allcells.tsv'):
 m,x,q=l.split();C[int(m)][int(x)]=q
T=[(j,m,z) for j,(q,(p,mm,arr))in enumerate(g['roots'].items())for m in mm if m in C for z in C[m]];Z=len(T);M=sorted(set(m for j,m,z in T));N=len(T)
# loss rows and root cell balance, then sum root total =35
A=[[int(z>>i&1)for j,m,z in T] for i in range(12,45)]
for j in range(2):
 mm=sorted(set(m for k,m,z in T if k==j));assert len(mm)==2;A.append([int(m==mm[0])-int(m==mm[1])for k,m,z in T])
rep=[min(m for k,m,z in T if k==j)for j in range(3)]
A.append([m==rep[j] for j,m,z in T]);y=np.array([9]*33+[0,0,35]);A=sp.csc_matrix(np.array(A,dtype=float));r=random.Random(199935)
def couple(dd):
 out=[]
 for j in range(3):
  cc={m:[(l,n)for (k,b,l),n in dd.items()if k==j and m==b]for m in M if any(k==j and m==b for k,b,_ in dd)}
  if len(cc)==1:
   out.extend([[l,j,n]for l,n in next(iter(cc.values()))]);continue
  u,v=cc.values();bests=None
  for it in range(100):
   a=[[s,n]for s,n in u];b=[[s,n]for s,n in v];h=[]
   while a:
    cand=[(i,k)for i,(s,n)in enumerate(a)for k,(t,w)in enumerate(b)if n==w]
    if cand:i,k=r.choice(cand)
    else:i=r.randrange(len(a));k=r.randrange(len(b))
    p,n=a[i];q,w=b[k];f=min(n,w);h.append([p|q,j,f]);a[i][1]-=f;b[k][1]-=f
    if not a[i][1]:a.pop(i)
    if not b[k][1]:b.pop(k)
   if bests is None or len(h)<len(bests):bests=h
  out+=bests
 assert sum(z[-1]for z in out)==35 and all(sum(n for m,j,n in out if (m>>i)&1)==9 for i in range(12,45))
 return out
best=json.load(open('seed35.json'));bs=len(best);pool=set()
for it in range(18):
 for mask,j,_ in best:
  for k,m,z in T:
   if j==k and z==mask&m:pool.add((k,m,z))
 ix=[i for i,rec in enumerate(T)if rec in pool or r.random()<.21];k=len(ix);I=sp.eye(k,format='csc');B=A[:,ix]
 V=sp.vstack([sp.hstack([B,B*0]),sp.hstack([I,-9*I])],format='csc')
 s=so.milp(np.r_[np.zeros(k),[.75+.5*r.random()for i in ix]],integrality=np.ones(2*k),bounds=so.Bounds(np.zeros(2*k),np.r_[np.full(k,9),np.ones(k)]),constraints=so.LinearConstraint(V,np.r_[y,np.full(k,-np.inf)],np.r_[y,np.zeros(k)]),options={'time_limit':4,'threads':1,'mip_rel_gap':.2})
 if s.x is None:print(it,'no',flush=True);continue
 d={T[ix[i]]:int(round(w))for i,w in enumerate(s.x[:k]) if w>0.5};sol=couple(d);print(it,len(d),len(sol),s.fun,flush=True)
 if len(sol)<bs:best=sol;bs=len(sol);P('factor35.json').write_text(json.dumps(best));print('improved',bs,flush=True)
 pool.update(r.sample(list(d),min(10,len(d))))
