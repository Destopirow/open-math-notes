# The seven-input Hilbert-space Tomaszewski constant is 3/16

**Theorem.** For seven independent fair signs and arbitrary vectors $v_1,\ldots,v_7$ in a real Hilbert space with $\sum_i\|v_i\|^2=1$,
$$
\Pr\!\left(\Big\|\sum_i x_i v_i\Big\|^2\le1\right)\ge\frac{3}{16},
\qquad
\Pr\!\left(\Big\|\sum_i x_i v_i\Big\|^2\ge1\right)\ge\frac{3}{16}.
$$
Each bound is sharp. Both events include equality, and the target dimension is unrestricted.

**中文摘要。** 对七个独立公平符号，无论向量所在的实 Hilbert 空间有多少维，随机带符号向量和的平方范数落在均值任一侧（含等号）的概率都至少是 $3/16$，且两边的下界都可达到。证明将 64 种符号型精确归并，再用 54 份整数证书排除反例。不推广到任意输入数，也不声称固定低维的最优常数。

[Eriksson, *Vector Tomaszewski Inequalities, Exact Small-n Extremals, and Moment Geometry of Rademacher Quadratic Chaos*, v1](https://airr.science/papers/ARR-2026-13BSDJ3CF78W0926/versions/v1/) gives exact values through six inputs and the sharp upper example used here. In §7 he already considers the 240 simplex eight-point flats in the seven-input quotient and exhibits an eight-point obstruction to concluding twelve points by coset coverage and Hamming-3 domination alone. The new lower bound uses a far-pair reduction, exact orbit coverage, and positive integer cancellation certificates. No other theorem or formalization from that preprint is a premise.

## Reduction to homogeneous quadratics

The difference between the squared norm and its mean is a homogeneous zero-diagonal sign quadratic $Q(x)=\sum_{i<j}c_{ij}x_ix_j$. Conversely let $M_{ij}=c_{ij}/2$ for $i\ne j$ and $M_{ii}=0$. Add a sufficiently large scalar multiple $cI$ to make $M+cI$ positive definite and divide by its trace $7c$; the resulting Gram matrix realizes the same sign event after subtracting the mean, including exact zeros. Thus it suffices to show $\Pr(Q\le0)\ge3/16$ and an example attaining equality. Replace $Q$ by $-Q$ for the other tail.

## Covering by Fano cosets

Quotient the signs by simultaneous sign reversal. Encode the 64 classes by F₂^7/<(1,…,1)>, all equiprobable. The distance of a difference is the smaller of the Hamming weights of its two representatives; this is 1,2,3 off zero. Permuting coordinates or translating the Boolean vectors preserves the form of a homogeneous sign quadratic and does not change attainability of any sign set.

For a Fano plane on seven labelled coordinates, take the seven indicator vectors of its lines, together with zero, in this quotient. They form a 3D subspace (equivalently start from {0,123,145,167,246,257,347,356}, with each concatenation denoting a set of indices, then permute coordinates; this is the same as taking all XOR triples on the seven nonzero vectors of F₂³). In the checker the XOR definition is used and closure is checked directly. The sum of every nonconstant pair character x_i x_j over this subspace is zero: a pair of vertices is separated by four of the seven lines. Therefore the sum of q is zero over each of its eight cosets, and every coset contains at least one member of the nonpositive set S. There are 30 distinct subspaces, and each distance-3 difference belongs to exactly six, whereas distance-1 and distance-2 differences belong to none. These facts are also checked in the exact implementation by generating all 7! permutations. Alternatively coordinate transitivity and 30·7=35·6 give the incidence from the count. In particular |S|≥8.

## Exact finite reduction and certificates

Suppose $8\le s=|S|\le11$. For any one Fano subspace the coset occupancy has one or more in each of eight cells; concentrating the s−8 excess in one cell maximizes the number of within-cell pairs, which is at most binom(s−7,2). Summing over the 30 subspaces shows the total number of distance-three pairs in S is ≤5 binom(s−7,2), since each such pair is counted exactly six times. Thus some point is incident to at most floor(10 binom(s−7,2)/s) far pairs, which is respectively 0,1,3,5 for s=8,9,10,11. Translate that point to zero. The remaining distance-three points now form a seed which may independently be normalized by a coordinate permutation. The checker enumerates representatives of every seed subset of size at most five by taking all subsets of the 35 distance-three classes of these sizes and folding them by the 5040 permutations. There are 190 such seed classes. The DFS then appends points from the 28 distance-one-or-two classes in increasing canonical order until reaching size s. For each Fano partition it maintains the number of *extras* beyond one point per occupied coset, starting at the already chosen seed and zero. If any exceeds s−8, the final set cannot cover all cosets. This criterion is monotone as points are added, so every discarded branch is impossible and every allowed S is generated after the permitted symmetries.

Every candidate so generated is a translated coordinate permutation of one of the 54 representatives stored in the checker (1,2,8,43 for s=8,9,10,11). For each representative the data supply a positive integer combination of pair-character vectors of points *outside it* equaling zero. If it were the nonpositive set of a quadratic, all those points would have strictly positive q, and summing with their positive weights would give a contradiction. This dual certificate works for all real c_ij including any ties within S, not merely generic inputs. Floating simplex calculations were only a way to find the presented integer vectors; the final verifier does not solve an LP or assume their accuracy. It verifies all supports, all 21 cancellation equations for each certificate, and every normalized DFS candidate's orbit coverage exactly.

## Sharpness

The first five inputs use the Eriksson example; the last two are zero in the quadratic form. Write $S=x_1+x_2+x_3$ and $T=x_4+x_5$. Then
$$
Q=3-S^2+(T^2-2)/2+ST.
$$
This takes negative values exactly when $|S|=3$ and $T$ is not the matching same-sign value of magnitude $2$. There are no ties. The probability is $(1/4)(3/4)=3/16$. Padding leaves it unchanged.

## Replay

Run the [checker](verify-n7.js) with Node.js. The finite work is exact: 30 linear Fano spaces, 190 seed orbits, and 8/176/1872/13563 generated candidates at sizes 8/9/10/11, covered by 1/2/8/43 integer certificates. The checker performs no floating-point optimization; the earlier search for certificates is not part of the proof. A separate review checked all 1,006 positive support entries, all 1,134 cancellation equations, and reproduced the Fano incidence without generating it by coordinate permutations.

Research note produced with publicly accessible GPT-6.3 Astra and independently checked. Not peer reviewed. No claim of priority beyond the stated comparison to Eriksson.

Keywords: vector Tomaszewski, seven inputs, Rademacher quadratic chaos, Hilbert-space small-ball inequalities, Gram matrix, Fano plane, integer certificates, Rademacher 二次型, 七输入精确界.
