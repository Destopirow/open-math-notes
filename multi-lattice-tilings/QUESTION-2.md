# Signed convolution tile factors can have a small common output


**中文摘要。** 若允许不具紧支撑的实值有符号可积因子，原论文第 2 问所设想的卷积支撑体积下界不成立。分数样条根可让多个铺砌因子的卷积回到同一个单位立方体；一维也有周期互异的反例。要求每个因子紧支撑时，一般情形不在本文结论之内。

**Keywords:** simultaneous lattice tiling, support volume, Kolountzakis–Papageorgiou Question 2, signed convolution, fractional B-splines, cyclotomic factors, unrestricted L1.

## Statement, scope, and sources

For real signed integrable factors without a compact-support requirement, the lower bound in **Kolountzakis–Papageorgiou, Question 2** is false. For each $d\ge 2$ and $N$, there are $N$ distinct full-rank unit-volume lattices and a single real signed integrable function $h$ tiling each of them at level 1, such that $h^{*N}=\mathbf 1_{[0,1)^d}$ almost everywhere. Thus the convolution's support volume can be 1. In dimension 1, the displayed $\Omega(N)$ volume bound is false even for $N$ distinct periods in $[1,2]$: the convolution can have support diameter $o(N)$. All these levels are nonzero. A version in every $d\ge2$ with distinct unit-volume lattices and commensurate diagonal bases is also given below.

The original problem is M. N. Kolountzakis and E. Papageorgiou, *Functions Tiling with Several Lattices*, J. Fourier Anal. Appl. **28** (2022), article 68, [DOI](https://doi.org/10.1007/s00041-022-09962-2), [arXiv:2106.11701v2](https://arxiv.org/pdf/2106.11701v2#page=7), §2.2, Question 2, referring to signed or complex factors in their equation (2.7). Their introductory definition of a tile is an a.e. periodization identity; §2.1 (2.2) introduces the convolution with arbitrary tiling factors and the question itself does not state that each factor is compactly supported. **We distinguish this literal signed $L^1$ scope from the possibly intended compact-factor question, which this counterexample does not answer.** Indeed, their earlier Theorem 2.1 proof applies the Tichmarsh support theorem for compactly supported factors. The examples below do not dispute that argument under its compactness hypothesis; they show that it cannot simply be extended to arbitrary $L^1$ factors even when the final convolution is compactly supported. If the authors intended compact factors throughout the question, the result here answers only the broader version.

The interval-root construction is the causal fractional B-spline of degree $\alpha=1/N-1$, in M. Unser and T. Blu, *Fractional Splines and Wavelets*, SIAM Rev. **42** (2000), 43–67, [DOI](https://doi.org/10.1137/S0036144598349435), [authors' PDF](https://bigwww.epfl.ch/publications/unser9901.pdf), §2, compare the convolution law and Fourier formula. We do not claim this fractional root is new. The proof below makes the $L^1$ range $0<\alpha+1<1$ self-contained without relying on any $L^2$ restriction; its application to the question, its unit-cube lattice example, and the cyclotomic extension for distinct periods are the present results.

## 1. An integrable root of an interval indicator

Use $\widehat u(\xi)=\int u(t)e^{-2\pi i t \xi}\,dt$. Given $\delta>0$, write
$$
B_\delta(\xi)=\frac{1-e^{-2\pi i \delta\xi}}{2\pi i\delta\xi},\qquad B_\delta(0)=1.
$$
This is the Fourier transform of $b_\delta=\delta^{-1}\mathbf 1_{[0,\delta)}$. Let $0<h<1$. For $\xi\ne0$ set
$$
H_{\delta,h}(\xi)=(1-e^{-2\pi i\delta\xi})^h(2\pi i\delta\xi)^{-h},\qquad H_{\delta,h}(0)=1.
$$
The first factor is defined by the absolutely converging binomial Taylor series on the closed disk in the variable $e^{-2\pi i\delta\xi}$. Indeed, for $0<h<1$, every nonconstant coefficient of $(1-z)^h$ is negative, and as $z\uparrow1$ their unsigned sum tends monotonically to 1; thus all coefficients are absolutely summable. The second factor uses $\arg(i\xi)=\operatorname{sgn}(\xi)\pi/2$. For an integer $N\ge2$, $H_{\delta,1/N}^N=B_\delta$ at every real $\xi$ including zero. The formula is conjugate-symmetric. Near zero it equals
$$
e^{-\pi i h\delta\xi}
\left(\frac{\sin(\pi\delta\xi)}{\pi\delta\xi}\right)^h
$$
using the smooth real positive power there, so it is smooth across zero.

To see $H_{\delta,h}$ is the Fourier transform of a real $L^1$ function, split it by an even smooth cutoff $\chi$ which is 1 near zero and supported in that smooth neighborhood. The $\chi H_{\delta,h}$ portion has Schwartz inverse transform. Decompose the smooth symbol $(1-\chi)(2\pi i\delta\xi)^{-h}$ into a compact transition part and a locally finite smooth annular dyadic decomposition. The annular terms are scaled versions of a fixed smooth function on $1/2\le|\xi|\le 2$, multiplied by $O(2^{-jh})$ at frequency $2^j$; rescaling does not change the inverse $L^1$ norm other than that coefficient. Their inverse transforms sum absolutely in $L^1$. Multiplying their symbol by the first factor $(1-e^{-2\pi i\delta\xi})^h$ just convolves that inverse with the discrete finite-variation measure from the binomial series. This proves the assertion including reality by conjugate symmetry. In particular the case $h=1/N$ gives a real $L^1$ convolution root of $b_\delta$. The Fourier uniqueness theorem identifies the convolution a.e.

For any lattice in Euclidean space an integrable function tiles at level $c$ exactly when its Fourier transform vanishes at all nonzero points of the dual lattice and its integral is $c$ times the covolume. To check this, the lattice periodization is an $L^1$ function on the quotient torus by Fubini applied to absolute values, and its Fourier coefficients come by unfolding a fundamental domain; uniqueness of Fourier coefficients on the torus completes the converse. Thus the Fourier roots in this note preserve every indicated tiling identity.

## 2. Distinct unit-volume lattices and a unit-cube output

For $N=1$ use the cube indicator itself. For $N\ge2$ take $\delta=1$, and tensor the root in all $d$ coordinates. Its transform is zero whenever any coordinate is a nonzero integer. For $d\ge2$ let $J$ be the $d$ by $d$ matrix with $J_{k,k+1}=1$ and all other entries zero. For each $t\in\mathbb R$, set $\Lambda_t=(I+tJ)\mathbb Z^d$. These matrices are unit upper triangular. The last nonzero integer coordinate of $(I+tJ)n$ stays a nonzero integer, so two points in $[0,1)^d$ cannot differ by a nonzero lattice vector; alternatively successive elimination from coordinate $d$ down to $1$ shows every coset is represented. Therefore $[0,1)^d$ is a fundamental domain for every $\Lambda_t$. One can also check directly that the first nonzero coordinate of $(I+tJ)^{-T}n$ equals the corresponding nonzero integer coordinate of $n$. The tensor root thus tiles by every $\Lambda_t$ at level 1, and its $N$-fold convolution is the cube indicator.

Choose distinct $t$ in $(0,1)$, which give distinct lattices since the $(1,2)$ entry of the change of basis is a nonzero number of absolute value less than 1. If all differences of the $t$'s are irrational, their pairwise intersections are exactly $\mathbb Z e_1$: compare last coordinates in $(I+sJ)n=(I+tJ)m$, then the penultimate coordinate implies the common last integer is zero; repeat upwards. We do not need this strengthening and do not claim pairwise trivial intersections. This same cube construction also shows for the original Question 5 that for $d\ge2$, without any algebraic restriction, support diameter cannot have a lower bound tending to infinity with the number of distinct lattices. An $N$-independent lower bound follows from covering a fundamental domain and isodiametry.

The factors can be made simultaneously smooth and bounded if desired: convolve each real $L^1$ factor with a common smooth compactly supported nonnegative probability density supported in a ball of radius $\varepsilon/N$. This keeps all tiling identities and puts the output inside the $\varepsilon$-neighborhood of the unit cube. The exact unit-cube identity in the preceding paragraph uses the unmodified factors.

## 3. Cyclotomic roots for distinct one-dimensional periods

Given positive integers $m_1,\ldots,m_N$ and a mesh $\delta>0$, define
$$
P(z)=\mathop{\mathrm{lcm}}_i (1+z+\cdots+z^{m_i-1})
=\prod_{\substack{q>1\\q\mid m_i\text{ for some }i}} \Phi_q(z)
=\sum_{k=0}^D p_k z^k.
$$
The lcm is monic. Each cyclotomic factor has real coefficients, constant 1 and positive value at 1. Write $P(z)=\prod_\omega(1-\omega z)$, where the $\omega$ are roots of unity other than 1, closed under conjugation. The normalized real signed step function
$$
F(t)=P(1)^{-1}\sum_{k=0}^D p_k b_\delta(t-k\delta)
$$
has integral 1 and support contained in $[0,(D+1)\delta]$. Its transform is $B_\delta(\xi)P(e^{-2\pi i\delta\xi})/P(1)$. Every nonzero $\xi\in (1/(\delta m_i))\mathbb Z$ is a zero: use $P$ if $\delta \xi$ is not an integer, and $B_\delta$ otherwise.

Moreover the signed common tile $F$ is an $N$-fold convolution of **identical integrable common tiles**. For $h=1/N$, multiply $H_{\delta,h}$ by
$$
A_h(\xi)=P(1)^{-h}\prod_\omega (1-\omega e^{-2\pi i\delta\xi})^h
$$
where each factor again uses its absolutely convergent binomial expansion. This finite product is still the Fourier transform of a finite signed real measure on the mesh $\delta\mathbb Z_{\ge0}$, by conjugate pairing. At $\xi=0$ the conjugate-pair factors multiply to the positive real power of their product, and the possible self-conjugate $\omega=-1$ contributes the positive $2^h$, so $A_h(0)=1$. Its $N$-th power is $P(e^{-2\pi i\delta\xi})/P(1)$. Together with §1 this yields a real $L^1$ factor whose Fourier zeros include those of $F$, so it tiles every $\delta m_i\mathbb Z$ at level $(\delta m_i)^{-1}$, and whose $N$-fold convolution is $F$.

Now fix $N$ and put $L=\mathrm{lcm}(N+1,\ldots,2N)$, $m_j=L/(N+j)$, and $\delta=2N/L$. The periods $a_j=\delta m_j=2N/(N+j)$ are distinct and in $[1,2)$. A root of $P$ is precisely a nontrivial $L$-th root represented as $e^{-2\pi i u/L}$ by a residue $u\bmod L$ that is divisible by some $N+j$. The residue $0$ is in all those progressions, hence
$$
D+1=\left|\bigcup_{n=N+1}^{2N} n\mathbb Z\bmod L\right|.
$$
Its ratio to $L$ is the density of integers divisible by a number in $(N,2N]$. This tends to zero by Erdős, with the quantitative bound $O((\log N)^{-\delta_0+o(1)})$ of Tenenbaum used in Kolountzakis–Papageorgiou v2 §2.3, (2.11), where $\delta_0=0.086071\ldots$. The diameter of $F$ is at most $\delta(D+1)=o(N)$, or $O(N(\log N)^{-\delta_0+o(1)})$ quantitatively. This establishes the negative answer in dimension 1 with genuinely distinct lattices. This also makes a finite step-function example of the original signed small-diameter construction; the extra point here is the factorization, not the existence of a signed common tile of that diameter.

If an equal-volume diagonal example is desired in $d\ge2$, pair the preceding $a_j$ with $a_j^{-1}$ as the two coordinate periods, and periods 1 thereafter. The reciprocals are integers $N+j$ on mesh $(2N)^{-1}$, so use the general construction of §3 on that mesh as well. Their $P$ divides the product of the geometric sums, hence the second output support diameter is $O(N)$; in the first coordinate it is $o(N)$. Tensor product of the respective factors gives all lattices $\operatorname{diag}(a_j,a_j^{-1},1,\ldots,1)\mathbb Z^d$ of volume 1, and output volume $o(N^2)$.

## 4. A contrast when the factors have moments

The counterexamples rely on unbounded factors; compact support implies opposing moment constraints. More precisely, suppose all the full-rank $\Lambda_i$ lie in one full-rank **superlattice** $\Gamma$, each of the $N$ tiling factors has finite absolute moments through order $N-1$ (compactness suffices), and every integral is nonzero. Then for their convolution $F$,
$$
|\{F\ne0\}|\ \ge\ \operatorname{vol}(\Gamma)\binom{N+d-1}{d}.
\tag{*}
$$
To prove this, for each multi-index $\alpha$ of total degree below $N$, $\partial^\alpha\widehat F$ vanishes at every $\Gamma^*\setminus\{0\}$: $\Gamma^*\subseteq\Lambda_i^*$ for each $i$, and the product rule leaves at least one undifferentiated factor. The moment assumption allows differentiation and absolute moment periodization of the convolution. For almost every $x$ in a fundamental domain $D_\Gamma$ all sums $\sum_{\gamma\in\Gamma}(x+\gamma)^\alpha F(x+\gamma)$ therefore equal $(\int t^\alpha F(t)\,dt)/\operatorname{vol}(\Gamma)$. Define the fixed linear functional $\ell(Q)=(\int Q(t)F(t)\,dt)/\operatorname{vol}(\Gamma)$ on polynomials of total degree at most $N-1$; it has $\ell(1)\ne0$.

If fewer than $\binom{N+d-1}{d}$ of the numbers $F(x+\gamma)$ are nonzero, record their index set $S\subset\Gamma$. For each such finite $S$ choose a nonzero polynomial $Q_S$ of total degree at most $N-1$ vanishing on $S$ by dimension. The moment equations would give $\ell(Q_S(\cdot-x))=0$. This is a nonzero polynomial in $x$ since its top homogeneous part is $\ell(1)Q_{S,\mathrm{top}}(-x)$. A countable union, over the finite sets $S$, of its zero sets is null. Thus almost every fiber has at least the asserted number of nonzero values, and integrating the fiber count proves (*). In particular this gives an order-$N^d$ lower bound for coinciding unit lattices with compact factors. It gives no uniform constant if the least common superlattice has very small volume; it does not resolve the arbitrary compact-factor question.

For the actual $N$-th roots above, the transform has a noninteger-order cusp at every simple real zero of the output transform when $N\ge2$. If they were compactly supported their transforms would be entire, and the $N$-th power would instead have zero multiplicities divisible by $N$. This is another way to see why compactness is essential to the distinction.

## Literature boundary

- Fractional B-spline roots of interval indicators and the semigroup property are established by Unser–Blu, cited above; no claim of priority is made for these ingredients.
- The small signed one-dimensional support scale and the Erdős–Tenenbaum input are already in the problem paper. The construction here supplies a signed common convolution root at that scale for distinct specified periods.
- Targeted searches for answers to the explicit Question 2 combining the problem title, author names, signed convolution, and fractional B-splines found the known ingredients but no specific prior response to this question. This is a search observation, not a proof of novelty.
- We keep the unchecked compact-factor question open in general, and separate the diameter results of the source's Theorem 2.1 and Questions 5–6 from Question 2's support-volume criterion.
