import json,gzip,itertools as it,math
from collections import defaultdict,Counter
from fractions import Fraction as F
from functools import lru_cache
from pathlib import Path
import sys
P=Path(sys.argv[1])
@lru_cache(None)
def ob(a,t):
 f,q,*s=a.split()
 if f=='G':
  v=[int(x==y) for x,y in zip(q,t)]
  if not s:return (sum(v),)
  k=int(s[0]);return sum(v[:k]),sum(v[k:])
 if f=='Y':return (sum(x in t for x in q),)
 if f=='R':
  return tuple(sum(''.join(q[i:i+k]) in t for i in range(len(q)-k+1))for k in range(len(q),1,-1))
 assert f=='L'
 z=[0]*(len(t)+1)
 for c in q:
  b=[0]*(len(t)+1)
  for j,d in enumerate(t,1): b[j]=z[j-1]+1 if c==d else max(b[j-1],z[j])
  z=b
 return (z[-1],)
g=sorted(''.join(h) for n in range(6,10) for h in it.permutations('0123456789'.replace(str(n),''),n) if set('034568')<=set(h) and all(ob(a,''.join(h))==r for a,r in [('G 80655437 4',(1,2)),('G 8016513 5',(1,1)),('G 815164 3',(0,0))]))
assert len(g)==375
h=[t for t in g if ob('G 4860 2',t)==(0,1)]
assert len(h)==129
edges=[{h[i],h[j]} for i,j in [(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]]
sig={t:(ob('G 4860 2',t),ob('R 25046',t) if t in h else None)for t in g}
data=defaultdict(dict)
for line in gzip.open(P/'cert/outputs/trajectories.jsonl.gz','rt'):
 k,t,p=json.loads(line);assert t not in data[k];data[k][t]=p
assert len(data)==117
loss={}
for k,tab in data.items():
 assert sorted(tab)==g
 # Independently assemble actual observation cells from every literal trajectory.
 cells=defaultdict(set);actions={}; costs={}; final={}
 for t,p in tab.items():
  pref=();bal=6;used={6,7,8,9}
  for row in p:
   assert row[-1]==bal and bal>0
   a=row[0];cells[pref].add(t)
   assert actions.setdefault(pref,a)==a
   if len(row)==2:
    assert a.startswith('S ');final[t]=(pref,a[2:]);break
   ans=tuple(row[1]);assert ans==ob(a,t)
   width=len(a.split()[1]);bal-=1+(width in used);used.add(width)
   pref+=((a,ans),)
  else:raise AssertionError('missing terminal')
 for t,(pref,guess) in final.items():
  assert guess in cells[pref]
  cost=None;spent=0;used={6,7,8,9}
  for i in range(len(pref)+1):
   cell=cells[pref[:i]]
   if len({sig[q] for q in cell})==1 and not any(e<=cell for e in edges):
    cost=spent;break
   if i<len(pref):
    w=len(pref[i][0].split()[1]);spent+=1+(w in used);used.add(w)
  assert cost is not None
  costs[t]=cost
 price=sum(math.factorial(9-len(t))*c for t,c in costs.items())
 assert price==int(k.split('_')[0][1:])
 loss[k]={t for t,(_,guess) in final.items()if guess!=t}
mp=json.load(open(P/'cert/outputs/ticket-map.json'))
for f in sorted((P/'inputs').glob('primal*.json')):
 obj=json.load(open(f));ks=mp[f.stem];rs=obj['tickets'];assert len(ks)==len(rs)
 weights=[F(r[0])for r in rs];assert sum(weights)==1
 p=min(1-sum(w for k,w in zip(ks,weights) if t in loss[k])for t in g)
 assert p==F(obj['floor'])
 if f.stem=='primal-nine':
  assert all(loss[k] for k in ks) and all(not(loss[a]&loss[b])for a,b in it.combinations(ks,2))
 print(f.stem,p,len(ks))
print('INDEPENDENT OK',len(data),len(g),len(data)*len(g))

# Independent audit output:
# primal-611 80/89 38
# primal-615 255/283 38
# primal-617 82/91 38
# primal-619 75/83 39
# primal-nine 8/9 9
# INDEPENDENT OK 117 375 43875

