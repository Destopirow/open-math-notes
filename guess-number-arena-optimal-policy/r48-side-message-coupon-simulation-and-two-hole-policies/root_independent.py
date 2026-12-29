from itertools import permutations,product,combinations
from collections import defaultdict,Counter
from functools import lru_cache
from math import factorial,prod
from decimal import Decimal,localcontext
from fractions import Fraction
import json,hashlib
from pathlib import Path
import numpy as np

def load(x):return json.loads(Path(x).read_text())
def reply(t,q,k):
 if k==137:return sum(t.count(c) for c in q)
 if k==138:
  # Explicit subsequence enumeration, independent of the author's LCS DP.
  for n in range(min(len(q),len(t)),0,-1):
   for inds in combinations(range(len(q)),n):
    p=-1
    for i in inds:
     p=t.find(q[i],p+1)
     if p<0:break
    else:return n
  return 0
 if k==139:return tuple(sum(t.find(q[i:i+n])>=0 for i in range(len(q)-n+1))for n in range(2,len(q)+1))
 a=sum(x==y for x,y in zip(q[:k-128],t));b=sum(x==y for x,y in zip(q[k-128:],t[k-128:]));return b if k==128 else (a,b)
def wt(t):return factorial(9-len(t))
# direct per-name paths; leaf masses are reconstructed from arrivals, not recursive split sums.
U=[]
for stop in range(10):
 for p in permutations(set('0123456789')-{str(stop)},stop):
  t=''.join(p)
  if reply(t,'000344568',137)==9 and reply(t,'80655437',132)==(1,2):U.append(t)
assert set(U)==set(load('inputs/names.json')) and len(U)==7329 and sum(map(wt,U))==7632
@lru_cache(None)
def node_table(k,q,ch):return {reply(t,q,k):n for t,n in ch}
def freeze(n):return None if n is None else (n[0],n[1],tuple((t,freeze(p)) for t,p in n[2]))
def arrivals(tree, names,b,stock):
 leaves=defaultdict(list);roots={}
 for t in names:
  p=tree;balance=b;st=set(stock);path=()
  while p is not None:
   k,q,ch=p;d=len(q);balance-=1+(d not in st);assert balance>=0;st.discard(d)
   key=reply(t,q,k);table=node_table(k,q,ch);assert len(table)==len(ch)
   path+=(key,);p=table.get(key)
  leaves[(path,balance)].append(t)
 for (p,b),t in leaves.items():
  v=max(0,(b+1)*max(map(wt,t))-sum(map(wt,t)));root=p[0] if p else None;roots[root]=roots.get(root,0)+v
 return roots
A=arrivals(freeze(load('inputs/old.json')),U,8,range(1,8));B=arrivals(freeze(load('cert/installed-new.json')),U,8,range(1,8));assert sum(A.values())==21924 and sum(B.values())==21970
print('independent direct trajectories',sum(A.values()),sum(B.values()),sorted((r,A[r],B[r])for r in A if A[r]!=B[r]),flush=True)
# Reconstruct complete G01 zero-error feasible family via bitmask conflict graphs.
P=np.full((len(U),10),-1,dtype=np.int16)
for i,t in enumerate(U):
 for j,d in enumerate(t):P[i,int(d)]=j
labels=np.array([10*reply(t,'8026523',133)[0]+reply(t,'8026523',133)[1] for t in U]);ys,L=np.unique(labels,return_inverse=True);Y=2*(P[:,0]==0)+(P[:,1]==1).astype(int);allmask=(1<<14)-1
family={0};seen=set()
def addcliques(g,allow):
 stack=[(0,allow)]
 while stack:
  a,b=stack.pop();family.add(a)
  while b:
   s=b&-b;b-=s;stack.append((a|s,b&g[s.bit_length()-1]))
for d,e,f in product(range(10),repeat=3):
 a,b,c=P[:,d],P[:,e],P[:,f];x=a==0;y=b==1;z=c==2
 ab=(a>=0)&(b==a+1);bc=(b>=0)&(c==b+1)
 p=((a>=0)&(b>a))|((b>=0)&(c>b))|((a>=0)&(c>a));r=(a>=0)&(b>a)&(c>b)
 for R in (10*x+y.astype(int)+z,10*(x.astype(int)+y)+z,(a>=0).astype(int)+(b>=0)+(c>=0),((a>=0)|(b>=0)|(c>=0)).astype(int)+p+r,10*(ab&bc).astype(int)+ab.astype(int)+bc):
  _,rr=np.unique(R,return_inverse=True);n=rr.max()+1
  T=np.bincount((L*n+rr)*4+Y,minlength=14*n*4).reshape(14,n,4)>0
  good=np.sum(T,axis=2).max(axis=1)<=1;allowed=sum(1<<i for i in range(14) if good[i]);G=[]
  for i in range(14):
   bad=np.any((T|T[i]).sum(axis=2)>1,axis=1);G.append(sum(1<<j for j in range(14) if good[j] and not bad[j] and j!=i))
  key=(allowed,tuple(G))
  if key not in seen:seen.add(key);addcliques(G,allowed)
maximal=sorted(a for a in family if not any((a|1<<i) in family and not a>>i&1 for i in range(14)))
assert len(family)==884 and maximal==[2343,14637,14646,15879,16320]
# Count partitions by selecting a feasible group containing least bit; compute binary tree length by decomposition independently.
masses=[sum(wt(t)for t,l in zip(U,L)if l==i)for i in range(14)]
W=[0]*(1<<14)
for m in range(1,1<<14):s=m&-m;W[m]=W[m^s]+masses[s.bit_length()-1]
@lru_cache(None)
def partitions(m):
 if not m:return (0,1)
 lo=15;ways=0;s=m&-m
 for a in family:
  if a&s and a&m==a:
   v,n=partitions(m^a);v+=1
   if v<lo:lo=v;ways=n
   elif v==lo:ways+=n
 return lo,ways
assert partitions(allmask)==(3,324)
# Prefix optimum: enumerate assignment of labels to feasible maximal supports; via prefix leaves not needing fixed minimum alphabet.
# Full binary split DP over all masks.
@lru_cache(None)
def length(m):
 if m in family:return 0
 bit=m&-m; a=(m-1)&m;best=10**9
 while a:
  if a&bit:best=min(best,length(a)+length(m^a)+W[m])
  a=(a-1)&m
 return best
assert length(allmask)==12170
print('independent G01: 5000 queries, 884 feasible masks, maxima',maximal,'unique graph patterns',len(seen),'minimum/count',partitions(allmask),'prefix mass',length(allmask),flush=True)
# Verify actual no-absent-digit stock witnesses in same direct path semantics.
back=load('cert/backing.json');S=[t for t in U if reply(t,'8026523',133)==(3,1)];T=[t for t in S if reply(t,'4046',130)==(1,2)];assert(len(S),sum(map(wt,S)),len(T),sum(map(wt,T)))==(276,296,17,20)
for x in back['values']:
 v=sum(arrivals(freeze(x['tree']),T,6,[i for i in range(1,10)if x['F']>>i&1]).values());assert v==x['lo'];print('stock',x['F'],v)

# Independently compare exact integer products and rational tangent slopes.
E=load('cert/entropy.json'); best=-1; wins=set()
for order in permutations(maximal):
 groups={a:0 for a in order}
 for i in range(14):groups[next(a for a in order if a>>i&1)]|=1<<i
 g=tuple(sorted(x for x in groups.values() if x));v=prod(W[x]**W[x] for x in g)
 if v>best:best=v;wins={g}
 elif v==best:wins.add(g)
assert wins=={(9,54,16320)}
z=list(map(Fraction,E['randomized']['z'])); assert sum(z)==1 and min(z)>=0
a=[sum(p for p,g in zip(z,maximal) if g>>i&1)for i in range(14)]
grad=[sum(Fraction(masses[i],7632)/a[i] for i in range(14)if g>>i&1)for g in maximal]
assert sum(g*p for g,p in zip(grad,z))==1
with localcontext() as ctx:
 ctx.prec=70
 def D(x):return Decimal(x.numerator)/Decimal(x.denominator)
 h=-sum(D(Fraction(m,7632))*D(p).ln() for m,p in zip(masses,a))/Decimal(2).ln();gap=D(max(grad)-1)/Decimal(2).ln()
 assert Decimal('1.480443599062805865') < h-gap <= h < Decimal('1.480443599062805868')
 print('entropy deterministic unique',wins,'randomized interval',h-gap,h,'gap',gap)
