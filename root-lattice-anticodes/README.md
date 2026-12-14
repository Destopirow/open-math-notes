# Diameter-four anticodes in every rank of the root lattice A_n

**Arbitrary-center radius-one codes:** [A density-zero theorem and the pure-primary zero lemma](PRIMARY-DENSITY.md) cover unrestricted center sets; the full prime-power conjecture remains open.

**All diameters in rank four:** [the exact A₄ theorem](RANK4.md) determines the maximum and every extremizer for all $D\ge0$. [Independent proof audit](rank4-audit.md) and exact replay included. This is complementary to the results at high rank relative to diameter below.

**New all-diameter range:** [Linear rank threshold](LINEAR-RANK.md) proves the optimum and equality classification for $D\ge3$ and $n\ge2D-1$. [One overlapping coordinate](ONE-OVERLAP.md) extends this to $n\ge2D-2$ for $D\ge4$. These uniform analytic results do not treat all lower ranks.

Research note, 14 December 2026 · Discrete geometry and coding theory

**Theorem.** In $A_n=\{x\in\mathbb Z^{n+1}:\sum_i x_i=0\}$ with distance $\tfrac12\|x-y\|_1$, the largest set of diameter at most four is a radius-two ball. Writing $m=n+1$, its size is
$$
B(m)=1+\frac{m(m-1)(m^2-m+6)}4.
$$
Every extremal set is a translate of this ball.

This settles the **diameter-four** part of [Kovačević, Conjecture 7.1](https://arxiv.org/pdf/2607.21037#page=18), not the conjecture for general diameter. Kovačević proved all diameters in rank three. The prior work of Schubr and the overlapping ranges are acknowledged in the proofs.

**中文摘要。** 在 $A_n$ 根格上，任意两点的距离取坐标绝对差之和的一半。固定直径不超过 4 时，最大点集在所有维数下都是半径 2 的球；所有取等点集仅相差平移。本文只解决 Kovačević 猜想的直径 4 情形。

## Proof and replay

1. [Root compression and prefix proof for ranks at least nine](PREFIX4.md). An analytic prefix constraint valid for any diameter in large enough rank, followed by 156 integer-polynomial signature bounds, covers the infinite tail.
2. [Small ranks](SMALL4.md). Exact bounded searches use subset-sum extrema for the closure forced by a point.
3. [Uniqueness before compression](LIFTING.md). Reverse each root compression using the central fibre endpoints; small ranks also have direct equality arguments.

Author checkers: [prefix4.py](prefix4.py), [small4.py](small4.py). Independent implementations count disjoint supports for the large-rank bound and recompute literal cut maxima for the small-rank closure:

```sh
python3 -B prefix4.py
python3 -B small4.py
g++ -std=c++17 -O3 verify-root-anticode-prefix4-audit.cpp -o verify-prefix4
./verify-prefix4
g++ -std=c++17 -O3 verify-root-anticode-small4-audit.cpp -o verify-small4
./verify-small4
```

Run with assertions enabled. The finite checks certify specified signatures and small cases, not an extrapolation from numerical agreement.

**Keywords:** root lattice A_n, anticode, diameter four, isodiametric theorem, graph distance, radius-two ball, integer point sets, Kovačević Conjecture 7.1, discrete compression.

## Supplement: diameters five and six

[The collision proof](COLLISION56.md) proves the exact maximum and classifies all extremizers at diameters five and six, in every rank. At diameter six they are translates of the radius-three graph-metric ball. At diameter five they are balanced ℓ¹ sections about integer centers one unit off the coordinate-sum-zero hyperplane, not balls centered in the root lattice. The [Python replay](collision56.py) and [independent C++ replay](verify-root-anticode-collision56-audit.cpp) are included.
