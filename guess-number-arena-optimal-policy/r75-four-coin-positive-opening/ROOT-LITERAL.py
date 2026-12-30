from pathlib import Path
from itertools import permutations,combinations
from math import factorial
from functools import lru_cache
import json,collections
P=Path('packet')
D='0123456789'
@lru_cache(None)
def weight(t):return factorial(9-len(t))
def val(code,q,t):
 assert 1<=len(q)<=9 and set(q)<=set(D)
 if 128<=code<=136:
  n=code-128; assert len(q)==1 and n==0 or 0<n<len(q)
  z=[int(i<len(t) and t[i]==x) for i,x in enumerate(q)]
  return (sum(z[:n]),sum(z[n:]))
 if code==137:return sum(q.count(c) for c in t)
 if code==138:
  # distinct target so LCS equals LIS in its position indices; query duplicates cannot extend it
  from bisect import bisect_left
  piles=[]
  for c in q:
   if c not in t:continue
   x=t.index(c);j=bisect_left(piles,x)
   if j==len(piles):piles.append(x)
   else:piles[j]=x
  return len(piles)
 assert code==139
 # literal query substrings -- count every occurrence separately
 ts={t[i:j] for i in range(len(t)) for j in range(i+2,len(t)+1)}
 return tuple(sum(q[i:i+n] in ts for i in range(len(q)-n+1)) for n in range(len(q),1,-1))
def groups(C,k,q):
 d=collections.defaultdict(list)
 for t in C:d[val(k,q,t)].append(t)
 return d
def run(tree,C,credit,used):
 if tree is None:
  best=sorted(C,key=lambda t:(-weight(t),t))[0]
  score=(credit+1)*weight(best)-sum(map(weight,C))
  return {t:((credit if t==best else -1) if score>0 else 0) for t in C}
 k,q,children=tree
 left=credit-1-(len(q) in used);assert left>=0
 g=groups(C,k,q);table={}
 for marker,kid in children:
  assert marker in C;v=val(k,q,marker);assert v not in table;table[v]=kid
 out={}
 for v,S in g.items():out.update(run(table.get(v),S,left,used|{len(q)}))
 assert len(out)==len(C)
 return out
def score(v):return [sum(weight(t)*s for t,s in v.items()),sum(s>0 for s in v.values()),sum(s<0 for s in v.values()),sum(s==0 for s in v.values())]
A=[];n=mass=0
for l in range(10):
 for tuple_t in permutations(D.replace(str(l),''),l):
  t=''.join(tuple_t);n+=1;mass+=factorial(9-l)
  if set('034568')<=set(t) and val(132,'80655437',t)==(1,2):A.append(t)
assert (n,mass,len(A))==(986410,3628800,7329)
A.sort()
C=A
used={8,9};credit=8
for k,q,r in [(133,'8016513',(1,1)),(131,'815164',(0,0)),(130,'4860',(0,1))]:
 C=groups(C,k,q)[r];credit-=1+(len(q) in used);used.add(len(q))
assert (len(C),credit,used,sum(map(weight,C)))==(129,5,{4,6,7,8,9},138)
C.sort()
all_alias=collections.Counter()
for w,k,q,a,s in map(str.split,(P/'cert/aliases.tsv').read_text().splitlines()):
 tree=json.loads((P/f'cert/opt129-{a}-{s}.json').read_text())
 tree[:2]=[int(k),q];v=run(tree,C,credit,used);assert min(v.values())>0
 all_alias[(int(w),score(v)[0])]+=1
assert all_alias=={(2,174):1,(2,165):1,(3,170):10,(3,159):10,(3,160):1}
print('alias independent literal',all_alias,flush=True)
result={}
for tag,expected in [('native',[22070,7325,1,3]),('rescue',[22069,7326,0,3]),('guaranteed',[22003,7329,0,0]),('positive',[22057,7329,0,0])]:
 path=P/f'cert/A.{tag}.new.json'
 v=run(json.loads(path.read_text()),A,8,{8,9});assert score(v)==expected
 result[tag]=v; print(tag,score(v),flush=True)
assert all(result['rescue'][t]==result['positive'][t] for t in A if t not in set(C))
old=run(json.loads((P/'inputs/A.native.json').read_text()),A,8,{8,9});assert score(old)[0]==22063
assert sum(weight(t)*(result['native'][t]-old[t]) for t in A)==7
print('independent literal A exterior 7200 equal; old native+7')
