import itertools as I, json, math, collections as C, pathlib, bisect, random, sys
P=pathlib.Path(__file__).resolve().parent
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
u=load('cert/updates.json');rs=load('cert/signed.json'); parents={}
def descend(ts,tree,addr):
 b=8;stock={8,9}
 for i in addr:
  k,q,cs=tree;groups=partition(k,q,ts); lab=sorted(groups,key=lambda x: order(k,x))[i]
  ts=groups[lab];tree={read(k,q,x):z for x,z in cs}.get(lab);b-=1+(len(q) in stock);stock.add(len(q))
 return ts,tree,b,stock
for side,q in [('A','80655437'),('B','80655431')]:
 ts=[t for t in N if green(q,t,4)==(1,2)]; assert len(ts)==7329
 old=load(f'inputs/{side}.best.json');new=load(f'cert/{side}.hull.json')
 for tree,key in [(old,'old'),(new,'new')]:
  ret={};v=eval_(ts,8,{8,9},tree,ret); counts=[v,sum(x>0 for x in ret.values()),sum(x<0 for x in ret.values()),sum(x==0 for x in ret.values())]
  assert counts==u[side][key],(side,key,counts)
  if key=='new':
   for label,g in partition(tree[0],tree[1],ts).items():
    val=[ret[t] for t in g];expected=rs[side]['C12_second_read'][''.join(map(str,label))]
    assert [sum(val),sum(x>0 for x in val),sum(x<0 for x in val),sum(x==0 for x in val)]==expected
 for a,ad in [(0,'r.4.0'),(1,'r.4.1')]:
  o=descend(ts,old,[4,a]);n=descend(ts,new,[4,a]);assert set(o[0])==set(n[0]) and o[2:]==n[2:]==(6,{6,7,8,9});assert len(o[0]) in [231,375]
  for z,i in [(o,0),(n,1)]:
   ret={};v=eval_(*[z[0],z[2],z[3],z[1]],ret);assert [v,sum(x>0 for x in ret.values()),sum(x<0 for x in ret.values()),sum(x==0 for x in ret.values())]==u[side]['parents'][ad][i]
  if a==1:
   a0=partition(o[1][0],o[1][1],o[0]);a1=partition(n[1][0],n[1][1],n[0]);alist=[(0,0),(0,1),(1,0)];assert [len(a0[x]) for x in alist]==[51,55,54]
   for x in alist:
    assert set(a0[x])==set(a1[x])
    # Same exact physical subtrees, including representative routing.
    assert dict((read(o[1][0],o[1][1],t),z) for t,z in o[1][2])[x]==dict((read(n[1][0],n[1][1],t),z) for t,z in n[1][2])[x]
   for groups,z,expected in [(a0,o,[(32,76),(7,25),(15,43),(14,40),(3,12)]),(a1,n,[(11,35),(36,84),(14,42),(7,25),(3,12)])]:
    ans=[];sub={read(z[1][0],z[1][1],t):k for t,k in z[1][2]}
    for label,gg in sorted(groups.items()):
     if label in alist:continue
     assert all(len(t)==9 for t in gg);ans.append((len(gg),eval_(gg,5,{4,6,7,8,9},sub.get(label))))
    assert ans==expected
   if side=='B':anchor=[a0[x] for x in alist];tail=[t for t in o[0] if all(t not in gg for gg in anchor)]
  if side=='B':parents[ad]=o[0]
 print(side,'both complete actual C12 trees, 14 receipts, both parents and three anchors, all tail witnesses PASS',flush=True)
# Brute query evaluation: no response-class compression, use actual names and exact membership.
winners=[]
for q in map(''.join,I.product(D,repeat=4)):
 for k in [129,130,131,137,138,139]:
  labs=[];ok=True
  for group in anchor:
   l=read(k,q,group[0])
   if l in labs or any(read(k,q,t)!=l for t in group[1:]):ok=False;break
   labs.append(l)
  if ok and not any(read(k,q,t) in labs for t in tail):winners.append((k,q))
assert winners==[(130,'6082'),(131,'6082')],winners
print('all 60000 actual fixed-width queries; anchor winners',winners,flush=True)
# Independent graph walk search with bitset per-last digit and arbitrary initial digit.
for sc,ec in zip(load('cert/B.cross.json'),load('cert/edge-audit.json')):
 ts=set(parents[sc['address']]);k,q=sc['source'];labs={read(k,q,t) for t in ts}
 assert all(x in ts and y in ts and read(k,q,x)!=read(k,q,y) for x,y in sc['pairs'])
 assert len({frozenset(t) for t in ts})==ec['digit_sets']<len(labs)
 cl=[t for t,_ in sc['lcs_witness']];assert len({read(k,q,t) for t in cl})==5 and set(cl)<=ts
 assert max(len(x)-read(138,x,y) for x in cl for y in cl)==3
 E=[{x[i:i+2] for i in range(len(x)-1)}^{y[i:i+2] for i in range(len(y)-1)} for x,y in sc['pairs']]
 edge={a+b:sum(1<<i for i,s in enumerate(E) if a+b in s) for a in D for b in D}
 states={d:{0} for d in D};counts=[]
 for j in range(8):
  states={b:{m|edge[a+b] for a in D for m in states[a]} for b in D};counts.append(sum(map(len,states.values())))
 full=(1<<len(E))-1;allmask=set.union(*states.values());assert full not in allmask and counts==ec['reachable_states_by_edge_count']
 for i,w in enumerate(ec['minimality_witness_words_by_omitted_pair']):
  mask=0
  for a,b in zip(w,w[1:]): mask|=edge[a+b]
  assert mask==full^(1<<i)
 print(sc['address'],'directed edges',len(E),'eight-step unreachable; all deletion witnesses and LCS clique PASS',flush=True)
print('R58 independent native tree/anchor/refiner obstruction audit PASS',flush=True)
if len(sys.argv)>1:
 work=pathlib.Path(sys.argv[1]);actual={s[0]:set(s[7:]) for s in [l.split() for l in (work/'B.parents').read_text().splitlines()]};assert all(actual[k]==set(v) for k,v in parents.items())
 print('cold replay parent input exact full native membership PASS')
