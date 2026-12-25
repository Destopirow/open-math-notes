import itertools as it, math, random
from fractions import Fraction as F
from collections import Counter
R=random.Random(20261225)
N=31
def shift(a,k): return a[-k%N:]+a[:-k%N] if k%N else a[:]
def sub(a,b):return [x-y for x,y in zip(a,b)]
def add(*a):return list(map(sum,zip(*a)))
def scale(a,k):return [k*x for x in a]
def diff(a,k):return sub(a,shift(a,k))
rect=blocks=0
for m in range(2,6):
 for trial in range(250):
  s=R.sample(range(N),m); ds=[[R.randint(-8,8) for _ in range(N)] for g in s]
  B=R.randrange(m-1,25); D=B//(m-1)
  def row(b):return add(*(shift(a,b*k) for a,k in zip(ds,s)))
  for g in range(m):
   l=[i for i in range(m) if i!=g]
   h=[R.randint(1,D) for i in l]
   val=[0]*N
   for bits in it.product([0,1],repeat=m-1):
    gain=sum(a*b for a,b in zip(h,bits)); assert gain<=B
    off=sum(h[i]*s[j] for i,j in enumerate(l) if not bits[i])
    val=add(val,scale(shift(row(gain),off),(-1)**(m-1-sum(bits))))
   exp=ds[g]
   for j,a in zip(l,h):exp=diff(exp,a*(s[j]-s[g]))
   exp=shift(exp,sum(a*s[g] for a in h))
   assert val==exp; rect+=1
   lens=[R.randrange(1,5*D+1) for j in l]; lhs=ds[g]
   for j,a in zip(l,lens):lhs=diff(lhs,a*(s[g]-s[j]))
   parts=[[(i,min(D,a-i)) for i in range(0,a,D)] for a in lens]
   rhs=[0]*N
   for choice in it.product(*parts):
    assert sum(c for _,c in choice)<=B
    x=ds[g]
    for j,(start,c) in zip(l,choice):x=shift(diff(x,c*(s[g]-s[j])),start*(s[g]-s[j]))
    rhs=add(rhs,x)
   assert lhs==rhs;blocks+=1
# Rational grid matching: orbit s=a*u/q, matching repeated grids vs exact orbit perturbation and uniform
orbit=0
for q in range(2,100):
 for u in range(1,q):
  if math.gcd(q,u)!=1:continue
  for a in range(-7,8):
   if not a:continue
   c=Counter((j*a*u)%q for j in range(q)); d=math.gcd(q,a)
   assert len(c)==q//d and set(c.values())=={d}
   assert max(F(abs(a)*j,q*q) for j in range(q)) < F(abs(a),q)
   orbit+=1
# denominator pair argument: synthetic continued-fraction sequences, exact rational x across wide scales
cf=0
for trial in range(400):
 a=[R.randint(1,30) for _ in range(20)]
 q=[1,a[0]]
 for c in a[1:]:q.append(c*q[-1]+q[-2])
 q=sorted(set(q))
 for p in range(1,6):
  for j in range(1,len(q)-1):
   lo,hi=q[j],q[j+1]
   for x in [F(1,lo**(p+1)),F(1,hi**(p+1)),F(1,(lo+hi)**(p+1))*2**(p+1)]:
    assert F(1,hi**(p+1))<=x<=F(1,lo**(p+1))
    e=min(F(1,z)+x*z**p for z in q)
    lower=min(F(1,lo),x*hi**p)
    assert lower<=e<=2*lower
    cf+=1
# Exact finite-budget optimization comparison on rational x, no hidden B-dependent factors.
cross=0
for trial in range(1000):
 B=R.randint(1,10000);delta=F(1,R.randint(2,100000));p=R.randint(1,5)
 qs=[1,2]
 for _ in range(14):qs.append(R.randint(1,40)*qs[-1]+qs[-2])
 r=min(F(1,q)+delta*(1+F(q,B))**p for q in qs)
 e=max(delta,min(F(1,q)+delta*(F(q,B))**p for q in qs))
 assert e<=r<=2**p*e
 cross+=1
# Categorical pair blind to harmonic k>=3: Laurent polynomial supports of both slots.
pair=0
J=[{0:F(1,3),1:F(1,40),-1:F(1,40)},{0:F(1,3),1:1,-1:-1},{0:F(1,3),1:2,-1:-2}]
for a,b in it.product(J,repeat=2):
 c={i+j for i,j in it.product(a,b)}
 assert c<=set(range(-2,3))
 for k in range(3,24):assert k not in c and -k not in c;pair+=1
print(dict(rectangular=rect,block=blocks,rational_orbits=orbit,cf_comparison=cf,crossover=cross,mixed_support=pair))
