# An 11-to-44 signed spread construction for binary Fourier sparsity

**Historical note:** The [subsequent exact dimension-nine result](../four-role-parity-adjoint/fourteen-width-terminal/README.md) now gives ν(9)=44 and ranks 31,32,33 values 40,41,42. The earlier proof below retains its original scope.

Let $\nu(d)$ be the least full Fourier support of a function $\mathbb F_2^d\to\mathbb F_3$ whose only zero is the origin, as in [Chao Liu, arXiv:2610.38447v1, §4](https://arxiv.org/pdf/2610.38447v1#page=10). The Fourier support includes the constant character.

**Result.** We construct a 44-term witness in dimension nine. Combining the construction with Liu's prior inequalities, before the separate [38-term exclusion](lower-bound.md), gives

$$
 \nu(9)\in\{38,41,44\},\qquad
 D(C_3\oplus C_2^r)=r+10\quad(34\le r\le36).
$$

In particular the Davenport values at ranks 34, 35, 36 are 44, 45, 46. This does not determine $\nu(9)$ exactly or assert the same Davenport formula at rank 33.

The base function is the dimension-five two-simplex function. The lifting idea is Liu's [Lemma B.3](https://arxiv.org/pdf/2610.38447v1#page=26), applied to a **signed** spectrum with a partition different from his application in Appendix B. A full proof of this use follows. The elementary two-simplex construction in dimension nine gives full support 47. The primary search did not identify an earlier 44 witness or a rank-34-to-36 computation. This is a scoped comparison, not a claim about all possible prior results.

## Signed lifting and the witness

For $i=0,\ldots,q$, let $T_i$ be disjoint sets of binary frequencies, with each frequency assigned a nonzero coefficient $a_s\in\mathbb F_3$. Write

$$
 U_i(x)=\sum_{s\in T_i} a_s(-1)^{s\cdot x}.
$$

Suppose every $U_i$ is nowhere zero and their sum has only the zero $x=0$. Let $q=2^j$ and use the $q+1$ lines $L_i$ through the origin of $\mathbb F_q^2$, viewed as $j$-dimensional binary spaces. Place coefficient $a_s$ at every frequency in $\{s\}\times L_i$ when $s\in T_i$. The new function on dual coordinates $(x,y)$ is

$$
 F(x,y)=\sum_i U_i(x)\sum_{z\in L_i}(-1)^{z\cdot y}.
$$

For $y=0$ it is $q\sum_i U_i(x)$. For $y\ne0$ there is exactly one $i$ with $y\in L_i^\perp$: two distinct lines span the whole binary space, so the annihilators only meet at zero, and together have $(q+1)(q-1)=q^2-1$ nonzero vectors. In this case $F(x,y)=qU_i(x)\ne0$. The new support size is $q\sum_i |T_i|$. This is precisely the frequency-line argument, which does not need the coefficient signs to be equal.

For the base take $\mathbb F_2^2\oplus\mathbb F_2^3$ as the five-dimensional frequency space and let $X,Y$ be its coordinate spaces of respective sizes $4,8$. Assign coefficient $-1$ to the four points of $X$ (including zero), $+1$ to the seven points of $Y\setminus\{0\}$, and zero elsewhere. The character sum is

$$
 (-4)\mathbf1_{x=0}+8\mathbf1_{y=0}-1
 \equiv(1-\delta_0(x))+(1-\delta_0(y))\pmod3.
$$

It vanishes only at $(0,0)$. Partition into the four separate singleton points of $X$, plus the whole $Y\setminus\{0\}$. The first four character sums are signs; the last takes values 7 or $-1$, both nonzero in $\mathbb F_3$. These are the five pieces needed for $q=4$, and the lifting gives dimension $5+4=9$ and support $4(4+7)=44$. The origin remains a supported frequency, so the witness itself has 43 nonconstant terms.

## Numerical deductions

For any admissible $f$ in dimension $d$ we have $f^2=1-\delta_0$, hence its full support size $n$ satisfies $n\equiv1-(-1)^d\bmod3$ by comparing constant Fourier coefficients. Comparing nonconstant coefficients shows that every nonzero direction is a sum of two distinct support points. If $d$ is odd, a uniquely represented direction must use a pair of opposite signs, since the sum of the products over unordered pairs in each direction is $-1$ in $\mathbb F_3$. With $P,Q$ the two sign counts, at most $PQ$ directions are uniquely represented and so

$$
 2(2^d-1)\le\binom n2+PQ\le\binom n2+\lfloor n^2/4\rfloor .
$$

These are Liu's signed pair inequalities. At $d=9$ and $n\le35$ the final right side is at most $595+306=901<1022$. Congruence then requires $n\ge38$, giving the initial three possibilities. The companion lower-bound proof excludes 38. At $d=10$, $\binom{45}{2}=990<1023$ shows $n\ge46$, then congruence gives $n\ge48$.

To see the Davenport bounds directly, each of the 43 nonconstant frequencies $s$ in the witness gives a binary coordinate $\ell_s(x)=s\cdot x$ and odd label $-2a_s$. The map $x\mapsto(\ell_s(x))_s$ is injective: a common nonzero orthogonal vector of the frequencies would be a second zero. Use the 43 coordinate unit vectors modulo its nine-dimensional image as the binary labels of a 43-term sequence. They span a quotient of dimension $43-9=34$. A nonempty selection with binary sum zero has selection vector in the image of a nonzero $x$; its odd sum is then the witness $F(x)$, because $F(0)=0$ and $(-1)^{\ell_s}=1-2\ell_s$ in $\mathbb F_3$. Thus the sequence is zero-sumfree. Add $r-34$ independent binary singleton labels if desired, giving $D(C_3\oplus C_2^r)\ge r+10$ for $r\ge34$.

Conversely, a zero-sumfree sequence of length $r+10$ has a binary selection kernel of dimension at least ten. On any ten-dimensional subspace of it the odd label-sum function has just one zero, while every binary coordinate contributes at most one nonconstant character. Its full support is at most $r+11$. If $r\le36$ this is at most 47, contradicting $\nu(10)\ge48$. This is Liu's kernel/Fourier transfer in the required direction.

The included tiny checker verifies the explicit 44 frequencies and all 512 values; no computer calculation is needed for the theorem.

## General explicit odd-dimensional family

Let $a\ge2$ be even, $q=2^a$, and let $b\ge1$ be odd. Use the same signed base, with all $q$ frequencies of $X=\mathbb F_2^a$ negative and those of $Y\setminus\{0\}$, $Y=\mathbb F_2^b$, positive. Their sum is $-q\delta_X+2^b\delta_Y-1$, which in $\mathbb F_3$ is the sum of the two nonzero indicators. The punctured odd-dimensional subspace is a nowhere-zero piece, and the $q$ negative singletons are the other pieces. The lift gives

$$
                        \nu(3a+b)\le 2^a(2^a+2^b-1).
$$

In particular, $b=a-1$ and $b=a+1$ give respectively $d=4a-1$ and $d=4a+1$. In each case the ordinary two-simplex construction in that target dimension uses $2^a(2^a+2^b)-1$ full terms, so the saving is $2^a-1$. At $a=2,b=1$ this gives an alternative to the already-known dimension-seven construction. Proposition 5.3 of Liu v1 gives the two-simplex benchmark; Appendix B applies its lift to an unsigned seed to produce high even dimensions, not these odd formulas. No large-dimensional exact Davenport value is claimed from this inequality.
