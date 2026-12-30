import json, math,itertools
from fractions import Fraction as F
from collections import defaultdict,Counter
from pathlib import Path
from functools import lru_cache
names=[line.split()[0] for line in Path('inputs/parent4').read_text().splitlines()[1:]]
weights=[math.factorial(9-len(t)) for t in names]
@lru_cache(None)
def feedback(a,t):
 x,q,*cut=a.split()
 assert 0<len(q)<10 and q.isdigit()
 if x=='G':
  b=[int(i<len(t) and t[i]==v) for i,v in enumerate(q)]
  if cut:
   j=int(cut[0]); assert 0<j<len(q); return (sum(b[:j]),sum(b[j:]))
  assert len(q)==1;return (sum(b),)
 if x=='Y':return (sum(t.find(c)>=0 for c in q),)
 if x=='R':return tuple(sum(t.find(q[j:j+k])>=0 for j in range(len(q)-k+1)) for k in range(len(q),1,-1))
 assert x=='L'
 tpos={v:i for i,v in enumerate(t)}
 s=[tpos[v] for v in q if v in tpos];dp=[]
 for i,v in enumerate(s):dp.append(1+max([dp[j] for j in range(i) if s[j]<v],default=0))
 return (max(dp,default=0),)
def replay(p,group=tuple(range(129)),b=5,used=frozenset((4,6,7,8,9))):
 assert group
 if len(p)==1:
  a,t=p[0].split();assert a=='S' and t in names
  return {i:b if names[i]==t else -1 for i in group}
 a,children=p; w=len(a.split()[1]); nextb=max(0,b-1-int(w in used))
 parts=defaultdict(list)
 for i in group:parts[feedback(a,names[i])].append(i)
 ch={tuple(k):v for k,v in children};assert len(ch)==len(children) and set(parts)==set(ch)
 out={}
 for k,g in parts.items():out.update(replay(ch[k],g,nextb,used|{w}))
 return out
def prize(v):return sum(weights[i]*v[i] for i in range(129))
def mode_ok(v,m):
 return min(v.values())>=0 and sum(x==0 for x in v.values())<=2 if m==1 else sum(x<=0 for x in v.values())<=1
for m,goal in [(1,F(3037,17)),(2,F(5547,31))]:
 pool=[F(0)]*129; mass=0
 for ticket in json.load(open(f'cert/lottery-{m}.json')):
  v=replay(ticket['tree']); assert mode_ok(v,m) and prize(v)==ticket['s'];p=F(ticket['p']);assert p>0;mass+=p
  for i,x in v.items():pool[i]+=p*x
 assert mass==1 and min(pool)==1 and prize(pool)==goal
 print('independent lottery',m,goal,'tight names',sum(x==1 for x in pool))
rows=[l.split(maxsplit=3) for l in Path('cert/graph.tsv').read_text().splitlines()]
es={frozenset((x,y)) for x,y,ok,_ in rows if ok=='1'}
vs=sorted(set().union(*es))
assert len(rows)==36 and len(vs)==9 and {frozenset((x,y)) for x,y,_,_ in rows}=={frozenset(s) for s in itertools.combinations(vs,2)}
mc=min(len(g) for j in range(len(vs)+1) for g in itertools.combinations(vs,j) if all(set(g)&e for e in es))
mm=max(j for j in range(1,6) if any(len(set().union(*g))==2*j for g in itertools.combinations(es,j)))
assert mc==mm==4
print('independent graph edges',len(es),'matching/cover',mm,mc,'fairness',1-F(1,mm),1-F(2,len(vs)))
# Independently sum each certified price bound using the already-pinned prior cap construction.
from pricing import Front
from credit import Credit
import board
assert names==board.C
for m,expected,exactg in [(1,F(6109,34),F(2986,17)),(2,F(9181,51),F(3000,17))]:
 d0=json.load(open(f'cert/dual-{m}.json'))['price'];d=[F(d0.get(t,0)) for t in names];assert min(d)>=0
 front=Front(m);cap=Credit(front);scores={'G 04 1':exactg}
 # Paid: group menu support summed for each possible root (prior unique defect group).
 paid=defaultdict(lambda:defaultdict(list))
 for l in Path('cert/menus.tsv').read_text().splitlines():
  q,tag,n,rest=l.split(maxsplit=3);tag=int(tag);n=int(n)
  if tag not in (0,m):continue
  fields=rest.split(maxsplit=2*n);g=tuple(map(int,fields[:n]));v=list(map(int,fields[n:2*n]))
  paid[q][g].append(sum((weights[i]+d[i])*x for i,x in zip(g,v)))
 for q,gs in paid.items():scores['paid/'+q]=sum(max(v) for v in gs.values())-sum(d)
 for a,(ceiling,_,_) in front.cheap.items():
  if a=='G 04 1':continue
  gs=cap.bounds[a]; vals=[]
  def max_increment(g,limits,budget):
   # Enumerate monotone fractional knapsack vertices by integrating sorted unit-price amounts.
   gains=F(0)
   for unit,capacity in sorted([(d[i]/weights[i],limits[i]*weights[i]) for i in g],reverse=True):
    x=min(budget,capacity);gains+=x*unit;budget-=x
   return gains
  for exc in [None,*gs]:
   sc=0;bonus=F(0);valid=True
   for g,bs in gs.items():
    soft=g==exc;bound=bs[m if soft else 0];sc+=bound
    if bound<0:valid=False;break
    refund=0 if not soft else sum(sorted([weights[i] for i in g])[-2:]) if m==1 else 2*max(weights[i] for i in g)
    budget=bound-sum(weights[i] for i in g)+refund
    if budget<0:valid=False;break
    if a=='G 04020 1' and len(g)==41:
     assert soft and budget==0
     bad=sorted(d[i] for i in cap.nine)
     bonus-=sum(bad[:2]) if m==1 else 2*bad[0]
    else:
     masks=[set(g)] if len(g)<=2 else cap.mask[a, m if soft else 1,g[0]]
     bonus+=max(max_increment(g,{i:3 if len(g)<=2 else 1+int(i in h) for i in g},budget) for h in masks)
   if valid:vals.append(min(ceiling,sc)+bonus)
  if vals:scores[a]=max(vals)
 assert max(scores.values())==expected,(m, max(scores.values()))
 print('independent all-root arithmetic',m,len(scores),expected,[q for q,x in scores.items() if x==expected])
