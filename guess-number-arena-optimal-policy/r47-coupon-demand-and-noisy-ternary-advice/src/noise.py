"""Binary advice subject to a visible erasure/unknown flip, not cryptography or a native game query."""
from advice import *
from fractions import Fraction as F
from math import gcd
import functools
old=json.loads((D/'advice.json').read_text())
for z in ps:
 for w,i,th,l,h in json.loads((D/('price'+labels[z.n]+'.json')).read_text()):
  k=w,i;pl,pu,_=z.bounds(w,i);z.cache[k]=max(l,pl),min(h,pu),None
spval=json.loads((D/'special.json').read_text());spid=ps[2].idx(5,1,87041);ps[2].cache[5,spid]=spval['score'],spval['score'],spval['tree']
BASE=seed+[tuple(x['win'])for x in old]
def full(p,w,i):
 k=w,i;l,h,t=p.bounds(w,i)
 if t is None and l>0:
  p.cache.pop(k,None);a,b,t=p.get(w,i,l);assert a>=l and b>=a
  p.cache[k]=a,min(h,b),t
 return p.bounds(w,i)
def gcd3(a):return functools.reduce(gcd,a)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
memo={};out=[]
def oracle(co):
 g=gcd3(co);co=tuple(c//g for c in co)
 if co in memo:return memo[co]
 I=[i for i in range(3)if co[i]]
 best=-1;winner=None
 def evaluate(r,start=False):
  nonlocal best,winner
  z=vals(r,I);u=sum(co[j]*a[1]for j,a in zip(I,z))
  if u<=best:return
  order=sorted(range(len(I)),key=lambda h:(co[I[h]]*(opts[I[h]]-z[h][1]),-I[h]),reverse=True)
  for k in order:
   j=I[k];t=1+(best-u)//co[j]+z[k][1]
   v=ps[j].get(r[0],r[j+1],t);u+=co[j]*(v[1]-z[k][1]);z[k]=v
   if u<=best:break
  lo=sum(co[j]*a[0]for j,a in zip(I,z))
  if lo>best:best=lo;winner=r
 for r in BASE:evaluate(r,True)
 ds=[]
 for r in trip:
  u=sum(co[j]*ps[j].bounds(r[0],r[j+1])[1]for j in I)
  if u>best:ds.append((u,r))
 ds.sort(reverse=True)
 for u,r in ds:
  if u<=best:break
  evaluate(r)
 h=max([best,dot(co,paid),*(sum(co[j]*ps[j].bounds(r[0],r[j+1])[1]for j in I)for u,r in ds if u>best)])
 if h>best:
  bad=[(r,[ps[j].bounds(r[0],r[j+1])[:2] for j in I])for u,r in ds if u>best and sum(co[j]*ps[j].bounds(r[0],r[j+1])[1]for j in I)>best]
  print("gap",co,best,h,"paid",dot(co,paid),bad[:20],flush=True)
 assert h==best,(co,best,h)
 vals0=[];plans=[]
 for j in range(3):
  if co[j]:
   l,h,p=full(ps[j],winner[0],winner[j+1]);assert l==h;vals0.append(l);plans.append(p)
  else:vals0.append(0);plans.append(None)
 z=dict(co=co,best=best,win=winner,point=vals0,trees=plans,paid=dot(co,paid),tested=len(ds));out.append(z);BASE.append(winner);memo[co]=z
 (D/('curve-oracles.json' if __import__('sys').argv[0].endswith('curve.py') else 'quarter-oracles.json')).write_text(pack(out)+'\n')
 print('weighted',co,best,winner[-2:],vals0,len(ds),flush=True);return z
def scan(n=3):
 for j in range(3):
  for flip in [False,True]:
   co=tuple((n if (i==j)^flip else 1)for i in range(3));oracle(co)
if __name__=='__main__':
 scan()
 for p in ps:
  p.close();(D/('weighted-price'+labels[p.n]+'.json')).write_text(pack(p.query)+'\n')
