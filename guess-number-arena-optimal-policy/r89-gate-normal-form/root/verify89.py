import itertools as it, math, json, collections, fractions, hashlib
from pathlib import Path
from functools import lru_cache
@lru_cache(None)
def obs(a,t):
 kind,q,*rest=a.split(); assert q.isascii() and q.isdigit() and 1<=len(q)<=9
 if kind=='G':
  v=[i<len(t) and c==t[i] for i,c in enumerate(q)]
  if len(q)==1: assert not rest; return (sum(v),)
  cut=int(rest[0]);assert len(rest)==1 and 0<cut<len(q);return sum(v[:cut]),sum(v[cut:])
 assert not rest
 if kind=='Y':return (sum(t.count(c)>0 for c in q),)
 if kind=='R':return tuple(sum(q[i:i+k] in t for i in range(len(q)-k+1)) for k in range(len(q),1,-1))
 assert kind=='L'; dp=[0]*(len(t)+1)
 for c in q:
  row=[0]
  for j,b in enumerate(t):row.append(dp[j]+1 if c==b else max(row[-1],dp[j+1]))
  dp=row
 return (dp[-1],)
G=[]
for n in (6,7,9): # n=8 excludes required 8, n=6 excludes required 6; explicitly test all n below
 pass
for n in range(1,10):
 alphabet=set('0123456789')-{str(n)}
 if not set('034568')<=alphabet or n<6:continue
 for x in it.permutations(sorted(alphabet),n):
  t=''.join(x)
  if not set('034568')<=set(t):continue
  if obs('G 80655437 4',t)==(1,2) and obs('G 8016513 5',t)==(1,1) and obs('G 815164 3',t)==(0,0):G.append(t)
G.sort();H=[t for t in G if obs('G 4860 2',t)==(0,1)]
assert len(G)==375 and len(H)==129
W={t:math.factorial(9-len(t)) for t in G}; assert sum(W.values())==400 and sum(W[t] for t in H)==138
sig={t:(obs('G 4860 2',t),obs('R 25046',t) if t in H else ()) for t in G}
edges=[{H[i],H[j]} for i,j in [(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]]
print('independent board',len(G),len(H),len(set(sig.values())),len(edges))
def replay(tree):
 outcomes={};cl=[]
 def visit(n,x,used,coin,stop):
  assert x and coin>0
  if stop is None and len({sig[t] for t in x})==1 and all(not a<=x for a in edges):stop=6-coin
  a=n[0]
  if len(n)==1:
   assert a.startswith('S ') and a[2:] in x and stop is not None and len(x)<=2
   if len(x)==2:cl.append(tuple(sorted(x)))
   for t in x:assert t not in outcomes;outcomes[t]=(stop,coin if t==a[2:] else -1)
   return
  w=len(a.split()[1]);fee=1+(w in used);assert coin>fee
  groups=collections.defaultdict(set)
  for t in x:groups[obs(a,t)].add(t)
  for lab,child in n[1]:visit(child,groups.pop(tuple(lab)),used|{w},coin-fee,stop)
  assert not groups
 visit(tree,set(G),{6,7,8,9},6,None)
 assert set(outcomes)==set(G)
 return outcomes,cl
bad=[]
tickets=json.loads(Path('cert/six-tickets.json').read_text());assert len(tickets)==6
for a in tickets:
 o,cl=replay(a['tree']);c=sum(W[t]*o[t][0] for t in G);pos=sum(o[t][1]>0 for t in G);s=sum(W[t]*o[t][1] for t in G);miss=[t for t in G if o[t][1]<=0];assert len(miss)==1 and len(cl)==1 and miss[0] in cl[0] and miss[0] not in bad;bad+=miss
 assert (c,pos,s,miss[0])==(a['price'],a['positives'],a['score'],a['miss'])
 print(c,pos,s,miss[0],cl)
assert [a['price'] for a in tickets]==[796,796,799,799,803,803]
F=fractions.Fraction
assert sum(F(a['price'],6) for a in tickets)==F(2398,3)
assert len(set(bad))==6
for p in [F(i,60) for i in range(61)]:
 rem=F(1); cost=F(0)
 for a in tickets:
  q=min(rem,1-p); rem-=q;cost+=q*a['price']
 cost+=813*rem
 assert cost==(796 if p<=F(1,2) else 793+6*p if p<=F(3,4) else 781+22*p if p<=F(5,6) else 731+82*p)
print('2250 complete literal trajectories and 61 exact rational portfolio checks PASS')
