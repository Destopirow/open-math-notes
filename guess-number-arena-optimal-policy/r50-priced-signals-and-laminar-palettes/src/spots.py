"""Evaluate every recorded maximizing word literally; cross-check full small grids."""
import numpy as np
from base import *
from redprice import Tlab
from pathlib import Path
from functools import lru_cache
names=[t for t,_,_ in S]
word=np.array([[ord(c)-48 for c in t[:7]] for t in names],dtype=np.int8)
typ=np.array([w-1 for _,w,_ in S],dtype=np.int32)
order=np.array([Tlab(t,'058') for t in names])
checks=0;grids=0
for w in range(1,8):
 N=np.arange(7027,dtype=np.int64)[:,None];H=np.arange(304,dtype=np.int64)[None,:];K=np.full((7027,304),100000,dtype=np.int64)
 for a,x,y,d in forms(w)[1]: np.minimum(K,(a+x*N+y*H)//d,out=K)
 for label,p,q,which in [(0,19,43,'green-19'),(0,25,54,'green-25')]+[(l,0,0,'058-'+str(l)) for l in (1,2,3)]:
  chosen=(order==label) if label else np.ones(len(names),dtype=bool)
  raw=word[chosen,:w];kind=typ[chosen]
  price=np.maximum.accumulate(np.maximum.accumulate(10*K-p*N-q*H,axis=0),axis=1) if not label else K
  def obsval(c,i):
   z=np.array([int(d) for d in str(i).zfill(w)],dtype=np.int8);eq=(raw==z);l=eq[:,:c].sum(1);r=eq[:,c:].sum(1);n=(c+1)*(w-c+1);y=l*(w-c+1)+r
   g=np.bincount(kind*n+y,minlength=2*n)
   return int(price[g[:n],g[n:]].sum())
  for line in Path('cert/'+which+'.txt').read_text().splitlines():
   width,c,x,v=map(int,line.split())
   if width!=w:continue
   assert obsval(c,x)==v,(which,width,c,x,v);checks+=1
   if w<=2:
    assert max(obsval(c,i) for i in range(10**w))==v;grids+=1
print('independent literal stored joint maxima',checks,'complete small grids',grids)
