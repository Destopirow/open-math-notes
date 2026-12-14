"""Small-rank replay for diameter four; Python 3.10+, no dependencies."""
from itertools import combinations


def compositions(m, t):
    if m == 1:
        yield (t,)
    else:
        for v in range(t + 1):
            for tail in compositions(m - 1, t - v):
                yield (v,) + tail


def vectors(m):
    yield (0,) * m
    for t in range(1, 5):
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
        if abs(x[i]-x[j]) >= 2:
            d = 1 if x[i] < x[j] else -1
            z = list(x)
            z[i] += d
            z[j] -= d
            yield tuple(z)


def cuts(x):
    # Bit I belongs to pos[k-1] iff x(I) >= k; similarly neg for -x.
    sums = [0]
    for v in x:
        sums += [s+v for s in sums]
    pos, neg = [0]*4, [0]*4
    for mask, s in enumerate(sums):
        dest = pos if s > 0 else neg
        for j in range(abs(s)):
            dest[j] |= 1 << mask
    return pos, neg


def ok(L, R):
    # Reversed inequalities are already checked by complement cuts.
    a, b, c, d = L[0]
    h, i, j, k = R[1]
    return not (a & k or b & j or c & i or d & h)


def test(m):
    vs = sorted(vectors(m), key=lambda x: (sum(v*v for v in x), tuple(-v for v in x)))
    live = {}
    for x in vs:
        children = list(moves(x))
        if any(z not in live for z in children):
            continue
        p, n = cuts(x)
        for z in children:
            u, v = live[z]
            for k in range(4):
                p[k] |= u[k]
                n[k] |= v[k]
        if ok((p, n), (p, n)):
            live[x] = (p, n)
    labels = list(live)
    radius = [sum(max(a, 0) for a in x) for x in labels]
    inner = {i for i, r in enumerate(radius) if r <= 2}
    outer = [i for i, r in enumerate(radius) if r > 2]
    ball = 1 + m*(m-1)*(m*m-m+6)//4
    assert len(inner) == ball
    # Each adjacency integer includes the vertex itself.
    edges = {}
    for i in outer:
        H = live[labels[i]]
        edges[i] = sum(1 << j for j, J in enumerate(live.values()) if ok(H, J))
    outer.sort(key=lambda i: (edges[i].bit_count(), i))
    order = {i: k for k, i in enumerate(outer)}
    first = 0
    nodes = 0
    target = ball if m <= 3 else ball-1

    def branch(taken, possible, k):
        nonlocal nodes
        nodes += 1
        if taken + possible.bit_count() <= target:
            return
        assert m < 5     # the single-outer bound already suffices for m >= 5
        assert taken + (possible & inner_mask).bit_count() <= target
        for j in outer[k+1:]:
            if possible & (1 << j):
                possible ^= 1 << j
                branch(taken+1, possible & edges[j], order[j])

    inner_mask = sum(1 << i for i in inner)
    left = (1 << len(live)) - 1
    for k, i in enumerate(outer):
        left ^= 1 << i
        possible = left & edges[i]
        first = max(first, 1 + possible.bit_count())
        branch(1, possible, k)
    stats = (len(vs), radius.count(3), radius.count(4), first, nodes, ball)
    print(m, *stats, flush=True)
    return stats


if __name__ == "__main__":
    if not __debug__:
        raise RuntimeError("run without -O")
    print("m total retained3 retained4 first_bound nodes ball")
    records = [(9,1,1,5,2,5), (61,9,6,21,22,19), (309,36,6,56,105,55),
               (1251,80,2,123,82,131), (4251,174,10,236,184,271),
               (12559,382,30,422,412,505), (33111,728,69,708,797,869),
               (79459,1272,139,1125,1411,1405)]
    for m, expected in enumerate(records, 2):
        assert test(m) == expected
