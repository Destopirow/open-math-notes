from verify import *
import random
from collections import Counter
T=(D/'work/A10').read_text().split();r=random.Random(65107)
caps={(w,t,j):(v,tail)for w,t,j,v,tail in (map(int,l.split())for l in (D/'work/profiles').read_text().splitlines())}
def sig(L):
 a={};return tuple(a.setdefault(x,len(a))for x in L)
def runs(x):
 a=[];v=0
 for j in range(9):
  if x>>j&1:v+=1
  elif v:a.append(v);v=0
 return tuple(sorted(a))
def edgecounts(e):return tuple(sum(all(e>>i&1 for i in range(start,start+j)) for start in range(9-j))for j in range(1,9))
A=[runs(e)for e in range(256)];B=[edgecounts(e)for e in range(256)]
assert len(set(A))==30 and sig(A)==sig(B)
assert len({v for v in A if sum(v)<=4})==12 and len({v for v in A if sum(v)<=4 and v!=(4,)})==11
for w in [7,8]:
 for _ in range(70):
  q=''.join(str(r.randrange(10))for j in range(w));c=r.randrange(1,w);a=[reply(128+c,q,t)for t in T];b=[reply(128+c,q.ljust(9,'9'),t)for t in T];assert a==b
assert reply(139,'9999995','4086593')[0]==0 and reply(139,'999999599','4086593')[0]==1
for w in range(1,7):
 for _ in range(36):
  q=''.join(str(r.randrange(10))for j in range(w));c=r.randrange(1,w)if w>1 else 0
  for k in [128+c,137,138,139]:
   for t,layer in [(0,T),(1,[x for x in T if len(x)==7])]:
    S=r.sample(layer,r.randrange(1,len(layer)+1));dd=sorted(Counter(reply(k,q,x)for x in S).values(),reverse=True)
    for j,n in enumerate(dd):a,b=caps[w,t,j];assert n<=a and sum(dd[j:])<=b
print('Independent literal GREEN padding (negative RED example), all 256 run types, random real sorted projection/tail checks: PASS')
