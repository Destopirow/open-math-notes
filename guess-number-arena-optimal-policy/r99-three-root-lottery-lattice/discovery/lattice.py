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
def couple(dd,total):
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
 assert sum(z[-1]for z in out)==total and all(sum(n for m,j,n in out if (m>>i)&1)==9*total//35 for i in range(12,45))
 return out

# Generate integer primitive blocks for ALL 20 lattice points at denominator 35 and the odd apex requiring denominator 70.
rows35=[(9+i,18+j,35-9-i-18-j)for j in range(4)for i in range(8-2*j)]
best={};jout=P('lattice.json')
if jout.exists():best=json.loads(jout.read_text())
for phase in range(3):
 for bmass in rows35+[(18,43,9)]:
  key=','.join(map(str,bmass))
  if key in best:continue
  ix=[i for i in range(Z) if phase or r.random()<.55]
  AA=sp.vstack([A[:,ix],sp.csc_matrix([[m==rep[j] and jj==j for jj,m,z in [T[i]for i in ix]]for j in range(2)])],format='csc')
  rr=np.r_[np.full(33,9*sum(bmass)//35),[0,0,sum(bmass),*bmass[:2]]]
  ans=so.milp(np.array([r.random()for i in ix]),integrality=np.ones(len(ix)),bounds=so.Bounds(np.zeros(len(ix)),np.full(len(ix),9*sum(bmass)//35)),constraints=so.LinearConstraint(AA,rr,rr),options={'threads':1,'mip_rel_gap':20,'time_limit':8+6*phase})
  if ans.x is None: print(key, ans.message[:25],flush=True);continue
  d={T[i]:int(round(w))for i,w in zip(ix,ans.x) if w>.5};switch=sum(bmass)
  sol=couple(d,switch);
  assert [sum(w for m,j,w in sol if j==k)for k in range(3)]==list(bmass)
  best[key]=sol;jout.write_text(json.dumps(best,sort_keys=True,separators=(',',':')))
  print(key,len(sol),'done',flush=True)
print('lattice',len(best),flush=True)
