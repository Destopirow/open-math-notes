from pathlib import Path
import json,sys,itertools,collections,heapq
O=Path('output')
def huff(w):
 a=list(w);heapq.heapify(a);v=0
 while len(a)>1:
  t=heapq.heappop(a)+heapq.heappop(a);v+=t;heapq.heappush(a,t)
 return v
def quantify(q):
 raw=json.loads((O/f'7-{q}-2.menu').read_text());R={int(k):a for k,a in json.loads((O/f'rate{q}.json').read_text()).items()};D=3;N=len(raw);V=[max(l for l,u,p in a['choices'].values())for a in raw];M=[a['mass']for a in raw]
 def subs(s):
  a=s
  while a:yield a;a=(a-1)&s
 def tot(s,v):return sum(z for i,z in enumerate(v)if s>>i&1)
 lb=[0]*(1<<N);ub=lb[:];md=set()
 for k in range(1,N+1):
  for s in range(1,1<<N):
   if s.bit_count()!=k:continue
   c=max([0]+[lb[d]+lb[s^d]for d in subs(s)if d!=s])
   if c>D:lb[s]=ub[s]=c;continue
   r=R[s];assert s==r['mask'] and r['sum']==tot(s,V);l,h=r['lo'],r['hi'];assert 0<=l<=h<=tot(s,V)
   lb[s]=max(c,tot(s,V)-h);ub[s]=tot(s,V)-l
   if lb[s]<=D and lb[s]!=ub[s]:md.add(s)
 def front(loss):
  out=[[]for i in range(D+1)]
  def rec(s,price,partition):
   if not s:
    a=tuple(partition);vals=[len(a),huff(tot(x,M)for x in a),a]
    for j in range(price,D+1):out[j].append(vals)
    return
   first=s&-s
   for d in subs(s):
    if d&first and price+loss[d]<=D:rec(s^d,price+loss[d],partition+[d])
  rec((1<<N)-1,0,[])
  ans=[]
  for tol,items in enumerate(out):
   l=min(v[0]for v in items);h=min(v[1]for v in items);f=[v for v in items if v[:2]==[l,h]];lg=[v[2]for v in items if v[0]==l];hg=[v[2]for v in items if v[1]==h]
   ans.append(dict(score=sum(V)-tol,partitions=len(items),minLabels=l,labelTies=len(lg),labelWitness=min(lg),minBitsPer114=h,bitTies=len(hg),bitWitness=min(hg),bothTies=len(f),minFixedBits=(l-1).bit_length()))
  return ans
 lo,hi=front(lb),front(ub)
 masks=[s for s in range(1,1<<N)if lb[s]<=D];exact=[s for s in masks if lb[s]==ub[s]]
 print(q,lo,'gaps',sorted(md),flush=True)
 # Budgeted menus of controller tokens. 5 = pooled long paid family, NOT a fixed word.
 menu={}
 for j in range(1,6):
  for J in itertools.combinations(range(1,6),j):
   vs=[sum(max(a['choices'][str(k)][u]for k in J)for a in raw)for u in (0,1)];menu[''.join(map(str,J))]=vs
 return dict(q=q,n=N,mass=M,values=V,compatible=[s for s in masks if lb[s]==0],nearMasks={str(s):[lb[s],ub[s]]for s in masks},unresolved=sorted(md),optimistic=lo,achieved=hi,menus=menu)
if __name__=='__main__':
 for q in map(int,sys.argv[1:]):
  r=quantify(q);(O/f'frontier{q}.json').write_text(json.dumps(r,sort_keys=True,indent=2)+'\n')
