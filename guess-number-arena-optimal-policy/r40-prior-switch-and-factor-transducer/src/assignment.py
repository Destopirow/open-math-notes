"""Independent finite allocation check: enumerate all labelled branch-to-slot maps."""
from itertools import product
from fractions import Fraction as Q
from pathlib import Path
import json
W=Path(__file__).resolve().parent.parent/'work';cs=json.loads((W/'tilt.json').read_text())
cases=0
for y,case in zip((11,21),cs):
 j=case['star'];T={}
 for ln in (W/f'd{y}.out').read_text().splitlines():
  a=ln.split()
  if a[0]=='threshold':
   I,t,L,U=map(int,a[1:5]);assert L==U;T.setdefault(I,[]).append((t,L))
 for lam in map(Q,['1/4','1/2','3/5','1','4']):
  a,d=lam.numerator,lam.denominator
  ordinary={I:max(z for t,z in rows if not t)*d for I,rows in T.items()}
  starred={I:max(z*d+a*t for t,z in rows)for I,rows in T.items()}
  for k in (1,2,3):
   zs=[None,*case['possible']];best={z:-1 for z in zs}
   for assign in product(range(k),repeat=j+1):
    M=[sum(1<<i for i in range(j) if assign[i]==v)for v in range(k)]
    star=assign[j];vals=[(starred if v==star else ordinary)[m]for v,m in enumerate(M)]
    best[None]=max(best[None],sum(vals))
    for z in zs[1:]:
     vs=case['possible'][z][1]
     f=d*sum(vs[i]for i in range(j) if assign[i]==0)+(a*vs[j] if star==0 else 0)
     best[z]=max(best[z],sum(vals)-vals[0]+f)
   for z,v in best.items():
    hull=case['unrestricted']if z is None else case['forced'][z]
    assert v==max(d*h+a*t for _,_,t,h in hull[str(k)]),(y,lam,k,z,v)
    cases+=1
print('PASS labelled allocations,',cases,'unrestricted and forced checks across five rational priors')
