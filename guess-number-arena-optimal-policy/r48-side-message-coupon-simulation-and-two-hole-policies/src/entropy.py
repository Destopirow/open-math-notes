"""Reproducible one-shot helper information comparison: integer order search, rational tangent gap; no optimizer dependency."""
from pathlib import Path
from fractions import Fraction as Q
from decimal import Decimal as D, localcontext
from itertools import permutations
import json,math
p=Path('work');cl=(p/'channel.txt').read_text().splitlines();m=[int(cl[2+(1<<i)].split()[1])for i in range(14)];total=sum(m);blocks=[int(s.split()[1])for s in (p/'cover.txt').read_text().splitlines()if s.startswith('maximal ')];A=[[g>>i&1 for g in blocks]for i in range(14)]
def dec(q):return D(q.numerator)/D(q.denominator)
def gauss(a,b):
 n=len(b);T=[x[:]+[v]for x,v in zip(a,b)]
 for i in range(n):
  j=max(range(i,n),key=lambda j:abs(T[j][i]));T[i],T[j]=T[j],T[i];k=T[i][i];T[i]=[z/k for z in T[i]]
  for j in range(n):
   if j==i:continue
   v=T[j][i];T[j]=[x-v*y for x,y in zip(T[j],T[i])]
 return [r[-1] for r in T]
with localcontext()as c:
 c.prec=70;ln2=D(2).ln();w=[D(z)/total for z in m];best=0;records=set()
 for order in permutations(range(5)):
  groups=[0]*5
  for i in range(14):groups[next(j for j in order if A[i][j])]|=1<<i
  masses=[sum(m[i]for i in range(14)if g>>i&1) for g in groups];v=math.prod(t**t for t in masses if t)
  if v>best:best=v;records=set()
  if v==best:records.add(tuple(sorted(g for g in groups if g)))
 chosen=min(records);masses=[sum(m[i]for i in range(14)if g>>i&1)for g in chosen];det=-sum(D(z)/total*(D(z)/total).ln()/ln2 for z in masses)
 # choose rational near-stationary point on the face containing blocks 1..4; no assumption of optimal support is required by the bound.
 x=list(map(D,['.25','.35','.017']));v=[[D(a[j]-a[4])for j in [1,2,3]] for a in A]
 for it in range(10):
  aa=[D(a[4])+sum(b*y for b,y in zip(q,x))for a,q in zip(A,v)]
  g=[sum(q[j]*z/t for q,z,t in zip(v,w,aa)) for j in range(3)]
  mat=[[sum(q[j]*q[k]*z/t**2 for q,z,t in zip(v,w,aa)) for k in range(3)]for j in range(3)]
  dx=gauss(mat,g);x=[a+b for a,b in zip(x,dx)]
 den=10**20;z=[Q(0)]+[Q(round(t*den),den)for t in x];z.append(1-sum(z))
 aa=[sum(zz for zz,t in zip(z,a)if t) for a in A]
 slopes=[sum(Q(ww,total)*a[j]/vv for ww,a,vv in zip(m,A,aa))for j in range(5)]
 assert sum(t*u for t,u in zip(z,slopes))==1
 hi=-sum(w[i]*dec(t).ln()for i,t in enumerate(aa))/ln2;gap=dec(max(slopes)-1)/ln2;lo=hi-gap
 out=dict(labels=m,blocks=blocks,deterministic={'partitions':sorted(records),'selected':chosen,'masses':masses,'bits':str(det)},randomized={'z':list(map(str,z)),'support_mass':list(map(str,aa)),'score':list(map(str,slopes)),'tangentGapBits':str(gap),'lower':str(lo),'upper':str(hi)})
 print(json.dumps(out,separators=(',',':')))
