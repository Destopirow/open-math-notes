# Turán-layer repairs for single-exclusion systems and MDS stopping redundancy

Write $T=T(n,t+1,t)$ and $S=S(n,t)$. A Turán layer is a family of $t$-sets contained in every $(t+1)$-set in the sense that each such set contains a member. A single-exclusion family additionally supplies, for each nonempty $E$ of size at most $t$, some block $B$ with $|E\setminus B|=1$.

**Results.** For fixed $\epsilon>0$ and $1\le t\le(1-\epsilon)n$, any supplied Turán layer admits a deterministic repair list of size
$
O_\epsilon\!\left(\frac{\binom nt}{n(t+1)}\right).
$
It is polynomially addressable using the adjacent-layer decoder and indexing of [the growing-rank Turán construction](https://github.com/Destopirow/open-math-notes/commit/5e3ef22c145cba2a08c7667d30a7cb257ddbda44) as local subroutines, and yields $S/T=1+O_\epsilon(1/n)$ by retaining an optimal top layer in the **existence** comparison. Combining this repair, a lower-layer alteration, and the small-complement estimate of Han–Siegel–Roth gives
$
S(n,t)\sim T(n,t+1,t)\qquad (n-t\longrightarrow\infty).
$
For every sequence of **actual** linear $[n,k,d]$ MDS codes with $d\ge2$, $n\to\infty$ and $k\to\infty$, it follows that $\rho(C)\sim S(n,d-2)\sim T(n,d-1,d-2)$. Fields may vary; no fixed-field existence or claim for bounded $k$ is made.

[Han–Siegel–Roth, arXiv:0712.2857v1](https://arxiv.org/html/0712.2857v1) ask in §IV about the proportional-rate regime and in §V about the general $S/T$ relation. They already establish the stopping-redundancy sandwich, probabilistic alteration over all erasure layers, and the two edge-regime asymptotics. [Han–Siegel (2007), Theorem 21](https://doi.org/10.1109/TIT.2006.887513) previously repairs any top layer in fixed minimum distance. The scope here is the uniform small repair well away from $t=n$ and the asymptotic stitching for growing $k$, not the exact Schwartz–Vardy conjecture.

## Deterministic repair

Partition $[n]$ into a fixed number depending on $\epsilon$ of near-equal pieces $A$ with $m=|A|=\Theta_\epsilon(n)$ and $m\le\epsilon n/2$ for all sufficiently large $n$. Set $C=[n]\setminus A$, $N=|C|$, so $N-t\ge\epsilon n/2$. For each $1\le l\le\min(m,t)$, put $h=t-l$. Take a downward Turán cover $D_l$ consisting of $(l-1)$-sets in $A$ such that every $l$-set contains a member, and an upward cover $U_h$ consisting of $(h+1)$-sets in $C$ such that each $h$-set in $C$ is contained in a member. The latter is the complement of a Turán $(N,N-h,N-h-1)$-system. [Gao–Kuang–Pikhurko–Wang, Theorem 1.1](https://arxiv.org/html/2608.23967v1) and its addressable variant give the bounds $C_0\binom m{l-1}/l$ and $C_0\binom N{h+1}/(N-h)$ with a universal $C_0$; use complete layers in ranks $0,1,2$.

Insert $D\cup U$ for each $D\in D_l$, $U\in U_h$. Given $1\le |E|\le t$, choose a piece meeting $E$, set $l=|E\cap A|$, and choose $D\subset E\cap A$ of size $l-1$. Pad $E\cap C$ to $h$ elements entirely in $C$, which is possible since $|E\cap C|\le h\le N-1$. Choose $U$ containing this padded set. Then the sole missing erasure is in $A$, including when $l=1$.

For a given piece the number of indexed blocks is at most
$
\frac{C_0^2}{N-t}\sum_l\frac{\binom m{l-1}\binom N{t-l+1}}{l}
\le\frac{C_0^2}{(N-t)(m+1)}\binom{n+1}{t+1}.
$
Use $\binom m{l-1}/l=\binom{m+1}l/(m+1)$ and extend to the Vandermonde sum. Sum over pieces to obtain the stated repair size. The counting bound $T\ge\binom nt/(t+1)$ proves the relative $O_\epsilon(1/n)$ error. Groups indexed by piece and $l$ have exact sizes $|D_l||U_h|$ and mixed-radix addresses, so a witness query above gives its group address. Different groups or the top layer may repeat the same block; the stated budget counts every occurrence, and addresses refer to this list, not to a global distinct-block ranking.

## Lower-layer alteration and the asymptotic splice

When $t>n/2$, set $a=n-t\ge3$ and sample each $t$-block independently with probability $p=10\log n/(ta)$ for sufficiently large $n$. For every $E$ of size $s\in[1,t]$ the number of admissible blocks is $N_s=s\binom{a+j}{j+1}$, $j=t-s$: choose the erased element to omit, then choose all extra elements outside $E$. Add one admissible block per uncovered lower-layer set. This is the Han–Siegel–Roth alteration applied only to the lower layers, keeping the supplied top layer.

For $s\ge t/2$,
$
\frac{\binom{a+j}{j+1}}a=\frac{\binom{a+j}{j}}{j+1}\ge\frac{(j+3)(j+2)}6\ge j+1 .
$
Thus $pN_s\ge5(j+1)\log n$. As $\binom n{t-j}\le n^j\binom nt$, the expected number of unresolved sets here is $O(n^{-5}\binom nt)$. For $1\le s<t/2$ we have $j>n/4$; the ratio is at least $j^2/6$ and $pN_s\ge(10/96)n\log n$. At most $2^n$ targets contribute in this interval. Consequently the expected added count is bounded by $p\binom nt+O(n^{-5}\binom nt)+2^n e^{-(10/96)n\log n}$. There is a patch of no greater size; no efficient construction of this patch is asserted. When $a\gg\log n$, comparison with $T$ gives $S/T\le1+O(\log n/a)$.

For a sequence $a\to\infty$, use deterministic repair at $t\le n/2$, and the alteration at $t>n/2$, $a>(\log n)^2$. The remaining range has $k=a-1\to\infty$ and $k\le(\log n)^2=o(\sqrt n)$. Han–Siegel–Roth Theorem 10 bounds $S(n,n-k-1)$ by $[1/k+(k-1)/n]\binom nk-1$, while $T\ge\binom nk/(k+1)$, so $S/T\le1+1/k+(k^2-1)/n\to1$. This is their Corollary 2 regime. The case $t=0$ has both numbers equal to one. Together these cases establish the claimed uniform sequential asymptotic.

## Parity-check access and what it promises

For an MDS code, $t=d-2$, $a=k+1$, and the old inequalities are $T\le\rho(C)\le S$. A supplied dual basis produces from each $t$-block $B$ a check with zero set exactly $B$: impose zeros on those coordinates in the $(t+1)$-dimensional dual. A nonzero solution exists, can have no more zeros by MDS dual distance $k+1$, and its solution space is one-dimensional (otherwise another zero could be imposed). Scale its first nonzero entry to one. With a supplied effective representation of the field this uses polynomial-time field arithmetic. The checks obtained from a single-exclusion family span the dual: their kernel contains $C$, has no nonzero vector of weight below $d$ by the one-erasure property, and hence has dimension at most $k$ by Singleton. A minimum-weight codeword support also bounds stopping distance above by $d$.

For the deterministic regime, a supplied top-layer cover decoder handles $|E|=t+1$; for smaller $E$, use the repair decoder and then the dual check computation. If the top layer is itself addressable, row-by-index queries are available as well. Taking an explicit top layer from the growing-rank Turán construction gives at most
$
\frac{2e^{1/n}}{1+\lfloor(t+1)/2\rfloor}\binom nt+
O_\epsilon\!\left(\frac{\binom nt}{n(t+1)}\right)
$
rows in the indexed list. This is near the **old existence coefficient**, not an algorithm that attains a $1+O_\epsilon(1/n)$ factor against the unknown optimum $T$ or optimal stopping redundancy. Preprocessing and each query are polynomial in the value of $n$ and the supplied input/field-representation cost; no exponential output list is produced.
