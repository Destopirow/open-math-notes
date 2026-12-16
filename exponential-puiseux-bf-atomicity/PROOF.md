# Bounded factorizations of exponent-primitive exponential Puiseux polynomials over every field

## Result and provenance

Let $r=p/q$, where $p,q$ are **coprime integers** with $1<p<q$, and let $M_r=\{\sum_{j\ge0}a_jr^j:a_j\in\mathbb Z_{\ge0},\ a_j=0\ \text{for all but finitely many }j\}$. For any field $K$, every nonzero nonunit exponent-primitive element of $K[M_r]$ has bounded length in all factorizations into nonunits. This answers [Benelmekki–Boulayat–Tamoussit, arXiv:2612.21246v1, §4, Question 4.2](https://arxiv.org/html/2612.21246v1#S4). Consequently every exponential Puiseux monoid algebra over a field is atomic whenever its exponent monoid is atomic, as in [Gotti, arXiv:1801.06779v3, Conjecture 4.5](https://arxiv.org/pdf/1801.06779v3#page=10), [v4, Conjecture 4.11](https://arxiv.org/pdf/1801.06779v4#page=13), and [Commun. Algebra 50 (2022), 3–18](https://doi.org/10.1080/00927872.2021.1949018). The v3 and v4 versions are dated July 2020 and April 2021, respectively. The bound and proof below have no characteristic, perfection, or finite-generation restriction; the index $q$ need not be prime or squarefree.

Bu–Gotti–Li–Zhao [Theorem 4.9](https://arxiv.org/html/2409.00580v1#S4.SS2) previously obtained atomicity and the almost ACCP for $\mathbb Q[M_{3/4}]$. Panpaliya [Theorem 5.2](https://arxiv.org/html/2411.16151v1#S5) gave atomicity over $\mathbb Q$ for odd denominators. Benelmekki–Boulayat–Tamoussit [§2](https://arxiv.org/html/2612.21246v1#S2) already gave the exponent-primitive bound for characteristic-zero root-of-unity-supported associated polynomials (allowing zero roots) and for all finitely generated characteristic-zero fields (Theorems 2.6 and 2.11), hence all $r$ over $\mathbb Q$. Their §3 and Example 4.1 give separate partial positive-characteristic results; Proposition 2.17 gives atomicity for the stated purely transcendental extensions. The small-degree exponent restriction and the reduction from exponent-primitivity to atomicity are already central in their work; the new step is to use a singleton residue class of the original support, with no root factorization.

## Explicit bound

For nonmonomial $0\ne f\in K[M_r]$, put $e_0=\min\{e\in\mathbb Z_{\ge0}:q^e\operatorname{supp}(f)\subseteq\mathbb Z\}$, write $F(Y)=\sum_s f_sY^{q^{e_0}s}$, and set $D=\deg F-\operatorname{ord}F$. For any $k\ge1$ such that $p^k>D$, every nonmonomial divisor $g$ of $f$ in $K[M_r]$ satisfies
$
\deg g\ge r^{k-1}.
$
The same conclusion holds whenever **some residue class modulo $p^k$ contains exactly one exponent of $F$**, without the bound on $D$. Thus a factorization of $f$ has at most $\lfloor\deg f/r^{k-1}\rfloor$ nonmonomial factors.

**Proof.** Products add formal exponents. Given $f=gh$, use one integer $e\ge e_0$ which clears all exponents of both $g$ and $h$, i.e. multiply every exponent by $q^e$. This is an injective embedding of the subring with exponents in $q^{-e}\mathbb Z_{\ge0}$ into $K[Y]$, and realizes the product as
$
F(Y^n)=G(Y)J(Y),\qquad n=q^{e-e_0}.
$
In particular, degree and order in the formal exponents both add under multiplication, and the only units are nonzero scalars.

Suppose $\deg g<r^{k-1}$. For any exponent $s$ of $g$, none of its nonnegative-sum representations by the powers of $r$ can contain a power $r^j$ with $j<k$, which on its own would be at least $r^{k-1}$. Thus $s\in p^k\mathbb Z[1/q]$. Since $q^e s$ is an integer and $\gcd(p,q)=1$, it is a multiple of $m=p^k$. Hence $G(Y)=H(Y^m)$ for a polynomial $H$. The vector-space decomposition
$
K[Y]=\bigoplus_{a=0}^{m-1}Y^aK[Y^m]
$
is by monomial basis, and multiplication by $G$ leaves each summand invariant. As $\gcd(n,m)=1$, substitution $Y\mapsto Y^n$ permutes the residue classes of the exponents of $F$; distinct exponents remain distinct. The singleton component of $F(Y^n)$ is therefore a nonzero monomial. Projecting the product equation onto that component shows it is divisible by $G$ in $K[Y]$. A divisor of a monomial is a monomial (alternatively, the difference between degree and order is nonnegative and additive). This forces $g$ to be a monomial, contrary to assumption. If $p^k>D$, all support exponents of $F$ lie in distinct residue classes, so the singleton criterion is automatic. Adding degrees proves the length bound for nonmonomial factors. The modulus $m$ and the lower bound use $F$, not the degree of $F(Y^n)$; they are independent of how far denominators of a proposed factorization must be cleared.

For exponent-primitive $f$, no $aX^s$ with $a\ne0,\ s>0$ divides $f$, since such a factor shifts every exponent by $s$ in the additive divisibility order of $M_r$. Hence all factors of any nonunit factorization are nonmonomial; a factorization of maximum length into nonunits has only irreducible factors. This is precisely the BF-property of Question 4.2, a bound on **all** nonunit factorizations rather than just those already known to be atomic.

## Atomicity and its limits

The monoid $M_r$ has atoms $r^j$ and is an MCD monoid [Gotti–Polo, Lemma 4.2 and Example 4.3](https://arxiv.org/html/2203.11478v2#S4). For clarity, a short proof follows. Downward carries $q r^i=p r^{i-1}$ normalize all digits at $i\ge1$ to lie below $q$, uniquely: multiplying two normalized representations by $q^N$ and looking modulo $q$ at their highest differing index forces the digits there to be equal. A representation whose digits at **all** positions are below $p$ is the only representation of its value: the last nonzero downward carry in any other representation would leave its destination digit at least $p$. In particular the generators $r^j$ are atoms, and an all-below-$p$ element has only finitely many divisors, since a divisor and its complement must split its unique finite digit list. For a finite nonempty set of elements first choose a common maximum representation index $N$. Normalize digits below $N$ to be less than $p$ by carrying upward in increasing index order. Subtract the minimum top digit times $r^N$ from every element. One residual has top digit zero and therefore finitely many divisors, so the residual set has a maximal common divisor. Adding back the initially removed common part gives an MCD of the original set. If one residual is zero, its only divisor is zero, as required.

Apply this to $\operatorname{supp}(f)$, subtract an MCD $s$, and write $f=X^s f_0$. The residual $f_0$ is exponent-primitive by maximality. The monomial is a product of the atoms $X^{r^j}$, which are irreducible because any factor of a monomial is a monomial. Thus every nonzero nonunit is atomic. The other positive rational parameters of Gotti's conjecture are elementary: for $r\ge1$ every nonunit has degree at least one, so bounded factorization follows from degree; for $r=1/q<1$ the monoid has no atoms and is not atomic.

The algebra for $1<p<q$ is **not** ACCP or a bounded factorization domain. Indeed $pr^j=pr^{j+1}+(q-p)r^{j+1}$ gives a strictly ascending chain of principal ideals $(X^{pr^j})$. Expanding the differences as sums of $q-p$ atoms also gives arbitrarily long atomic factorizations of $X^p$. This is compatible with the local bound on exponent-primitive elements. No statement here concerns Question 4.3 or monoid algebras with arbitrary exponent monoids.

## Examples

For $f=1-X^{r^j}$, we have $e_0=j,D=p^j,k=j+1$, and the degree threshold is exactly $\deg f=r^j$. Thus these binomials are irreducible in $K[M_r]$ even when the ordinary lifted polynomial is inseparable. For instance $r=6/25$ illustrates both a nonsquarefree denominator and a composite numerator: $1-X^{6/25}$ is irreducible in $K[M_{6/25}]$ in characteristic 5 as well as in characteristic 2 or 3. The example $r=2/3,\ f=X^{r^2}+X^{r^3}$ has positive order; its exponents are distinct atoms, and $F=Y^{12}+Y^8$ gives $D=4<2^3$ and length bound one. For $r=2/3,\ f=1+X+X^{12}$ use $k=1$: the odd residue is a singleton although $D=12$. Do not confuse this condition with having only one occupied residue; $f=1+X^{2/3}$ itself violates a hypothetical degree threshold of 1 from that weaker condition.

The companion exact diagnostic uses ordinary polynomial long division rather than residue projectors. It checks 9,309 finite candidate divisors over $\mathbb F_2,\mathbb F_3,\mathbb F_5,\mathbb F_7$, with exponents drawn from appropriately scaled monoid grids, and 20 degree-threshold equality instances. It is a finite diagnostic, not a substitute for the proof.
