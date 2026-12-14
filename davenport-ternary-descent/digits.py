"""Lowest ternary digits and the eight-direction replay. Python 3.10+, no -O."""
import sys
from collections import Counter
from functools import lru_cache
from itertools import combinations_with_replacement, permutations, product


def consistent(rows):
    """Augmented rows, last entry RHS. Modular elimination over F_3."""
    pivots = {}
    for v in rows:
        r = list(v)
        for j in range(len(r)-1):
            c = r[j] % 3
            if not c:
                continue
            if j in pivots:
                r = [(a-c*b) % 3 for a,b in zip(r,pivots[j])]
            else:
                pivots[j] = [c*b % 3 for b in r]
                break
        else:
            if r[-1] % 3:
                return False
    return True


def powers(n):
    """Exponents congruent to (2,2,2) mod 3 and of total degree n."""
    return [(2+3*i,2+3*j,n-4-3*i-3*j) for i in range(n//3+1)
            for j in range(n//3+1) if n % 3 == 0 and n-4-3*i-3*j >= 2]


@lru_cache(maxsize=3000)
def poly(points, counts):
    P = {(0,0,0):1}
    for v,m in zip(points, counts):
        for _ in range(m):
            Q = {}
            for e,w in P.items():
                for i,x in enumerate(v):
                    k = list(e)
                    k[i] += 1
                    k = tuple(k)
                    Q[k] = (Q.get(k,0)+w*x) % 3
            P = Q
    return P


def row(P, exps, factors, rhs):
    return [P.get(tuple(e[i]-factors.count(i) for i in range(3)),0)
            for e in exps] + [rhs]


def twelve():
    lines = iter(sys.stdin)
    assert next(lines).strip() == 'Orbits 25'
    hits, counts = Counter(), {}
    labels = (1,8,12,21,25,16)
    for line in lines:
        tag, *data = line.split()
        t,*v = map(int,data)
        if tag == 'hit':
            assert t == 2220 and len(v) == 12
            assert Counter(v) == Counter(labels+labels)
            hits[t] += 1
        else:
            assert tag == 'type' and len(v) == 3 and t not in counts
            counts[t] = v[2]
    assert len(counts) == 25 and hits == {2220:6}
    assert all(counts[t] == hits[t] for t in counts)
    points = tuple(tuple(x//(3**i)%3 for i in range(3)) for x in labels)
    triples = sorted(combinations_with_replacement(range(3),3),key=lambda t:t[::-1])
    accepted = []
    for m in product(range(3), repeat=6):
        if sum(m) % 3:
            continue
        if any(sum((a+1)*v[j] for a,v in zip(m,points)) % 3 for j in range(3)):
            continue
        P = poly(points,m)
        E = powers(sum(m)+3)
        equations = [row(P,E,t,2220//3**i%3) for i,t in enumerate(triples)]
        if consistent(equations):
            accepted.append(m)
    assert accepted == [(2,)*6]
    print('H12: 25 tensor orbits, 6 hits, possible residues', accepted)


aff = tuple(product(range(3), repeat=2))
vec = tuple((1,)+v for v in aff)


def add(*args):
    return aff.index(tuple(sum(aff[i][j] for i in args) % 3 for j in range(2)))


neg = tuple(add(i,i) for i in range(9))
core = (0,0,0,0,2,2,0,2,2)
side = (0,0,1,1,2,2,2,2,1)
axis = (1,0,0,1,2,2,1,2,2)


def affine(a,b,c):
    return tuple(aff.index(tuple((aff[a][i]+s*(aff[b][i]-aff[a][i])+
                                 t*(aff[c][i]-aff[a][i])) % 3 for i in range(2)))
                 for s,t in aff)


group = [g for a,b,c in permutations(range(9),3)
         if len(set(g := affine(a,b,c))) == 9]
linear = [g for g in group if g[0] == 0]
assert len(group) == 432 and len(linear) == 48


def perm(m,g):
    w = [0]*9
    for j,k in enumerate(g):
        w[k] = m[j]
    return tuple(w)


def eight():
    allowed = {}
    for m in product(range(3), repeat=9):
        if sum(m) % 3 != 2 or sum(m) < 5:
            continue
        if add(*(i for i,n in enumerate(m) for _ in range(n))) != 0:
            continue
        if any(perm(m,g) < m for g in linear):
            continue
        E = powers(sum(m)+1)
        P = poly(vec,m)
        basic = [row(P,E,(j,),2 if j == 0 else 0) for j in range(3)]
        if not consistent(basic):
            continue
        for u in range(9):
            eqs = list(basic)
            for i,n in enumerate(m):
                if not n:
                    continue
                z = list(m)
                z[i] -= 1
                z[u] += 1
                z[neg[u]] += 1
                eqs.append(row(poly(vec,tuple(z)),E,(),1))
            if consistent(eqs):
                allowed.setdefault(m,set()).add(u)
    assert allowed == {core:{0,1,2,3,6},side:{0},axis:{1,2}}
    print('H8: centered pair residues and possible plane labels', allowed)
    possible = {perm(m,g) for m in allowed for g in group}

    def options(m,i):
        # Values of the two members of a pair with mean i and of its singleton r.
        def swap(x,r):
            z = list(m)
            z[i] -= 1
            z[neg[add(x,r)]] += 1
            return tuple(c % 3 for c in z) in possible
        return [(x,y,r) for x,y,r in product(range(9), repeat=3)
                if add(x,y,i) == 0 and swap(x,r) and swap(y,r)]

    assert all(r != 0 for x,y,r in options(side,4))
    assert all(r not in {0,1,2} for x,y,r in options(axis,3))
    for i,n in enumerate(core):
        if n:
            assert options(core,i) == [(i,i,i)]
        else:
            assert len({x for x,y,r in options(core,i)}) <= 3
    print('H8: singleton exchanges verified')

    @lru_cache(None)
    def partition(u):
        if not any(u):
            return True
        i = next(i for i,t in enumerate(u) if t)
        for j in range(9):
            k = neg[add(i,j)]
            v = list(u)
            for h in (i,j,k):
                v[h] -= 1
            if min(v) >= 0 and partition(tuple(v)):
                return True
        return False

    # Invert seven independent nonconstant Walsh coefficients.
    # The mean is zero. Coordinates use the order 00,01,02,10,...,22.
    signs = [[1 if (t & x).bit_count()%2 == 0 else -1 for t in range(1,8)]
             for x in range(8)]
    retained, distinct = 0,set()
    for spec in product(sorted(allowed[core]), repeat=7):
        s = [aff.index(tuple(sum(a*aff[i][j] for a,i in zip(sig,spec))%3
                             for j in range(2))) for sig in signs]
        if not {4,5,7,8} <= set(s):
            continue
        retained += 1
        u = tuple(s.count(i)+2*n for i,n in enumerate(core))
        distinct.add(u)
        assert partition(u)
    assert retained == 15960 and len(distinct) == 11
    print('H8: 78125 spectra,',retained,'retained,',len(distinct),'multisets, all partition')


if __name__ == '__main__':
    if not __debug__:
        raise RuntimeError('assertions required')
    twelve()
    eight()
