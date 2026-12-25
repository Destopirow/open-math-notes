import numpy as np,math,random,itertools as it, fractions
rng=random.Random(196812);np_rng=np.random.default_rng(77313)
def distnum(x,n):
 x%=n;return min(x,n-x)
# Exact rational hardware with either sign of the rational approximation error. 
checks=align=cases=0
for _ in range(12500):
 a1,a2=rng.sample([i for i in range(-12,13) if i],2);sl=(0,a1,a2)
 diff=[abs(x-y) for x,y in it.combinations(sl,2)];A=max(diff);L=math.lcm(*diff)
 K=rng.randrange(4,220);q=rng.randrange(1,A*K+1);a=rng.randrange(q)
 if math.gcd(a,q)!=1:continue
 d0=math.gcd(q,L);q0=q//d0;R=10*A*K*K+rng.randrange(1,100)
 sign=rng.choice((-1,1));num=a*R+sign;den=q*R;cases+=1
 for k in range(1,K+1):
  if k%q0:
   for c in diff:
    assert c*k%q and 2*distnum(c*k*num,den)>=R;checks+=1
  else:
   for d in (d0,2*d0,3*d0):
    for c in sl:
     assert (d*c*k*num-d*c*k*sign)%den==0;align+=1
print('exact signed rational hardware',cases,'nonpacket gaps',checks,'refocus identities',align)
# Direct dual compression equality for arbitrary positive joint priors; each h column
# deliberately has different phase support; finite cyclic sum, rational values.
models=cells=0
for q0 in (1,2,3,5,8,11,17):
 for N in (3,7,11,20,31):
  M=q0*N;H=5
  for rep in range(15):
   U=np_rng.integers(0,12,size=(H,M),dtype=np.int64);V=np_rng.integers(0,12,size=(H,M),dtype=np.int64)
   z=np_rng.integers(0,M,size=H);amp=np_rng.integers(1,5,size=H)
   # variation ≤1 per grid step; phase function shifts across holding labels
   T=np.array([[min(distnum(k-int(t),M),M//3)+int(a) for k in range(M)] for t,a in zip(z,amp)])
   S=U-V;compressed=S.reshape(H,q0,N).sum(1);G=T.reshape(H,q0,N).sum(1)
   # Multiply both dual pairings by M. Q spreads the mass across each preimage.
   lhs=int(((N*np.tile(compressed,(1,q0))-S.sum(1)[:,None])*T).sum())
   rhs=int((compressed*(N*G-T.sum(1)[:,None])).sum());assert lhs==rhs
   assert np.abs(G-np.roll(G,1,axis=1)).max()<=q0
   assert np.abs(N*G-T.sum(1)[:,None]).max()<=N*M
   models+=1;cells+=H*M
print('arbitrary joint compression',models,'cells',cells)
# Exact polynomial identities in physical joint finite cycle with each holding fiber separate
# only for identity checking; this does not assume observed conditional data.
aff=quad=quot=0
for N in (13,29,53,71):
 for rep in range(100):
  H=4;sl=np.array([0,*rng.sample(range(1,N),2)]);pr=sl+np.array([0,rng.randrange(-4*N,4*N),rng.randrange(-4*N,4*N)])
  u=np_rng.integers(0,25,size=(3,H,N),dtype=np.int64);v=np_rng.integers(0,25,size=(3,H,N),dtype=np.int64)
  S=[sum(np.roll(u[i],int(b*sl[i]),axis=1)-np.roll(v[i],int(b*pr[i]),axis=1) for i in range(3)) for b in (0,1,2)]
  for g in range(3):
   j,l=[i for i in range(3) if i!=g]
   t=lambda X,a:np.roll(X,int(a),axis=1)
   af=lambda X,y:t(X,y)-t(X,sl[j])
   pol=lambda X,y:t(X,2*y)-t(X,y+sl[j])-t(X,y+sl[l])+t(X,sl[j]+sl[l])
   lhs=S[1]-t(S[0],sl[j])
   rhs=sum(af(u[i]-v[i],sl[i])-(af(v[i],pr[i])-af(v[i],sl[i])) for i in range(3));assert np.array_equal(lhs,rhs);aff+=H*N
   lhs=S[2]-t(S[1],sl[j])-t(S[1],sl[l])+t(S[0],sl[j]+sl[l])
   rhs=pol(u[g]-v[g],sl[g])-sum(pol(v[i],pr[i])-pol(v[i],sl[i]) for i in range(3));assert np.array_equal(lhs,rhs);quad+=H*N
  m=rng.randrange(-6*N,6*N);a=rng.randrange(1,N)
  z=np.zeros((H,N),dtype=np.int64)
  for h in (range(m) if m>=0 else range(m,0)):z+=(1 if m>=0 else -1)*np.roll(v[1],h*a,axis=1)
  assert np.array_equal(np.roll(z,a,axis=1)-z,np.roll(v[1],m*a,axis=1)-v[1]);quot+=H*N
print('direct joint polynomial identities',aff,quad,'whole winding differences',quot)
# Smooth-cardinal convolution and translation-average exact multiplier identity, numerical stress only.
# L1 evaluated by a fine periodic grid; analytic summation-by-parts is used for proof.
def chi(y):
 z=np.maximum(0.,1-y*y)
 return z**4
def kernel_l1(seq):
 N=(len(seq)-1)//2;M=max(2048,32*N);X=np.zeros(M,dtype=complex);ell=np.arange(-N,N+1);X[ell%M]=seq
 return float(np.abs(np.fft.ifft(X)*M).mean())
mx1=mx2=0;cases=0
for _ in range(5500):
 N=rng.randrange(3,160);a1,a2=rng.sample([i for i in range(-8,9) if i],2);sl=np.array([0,a1,a2],float)
 A=max(abs(x-y) for x,y in it.combinations(sl,2));theta=10**rng.uniform(-10,-1.1)/(N*A)
 ell=np.arange(-N,N+1);t=2j*np.pi*ell*theta;win=chi(ell/N)
 # continuous near displacement uses removable exact expm1 ratios
 g=rng.randrange(3);j,l=[i for i in range(3) if i!=g]
 a=sl[rng.randrange(3)];eps=rng.choice((-1,1))*10**rng.uniform(-6,0)
 def rat(b,c):
  z=np.empty(len(t),dtype=complex);nz=ell!=0
  z[nz]=np.expm1(t[nz]*(b-c))/np.expm1(t[nz]*(sl[g]-c))
  z[~nz]=(b-c)/(sl[g]-c);return z
 u=rat(a+eps,sl[j])*rat(a+eps,sl[l])-rat(a,sl[j])*rat(a,sl[l])
 norm=kernel_l1(win*u);mx2=max(mx2,norm/abs(eps));assert norm<=100*abs(eps)
 # far movement wraps many times: regular reciprocal times an average of actual translations.
 x=(sl[g]-sl[j])*t;nz=ell!=0;smooth=np.ones(len(t),dtype=complex);smooth[nz]=x[nz]/np.expm1(x[nz])
 L1=kernel_l1(win*smooth);mx1=max(mx1,L1);assert L1<10
 shift=rng.uniform(-20,20);motion=2j*np.pi*ell*shift;av=np.ones(len(t),dtype=complex);av[nz]=np.expm1(motion[nz])/motion[nz] if shift else 1
 direct=np.expm1(motion[nz])/np.expm1(x[nz])
 fact=(shift/(theta*(sl[g]-sl[j])))*smooth[nz]*av[nz]
 assert np.allclose(direct,fact,rtol=1e-10,atol=1e-6)
 # On integral grid, L1 of sampled kernel may underestimate actual, but bounds are generous stress checks only.
 norm=kernel_l1(win*smooth*av);assert norm<10
 cases+=1
print('smooth packet kernel tests',cases,'max regular reciprocal norm',round(mx1,8),'max near normalized norm',round(mx2,8))
# Exact integer scale examples, independent powered denominator notation (Q huge).
for q in (4,7,10,15,23,31):
 Q=2**(4*q**3);B=q*2**(q**3);den=2**(6*q**3)
 assert q*q<den<Q*Q and q**3<B*B*den<Q**3
 assert B*B*den==q*q*Q*Q and den>2*q
 # second example delta=1/(q²Q), B²=Q. E1,E2 comparison.
 den2=q*q*Q;B2=math.isqrt(Q)
 assert q*q<den2<Q*Q and q**3<B2*B2*den2<Q**3
 assert B2*B2*den2==q*q*Q*Q
print('Liouville exact scale brackets',12)
