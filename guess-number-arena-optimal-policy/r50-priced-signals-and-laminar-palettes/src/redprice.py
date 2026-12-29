import sys
from base import *
from itertools import groupby
freq=[(0,0),(7026,303),(1382,105),(294,27),(84,12),(22,6),(8,3),(4,1)]
fseq=[(0,0),(7026,303),(4992,249),(2496,150),(1038,69),(294,33),(78,12),(22,1)]
def direct(w,n,h,r,p,q,D):
 return min((r*D*a+n*max(0,D*x-p*d)+h*max(0,D*y-q*d))//d for a,x,y,d in forms(w)[1])
def red(w,p,q,D):
 if w>=8:return direct(w,7026,303,other[w],p,q,D)
 cells=set(tuple(sorted(len(list(x)) for z,x in groupby(f'{i:0{w-1}b}') if z=='1')) for i in range(1<<max(0,w-1)))
 ls=[max(z,default=0)+1 for z in cells]
 def partition(sizes):
  n=7026;h=303;v=0
  for a,b in zip(sizes,sizes[1:]+[w+1]):
   r=sum(a<=x<b for x in ls)
   if not r:continue
   if a>1:n=min(n,(w-a+1)*freq[a][0]);h=min(h,(w-a+1)*freq[a][1])
   v+=direct(w,n,h,r,p,q,D)
  return v
 return min(partition([1]+[j for j in range(2,w+1) if m>>j&1]) for m in range(1<<(w+1)))

from base import *
from itertools import groupby
from collections import Counter
from math import lcm
def rc(T,w):
 n=sum(z==1 for _,z in T);h=len(T)-n;b,fs=forms(w);
 ordinary=lambda r:min((r*a+n*x+h*y)//d for a,x,y,d in fs)
 v=max(ordinary(w+1),ordinary(min(4,w+1)))
 if w>=8:return max(v,ordinary(R[w]))
 signatures=set(tuple(sorted(len(list(x)) for z,x in groupby(format(i,'0%db'%(w-1))) if z=='1')) for i in range(1<<max(0,w-1)))
 scores=[1+max(key,default=0) for key in signatures]
 r=len(scores);red0=ordinary(r)
 for a in range(3,w+1):
  m=[Counter(),Counter()]
  for t,weight in T:
   for i in range(len(t)-a+1):m[weight-1][t[i:i+a]]+=1
  ns,ds=[min(z,(w-a+1)*max(mj.values(),default=0)) for z,mj in zip((n,h),m)]
  rt=sum(z>=a for z in scores);rs=r-rt
  if not rt:continue
  for l,x,y,d in fs:
   for ll,xx,yy,e in fs:
    u=(rs*l+n*x+h*y)*e+rt*ll*d+ns*max(0,xx*d-x*e)+ds*max(0,yy*d-y*e)
    red0=min(red0,u//(d*e))
 return max(v,red0)
def Tlab(t,q):
 return max(k for k in range(4) for v in combinations(q,k) if all(c in t for c in v) and all(t.index(c)<t.index(d) for c,d in zip(v,v[1:])))
