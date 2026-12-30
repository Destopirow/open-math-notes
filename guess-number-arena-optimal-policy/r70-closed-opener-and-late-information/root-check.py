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

from itertools import permutations
from collections import Counter
A=[]
weights={n:math.factorial(9-n) for n in range(10)}
n0=w0=y0=0
for n in range(10):
 for t in permutations('0123456789'.replace(str(n),''),n):
  n0+=1;w0+=weights[n]
  t=''.join(t)
  if r(137,'000344568',t)!=9:continue
  y0+=1
  if r(132,'80655437',t)==(1,2):A.append(t)
assert (n0,w0,y0,len(A))==(986410,3628800,378000,7329)
assert sorted(split(A,133,'8016513')[3,1])==sorted(T)
load=lambda x:json.load(open(P/x))
v0=run(load('inputs/A.r69.json'),A,8,{8,9},weights)
v1=run(load('cert/A.new.json'),A,8,{8,9},weights)
rows=(P/'cert/signed.tsv').read_text().splitlines()[1:]
assert len(rows)==len(A) and len(set(t.split()[0] for t in rows))==len(A)
for row in rows:
 t,w,a,b=row.split(); assert (int(w),int(a),int(b))==(weights[len(t)],v0[t],v1[t])
def mass(v,U):return sum(weights[len(t)]*v[t] for t in U)
G=split(T,130,'4046')
assert [mass(v1,G[k]) for k in sorted(G)]==[192,237,85,149,161,85,69,108]
S=set(G[0,0]+G[1,1])
assert all(v0[t]==v1[t] for t in A if t not in S)
assert [mass(v0,T),mass(v1,T),mass(v0,A),mass(v1,A)]==[1082,1086,22056,22060]
assert min(v1[t] for t in T)>0
print('Native literal replay PASS',n0,w0,y0,len(A),[mass(v0,T),mass(v1,T),mass(v0,A),mass(v1,A)])
for k in sorted(G):
 print(k,len(G[k]),sum(weights[len(t)] for t in G[k]),mass(v0,G[k]),mass(v1,G[k]))
for q in ['40461','404613']:
 assert all(r(130,q,t)==r(130,'4046',t) for t in T)
 print('Literal same-stock alias label identity',q)
L=set(G[0,2]);R=set(G[1,2]);U=sorted(L|R)
f=lambda t:(t[1]+t[0]+t[2:]).translate(str.maketrans('08','80'))
assert {f(t) for t in L}==R and all(weights[len(t)]==weights[len(f(t))] for t in L)
assert {frozenset(f(t) for t in v) for v in split(L,139,'503124').values()}=={frozenset(v) for v in split(R,139,'583120').values()}
badge={t:r(128,'1',f(t)) for t in L}
assert all(any(len({badge[t] for t in v})>1 for v in split(L,k,q).values()) for k in (128,137,138,139) for q in '0123456789')
print('Twin involution, exact RED equality and all 40 width-one obstruction PASS')
idx={t:i for i,t in enumerate(U)}
mask=lambda S:sum(1<<idx[t] for t in S)
unmask=lambda v:{t for t in U if (v>>idx[t])&1}
B={};D=defaultdict(dict)
for line in (P/'cert/delay.txt').read_text().splitlines():
 p=line.split(maxsplit=8)
 if p[0]=='B':c,v,k,q=p[1:]; B[int(c)]=(int(v),int(k),q)
 if p[0]!='ROW':continue
 _,k,q,z,side,y,w,v,tree=p;k,z,side,y,w,v=map(int,(k,z,side,y,w,v))
 assert len(q)!=4 and len(q)<=6
 Z=unmask(z);Y=unmask(y)
 assert Z in [set(g) for g in split(U,k,q).values()] and Y==Z&[set(U),L,R][side]
 assert sum(weights[len(t)] for t in Y)==w
 score=run(json.loads(tree),sorted(Y),5,{4,7,8,9,len(q)},weights)
 assert mass(score,Y)==v and min(score.values())>0
 D[k,q][z,side]=score
for c,(v,k,q) in sorted(B.items()):
 groups=[mask(g) for g in split(U,k,q).values()]
 d=D[k,q];vals=[]
 for choice in range(1<<len(groups)):
  p=0;total={};ok=True
  for i,z in enumerate(groups):
   if choice>>i&1:
    if (z,1) not in d or (z,2) not in d:ok=False;break
    for side in (1,2):total.update(d[z,side])
    p+=sum(weights[len(t)] for t in unmask(z))
   else:total.update(d[z,0])
  if ok and p<=c:
   assert set(total)==set(U)
   vals.append(mass(total,U))
 assert max(vals)==v==([149]*6+[151]*3+[153]*5+[157]*10+[160]*17)[c]
print('All 41 hard-cap witnesses independently replayed PASS',len(B))
print('All literal physical policy checks PASS')
