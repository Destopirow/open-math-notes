# Arbitrarily strong perfect hedging with a rank-two winning qutrit test
Principal application of the [weighted tensor Gram tool](WEIGHTED-TENSOR-GRAM-LIFT.md), with an [independent audit](AUDIT-QUANTUM-HEDGING-TOOL.md).

## Statements
In the ordinary finite-dimensional one-prover, two-message interactive measurement, for every integer n≥2 there is a binary projective qutrit test with winning projector rank two, one-shot optimum exactly 1−1/(8n−1)^2, and a joint trace-preserving quantum channel that guarantees at least n−1 wins among n independent copies. All n cannot be guaranteed: the exact all-win optimum is the known product of the one-shot optima (see Molina, Theorem 1). The test may depend on n; by repeating fixed blocks of length n it gives a fixed nontrivial test and arbitrarily many repetitions with certain fraction 1−1/n. Thus there is no rank-independent ceiling below one on the guaranteed fraction. This does not claim that a single fixed nontrivial test guarantees n−1 for unbounded n, nor refute any threshold concentration bound above the one-shot optimum.

A separate small witness: one fixed rank-two qutrit test with one-shot optimum 24/25 and a diagonal **unitary** on three prover qutrits guarantees two wins. The full n−1 family below uses a diagonal isometry/Schur channel and may discard a finite environment (no postselection).

## The test and exactly optimal one-shot probability
Let X=Y=C^3, D=span{|00>,|11>,|22>}⊂Y⊗X, choose a>b>0 with a+b=1, and set r_0=a, r_1=r_2=b/2. The verifier prepares w=sum_i sqrt(r_i)|ii>, sends Y to the prover and keeps X. On return the verifier measures (P,I−P) with P=Proj_D−|w><w|. Its rank is two. A one-shot output state rho has retained marginal diag(r_i). Its D compression is a PSD 3×3 matrix B with B_ii≤r_i. Add the nonnegative diagonal deficits to B to get B' with diag exactly r_i. The resulting operator on D is itself a state with the correct retained marginal, and the addition cannot decrease the positive objective Tr(P rho). A state with full diagonal on D is physically obtainable by the Schur-isometry construction below; for the upper bound we only need feasibility as a state. Express B' as Gram(sqrt(r_i) u_i) with unit vectors u_i. Its loss is ||sum_i r_i u_i||², at least (a−b)^2 by the reverse triangle inequality. Taking u_0=1 and u_1=u_2=−1 (the diagonal unitary diag(1,−1,−1)) attains equality. Thus p_*=1−(a−b)^2 under arbitrary channels, not only diagonal ones.

## Tensor marginal reduction and why it gives probability exactly one
Given any assignment x↦u(x) of unit vectors in a finite environment E to words x∈{0,1,2}^n, the map |x>↦|x>⊗u(x) is an isometry, since the |x> are orthonormal. Apply it on the prover registers and discard E on return. A purification of the verifier state is
  sum_x sqrt(prod_i r_(x_i)) |x,x> ⊗ u(x).
This lies in D^⊗n on the verifier's registers, where each local failure projector acts as |w><w|. Applying <w| on any two sites i≠j gives, up to the nonzero factors of the fixed other word, the vector
  sum_(v,w∈{0,1,2}) r_v r_w u(x with x_i=v and x_j=w).
Thus if every such conditional pair average vanishes, no pair of failures has positive probability. Since the outcomes are measured by commuting local projectors, this implies at most one failure with certainty. If all n wins were certain, a marginal of this channel would give a single perfect win: the prover can simulate the other input registers from their known fixed local density, run the joint channel, and discard the other returned registers. This would contradict p_*<1. The proof does not impose a restricted ansatz in the one-shot upper bound.

## Weighted tensor phase lift: explicit all-n formula
Fix n≥2. Write R=4n/(4n−1), a=4n/(8n−1), b=(4n−1)/(8n−1), c=1−R^(−2), so 0<c<1/(2n). Let f(0)=1 and f(1)=f(2)=−R, g(0)=0, g(1)=1, g(2)=−1, and h(x)=1_(x=0). Then f,g have expectation zero under r; h is not required to. Write j(x) for the number of nonzero letters of the word.

Define B_0=B_n=0, B_1=2c², and B_s=2c^(s+1)/(s+1) for 2≤s≤n−1. Define q_1=c−c², q_2=−c², q_s=(−c)^s for s≥3, and A_s=q_s+s B_(s−1)−(n−s)B_s for 1≤s≤n. Every A_s>0:
- A_1=c−(2n−1)c²>0.
- A_2=c²[3−2(n−2)c/3]>0 (the second term is zero at n=2).
- For 3≤s≤n, A_s≥c^s[1−2(n−s)c/(s+1)]>0, because q_s≥−c^s and sB_(s−1)=2c^s.
Every B_s with 1≤s<n is positive.

Take independent environment coordinates of the following three types (real coordinates suffice).
1. One coordinate: (1−c j(x)) prod_i f(x_i).
2. For every nonempty S⊆[n] of size s: sqrt(A_s) R^s prod_(i∈S) g(x_i) prod_(i∉S) f(x_i).
3. For each such S and l∉S: sqrt(B_s) R^s h(x_l) prod_(i∈S) g(x_i) prod_(i∉S,l) f(x_i).

Each of types 2 and 3 is a product with at most one factor not of mean zero; type 1 is a linear combination of such products by expanding j(x)=sum_i 1_(x_i≠0). Consequently every two-site conditional average vanishes in every coordinate. To check the column vector has norm one, put j=j(x). The squared norm is
  R^(2j) * [(1−c j)^2 + sum_(s=1)^n {j choose s}(A_s+(n−j) B_s)].
Indeed a term from S can survive only when S is included in the j nonzero positions; for the last type there are n−j choices of l. Since
  (n−j){j choose s}=(n−s){j choose s}−(s+1){j choose s+1},
the binomial coefficients of the sum in brackets after removing (1−c j)^2 are q_s. These are precisely the binomial coefficients of (1−c)^j−(1−c j)^2; this follows by expansion and j²=j+2{j choose 2}. The expression therefore equals R^(2j)(1−c)^j=1. The environment has 1+(2^n−1)+sum_s (n−s){n choose s} over 1≤s<n, i.e. (n+2)2^(n−1)−n real coordinates. This is a symbolic constructive proof uniform in n. A channel at n uses finite (not necessarily small) resources, as allowed in the definition. Since a−b=1/(8n−1), the claimed one-shot optimum follows.

## Simpler diagonal unitary for n=3
Take a=3/5,b=2/5, and put bit 0 on low letter 1 and bit 1 on low letter 2. At a word with j nonzero letters use the scalar unit phase:
- j=0: +1; j=1: −1.
- j=2: (3+i√7)/4 if the low bits have even parity, and its conjugate otherwise.
- j=3: +1 for even parity, −1 for odd.
For a pair whose fixed third letter is high, its weighted conditional sum is a²−2ab+(3/4)b²=0. For a fixed third letter low, the one-additional-low terms average 3/4 and the two-additional-low terms average zero, giving −a²+(3/4)2ab=0. This verifies all pairs by symmetry and both choices of the fixed low letter. Since every phase is unimodular this strategy is a diagonal unitary, not a mixed channel. One-shot loss is (a−b)^2=1/25.

## Prior and scope
- Abel Molina and John Watrous, *Hedging bets with correlated quantum strategies*, Proc. R. Soc. A, DOI 10.1098/rspa.2011.0621, https://arxiv.org/abs/1104.1140v2 : established the two-outcome interactive measurement convention and perfect quantum hedging for one of two rank-one qubit tests. It also distinguishes the classical variants where this cannot occur.
- Arunachalam, Molina and Russo, *Quantum hedging in two-round prover-verifier interactions*, TQC 2017, DOI 10.4230/LIPIcs.TQC.2017.5, https://arxiv.org/pdf/1310.7954v5 , §5 on PDF pp. 14–15: strict-majority conjecture arises in their specified qubit rank-one family; they explicitly ask for higher thresholds and note groupings. Our rank-two test is not a counterexample to their scoped conjecture or a solution for k≤n/2 inside their rank-one model. Their strategy description also discusses diagonal-unitary reduction only for their family.
- The Omega Institute / trureturing, https://github.com/the-omega-institute/trureturing/commit/dae5fc7 (2026-10-21 merge PR #19632), stable source via https://the-omega-institute.github.io/trureturing-mdbook/Problems/arunachalam-molina-russo-2013-hedging-majority-threshold.html . Their Lean result settles the rank-one qubit strict-majority restriction. The documented argument accurately uses P(I⊗D)P=0 and pairwise intersection; it does not apply when the winning test has rank two here. This source directly suggested checking the exposed hypothesis. We do not rely on the formalization for the construction or claim the known compression method.
- Abel Molina, *Parallel repetition with a threshold in quantum interactive proofs*, https://arxiv.org/pdf/2008.07445v1 , Theorem 3: upper tail k/n>p only. Here (n−1)/n<p_*. This is not a counterexample to error amplification at a threshold above the one-shot optimum. OpenAI's public entangled multiplayer parallel-repetition result is a different setting and was not used. No assumption from it enters.
- Targeted primary searches for perfect quantum hedging of strict majorities/higher winning rank / n−1 wins so far located the original articles, the rank-one Lean result, and related threshold and sequential work, but not a direct rank-two qutrit all-n family. This is a bounded priority search, not proof of novelty. Avoid claiming all earlier statements were rank-one unless their exact scope is checked.
- The example is a mathematical two-round quantum information protocol, not an experiment. It makes no claim about nonlocal two-prover games, perfect hedging without any joint quantum action, or end-to-end cryptographic protocols.

## Reproduction
Sibling check-qutrit-hedging.js uses only BigInt exact rationals. Coefficient positivity and all j diagonals checked at n=2,...,64 and n=128. Independent direct component summations across every word check unit norm and every pair conditional contraction at n=2,...,5: 9/27/81/243 assignments and 6/153/2376/28890 component-wise pair sums. Separate three-slot unitary pair contractions checked exactly. Small script is a sanity check; the proof above is what covers all n.