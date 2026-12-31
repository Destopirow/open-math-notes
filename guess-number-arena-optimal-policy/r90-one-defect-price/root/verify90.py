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
   assert a.startswith('S ') and a[2:] in x and stop is not None
   if len(x)>1:cl.append(tuple(sorted(x)))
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

F=fractions.Fraction
def metrics(tree):
 o,cl=replay(tree)
 rows=[(t,*o[t]) for t in G]
 return (sum(W[t]*o[t][0] for t in G),sum(o[t][1]>0 for t in G),sum(W[t]*o[t][1] for t in G),sum(W[t]*o[t][1] for t in H),hashlib.sha256(json.dumps(rows,separators=(',',':')).encode()).hexdigest(),frozenset(t for t in G if o[t][1]<=0),cl)
t=json.loads(Path("cert/tickets.json").read_text())
assert len(t)==17
for a in t:
 c,n,s,hs,hsh,b,cl=metrics(a["tree"])
 assert (c,n,s,hs,hsh)==(a["price"],a["positives"],a["score"],a["Hscore"],a["outcome_sha256"])
 assert b=={a["miss"]} and len(cl)==1 and len(cl[0])==2
 print(a["branch"],c,n,s,hs,a["miss"],hsh)
import tarfile,io,copy
def nested(buf,key):
 with tarfile.open(fileobj=io.BytesIO(buf),mode="r:gz") as tar:
  for k in (key,key.removeprefix("./"),"./"+key.removeprefix("./")):
   try:return tar.extractfile(k).read()
   except KeyError:pass
  raise KeyError(key)
r89=Path("inputs/R89-AUDIT.tar.gz").read_bytes()
r88=nested(r89,"./inputs/R88-AUDIT.tar.gz")
r87=nested(r88,"./inputs/R87-AUDIT.tar.gz")
def jdata(raw,key):
 for k in [key,"./"+key]:
  try:return json.loads(nested(raw,k))
  except KeyError:pass
 raise ValueError(key)
p87=jdata(r87,"cert/tickets87.json")
for a in p87:
 c,n,*_=metrics(a["tree"]);assert (c,n)==(a["cost"],a["pos"])
base=next(a["tree"] for a in p87 if a["cost"]==611)
c,n,s,hs,hsh,b,cl=metrics(base)
assert len(cl)==1 and len(cl[0])==3 and n==373
def substitute(n,old,new):
 if len(n)==1:
  if n[0]=="S "+old:n[0]="S "+new
 else:
  for _,ch in n[1]:substitute(ch,old,new)
triple=set(cl[0]);old=next(iter(triple-b))
tickets=[]
for h in sorted(triple):
 z=copy.deepcopy(base);substitute(z,old,h)
 cc,nn,_,_,_,bb,_=metrics(z);assert (cc,nn)==(611,373) and bb==triple-{h};tickets.append((cc,bb))
for a in jdata(r89,"cert/six-tickets.json"):
 cc,nn,ss,_,_,bb,_=metrics(a["tree"]);assert (cc,nn,ss)==(a["price"],a["positives"],a["score"]);tickets.append((cc,bb))
pf=next(a["tree"] for a in jdata(r88,"cert/tickets.json") if a["mode"]=="lexC" and a["Hopen"]=="04")
cc,nn,_,_,_,bb,_=metrics(pf);assert (cc,nn)==(813,375) and not bb;tickets.append((cc,bb))
assert len(tickets)==10 and len(set.union(*(set(x) for _,x in tickets)))==9
assert [c for c,_ in tickets]==[611]*3+[796]*2+[799]*2+[803]*2+[813]
for p in [F(i,385) for i in range(386)]+[F(5,6),F(368,385)]:
 rem=F(1);pr=[]
 for c,nn,cap in [(611,3,3*(1-p)/2),(796,2,2*(1-p)),(799,2,2*(1-p)),(803,2,2*(1-p)),(813,1,F(1))]:
  v=min(rem,cap);rem-=v;pr.extend([v/nn]*nn)
 assert rem==0 and sum(pr)==1
 floor=min(1-sum(q for q,(_,b) in zip(pr,tickets) if x in b) for x in G)
 cost=sum(q*c for q,(c,b) in zip(pr,tickets))
 assert floor>=p
 if p==F(5,6):assert cost==F(2254,3)
 if p==F(368,385):assert cost==796
print("6375 new paths, 10 complete fairness policies, 388 exact rational feasibility checks PASS")
