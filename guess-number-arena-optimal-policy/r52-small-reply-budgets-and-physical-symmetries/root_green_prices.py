from pathlib import Path
from fractions import Fraction
from itertools import combinations
from functools import lru_cache
import math,json,numpy as np
p=next(Path('work').glob('cold-*'))
T=json.loads(Path('inputs/names.json').read_text())
W=np.array([len(t)==7 for t in T])
T=np.array([[int(c) for c in t[:7]] for t in T],np.int8)
cells=np.unpackbits(np.fromfile(p/'cells.bin',np.uint8).reshape(-1,917),axis=1)[:,:len(T)].astype(bool)
ar=np.fromfile(p/'work/sur',np.int32).reshape(-1,1630)
# independently reconstruct remaining-credit rank constraints and rational dual plane
R=(0,2,4,6,9,12,16,20,25,30)
@lru_cache(None)
def rank(b,stock):
 return max([1]+[R[w]*rank(b-1-int(w in stock),stock|frozenset((w,))) for w in range(1,10) if b>=1+int(w in stock)])
@lru_cache(None)
def planes(w):
 B=5;stock=frozenset([8,9,w])
 pts=[[(Fraction(0),0)]+[(Fraction(1,rank(d,stock)),k*(B-d)) for d in range(B)] for k in (1,2)]
 v={Fraction(0)}
 for l in pts:
  for (a,b),(c,d) in combinations(l,2):
   if a!=c and (b-d)/(a-c)>=0:v.add((b-d)/(a-c))
 z=[]
 for a in v:
  b,c=[max(n-a*x for x,n in y) for y in pts];den=math.lcm(a.denominator,b.denominator,c.denominator);z.append((int(a*den),int(b*den),int(c*den),den))
 return z
off={row[0]:row[1:].reshape(3,3,181) for row in ar}
price=np.arange(181,dtype=np.int64)
tot=0
for line in Path('cert/green-cases.txt').read_text().splitlines():
 i,w,c,u,expected=map(int,line.split());a=cells[i];q=list(map(int,str(u).zfill(w)))
 # independent group formation: direct matches, no transform or stored histograms
 ans=(T[a,:c]==q[:c]).sum(axis=1)*10+(T[a,c:w]==q[c:]).sum(axis=1)
 k=W[a];H={(0,0):0}
 G=np.unique(ans);sumv=0
 for y in G:
  dd=ans==y;n=int(dd.sum());h=int(k[dd].sum())
  L=off[i][w-5]
  c0=min(L[0]+price*n);c1=min(L[1]+price*h);c2=min(L[2]+price*(n+h))
  k0=min((a+b*(n-h)+c*h)//d for a,b,c,d in planes(w))
  sumv+=min((c0+c1)//30,c2//30,k0)
 assert sumv==expected,(line,sumv)
 tot+=sumv
assert tot==19643482
print('independent all 2195 maximizing-word direct price values',tot)
