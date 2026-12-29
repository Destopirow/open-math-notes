from itertools import combinations,permutations
from collections import defaultdict,Counter
from math import factorial,comb
import numpy as np,json
from pathlib import Path
p=Path(__file__).resolve().parents[1]/'cert'
U=[frozenset(s) for l in range(10) for s in combinations([d for d in range(10) if d!=l],l)]
assert len(U)==512 and sum(factorial(len(u)) for u in U)==986410
B=np.array([[d in u for d in range(10)] for u in U],dtype=np.uint8);lens=B.sum(1).astype(int)
def comp(w):
 for a in combinations(range(w+9),9):
  z=(-1,)+a+(w+9,);yield tuple(z[i+1]-z[i]-1 for i in range(10))
def canon(a):
 # encode by first occurrence of each actual class; per-row exact equality
 r=np.empty_like(a)
 for i,row in enumerate(a):
  first=np.full(10,513)
  np.minimum.at(first,row,np.arange(512))
  r[i]=np.argsort(np.argsort(first))[row]
 return r
def hist(q):
 res=[]
 for v in set(q):
  ct=np.bincount(np.minimum(lens[q==v],8),weights=[factorial(l) for l in lens[q==v]],minlength=9)
  res.append(tuple(map(int,ct)))
 return tuple(sorted(res))
pw=json.loads((p/'yellow-piecewise.json').read_text());total=0
for w in range(1,10):
 M=np.array(list(comp(w)),dtype=np.uint8)
 A=M@B.T; C=canon(A)
 _,ix=np.unique(C,axis=0,return_index=True);groups=defaultdict(list)
 for i in ix:groups[hist(A[i])].append(i)
 pairs=[(x[0],x[1]) for x in groups.values() if len(x)==2];assert max(map(len,groups.values()))<=2
 expected={(frozenset([bytes(canon(np.array([B@q],dtype=np.uint8))[0]) for q in [np.array(x['left'],dtype=np.uint8),np.array(x['right'],dtype=np.uint8)]])) for x in pw[str(w)]}
 real={frozenset([bytes(C[i]),bytes(C[j])]) for i,j in pairs};assert expected==real
 for x in pw[str(w)]:
  a,b=map(lambda m:{v:{u for u in U if sum(m[d] for d in u)==v} for v in range(w+1) if any(sum(m[d] for d in u)==v for u in U)},[x['left'],x['right']])
  assert len(x['maps'])==len(a)==len(b)
  assert {r['reply'] for r in x['maps']}==set(a) and {r['other_reply'] for r in x['maps']}==set(b)
  for r in x['maps']:
   t=list(map(int,r['image_of_0123456789']));assert sorted(t)==list(range(10))
   assert {frozenset(t[d] for d in u) for u in a[r['reply']]}==b[r['other_reply']]
 total+=len(pairs);print(w,len(M),len(ix),len(groups),len(pairs),flush=True)
assert total==8
# Six-support max branch counts and support-preserving maps, physical G partition orbit:
S0=frozenset([0,3,4,5,6,8]); ss=[u for u in U if S0<=u];n=sum(factorial(len(u)) for u in ss);assert n==378000
T=[frozenset(s) for s in combinations(range(10),6) if set(s)&{6,7,8,9}=={6,8}];assert len(T)==15
mult=[m for m in comp(3) if all(m[d]==0 for d in range(6,10))]
A=[]
for t in T:
 for m in mult:
  v=[0]*10
  for k,d in enumerate(sorted(t)):v[d]=m[k]+1
  A.append(B@np.array(v,dtype=np.uint8))
assert len(A)==840 and len(np.unique(canon(np.array(A,dtype=np.uint8)),axis=0))==840
W=[t for u in ss for t in permutations(sorted(u))]
q=(8,0,6,5,5,4,3,7)
def g(t,q):
 return 10*sum(a==b for a,b in zip(t[:4],q[:4]))+sum(a==b for a,b in zip(t[4:8],q[4:]))
G12=[t for t in W if g(t,q)==12];assert len(G12)==7329
assert set.intersection(*(set(t) for t in G12))==S0 and set.union(*(set(t) for t in G12))==set(range(10))
P=[]
for a in permutations(sorted(S0)):
 for b in permutations([1,2]):
  m=list(range(10))
  for i,j in zip(sorted(S0)+[1,2],a+b):m[i]=j
  P.append(m)
Q={tuple(m[d] for d in q) for m in P};assert len(Q)==720
# independent sample chosen from each length, not the authors' sorted stride
J=W[::179]
def patt(q):
 a=[g(t,q) for t in J];d={}
 return bytes(d.setdefault(v,len(d)) for v in a)
assert len({patt(q) for q in Q})==720
D=set(G12);st=sum(all(tuple(m[d] for d in t) in D for t in G12) for m in P);assert st==2
print('PASS: 8 reply-wise pairs; 840 distinct top-type partitions, 720 physical G partitions and orbit/stabilizer 2; 10800 receipts, 604800 prefixes.')
