from itertools import product, combinations
from random import Random
from functools import lru_cache
from pathlib import Path
import hashlib, math
R=Random(71069)
def H(g): return max(0,2*max(g,default=0)-sum(g))
def price(weights,allowed,k):
    best=0
    buckets=[[] for _ in range(k)]
    def dfs(i):
        nonlocal best
        if i==len(weights):
            best=max(best,sum(H(g) for g in buckets));return
        for j in allowed[i]:
            buckets[j].append(weights[i]);dfs(i+1);buckets[j].pop()
    dfs(0);return best
def sub(m):
    x=m
    while True:
        yield x
        if x==0:return
        x=(x-1)&m
def hall(weights,allowed,k,b,c):
    M=(1<<k)-1; L=[0]*(M+1);Hh=[0]*(M+1)
    for w,al in zip(weights,allowed):
        m=sum(1<<i for i in al)
        for Z in range(M+1):
            if m&~Z==0:(L if w==b else Hh)[Z]+=1
    result=0
    for B in range(M+1):
        if Hh[B] or any(not L[D]<=D.bit_count()<=L[M]-L[M^D] for D in sub(B)):continue
        for A in sub(M^B):
            if any(not Hh[B|D]<=D.bit_count()<=Hh[M]-Hh[M^D] for D in sub(A)):continue
            p=max(L[A|D]-D.bit_count() for D in sub(B))
            result=max(result,c*A.bit_count()+b*B.bit_count()-b*p)
    return result
def flexible(l,h,k,b,c):
    if h>k:return (k-1)*c
    if h==k:return k*c-min(c,l*b)
    return h*c+b*(l if l<=k-h else k-h-1)
cases=0
for k in range(1,6):
 for b,c in [(1,2),(1,6),(2,6)]:
  for l in range(7):
   for h in range(7-l):
    W=[b]*l+[c]*h; A=[tuple(range(k))]*len(W)
    v=price(W,A,k)
    assert flexible(l,h,k,b,c)==v,(k,l,h,b,c,v)
    cases+=1
print('Unrestricted bin closed price',cases,flush=True)
count=0
for trial in range(2300):
 k=R.randint(1,5);n=R.randint(1,7);b,c=R.choice([(1,2),(1,6),(2,6)])
 W=[R.choice([b,c]) for _ in range(n)]
 A=[]
 for _ in W:
  l=R.randrange(k);r=R.randrange(l,k);A.append(tuple(range(l,r+1)))
 a=price(W,A,k);v=hall(W,A,k,b,c)
 assert a==v,(W,A,k,a,v)
 count+=1
print('Bipartite Hall formula independent placement',count,flush=True)
# For a fixed supply of disjoint actual reply groups, choose literal subsets.
def qformula(groups,l,h,b,c):
 best=max(0,3*(c if h else b)-h*c-l*b) if l+h else 0
 for modes in product(range(3),repeat=len(groups)):
  a=[groups[i] for i,x in enumerate(modes) if x==1]
  d=[groups[i] for i,x in enumerate(modes) if x==2]
  s=[groups[i] for i,x in enumerate(modes) if x==0]
  r,t=len(a),len(d)
  if any(Hh<1 for Ll,Hh in a) or any(Ll<1 for Ll,Hh in d):continue
  sinkL=sum(x[0] for x in s);sinkH=sum(x[1] for x in s)
  if r<=h<=r+sinkH and t<=l<=t+sinkL+sum(x[0] for x in a):
   best=max(best,r*c+t*b-b*max(0,l-t-sinkL))
 return best
qchecks=0
for trial in range(550):
 k=R.randint(1,5);n=R.randint(1,9);b,c=R.choice([(1,2),(1,6),(2,6)])
 W=[R.choice([b,c]) for _ in range(n)];g=[R.randrange(k) for _ in W]
 groups=[(sum(w==b and a==i for w,a in zip(W,g)),sum(w==c and a==i for w,a in zip(W,g))) for i in range(k)]
 exact={}
 for bits in range(1<<n):
  chosen=[(w,a) for i,(w,a) in enumerate(zip(W,g)) if bits>>i&1];l=sum(w==b for w,a in chosen);h=len(chosen)-l
  now=max(max(0,3*max((w for w,a in chosen),default=0)-sum(w for w,a in chosen)),sum(H([w for w,a in chosen if a==j]) for j in range(k)))
  exact[l,h]=max(exact.get((l,h),0),now)
 for (l,h),v in exact.items():
  assert qformula(groups,l,h,b,c)==v,(groups,l,h,v)
  qchecks+=1
print('Q supply formula independent literal subsets',qchecks,flush=True)
# Read exact raw Git blob SHA for the published input files.
P=Path(__file__).parent/'frozen'/'basis'
for name,sha in [('ledger.jsonl','b2c40ce8293994c9f292a529afb94be379525110'),('roots.txt','4c90d285a17de4808d80332b40b7554749c63f6a')]:
 data=(P/name).read_bytes();got=hashlib.sha1(b'blob '+str(len(data)).encode()+b'\0'+data).hexdigest()
 assert got==sha,(name,got)
 print('Fixed published B5 raw blob',name,got,flush=True)
print('PASS',flush=True)