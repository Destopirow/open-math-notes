import math,random,cmath
from fractions import Fraction as F
from itertools import combinations
r=random.Random(8129081)
u=lambda x:cmath.exp(2j*math.pi*x)
norm=lambda x:abs(x)
cnt=0;maxratio=0;rootchecks=0
for m in range(2,10):
 for trial in range(2500):
  base=r.random();tau=10**r.uniform(-4,0);jumps=[r.random() for _ in range(m)]
  z=[u(base+(r.random() if trial%3==0 else tau*jumps[i])) for i in range(m)]
  zp=[u((base+tau*jumps[i] if trial%3 else base+jumps[i])+r.choice([tau,1])*r.uniform(-.5,.5)) for i in range(m)]
  V=max(abs(a-b) for a,b in combinations(z,2));eta=10**r.uniform(-7,-1)
  w=[r.random() for _ in z];wp=[min(a,eta/max(abs(b-c),1e-40)) for a,b,c in zip(w,z,zp)]
  # mass discrepancy must also small: choose both equal, while many points may jump.
  w=wp[:];c=[a*r.random()*u(r.random()) for a in w];cp=[a*r.random()*u(r.random()) for a in wp]
  err=max(abs(sum(a*b**k for a,b in zip(c,z))-sum(a*b**k for a,b in zip(cp,zp))) for k in range(m))
  eta0=max(a*abs(b-d) for a,b,d in zip(w,z,zp))
  for g in range(m):
   D=math.prod(abs(z[g]-z[i]) for i in range(m) if i!=g)
   if D==0:continue
   ratio=abs(c[g]-cp[g])*D/(err+eta0*V**(m-2))
   maxratio=max(maxratio,ratio);assert ratio<=2**(m-1)+m*6**m
   if abs(zp[g]-z[g])<=4*V:
    roots=[zp[i] if abs(zp[i]-z[i])>4*V else z[i] for i in range(m) if i!=g]
    den=math.prod(abs(z[g]-a) for a in roots)
    assert den+1e-50>=D*(1-1e-12)
    rootchecks+=1
  cnt+=1
# independent exact rational complex circle divided differences (not floating cancellations)
def add(a,b):return(a[0]+b[0],a[1]+b[1])
def sub(a,b):return(a[0]-b[0],a[1]-b[1])
def mul(a,b):return(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def inv(a):s=a[0]**2+a[1]**2;return(a[0]/s,-a[1]/s)
def prod(a):
 x=(F(1),F(0))
 for z in a:x=mul(x,z)
 return x
def circle(t):return((1-t*t)/(1+t*t),2*t/(1+t*t))
nulls=0
for m in range(3,9):
 for k in [19,37,101,271,999]:
  X=[circle(F(i,k)) for i in range(m-1)]+[circle(F(2)),circle(F(-3))]
  b=[inv(prod(sub(x,y) for j,y in enumerate(X) if i!=j)) for i,x in enumerate(X)]
  for p in range(m+1):
   v=(F(0),F(0))
   for a,x in zip(b,X):v=add(v,mul(a,prod([x]*p)))
   assert v==(F(int(p==m)),F(0));nulls+=1
# refocusing exact rational nearest-collision checks and slope gap estimates
focus=0
for m in range(3,12):
 for _ in range(400):
  slopes=sorted(r.sample(range(-30,31),m));A=slopes[-1]-slopes[0]
  qs=sorted({F(h,abs(a-b)) for a,b in combinations(slopes,2) for h in range(abs(a-b))})
  r0=r.choice(qs);tau=F(r.choice([-1,1]),10**r.randint(5,9));x=r0+tau
  D=r.randint(A,10*A)
  v=min(abs((a-b)*x-round((a-b)*x)) for a,b in combinations(slopes,2))
  q=r0.denominator;d=min(D,int(F(1,16*A)/abs(tau)))//q*q
  if d<=0:continue
  assert d*r0==int(d*r0)
  for a,b in combinations(slopes,2):
   got=abs((a-b)*d*x-round((a-b)*d*x))
   assert got==abs(a-b)*d*abs(tau)
  assert abs(tau)<=v<=A*abs(tau)
  focus+=1
print({'mixtures':cnt,'max_observed_ratio':maxratio,'root_denominators':rootchecks,'exact_null_checks':nulls,'focus_checks':focus})
