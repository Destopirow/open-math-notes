#!/usr/bin/env python3
"""Exact rational enclosures for the cubic contraction on forests.
Python 3 standard library, no external arithmetic libraries. Do not use -O.
"""
from fractions import Fraction as F
from functools import lru_cache

def rat(a):
    if isinstance(a,Box):
        return a
    assert isinstance(a,(int,F))
    return Box(a,a)

class Box:
    def __init__(self,a,b):
        self.lo=F(a)
        self.hi=F(b)
        assert self.lo<=self.hi
    def __neg__(x):
        return Box(-x.hi,-x.lo)
    def __add__(x,y):
        y=rat(y)
        return Box(x.lo+y.lo,x.hi+y.hi)
    __radd__=__add__
    def __sub__(x,y):
        return x+-y
    def __rsub__(x,y):
        return -x+y
    def __mul__(x,y):
        y=rat(y)
        pp=x.lo*y.lo,x.lo*y.hi,x.hi*y.lo,x.hi*y.hi
        return Box(min(pp),max(pp))
    __rmul__=__mul__
    def inv(x):
        assert x.lo>0
        return Box(1/x.hi,1/x.lo)
    def __truediv__(x,y):
        return x*rat(y).inv()
    def __rtruediv__(x,y):
        return x.inv()*y
    def __pow__(x,n):
        assert type(n) is int and n>=0
        y=rat(1)
        for _ in range(n):
            y=y*x
        return y
    def inside(x,a,b):
        assert a<x.lo and x.hi<b

def small_log(z):
    assert 1<=z<=2
    u=(z-1)/(z+1)
    s=F(0)
    p=u
    for k in range(16):
        s+=2*p/(2*k+1)
        p*=u*u
    return s

@lru_cache(None)
def point_log(z):
    if z<1:
        return -point_log(1/z)
    k=0
    while z>2:
        z/=2
        k+=1
    assert k<16
    # ln z from 16 terms plus a geometric tail below 10^-16 per call.
    # Enclose accumulated error and grid rounding together.
    N=10**14
    m=(N*(k*small_log(F(2))+small_log(z)))//1
    return Box(F(m,N),F(m+2,N))

def log(x):
    x=rat(x)
    assert x.lo>0
    return Box(point_log(x.lo).lo,point_log(x.hi).hi)

p0=Box(F(447213595499957,10**15),F(447213595499958,10**15))
assert 5*p0.lo**2<1<5*p0.hi**2
lam=p0/(1-p0)**6
x0=-log(1-p0)
s=2*(1-p0)/(p0*(1+p0))-1/x0
a=F(9,50)
u=x0+s/(2*a)
c=F(1001,1000)
def f(z):
    return z*(1+s*(z-x0)-a*(z-x0)**2)
def df(z):
    return 1+s*(2*z-x0)-a*(z-x0)*(3*z-x0)
def ddf(z):
    return 2*s-a*(6*z-4*x0)

def basic():
    lam.inside(F(1567367648,10**8),F(1567367649,10**8))
    x0.inside(F(592,1000),F(593,1000))
    s.inside(F(21,1000),F(22,1000))
    u.inside(F(65,100),F(66,100))
    assert (lam/(1+lam)).hi<F(941,1000)
    assert log(1+lam).hi<F(282,100)
    assert (1+s*s/(4*a)).hi<c
    for z in (rat(0),rat(F(282,100))):
        assert (1+s*(z-x0)-a*(z-x0)**2).lo>F(1,10)
    for z in (rat(0),rat(F(11,100))):
        assert (1+s*(z-x0)-a*(z-x0)**2).lo>F(9,10)
    assert (-log(F(9,10))).hi<F(11,100)
    assert log(160).hi<6 and log(160).lo>1
    assert df(Box(0,F(155,100))).lo>F(1,4)
    assert f(Box(F(275,100),F(282,100))).hi<1

def outer(l,r,depth=0):
    assert depth<24
    p=Box(l,r)
    x=-log(1-p)
    T=log(lam*(1-p)/p)
    if (f(x)-c*p*p*T).lo>0:
        return 1
    mid=(l+r)/2
    return outer(l,mid,depth+1)+outer(mid,r,depth+1)

def inner():
    for i in range(425,480):
        p=Box(F(i,1000),F(i+1,1000))
        x=-log(1-p)
        T=log(lam*(1-p)/p)
        T.inside(F(28,10),F(31,10))
        assert f(x).lo>F(1,2)
        assert (f(x)-c*p*p*F(275,100)).lo>0
        for m in (4,5,6):
            y=T/m
            g2=((ddf(x)+df(x)-ddf(y)/m-df(y)*(1-2*p))/(1-p)**2
                -2*m*f(y)+4*df(y)/(1-p))
            assert g2.lo>3
    for m,z in ((4,F(455,1000)),(6,F(44,100))):
        p=rat(z)
        x=-log(1-p)
        y=log(lam*(1-p)/p)/m
        g=f(x)-p*p*m*f(y)
        gp=(df(x)+p*df(y))/(1-p)-2*p*m*f(y)
        assert g.lo>F(1,3000)
        gp.inside(-F(1,100),F(1,100))
        # Strong convexity throughout the inner interval.
        assert (g-gp*gp/6).lo>0

if __name__=="__main__":
    if not __debug__:
        raise SystemExit("Run without -O.")
    basic()
    out=outer(F(1,10),F(425,1000))+outer(F(48,100),F(941,1000))
    inner()
    print("Cubic verified:",out,"outer intervals; 55 inner intervals x 3 degrees")
