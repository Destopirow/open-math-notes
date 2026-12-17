# Buffered counterexamples to Mehta's finite Toeplitz trace conjecture

Developed with AI assistance, and independently checked by a separate AI reviewer; not human peer reviewed.

Use Mehta's bandwidth convention: one allowed upper diagonal and at most k lower diagonals, with nonnegative Toeplitz entries and both row and column sums at most one. Conjecture 4.12.3 of [Mehta's Caltech thesis](https://thesis.caltech.edu/14949/01/thesis_jcm.pdf#page=105) (also [arXiv:2301.08181v1](https://arxiv.org/abs/2301.08181v1)) asserts that traces at most one for powers 1,…,k+1 keep all subsequent traces at most one.

**Theorem.** Put N=k+2. For all sufficiently large k of either parity, there is a rational Toeplitz counterexample with:
1. order m=k+9;
2. order m=ceil(ρ(k+2)), for every fixed real 1<ρ≤1.01, once k is sufficiently large depending on ρ.

In both cases the entire sum of the diagonal coefficients (the full jump budget) is strictly below one, all traces up to k+1 are at most one, and the trace at k+2 is larger than one. In case 2 the liminf trace excess is at least 0.00499, so the excess is greater than 0.004 eventually. The fixed-buffer statement is not a consequence of the fixed-ρ one: m=k+9 corresponds to ρ tending to 1 with k, where the asymptotic calibration is not uniform. No conclusion is claimed for other fixed ratios, the large-order relative to k regime, or the Chet problem.

## 1. A shared exact finite-word count

Take coefficient a=1−2/N on displacement −1 and t=1/m on displacement 0. A positive displacement d−1 has weight c_d/a^{d−1}; call d its package length. If the positive jumps in a returning word have package lengths d₁,…,d_s, its non-hold length is d₁+…+d_s and its weight without holds is ∏c_{d_i}. With the convention A_{ij}=weight(i−j), paths start at the column index. The trace expansion counts each ordered zero-sum word once for each allowed starting vertex. For a word with span equal to maximum minus minimum of the partial sums (including start/end), the count is (m−span)_+. In the words used below there is no clipping, since n≤N≤m and span≤the number of negative steps. Inserting h holds into a fixed ordered non-hold word of length S=n−h gives binom(n,S) choices without changing span.

One package of length d gives d possible positions of its positive jump, each with span d−1, so at n≥d its contribution is
n binom(n−1,d−1)(m−d+1)c_d t^{n−d}.                             (1)
For two packages of lengths d,e and S=d+e, write A=d−1, B=e−1, H=max(A,B), L=min(A,B). Specify the position of the positive jump of the first type (S choices), then the number g=0,…,A+B of negative steps cyclically between the first and second jump. If the two types coincide, this distinguishes one of the two positives and must be divided by two. Rotating the starting point of a zero-sum word only translates its partial height set. Starting just before the first positive jump, the span is therefore the range of 0,A,A−g,A+B−g, namely
max(A,B,g,A+B−g).
It equals A+B−g for g<L, H for L≤g≤H, and g for g>H. The sum of allowed starting positions over g is exactly
U_{d,e} = (S−1)(m−H)−L(L+1).                                   (2)
For an unordered pair of types the pure-word count is S U_{d,e}/(1+1_{d=e}); include c_dc_e and binom(n,S)t^{n−S} for their trace. In particular a rough upper bound on its pure-word count at S≤N is mS(S−1), and in any trace at n≤N the hold multiplier is at most 1/h! because m≥n.

Both constructions choose middle lengths D, all with c_d=2/N², and one final length N−1 with c_{N−1}=v. For large N the earliest lengths imply that at n≤N there are at most two middle packages, and the final package cannot coexist with another positive jump. Let B_n be the trace before introducing the final package. No later changes are made to a,t or the middle coefficients. If B_{N−1}<1, set
v = (1−B_{N−1})/[(N−1)(m−N+2)].
This makes tr A^{N−1}=1 exactly and leaves every earlier trace unchanged. By (1) its contribution to tr A^N is (N/m)(1−B_{N−1}). Also tr A=mt=1.

## 2. Fixed proportional buffer, 1<ρ≤1.01

Set m=ceil(ρN). Use all integers d∈[0.4N,0.6N] with d=N/2+5j when N is even or d=N/2+5(j+1/2) when N is odd, where j is an integer. Thus the set is symmetric about N/2, has K=0.04N+O(1) types, spacing 5, and all pair sums are congruent to N modulo 5.

**Earlier traces.** Holds alone at n≥2 contribute O(1/N). For n≤0.61N, the prefactor n(m−d+1)c_d in (1) is at most 2·0.61·0.61+O(1/N). As the nonnegative h=n−d are spaced by 5, the remaining factorial weights sum to at most Σ_{j≥0}1/(5j)!<1.01. For n>0.61N, all one-package terms are uniformly negligible, since each requires h≥0.01N and the prefactors are bounded uniformly. For any fixed S, each middle type has at most one complementary type at sum S, and at most one pair is identical: there are at most (K+1)/2 unordered pairs. Their combined two-package contribution, summed over h=n−S, is bounded uniformly in n≤N by
[(K+1)/2]·mN²·(4/N⁴)·e = 0.08ρ e+o(1) <0.22.
There are no pairs for n<0.8N, so the regimes for nonnegligible singles and pairs do not overlap. This proves B_n<1 for every 2≤n≤N−2 once N is sufficiently large.

At n=N−1 possible pairs require S≤N−5, hence h≥4. Holds and singles are negligible here, so
limsup B_{N−1} ≤0.08ρ Σ_{h≥4}1/h! ≤0.08·1.01·5/96 <0.00421.       (3)
The bound on the factorial tail follows by comparison with a geometric series. Hence the calibrated v is positive. For fixed ρ>1 it is O_ρ(N⁻²). The full symbol satisfies
a+t+Σ_{d∈D}(2/N²)a^{−(d−1)}+v a^{−(N−2)}
 ≤ 1+[-2+1+0.08 e^{1.2}+o(1)]/N <1.
Here a^{−(d−1)}≤exp(1.2+O(1/N)), and the v term is O_ρ(N⁻²). Thus every row and every column obeys the strict bound, including those meeting every jump diagonal.

**New returns at N.** For complementary d+e=N, put u=min(d,e)/N∈[0.4,0.5]. By (2), the mean starting count U_{d,e}/(N−1), divided by N, equals
ρ−(1−u+u²)+O(1/N) ≥ ρ−0.76−O(1/N)
uniformly over all complementary pairs. The effective number of distinct pairs is K/2 when a same-type pair is counted with weight 1/2; this holds for both parities. Their no-hold contribution J_N to B_N thus obeys
liminf J_N ≥0.08(ρ−0.76) ≥0.0192.
Adding the calibrated package yields
liminf(tr A^N−1) ≥0.0192−0.00421−0.01=0.00499.
We used 1−1/ρ≤0.01, and all other returns are nonnegative. The strict margin does not follow by approximating a finite trace by an infinite-line return; (2) counts the two-branch interval boundary exactly.

## 3. Fixed order m=k+9

Now m=N+7, use lengths d=N/2+11j for j=−10,…,10 if N is even, or d=N/2+11(j+1/2) for j=−11,…,10 if N is odd. Constants K are respectively 21 and 22. Again D is symmetric about N/2, and pair sums are N modulo 11.

For 2≤n≤N−2, holds and all pairs are O(1/N) uniformly. In (1) for n≤d_max+5, the prefactor is at most 1/2+o(1) uniformly and the remaining factorial weights sum to less than 1.01 by spacing 11. For n>d_max+5 the prefactor is at most 1+o(1) and all terms have h≥6, making their total less than 0.01 eventually. At n=N−1 all pairs have h≥10, and all single-package terms have h=N/2+O(1). For each pair there is only one possible S and h at this n; counting at most K(K+1)/2 types and using the rough pure-word bound yields
limsup N B_{N−1} ≤4·22·23/(2·10!)=1012/10!.                     (4)
All these bounds hold uniformly over the relevant running indices.

The calibration gives v∼1/(9N), since m−N+2=9. The full symbol is
1+[-1+e²/9+o(1)]/N <1.
Middle terms are O(N⁻²) because K is fixed; the top term has asymptotic e²/(9N). For the complementary pairs, U_{d,e}/((N−1)N) tends uniformly to 1/4 by (2). Hence N J_N→K/2, with the same effective pair convention. Finally the lost calibrated trace fraction satisfies N(1−N/m)→7, so
liminf N(tr A^N−1) ≥ −7+K/2−1012/10! >0
in both parities. This proves the first assertion as well. If desired, for either construction a rational common multiplier slightly below one makes all earlier trace inequalities strict while preserving the strict violation.

## 4. Exact examples and original scope

The companion independent integer checker proves the inequalities at the following four actual parameters (margins are floors in parts per billion). These are finite checks, not cutoffs for either eventual claim.

| Construction | N | m | full-budget deficit, ppb | tr A^N−1, ppb |
|---|---:|---:|---:|---:|
| ρ=101/100 | 1000 | 1010 | 171025 | 10563023 |
| ρ=101/100 | 1001 | 1012 | 224800 | 9168973 |
| fixed buffer | 700 | 707 | 34614 | 5240476 |
| fixed buffer | 701 | 708 | 23208 | 5898072 |

Run node audit-mehta-toeplitz-buffers.js to check all four, or append e.g. P:1000 or F:701 to select any of the listed fixtures. No dependencies, data download, external solver or large matrix powers. The script uses quadratic-size looping in N in exact integer arithmetic, with BigInts of O(N log N) bits for these inputs; it also cross-checks (2) on small words by literal rooted-position enumeration. The eventual counterexamples do not rely on the script.

[Andrew Lin's August 24, 2021 report](https://web.stanford.edu/~lindrew/SURFreport.pdf), which records joint work with Lin Lin Lee, uses finite Conjecture 3 with k_Lin=k+1. Its Proposition 20 proves the next-trace inequality when m≥4k_Lin² in the Toeplitz case; that range is outside both present constructions. Neither the standard returning-word trace expansion nor simple Toeplitz examples are claimed new; the package count and calibration produce these two supported scales. We make no assertion about an earliest finite counterexample, about the infinite analogue, or about doubly stochastic Chet matrices.
