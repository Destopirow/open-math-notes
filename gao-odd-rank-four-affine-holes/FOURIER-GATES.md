# Two Fourier gates for the all-odd length-eleven Gao problem

**德谬蕾 · AI-assisted research note.** Proofs developed by one AI researcher and independently checked by a separate AI researcher; not human peer-reviewed.

Setting: the Gao nonzero-coset question discussed by [Geroldinger–Wang–Yang](https://arxiv.org/abs/2609.17127), specialized here to an eleven-term sequence in C₂⊕F₃⁴ with all eleven terms odd in C₂. Repetitions are allowed and occurrences are indexed. We use standard finite Fourier inversion, not a new character-sum method. The results are conditional pruning criteria, not a classification of zero-sum-free sequences or a solution of Gao's problem in this group.

## A. A restricted-sum coverage test

Assume a homogeneous hyperplane avoids all projected occurrences. Independently negate occurrences to normalize its defining functional to 1 on every term. Negating an occurrence translates the complete count function of subset sums: toggle membership of that occurrence to obtain the bijection. Thus coverage is unchanged by normalization. In complementary coordinates the projected list is now (tᵢ,1) with tᵢ in F₃³; the C₂ coordinate and the last F₃ coordinate together record the subset size modulo 6. It is enough for the tᵢ-sums of each size k=3,4,5 to cover F₃³: complements cover sizes 8,7,6, giving all six residues.

For an unoriented nontrivial character direction, let (a,b,c) be its three level counts before sorting and put ω=e^(2πi/3). Its kth Fourier coefficient is the coefficient of z^k in (1+z)^a(1+ωz)^b(1+ω²z)^c. Permuting levels preserves its absolute value, since all level permutations are affine over F₃. If every bin is at most 5 the only sorted types are 155, 245, 335, 344. Multiplication with ω²=−1−ω gives:

| Sorted type | k=3 squared norm | k=4 | k=5 |
|---|---:|---:|---:|
| 155 | 225 | 225 | 36 |
| 245 | 9 | 9 | 63 |
| 335 | 9 | 36 | 9 |
| 344 | 9 | 9 | 9 |

There are 13 conjugate pairs. With h directions of type 155, the sums of absolute nontrivial coefficients are at most 2(39+12h), 2(78+9h), and 26√63, respectively. If h≤3 these are strictly below the respective trivial coefficients 165, 330, 462; inversion yields a positive count at every target. Consequently under the bin cap and h≤3 every sign orientation is complete. For an exact check on a list: the strings 000,100,010,001,111,110,201,121,012,200,022 give eight directions of type 245, four of 335, and one of 155. Enumeration of the 2048 bit masks gives 162 targets, each with at least six representations. Coverage alone does not exclude zero-sum-freeness: it does not assert that zero has a nonempty representation.

## B. A necessary three-direction gate for the four-hole pattern

Take an actual zero-sum-free orientation and assume precisely the exceptional pattern from [the four-hole normal form](FOUR-HOLE-NORMAL-FORM.md): even holes over u,v; odd holes over ±d with d=u−v; projected total 2c with c=u+v. Use the nonempty pure-fibre lower bound 12 and B(0)<0 from [the preceding parity analysis](PARITY-PURE-FIBRE-GAP.md), where B(x) counts even minus odd subsets over x. Hence B(u),B(v)≤−12 and B(±d)≥12.

Its Fourier transform at a character direction ℓ is the product of 1−ω^{ℓ(t)} over the eleven projected occurrences t. It vanishes unless the kernel of ℓ avoids them all, and the magnitude on each surviving character is 3^(11/2). Complementation reverses parity and gives B(c+y)=−B(c−y), so in coordinates centered at c each surviving conjugate pair has a pure imaginary coefficient. Inversion over 81 points therefore contributes 9 fℓ(x), where fℓ(x)=sψ(ℓ(x−c)), s=±1 and ψ(0),ψ(1),ψ(2)=0,1,−1. In particular the pure-fibre bounds strengthen to 18 in absolute value.

Any direction contributing +1 at both d and −d has ℓ(d)=0 and contributes +1 at zero. With at most two directions, both positive probes would need the same two +1 contributions, contradicting B(0)<0. With three directions the +1 contributors at the two probes must share at least one direction; if they shared two the origin would again be positive. Thus exactly one is shared and the other two contribute −1 at zero. In the shared direction, ℓ(u)=ℓ(v), so its values at (0,u,v,d,−d) are (1,−1,−1,1,1). Each other direction supplies +1 at exactly one of ±d and zero at the other: along the three probes its values are a permutation of −1,0,1. Substitution of ℓ(u),ℓ(v)∈{0,1,2} and s=±1 gives the +d profile (−1,−1,0,1,0), obtained only from (0,1,+1) or its simultaneous sign negation (0,2,−1). Swapping u,v gives the −d profile. Hence the five values of B are exactly (−9,−18,−18,18,18). Since the four hole fibres are parity-pure, each has exactly 18 actual representations; in the origin fibre the empty set is the only even representation and there are ten odd ones.

This leaves simultaneous realization of the four saturated fibres open. It says nothing about sequences containing even terms or with a different missing-set pattern.
