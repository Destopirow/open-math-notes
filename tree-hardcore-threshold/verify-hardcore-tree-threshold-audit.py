#!/usr/bin/env python3
"""Independent exact interval check for the tree hard-core cubic.
Python 3 standard library only; no input files. Do not run with -O.
 Uses fixed-point integer boxes, the direct log(1-u) series and
 second-order automatic differentiation, not the original certificate.
"""
from fractions import Fraction
from functools import lru_cache
from math import isqrt

if not __debug__:
    raise SystemExit("Run without -O.")
Q = 10**24

def up(n, d): return -((-n)//d)

class I:
    def __init__(self, a, b=None, raw=False):
        if raw:
            self.a, self.b = a, b
        else:
            a, b = Fraction(a), Fraction(a if b is None else b)
            self.a = (Q*a.numerator)//a.denominator
            self.b = up(Q*b.numerator,b.denominator)
        assert self.a <= self.b
    def __neg__(x): return I(-x.b,-x.a,True)
    def __add__(x,y):
        if isinstance(y,J): return NotImplemented
        y = cv(y)
        return I(x.a+y.a,x.b+y.b,True)
    __radd__ = __add__
    def __sub__(x,y): return x+-y if isinstance(y,J) else x+-cv(y)
    def __rsub__(x,y): return cv(y)+-x
    def __mul__(x,y):
        if isinstance(y,J): return NotImplemented
        y=cv(y)
        z=[a*b for a in (x.a,x.b) for b in (y.a,y.b)]
        return I(min(z)//Q,up(max(z),Q),True)
    __rmul__ = __mul__
    def __truediv__(x,y):
        y=cv(y)
        assert y.a>0
        return x*I(Q*Q//y.b,up(Q*Q,y.a),True)
    def __rtruediv__(x,y): return cv(y)/x
    def sq(x):
        lo=0 if x.a<=0<=x.b else min(x.a*x.a,x.b*x.b)
        return I(lo//Q,up(max(x.a*x.a,x.b*x.b),Q),True)
    def gt(x,z): return Fraction(x.a,Q)>Fraction(z)
    def lt(x,z): return Fraction(x.b,Q)<Fraction(z)

def cv(x): return x if isinstance(x,I) else I(x)

def unit_log(z):
    assert 1<=z<=2
    # u <= 1/2. Tail <= u**49/(49*(1-u)); all bounds rational.
    u = 1-1/z
    power, m = u, Fraction(0)
    for j in range(1,49):
        m += power/j
        power *= u
    return (m,m+power/(49*(1-u)))

L2,U2 = unit_log(Fraction(2))
@lru_cache(None)
def plog(a):
    z=Fraction(a,Q)
    assert z>0
    k=0
    if z<1:
        z=1/z
        k=-1
    b=0
    while z>2:
        z/=2
        b+=1
    lo,hi=unit_log(z)
    lo,hi=lo+b*L2,hi+b*U2
    if k<0:
        lo,hi=-hi,-lo
    return I(lo,hi)

def log(x): return I(plog(x.a).a,plog(x.b).b,True)

class J:
    # Taylor coefficients (value, first derivative, half second derivative).
    def __init__(self,a,b=0,c=0):
        self.a,self.b,self.c=map(cv,(a,b,c))
    def __add__(x,y):
        y=y if isinstance(y,J) else J(y)
        return J(x.a+y.a,x.b+y.b,x.c+y.c)
    __radd__=__add__
    def __neg__(x): return J(-x.a,-x.b,-x.c)
    def __sub__(x,y): return x+(-y if isinstance(y,J) else -cv(y))
    def __rsub__(x,y): return -x+y
    def __mul__(x,y):
        y=y if isinstance(y,J) else J(y)
        return J(x.a*y.a,x.a*y.b+x.b*y.a,x.a*y.c+x.b*y.b+x.c*y.a)
    __rmul__=__mul__
    def __truediv__(x,y):
        y=cv(y)
        return J(x.a/y,x.b/y,x.c/y)
    def log(x):
        v=x.b/x.a
        return J(log(x.a),v,x.c/x.a-v.sq()/2)

def ranges(l,r,den):
    for k in range(l,r):
        yield I(Fraction(k,den),Fraction(k+1,den))

p_approx = isqrt(Q*Q//5)
p0=I(p_approx,p_approx+1,True)
assert 5*p0.a**2 < Q**2 < 5*p0.b**2
b=1-p0
# Instead of repeated interval powers exploit exact monotonicity of p/(1-p)^6.
def field(z): return z/(1-z)**6
lam=I(field(Fraction(p0.a,Q)),field(Fraction(p0.b,Q)))
x0=-log(b)
s=2*b/(p0*(1+p0))-1/x0
a=I('0.18')
u=x0+s/(2*a)

def quotient(z): return 1+(z-x0)*(s-a*(z-x0))
def f(z): return z*quotient(z)
def df(z): return f(J(z,1)).b

def data(p):
    # Use known endpoint monotonicity for the values, with jet derivatives.
    P=J(p,1)
    x=-(1-P).log()
    T=J(log(lam))+(1-P).log()-P.log()
    T.a=log(lam*(1-p)/p)
    return P,x,T

assert lam.gt('15.67367648') and lam.lt('15.67367649')
assert x0.gt('.592') and x0.lt('.593')
assert s.gt('.021') and s.lt('.022')
assert u.gt('.65') and u.lt('.66')
X=log(1+lam)
assert X.gt(1) and X.lt('2.82')
assert (lam/(1+lam)).lt('.941')
assert (1+s.sq()/(4*a)).lt('1.001')
# Both quadratics below are concave; their minima are attained at endpoints.
for end in ('0','2.82'):
    assert quotient(I(end)).gt('.1')
for end in ('0','.11'):
    assert quotient(I(end)).gt('.9')
for end in ('0','1.55'):
    assert df(I(end)).gt(Fraction(1,4))
assert (-log(I('.9'))).lt('.11')
assert log(I(160)).lt(6)
for z in ranges(2750,2820,1000):
    assert f(z).lt(1)

C=I('1.001')
outer=[*ranges(1000,4250,10000),*ranges(4800,9410,10000)]
outer_slack=Q
for p in outer:
    x=-log(1-p)
    T=log(lam*(1-p)/p)
    # On T<0 the interval can include infeasible p. Use square enclosure
    # including all sign possibilities rather than monotonic p^2 T shortcuts.
    delta=f(x)-C*p.sq()*T
    assert delta.gt(0)
    outer_slack=min(outer_slack,delta.a)
gs=[100*Q]*3
for p in ranges(850,960,2000):
    P,x,T=data(p)
    assert x.a.gt(0) and T.a.gt('2.8') and T.a.lt('3.1')
    assert f(x.a).gt('.5')
    assert (f(x.a)-C*p.sq()*I('2.75')).gt(0)
    for m in (4,5,6):
        G=f(x)-m*P*P*f(T/m)
        g2=2*G.c
        assert g2.gt(3)
        gs[m-4]=min(gs[m-4],g2.a)
for m,z in ((4,'.455'),(6,'.44')):
    P,x,T=data(I(z))
    G=f(x)-m*P*P*f(T/m)
    assert G.a.gt(Fraction(1,3000))
    assert G.b.gt('-.01') and G.b.lt('.01')
    assert (G.a-G.b.sq()/6).gt(0)
    print('Taylor witnesses:',m,G.a.a//10**14,G.b.a//10**14,'(scaled by 10^10)')
print('outer boxes:',len(outer),'minimum lower bound * 10^10 floor:',outer_slack//10**14)
print('inner boxes:',110,'per each of degrees 4,5,6; minimum G second-derivative lower bounds * 10^5 floor:',[j//10**19 for j in gs])
