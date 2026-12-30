from pathlib import Path
from itertools import product,combinations
from collections import defaultdict
from functools import lru_cache
import json
P=Path(__file__).resolve().parent
N=[x.split()[0] for x in (P/'inputs/base/inputs/parent4').read_text().splitlines()[1:]]
def feedback(k,q,s,c=None):
 if k=='G':
  a=[i<len(s) and s[i]==v for i,v in enumerate(q)]
  return (sum(a[:c]),sum(a[c:])) if c else (sum(a),)
 if k=='Y':return (sum(x in s for x in q),)
 if k=='L':
  for r in range(len(q),0,-1):
   for ts in combinations(range(len(q)),r):
    j=0
    for i in ts:
     j=s.find(q[i],j)+1
     if not j:break
    else:return (r,)
  return (0,)
 return tuple(sum(q[i:i+l] in s for i in range(len(q)-l+1)) for l in range(len(q),1,-1))
def mkpart(ids,k,q,c=None):
 d=defaultdict(int)
 for i in ids:d[feedback(k,q,N[i],c)]|=1<<i
 return tuple(sorted(d.values()))
def run(ids):
 full=sum(1<<i for i in ids);bank={}
 for w in [1,2,3]:
  d={}
  for a in product('0123456789',repeat=w):
   q=''.join(a)
   for k,c in [('Y',None),('L',None),('R',None)]+[('G',c) for c in (range(1,w) if w>1 else [None])]:
    p=mkpart(ids,k,q,c)
    d.setdefault(p,(k,q,c))
  bank[w]=d
 def restrict(p,g):return tuple(x&g for x in p if x&g)
 @lru_cache(None)
 def two(g,w):
  n=g.bit_count()
  if n<=1:return 0
  vals=[sum(max(0,x.bit_count()-1) for x in restrict(p,g)) for p in bank[w]]
  return min(vals)
 @lru_cache(None)
 def three(g,stock):
  n=g.bit_count()
  if n<=1:return 0
  # Optimistic paid terminal, max arity 12, except the independently solved 12-name hard cell.
  x=max(0,n-12)
  if g==sum(1<<i for i in range(12)):x=1
  for w,v in [stock,stock[::-1]]:
   if x==0:break
   for p in bank[w]:
    y=sum(two(t,v) for t in restrict(p,g))
    x=min(x,y)
    if x==0:break
  return x
 out=[]
 for w in [1,2,3]:
  v=tuple(x for x in [1,2,3] if x!=w)
  for p,word in bank[w].items():
   if sum(max(0,x.bit_count()-12) for x in p)>1:continue
   t=[three(x,v) for x in p]
   if sum(t)<=1:out.append((word,sorted(x.bit_count() for x in p),sum(t)))
 print('real reply',len(ids),'banks',[(w,len(d),max(map(len,d))) for w,d in bank.items()],'optimistic candidates',out)
 return out
g=defaultdict(list)
for i,n in enumerate(N):g[feedback('R','25046',n)].append(i)
a=g[(0,0,0,0)];b=g[(0,0,0,1)]
for ids,wanted in [(a,[('G','02',1),('G','020',1)]),(b,[('G','14',1),('G','140',1)])]:
 # Equal partitions can have alternative representative words; compare exact partition per width.
 out=run(ids)
 assert len(out)==2
 assert sorted(len(x[0][1]) for x in out)==[2,3]
 for w in wanted:
  assert any(mkpart(ids,*w)==mkpart(ids,*x[0]) and len(w[1])==len(x[0][1]) for x in out)
