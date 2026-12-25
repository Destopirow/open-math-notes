from fractions import Fraction as Q
from itertools import product
import random,math
rng=random.Random(658498)
def plus(a,b):return(a[0]+b[0],a[1]+b[1])
def minus(a,b):return(a[0]-b[0],a[1]-b[1])
def times(a,b):return(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def powz(a,k):
 o=(Q(1),Q(0))
 for _ in range(k):o=times(o,a)
 return o
def sumz(a):
 o=(Q(0),Q(0))
 for z in a:o=plus(o,z)
 return o
def unit(t):return((1-t*t)/(1+t*t),2*t/(1+t*t))
null=0;chk=0
for _ in range(250):
 t=list({Q(rng.randint(-30,30),rng.randint(1,25)) for _ in range(12)})
 if len(t)<3:continue
 z=[(Q(1),Q(0)),unit(t[0]),unit(t[1])]
 if len(set(z))<3:continue
 c=[minus(z[1],z[2]),minus(z[2],z[0]),minus(z[0],z[1])]
 for b in range(13):
  lhs=sumz(times(x,powz(y,b)) for x,y in zip(c,z))
  if b<2:assert lhs==(0,0);null+=1
  else:
   # Direct complete homogeneous polynomial by exponent compositions.
   h=sumz(times(times(powz(z[0],a),powz(z[1],j)),powz(z[2],b-2-a-j)) for a in range(b-1) for j in range(b-1-a))
   v=times(times(minus(z[1],z[0]),minus(z[2],z[0])),minus(z[2],z[1]))
   rhs=times(v,h)
   assert lhs==rhs or lhs==(-rhs[0],-rhs[1]);chk+=1
print('exact complex cofactor',null,chk)
# exact folded Haar grid counts; each pair of two edge angles is a bijective unimodular torus action.
grids=0
for q in [17,31,64,97,128,191,251]:
 def d(x):return min(x%q,q-x%q)
 pts=[(d(a),d(b),d(b-a)) for a,b in product(range(q),repeat=2)]
 for pair in [(0,1),(0,2),(1,2)]:
  # compare folded pair histogram against independent product of 1D multiplicities
  from collections import Counter
  h=Counter((x[pair[0]],x[pair[1]]) for x in pts);c=Counter(d(a) for a in range(q))
  assert h=={(x,y):v*w for x,v in c.items() for y,w in c.items()}
  grids+=q*q
 for k in [1,2,4,8,16,32,q//3]:
  k=max(1,k)
  u=sum(min(x)<k for x in pts)
  g=sum(sorted(x)[0]*sorted(x)[1]<k*k for x in pts)
  assert u<=6*k*q
  # account lattice axes; continuous bound is analytic rather than discrete-proof
  assert g<=16*q+20*k*k*math.log(math.e*q/max(1,k))
print('folded Haar pair grid checks',grids)
