import numpy as np, math, json, itertools
from fractions import Fraction
rng=np.random.default_rng(270419)
stats=dict(test_values=0,prior_integrals=0,row_kernels=0,ternary_modes=0,common_modes=0,coefficient_checks=0,residual_checks=0,response_identities=0,switches=0,omissions=0,packing_checks=0,cap_checks=0)
maxrat=dict(prior=0.,row=0.,ternary_gain=0.,ternary_residual=0.,common_gain=0.,common_residual=0.,packing=0.)
def dist(x):return np.abs(x-np.round(x))
def gaps(x):
    return np.sort([dist(x[i]-x[j]) for i in range(len(x)) for j in range(i)])
def phase(x):return np.exp(-2j*np.pi*x)
# independent real smooth Lipschitz tests, distinct h, arbitrary correlated positive atoms
for K in [2,5,12,31,67]:
 for rep in range(70):
    k=np.arange(1,K+1); H=7
    f=(rng.normal(size=(H,K))+1j*rng.normal(size=(H,K)))/k**1.4
    f/=np.maximum(1,4*np.pi*np.sum(k*np.abs(f),axis=1))[:,None]
    # Fourier derivative Parseval due to actual derivative sup <=1; phase evaluations at arbitrary h
    assert np.all(2*np.sum(k*k*abs(f)**2,axis=1)<=1/(4*np.pi**2)+1e-14)
    m=(rng.normal(size=K)+1j*rng.normal(size=K))*rng.lognormal(sigma=1.4,size=K)
    x=rng.uniform(size=(H,33)); a=rng.random((H,33))*(np.arange(H)[:,None]+1)
    F=2*np.real(np.sum(f[:,None,:]*m[None,None,:]*np.exp(2j*np.pi*x[:,:,None]*k),axis=-1))
    C=math.sqrt(2*np.sum(abs(m/k)**2))/(2*np.pi)
    ratio=max(abs(F).max(),abs(np.sum(F*a))/np.sum(a))/C
    assert ratio<=1+1e-10
    maxrat['prior']=max(maxrat['prior'],ratio)
    stats['test_values']+=F.size;stats['prior_integrals']+=1
    # independent full periodic real convolution norm bound on a fine circle grid
    t=np.arange(8*K+1)/(8*K+1)
    v=2*np.real(np.exp(2j*np.pi*t[:,None]*k)@m)
    ratio=np.mean(abs(v))/math.sqrt(2*np.sum(abs(m)**2))
    assert ratio<=1+1e-10
    maxrat['row']=max(maxrat['row'],ratio);stats['row_kernels']+=1
def check(x,b,d,kind):
    m=len(x);p=m-1; raw=gaps(x); u=raw[0]
    if u<1e-9:return
    z=phase(d*x)
    U,V=np.min([abs(z[i]-z[j]) for i in range(m) for j in range(i)]),np.max([abs(z[i]-z[j]) for i in range(m) for j in range(i)])
    if U<1e-8:return
    if kind=='ternary':
        gamma=min(1,b*raw[0])*min(1,b*raw[1]); assert U*V>=gamma/1000
        assert d*u/U<=100
    else:gamma=1/(1+(b*u)**(-p))
    # actual positive mass of each chart, varied tiny and heavy motions, total mass normalized per world
    wp=rng.lognormal(sigma=3,size=m);wp/=wp.sum()
    w=wp.copy()
    shift=rng.choice([0.,1e-6,0.001,0.04,0.35],size=m)*rng.uniform(-1,1,size=m);shift[0]=0
    xp=x+shift;zp=phase(d*xp)
    # x may already represent k s; weighted shift bound eta0 = kδ
    eta0=max(np.max(np.abs(w-wp)+wp*dist(shift)),1e-20)
    out=np.abs(zp-z)>4*V;L=b-p*d+1
    for g in range(m):
        c=np.zeros(b+1,dtype=complex)
        if out[g]:
            stats['omissions']+=1
        else:
            roots=[zp[i] if out[i] else z[i] for i in range(m) if i!=g]
            stats['switches']+=sum(out[i] for i in range(m) if i!=g)
            P=np.polynomial.polynomial.polyfromroots(roots)/np.prod([z[g]-r for r in roots])
            for a in range(L):
                c[a+np.arange(m)*d]+=P*phase(-a*x[g])/L
            ratio=np.max(abs(c))*(b+1)*gamma
            maxrat[kind+'_gain']=max(maxrat[kind+'_gain'],float(ratio))
            assert ratio<=1e6, (kind,x.tolist(),b,d,u,U,V,ratio)
            stats['coefficient_checks']+=len(c)
        # Physical row matrix actual, not polynomial evaluator
        H=np.arange(b+1)
        resp=phase(H[:,None]*x[None,:]).T@c
        respp=phase(H[:,None]*xp[None,:]).T@c
        e=np.eye(m)[g]
        err,errp=e-resp,e-respp
        # condition-scaled numerical tolerance on the exact identities
        tol=2e-13*(1+sum(abs(c)))*(1+b)
        ratio=max(np.max(np.maximum(0,abs(err)*w-tol)),np.max(np.maximum(0,abs(errp)*wp-tol)))/(eta0*(1/u+b))
        maxrat[kind+'_residual']=max(maxrat[kind+'_residual'],float(ratio))
        assert ratio<=2e5
        stats['residual_checks']+=2*m
        # Literal positive arbitrary h-dependent Fourier densities: verify signed coefficient identity on every h
        h=5; N=6
        at=rng.random((m,h,N));base=rng.random((m,h,N));base*=w[:,None,None]/base.sum(axis=(1,2))[:,None,None]
        atp=rng.random((m,h,N));basep=rng.random((m,h,N));basep*=wp[:,None,None]/basep.sum(axis=(1,2))[:,None,None]
        mu=np.sum(base*phase(at),axis=2);nu=np.sum(basep*phase(atp),axis=2)
        rows=phase(H[:,None]*x[None,:])@mu-phase(H[:,None]*xp[None,:])@nu
        actual=c@rows+err@mu-errp@nu
        assert np.max(abs(actual-(mu[g]-nu[g])))<=tol
        stats['response_identities']+=h
    stats[kind+'_modes']+=1
for rep in range(800):
 x=np.r_[0.,rng.random(2)]
 if rep%4==0:x[1]*=rng.choice([1e-2,1e-4,1e-6])
 if rep%5==0:x[2]=x[1]+rng.choice([.00001,.002,.05])
 raw=gaps(x);u=raw[0]
 if u<1e-9:continue
 for b in [2,3,8,19,45]:
    D=max(1,min(b//4,int(1/u)))
    d=max(range(1,D+1),key=lambda j:min(gaps(j*x)/np.minimum(1,D*raw)))
    check(x,b,d,'ternary')
# Arbitrary fixed m common-step genuine balanced refocusing, including near different rational collisions
for slopes in [[0,1],[0,2,5],[0,1,3,5],[0,1,2,5,9],[0,2,3,5,7,9],[0,1,2,4,7,9,12]]:
 p=len(slopes)-1; A=max(slopes)-min(slopes);a=np.asarray(slopes,float)
 rationals=sorted({Fraction(j,q) for l in slopes for i in slopes if l>i for q in [l-i] for j in range(q)})
 for rr in rationals[::max(1,len(rationals)//12)]:
  for eps in [1e-4,3e-3,0.014]:
   x0=float(rr)+eps; x=a*x0
   for b in [max(p,2*p*A),max(p,4*p*A),max(p,12*p*A)]:
    D=b//(2*p)
    u=gaps(x)[0]
    if u<1e-9:continue
    def cost(d):
      z=phase(d*x); M=abs(z[:,None]-z[None,:]);V=M.max()
      np.fill_diagonal(M,1)
      den=min(np.prod(M,axis=1))
      if den<1e-18:return float('inf')
      return max(1/(den*(1+(b*u)**(-p))),d*u*V**(p-1)/den)
    d=min(range(1,D+1),key=cost)
    check(x,b,d,'common')
# Independent irrational modular packing and cap absorption (exact decimal arithmetic).
from decimal import Decimal as Q, localcontext
with localcontext() as ctx:
 ctx.prec=70
 for x,y in [(Q(2).sqrt(),Q(3).sqrt()),(Q(5).sqrt()/7,Q(11).sqrt()/13),(Q(2).sqrt()/10**9,Q(3).sqrt()/10**7)]:
  for K in [3,17,61,257,1021,4093]:
   vals=[]
   for n in range(1,K+1):
     u,v,_=sorted(abs(n*z-(n*z).to_integral_value()) for z in (x,y,x-y));vals.append((u,v))
   G=min(u for u,v in vals); packing=sum(1/u**2 for u,v in vals)*G**2
   assert packing<Q(50)
   maxrat['packing']=max(maxrat['packing'],float(packing))
   U=sum(1/(u*v)**2 for u,v in vals).sqrt()
   b=max(2,math.ceil(G**(-Q(1)/2)))
   assert Q(b)*Q(K).sqrt()*G < 5
   assert U*G/(b*b) < 10
   stats['packing_checks']+=len(vals);stats['cap_checks']+=1
print(json.dumps({'counts':{k:int(v) for k,v in stats.items()},'max_ratios':{k:float(v) for k,v in maxrat.items()}},indent=2))
