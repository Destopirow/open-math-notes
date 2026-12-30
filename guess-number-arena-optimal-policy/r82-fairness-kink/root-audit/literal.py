from pathlib import Path
from fractions import Fraction as Q
from itertools import combinations
from math import factorial
from collections import defaultdict
from functools import cache
import json
p=Path(__file__).resolve().parents[1]
def read(f):return json.loads((p/f).read_text())
C=[l.split()[0] for l in (p/'inputs/base/inputs/parent4').read_text().splitlines()[1:]]
assert len(C)==len(set(C))==129
W={t:factorial(9-len(t)) for t in C}
base=frozenset({4,6,7,8,9})
dual=[{t:Q(v) for t,v in read(f'inputs/base/cert/branch-dual-{m}.json')['price'].items()} for m in [1,2]]
@cache
def answer(a,t):
 typ,w,*split=a.split()
 assert 1<=len(w)<=9 and w.isdigit()
 if typ=='G':
  z=[int(i<len(t) and v==t[i]) for i,v in enumerate(w)]
  if len(w)==1:return (sum(z),)
  k=int(split[0]);assert 0<k<len(w);return (sum(z[:k]),sum(z[k:]))
 if typ=='Y':return (sum(w.count(x) for x in set(t)),)
 if typ=='R':
  # independent via explicit per-length substring occurrence counters
  from collections import Counter
  return tuple(sum(n for x,n in Counter(w[i:i+j] for i in range(len(w)-j+1)).items() if x in t) for j in range(len(w),1,-1))
 if typ=='L':
  # enumerate subsequences of query, greedily embed in target
  for k in range(min(len(w),len(t)),0,-1):
   for z in combinations(w,k):
    it=iter(t)
    if all(any(y==x for y in it) for x in z):return (k,)
  return (0,)
 raise ValueError(a)
def replay(tr,g,b=5,stock=base):
 if len(tr)==1:
  a,t=tr[0].split();assert a=='S' and t in C
  return {x:b if t==x else -1 for x in g}
 a,edges=tr
 d=defaultdict(list)
 for t in g:d[answer(a,t)].append(t)
 e={tuple(r):st for r,st in edges};assert len(e)==len(edges) and set(e)==set(d),(a,set(e),set(d))
 n=len(a.split()[1]);bb=max(0,b-(2 if n in stock else 1))
 v={}
 for k,ts in d.items():v.update(replay(e[k],ts,bb,stock|{n}))
 return v
def valid(v,m):
 s=list(v.values())
 assert min(s)>0 if m==0 else (min(s)>=0 and s.count(0)<=2) if m==1 else sum(n<=0 for n in s)<=1
def score(v):return sum(W[t]*n for t,n in v.items())
def plane(v):return (Q(score(v)),*(sum(x.get(t,0)*n for t,n in v.items()) for x in dual))
def poly(l,lines):
 # intersect two boundary lines at a time, then filter all halfplanes
 H=[(0,1,0),(0,0,1),(1,-1,-1)]+[tuple(a-b for a,b in zip(l,k)) for k in lines if k!=l]
 out=set()
 for (a,b,c),(d,e,f) in combinations(H,2):
  det=b*f-c*e
  if not det:continue
  x=Q(c*d-a*f,det);y=Q(a*e-b*d,det)
  if all(a+b*x+c*y>=0 for a,b,c in H):out.add((x,y))
 return out
def atlas(path,g,b,stock):
 d=read(path);num=0
 for mode,rows in d.items():
  lines=[tuple(map(Q,row['plane'])) for row in rows]
  for row,l in zip(rows,lines):
   v=replay(row['tree'],g,b,stock);valid(v,int(mode));assert plane(v)==l,(path,l,plane(v))
   assert poly(l,lines)==set(tuple(map(Q,z)) for z in row['polygon']),(path,l)
   num+=1
 return num
G=defaultdict(list)
for t in C:G[answer('G 14 1',t)].append(t)
assert {k:(len(v),sum(W[t] for t in v)) for k,v in G.items()}=={(0,0):(47,49),(0,1):(42,48),(1,0):(25,25),(1,1):(15,16)}
num=atlas('cert/whole-14.json',C,5,base)
for (a,b),g in G.items():num+=atlas(f'cert/atlas-{a*10+b}.json',g,4,base|{2})
print('independent whole/local planes and intersection vertex sets',num)
for m,r,expected in [(1,Q(3,4),Q(10375,58)),(2,Q(4,5),Q(19191,107))]:
 for name,floor,sc in [(f'cert/kink-{m}.json',r,170-r),(f'cert/origin-{m}.json',Q(0),Q(170)),(f'inputs/base/cert/primal-{m}.json',Q(1),expected)]:
  ev={t:Q(0)for t in C};mass=Q(0);ss=Q(0);n=0
  for row in read(name):
   pr=Q(row['p']);assert pr>0;mass+=pr;n+=1
   v=replay(row['tree'],C);valid(v,m);assert score(v)==row['s']
   ss+=pr*score(v)
   for t,k in v.items():ev[t]+=pr*k
  assert mass==1 and min(ev.values())>=floor and ss==sc
  if 'primal' not in name:assert ev['046251873']==ev['046351872']==floor
  print(name,n,'floor',min(ev.values()),'score',ss)
X=G[(0,1)]
rows=defaultdict(list)
for line in (p/'cert/near-42.tsv').read_text().splitlines():
 m,raw,_=line.split(' ',2);v=dict(zip(X,[ord(x)-49 for x in raw]));m=int(m);valid(v,m);assert len(v)==42;rows[m].append(v)
for m,r,ds in [(1,Q(3,4),{'246758310':Q(1,4),'346851270':Q(1,8),'746850321':Q(1,8),'746852301':Q(1,8)}),(2,Q(4,5),{x:Q(1,10)for x in ['046257381','046758312','246758310','346851270','746850321','746852301']})]:
 def A(v):return Q(v['046251873']+v['046351872'],2)
 V=rows[m]
 assert len(V)==[0,13,12][m] and len({tuple(v.values())for v in V})==len(V)
 assert all(51<=score(v)<=53 and score(v)+A(v)<=53 for v in V)
 face=[v for v in V if score(v)+A(v)==53]
 assert len(face)==[0,5,8][m]
 assert max(A(v)+sum(d*(v[t]-A(v))for t,d in ds.items())for v in face)==r
 assert sum(score(v)==53 for v in V)==m
 M=Q(2)+[0,Q(3,8),Q(2,5)][m]
 upper=Q(169)-(1-r)/(2*(M-r))
 assert upper==[0,Q(2196,13),Q(2703,16)][m]
 print('near-face mode',m,'distinct',len(V),'equalities',len(face),'dual',r,'floor-one escape cap',upper)
