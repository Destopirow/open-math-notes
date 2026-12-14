"""Exact replay of all 156 diameter-four signature bounds. Python 3.10+."""
from functools import lru_cache
from itertools import product
from math import comb


def masks(t):
    return [p for p in range(16) if p.bit_count() <= t]


def score(a, b):
    # Maximum joint surplus on the same end, including the empty prefix.
    return max((a & ((1 << i) - 1)).bit_count() +
               (b & ((1 << i) - 1)).bit_count() - i for i in range(5))


def ok(x, y):
    t, a, b = x
    u, c, d = y
    return max(score(a, c), score(b, d)) >= t + u - 4


def order(x):
    t, a, b = x
    return (-t, a.bit_count() + b.bit_count(), a, b)


@lru_cache(None)
def weight(m, t, A, C):
    if not t:
        return 1
    assert 2*t - A - C <= 4
    return sum(comb(4-C, s-A-h) * comb(m-8, h) *
               comb(m-4-A-h, j-C) * comb(t-1, s-1) * comb(t-1, j-1)
               for s in range(max(1, A), t+1)
               for j in range(max(1, C), t+1)
               for h in range(min(s-A, m-8)+1))


def total(m, subset):
    return sum(weight(m, t, a.bit_count(), b.bit_count()) for t, a, b in subset)


def ball(m):
    return 1 + m*(m-1)*(m*m-m+6)//4


def differences(values):
    ans = []
    while values:
        ans.append(values[0])
        values = [b-a for a, b in zip(values, values[1:])]
    return ans


def main():
    if not __debug__:
        raise RuntimeError("run without -O")
    layers = [[x for x in product([t], masks(t), masks(t)) if ok(x, x)]
              for t in range(5)]
    assert list(map(len, layers)) == [1, 25, 121, 125, 31]
    inner = layers[0] + layers[1] + layers[2]
    outer = sorted(layers[3] + layers[4], key=order)
    for m in range(10, 15):
        assert total(m, inner) == ball(m)
    groups = {3: [], 4: []}
    for i, x in enumerate(outer):
        allowed = [y for y in inner + outer[i:] if ok(x, y)]
        coeffs = differences([ball(m)-total(m, allowed) for m in range(10, 15)])
        assert min(coeffs) > 0, (x, coeffs)
        groups[x[0]].append(coeffs)
    for t, ref in ((3, [23, 157, 91, 20, 2]), (4, [1051, 626, 250, 53, 5])):
        minima = list(map(min, zip(*groups[t])))
        assert minima == ref
        print("norm", t, "rows", len(groups[t]), "minima", minima)


if __name__ == "__main__":
    main()
