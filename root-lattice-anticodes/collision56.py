"""Ordered-prefix anticode certificates at D=5,6. Standard Python 3.10+."""
from collections import Counter, defaultdict
from functools import lru_cache
from itertools import combinations, product
from math import comb


def optimum(D, m):
    n, r, s = m-1, D//2, (D+1)//2
    return sum(comb(n, i)*comb(r, i)*comb(n-i+s, s)
               for i in range(min(n, r)+1))


def newton(vals):
    ans = []
    while vals:
        ans.append(vals[0])
        vals = [b-a for a, b in zip(vals, vals[1:])]
    return tuple(ans)


def bits(mask):
    while mask:
        bit = mask & -mask
        yield bit.bit_length()-1
        mask -= bit


def peel(D, label, labels, weights, neigh, bound):
    # labels=(norm, mask at left, mask at right). In tiny-rank mode
    # these masks are only needed for detecting the canonical sections.
    groups = defaultdict(int)
    for i, w in enumerate(weights):
        assert w[0] > 0 and len(w) == len(bound)
        groups[w] |= 1 << i

    def mass(mask):
        ans = [0]*len(bound)
        for w, group in groups.items():
            mult = (mask & group).bit_count()
            if mult:
                for j, coeff in enumerate(w):
                    ans[j] += mult*coeff
        return tuple(ans)

    r = D//2
    canonical = {sum(1 << i for i, x in enumerate(labels)
                     if x[0] <= r or (D % 2 and x[0] == r+1 and x[end] & 1))
                 for end in (1, 2)}
    for mask in canonical:
        assert mass(mask) == bound
    alive = (1 << len(labels))-1
    removed, equality = [], set()
    while alive:
        cut = 0
        for i in bits(alive):
            N = neigh[i] & alive
            assert N & (1 << i)
            w = mass(N)
            if all(x <= y for x, y in zip(w, bound)):
                cut |= 1 << i
                if w[0] == bound[0] and all((N & neigh[j]) == N for j in bits(N)):
                    assert N in canonical
                    equality.add(N)
        assert cut, ("stalled", D, label, alive.bit_count())
        removed.append(cut.bit_count())
        alive ^= cut
    assert equality == canonical
    print(D, label, len(labels), removed, len(equality), flush=True)


def discrete(D, m):
    # The prefix and suffix windows may overlap. Enumerate actual sign words.
    W = Counter({(0, 0, 0): 1})
    for word in product((-1, 0, 1), repeat=m):
        p, q = word.count(1), word.count(-1)
        if min(p, q) == 0 or max(p, q) > D:
            continue
        a = sum(1 << j for j in range(D) if word[j] == 1)
        b = sum(1 << j for j in range(D) if word[-1-j] == -1)
        for t in range(max(p, q), D+1):
            W[t, a, b] += comb(t-1, p-1)*comb(t-1, q-1)
    return {x: (w,) for x, w in W.items() if compatible(D, x, x)}


def count(D, m, t, A, C):
    if t == 0:
        return 1
    assert 2*t-A-C <= D
    return sum(comb(D-C, s-A-h)*comb(m-2*D, h)*comb(m-D-A-h, j-C)
               * comb(t-1, s-1)*comb(t-1, j-1)
               for s in range(max(1, A), t+1)
               for j in range(max(1, C), t+1)
               for h in range(min(s-A, m-2*D)+1))


@lru_cache(None)
def score(a, b):
    # Prefix record can increase only at common 1s.
    return max((a & ((1 << i)-1)).bit_count() + (b & ((1 << i)-1)).bit_count() - i
               for i in range((a & b).bit_length()+1))


def compatible(D, x, y):
    t, a, b = x
    u, c, d = y
    return max(score(a, c), score(b, d)) >= t+u-D


def polynomial(D, base):
    @lru_cache(None)
    def W(t, A, C):
        return newton([count(D, m, t, A, C) for m in range(base, base+D+1)])
    ans = {}
    for t in range(D+1):
        masks = [a for a in range(1 << D) if a.bit_count() <= t]
        for a, b in product(masks, repeat=2):
            x = (t, a, b)
            if compatible(D, x, x):
                ans[x] = W(t, a.bit_count(), b.bit_count())
    return ans


def prefix_graph(D, labels):
    # Union of the two one-sided tests, with the second vertex grouped
    # by its norm u and the mask on that side.
    by = [defaultdict(int), defaultdict(int)]
    for i, (u, a, b) in enumerate(labels):
        by[0][u, a] |= 1 << i
        by[1][u, b] |= 1 << i

    @lru_cache(None)
    def side(which, t, a):
        return sum(group for (u, c), group in by[which].items()
                   if score(a, c) >= t+u-D)

    return [side(0, t, a) | side(1, t, b) for t, a, b in labels]


def signatures(D, m, infinite=False):
    W = polynomial(D, m) if infinite else discrete(D, m)
    labels = list(W)
    B = newton([optimum(D, m+i) for i in range(D+1 if infinite else 1)])
    peel(D, str(m)+("+" if infinite else ""), labels, list(W.values()),
         prefix_graph(D, labels), B)


def compositions(m, t):
    if m == 1:
        yield (t,)
    else:
        for v in range(t + 1):
            for tail in compositions(m - 1, t - v):
                yield (v,) + tail


def vectors(D, m):
    yield (0,) * m
    for t in range(1, D+1):
        for p in compositions(m, t):
            free = [i for i, v in enumerate(p) if not v]
            if free:
                for n in compositions(len(free), t):
                    x = list(p)
                    for i, v in zip(free, n):
                        x[i] = -v
                    yield tuple(x)


def moves(x):
    for i, j in combinations(range(len(x)), 2):
        if x[i] < x[j]:
            z = list(x)
            z[i], z[j] = x[j], x[i]
            yield tuple(z)
        if x[i]-x[j] >= 3:
            z = list(x)
            z[i], z[j] = x[j]+1, x[i]-1
            yield tuple(z)
        if abs(x[i]-x[j]) >= 2:
            d = 1 if x[i] < x[j] else -1
            z = list(x)
            z[i] += d
            z[j] -= d
            yield tuple(z)


def cuts(D, x):
    # Bit I belongs to pos[k-1] iff x(I) >= k; similarly neg for -x.
    sums = [0]
    for v in x:
        sums += [s+v for s in sums]
    pos, neg = [0]*D, [0]*D
    for mask, s in enumerate(sums):
        dest = pos if s > 0 else neg
        for j in range(abs(s)):
            dest[j] |= 1 << mask
    return pos, neg


def ok(L, R):
    # Reversed inequalities are already checked by complement cuts.
    return not any(a & b for a, b in zip(L[0], R[1][::-1]))


def tiny(D, m):
    vs = sorted(vectors(D, m), key=lambda x: (sum(v*v for v in x), tuple(-v for v in x)))
    live = {}
    for x in vs:
        children = list(moves(x))
        if any(z not in live for z in children):
            continue
        p, n = cuts(D, x)
        for z in children:
            u, v = live[z]
            for k in range(D):
                p[k] |= u[k]
                n[k] |= v[k]
        if ok((p, n), (p, n)):
            live[x] = (p, n)
    labels = [(sum(max(0, y) for y in x), int(x[0] > 0), int(x[-1] < 0)) for x in live]
    # Index the right-hand cut violations by threshold and coordinate subset.
    by = [[0]*(1 << m) for _ in range(D)]
    for j, (_, neg) in enumerate(live.values()):
        for k, mask in enumerate(neg):
            for I in bits(mask):
                by[k][I] |= 1 << j
    edges = []
    for pos, _ in live.values():
        bad = 0
        for k, mask in enumerate(pos):
            for I in bits(mask):
                bad |= by[D-1-k][I]
        edges.append(((1 << len(live))-1) ^ bad)
    peel(D, m, labels, [(1,)]*len(labels), edges, (optimum(D, m),))


def run(D):
    for m in range(2, D+1):
        tiny(D, m)
    for m in range(D+1, 2*D+1):
        signatures(D, m)
    signatures(D, 2*D+1, True)


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("run without -O")
    for D in (5, 6):
        run(D)
