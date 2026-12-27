"""Different observation evaluator (position LIS / joined run histogram), explicit paid prefix, and targetwise signed receipts."""
from pathlib import Path
from itertools import permutations,combinations
from math import factorial
from bisect import bisect_left
from collections import Counter,defaultdict
import json,os
P=Path(__file__).resolve().parent;R=P/'records';RR=Path(os.environ.get('R26','guess-audit-relay6/r26'));J=lambda f:json.loads(f.read_bytes())
def answer(o,q,c,t):
 pos={d:i for i,d in enumerate(t)};seq=[pos.get(d,-11) for d in q]
 if o=='Y':return (sum(i>=0 for i in seq),)
 if o=='G':
  hits=[j for j,i in enumerate(seq)if j==i];return (len(hits),)if len(q)==1 else(sum(j<c for j in hits),sum(j>=c for j in hits))
 if o=='L':
  L=[]
  for i in seq:
   if i<0:continue
   z=bisect_left(L,i)
   if z==len(L):L.append(i)
   else:L[z]=i
  return (len(L),)
 run=0;last=-99;runs=[]
 for i in seq:
  if i==last+1 and i>=0:run+=1
  else:
   if run:runs.append(run)
   run=int(i>=0)
  last=i
 runs.append(run);return tuple(sum(max(0,r-j+1)for r in runs)for j in range(len(q),1,-1))
def decode(p):
 tag,q,children=p;mode={137:'Y',138:'L',139:'R'}.get(tag,'G');return (mode,q,tag-128 if mode=='G' else 0),children
def execute(C,B,M,p):
 reward=wins=loss=zero=0;w=lambda t:factorial(9-len(t))
 if p is None:
  z=min(C,key=lambda t:(-w(t),t));v=(B+1)*w(z)-sum(map(w,C))
  if v>0:return[v,1,len(C)-1,0]
  for t in C:
   coins=B;mask=M
   def ask(o,q):
    nonlocal coins,mask
    coins=max(0,coins-1-(mask>>len(q)&1));mask|=1<<len(q);return answer(o,q,0,t)
   digits=[x for x in '0123456789'if ask('Y',x)[0]]
   def precedes(a,b):return ask('L',a+b)==(2,)
   rank={a:0 for a in digits}
   for a,b in combinations(digits,2):rank[b if precedes(a,b) else a]+=1
   assert ''.join(sorted(digits,key=rank.get))==t and coins==0
  return[0,0,0,len(C)]
 q,children=decode(p);groups=defaultdict(list)
 for t in C:groups[answer(*q,t)].append(t)
 m={answer(*q,t):child for t,child in children};assert len(m)==len(children) and m.keys()<=groups.keys() and all(t in C for t,_ in children)
 fee=1+(M>>len(q[1])&1);assert fee<=B
 v=[execute(s,B-fee,M|1<<len(q[1]),m.get(y))for y,s in groups.items()];return list(map(sum,zip(*v)))
cert=J(R/'new-seven.json');prior=J(R/'eight-incumbent.json')['children'];parents=J(RR/'records/next-eight.json');lookup={tuple(tuple(a[3])for a in z['history']):z for z in parents};by=defaultdict(set);worlds=mass=0
for l in range(10):
 for p in permutations('0123456789'.replace(str(l),''),l):
  t=''.join(p);worlds+=1;mass+=factorial(9-l);first=answer('Y','000344568',0,t)
  if first!=(9,):continue
  z=lookup.get((first,answer('G','80655437',4,t)))
  if z:by[z['n'],answer(*z['old'],t)].add(t)
gains=0;counts=[0]*4
for z in cert:
 C=sorted(by[z['parent'],tuple(json.loads(z['y']))]);b=10;m=0
 for o,q,c,y in z['transcript']:
  assert all(answer(o,q,c,t)==tuple(y)for t in C);fee=1+(m>>len(q)&1);b-=fee;m|=1<<len(q)
 assert b==7 and m==z['M'] and C==sorted(z['C']);v=execute(C,b,m,z['plan']);assert v==z['signed'];gains+=v[0]-z['prior'];counts=[a+b for a,b in zip(counts,v)]
for z in parents:
 for y,C in z['cells'].items():assert by[z['n'],tuple(json.loads(y))]==set(C)
assert [worlds,mass,len(by)]==[986410,3628800,46] and gains==J(R/'joint.json')['gains']
out=dict(worlds=worlds,mass=mass,cellCount=len(by),newNames=counts[1]+counts[2]+counts[3],signed=counts,gains=gains)
(R/'second.json').write_text(json.dumps(out,separators=(',',':'))+'\n');print(out)
