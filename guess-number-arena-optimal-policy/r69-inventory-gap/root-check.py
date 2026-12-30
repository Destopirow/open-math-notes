from itertools import combinations
from collections import defaultdict
from pathlib import Path
from fractions import Fraction
import json,math
P=Path(__file__).resolve().parent
T=(P/'inputs/names.txt').read_text().split()
def r(k,q,t):
 if k<=136:
  c=k-128
  return tuple(sum(i<len(t) and t[i]==q[i] for i in ix) for ix in (range(c),range(c,len(q))))
 if k==137:return sum(s in t for s in q)
 if k==138:
  return max([0]+[len(z) for n in range(1,len(q)+1) for z in combinations(q,n) if seq(z,t)])
 assert k==139
 return tuple(sum(q[i:i+n] in t for i in range(len(q)-n+1)) for n in range(len(q),1,-1))
def seq(z,t):
 it=iter(t)
 return all(any(a==b for b in it) for a in z)
def split(T,k,q):
 z=defaultdict(list)
 for t in T:z[r(k,q,t)].append(t)
 return z
def run(node,T,b,U,weights,remain=None):
 if node is None:
  w=lambda t:weights[len(t)]
  best=min(T,key=lambda t:(-w(t),t))
  yes=(b+1)*w(best)>sum(w(t)for t in T)
  return {t:(b if t==best else -1) if yes else 0 for t in T}
 k,q,ch=node;nb=b-1-(len(q) in U)
 assert nb>=0 and q.isdigit() and 1<=len(q)<=9
 groups=split(T,k,q); table={}
 for t,v in ch:
  assert t in T and r(k,q,t) not in table
  table[r(k,q,t)]=v
 out={}
 for rr,C in groups.items():
  out.update(run(table.get(rr),C,nb,U|{len(q)},weights))
 return out
S=split(T,130,'4046')[0,1]
assert len(S)==66 and sum(math.factorial(9-len(t))for t in S)==71
from itertools import permutations
from collections import Counter
A=[]
for n in range(10):
 for t in permutations('0123456789'.replace(str(n),''),n):
  if not set('034568').issubset(t):continue
  t=''.join(t)
  if r(132,'80655437',t)==(1,2): A.append(t)
assert len(A)==7329 and sorted(split(A,133,'8016513')[3,1])==sorted(T)
weights={n:math.factorial(9-n) for n in range(10)}
load=lambda x:json.load(open(P/x))
v0=run(load('inputs/A.r68.json'),A,8,{8,9},weights)
v1=run(load('cert/A.new.json'),A,8,{8,9},weights)
rows=(P/'cert/signed.tsv').read_text().splitlines()[1:]
assert len(rows)==len(A) and len(set(t.split()[0] for t in rows))==len(A)
for row in rows:
 t,w,a,b=row.split(); assert (int(w),int(a),int(b))==(weights[len(t)],v0[t],v1[t])
assert all(v0[t]==v1[t] for t in A if t not in S)
def mass(v,U):return sum(weights[len(t)]*v[t] for t in U)
assert [mass(v0,S),mass(v1,S),mass(v0,T),mass(v1,T),mass(v0,A),mass(v1,A)]==[234,237,1079,1082,22053,22056]
q=load('cert/tree-04005.json')
assert run(q,S,6,{4,7,8,9},weights)=={t:v1[t]for t in S}
print('Native independently verified', [mass(v0,S),mass(v1,S),mass(v0,T),mass(v1,T),mass(v0,A),mass(v1,A)],Counter(v1.values()),Counter(v1[t]-v0[t] for t in S))
assert all(v1[t]>0 for t in S)
for key,rows in load('cert/matrix.policies.json').items():
 q,F=key.split('/');F=int(F);U={n for n in range(1,10) if not(F & (1<<(n-1)))}
 G=split(S,130,q);assert len(G)==len(rows)
 total=0
 for a,b,value,t,p in rows:
  C=G[a,b];assert t==min(C)
  z=run(p,C,5,U,weights);assert all(v>0 for v in z.values()) and mass(z,C)==value;total+=value
 assert total=={('04005',39):237,('04005',23):224,('840651',39):245,('840651',23):234}[q,F]
 print('Matrix',q,F,total)
print('PASS root literal')
