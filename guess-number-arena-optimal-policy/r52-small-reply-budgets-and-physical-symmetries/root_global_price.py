"""Recalculate the three book excess bounds from frozen/generated tail caps.
This uses explicit ordered-price DP and independent inventory recursion."""
from pathlib import Path
from functools import lru_cache
import json,numpy as np
p=next(Path('work').glob('cold-*'))
caps=json.loads((p/'caps.json').read_text());D=100
# Only prices <= b*D can have positive excess at balance b; higher prices give zero.
# The global solver's original grid is 0..6D, so preserve it.
grid=np.arange(601,dtype=np.int64)
N=(7329,303,7632)
families={w:[np.array(U,np.int64) for U in caps[w]] for w in range(1,10)}
@lru_cache(None)
def cap(b,used):
 Z=np.stack([np.maximum(0,(b*D-grid)*k) for k in (1,1,2)])
 for w in range(1,10):
  b2=b-1-int(w in used)
  if b2<=0:continue
  base=cap(b2,used|frozenset((w,)))
  for U in families[w]:
   # Working in reversed price order, carry ordered prices forward by prefix minima.
   F=np.zeros_like(base)
   for j in range(U.shape[1]):
    h=U[:,j,None]; x=F+base+h*grid
    F=np.minimum.accumulate(x[:,::-1],axis=1)[:,::-1]-h*grid
   F[2]=np.minimum(F[2],F[0]+F[1])
   Z=np.maximum(Z,F)
 for t in range(3):
  x=Z[t]+grid*N[t]
  Z[t]=np.minimum.accumulate(x[::-1])[::-1]-grid*N[t]
 Z[2]=np.minimum(Z[2],Z[0]+Z[1])
 return Z
C=cap(6,frozenset((8,9)))
for expected in json.loads(Path('cert/open-signal.json').read_text()):
 m=expected['symbols'];V=C*m+np.array(N)[:,None]*grid;z=V.min(axis=1)
 u=min(z[2],z[0]+z[1])//D
 assert int(u)==expected['upper'] and list(map(int,z))==expected['separate_numerators']
 print('global independent book',m,int(u),list(map(int,z)))
