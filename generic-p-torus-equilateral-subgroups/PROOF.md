# The largest finite equilateral subgroup of a generic $\ell_p$ torus

Let $\mathbb T=\mathbb R/\mathbb Z$, $\rho(t)=\operatorname{dist}(t,\mathbb Z)$, and $d_p(x,y)^p=\sum_{j=1}^n\rho(x_j-y_j)^p$, where $1\le p<\infty$. Let $s_p(n)$ be the largest order of an equilateral *finite subgroup* of this metric torus.

**Theorem.** There is a single specified countable set $E\subset[1,\infty)$, independent of $n$, such that for every $p\notin E$ and every dimension, every nontrivial equilateral finite subgroup is the image of $\mathbb F_q^r$ for a prime $q$, with the following coordinates: one common positive integer number of copies of each nonzero functional modulo sign, together with any number of zero coordinates. Coordinates can be independently negated or permuted, and functional values are embedded by $t\mapsto t/q\bmod 1$. For $q=2$ there is one functional per sign class. Conversely all these images are equilateral for every finite $p\ge1$. In particular,
$
s_p(n)=\max\!\left(\{1\}\cup
 \{q^r:r\ge1,\ q\ \text{odd prime},\,q^r\le2n+1\}\cup
 \{2^r:r\ge1,\,2^r\le n+1\}\right)
\quad(p\notin E).
\tag{1}
$
Here prime order of the **exponent** does not mean prime group order.

## 1. A common exceptional set reduces the abstract group

Let $\mathcal A=\mathbb Q\cap(0,1/2]$. For each nonzero finitely supported integer vector $c=(c_a)_{a\in\mathcal A}$, include in $E$ the zeros on $[1,\infty)$ of $\sum_a c_a a^p$. Each such nonzero exponential sum with $h$ terms has at most $h-1$ distinct real zeros: divide by its first exponential with nonzero coefficient, differentiate and use Rolle inductively. There are countably many choices of $c$, hence the same countable exceptional set works simultaneously for all dimensions and all finite rational alphabets. Its complement has full measure and is residual; no minimality of $E$ is asserted. In fact $E$ contains all rational $p=u/v\ge1$, since the distinct rational bases $a=2^{-1-v},b=1/2$ satisfy $b^p=2^u a^p$.

All coordinates of elements of a finite torus subgroup are torsion, hence rational modulo one. Equidistance is equivalent to equal lengths of nonzero elements by translation invariance. Outside $E$, equality of their $p$-moments forces equality of their multisets of positive $\rho$-values, and equality of zero multiplicities then follows from the common dimension.

If an element has prime order $q$, its positive coordinate distances have reduced denominator exactly $q$, and at least one is positive. For an element of order $q^a$, some coordinate has exact order $q^a$, since the element order is the least common multiple of its coordinate orders. Taking distance to zero only changes a normalized numerator by sign, preserving the reduced denominator. Cauchy's theorem therefore excludes distinct prime divisors of the subgroup order, and comparisons with an order-$q$ element exclude elements of order $q^a$ with $a\ge2$. This includes $q=2$. The nontrivial group has exponent $q$ and is a vector space $V=\mathbb F_q^r$.

## 2. Identify the coordinate multiplicities

Write each coordinate as $\chi/q$, $\chi\in V^*$, and let $m_{[\chi]}$ count a combined opposite pair of nonzero functionals. Zero coordinates never contribute. Let $F(x)$ be the number of coordinates with $\rho$-value $1/q$, equivalently $\chi(x)\in\{1,-1\}$ with only one allowed residue at $q=2$. The common multiset implies $F(x)$ is constant on $V\setminus\{0\}$ and $F(0)=0$. Thus in the probability-normalized Fourier transform on $V$, the same number $B$ is the coefficient at every nonzero frequency.

For a dual line with generator $\chi_0$, only its coordinate functionals contribute to frequencies $k\chi_0$ with $k\ne0$, by orthogonality on the kernels of the other functionals. A coordinate in the sign class $[a\chi_0]$ contributes
$
q^{-1}\sum_{u\in\{a^{-1},-a^{-1}\}} e^{-2\pi i k u/q},
$
with duplicates removed when $q=2$: the nonzero linear functional $\chi_0$ has uniform fibers. Put $w(0)=0,\ w(u)=m_{[u^{-1}\chi_0]}$ for $u\ne0$. The normalized transform of $w$ on $\mathbb F_q$ therefore equals $B$ on all $k\ne0$. Inversion at 0 gives $\widehat w(0)=-(q-1)B$; inversion at $u\ne0$ gives $w(u)=-qB$. This is independent of the dual line and sign class. The common multiplicity is positive because the subgroup is nontrivial and embedded injectively. These constraints classify the coordinate multisets, not just the group order; the choices of basis of $V$, signs, and permutation do not change the described type.

For the converse, the nonzero linear functionals separate points. The general linear group acts transitively on nonzero vectors and permutes the sign classes of nonzero functionals. With equal multiplicities, the nonzero vectors have the same distance multiset and thus equal $p$-length for every $p$ in the stated range. The minimal active coordinate number is $q^r-1$ when $q=2$ and $(q^r-1)/2$ otherwise, and unused coordinates can be set to zero. This proves (1). In particular $s_p(n)=2n+1$ if $2n+1$ is prime, **only for the generic finite-subgroup problem**.

## Prior results and limits

- [Alon, Oberwolfach Report 1/2026, printed p. 71, Question 7](https://publications.mfo.de/bitstream/handle/mfo/4435/OWR_2026_01.pdf?isAllowed=y&sequence=1#page=67) asks about **arbitrary equilateral subsets**, not subgroups. His [preprint, §2.1](https://web.math.princeton.edu/~nalon/PDFS/equitor.pdf#page=3) already gives the prime-order cyclic construction. Nothing here answers the unrestricted question, nor concerns $p=\infty$.
- [Bilyk–Nagel–Ruohoniemi, arXiv:2510.25442v1, Theorem 2.8](https://arxiv.org/html/2510.25442v1#S2.SS5) already classify a single coordinate-distance multiset for their cyclic integration lattices. [Wood, Trans. AMS 354 (2002), §§9–10](https://doi.org/10.1090/S0002-9947-01-02905-1), and [Guo, arXiv:2612.17907v1, Lemma 2.2](https://arxiv.org/html/2612.17907v1#S2), give the Lee and squared-Lee weight coordinate multiplicity formulas. In particular equal combined-sign multiplicities on an elementary abelian group already follow from the old Lee-weight criterion once a common distance multiset is known. The Fourier proof above is included for completeness, not as a new coding classification.
- [Ge–Xu–Zhou, arXiv:2606.03987v1, Theorem 1.6 and §5.1](https://arxiv.org/html/2606.03987v1#S5.SS1) already give the odd-prime-power extremal-size construction with one copy of every opposite pair. The binary counterpart is the usual simplex code. Their §5.2 has exceptional exponents with a cyclic seed of larger order than the generic formula allows in its dimension; the seed itself is a subgroup from the displayed linear map. [Guo, Theorems 1.1–1.2 and Corollary 1.3](https://arxiv.org/html/2612.17907v1#S1) proves the sharp subgroup asymptotics at $p=1,2$, gives an 81-point subgroup at these exponents in dimension 36, and excludes odd composite **homocyclic rank two** at all $p\ge3$. Those are distinct scopes.
- The claim here is the **common, all-dimensional generic-exponent reduction for all finite subgroups**, giving the exact maximum and the resulting multiplicity description. No characterization of the actual exceptional parameter set is claimed.
