"""Optional finite sanity checks for LINEAR-RANK.md, not a proof of the theorem.
No external packages or other scripts needed. Python 3.10+.
"""
from collections import Counter
from itertools import combinations, product
from math import comb


def paths(n, k):
    for S in combinations(range(n), k):
        yield tuple(int(i in S) for i in range(n))


def heights(A):
    ans = [0]
    for bit in A:
        ans.append(ans[-1]+2*bit-1)
    return ans


def bridge(a, b):
    return tuple(1-v for v in reversed(a)) + b


def encode(side, t, L):
    # Read the actual sign positions and fill up to t from the right.
    a = list(side[:L-1]) + [0]
    for j in range(L-1, -1, -1):
        if sum(a) == t:
            break
        a[j] = 1
    assert sum(a) == t
    return tuple(a)


def ends(A):
    return A.index(1), A[::-1].index(0)


def direct_classes(m, D):
    L = D+1
    C = Counter({(1,)*L + (0,)*L: 1})
    for signs in product((-1, 0, 1), repeat=m):
        p, q = signs.count(1), signs.count(-1)
        if not p or not q or max(p, q)>D:
            continue
        pos = tuple(int(v>0) for v in signs)
        neg = tuple(int(v<0) for v in reversed(signs))
        for t in range(max(p, q), D+1):
            a, b = encode(pos, t, L), encode(neg, t, L)
            C[bridge(a,b)] += comb(t-1,p-1)*comb(t-1,q-1)
    return C


def weight(m, D, e, f):
    h = m-D-2
    return sum(comb(m+j-2,j)*comb(h+e,e-j)*comb(h+f,f-j)
               for j in range(min(e,f)+1))


def all_lifts(A, h, j):
    e, f = ends(A)
    if min(e,f)<j:
        return
    for left in paths(h+e,h+j):
        for right in paths(h+f,f-j):
            yield left + A[e:len(A)-f] + right


def check(m, D):
    K, L, h = m-1, D+1, m-D-2
    C = direct_classes(m,D)
    H = {A: heights(A) for A in paths(2*L,L) if max(heights(A))>0}
    for A in H:
        e, f = ends(A)
        assert C[A] == weight(m,D,e,f)
    allK = {Z: heights(Z) for Z in paths(2*K,K)}
    totals = []
    for j in range(D//2+1):
        T = K-D+2*j
        parent = {}
        for A in H:
            e,f = ends(A)
            for Z in all_lifts(A,h,j):
                assert Z not in parent
                parent[Z] = A
                for k in range(e,2*L-f+1):
                    assert allK[Z][k+h] == H[A][k]+T-1
        for offset in {-(D%2),D%2}:
            G = {Z for Z,A in parent.items() if H[A][L+offset]>0}
            F = {Z for Z,v in allK.items() if v[K+offset]>=T}
            assert F == G
        totals.append(len(parent))
    print("D m signatures lifts", D,m,len(H),totals)


def coefficients():
    tested = 0
    for D in range(3, 23):
        for m in (2*D, 2*D+1, 3*D, 7*D+4):
            for e in range(D+1):
                for f in range(D-e+1):
                    middle = max(0,m-2*D-2+e+f)
                    N = m-D-2+e+f
                    direct = sum((-1)**i * comb(middle,i) * comb(N-i,e-i) * comb(N-i,f-i)
                                 for i in range(min(e,f,middle)+1))
                    assert direct == weight(m,D,e,f)
                    tested += 1
    print("coefficient identities", tested)


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("run without -O")
    coefficients()
    for D,m in ((3,6),(3,7),(4,8),(4,9),(5,10)):
        check(m,D)
