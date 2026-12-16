# A deterministic polynomial-time prefix generator for the extensible no-four-on-a-circle theorem

**Theorem.** There are a set $S\subset\mathbb N^2$, constants $c>0,n_0$, and a single deterministic Turing algorithm such that no four distinct points of $S$ are collinear or concyclic, $|S\cap[n]^2|\ge cn$ for all $n\ge n_0$, and the algorithm lists $S\cap[n]^2$ in time polynomial in the **numerical value of $n$**. The outputs are restrictions of the same set, not independent constructions for different $n$.

The existence, linear order of growth, weighted experiment, and maximum-radius deletion come from [Ghosal–Goenka, arXiv:2609.20447v1, Theorem 1.1 and Lemmas 2.1–2.2](https://arxiv.org/html/2609.20447v1). The additional conclusion here is the uniformly polynomial deterministic prefix algorithm. It has a finite parameter $C$: for every fixed integer $C\ge1$ dominating the absolute constants in the five estimates of their Lemma 2.2, the program below with $C$ hardcoded is one such implementation. The source proves that such a $C$ exists; we do not extract or certify a numerical value here. This proves existence of a single uniform machine in $n$, not a turnkey numerical instantiation with a known density constant.

## 1. Bounded-degree loss under conditioning

Let $X_i$ be independent Bernoulli variables with $0<p_i<1$ and write
$
\psi_i=\frac{X_i-p_i}{\sqrt{p_i(1-p_i)}}.
$
Suppose $f$ is a multilinear polynomial of degree at most $d$ depending on finitely many bits. Its product-basis expansion, grouped by the factors in $H=[j]$, has the form $\sum_{A\subset H,\ |A|\le d}\psi_A f_A$, where $\psi_A=\prod_{i\in A}\psi_i$ and $f_A$ uses only outside bits. Orthogonality gives $\sum_A \mathbb E[f_A^2]=\mathbb E[f^2]$. On every assignment $z$ to $H$, Cauchy–Schwarz on that sum and then integration over outside bits gives
$
\mathbb E[f^2\mid z]\ \le\
\left(\sum_{A\subset H,\ |A|\le d}|\psi_A(z)|^2\right)\mathbb E[f^2].
\tag{1}
$
The coefficient is at most $\sum_{\ell=0}^d\binom{j}{\ell}\rho_j^{-\ell}$ if $\min(p_i,1-p_i)\ge\rho_j>0$ for $i\le j$. The same bound applies to every nonnegative weighted sum of squares of degree-$\le d$ polynomials. It also applies after adding a nonnegative weighted sum of bit monomials of **degree at most $d$**, since each such monomial equals its own square. This is a degree-dependent bound, not division by the full, potentially very small probability of $z$.

## 2. Risks and an explicit rational cutoff schedule

Enumerate the positive lattice by increasing infinity norm, with a fixed lexicographic order on each shell. Point $i$, indexed from 1, has norm $\lceil\sqrt i\rceil$. Fix $\alpha=1/(24C)$ and $p_i=\alpha/\lceil\sqrt i\rceil$. For $i\le j$ with $j\ge1$, we have $p_i\le1/2$ and $\min(p_i,1-p_i)\ge\alpha/(2\sqrt{j+1})$. For degree $d=4$, (1) therefore gives the uniform amplification bound $K_j=A_1(j+1)^6$, with $A_1=5(2/\alpha)^4$.

For $T\ge0$ let $B_T=[2^T]^2$, and use the source's random variables $X_T$ for the number retained in $B_T$ and $Y_T^{\rm lin},Y_T^{\rm sym},Y_T^{\rm asym}$ for the selected collinear, symmetric cyclic, and other cyclic quadruples. In this section $X_T$ is the **count**, not the indexed Bernoulli variables of (1). Put $N=2^T$ and denote the exact means of the first three counts by $\mu_X,\mu_{\rm lin},\mu_{\rm sym}$. Define the nonnegative risk
$
G_T=
\left(\frac{X_T-\mu_X}{\alpha N/2}\right)^2+
\left(\frac{Y_T^{\rm lin}-\mu_{\rm lin}}{C\alpha^4 N}\right)^2+
\left(\frac{Y_T^{\rm sym}-\mu_{\rm sym}}{C\alpha^4 N}\right)^2+
\frac{Y_T^{\rm asym}}{2C\alpha^4 N}.
\tag{2}
$
The polynomials inside the squares have degrees $1,4,4$; the last term is a nonnegative sum of degree-4 monomials. There is no need for a variance estimate on the last count. The source's moment estimates give
$
\mathbb E G_T\le
(8/\alpha)2^{-T}+\frac{2(T+1)^4}{C\alpha^8}2^{-T}
+\tfrac12\,2^{-T/50}
\le H_0\,2^{-\lfloor T/50\rfloor},\quad
H_0=\frac8\alpha+\frac{49152}{C\alpha^8}+\tfrac12 .
\tag{3}
$
For the second inequality one can use $(T+1)^4\le24\binom{T+4}4$ and $\sum_{k\ge0}\binom{k+4}4(3/4)^k=4^5$, giving $(T+1)^4 2^{-T}\le24\cdot4^5(2/3)^T$. Since $(2/3)^{50}\le1/2$, this implies (3).

Choose a nonnegative integer $h_0$ with $100H_0\,2^{-h_0}\le1/4$, let $T_0=50h_0$, and define $\Phi=\sum_{T\ge T_0}G_T$. Thus $\mathbb E\Phi\le1/4$. Fix an integer $h_*\ge h_0$ with $100H_0A_1\,2^{-h_*}\le1/16$; both integer choices are by rational comparisons. For $j\ge1$ let $b_j$ be the binary length of $j+1$ and define
$
L_j=50(h_*+8b_j),\qquad \eta_j=\frac{1}{16(j+1)^2}.
\tag{4}
$
The trailing sum of $2^{-\lfloor T/50\rfloor}$ from $T=L_j+1$ is at most $100\cdot2^{-\lfloor(L_j+1)/50\rfloor}$. Equations (1), (3), and $2^{b_j}\ge j+1$ show that $\mathbb E[\sum_{T>L_j}G_T\mid z]\le\eta_j$ for **every** assigned prefix $z$ of length $j$. Nonnegative terms allow monotone convergence in the conditional sum.

At step $j$, evaluate $\mathbb E[\sum_{T_0\le T\le L_j}G_T\mid z0]$ and the same expression at $z1$, where $z$ is the current length-$(j-1)$ prefix. Fix the next bit to whichever is smaller, choosing 0 in a tie. Their average with weights $1-p_j,p_j$ is the parent's truncated expectation, at most the parent's full risk. The chosen child's full risk is therefore at most the parent's full risk plus $\eta_j$. Along the resulting infinite deterministic path,
$
\mathbb E[\Phi\mid\text{current prefix}]
\le \tfrac14+\sum_{j\ge1}\eta_j<\tfrac5{16}<1 .
$
For each fixed $T\ge T_0$ the risk $G_T$ is fully decided after its finite box prefix is fixed, and nonnegativity then implies $G_T<1$ on the constructed sequence. Consequently
$
X_T\ge\alpha 2^{T-1},\qquad Y_T^{\rm lin},Y_T^{\rm sym},Y_T^{\rm asym}\le 2C\alpha^4 2^T.
\tag{5}
$
Indeed, the first mean is at least $\alpha N$, the next two means are at most $C\alpha^4 N$, and the final term already has the claimed threshold.

## 3. Exact finite evaluation and a consistent output

For $N=2^T$, enumerate the unordered four-tuples of distinct points of $[N]^2$, in $O(N^8)$ possibilities. Test collinearity with two-dimensional cross products; for a noncollinear quadruple, test concyclicity by the determinant of the four rows $(1,x,y,x^2+y^2)$. A cyclic quadruple is in the source's symmetric class exactly when it admits a reflection exchanging two pairs. Test the three possible pairings into $AB,CD$: the two chord directions must be parallel and $(A+B-C-D)\cdot(B-A)=0$. These conditions say that the segments have the same perpendicular bisector; the supporting lines are distinct since the four points are not collinear. This includes rectangles. It does not include a cyclic kite whose only reflection fixes two vertices. Count each quadruple once, irrespective of how many pairings work.

Each count is a sum of products of at most four bits. For conditional expectations of centered squares, expand products, reduce $X_i^2=X_i$ for individual bits, and use the product of the probabilities of the at most eight still-unassigned indices (or zero if any assigned factor is zero). Unconditional means use the same evaluator with no conditioning. This takes $O(N^{16})$ polynomial-size operations for each scale; no Fourier coefficients or square roots in (1) are evaluated. All weights and normalizations are rational, and the exact sums, products and comparisons have polynomial bit complexity. More concretely, writing $\alpha=a/q$ in lowest terms, the probability denominators at scale $N$ divide $qN!$. Products of up to eight probabilities have a common denominator $(qN!)^8$ of $O(N\log(N+1))$ bits; the fixed rational constants and dyadic normalizing factors add only polynomial bit size. The sum over $T\le L_j$ has polynomial bit size as well. For $j\le n^2$, $L_j=O(\log(n+1))$ and $2^{L_j}=(n+1)^{O(1)}$. Evaluating the two children at each of the $n^2$ steps is thus polynomial in numeric $n$.

Let $Q$ be the lattice points selected by the raw sequence. For every bad quadruple in **raw** $Q$, mark its last point in the fixed enumeration, and remove all marked points. The resulting $S$ has no surviving bad quadruple. A point in $[n]^2$ can only be marked by a quadruple wholly in that box, since $[n]^2$ is an initial segment of exactly $n^2$ points. To list $S\cap[n]^2$, compute only those $n^2$ raw bits, enumerate the bad quadruples in that box, and mark their largest point without updating the raw set during the enumeration. The same tie rule and bit-by-bit decisions give compatible outputs across all sizes. For $T=\lfloor\log_2 n\rfloor\ge T_0$, (5) and at most one mark per quadruple give
$
|S\cap[n]^2|\ge |S\cap B_T|\ge(\alpha/2-6C\alpha^4)\,2^T
\ge \tfrac{\alpha}{4}(1-12C\alpha^3)n>0 .
$
The density bound is the original one with a permitted fixed $\alpha$; no improved density, practical exponent, logarithmic-time membership, binary-input-polynomial complexity, or no-three-in-line result is asserted.

## Prior scope

In addition to the original Ghosal–Goenka theorem, [Thiele (1995)](https://doi.org/10.1016/0097-3165(95)90007-1) and [the finite-grid $2n-o(n)$ construction, arXiv:2607.05255v1](https://arxiv.org/abs/2607.05255v1) do not supply restrictions of one fixed infinite set. The greedy averaging and product basis are classical; see e.g. [Vazirani, *Approximation Algorithms*, §16.2, Theorem 16.4](https://www.ics.uci.edu/~vazirani/book.pdf#page=151) and [O'Donnell, *Analysis of Boolean Functions*, §§8.1, 8.4](https://www.cs.cmu.edu/~odonnell/papers/Analysis-of-Boolean-Functions-by-Ryan-ODonnell.pdf). [Galatolo–Hoyrup–Rojas, Theorem 1](https://arxiv.org/pdf/0711.1478#page=11) already implies mere computability here: the good events are finite-coordinate clopen sets in a computable product measure, and their unconditional complement bounds are effectively summable with a fixed valid $C$. It does not give the polynomial prefix bound above. Resource-bounded biased martingale work also predates this argument; e.g. [Lutz–Strauss, “Bias Invariance of Small Upper Spans”](https://jacklutz.com/%3DPAPERS/bisus.pdf). The additional point is exploiting low-degree squared risks and a uniform polynomial bound after any revealed prefix to make the tail cutoff only logarithmic in the prefix index, with polynomial finite work even for this decaying-bias product law.
