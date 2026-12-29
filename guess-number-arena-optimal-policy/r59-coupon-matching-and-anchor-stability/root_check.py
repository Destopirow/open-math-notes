import itertools as I, json, math, collections as C, pathlib, bisect, random
P=pathlib.Path(__file__).resolve().parent
if not (P/'cert').is_dir(): P=P/'frozen'
D='0123456789'
def green(q,t,c):
 return (sum(q[i]==t[i] for i in range(min(c,len(t)))),sum(q[i]==t[i] for i in range(c,min(len(q),len(t)))))
def read(k,q,t):
 assert 1<=len(q)<=9 and all(x in D for x in q)
 if k==137:return sum(t.count(x) for x in q)
 if k==138:
  tails=[]
  for x in q:
   j=t.find(x)
   if j<0:continue
   h=bisect.bisect_left(tails,j)
   if h==len(tails):tails.append(j)
   else:tails[h]=j
  return len(tails)
 if k==139:return tuple(sum(t.find(q[i:i+l])>=0 for i in range(len(q)-l+1)) for l in range(2,len(q)+1))
 c=k-128;assert (len(q)==1 and c==0) or 1<=c<len(q)
 return green(q,t,c)
# Ordering must match original comparator (RED lengths reversed)
def order(k,v):return v[::-1] if k==139 else v
def weight(t):return 1 if len(t)==9 else 2
def partition(k,q,ts):
 o=C.defaultdict(list)
 for t in ts:o[read(k,q,t)].append(t)
 return o
def eval_(ts,b,used,tree,ret=None):
 assert b>=0 and ts
 if tree is None:
  g=min(ts,key=lambda t:(-weight(t),t));w=weight(g)
  val=b*w-sum(weight(t) for t in ts if t!=g)
  if ret is not None:
   for t in ts:
    assert t not in ret
    ret[t]=(b*weight(t) if t==g else -weight(t)) if val>0 else 0
  return max(0,val)
 k,q,cs=tree;fee=1+(len(q) in used);assert b>=fee
 gs=partition(k,q,ts);m={}
 for t,x in cs:
  label=read(k,q,t);assert t in gs[label] and label not in m;m[label]=x
 return sum(eval_(group,b-fee,used|{len(q)},m.get(label),ret) for label,group in gs.items())
N=[''.join(x) for x in I.permutations('012345678')]+[''.join(x) for d in '129' for x in I.permutations('034568'+d)]
assert len(N)==378000 and len(set(N))==len(N)
def load(p):return json.loads((P/p).read_text())
def descend(ts,tree,addr):
 b=8;stock={8,9}
 for i in addr:
  k,q,cs=tree;groups=partition(k,q,ts); lab=sorted(groups,key=lambda x: order(k,x))[i]
  ts=groups[lab];tree={read(k,q,x):z for x,z in cs}.get(lab);b-=1+(len(q) in stock);stock.add(len(q))
 return ts,tree,b,stock
import hashlib
bests=load('cert/best.json');bounds=load('cert/ranges.json');env=load('cert/envelopes.json');proof=load('cert/proof.json')
for side,q in [('A','80655437'),('B','80655431')]:
 ts=[t for t in N if green(q,t,4)==(1,2)];assert len(ts)==7329
 tree=load(f'inputs/{side}.hull.json');ret={};val=eval_(ts,8,{8,9},tree,ret);assert val==proof[side];print(side,'native tree',val,flush=True)
 if side=='B':T=ts;P0=tree;B,tr,b,stock=descend(T,P0,[4,1]);B0,_,_,_=descend(T,P0,[4,0]);assert(len(B),sum(map(weight,B)),len(B0),b,stock)==(231,235,375,6,{6,7,8,9})
assert all('0' in t and len(t)==len(set(t)) and t[4]!='3' for t in B+B0)
anchors=partition(130,'6082',B);a=[anchors[z] for z in [(0,0),(0,1),(1,0)]];tail=[t for t in B if not any(t in g for g in a)];assert [len(g) for g in a]==[51,55,54] and list(map(lambda g:sum(map(weight,g)),a))==[52,57,55];assert len(tail)==71 and all(weight(t)==1 for t in tail)
strong=partition(131,'6082',B);children={read(131,'6082',t):x for t,x in tr[2]};assert [eval_(g,5,stock|{4},children.get(z)) for g,z in zip(a,[(0,0),(0,1),(1,0)])]==[104,99,122]
assert eval_(B,6,stock,tr)==523
# Independently verify each new policy on the full actual C12 path, all 25 real cells.
def splice(ts,tree,addr,new):
 if not addr:return new
 k,q,ch=tree;g=partition(k,q,ts);lab=sorted(g,key=lambda x:order(k,x))[addr[0]]
 return [k,q,[[t,splice(g[lab],v,addr[1:],new) if read(k,q,t)==lab else v] for t,v in ch]]
def key(g):return 'j'+hashlib.sha256(','.join(sorted(g)).encode()).hexdigest()[:12]
def counts(ts,b,stock,tree):
 ret={};score=eval_(ts,b,stock,tree,ret);return [score,sum(v>0 for v in ret.values()),sum(v<0 for v in ret.values()),sum(v==0 for v in ret.values())]
seen=set();grs={}
for lab,e in env.items():
 _,k,q=lab.split(':');k=int(k);g=partition(k,q,B);grs[lab]=g;cs=[];tailbounds=[];anchorbounds=[]
 for l,gg in g.items():
  j=key(gg);seen.add(j);v,p=bests[j];r=bounds[j];assert counts(gg,5,stock|{5},p)[0]==v==r[2];assert r[:2]==[len(gg),sum(map(weight,gg))];cs.append([gg[0],p] if p else None);(anchorbounds if any(set(gg)==set(z) for z in a) else tailbounds).append([r[2],r[5]])
 new=[k,q,[x for x in cs if x]];assert counts(B,6,stock,new)==e['parent'];assert counts(T,8,{8,9},splice(T,P0,[4,1],new))==e['C12'];assert [sum(v[i] for v in tailbounds) for i in [0,1]]==e['tail'];assert [sum(v[i] for v in anchorbounds) for i in [0,1]]==e['anchors']
 print(lab,'signed parent & C12',e['parent'],e['C12'],flush=True)
assert seen==set(bests)==set(bounds) and len(seen)==25
base=grs['B:131:60823'];ref=grs['B:131:60824'];assert {frozenset(x) for x in base.values()}=={frozenset(x) for x in strong.values()};gains=[]
for gg in base.values():
 subs=[v for v in ref.values() if set(v)<=set(gg)];assert sum(map(len,subs))==len(gg)
 if len(subs)>1:
  b=bounds[key(gg)];r=[bounds[key(x)] for x in subs];assert b[2]==b[5] and all(x[2]==x[5] for x in r);gains.append(sum(x[2] for x in r)-b[2])
assert sorted(gains)==[1,2,8]
assert bounds[key(a[2])][5]==117 and 122-117==5
# Independent all cheap queries scan using separate literal answers and short-circuit checks.
winners=[]
for w in range(1,6):
 for q in map(''.join,I.product(D,repeat=w)):
  for k in [137,138,139]+[128+i for i in (range(1,w) if w>1 else [0])]:
   labs=[]
   for g in a:
    l=read(k,q,g[0]);
    if l in labs or any(read(k,q,t)!=l for t in g[1:]):break
    labs.append(l)
   if len(labs)==3 and not any(read(k,q,t) in labs for t in tail):winners.append((w,k,q))
expected={(int(w),int(k),q) for w,k,q,*_ in map(str.split,(P/'cert/anchors.tsv').read_text().splitlines())};assert set(winners)==expected and len(winners)==11
print('All native cheap candidates independent literal',winners,flush=True)
# Repair and weighted donor inequality exact counting on real labels, no packed mode labels.
Q=partition(132,'608464',B);ys=list(Q);assert len(ys)==8
M=[{y:sum(weight(t) for t in Q[y] if t in g) for y in ys} for g in a+[tail]]
z=min((164-sum(M[i][y]-M[3][y] for i,y in enumerate(yyy)),yyy) for yyy in I.permutations(ys,3));assert z[0]==3 and 475+len(ys)+5*z[0]==498
lost=[t for i,g in enumerate(a) for t in g if read(132,'608464',t)!=z[1][i]]+[t for t in tail if read(132,'608464',t) in z[1]];assert set(lost)==set(proof['worked_paid_repair'][4]);print('exact assignment repair',z,lost,flush=True)
# Verify arithmetic and prefix matching independently: each weak coupon first use mapped to a distinct strong coupon.
from collections import deque
W={1,2,3,4};S={1,2,3,5};seen={(frozenset(),frozenset())};q=deque(seen)
while q:
 x,y=q.popleft();assert len(x&W)<=len(y&S)
 for w in range(1,10):
  d=5 if w==4 and w not in x else w;k=(x|{w},y|{d})
  if k not in seen:seen.add(k);q.append(k)
assert len(seen)==768
assert 79+83+104+239==505 and 21453+368+198==22019 and 22030-21453==577
print('R59 independent receipts, all cheap native candidates, refinement, repair, prefix states and arithmetic PASS',flush=True)
