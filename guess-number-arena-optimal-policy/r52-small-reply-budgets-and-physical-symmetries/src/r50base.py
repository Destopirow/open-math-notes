from collections import defaultdict,Counter
from itertools import combinations,product
from functools import lru_cache
import json
from fractions import Fraction as F
S=[(t,int(w),int(y)) for t,w,y in map(str.split,open('work/world.txt'))];means=[(''.join(sorted(t)),w) for t,w,y in S]
R=[0,2,4,6,9,12,16,20,25,30]
@lru_cache(None)
def A(d,M):
 return max([1]+[R[w]*A(d-c,M|1<<w) for w in range(1,10) for c in [1+bool(M>>w&1)] if c<=d])
caps=[A(d,768) for d in range(6)]
def points(h):
 return [(F(0),0)]+[(F(1,a),h*(6-d)) for d,a in enumerate(caps)]
planes=set([F(0)])
for h in (1,2):
 for (x,y),(z,t) in combinations(points(h),2):
  if x!=z and (y-t)/(x-z)>=0:planes.add((y-t)/(x-z))
terms=[(l,*[max(y-l*x for x,y in points(h)) for h in (1,2)]) for l in planes]
@lru_cache(None)
def ku(n,h):
 bound=min(l+(n-h)*a+h*b for l,a,b in terms)
 return min(bound.numerator//bound.denominator,sum(min(n+h,k+min(k,h)) for k in caps))
import math
other=[0,2,3,4,5,7,11,15,22,30]
@lru_cache(None)
def forms(w):
 c=1+int(w>=8);b=6-c;m=768|1<<w
 ps=[[(F(0),0)]+[(F(1,A(d,m)),h*(b-d)) for d in range(b)] for h in (1,2)]
 choices={F(0)}
 for pp in ps:
  for (x,y),(z,t) in combinations(pp,2):
   v=F(y-t)/(x-z)
   if v>=0:choices.add(v)
 forms=[]
 for a in choices:
  x,y=[max(v-a*t for t,v in pp) for pp in ps]
  den=math.lcm(a.denominator,x.denominator,y.denominator)
  forms.append((int(a*den),int(x*den),int(y*den),den))
 return b,forms
