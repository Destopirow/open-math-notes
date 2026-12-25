import itertools as it, math, cmath, random, fractions, collections
import numpy as np
rng=random.Random(721539)
def dist(t):return abs(t-round(t))
def geom(x):
 edges={(i,j):dist(x[i]-x[j]) for i,j in it.combinations(range(4),2)}
 i,j=min(edges,key=edges.get);u=edges[i,j]
 cs=sorted((min(dist(x[g]-x[i]),dist(x[g]-x[j])),g) for g in range(4) if g not in (i,j))
 (w,l),(v,f)=cs
 return u,w,v,(i,j,l,f),list(edges.values())
def e(t):return cmath.exp(2j*math.pi*t)
def cap(x,B):return min(1,B*x)
def chord(a,b):return abs(a-b)
# Independently enumerate all actual physical label placements on small rational grids, including anchor label.
count=0; worst=1;anchor=0
for N in (11,17,23,31):
 for a,b,c in it.combinations(range(1,N),3):
  x=[0,a/N,b/N,c/N];u,w,v,I,_=geom(x)
  for B in (4,9,17,33,80):
   nom=cap(u,B)*cap(w,B)*cap(v,B)
   star=min(math.prod(cap(dist(x[i]-x[j]),B) for j in range(4) if j!=i) for i in range(4))
   worst=max(worst,star/nom,nom/star)
   assert max(star/nom,nom/star)<8
   count+=1;anchor+=I[-1]==0
print('physical trees',count,'far fixed',anchor,'max star ratio',round(worst,7))
# Nine physical angles: select by maximizing the worst capped relative separation, not author's first hit.
count=alias=0;worst=1
for _ in range(20000):
 N=rng.randrange(11,450);x=[0]+rng.sample(range(1,N),3);x=[z/N for z in x]
 B=rng.randrange(4,260);u,w,v,I,ed=geom(x)
 yp=rng.randrange(N)/N;cross=[dist(yp-x[g]) for g in I[:3]]
 E=ed+cross;D=min(B//4,int(1/u+1e-8))
 ratios=[]
 oldzero=False
 for d in range(1,D+1):
  rat=[dist(d*z)/cap(z,B) if z>1e-12 else 1 for z in E]
  ratios.append(min(rat))
  if min(rat[:6])>.015 and any(z>1e-12 and q<1e-10 for z,q in zip(cross,rat[6:])):oldzero=True
 z=max(ratios);assert z>1/100;worst=min(worst,z);count+=1;alias+=oldzero
print('nine-edge actual menus',count,'six-edge false aliases',alias,'min best ratio',round(worst,9))
# Exact rational complex algebra; use different rational unit-circle nodes and direct divided differences.
F=fractions.Fraction
class Q:
 def __init__(self,a=0,b=0):self.a=F(a);self.b=F(b)
 def __add__(self,o):return Q(self.a+o.a,self.b+o.b)
 def __sub__(self,o):return Q(self.a-o.a,self.b-o.b)
 def __mul__(self,o):return Q(self.a*o.a-self.b*o.b,self.a*o.b+self.b*o.a)
 def __truediv__(self,o):z=o.a*o.a+o.b*o.b;return Q((self.a*o.a+self.b*o.b)/z,(self.b*o.a-self.a*o.b)/z)
 def sq(self):return self.a*self.a+self.b*self.b
 def __eq__(self,o):return self.a==o.a and self.b==o.b
def unit(t):return Q((1-t*t)/(1+t*t),2*t/(1+t*t))
def hom(Z,m):
 h=[Q(1)]+[Q() for _ in range(m)]
 for z in Z:
  for n in range(1,m+1):h[n]=h[n]+z*h[n-1]
 return h
def product(Z):
 p=Q(1)
 for z in Z:p=p*z
 return p
exact=nh=0
for B in (5,9,13,24):
 for p in range(3,13):
  for far in (F(1,3),F(1,9),F(7,11),F(4,3)):
   near=F(1,p*p*B*B);rad=F(1,p*B)
   zs=list(map(unit,(F(0),near,3*near,far,-rad)))
   C=[Q(1)/product([x-y for j,y in enumerate(zs) if i!=j]) for i,x in enumerate(zs)]
   H=hom(zs,B-4);Y=hom(zs[1:],B-3);X=hom([zs[0],*zs[1:3],zs[4]],B-3)
   # separated pair x0,x3; explicit two 4-variable sequences
   Y=hom([zs[1],zs[2],zs[3],zs[4]],B-3)
   P=[Q(1)]*5
   for n in range(B+1):
    direct=Q()
    for c,z in zip(C,P):direct=direct+c*z
    if n<4:assert direct==Q();exact+=1
    else:
     j=n-4;assert direct==H[j];assert (zs[3]-zs[0])*direct==Y[j+1]-X[j+1]
     bound=2*math.comb(n,3);assert ((zs[3]-zs[0])*direct).sq()<=bound*bound
     assert direct.sq()<=math.comb(n,4)**2;nh+=1
    P=[z*p for z,p in zip(zs,P)]
print('exact five-node cancellations',exact,'exact higher and separated four-variable bounds',nh)
# Actual unit circle lower construction, sampling resolvable and unresolved isolated nodes.
count=resolved=0;worst=0.;worstcoef=0.
for _ in range(12000):
 B=rng.randrange(4,1000)
 v=10**rng.uniform(-7,-.32);rad=min(v,(v/(B**3*cap(v,B)))**(1/3))
 w=rad*10**rng.uniform(-4,-1.4);u=w*10**rng.uniform(-3,0)
 if v+w>=.5:continue
 t0=rng.random();sg=rng.choice((-1,1))
 x=[t0,t0+sg*u,t0+sg*w*1.4,t0-sg*v,t0+sg*rad]
 if min(dist(x[i]-x[j]) for i,j in it.combinations(range(5),2))<1e-12:continue
 z=[e(a) for a in x];lam=u*w*v*rad
 c=[lam/np.prod([a-b for j,b in enumerate(z) if j!=i]) for i,a in enumerate(z)]
 # Use complete hom recurrence rather than cancellation of floating nearly equal huge terms.
 n=rng.randrange(4,B+1)
 HH=np.zeros(n-3,dtype=complex);HH[0]=1
 for a in z:
  for j in range(1,len(HH)):HH[j]+=a*HH[j-1]
 bound=min(B**4,B**3/v);assert abs(HH[-1])<bound*2
 p=abs(c[4])*v*rad**2/(u*w*v);assert p<1 and p>1e-7
 assert min(abs(c[0]),abs(c[1]))>1e-6
 worst=max(worst,abs(HH[-1])/bound);worstcoef=max(worstcoef,p)
 assert B**3*cap(v,B)*rad**3<=v*(1+1e-10)
 assert rad**2/v<=B**(-4/3)*(1+1e-10) and rad**2/v<=B**-2/math.sqrt(v)*(1+1e-10)
 count+=1;resolved+=B*v>=1
print('actual circle isolated lower families',count,'resolved',resolved,'max row/bound',round(worst,8),'max far coefficient ratio',round(worstcoef,8))
# Unimodular actual tree maps: exact determinant and bijection mod 7 on all 16 trees.
treecount=0;imagecount=0
for E in it.combinations(list(it.combinations(range(4),2)),3):
 M=[[int(i==k)-int(j==k) for k in (1,2,3)] for i,j in E]
 det=round(np.linalg.det(M))
 if not det:continue
 assert abs(det)==1;treecount+=1
 imgs={tuple(sum(a*b for a,b in zip(row,X))%7 for row in M) for X in it.product(range(7),repeat=3)}
 assert len(imgs)==343;imagecount+=len(imgs)
assert treecount==16
print('all spanning trees',treecount,'exact mod-7 images',imagecount)
# Analytic envelope for the two regimes, independent log-scaled sampling.
scales=0
for _ in range(100000):
 B=2**rng.uniform(2,80);v=2**rng.uniform(-180,-1)
 r=min(v,(v/(B**3*min(1,B*v)))**(1/3))
 assert r*r/v <= B**(-4/3)*(1+1e-10)
 assert r*r/v <= B**-2/math.sqrt(v)*(1+1e-10)
 scales+=1
print('fractional envelope scales',scales)
# Fixed-far root and optional rival root: physical complex chord segments with unbalanced near gaps.
pieces=repcount=appendcount=ignored=0;maxval=maxder=0.
for _ in range(12000):
 U=10**rng.uniform(-10,-3);W=U*10**rng.uniform(.1,3)
 V=min(.2,W*10**rng.uniform(1.8,3))
 if W>=V/20:continue
 x=[e(0),e(U),e(W),e(V)];g=rng.randrange(3)
 # skip target with own displacement > local near neighborhood; its mass estimate alone handles it
 shifts=[rng.uniform(-3,3)*W if rng.random()<.6 else rng.choice((-1,1))*rng.uniform(10,30)*W for i in range(3)]
 shifts[g]=rng.uniform(-2,2)*W;y=[e(t+s) for t,s in zip([0,U,W],shifts)]
 roots=[];kept=[]
 for j in range(3):
  if j==g:continue
  if abs(y[j]-x[j])>40*W:roots.append(y[j]);repcount+=1
  else:roots.append(x[j]);kept.append(j)
 roots.append(x[3]);assert abs(x[3]-roots[2])==0
 # fixed anchor is killed on both sides, roots separate from target
 den=math.prod(abs(x[g]-a) for a in roots)
 assert den>0
 def p(t):return math.prod(abs(t-a) for a in roots)/den
 def dp(t):return sum(math.prod(abs(t-a) for j,a in enumerate(roots) if j!=i) for i in range(len(roots)))/den
 for j in kept+[g]:
  for T in (0,.25,.5,.75,1):
   z=(1-T)*x[j]+T*y[j];v=p(z)*U/W;d=dp(z)*U;maxval=max(maxval,v);maxder=max(maxder,d)
   assert v<1000 and d<1000;pieces+=1
 # optional root: compare local chord vs original shift; explicit far-rival moved
 B=2**rng.uniform(2,15);v=V;R=min(v,(v/(B**3*min(1,B*v)))**(1/3))
 s=max(8*W,R);yr=e(rng.choice((-1,1))*rng.uniform(0,4)*s)
 if abs(yr-x[g])>s:
  if abs(yr-x[g])>8*W:
   fac=lambda z:abs(z-yr)/abs(x[g]-yr)
   assert fac(x[g])==1 and fac(yr)==0
   appendcount+=1
 elif s<V/8:
  # triangle yields genuine physical departure from distant chart
  assert dist(cmath.phase(yr)/(2*math.pi)-V)>=V/2
  ignored+=1
print('actual near segments',pieces,'root replacements',repcount,'optional roots',appendcount,'ignored-light physical shifts',ignored,'scaled local extrema',round(maxval,5),round(maxder,5))
