import numpy as np, math, itertools, mpmath as mp
from collections import Counter
st=Counter()
# Direct irrational high precision spacing and untapered square-sum, not rational surrogate.
mp.mp.dps=75; theta=(mp.sqrt(5)-1)/2
for a in range(15):
    M=2**a; ds=sorted(abs(l*theta-mp.nint(l*theta)) for l in range(M,2*M))
    assert min(M*d/(j+1) for j,d in enumerate(ds))>mp.mpf('.04')
    st['irrational_spacing']+=M
# Direct full real Fejer spectrum and moment quadrature, with exact-degree FFT grid for L2/L4.
for N in [8,17,31,64,127,255,511,1024,2049,4096,8193,16384]:
    Q=1
    while Q<16*N:Q*=2
    c=np.zeros(Q,complex);l=np.arange(1,N)
    angle=np.array([float(mp.fmod(int(k)*theta,1)) for k in l])
    c[l]=(1-l/N)/(2j*np.pi*l*(-np.expm1(-2j*np.pi*angle)))
    c[-l]=np.conj(c[l]); H=np.fft.ifft(c)*Q
    assert np.max(abs(H.imag))<1e-10
    L1=np.mean(abs(H.real));L2=np.sqrt(np.mean(H.real**2));L4=np.mean(H.real**4)**.25
    assert abs(L2-np.sqrt(sum(abs(c)**2)))<1e-10
    assert L1>=L2**3/L4**2-1e-10 and L4<=2*math.sqrt(math.log(N))
    assert L1>=.012*math.sqrt(math.log(N)) and L2<=2*math.sqrt(math.log(N))
    print(N,Q,L1,L2,L4);st['actual_fejer_grid']+=Q
# Different frequency offsets and cardinal extraction: check all actual row responses and row aggregation.
rng=np.random.default_rng(1439)
for m in [2,3,4,5,6]:
 for B in [m-1,2*(m-1),2*m+5,39]:
  for q in range(16):
   s=np.sort(rng.uniform(size=m));k=int(rng.integers(1,30));nodes=np.exp(-2j*np.pi*k*s);p=m-1
   # choose best min normalized chord among complete admissible d
   D=max(1,B//(2*p));d=max(range(1,D+1),key=lambda d:min(abs(nodes[i]**d-nodes[j]**d)/min(1,B*abs((k*(s[i]-s[j])+.5)%1-.5)) for i in range(m) for j in range(i)))
   z=nodes**d
   if min(abs(z[i]-z[j]) for i in range(m) for j in range(i))<1e-5:continue
   for i in range(m):
    a=np.array([1+0j]);den=1
    for j in range(m):
     if i!=j:a=np.convolve(a,[-z[j],1]);den*=z[i]-z[j]
    a/=den;L=B-p*d+1;c=np.zeros(B+1,complex);occ=np.zeros(B+1,int)
    for r in range(L):
     inds=r+d*np.arange(m);c[inds]+=a/(nodes[i]**r*L);occ[inds]+=1
    assert occ.max()<=m
    assert max(abs(c)) <= (m/L)*max(abs(a))+1e-8
    # actual complete rows, physical offset all shifts
    resp=c@nodes[None,:]**np.arange(B+1)[:,None]
    assert max(abs(resp-np.eye(m)[i]))<1e-5*max(1,np.sum(abs(c)))
    st['cardinal_systems']+=1;st['row_coefficients']+=B+1;st['physical_responses']+=m
# independent rational window: vary both a,b, not just a=b=1; use integer gaps and exact cross-multiplication
for q in [3,5,7,11]:
 for a in [1,q-1]:
  for b in [0,q//2]:
   N=max(q,5);M=q*N**2;f,F=1,2
   while F<1024*M*M:f,F=F,f+F
   gd=1009*q*M**3;den=q*gd*F;A=(a*gd+1)*F;B=(b*F+f)*gd
   def gap(x):r=x%den;return min(r,den-r)
   for k in range(1,M+1):
    x,y,_=sorted(gap(k*z) for z in [A,B,B-A])
    if k%q:
     assert 32*q*q*M*M*x*y>=den*den
    else:
     t=k//q;r=(t*f)%F;r=min(r,F-r)
     assert x*gd==t*den and 2*y*F>=den*r and y*F<=2*den*r
    for gain in [2,9,61,997,gd,gd*F]:
     u=min(den,gain*x);v=min(den,gain*y)
     if k%q:assert u*v>=x*y
     else:
      Z=gain*gain*t*r
      assert den*den*Z<=8*u*v*(Z+gain*gd*r+gd*F)
     st['gain_caps']+=1
    st['true_window']+=1
print(st)
