from pathlib import Path
from itertools import permutations
from math import factorial
from collections import defaultdict
from fractions import Fraction as F
import json, hashlib
p=Path(__file__).resolve().parents[1]
def rd(s):return json.loads((p/s).read_text())
def weight(t):return factorial(9-len(t))
def answer(q,k,t):
 if 128<=k<=136:
  cut=k-128
  flags=[int(a==b) for a,b in zip(q,t)]
  return sum(flags[:cut]),sum(flags[cut:])
 if k==137:return sum(t.find(c)>=0 for c in q)
 if k==138:
  # literal subsequence enumeration for lengths <=9
  from itertools import combinations
  for n in range(min(len(t),len(q)),0,-1):
   for inds in combinations(range(len(q)),n):
    pos=-1
    for i in inds:
     pos=t.find(q[i],pos+1)
     if pos<0:break
    else:return n
  return 0
 assert k==139
 return tuple(sum(t.find(q[i:i+w])>=0 for i in range(len(q)-w+1)) for w in range(2,len(q)+1))
def replay(tree,C,b,stock):
 if tree is None:
  z=sorted(C,key=lambda t:(-weight(t),t))[0]
  if (b+1)*weight(z)>sum(map(weight,C)):
   return {t:b if t==z else -1 for t in C}
  return dict.fromkeys(C,0)
 k,q,chs=tree
 assert len(q) in range(1,10) and q.isdigit()
 if len(q)==1 and k<137:assert k==128
 if len(q)>1 and k<137:assert 129<=k<128+len(q)
 cost=1 if len(q) in stock else 2
 assert cost<=b
 G=defaultdict(list)
 for t in C:G[answer(q,k,t)].append(t)
 lookup={answer(q,k,t):s for t,s in chs}
 assert len(lookup)==len(chs) and set(lookup)<=set(G) and all(t in C for t,s in chs)
 ans={}
 for v,g in G.items():ans.update(replay(lookup.get(v),g,b-cost,stock-{len(q)}))
 return ans
def report(a):return (sum(weight(t)*v for t,v in a.items()),sum(v>0 for v in a.values()),sum(v<0 for v in a.values()),sum(v==0 for v in a.values()))
A=[];cnt=0;mass=0
for ln in range(10):
 for a in permutations('0123456789'.replace(str(ln),''),ln):
  t=''.join(a);cnt+=1;mass+=weight(t)
  if set('034568')<=set(t) and answer('80655437',132,t)==(1,2):A.append(t)
assert (cnt,mass,len(A))==(986410,3628800,7329)
old=rd('inputs/A.all-positive.json');new=rd('cert/A.guaranteed.json');n=replay(new,A,8,set(range(1,8)));o=replay(old,A,8,set(range(1,8)))
assert report(n)==(21975,7329,0,0) and report(o)==(21956,7329,0,0)
C=[t for t in A if answer('8016513',133,t)==(1,1)and answer('815164',131,t)==(0,0)]
assert len(C)==375
assert all(n[t]==o[t] for t in A if t not in C)
assert sum(weight(t)*n[t] for t in C)==697 and sum(weight(t)*o[t] for t in C)==678
print('actual A all 7329, positive scores',report(o),report(n),'375 ancestor',len(C),flush=True)
front=rd('inputs/frontier.json');T=front['names']
C=[t for t in C if answer('4860',130,t)==(0,1) and answer('246850381',132,t)==(2,2)]
assert sorted(C)==T
def lottery(rows):
 probs=[F(a) for a,g,t in rows];assert sum(probs)==1 and min(probs)>0
 e=[F(0)]*19
 for probability,(_,g,t) in zip(probs,rows):
  v=replay(t,T,3,{1,2,3,5});assert min(v.values())>=0 and [v[name]for name in T]==g
  for i,name in enumerate(T):e[i]+=probability*v[name]
 return min(e),sum(weight(t)*x for t,x in zip(T,e)),e
for x in front['points']:
 floor,score,e=lottery(x['primal']);assert floor>=F(x['p'])and score==F(x['v'])
floor,score,e=lottery(front['maxmin']['primal']);assert floor==F(100,121)and len(set(e))==1 and score==F(2100,121)
mix=rd('cert/min-support.json');e=[F(0)]*19;counts=[F(a)*121 for a,t in mix];assert len(mix)==16 and all(x.denominator==1 and x>0 for x in counts)and sum(counts)==121
for a,t in mix:
 v=replay(t,T,3,{1,2,3,5});assert min(v.values())>=0
 for j,name in enumerate(T):e[j]+=F(a)*v[name]
assert set(e)=={F(100,121)}
print('ten primal endpoints + maxmin + 16 physical trees with 121 tickets verified',flush=True)
