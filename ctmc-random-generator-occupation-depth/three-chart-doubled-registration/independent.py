from fractions import Fraction as F
from itertools import product
import sympy as S
i=S.I
z=S.symbols('z')
def unit(a):
    a=S.Rational(a)
    return S.cancel((1+i*a)/(1-i*a)).expand(complex=True)
def eq(a,b):
    assert S.expand(S.simplify(a-b))==0,(a,b)
# Direct Fourier representation of the observed category probabilities (not sampled nodes).
base=[F(1,3)]*3
f=[S.Rational(1,40),-i/S.Integer(40),(-1+i)/40]
def table(nodes,weights,a,b):
    out=[]
    for u,v in product(range(3),repeat=2):
        out.append(S.simplify(S.Rational(1,9)+sum(w*(f[u]*S.conjugate(f[v])*k**(a-b)+S.conjugate(f[u])*f[v]*k**(b-a)) for k,w in zip(nodes,weights))))
    eq(sum(out),1)
    return out
u=unit(F(1,2));v=unit(F(2,3))
N=[1,u,S.conjugate(u)];M=[1,v,S.conjugate(v)]
W=list(map(S.Rational,[F(1,2),F(1,4),F(1,4)]));V=list(map(S.Rational,[F(27,40),F(13,80),F(13,80)]))
for b in [1,2]:
    d=b-1
    for p,q in zip(table(N,W,d,b),table(M,V,d,b)):eq(p,q)
m=lambda ns,ws,k:S.simplify(sum(w*a**k for w,a in zip(ws,ns)))
eq(m(N,W,1),S.Rational(4,5));eq(m(M,V,1),S.Rational(4,5));eq(m(N,W,2),S.Rational(9,25));eq(m(M,V,2),S.Rational(29,65))
# Laurent basis derived algebraically via z=e^{i psi}, sin/cos half angle (use square root t).
t=S.symbols('t',nonzero=True)
for k in range(5):
    p=S.expand(((t-1/t)/(2*i))**k*((t+1/t)/2)**(4-k))
    assert set(int(x) for x in [a.as_powers_dict().get(t,0) for a in S.Add.make_args(p)])<=set(range(-4,5,2))
# Alternative direct linear system over powers 0..4 (multiply evaluation by z^2),
# avoiding author's explicit divided affine function. Repeated same own node deduplicated.
nodes=[unit(F(n,5)) for n in [1,2,3,4,5,-1,-2,-3,-4,-5]]
count=0
for ix,jx,kx,lx in product(range(3),range(3),range(3),range(3)):
    a,b=nodes[ix],nodes[jx];c,d=nodes[5+kx],nodes[5+lx]
    # Use Lagrange polynomials on union; exact values at all nodes including coincidences.
    U=list(dict.fromkeys([S.Integer(1),a,b,c,d]))
    for own in [[a,b],[c,d]]:
        for power in [0,1]:
            poly=0
            for x in U:
                if x in own:
                    poly+=x**(2+power)*S.prod((z-y)/(x-y) for y in U if y!=x)
            # Evaluate via the Lagrange construction; no dense symbolic expansion required.
            for x in U:
                val=S.simplify(poly.subs(z,x)/x**2);eq(val,x**power if x in own else 0);count+=1
# Exact binomial fourth difference and discrete interval transport.
for j in [1,2]:
    eq(S.expand(sum(S.binomial(4,k)*(-1)**k*z**(j*k) for k in range(5))-(1-z**j)**4),0)
assert sum(abs(sum([1,-4,6,-4,1][:k])) for k in range(1,5))==8
# Hold aliases of order 2H, and proof for actual ordered event powers.
aliases=0
for H in range(1,13):
    K=2*H+1
    for q in range(K):
        for r in range(K-q):
            assert sum((-1)**a*S.binomial(K,a)*F(a,K)**q*(1-F(a,K))**r for a in range(K+1))==0
            aliases+=1
print(dict(pairCells=18,aliasMoments=4,halfAngleBasis=5,independentLaurentChecks=count,holdAliasMonomials=aliases,quarticMoments=2,transportNumerator=8))
