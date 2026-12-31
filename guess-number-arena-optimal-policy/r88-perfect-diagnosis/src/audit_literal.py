"""Independent of play.py, R75/R86/R87, and both DP encodings; read only final literal trees."""
import itertools as it, math, json, hashlib
from functools import cache
from pathlib import Path
from bisect import bisect_left
from collections import defaultdict
@cache
def obs(a,t):
 f,q,*s=a.split();assert q.isdigit() and len(q)<=9 and len(q)>=1
 if f=='G':
  hits=[i for i,(u,v) in enumerate(zip(q,t))if u==v]
  if len(q)==1:assert not s;return (len(hits),)
  k=int(s[0]);assert len(s)==1 and 0<k<len(q);return (sum(i<k for i in hits),sum(i>=k for i in hits))
 assert not s
 if f=='Y':return (sum(t.find(x)>=0 for x in q),)
 if f=='R':return tuple(sum(t.find(q[i:i+k])>=0 for i in range(len(q)-k+1))for k in range(len(q),1,-1))
 assert f=='L'
 tails=[]
 for x in q:
  j=t.find(x)
  if j<0:continue
  k=bisect_left(tails,j)
  if k==len(tails):tails.append(j)
  else:tails[k]=j
 return (len(tails),)
def board():
 out=[]
 for n in range(1,10):
  allowed='0123456789'.replace(str(n),'')
  if n<6 or not set('034568').issubset(allowed):continue # Y000344568=9 requires all six
  for h in it.permutations(allowed,n):
   if not set('034568').issubset(h):continue
   # Direct positional counters, avoiding a cache of rejected hypotheses.
   if all((sum(x==y for x,y in zip(h[:c],p[:c])),sum(x==y for x,y in zip(h[c:],p[c:])))==r for p,c,r in [('80655437',4,(1,2)),('8016513',5,(1,1)),('815164',3,(0,0))]):out.append(''.join(h))
 return sorted(out)
g=board();h=[t for t in g if obs('G 4860 2',t)==(0,1)]
wt={t:math.factorial(9-len(t))for t in g};assert len(g)==375 and len(h)==129 and sum(wt.values())==400
edge=[(h[i],h[j])for i,j in [(0,8),(1,5),(1,8),(1,11),(2,4),(6,7),(7,11)]]
signal={t:(obs('G 4860 2',t),obs('R 25046',t) if t in h else None)for t in g}
trees=json.loads(Path('generated/tickets.json').read_text())
for ix,p in enumerate(trees):
 by={}
 def check(tr,cell,used=frozenset([6,7,8,9]),money=6,stopped=None):
  if stopped is None and len({signal[t]for t in cell})==1 and not any(set(e)<=cell for e in edge):stopped=6-money
  act=tr[0]
  if len(tr)==1:
   assert len(cell)==1 and act=='S '+next(iter(cell)) and stopped is not None and money>0
   name=next(iter(cell));assert name not in by;by[name]=[name,stopped,money];return
  width=len(act.split()[1]);fee=2 if width in used else 1;assert money>fee
  reps=defaultdict(set)
  for name in cell:reps[obs(act,name)].add(name)
  for lab,sub in tr[1]:check(sub,reps.pop(tuple(lab)),used|{width},money-fee,stopped)
  assert not reps
 check(p['tree'],set(g));assert sorted(by)==g
 rows=[by[k]for k in g];C=sum(wt[t]*x for t,x,y in rows);S=sum(wt[t]*y for t,x,y in rows);HS=sum(wt[t]*y for t,x,y in rows if t in h)
 dig=hashlib.sha256(json.dumps(rows,separators=(',',':')).encode()).hexdigest()
 assert (C,S,HS,dig)==(p['cost'],p['score'],p['Hscore'],p['outcome_sha256'])
 print(ix,p['mode'],p['Hopen'],C,375,S,HS,dig)
print('Independent raw board + LIS/substrings replay:',len(trees)*375,'complete physical traces')
