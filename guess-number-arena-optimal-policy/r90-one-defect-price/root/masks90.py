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

def command(k,q):
 return (f"G {q} {k-128}" if k<=136 else f"{ {137:'Y',138:'L',139:'R'}[k]} {q}")
def partition(k,q):
 d=collections.defaultdict(list)
 for i,t in enumerate(H):d[obs(command(k,q),t)].append(i)
 return [sum(1<<i for i in v) for v in d.values()]
def mask(x):return sum(int(v,16)<<(64*i) for i,v in enumerate(x))
rough=[x.split() for x in Path('inputs/rough.tsv').read_text().splitlines()]
front=[x.split() for x in Path('inputs/front.tsv').read_text().splitlines()]
assert len(rough)==186 and len(front)==45
for i,r in enumerate(rough):
 b=mask(r[4:7]);t=[v for j,v in enumerate(H) if b>>j&1]
 assert i==int(r[0]) and len(t)==int(r[2]) and sum(W[v] for v in t)==int(r[3])
 dirty=len({sig[v] for v in t})!=1 or any(e<=set(t) for e in edges)
 assert (Path('cert/cell-dirty.tsv').read_text().splitlines()[i]).split()==[str(i),str(int(dirty))]
for r in front:
 k=int(r[0]);q=r[1];ids=list(map(int,r[9:]));actual=partition(k,q)
 assert set(actual)=={mask(rough[j][4:7]) for j in ids},(k,q,ids)
 assert all(int(rough[j][1])==(23^(1<<(len(q)-1))) for j in ids)
assert len({(r[1],mask(r[4:7])) for r in rough})==186
for r in Path('inputs/aliases.tsv').read_text().splitlines():
 w,k,q,k2,q2,*_=r.split(); assert len(q)==len(q2)==int(w) and set(partition(int(k),q))==set(partition(int(k2),q2))
print('45 front classes, all 186 literal masks/inventories/weights/dirty labels and aliases PASS')
# Independent lower-bound arithmetic after the covering/replay proof.
summary=Path('cert/summary.log').read_text().splitlines();cheap=[x.split() for x in summary if x.startswith('cheap ')];assert len(cheap)==39
for r in cheap:
 if r[-1]=='R87-impossible':assert int(r[4])==100000000;continue
 vals=[list(map(int,x.split(':')[1].split(','))) for x in r[5:]]
 lower=min(538+sum(v[j==i] for j,v in enumerate(vals)) for i in range(len(vals)))
 assert int(r[4])==min(lower,100000000)
assert [(r[1],r[2]) for r in cheap if int(r[4])==796]==[('129','04'),('129','040')]
print('39 assembled lower bounds and unique 796 representative classes PASS')
