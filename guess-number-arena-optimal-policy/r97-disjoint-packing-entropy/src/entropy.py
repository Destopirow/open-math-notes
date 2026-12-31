"""Rank exact Shannon candidates using integer powers; only human-readable bits use floating point."""
from fractions import Fraction as F
from math import log2,lcm,ceil,prod
from pathlib import Path as P
import json,sys
out=P(sys.argv[1])
def floor(v):return v.numerator//v.denominator
def normalize(x):return [i/sum(x) for i in x if i]
def better(a,b):
 L=lcm(*(v.denominator for v in a+b));aa=[int(i*L)for i in a];bb=[int(i*L)for i in b]
 return prod(n**n for n in aa)>prod(n**n for n in bb)
def digest(k,p):
 d=1-p;r=1/d-k;assert 0<r<1
 u=2
 while 2**u<=u/r:u+=1
 v=[('half',F(1,2))]+[(str(j),r/j) for j in range(ceil(2*r),u+1)];pool=[]
 for tag,s in v:
  m=floor((r+s)/s);x=[F(1)]*(k-1)+[1-s]+[s]*m
  if (z:=r+s-m*s):x.append(z)
  assert x==sorted(x,reverse=True)and sum(x)==1/d and len(x)>=k+2
  pool.append((tag,normalize(x)))
 tag,y=pool[0]
 for t,x in pool[1:]:
  if better(x,y):tag,y=t,x
 old=normalize([d]*k+[1-k*d]);assert better(old,y)
 def bits(y):return -sum(float(i)*log2(float(i))for i in y)
 return dict(K=k,p=str(p),rho=str(r),support_lb=ceil(2/d-k+1),cutoff=u,minimum_candidate=tag,minimizer=[str(z)for z in y],abstract_min_bits=round(bits(y),9),atom_cap_bits=round(bits(old),9),gap_bits=round(bits(y)-bits(old),9))
a=[digest(k,p)for k,p in [(9,F(80,89)),(10,F(255,283)),(10,F(82,91)),(10,F(75,83)),(9,F(25,28)),(9,F(17,19))]]
assert [v['support_lb']for v in a]==[12,12,12,12,11,11]
for v in a:print(v['K'],v['p'],v['support_lb'],v['minimum_candidate'],v['abstract_min_bits'])
(out/'entropy.json').write_text(json.dumps(a,sort_keys=True,indent=1)+'\n')
