from fractions import Fraction as F
import math,random,cmath,collections
def add(a,b):return a[0]+b[0],a[1]+b[1]
def neg(a):return -a[0],-a[1]
def sub(a,b):return add(a,neg(b))
def mul(a,b):return a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]
def sq(a):return a[0]**2+a[1]**2
def div(a,b):return mul(a,(b[0]/sq(b),-b[1]/sq(b)))
def unit(t):
 t=F(t);return (1-t*t)/(1+t*t),2*t/(1+t*t)
def prod(xs):
 a=(F(1),F(0))
 for x in xs:a=mul(a,x)
 return a
def summ(xs):
 a=(F(0),F(0))
 for x in xs:a=add(a,x)
 return a
def coef(nodes,lam):
 return [div((lam,F(0)),prod(sub(x,y) for j,y in enumerate(nodes) if i!=j)) for i,x in enumerate(nodes)]
def powers(nodes,b):return [prod([x]*b) for x in nodes]
def abs1(a):return abs(a[0])+abs(a[1])
cases=0;zero=0;tested=0;positive=0
for B in [8,16,32,64]:
 for v in [F(1,32*B),F(1,64*B),F(1,512*B)]:
  for r in [v,v/3,v/9]:
   for u in [r/32,r/100,r/333]:
    assert B*v<=F(1,32)
    x=[unit(0),unit(u),unit(2*u),unit(v),unit(-r)]
    for n,lam in [(4,u*u*v),(5,u*u*v*r)]:
     nodes=x[:n];c=coef(nodes,lam)
     for b in range(B+1):
      s=summ(mul(a,p) for a,p in zip(c,powers(nodes,b)))
      if b<n-1:assert s==(0,0);zero+=1
      else:assert sq(s)<=lam**2*math.comb(b,n-1)**2;tested+=1
     cases+=1
     if n==5:
      # exact positive shared masses in both worlds; normalize by total baseline
      masses=[2*abs1(a) for a in c[:4]];masses[3]=max(masses[3],2*abs1(c[4]));W=sum(masses)
      for i in range(3):assert F(1,100)<=abs1(c[i])<=100
      assert F(1,100)*(u/r)**2<=masses[3]<=100*(u/r)**2
      assert sum(x/W for x in masses)==1 and all(masses[i]>=2*abs1(c[i]) for i in range(4)) and masses[3]>=2*abs1(c[4])
      positive+=1
print('exact rational nodes, direct inverse products',cases,zero,tested,positive)
# Actual unit-circle local polynomial geometry: optional root, complex derivative segments.
R=random.Random(22025);maxima=[0.,0.,0.];tested=collections.Counter()
for i in range(12000):
 V=10**R.uniform(-4,-.3);U=V*10**R.uniform(-4,-1.3);s0=V*10**R.uniform(-3,-1.1);s=max(4*U,s0)
 if s>V/4:continue
 theta=R.uniform(-math.pi,math.pi)
 z=[cmath.exp(1j*(theta+y)) for y in [-U,0,U,V]]
 g=R.randrange(3);target=z[g]
 moves=[R.choice([R.uniform(-2,2)*U,R.uniform(-80,80)*U,R.uniform(-math.pi,math.pi)]) for _ in range(3)]
 moves[g]=R.uniform(-2,2)*U
 remote=R.choice([R.uniform(-.8,.8)*s,R.uniform(-2,2)*V,R.uniform(-math.pi,math.pi)])
 zp=[z[j]*cmath.exp(1j*moves[j]) for j in range(3)]+[target*cmath.exp(1j*remote)]
 roots=[];replaced=set()
 for j in range(3):
  if j==g:continue
  if abs(zp[j]-z[j])>8*U:roots.append(zp[j]);replaced.add(j)
  else:roots.append(z[j])
 roots.append(z[3]);fourth=abs(zp[3]-target)>=s
 if fourth:roots.append(zp[3])
 den=math.prod(abs(target-b) for b in roots);assert den>0
 def pol(x):return math.prod(abs(x-b) for b in roots)/den
 def der(x):return sum(math.prod(abs(x-b) for j,b in enumerate(roots) if j!=k) for k in range(len(roots)))/den
 for j in range(3):
  if j in replaced:
   assert pol(zp[j])==0;tested['replaced']+=1
   pts=[z[j]]
  else:pts=[z[j]+(zp[j]-z[j])*k/8 for k in range(9)]
  for x in pts:
   maxima[0]=max(maxima[0],pol(x));maxima[1]=max(maxima[1],U*der(x));tested['near']+=1
 assert pol(z[3])==0
 if fourth:assert pol(zp[3])==0;tested['optional']+=1
 else:
  maxima[2]=max(maxima[2],pol(zp[3])/(1+s/U)**2);tested['ignored']+=1
assert max(maxima)<1000
print('actual complex local root substitutions',dict(tested),maxima)
# Exact balance powers and modal comparison on the independent-hardware box family.
for j in range(1,25):
 B=2**(3*j);v=F(1,2**(4*j));u=v*v;r=min(v,F(1,2**(4*j)))
 A=1/(B**3*u*u*v);D=1/u;J=r*r/(u*u*v)
 assert B**4*r**3==1 and J/A==2**j and D/J==v
print('24 exact dyadic fractional crossovers')
