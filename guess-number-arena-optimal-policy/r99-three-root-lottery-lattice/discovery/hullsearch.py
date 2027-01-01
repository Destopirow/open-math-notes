import numpy as np, scipy.optimize as so, scipy.sparse as sp, json, math, sys
from fractions import Fraction as F
from pathlib import Path as P
from functools import cache
from collections import Counter
T=sorted(set(tuple(map(int,l.split())) for l in P('new.tsv').read_text().splitlines()))
N=len(T);A=sp.coo_matrix(([1 for m,k in T for i in range(12,45) if m>>i&1],([i-12 for m,k in T for i in range(12,45) if m>>i&1],[j for j,(m,k) in enumerate(T)for i in range(12,45) if m>>i&1])),shape=(33,N)).tocsc();marg=np.ones(33)*9/35
def frac(x):return F(float(x)).limit_denominator(10000000)
def rat(u):return [str(frac(x)) for x in u]
R={}
def fx(v):return [F(x)for x in v]
@cache
def run(d):
 c=-np.array([d[k]for m,k in T])
 s=so.linprog(c, A_eq=A,b_eq=marg,method='highs-ds',options={'dual_feasibility_tolerance':1e-9,'primal_feasibility_tolerance':1e-9})
 assert s.success
 x={j:frac(s.x[j])for j in np.flatnonzero(s.x>1e-10)}; y=[frac(-z)for z in s.eqlin.marginals];W=[sum(w for j,w in x.items()if T[j][1]==k) for k in range(3)]
 # Verify each finite rational dual inequality for ALL columns; only then use this cut.
 assert sum(W)==1 and all(sum(w for j,w in x.items()if T[j][0]>>i&1)==F(9,35)for i in range(12,45))
 assert all(sum((y[i-12]for i in range(12,45)if m>>i&1),F(0))>=d[k] for m,k in T)
 B=sum(y)*F(9,35);assert B==sum(z*t for z,t in zip(d,W))
 R[','.join(map(str,d))]=dict(x=[[T[j][0],T[j][1],str(w)]for j,w in x.items()],y=list(map(str,y)),weight=list(map(str,W)),score=str(B))
 print('dir',d,'W',W,'bound',B,'support',len(x),flush=True);return tuple(W[:2])
def normalize(a,b):
 v=math.lcm(a.denominator,b.denominator);p,q=int(a*v),int(b*v);g=math.gcd(p,q); return (p//g,q//g,0)
def cross(o,a,b):return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])
def hull(S):
 pts=sorted(set(S));lo=[];hi=[]
 for p in pts:
  while len(lo)>=2 and cross(lo[-2],lo[-1],p)<=0:lo.pop()
  lo.append(p)
 for p in reversed(pts):
  while len(hi)>=2 and cross(hi[-2],hi[-1],p)<=0:hi.pop()
  hi.append(p)
 return lo[:-1]+hi[:-1]
P0=[run(v)for v in [(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(1,1,0),(-1,-1,0)]]
while True:
 V=hull(P0);n=len(P0)
 for a,b in zip(V,V[1:]+V[:1]):
  d=normalize(b[1]-a[1],a[0]-b[0]);p=run(d)
  if d[0]*(p[0]-a[0])+d[1]*(p[1]-a[1])>0:P0.append(p)
 if len(P0)==n:break
P('hull.json').write_text(json.dumps(dict(vertices=[list(map(str,p))for p in V],runs=R),sort_keys=True,separators=(',',':'))+'\n');print('vertices',len(V),'calls',len(R))
