import random, math, cmath, itertools, json
from fractions import Fraction as F
from collections import Counter
rng=random.Random(20261225)
def dist(x): return abs(x-round(x))
def cfden(a,b):
    q0,q1=1,0
    while b:
        k,a,b=a//b,b,a%b
        q0,q1=q1,k*q1+q0
        yield q1
def lower_pair(theta,delta):
    q=list(cfden(theta.numerator,theta.denominator)); k=next(i for i,x in enumerate(q) if x*x*delta>1)
    l,u=q[k-1:k+1]
    R=min(F(1,l),delta*u)
    Q=min([l,u], key=lambda z: F(1,z)+delta*z)
    assert F(1,Q)+delta*Q<=2*R
    return R,Q
def dyadic_cov(shifts,delta):
    # Independent finite covering test by circular nearest orbit points.
    r=F(1,math.isqrt(delta.denominator)) # delta is reciprocal perfect square
    edges=list(itertools.combinations(shifts,2))
    lows=[lower_pair((b-a)%1,delta) for a,b in edges]; R=max(x[0] for x in lows)
    for _ in range(50):
        D=math.ceil(r/delta); n=math.ceil(1/r)
        if D>100000: raise RuntimeError("large fixture")
        out=[]
        for a,b in edges:
            ys=sorted((((b-a)*h)%1,h) for h in range(D+1))
            # bisect actual orbit positions; test adjacent cyclic neighbors only
            import bisect
            vals=[z[0] for z in ys]
            hs=[]
            for j in range(n):
                q=F(j,n); k=bisect.bisect_left(vals,q)
                cand=[ys[k%len(ys)],ys[(k-1)%len(ys)]]
                v,h=min(cand,key=lambda x:dist(x[0]-q))
                if dist(v-q)>r:break
                hs.append(h)
            else: out.append(hs); continue
            break
        if len(out)==len(edges):
            assert r<=8*R and D>=1/r
            # q from actual chosen physical signed increment for every oriented edge
            E={};checks=0;subs=0
            for (a,b),H in zip(edges,out):
                E[(a,b)]=H
                E[(b,a)]=[H[(-j)%n] for j in range(n)]
            for a in shifts:
                for j in range(n):
                    h=[E[b,a][j] for b in shifts if b!=a]
                    for b,x in zip([b for b in shifts if b!=a],h):
                        assert 0<=x<=D and dist(x*(a-b)-F(j,n))<=r;checks+=1
                    for bits in itertools.product([0,1],repeat=len(h)):
                        assert 0<=sum(i*x for i,x in zip(bits,h))<=(len(h))*D;subs+=1
            return checks,subs
        r*=2
    raise AssertionError
ec=sc=0
for _ in range(180):
    m=rng.randint(2,5);N=100003;ss=[F(0)]+[F(round(N*g/m)+rng.randrange(-N//(12*m),N//(12*m)),N) for g in range(1,m)]
    x,y=dyadic_cov(ss,F(1,rng.randint(15,80)**2));ec+=x;sc+=y
# Independent Laurent pilot interpolation: evaluate cardinal test at actual nodes and shifted competitor nodes;
# evaluate moment-sum explicitly, coefficients via polynomial multiplication in z (no author routine).
def pmul(a,b):
    c=[0j]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):c[i+j]+=x*y
    return c
def polyval(a,z):return sum(c*z**k for k,c in enumerate(a))
ler=0; ratio=0
for _ in range(800):
    m=rng.randint(2,7);p=m-1;ss=[0]+[g/m+rng.uniform(-.07/m,.07/m) for g in range(1,m)]
    uu=[0]+[g/m+rng.uniform(-.07/m,.07/m) for g in range(1,m)]
    z=[cmath.exp(2j*math.pi*x) for x in ss];a=[cmath.exp(2j*math.pi*x) for x in uu]
    w=[rng.random() if rng.random()>.2 else 0 for _ in ss];v=[rng.random() if rng.random()>.2 else 0 for _ in uu]
    if sum(w)==0 or sum(v)==0:continue
    w=[x/sum(w) for x in w];v=[x/sum(v) for x in v]
    D=[sum(wi*zi**k for wi,zi in zip(w,z))-sum(vi*ai**k for vi,ai in zip(v,a)) for k in range(-p,p+1)]
    for g in range(1,m):
        P=[1+0j]
        for x in [1]+[x for l in range(1,m) if l!=g for x in (z[l],a[l])]:P=pmul(P,[-x,1])
        for k0 in [0,1]:
            zz,aa=z[g],a[g]
            uz=zz**(p+k0)/polyval(P,zz);ua=aa**(p+k0)/polyval(P,aa)
            B=(uz-ua)/(zz-aa);A=uz-B*zz
            c=pmul(P,[A,B]);observed=sum(x*y for x,y in zip(c,D));truth=w[g]*zz**k0-v[g]*aa**k0
            assert abs(observed-truth)<2e-8, (m,observed,truth);ler+=1
            ratio=max(ratio,abs(truth)/(max(map(abs,D))*sum(map(abs,c))+1e-30))
            assert ratio<1.000001
# Strong mix: exact rational dyadic convolution, DFT spectral estimate across n and epsilon.
mix=0;conv=0
for n in [9,13,17,31,47,64,101,127,257,503]:
    for eps in [.25,.5,.75]:
        lam=n**(-eps/4);d=math.ceil(8*math.log(2*n)/lam**2)
        for attempt in range(30):
            S=[rng.randrange(n) for _ in range(d)]
            M=Counter([a%n for a in S]+[(-a)%n for a in S]);D=2*d
            spec=max(abs(sum(x*cmath.exp(2j*math.pi*k*a/n) for a,x in M.items())/D) for k in range(1,n))
            if spec<=lam:break
        else:raise AssertionError('mix')
        t=math.ceil(8/eps);V=[0]*n;V[0]=1;den=1
        for _ in range(t):
            V=[sum(V[(a-b)%n]*c for b,c in M.items()) for a in range(n)];den*=D;conv+=n
        l1=sum(abs(F(x,den)-F(1,n)) for x in V)
        assert l1<=F(1,2) and l1 <= math.sqrt(n-1)*spec**t+1e-13;mix+=1
print(json.dumps(dict(status="PASS",edgeChecks=ec,physicalSubsetSums=sc,independentLaurentMomentIdentities=ler,maxRatio=ratio,cyclicConvolutionCells=conv,strongMixCertificates=mix)))
# Independent finite-pair lower witnesses: exact degree cancellation via discrete physical category tables,
# and arbitrarily small rational-registration competitor perturbation on fixed lists of gains.
def cat(t):
    a=1/3+math.cos(2*math.pi*t)/20;b=1/3+math.sin(2*math.pi*t)/20
    return (a,b,1-a-b)
pairs=tests=0
for trial in range(120):
    m=rng.randint(2,5);i,j=sorted(rng.sample(range(m),2));k=rng.randint(3,35);S=[g/m+rng.uniform(-.03/m,.03/m) if g else 0 for g in range(m)]
    # exact resonance is in the competitor; true low-mass chart displacement can be arbitrary here.
    U=S[:];U[j]=S[i]+round(k*(S[j]-S[i]))/k
    d=abs(U[j]-S[j]);delta=1e-4
    w=min(.25,delta/(12*m*max(d,1e-30)));c=.2*w;n=2*k+9
    true=([1-w+c*math.cos(2*math.pi*k*l/n) for l in range(n)],[w]*n)
    rival=([1-w]*n,[w+c*math.cos(2*math.pi*k*l/n) for l in range(n)])
    for b in range(1,m):
        def table(sh,weights):
            out=[0.]*9
            for g,E in zip([i,j],weights):
                for l,v in enumerate(E):
                    t=l/n
                    for a,x in enumerate(cat(t)):
                        for h,y in enumerate(cat(t+b*sh[g])):
                            out[3*a+h]+=v*x*y/n
            return out
        x=table(S,true);y=table(U,rival);tv=.5*sum(abs(a-b) for a,b in zip(x,y))
        assert tv<=delta/4; pairs+=1
    for b in [0,1,m,13,101,1009]:
        # Compare density harmonics directly in the pure-signature coordinate y.
        y=rng.random()
        a=math.cos(2*math.pi*k*(y-b*S[i]));h=math.cos(2*math.pi*k*(y-b*U[j]))
        assert abs(a-h)<2e-9;tests+=1
holding=0
for K in range(2,45):
    z=[(-1)**j*math.comb(K,j) for j in range(K+1)]
    for d in range(K):
        assert sum(a*j**d for j,a in enumerate(z))==0;holding+=1
print(json.dumps(dict(pairTables=pairs,pureResonanceTests=tests,holdingMomentIdentities=holding)))
