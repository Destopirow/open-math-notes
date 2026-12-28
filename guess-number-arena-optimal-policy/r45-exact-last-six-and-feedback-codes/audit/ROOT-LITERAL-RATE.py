"""Separate literal scoring, exhaustive set partitions and Huffman audit for R45."""
import json, math, itertools, heapq, collections, functools, hashlib, base64, zlib
from pathlib import Path
from functools import lru_cache
J=lambda p:json.loads(Path(p).read_text())
@lru_cache(None)
def wt(s): return math.factorial(9-len(s))
@lru_cache(None)
def reply(t,kind,q):
 if kind==137: return sum(t.find(c)>=0 for c in q)
 if kind==138:
  # Subsequence of query, descending length; at most nine, cached.
  for l in range(min(len(q),len(t)),0,-1):
   for sub in itertools.combinations(q,l):
    it=iter(t)
    if all(any(a==c for a in it) for c in sub):return l
  return 0
 if kind==139:
  return tuple(sum(t.find(q[i:i+k])>=0 for i in range(len(q)-k+1)) for k in range(2,len(q)+1))
 assert 128<=kind<=136 and (len(q)==1 and kind==128 or 0<kind-128<len(q))
 pair=[0,0]
 for i,c in enumerate(q[:len(t)]):
  if t[i]==c:pair[i>=kind-128]+=1
 return tuple(pair)
def group(T,k,q):
 d={}
 for t in T:d.setdefault(reply(t,k,q),[]).append(t)
 return d
def mass(T):return sum(map(wt,T))
def replay(T,b,m,p):
 if p is None:
  winner=max(T,key=wt); gain=(b+1)*wt(winner)-mass(T)
  return (gain,1,len(T)-1,0) if gain>0 else (0,0,0,len(T))
 k,q,edges=p;assert q.isdigit() and 1<=len(q)<=9
 w=len(q);fee=1+bool(m&(1<<w));assert b>=fee
 d=group(T,k,q);f={}
 for t,s in edges:
  assert t in T;a=reply(t,k,q);assert a not in f;f[a]=s
 return tuple(map(sum,zip(*(replay(T0,b-fee,m|1<<w,f.get(a)) for a,T0 in d.items()))))
C=J('inputs/names-1507.json'); universe=0; weight=0; actual=set()
# First physical observation only passes for names containing every digit in the query.
for n in range(10):
 for a in itertools.permutations('0123456789'.replace(str(n),''),n):
  t=''.join(a);universe+=1;weight+=math.factorial(9-n)
  if set('034568')<=set(t) and reply(t,132,'80655437')==(3,0):actual.add(t)
assert universe==986410 and weight==3628800 and actual==set(C) and len(C)==1507
# Compare every unchanged sibling before descending to the actual modified subtree.
old=J('plans/installed-1507.json');new=J('cert/installed-r45.json');T=C;b=8;m=768
for a in [(1,1),(2,0)]:
 assert old[:2]==new[:2]; k,q=old[:2]; o={reply(t,k,q):s for t,s in old[2]}; n={reply(t,k,q):s for t,s in new[2]}; assert o.keys()==n.keys() and all(o[x]==n[x] for x in o if x!=a)
 T=group(T,k,q)[a];old,new=o[a],n[a];b-=1+bool(m&(1<<len(q)));m|=1<<len(q)
assert (len(T),mass(T),b,m)==(105,114,6,864)
assert replay(C,8,768,J('plans/installed-1507.json'))==(5719,1507,0,0)
assert replay(C,8,768,J('cert/installed-r45.json'))==(5722,1507,0,0)
assert replay(T,b,m,old)==(308,105,0,0) and replay(T,b,m,new)==(311,105,0,0)
assert new==J('cert/7-6345125-2.plan')
Path('audit/root-105.txt').write_text(''.join(f'{t} {wt(t)}\n' for t in T))
print('Independent world, unchanged sibling trees and native +3 PASS',flush=True)
# R44 pooled fee regression using raw partitions: width-one constants exactly when both alphabet and first digit identical.
R44=J('records/fixed.json');root_old=J('plans/installed-1507.json');pooled=[]
k,q,E=root_old;T1=group(C,k,q)[(1,1)];p1=next(s for t,s in E if reply(t,k,q)==(1,1));k,q,E=p1
for st in J('records/ledger.json')['stages']:
 a=divmod(st['y'],10);post=group(T1,k,q)[a];g=group(post,st['k'],st['q'])
 for t0 in g.values():
  n,W,v,f,p=R44[st['id']+'-'+t0[0]];assert n==len(t0) and W==mass(t0)
  if n>1:
   constant=all(len(group(t0,k0,c))==1 for c in '0123456789' for k0 in (128,137,138,139))
   same=len({frozenset(t) for t in t0})==len({t[0] for t in t0})==1
   assert same==constant
   if constant:pooled.append(f[0]-2*W)
assert len(R44)==27 and len(pooled)==9 and min(pooled)==2
print('R44 pooled fee regression PASS',pooled,flush=True)
for q,score in [('6345125',311),('7345134',310)]:
 plan=J(f'cert/7-{q}-2.plan');assert replay(T,b,m,plan)==(score,105,0,0)
 bins=list(group(T,139,q).values());n=len(bins);weights=[mass(g) for g in bins];menu=J(f'cert/7-{q}-2.menu');front=J(f'cert/frontier{q}.json');vals=[]
 for i,c in enumerate(bins):
  row=menu[i];assert (row['first'],row['n'],row['mass'])==(c[0],len(c),weights[i])
  for j,(lo,hi,p) in row['choices'].items():
   assert lo<=hi and replay(c,5,992,p)[0]==lo and (p is None or min(5,len(p[1]))==int(j))
  vals.append(max(z[0] for z in row['choices'].values()));assert vals[-1]==max(z[1] for z in row['choices'].values())
 assert sum(vals)==score and vals==front['values'] and weights==front['mass']
 for k in range(1,6):
  for cc in itertools.combinations(range(1,6),k):
   key=''.join(map(str,cc));x=[sum(max(r['choices'][str(j)][a] for j in cc) for r in menu) for a in (0,1)];assert x==front['menus'][key]
 if q=='6345125':
  assert menu[1]['choices']['1'][:2]==[36,36] and menu[1]['choices']['1'][2][:2]==[137,'0']
  assert all(len(group(bins[1],k,c))==1 for c in '0123456789' for k in (128,137,138,139))
 # Evaluate every present certificate and independently find the valid deficit band.
 data=J(f'cert/rate{q}.json');U=(1<<n)-1;loss=[0]*(U+1);ok={};mw=[0]*(U+1)
 for s in range(1,U+1):
  bs=[i for i in range(n) if s>>i&1];W=sum(weights[i] for i in bs);mw[s]=W;target=sum(vals[i] for i in bs)
  # Any two disjoint subsets have deficit lower bound at least the sum.
  d=(s-1)&s;bound=0
  while d:
   if d&(s&-s):bound=max(bound,loss[d]+loss[s^d])
   d=(d-1)&s
  if bound>3:loss[s]=bound;continue
  r=data[str(s)];assert r['mask']==s and r['sum']==target and 0<=r['lo']<=r['hi']<=target
  if len(bs)>1:assert replay([t for i in bs for t in bins[i]],5,992,r['plan'])[0]>=r['lo']
  loss[s]=max(bound,target-r['hi'])
  if loss[s]<=3:assert target-r['lo']==loss[s];ok[s]=loss[s]
 assert {str(s):[k,k] for s,k in ok.items()}==front['nearMasks']
 # Restricted growth enumeration of ALL set partitions (Bell numbers), then classical Huffman heap.
 # This algorithm differs from the author's binary-tree DP.
 results=[[] for _ in range(4)];seen=0;blocks=[]
 def walk(i):
  global seen
  if i==n:
   seen+=1; d=sum(ok.get(s,4) for s in blocks)
   if d>3:return
   h=[mw[s] for s in blocks];heapq.heapify(h);cost=0
   while len(h)>1:a=heapq.heappop(h)+heapq.heappop(h);cost+=a;heapq.heappush(h,a)
   for t in range(d,4):results[t].append((len(blocks),cost,tuple(blocks)))
   return
  x=1<<i
  for j in range(len(blocks)):
   blocks[j]|=x;walk(i+1);blocks[j]^=x
  blocks.append(x);walk(i+1);blocks.pop()
 walk(0);assert seen=={10:115975,11:678570}[n]
 for d,r in enumerate(results):
  labels=min(x[0] for x in r);bits=min(x[1] for x in r);a=front['achieved'][d]
  assert (len(r),labels,bits,sum(x[0]==labels for x in r),sum(x[1]==bits for x in r),sum(x[:2]==(labels,bits) for x in r))==(a['partitions'],a['minLabels'],a['minBitsPer114'],a['labelTies'],a['bitTies'],a['bothTies'])
 if q=='6345125':
  assert min(x[1] for x in results[2] if x[0]==9)==298 and [x for x in results[2] if x[1]==297]==[(10,297,(129,2,4,8,16,32,64,256,512,1024))]
 print('Head',q,'all partitions',seen,'near masks',len(ok),'loss 0..3',[(len(r),min(x[0] for x in r),min(x[1] for x in r)) for r in results],flush=True)
f,g=[J(f'cert/frontier{q}.json')['menus'] for q in ('6345125','7345134')]
for k in range(1,4):
 assert (max(x[1] for j,x in f.items() if len(j)==k),max(x[1] for j,x in g.items() if len(j)==k))==[(305,309),(309,310),(311,310)][k-1]
assert f['34']==g['34']==[309,309] and f['45']==[307,307] and g['45']==[310,310]
for k in f:
 if len(k)==2:assert f[k][1]<=309 and g[k][1]<=310 and f[k][1]+2*g[k][1]<=927
print('ROOT LITERAL RATE PASS',flush=True)
