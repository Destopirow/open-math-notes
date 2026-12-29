"""Subset-uniform recursive excess envelopes using collision-capped physical receipts."""
import numpy as np,itertools,sys,math,json,time
from collections import Counter
from functools import lru_cache
from pathlib import Path
from math import comb
D=4
world=[(s,int(h)) for s,h,*_ in map(str.split,open('work/world.txt'))]
R=[0,2,4,6,9,12,16,20,25,30]
def sigs(w):
 return sorted({tuple(sum(all(m>>k&1 for k in range(i,i+z-1)) for i in range(w-z+1)) for z in range(2,w+1)) for m in range(1<<(w-1))})
def features(W):
 N=len(W);pos={};sub={};seq={}
 for j in range(1,10):
  su=Counter(s[i:i+j] for s in W for i in range(len(s)-j+1));sub[j]=max(su.values(),default=0)
  # unique digits => each sequence appears once per name
  su=Counter(''.join(x) for s in W for x in itertools.combinations(s,j));seq[j]=max(su.values(),default=0)
 for k in range(512):
  ix=[j for j in range(9) if k>>j&1];cs=Counter(''.join(s[j] for j in ix) for s in W if not ix or ix[-1]<len(s));pos[k]=max(cs.values(),default=0)
 return N,pos,sub,seq
def getcaps(fi,w):
 N,pos,sub,seq=fi;sg=sigs(w);red=[min([N]+[(w-k+1)*sub[k]//r for k,r in enumerate(z,2) if r]) for z in sg]
 blue=[min([N]+[comb(w,j)*seq[j]//comb(i,j) for j in range(1,i+1)]) for i in range(w+1)]
 # yellow <= w+1, rough
 out=[red,blue,[N]*(w+1)]
 for c in range(1,w) if w>1 else [0]:
  U=np.zeros((c+1,w-c+1),np.int64)
  for k in range(1<<w):U[(k%(1<<c)).bit_count(),(k>>c).bit_count()]+=pos[k]
  out.append([min(int(U[a,b])//(comb(i,a)*comb(j,b)) for a in range(i+1) for b in range(j+1)) for i in range(c+1) for j in range(w-c+1)])
 return out
class Kernel:
 def __init__(self,T):
  self.tot=[sum(h==v for _,h in T) for v in (1,2)];fs=[features([s for s,z in T if z==h]) for h in (1,2)]
  self.caps=[None]+[[np.array(z,np.int64).T for z in zip(getcaps(fs[0],w),getcaps(fs[1],w))] for w in range(1,10)]
