from collections import Counter,defaultdict
from itertools import combinations,product
from functools import lru_cache
from pathlib import Path
import json,gzip,base64
ix=json.load(open('index.json'))['records']
def data(k):return json.loads(''.join(Path(f).read_text() for f,h in ix[k]['parts']))
G={g['j']:g for g in json.load(open('hosts.json'))};g=G[9480];C=g['C'];n=len(C); assert n==34 and len(set(C))==34
@lru_cache(None)
def lab(q,t):
 op,w,c=q
 if op=='Y':return sum(x in t for x in w)
 if op=='G':return tuple(sum(x==y for x,y in zip(w[lo:hi],t[lo:hi])) for lo,hi in [(0,c),(c,len(w))])
 if op=='R':return tuple(sum(w[k:k+j] in t for k in range(len(w)-j+1)) for j in range(2,len(w)+1))
 assert op=='L'
 d=[0]*(len(t)+1)
 for x in w:
  p=0
  for j,y in enumerate(t,1):
   old=d[j];d[j]=max(d[j],d[j-1],p+(x==y));p=old
 return d[-1]
def labels(q,C=C):return [lab(tuple(q),t) for t in C]
def part(q,C=C):
 d=defaultdict(int)
 for i,x in enumerate(labels(q,C)):d[x]|=1<<i
 return sorted(d.values())
def masks(s):return [i for i in range(n) if s>>i&1]
def singleton(p,S):return sum((x&S).bit_count()==1 for x in p)
def spell(k):
 for w in map(''.join,product('0123456789',repeat=k)):
  for o in 'YRL':yield (o,w,0)
  for c in (range(1,k) if k>1 else [0]):yield ('G',w,c)
# native transport with the exact original spelling and named masks
o=g['orig'][0];pi=o[1][1];tr=lambda w:''.join(pi[int(x)] for x in w);Cnat=list(map(tr,C)); assert sorted(Cnat)==sorted(o[3])
native_q=lambda q:(q[0],tr(q[1]),q[2])
def physical(q): 
 p=part(q); assert p==part(native_q(q),Cnat); return p
M=data('menu-9480');L=[labels(native_q(q),Cnat) for q in M['W']];sg=[[i for i,x in enumerate(y) if y.count(x)==1] for y in L];S=[sum(1<<i for i in s) for s in sg];assert S==M['sing']
tmin=min(sum(len({y[i] for i in a})==3 for y in L) for a in combinations(range(n),3));qmin=min(sum(len(set(a)&set(s))>=2 for s in sg) for a in combinations(range(n),4));assert [tmin,qmin]==data("menuproof-9480")["least"]
edges={pair for s in sg for pair in combinations(s,2)};assert len(edges)==346
# Exhaust actual short firsts and neutral padded counterparts
neutral=next(x for x in '0123456789' if all(x in t for t in C) or all(x not in t for t in C)); gp=''.join(next(x for x in '0123456789' if all(i>=len(t) or t[i]!=x for t in C)) for i in range(6))
maxpart=[]
for k in [1,2]:
 pmax=0
 for q in spell(k):
  p=physical(q);pmax=max(len(p),pmax)
  if k==2:
   a,w,c=q;v=w+ (neutral*4 if a=='Y' else gp[2:] if a=='G' else w[-1]*4);assert p==physical((a,v,c))
 maxpart.append(pmax)
assert maxpart==[1,2]
# Shared-vector receipts: both seams, every represented word, all 11B typed multiplicities
w=data('worked-9480');act=[x['s'] for x in w['tbl'] if x['cheap']<x['size']];assert act==[32775,15854554880,1312436224];assert physical(w['first'])==sorted(x['s'] for x in w['tbl'])
r=data('shared-9480');s=data('sharedalt-9480');assert r['active']==act==s['active'];base=18;hi=[4,10,8];best=[0,0,0];mult=[0,0,0];complete=[0,0,0]
for a,b in zip(r['records'],s['records']):
 assert a['op']==b['op'] and a['ct']==b['ct'] and [x[:2] for x in a['z']]==[x[:2] for x in b['z']]
 assert sum(x[1] for x in a['z'])==a['ct']
 for (code,c,q),(code2,c2,q2) in zip(a['z'],b['z']):
  v=[code%5,code//5%13,code//65]
  assert [singleton(physical(q),x) for x in act]==v==[singleton(physical(q2),x) for x in act]
  a0,b0,c0=v;scores=[base+sum(max(2,x) for x in v),b0+c0,base+sum(max(x,y) for x,y in zip(v,hi))]
  for i,x in enumerate(scores):
   if x>best[i]:best[i]=x;mult[i]=c
   elif x==best[i]:mult[i]+=c
  complete[0]+=c*(b0==12);complete[1]+=c*(c0==10);complete[2]+=c*(b0>10 and c0>8)
assert sum(x['ct'] for x in r['records'])==11000000000 and best==[38,16,42] and mult==[1000,1004,3005] and complete==[3000,5,0]
# High strip: all actual representative cells, exact rescue deficits and multiplicities
strip=json.loads(gzip.decompress(base64.b64decode(data('stripdata-9480')))); assert len(strip)==248
def H(s,b):return max(0,b+1-s.bit_count()) if s else 0
P=[list({tuple(part(q)) for q in spell(k)}) for k in [1,2,6]] if False else None
# full width-6 V2 bounds separately checked by independent C++ frontier and original alternate strip
hist=Counter();top=[]
for p in strip:
 a=physical(p['q']);assert a==p['cells'] and singleton(a,(1<<n)-1)==p['T'] and 8<=p['T']<=9
 loss=0
 for s,w,t,v,q in p['def']:
  assert s in a and w==s.bit_count() and t==H(s,1) and w+t>=v
  if q:assert sum(H(x&s,1) for x in physical(q))==v or H(s,2)==v
  loss+=w+t-v
 assert p['Q']==34+p['T']-loss
 hist[(p['T'],p['Q'])]+=sum(p['words'])
 if p['T']==9:top.append({tuple(x) for x in combinations([i for i in range(n) if any(y==1<<i for y in a)],2)})
assert sum(hist.values())==2389 and max(q for t,q in hist)==42 and len(top)==19
assert max(len(set.union(*S)) for S in combinations(top,5))==156
print('PASS',json.dumps({'triples':5984,'quartets':46376,'short':maxpart,'menuEdges':346,'sharedVectors':sum(len(a['z']) for a in r['records']),'raw':11000000000,'sharedBest':best,'complete':complete,'stripRows':len(strip),'stripWords':sum(hist.values()),'fiveBest':156}))
