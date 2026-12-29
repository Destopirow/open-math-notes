from itertools import combinations
from collections import defaultdict,Counter
from functools import lru_cache
import json,sys
S=[(t,int(w),int(y)) for t,w,y in map(str.split,open('work/world.txt'))];L=sorted({y for t,w,y in S});M=(1<<len(L))-1;mass=[sum(w for t,w,y in S if y==v) for v in L]
def graph(c,q):
 J=defaultdict(Counter)
 for t,w,y in S:
  z=sum((10 if i<c else 1) for i,a in enumerate(q) if i<len(t) and t[i]==a);J[z][y]+=w
 return frozenset(tuple(sorted((a,b))) for x in J.values() for a,b in combinations(x,2)),J
@lru_cache(None)
def stat(E):
 N=[0]*len(L)
 for a,b in E:i=L.index(a);j=L.index(b);N[i]|=1<<j;N[j]|=1<<i
 good=[1]*(M+1);ww=[0]*(M+1)
 for x in range(1,M+1):
  z=x&-x;i=z.bit_length()-1;good[x]=good[x^z] and not N[i]&(x^z);ww[x]=ww[x^z]+mass[i]
 @lru_cache(None)
 def f(x):
  if not x:return (0,1,[])
  if good[x]:return (1,1,[x])
  z=x&-x;a=x;best=100;cnt=0;plan=[]
  while a:
   if a&z and good[a]:
    d,c,p=f(x^a)
    if d+1<best:best=d+1;cnt=0;plan=[a]+p
    if d+1==best:cnt+=c
   a=(a-1)&x
  return best,cnt,plan
 @lru_cache(None)
 def pre(x):
  if good[x]:return 0
  b=float('inf');q=(x-1)&x
  while q:
   if q&(x&-x):b=min(b,pre(q)+pre(x^q))
   q=(q-1)&x
  return b+ww[x]
 d,c,p=f(M)
 return dict(edges=len(E),K=d,partitions=c,one=p,feasible=sum(good),clique=max((x.bit_count() for x in range(1,M+1) if all(not x>>i&1 or x^(1<<i)==(x&N[i]) for i in range(len(L)))),default=1),prefix=pre(M))
U=set();ob=[];cumu=[]
for row in open('work/green860.txt'):
 f=row.split()
 if not f or f[0]!='hit' or f[2]=='0':continue
 _,w,err,c,q,r=f;E,J=graph(int(c),q);ob.append([q,int(c),int(err),stat(E)]);U|=E;cumu.append([q,int(c),stat(frozenset(U))])
for c,q in [(5,'80265234'),(5,'8016513')]:
 E,J=graph(c,q);ob.append([q,c,7632-sum(max(h.values()) for h in J.values()),stat(E)])
O=dict(labels=L,mass=mass,individual=ob,cumulative=cumu);json.dump(O,open('work/hints.json','w'),separators=(',',':'));print([(q,c,s['K'],s['partitions'],s['edges'],s['prefix']) for q,c,s in cumu]);print([(q,c,s['K'],s['prefix']) for q,c,e,s in ob])
