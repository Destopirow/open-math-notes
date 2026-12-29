import itertools as I, json, math, collections as C, pathlib, bisect, random
P=pathlib.Path(__file__).resolve().parents[1]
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
def walk(ts,b,u,t,head,addr,front,all_):
 if len(ts)<=12 or t is None:
  assert len(ts)<=12
  v=eval_(ts,b,u,t); W=sum(map(weight,ts));m=max(map(weight,ts));cap=max(0,(b+1)*m-W,(b-1)*W)
  assert v<=cap
  all_[head].append((addr,tuple(sorted(ts)),b,u,v,cap))
  if len(ts)>1 and v<cap:front[addr]=(head,b,sum(1<<i for i in u),v,len(ts),*sorted(ts))
  else:assert v==cap
  return
 k,q,cs=t;gs=partition(k,q,ts);m={read(k,q,x):z for x,z in cs}
 for i,(label,g) in enumerate(sorted(gs.items(),key=lambda x:order(k,x[0]))):
  walk(g,b-1-(len(q) in u),u|{len(q)},m.get(label),head or ''.join(map(str,label)),addr+'.'+str(i),front,all_)
N=[''.join(x) for x in I.permutations('012345678')]+[''.join(x) for d in '129' for x in I.permutations('034568'+d)]
assert len(N)==378000 and len(set(N))==len(N)
sides={}
for s,q,src in [('A','80655437','ideal.plan.json'),('B','80655431','B.json')]:
 ts=[t for t in N if green(q,t,4)==(1,2)];assert len(ts)==7329 and sum(map(weight,ts))==7632
 old=json.loads((P/'inputs'/src).read_text());new=json.loads((P/'cert'/f'{s}.best.json').read_text())
 oldrec={};newrec={};v0=eval_(ts,8,{8,9},old,oldrec);v=eval_(ts,8,{8,9},new,newrec)
 assert (v0,v)==((21989,22016) if s=='A' else (21926,21950))
 obs=partition(old[0],old[1],ts); rows={label:(sum(oldrec[t] for t in g),sum(newrec[t] for t in g),len(g)) for label,g in obs.items()}
 assert rows[(1,1)][:2]==((3391,3409) if s=='A' else (3376,3390))
 front={};a=C.defaultdict(list);walk(ts,8,{8,9},old,'','r',front,a)
 raw={}
 for ln in (P/'cert'/f'{s}all.front').read_text().splitlines():
  ad,h,b,M,score,n,*names=ln.split();raw[ad]=(h,int(b),int(M),int(score),int(n),*names)
 assert front==raw
 out={}
 for ln in (P/'cert'/f'{s}all.out').read_text().splitlines():
  ad,h,n,b,M,oldv,low,hi,st,edges,plan=ln.split('\t');out[ad]=(int(low),int(hi),json.loads(plan));ft=front[ad];tt=ft[5:]; assert (len(tt),int(n),b,M,oldv)==(ft[4],ft[4],str(ft[1]),str(ft[2]),str(ft[3]));assert eval_(tt,ft[1],{i for i in range(1,10) if ft[2]>>i&1},out[ad][2])==int(low)
 assert out.keys()==front.keys()
 for each in a['11']:
  addr,tt,b,u,prior,cap=each
  if addr in out:assert max(prior,out[addr][0])==out[addr][1]
 lower=sum(max(e[4],out[e[0]][0]) if e[0] in out else e[4] for e in a['11'])
 assert lower==rows[(1,1)][1]
 print(s,'original and replacement',v0,v,'front all',sum(map(len,a.values())),'unclosed',len(front),'11 rows',len(a['11']),'11 exact endpoints',sum(x[0] in out for x in a['11']),'signed 11',lower,flush=True)
 sides[s]=(ts,old,oldrec,rows)
A,ap,ar,_=sides['A'];B,bp,br,_=sides['B'];bs=set(B)
maps=[]
for L in I.permutations('27'):
 for S in I.permutations('129'):
  cs=0;value=0;posit=0
  long=str.maketrans('127',''.join(L)+'1');short=str.maketrans('129',''.join(S))
  for a in A:
   b=a.translate(long if len(a)==9 else short);assert b in bs
   al=read(ap[0],ap[1],a);bl=read(bp[0],bp[1],b)
   cs+=al==bl
   if bl==(1,1):value+=ar[a];posit+=max(0,ar[a]-br[b])
  maps.append((L,S,cs,value,posit))
assert sum(x[2]==7329 for x in maps)==2 and (min(x[3] for x in maps),max(x[3] for x in maps))==(3391,3804)
print('12 real pairings',maps,flush=True)
# Independently verify the additive RED join on a fixed random bank, repeated identical characters allowed.
rng=random.Random(562);count=0
for _ in range(100000):
 t=rng.choice(N);q=''.join(rng.choices(D,k=rng.randrange(2,10)));k=rng.randrange(1,len(q));u,v=q[:k],q[k:];W=len(q)
 direct=sum(10**(l-2) for l in range(2,W+1) for i in range(W-l+1) if q[i:i+l] in t)
 lval=sum(10**(l-2) for l in range(2,len(u)+1) for i in range(len(u)-l+1) if u[i:i+l] in t)
 rval=sum(10**(l-2) for l in range(2,len(v)+1) for i in range(len(v)-l+1) if v[i:i+l] in t)
 a=max([i for i in range(1,len(u)+1) if u[-i:] in t]+[0]);b=max([i for i in range(1,len(v)+1) if v[:i] in t]+[0])
 cross=sum(10**(i+j-2) for i in range(1,a+1) for j in range(1,b+1)) if u[-1]+v[0] in t else 0
 assert direct==lval+rval+cross;count+=1
print('RED joins',count,'verified',flush=True)
