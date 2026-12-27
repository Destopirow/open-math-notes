"""Stand-alone native observable replay on all targets: no imported game code / no JavaScript observation logic."""
from itertools import permutations,combinations
from pathlib import Path
from math import factorial
from collections import defaultdict
import json
P=Path(__file__).resolve().parent;R=P/'records'
def read(s):return json.loads((R/s).read_bytes())
D='0123456789'
def obs(mode,q,c,t):
 if mode=='Y':return (sum(t.find(x)>=0 for x in q),)
 if mode=='G':
  z=[int(a==b) for a,b in zip(q,t)]
  return (sum(z),) if len(q)==1 else (sum(z[:c]),sum(z[c:]))
 if mode=='L':
  v=[0]*(1+len(t))
  for a in q:
   prev=0
   for j,b in enumerate(t,1):
    old=v[j];v[j]=max(v[j],v[j-1],prev+(a==b));prev=old
  return (v[-1],)
 assert mode=='R'
 return tuple(sum(t.find(q[i:i+k])>=0 for i in range(len(q)-k+1)) for k in range(len(q),1,-1))
weight=lambda t:factorial(9-len(t))
def rec(S,b,M,plan):
 if plan is None:
  h=max(map(weight,S));W=sum(map(weight,S))
  if (b+1)*h>W:
   pick=min(t for t in S if weight(t)==h)
   outcomes=[(b,1,0,0) if t==pick else (-1,0,1,0) for t in S]
   return [sum(z[0]*weight(t) for t,z in zip(S,outcomes)),*map(sum,zip(*(z[1:] for z in outcomes)))]
  for t in S:
   coins=b;stock=M
   def ask(mode,q):
    nonlocal coins,stock
    coins=max(0,coins-1-((stock>>len(q))&1));stock|=1<<len(q);return obs(mode,q,0,t)
   ids=[q for q in D if ask('Y',q)==(1,)];pred={q:0 for q in ids}
   for a,z in combinations(ids,2):
    if ask('L',a+z)==(2,):pred[z]+=1
    else:pred[a]+=1
   assert coins==0 and ''.join(sorted(ids,key=pred.get))==t
  return [0,0,0,len(S)]
 tag,q,children=plan;mode={137:'Y',138:'L',139:'R'}.get(tag,'G');cut=0 if tag>=137 else tag-128
 assert all(x in D for x in q) and 1<=len(q)<=9 and (mode!='G' or (cut==0 if len(q)==1 else 1<=cut<len(q)))
 cost=1+((M>>len(q))&1);assert cost<=b
 cells=defaultdict(list);actions={}
 for t in S:cells[obs(mode,q,cut,t)].append(t)
 for t,a in children:
  y=obs(mode,q,cut,t);assert t in S and y not in actions;actions[y]=a
 return list(map(sum,zip(*(rec(Z,b-cost,M|(1<<len(q)),actions.get(y)) for y,Z in cells.items()))))
class Node:
 def __init__(self):self.act=None;self.child={};self.end=None
T=[(e,5) for e in read('true-prefix-program-final.json')]+[(e,4) for e in read('actual-four.json')];root=Node();roots=[];nc=1
for i,(r,b) in enumerate(T):
 at=root;coins=10;stock=0
 for md,q,c,y in r['transcript']:
  assert at.end is None
  if at.act is None:at.act=(md,q,c)
  assert at.act==(md,q,c);k=tuple(y)
  if k not in at.child:at.child[k]=Node();nc+=1
  at=at.child[k];coins-=1+((stock>>len(q))&1);stock|=1<<len(q)
 assert coins==b and stock==r['M'] and at.act is None and at.end is None;at.end=i;roots.append(set())
tot=mass=0
for ell in range(10):
 for digits in permutations(D.replace(str(ell),''),ell):
  t=''.join(digits);tot+=1;mass+=weight(t);n=root
  while n is not None and n.act is not None:n=n.child.get(obs(*n.act,t))
  if n is not None and n.end is not None:roots[n.end].add(t)
sums={4:[0]*4,5:[0]*4}
for i,(r,b) in enumerate(T):
 assert roots[i]==set(r['C']) and len(roots[i])==len(r['C'])
 score=rec(sorted(roots[i]),b,r['M'],r['plan']);assert score==r['signed']
 sums[b]=[x+y for x,y in zip(sums[b],score)]
assert tot==986410 and mass==3628800 and sums[5]==[5929,1035,0,0]
out=dict(worlds=tot,mass=mass,nodes=nc,covered=sum(map(len,roots)),signed=sums)
print('PY-LITERAL-UNION',out)
(R/'python-joint.json').write_text(json.dumps(out,separators=(',',':'))+'\n')
