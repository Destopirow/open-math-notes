# Near-uniform parity from a dense edge-once transposition shuffle

Fix $\eta>0$. Let $H$ be a simple graph on $n$ vertices such that every three distinct vertices have at least $\eta n$ common neighbors. Execute its edge transpositions once each in uniformly random order. For all sufficiently large $n$ the output distribution has total variation distance at most
$
\exp(-c(\eta)\sqrt n)
$
from the uniform law on the parity coset of sign $(-1)^{|E(H)|}$, for some $c(\eta)>0$. The rate is not claimed sharp and no linear dependence of $c(\eta)$ on $\eta$ is asserted.

A stronger order model is allowed. Put $b=\lfloor\sqrt n\rfloor$ and $m=\lfloor\eta^2n^2/(1000b)\rfloor$. Successive unordered early blocks $E_1,\ldots,E_m$ are drawn uniformly from the $b$-subsets of the respective remaining edge sets. Conditional on the complete list of those sets, the internal block orders are independent uniform, and the suffix order is either a deterministic function of the sets or is drawn from any kernel depending only on those sets and independent of the internal orders given the sets. The suffix uses each remaining edge once; it may not consult any realized internal order or product. The conclusion averages over the random sets; it is not a conditional mixing statement for every fixed list.

This quantitative law is different from historical **support** results for the same edge-once product. [Eden (1967)](https://www.sciencedirect.com/science/article/pii/S0021980067800930) establishes full $A_n$ support for the complete graph when its number of edges is even ($n\equiv0,1\pmod4$). [Tsujie–Uchiumi](https://doi.org/10.26493/1855-3974.3023.c45) characterize existence of a full cyclic edge ordering and give a counterexample to Eden’s proposed sufficiency conditions for an identity ordering. [Diaconis–Shahshahani](https://doi.org/10.1007/BF00535487) studies repeated independent draws, not depletion of a fixed set.

## A conditional block bound

Let a residual graph $R$ still have at least $\eta n/2$ common neighbors for each triple, so $|E(R)|\ge\eta n^2/4$. In a unitary irrep $\rho$ let $M(E)$ be the average representation matrix of the ordered product of a uniform random order of a fixed $b$-set $E$. It is a contraction. For each available wedge $\{xa,xb\}$, there is probability at least $c_1(\eta)n^{-3}$ that $E$ includes its two edges and the other $b-2$ edges form a matching disjoint from its three vertices. Inclusion has probability $b(b-1)/(|E(R)|(|E(R)|-1))$. Conditional on inclusion, sequentially avoiding all previously used vertices has probability bounded below away from zero: step $\ell$ excludes at most $(3+2\ell)n$ edges from a pool of order $\eta n^2$, so the sum of the conditional failure bounds is $O_\eta(b^2/n)=O_\eta(1)$, with each $o(1)$. The events for different wedges are disjoint.

On that event $M=T(U+U^*)/2$, where $U=\rho(c)$, $c$ is one of the wedge's two inverse 3-cycles, and $T$ is the unitary contribution of the disjoint edges and commutes with $U$. Therefore for each vector $v$
$
\langle v,(I-MM^*)v\rangle=\tfrac14\|v-Uv\|^2.
$
Off these events the left side is nonnegative.

For distinct $a,b,c$, every common neighbor $x$ gives $(a\,b\,c)=(a\,b\,x)(x\,b\,c)$ (rightmost acts first). The two factors are supplied by wedges centered at $x$. By unitarity, the squared energy of the product is at most twice the sum of the two squared energies. Average over the at least $\eta n/2$ choices of $x$, then sum over ordered triples: a fixed wedge occurs in either factor with at most two orientations and $n$ choices for the omitted letter. Thus the normalized energy average over all 3-cycles is bounded by a constant depending only on $\eta$ times $n^{-3}$ times the sum of wedge energies. By Schur's lemma the normalized full average is $2(1-r_3)\|v\|^2$, where $r_3=\chi_\rho((123))/\dim\rho$. Consequently
$
\mathbb E_E[M(E)M(E)^*]\preceq \beta I,\qquad
\beta=1-c_2(\eta)(1-r_3).
$

## Conditioning on depletion and arbitrary allowed suffixes

The union of the early blocks is a uniform $mb$-subset. With $t=\lceil \eta n/7\rceil$, the probability that any vertex loses at least $t$ incident edges is at most
$
n\binom{n}{t}(mb/|E(H)|)^t\le n(7e/500)^t .
$
Here $|E(H)|\ge\eta n^2/2$; for a specified incident $t$-set, uniform sampling without replacement gives an inclusion probability at most $(mb/|E(H)|)^t$. If no vertex loses that many edges, each triple loses fewer than $3\eta n/7$ common neighbors, even after all blocks. Let $G_j$ mean that all start-of-block graphs through block $j$ are eligible for the conditional estimate. This event is measurable before drawing $E_j$, and $G_j\subseteq G_{j-1}$. In the convention that ordered factors are written left-to-right in time, $P_j=M(E_1)\cdots M(E_j)$. Conditional on earlier sets, the next is a uniform set in the actual residual graph. The identity
$\|P_{j-1}M(E_j)\|_{\mathrm{HS}}^2=\operatorname{Tr}(P_{j-1}^*P_{j-1}M(E_j)M(E_j)^*)$
and the nested events give by iteration $\mathbb E[1_{G_m}\|P_m\|_{\mathrm{HS}}^2]\le \dim\rho\,\beta^m$.

Conditional on **all** early sets and the suffix order, the mean matrix of the full product is $P_m U_{\rm tail}$, with $U_{\rm tail}$ unitary. Jensen's inequality gives the squared Hilbert–Schmidt norm of the Fourier coefficient of the good law at most $\dim\rho\,\beta^m/\Pr(G_m)$. No independence between the random sets and the realized suffix is assumed; only the specified conditional independence of orders is used. The opposite convention inverts the product pointwise, leaving the distance to the uniform parity law unchanged. The bad mass contributes at most $\Pr(G_m^c)$ to total variation, outside the Fourier sum.

## Character sum

For a Young shape $\lambda$, set $k=n-\max(\lambda_1,\lambda'_1)$. The Jucys–Murphy content eigenvalues, with $\sum_i J_i^2=\binom n2\,1+\sum_{\mathrm{3\!-\!cycles}}g$, give
$
1-r_3=
\frac{\sum_{t=0}^{n-1}t^2-\sum_{(i,j)\in\lambda}(j-i)^2}{2\binom n3}
\ \ge c_0 k/n.
$
For the bound transpose if needed so the first row has length $L=n-k$. If $L\ge n/2$, the other $k$ contents have magnitude at most $k$. The deficit is at least $\sum_{t=L}^{n-1}(t^2-k^2)$; for $k\ge2$ at least $\lfloor k/2\rfloor$ terms have $t\ge3n/4$, and $k=1$ follows by its sole term. If $L<n/2$, all squared contents are at most $n^2/4$ and the deficit is $\ge n^3/16$ for $n\ge24$. Up to the two choices of transpose a shape at level $k$ is specified by a partition of $k$, so there are at most $2^{k+1}$. Its dimension is at most $\binom nk k!\le n^k$, by choosing the $k$ entries outside its long first row and assigning them to those boxes.

The trivial and sign coefficients cancel against the uniform parity law, which has no other coefficients. Fourier–Plancherel bounds the square of twice the good-law total variation distance by
$
\frac{1}{\Pr(G_m)}
\sum_{k\ge1}2^{k+1}n^{2k}\exp(-c_0c_2(\eta)mk/n).
$
As $m$ is bounded below by a positive $\eta$-dependent constant times $n^{3/2}$, the sum and the separately added bad mass prove the stated rate. No equal weighting for each finite complete graph, full-support claim for arbitrary $H$, or result for arbitrary connected graphs is part of the theorem.
