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

tr=str.maketrans('12','21')
def conj(n):
 return None if n is None else (n[0],n[1].translate(tr),tuple((t.translate(tr),conj(v)) for t,v in n[2]))
a=freeze(load('inputs/installed-r48.json'));b=freeze(load('cert/winner.json'));c=freeze(load('cert/mixed.json'));r=conj(b)
assert {t.translate(tr) for t in U}==set(U)
assert all(wt(t)==wt(t.translate(tr)) for t in U)
assert sum(t==t.translate(tr) for t in U)==101
A,B,R,C=[arrivals(p,U,8,range(1,8)) for p in [a,b,r,c]]
assert list(map(sum,[A.values(),B.values(),R.values(),C.values()]))==[21970,21980,21980,21416]
assert {k:R[k]-A[k] for k in A if R[k]!=A[k]}=={(0,0):1,(1,0):1,(1,1):8}
print('literal independent per-name paths:',[sum(x.values())for x in (A,B,R,C)], {k:R[k]-A[k] for k in A if R[k]!=A[k]},flush=True)
S=load('inputs/names.json');Y=[reply(t,'8026523',133)for t in S]; W=[wt(t)for t in S]
def info(keys):
 d=defaultdict(Counter)
 for k,y,w in zip(keys,Y,W):d[k][y]+=w
 return 7632-sum(max(p.values())for p in d.values()),d
h=info([reply(t,'8016513',133)for t in S]); assert h[0]==2314 and sum(len(v)for v in h[1].values())==50
assert 7632-sum(max(v.get(y,0)for v in h[1].values())for y in set(Y))==2314
inv=[frozenset(t)for t in S];e,d=info(inv);assert e==6308 and len(d)==4
assert len({reply(t,'122',137)for t in S})==4
for k,c in [(137,2),(138,2),(139,2),(129,2)]:
 for q in map(''.join,product('0123456789',repeat=c)):
  d0=defaultdict(set)
  for t in S[::1]:d0[reply(t,q,k)].add(frozenset(t))
  assert not(len(d0)==4 and all(len(x)==1 for x in d0.values()))
e,d=info([''.join(x for x in t if x in '0468')for t in S]); assert len(d)==24 and all(len(k)==4 for k in d)
lcs=7632-sum(sum(sorted(p.values(),reverse=True)[:6])for p in d.values());assert lcs==864
pair=load('cert/red-pair-packing.json');degree=Counter();loads=Counter();edges=[set(zip(t,t[1:]))for t in S]
for i,j,w in pair:
 assert i!=j and Y[i]!=Y[j] and w>0
 degree[i]+=w;degree[j]+=w
 for e in edges[i]^edges[j]:loads[e]+=w
assert all(v<=1000*W[i]for i,v in degree.items());total=sum(w for i,j,w in pair);top=sorted(loads.values(),reverse=True)
assert total==3112430 and top[:8]==[178109]*5+[178108]*2+[178107]
assert (total-sum(top[:8])+999)//1000==1688
print('independent inventory, LCS and 3239-pair red packing:',6308,lcs,total,top[:8],flush=True)
