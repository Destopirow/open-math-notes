"""Exact replay of the two eliminations in THREE.md; Python 3 + SymPy.
No floating point, root finder, polynomial factorization or optimizer.
"""
from fractions import Fraction as F
from math import comb
import sympy as sp


def check(b):
    if not b:
        raise ArithmeticError("certificate failed")


def runs(xs):
    out = []
    for i, a in enumerate(xs):
        s = int(sp.sign(a))
        if not out or out[-1][1] != s:
            out.append((i, s))
    return out


def bracket(s):
    d = len(s.split('.')[1])
    x = F(s)
    r = F(1, 10**d)
    return x-r, x+r


def point(x):
    return x, x


def bounds(poly, *box):
    # Every interval in use is positive, so monomials are coordinatewise increasing.
    lo = hi = F(0)
    for powers, coefficient in poly.terms():
        a = b = int(coefficient)
        for k, (l, h) in zip(powers, box, strict=True):
            check(0 < l <= h)
            a *= l**k
            b *= h**k
        lo += min(a, b)
        hi += max(a, b)
    return lo, hi


def sign(domain):
    lo, hi = domain
    return -1 if hi < 0 else 1 if lo > 0 else 0


def root(poly, box):
    l, h = box
    check(poly.eval(sp.Rational(l))*poly.eval(sp.Rational(h)) < 0)


def first():
    t, w = sp.symbols("t w")
    D = 1 + t**2 + t**3
    P = (1+w)**3*t*D - w*(1+t+t**2)**3
    Q = D**3*w*(w-1)-t*(1+t**3)*(D-t)
    G = sp.Poly(sp.resultant(P, Q, w), t)
    check(G.degree() == 37)
    co = G.all_coeffs()[::-1]
    trans = [sum(co[i]*2**i*3**(37-i)*comb(37-i, j-i) for i in range(j+1))
             for j in range(38)]
    check(runs(trans) == [(0, 0), (1, -1), (15, 1)])
    tbox = bracket("0.23125896846062756306")
    root(G, tbox)
    l, h = tbox
    check(F("1.01833420141557")**4 < (1+l+l*l)**3/(8*h*(1+h*h+h**3)))
    check(F("1.01833420141558")**4 > (1+h+h*h)**3/(8*l*(1+l*l+l**3)))
    print("p=4/3: degree 37, unique admissible t, fourth-power bounds PASS")


def second():
    v, z, w = sp.symbols("v z w")
    L = v*v + v + 1
    T = z*L + 1
    P = L**2*z**3 + (1-v-v**3)*z**2 + (1-2*v)*z + 1
    Q = w*(w-1)**2*T - (1-z)**2*(1+z)*v**2*z**2
    R = (1+w)**4*z**2*(v+1)**4 - w*(1+z)**3*(v+2)**2*T
    G = sp.Poly(sp.resultant(P, sp.resultant(Q, R, w), z), v)
    check(G.degree() == 123)
    check(runs(G.shift(2).all_coeffs()[::-1]) == [(0, 1), (41, -1), (52, 1), (99, -1)])
    P = sp.Poly(P, v, z)
    Q = sp.Poly(Q, v, z, w)
    R = sp.Poly(R, v, z, w)
    B2 = sp.Poly(v*(1+z)*(v+1)*(1-z) - (1+z)**2 - (v+1)**2*(1-z)**2, v, z)
    rows = [
        ("3.67857351042832226510370512",
         [("0.13571905717959064377", "1.2231569623826523"),
          ("0.16071324478583886744", "1.2420588410078727")]),
        ("3.80396720881809413133710962",
         [("0.12385408833685708008", "1.2156525634906391"),
          ("0.16421489693908558729", "1.2471644195026438")]),
        ("12.71977263801943937954894350",
         [("0.01899686015687453725", "1.1091369278898606"),
          ("0.07194332722285244087", "1.2160047892410873")]),
    ]
    surviving = []
    vprev = F(2)
    table = []
    for i, (vstring, candidates) in enumerate(rows):
        vbox = bracket(vstring)
        check(vbox[0] > vprev)
        vprev = vbox[1]
        root(G, vbox)
        zprev = F(0)
        for j, (zstring, wstring) in enumerate(candidates):
            zbox, wbox = bracket(zstring), bracket(wstring)
            check(zprev < zbox[0] < zbox[1] < 1 and wbox[0] > 1)
            zprev = zbox[1]
            check(sign(bounds(P, vbox, point(zbox[0]))) *
                  sign(bounds(P, vbox, point(zbox[1]))) == -1)
            check(sign(bounds(Q, vbox, zbox, point(wbox[0]))) == -1)
            check(sign(bounds(Q, vbox, zbox, point(wbox[1]))) == 1)
            sR = sign(bounds(R, vbox, zbox, wbox))
            sB = sign(bounds(B2, vbox, zbox))
            table.append((sR, sB))
            if sR == 0 and sB != -1:
                surviving.append((i, j))
                l, h = wbox
                check(F("1.03642509117440")**6 < (1+l)**4/(16*h))
                check(F("1.03642509117441")**6 > (1+h)**4/(16*l))
    check(surviving == [(2, 1)])
    print("p=3/2: degree 123, three v, six (v,z,w), signs of (R,b^2):", table)
    print("p=3/2: unique surviving box and sixth-power bounds PASS")


if __name__ == "__main__":
    first()
    second()

