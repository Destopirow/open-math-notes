import itertools as I, json, math, collections as C, pathlib, bisect, random
P=pathlib.Path(__file__).resolve().parent
if (P/'frozen').is_dir():P=P/'frozen'
D='0123456789'
def green(q,t,c):
 return (sum(q[i]==t[i] for i in range(min(c,len(t)))),sum(q[i]==t[i] for i in range(c,min(len(q),len(t)))))
def read(k,q,t):
 assert 0<=len(q)<=9 and all(x in D for x in q)
 if not q:return 0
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
def key(ts):return 'n'+str(len(ts))+'-'+hashlib.sha256(('\n'.join(sorted(ts))+'\n').encode()).hexdigest()[:6]
def splice(ts,tree,addr,new):
 if not addr:return new
 k,q,ch=tree;g=partition(k,q,ts);lab=sorted(g,key=lambda x:order(k,x))[addr[0]]
 return [k,q,[[t,splice(g[lab],v,addr[1:],new) if read(k,q,t)==lab else v] for t,v in ch]]
best=load('cert/best.json'); proof=load('cert/proof.json'); roles=load('cert/roles.json');signed=load('cert/signed.json')
for side,q in [('A','80655437'),('B','80655431')]:
 ts=sorted(t for t in N if green(q,t,4)==(1,2)); assert len(ts)==7329
 tree=load(f'inputs/{side}.hull.json');v=eval_(ts,8,{8,9},tree);assert v=={'A':22030,'B':21976}[side]
 if side=='B':T=ts;B,tr,b,stock=descend(T,tree,[4,0]);BT=tree
assert (len(B),sum(map(weight,B)),b,stock)==(375,400,6,{6,7,8,9})
assert eval_(B,b,stock,tr)==761
og=partition(130,'4860',B); seven=[g for y,g in og.items() if y not in [(0,0),(1,0)]]
assert sorted(map(len,seven))==[4,6,12,22,32,69,129] and sum(sum(map(weight,g)) for g in seven)==299
def counts(ts,b,used,tree):
 ret={};v=eval_(ts,b,used,tree,ret);return [v,sum(x>0 for x in ret.values()),sum(x<0 for x in ret.values()),sum(x==0 for x in ret.values())],ret
rows=[]
for label,k,q,v in [('neutral',130,'48601',705),('mixed',131,'48205',732),('other',131,'48405',714)]:
 g=partition(k,q,B); assert all(any(set(x)==set(z) for z in g.values()) for x in seven);ch=[]
 for y,z in sorted(g.items(),key=lambda x:order(k,x[0])):
  j=key(z);s,p=best[j];assert eval_(z,5,stock|{5},p)==s
  if p:ch.append([z[0],p])
 pol=[k,q,ch];r,ret=counts(B,b,stock,pol);full,_=counts(T,8,{8,9},splice(T,BT,[4,0],pol));assert r==signed[label]['parent'] and full==signed[label]['C12'] and r[0]==v
 for t in sorted(B):
  x=ret[t];rows.append('\t'.join(map(str,[label,t,weight(t),'correct' if x>0 else 'wrong' if x<0 else 'safe',x//weight(t)])))
 print(label,r,full,flush=True)
assert (P/'cert/receipts.tsv').read_text()=='\n'.join(rows)+'\n'
Z=partition(131,'48205',B)[(1,0)];assert len(Z)==33;H=partition(130,'4860',Z);assert sorted(map(len,H.values()))==[4,29] and all(weight(t)==1 for t in Z)
assert sorted(eval_(g,5,stock|{5},best[key(g)][1]) for g in H.values())==[16,66]
w=load('cert/literal-and-joint.json');p=w['062']['P'];g=partition(129,'062',Z)
assert [(len(z),eval_(z,4,stock|{3,5}, {read(129,'062',t):a for t,a in p[2]}[y])) for y,z in sorted(g.items())]==[(4,12),(14,24),(4,12),(7,15),(4,12)]
assert counts(Z,5,stock|{5},p)[0]==w['062']['signed']==[75,33,0,0]
assert counts(Z,5,stock|{5},w['4860']['P'])[0]==w['4860']['signed']==[41,28,0,5]
assert counts(Z,5,stock|{5},load('cert/nonrevealing74.json'))[0]==[74,33,0,0]
z14=g[(0,1)];gr=partition(139,'503164258',z14);assert sorted(map(len,gr.values()))==[1]*10+[2]*2
print('33 true receipts and 14 paid RED',sorted(map(len,gr.values())),flush=True)
# Independent complete fresh word census of the seven intact sets
found=[]
for w in range(1,6):
 for q in map(''.join,I.product(D,repeat=w)):
  for k in [137,138,139]+[128+i for i in (range(1,w) if w>1 else [0])]:
   labs=[]
   for x in seven:
    l=read(k,q,x[0])
    if l in labs or any(read(k,q,t)!=l for t in x[1:]):break
    labs.append(l)
   if len(labs)==7 and all(read(k,q,t) not in labs for y,z in og.items() if y in [(0,0),(1,0)] for t in z):found.append((w,k,q))
assert len(found)==19 and [x for x in found if x[0]==4]==[(4,130,'4860')]
print('fresh census',found,flush=True)
# Independently evaluate exact half-LCS max split against LIS for many all-width literal words
rng=random.Random(60)
for w in range(1,10):
 for _ in range(1000):
  q=''.join(rng.choices(D,k=w));t=rng.choice(Z);c=rng.randrange(w+1)
  x=max(read(138,q[:c],t[:j])+read(138,q[c:],t[j:]) for j in range(len(t)+1)) if c not in (0,w) else read(138,q,t)
  assert x==read(138,q,t)
print('R60 independent literal replay / fresh census / split LCS PASS',flush=True)
