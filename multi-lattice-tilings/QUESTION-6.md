# Nonnegative common tiling functions on the line: a linear obstruction


**中文摘要。** 答复 Kolountzakis–Papageorgiou 的第 6 问：非负函数若同时按 $N$ 个不同的、大小相近的周期铺砌实直线，支撑直径至少线性增长，不能沿用有符号函数的次线性构造。结论针对包含支撑的最短区间，不针对不连通支撑的总测度。文中同时量化了有符号次线性构造所需的相消。

**Keywords:** simultaneous lattice tiling, nonnegative common tiles, support diameter, Question 6, Kolountzakis–Papageorgiou, Logan zero count, Fourier transform, interpolation, Jensen's formula, signed cancellation.

## Answer and scope

**Kolountzakis–Papageorgiou, Question 6, has a negative answer.** If $a_1,\ldots,a_N$ are distinct positive periods and a nonzero nonnegative $f\in L^1(\mathbb R)$ tiles by each $a_j\mathbb Z$, then its essential-support diameter $D$ satisfies
$$
D\ge \frac{N}{2}\min_j a_j .
\tag{1}
$$
In particular, for periods uniformly comparable to 1 the diameter is $\Omega(N)$, so the nonnegative restriction is incompatible with the signed sublinear construction. Standard normalized convolution of the $N$ interval indicators gives an $O(N)$ upper bound in the same regime. The estimate concerns diameter (equivalently, the least length of a containing interval), **not Lebesgue measure of a possibly disconnected support**. The tiling levels need not be equal.

The original is M. N. Kolountzakis and E. Papageorgiou, *Functions Tiling with Several Lattices*, J. Fourier Anal. Appl. **28** (2022), article 68, [DOI](https://doi.org/10.1007/s00041-022-09962-2). [arXiv:2106.11701v2](https://arxiv.org/pdf/2106.11701v2#page=10), §2.3, p. 10, Question 6 is about nonnegativity in the first part of **Theorem 2.11**. The author's hosted earlier version [PDF](https://eigen-space.org/mk/ps/multisoft.pdf#page=9) numbers this statement **Theorem 2.9**. The source gives signed support length $O(N\log^{-\delta+o(1)}N)$, $\delta=0.086071\ldots>0$, for certain distinct one-dimensional lattices with volumes $\asymp1$. Here "volume" is the period $a_j$. Question 3, elsewhere in the article, uses support measure and is not answered by this note.

The precise estimate (1) is an application of an already established Fourier zero-count theorem, not a new zero-count theorem. We give in addition an elementary standalone negative answer that does not need that result and a bound on the amount of sign cancellation required for any signed solution.

## From tiling to Fourier zeros

Use $\widehat f(\xi)=\int_{\mathbb R}f(t)e^{-2\pi i \xi t}\,dt$. If $\sum_{k\in\mathbb Z}f(t+k a)=c_a$ for almost every $t$, then absolute integrability permits termwise integration over $[0,a)$ against $e^{-2\pi i mt/a}$. The left side unfolds to $\widehat f(m/a)$, and the right side is zero for every nonzero integer $m$. At $m=0$ it is $a c_a=\int f$. In particular the $N$ distinct positive frequencies $\lambda_j=a_j^{-1}$ and their negatives are zeros. More generally any finite list of distinct positive Fourier zeros with both signs available may be used in the estimates below. For a real $f$, the positive zeros automatically give the negatives. If $D=\infty$ the diameter statements hold trivially; otherwise translate its support into $[-D/2,D/2]$ without changing the zeros or integral.

## Sharp zero-count input and its consequence

B. F. Logan, *Extremal Problems for Positive-Definite Bandlimited Functions. III. The Maximum Number of Zeros in an Interval $[0,T]$*, SIAM J. Math. Anal. **14** (1983), 258–268, [DOI 10.1137/0514024](https://doi.org/10.1137/0514024), proves for a nonnegative probability measure on $[0,1]$ that the cosine transform $F(u)$ has at most $\lfloor 2T/\pi\rfloor$ zeros in $[0,T]$, counted with multiplicity. The statement is explicit in the publisher's abstract. Take the pushforward of $f(t)\,dt/\int f$ under $t\mapsto 2|t|/D$. Its cosine transform at $u=\pi D\lambda_j$ is $\operatorname{Re}\widehat f(\lambda_j)/\int f=0$. Therefore, at $\Lambda=\max\lambda_j$, we obtain $N\le\lfloor 2D\Lambda\rfloor$ and (1). As noted, $D=0$ cannot occur for nonzero $L^1$ and can be excluded immediately even for positive finite measures if there is a zero. One can also use the count of all distinct zeros in $(0,\Lambda]$.

For comparison, the constant $1/2$ in the zero-count consequence is best possible from only knowing $N$ distinct given positive frequencies at most $\Lambda$: convolve the probability measures $\tfrac12(\delta_{-1/(4\lambda_j)}+\delta_{1/(4\lambda_j)})$ for distinct $\lambda_j$ arbitrarily close to $\Lambda$. Its transform contains all factors $\cos(\pi \xi/(2\lambda_j))$ and its support diameter is $\sum_j(2\lambda_j)^{-1}$, arbitrarily close to $N/(2\Lambda)$. A nonnegative density follows by convolution with an arbitrarily short interval density, preserving those zeros. This example does **not** tile at all the original periods in general; sharpness is for the zero-information theorem only.

## Self-contained interpolation and signed cancellation

Let $m=\int f\ne0$ and $M=\|f\|_1$. For any chosen pairwise distinct positive $\lambda_1,\ldots,\lambda_N$ with $\widehat f(\pm\lambda_j)=0$, put $G=(\prod_j\lambda_j)^{1/N}$. For each $t\in[-D/2,D/2]$, use ordinary polynomial interpolation of the real function $x\mapsto\cos(2\pi tx)$ at the $2N$ nodes $\pm\lambda_j$, evaluated at $x=0$. The coefficients at evaluation are real constants depending only on the chosen frequencies. The classical error formula (or $2N$ applications of Rolle's theorem after subtracting a suitable multiple of $\prod_j(x^2-\lambda_j^2)$) gives
$$
\left|1-\sum_{\nu\in\{\pm\lambda_1,\ldots,\pm\lambda_N\}}
c_\nu\cos(2\pi t \nu)\right|
\le \frac{(\pi D)^{2N}}{(2N)!}\prod_j\lambda_j^2 .
$$
All cosines integrate against $f$ to zero since both Fourier signs vanish, even for complex $f$. Integrating the inequality gives
$$
\frac{M}{|m|}\ \ge\ \frac{(2N)!}{(\pi DG)^{2N}}.
\tag{2}
$$
In particular if $f$ is nonnegative then $M/|m|=1$, and (2) yields $D\ge ((2N)!)^{1/(2N)}/(\pi G)\ge 2N/(\pi e G)$. This proves the negative answer without any prior zero-count result and retains geometric-mean dependence.

An asymptotically stronger bound in the small-diameter regime follows from Jensen's formula, the same general tool used for other purposes in the original paper. For all $R\ge\Lambda$, define $F(z)=\widehat f(z)$ as an entire function. It obeys $|F(Re^{i\theta})|\le M \exp(\pi DR|\sin\theta|)$ and $F(0)=m\ne0$. The sum of Jensen terms from the $2N$ chosen zeros alone is $2\sum_j\log(R/\lambda_j)$ (endpoints via continuity). Average the majorant over a circle, using $\frac{1}{2\pi}\int_0^{2\pi}|\sin\theta|d\theta=2/\pi$, to get
$$
\log\frac{M}{|m|}\ \ge\ 2\sum_{j=1}^N\log\frac{R}{\lambda_j}-2DR.
$$
Hence if $N/D\ge\Lambda$, choose $R=N/D$ to obtain
$$
\frac{M}{|m|}\ \ge\ \left(\frac{N}{eDG}\right)^{2N}.
\tag{3}
$$
For periods uniformly comparable to 1 and $D=o(N)$ this means $\log(M/|m|)/N\to\infty$. At the original paper's diameter scale, $\log(M/|m|)\ge (2\delta-o(1))N\log\log N$. In the nonnegative case one can also choose $R=eG$ if this exceeds $\Lambda$, or $R=e\Lambda$ unconditionally, giving respectively $D\ge N/(eG)$ or $N/(e\Lambda)$. Equations (2)–(3) are necessary estimates, not constructions or assertions of best constants for signed tiling.

For a matching $O(N)$ upper bound in the nonnegative case, take $f=\ast_j a_j^{-1}\mathbf 1_{[0,a_j)}$. It has integral 1, support diameter $\sum_j a_j$, and tiles by every $a_j\mathbb Z$ at its necessarily differing level $1/a_j$; apply the periodization identity for the corresponding factor and integrate the other factors. In the special case of pairwise irrational period ratios, Jensen itself shows that even signed $f$ with nonzero mean has $D\ge\sum_j a_j$: insert all disjoint positive frequencies $k/a_j$ and negatives into the circle bound, use $\sum_{k\le a_jR}\log(a_jR/k)=a_jR+O(\log(2+a_jR))$, divide by $2R$ and send $R\to\infty$. The same elementary upper construction therefore attains the minimum diameter in this special case; this observation is of the standard entire-function type, not needed for Q6.

## Source boundary and search record

- [Logan's primary source](https://epubs.siam.org/doi/abs/10.1137/0514024) supplies the already-known exact finite zero count. A second upstream route is Obrechkoff's sector bound for nonnegative polynomials, as stated in [Eremenko–Fryntov, arXiv:1409.4849](https://arxiv.org/abs/1409.4849); mesh approximants to the finite measure and Hurwitz also imply the same inequality. We rely only on Logan for (1), and neither for the elementary proof.
- [Etkind–Lev, DOI 10.1112/plms.12570](https://doi.org/10.1112/plms.12570) treats two progressions and sharp *measure*-of-support results, not Q6's arbitrarily-many-periods positivity obstruction.
- [Kailing Lai, arXiv:2608.24879v2](https://arxiv.org/html/2608.24879v2) resolves the original paper's different **Q1** in dimensions $d\ge2$ by a nonnegative common tiling function for suitable unit-volume lattices with pairwise trivial intersections. It explicitly notes that dimension 1 has only one unit-volume lattice; that observation says nothing about Q6, which uses distinct periods comparable to 1.
- [Grebík–Kolountzakis, arXiv:2611.31136v1](https://arxiv.org/html/2611.31136v1) studies bounded *set* tiles for two equal-volume lattices, again not Q6.
- As of this check on 2026-12-14, targeted searches on the original title and question number, authors with "nonnegative", and authors with "Logan" did not yield a specific prior published application answering Q6. The cited underlying harmonic-analysis estimates are known and the novelty claim is restricted to the application and the quantified signed consequence, The analytic argument and versioned source comparison were checked independently.
