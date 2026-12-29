import itertools as I, json, math, collections as C, pathlib, bisect, random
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
rs=load('cert/signed.json')
# Independent, direct per-name evaluation of physically priced trees, and the two old baselines.
branches=[]
for s,q in [('A','80655437'),('B','80655431')]:
 ts=[t for t in N if green(q,t,4)==(1,2)]
 old=load(f'inputs/{s}.best.json');new=load(f'cert/{s}.hull.json')
 r0={};r1={}
 a,b=eval_(ts,8,{8,9},old,r0),eval_(ts,8,{8,9},new,r1)
 assert (len(ts),sum(map(weight,ts)))==(7329,7632)
 assert (a,b)==((22016,22028) if s=='A' else (21950,21972))
 for k,vals in rs[s]['C12_second_read'].items():
  grp=[t for t in ts if green(new[1],t,new[0]-128)==tuple(map(int,k))]
  assert sum(r1[t] for t in grp)==vals[0]
 print(s,'C12',a,b,'all 14 children',flush=True)
 if s=='B':
  def go(tree,seq):
   cur=ts;stock={8,9};b=8
   for expected in seq:
    k,q,ch=tree;groups=partition(k,q,cur)
    cur=groups[expected];tree={read(k,q,x):z for x,z in ch}.get(expected)
    b-=1+(len(q) in stock);stock.add(len(q))
   return set(cur),tree,b,stock
  for j,last in enumerate([(0,0),(0,1),(1,0)]):
   seq=[(1,1),(0,1),last]
   t0,p0,b0,u0=go(old,seq);t1,p1,b1,u1=go(new,seq)
   assert t0==t1 and b0==b1==5 and u0==u1=={4,6,7,8,9}
   ts1=sorted(t1);v=eval_(ts1,5,u1,p1);W=sum(map(weight,ts1))
   assert (len(ts1),W,v)==[(51,52,104),(55,57,99),(54,55,122)][j]
   diam=max(len(t)-read(138,t,u) for t in ts1 for u in ts1)
   assert diam==[6,5,6][j] and len({frozenset(t) for t in ts1})==2
   branches.append(ts1)
   print('branch',j,len(ts1),W,v,'diam',diam,flush=True)
assert sum(map(len,branches))==len(set.union(*map(set,branches)))
for ad,n,val,tree in load('cert/paid-optimal-plans.json'):
 assert n==55 and eval_(branches[1],5,{4,6,7,8,9},tree)==val
print('paid witness four plans',flush=True)
# Directly count literal substrings, compare compressed partition encodings, not author interpreter.
code=[0,0,1,5,12,20,26,28,9,16]
def compress(q,t):
 r=[];k=0;prev=-100
 for d in q:
  ix=t.find(d)
  if ix>=0 and ix==prev+1:k+=1
  else:r.append(k);k=int(ix>=0)
  prev=ix
 return sum(code[x] for x in r+[k])
rng=random.Random(20261229)
for ts in branches:
 for _ in range(30000):
  q=''.join(rng.choices(D,k=rng.randrange(2,10)));c=rng.randrange(1,len(q));a,b=q[:c],q[c:]
  vals={}
  for t in rng.sample(ts,5):
   s=compress(q,t);x=read(139,q,t)
   assert x not in vals or vals[x]==s;vals[x]=s
   l=max([k for k in range(1,len(a)+1) if a[-k:] in t]+[0]);r=max([k for k in range(1,len(b)+1) if b[:k] in t]+[0])
   extra=code[l+r]-code[l]-code[r] if a[-1]+b[0] in t else 0
   assert s==compress(a,t)+compress(b,t)+extra
  assert len(set(vals.values()))==len(vals)
print('450000 independent conditional RED joins',flush=True)
