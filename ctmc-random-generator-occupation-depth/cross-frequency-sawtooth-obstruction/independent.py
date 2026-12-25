import numpy as np, itertools as it, math, fractions as F, decimal as D, random
D.getcontext().prec=90
# Direct rational ring inverse of sawtooth difference with zero-mean gauge. 
from fractions import Fraction as Q
count=0
for n in range(5,100):
 for p in range(1,n):
  if math.gcd(p,n)!=1:continue
  f=[Q(n-1-2*j,2*n) for j in range(n)];v=[None]*n;v[0]=Q(0)
  for j in range(1,n):
   k=j*p%n;v[k]=v[(j-1)*p%n]+f[k]
  assert v[0]-v[-p%n]==f[0];mean=sum(v)/n;v=[x-mean for x in v]
  assert sum(v)==0 and all(v[k]-v[(k-p)%n]==f[k] for k in range(n));count+=n
print('independent exact cyclic equations',count,flush=True)
# Physical coherent row synthesis, not per-frequency error budgets. Reconstruct actual densities, every gain and both mixed likelihoods.
rng=random.Random(72);cells=0;rowcells=0;pairchecks=0;primchecks=0;medianchecks=0
for rep in range(90):
 q=rng.choice([5,7,11,13]);N=rng.randrange(4,14);B=rng.randrange(2,9);a=rng.randrange(1,q);b=(a+max(1,q//3))%q
 theta=(math.sqrt(5)-1)/2;g=10**(-rng.uniform(3.5,6.5));s=np.array([0,(a+g)/q,(b+theta)/q])
 t=1/(100*q*N**3);delta=t*g;lam=delta/(100*B*B)
 l=np.arange(1,N);k=q*l;wt=1-l/N;z=np.exp(-2j*math.pi*k[:,None]*s[None,:])
 den=np.stack([(z[:,i]-z[:,(i+1)%3])*(z[:,i]-z[:,(i+2)%3]) for i in range(3)],1)
 sigma=2j*math.pi*k*lam*wt;coeff=sigma[:,None]/den
 x=np.arange(2048)/2048;mat=np.exp(2j*math.pi*x[:,None]*k[None,:]);density=2*np.real(mat@coeff)
 assert np.max(np.abs(density))<1/3;cells+=density.size
 # direct rows on physical circle including shift of every component. Compare with independent spatial translate sum.
 for j in range(B+1):
  actual=2*np.real(mat@np.sum(coeff*z**j,axis=1))
  target=np.zeros_like(x)
  if j>=2:
   for r in it.product(range(j-1),repeat=2):
    if sum(r)>j-2:continue
    shift=r[0]*s[1]+r[1]*s[2];target+=2*np.real(np.exp(2j*math.pi*(x[:,None]-shift)*k[None,:])@sigma)
  assert np.max(np.abs(actual-target))<max(1e-12,np.max(np.abs(target))*1e-5)
  rowcells+=len(x)
 # actual mixed two-category likelihood products. No dependence on high packet.
 for j in (1,2):
  phases=(x[:,None]+np.array([0,s[j]])[None,:])*2*math.pi
  c=np.cos(phases)/20+1/3;sn=np.sin(phases)/20+1/3;p=np.stack([c,sn,1-c-sn],axis=-1)
  for u,v in it.product(range(3),repeat=2):
   v0=np.mean(density[:,j]*p[:,0,u]*p[:,1,v]);assert abs(v0)<1e-13;pairchecks+=1
 # Physical primitive from direct branch coefficient; compare to exact finite-g formula and median dual discretization.
 prim=2*np.real(mat@(coeff[:,0]/(2j*math.pi*k)));h=2*np.real(mat@(lam/g*wt*g/den[:,0]));assert np.max(np.abs(prim-h))<1e-12
 centered=prim-np.median(prim);l1=np.mean(abs(prim));dual=np.mean(abs(centered));assert dual>=.5*l1-1e-15;primchecks+=len(x);medianchecks+=1
print('independent physical density cells',cells,'true pure rows',rowcells,'pair entries',pairchecks,'primitive',primchecks,'median',medianchecks,flush=True)
# 90-digit all-frequency finite-window bounds on actual irrational shadow; choose reduced M (valid finite checks) and much smaller errors to exercise packet/nonpacket.
theta=(D.Decimal(5).sqrt()-1)/2
def gap(x):return abs(x-x.to_integral_value(rounding=D.ROUND_HALF_EVEN))
nchecks=0;packet=0;nonpacket=0
for q in [5,7,11,13,17,19,23,29,31,37,41,43,47]:
 for a in [1,q//2,q-1]:
  b=(a+q//3)%q;M=3000+q;g=D.Decimal(10)**-35
  alpha=(a+g)/q;beta=(b+theta)/q
  for n in range(1,M+1):
   gaps=sorted([gap(n*alpha),gap(n*beta),gap(n*(beta-alpha))]);assert gaps[0]*gaps[1]>g/20
   if n%q:nonpacket+=1;assert gaps[0]>D.Decimal(1)/(20*q*M)
   else:packet+=1;assert abs(gaps[0]-n//q*g)<D.Decimal(10)**-80
   nchecks+=1
print('high precision all-frequency gap windows',nchecks,'packet',packet,'other',nonpacket,flush=True)
