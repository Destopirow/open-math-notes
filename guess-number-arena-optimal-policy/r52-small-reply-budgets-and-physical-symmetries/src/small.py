from tails import discount
from fractions import Fraction as F
from functools import lru_cache
import itertools,random,numpy as np
rng=random.Random(1252);checks=0
for it in range(80):
 n=rng.randint(3,8);target=range(n);weight=[rng.choice([1,1,2]) for _ in target];lens={w:[tuple(rng.randrange(rng.randint(2,5)) for _ in target) for _ in range(rng.randint(1,4))] for w in (1,2,3)}
 F0=(1<<n)-1;D=4;p=np.arange(4*D+1)
 def wt(s):return sum(weight[i] for i in target if s>>i&1)
 def parts(s,a):return tuple(sum((1<<i) for i in target if s>>i&1 and a[i]==r) for r in sorted(set(a)))
 @lru_cache(None)
 def val(s,b,M):
  v=max([0]+[(b+1)*weight[i]-wt(s) for i in target if s>>i&1])
  for w,qs in lens.items():
   fee=1+bool(M>>w&1)
   if fee<=b and s:
    for q in qs:v=max(v,sum(val(g,b-fee,M|1<<w) for g in parts(s,q)))
  return v
 B={}
 book=lambda s:np.array([s.bit_count(),sum(weight[i]==2 and bool(s>>i&1) for i in target),wt(s)])
 for w,qs in lens.items():
  rank=max(len(set(q)) for q in qs);ls=[]
  for q in qs:
   v=np.array([book(g) for g in parts(F0,q)]+[[0]*3]*(rank-len(set(q)))).T
   ls.append(np.sort(v,axis=1).cumsum(axis=1))
  B[w]=np.maximum.reduce(ls)
 @lru_cache(None)
 def cap(b,M):
  z=np.array([1,int(2 in weight),max(weight)])[:,None]*np.maximum(0,D*b-p)
  for w in lens:
   bb=b-1-bool(M>>w&1)
   if bb>=1:
    v=discount(cap(bb,M|1<<w),B[w]);v[2]=np.minimum(v[2],v[0]+v[1]);z=np.maximum(z,v)
  z[2]=np.minimum(z[2],z[0]+z[1]);return z
 for M in range(0,8,2):
  for b in range(1,5):
   C=cap(b,M)
   for s in range(1,1<<n):
    v=(C+book(s)[:,None]*p).min(axis=1);assert D*val(s,b,M)<=min(v[2],v[0]+v[1]);checks+=1
print('all subset/state signed comparisons',checks)
