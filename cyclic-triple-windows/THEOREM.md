# Universal bound and an exact test for extremal cyclic triple windows

## Scope and source

For a generating three-element subset $S$ of $\mathbb Z/m\mathbb Z$, let $R(S;m)$ be the least span (number of steps) of an arithmetic progression of unit common difference covering $S$, and let $M(m)$ be the maximum over such $S$. Let $p$ be the least prime factor of $m$. We prove
\[
M(m)\le \max\left\{m/p,\ \left\lfloor 2\sqrt{m/3}\right\rfloor\right\}.
\tag{1}
\]
This answers the main yes/no assertion of **Open Problem 4.1** of R. Kadlec, *Shortest Progression Windows for Three Residues in a Cyclic Group*, [hexagon:2611.01310v2, manuscript v2.2 dated 2026-12-01](https://hexagonmath.org/pdf/2611.01310v2#page=17). This is a Hexagon identifier, not the unrelated arXiv identifier of the same digits. We also give an explicit integer criterion and corresponding affine-orbit representatives in the remaining semiprime hexagonal window. The formula is not a simple closed form in the two primes.

Kadlec's Theorem 3.1 gives $M(m)\ge m/p$ for composite $m$ and his Theorem 3.4 gives the full result when $m$ is even. We cite these proved and Lean-verified upstream statements in their precise scopes (v2.2 §5, module `OrbitEquality2L.lean` and bridge `OrbitWindowsBridge.lean`). Below we give an elementary proof of the lower bound as well; we use the even upper bound from Theorem 3.4. The prime bound is classical (Lev) and is reproduced by the lattice minimum argument below. The new upper argument concerns odd composite $m$; it overlaps with the source's confirmed numerical range through 1000 but is not confined to it.

## 1. Lattice setup and visible translates of a short vector

Translate $S$ to $\{0,a,b\}$. Generation means $\gcd(a,b,m)=1$. Use the index-$m$ lattice
\[
L=\{(x,y)\in\mathbb Z^2:b x-a y\equiv0\pmod m\}
\]
and the norm $N(x,y)=\max(|x|,|y|,|x-y|)$. The map $(x,y)\mapsto b x-a y\bmod m$ is surjective. The vector $(x,y)\in L$ is congruent to $t(a,b)$ with $t$ a unit exactly when $\gcd(x,y,m)=1$: Bezout coefficients $\alpha a+\beta b\equiv1\pmod m$ show that $t=\alpha x+\beta y$ always works, and its being a unit is equivalent to visibility. Translating the three lifted locations $0,x,y$ by their minimum gives the minimal interval of those lifts, of length in steps $N(x,y)$; conversely every unit window yields such visible lifts after scaling and anchoring at one point of $S$. Thus $R(S;m)$ is the least norm of a visible lattice point. Permuting the three lifted positions and applying an overall sign are unimodular norm symmetries; in particular any ambient primitive vector $w$ can be put in the form $(a_0,b_0)$ with $0\le a_0\le b_0=N(w)$.

The norm unit ball is a hexagon of area 3 whose vertices are $(1,0),(1,1),(0,1)$ and their negatives. Minkowski gives a shortest nonzero $v\in L$ of norm $s\le 2\sqrt{m/3}$. Choose this $v$ primitive in $L$, which follows automatically from minimality. Write $v=g w$ with $w$ ambient primitive and $g>0$. The order of the residue $b w_x-a w_y$ in $\mathbb Z/m\mathbb Z$ equals $g$ (its smallest positive multiple in the lattice must be exactly $v$), so $g\mid m$. If $v$ is not visible, $g\ge p$. Complete it to a basis $(v,u)$ of $L$, choosing orientation with determinant $m$ when convenient. Then $|\det(w,u)|=m/g$.

For each prime $\ell\mid m$, reduction of $L$ modulo $\ell$ is a nonzero line, containing the nonzero vector $(a,b)$ modulo $\ell$. Therefore if $\ell\mid g$, the other basis vector $u$ is nonzero modulo $\ell$ and every $u+jv$ avoids $\ell$. If $\ell\nmid g$, the basis vector $v$ is nonzero on the line and exactly one residue class of integers $j\bmod\ell$ is forbidden. We call these latter primes missing primes. This treats every prime dividing $m$, regardless of multiplicity.

On the real line $u+t v$, the minimum norm is $m/s$: the maximum of $|\det(v,z)|$ over the norm unit ball is $s$ by inspecting its six vertices. At a minimizer $t_0$, the norm is at most $m/s+s|t-t_0|$ anywhere along the line.

## 2. Semiprimes

Write $m=pq$ with $p\le q$. Any invisible shortest vector has $g=p$ or $g=q$ (the option $pq$ is too long). We show in that case a visible vector of norm at most $q$.

If $N(w)=1$, use the norm symmetry $w=(0,1)$, choose the sign of $u$ to write $u=(m/g,t)$, and change $t$ by multiples of $g$. When $g=p<q$, choose $1\le t\le p$: this is below $q$, and the missing prime $q$ does not divide it. The norm is at most $q$. When $p=q$ there is no missing prime, since the other basis vector cannot also vanish modulo $p$, and $0\le t<p$ suffices. When $g=q>p$, the admissible range for norm at most $q$ is $p-q\le t\le q$. A representative $t$ in it which is divisible by $p$ can always be replaced by one which is not: if $t\le0$ take $t+q$, and if $t\ge p$ take $t-q$; both replacements lie in the interval in their respective cases. A representative in $0<t<p$ already works.

If $b_0=N(w)\ge2$, we must have $g=p<q$. Minkowski gives $q/p\ge 3b_0^2/4$. If $b_0\ge3$, choose one of two consecutive integers at distance at most 1 from the real minimum, avoiding the one forbidden residue modulo $q$. Its norm is at most $q/b_0+p b_0\le 7q/(3b_0)<q$. If $b_0=2$, ambient primitivity gives $w=(1,2)$ in the normalized chamber. Write $u=(x,q+2x)$ with $\det(w,u)=q$; its translates by $v$ increment $x$ by $p$. Norm at most $q$ is equivalent to $-q\le x\le0$, an interval of length $q/p\ge3$ in the integer-parameter variable. We again avoid the forbidden residue. This proves (1) for all semiprimes, as a visible shortest vector already has norm at most $\lfloor2\sqrt{m/3}\rfloor$.

## 3. Odd composites having at least three prime factors with multiplicity

Assume $p\ge3$ and $m\ge p^3$ in this sense, and write $T=m/p$, $B=m/p^2$. Only the invisible shortest vector case needs work. We show that the real parameter interval on which $N(u+t v)\le T$ has length at least
\[
U=\sqrt{3B}-\frac32 .
\tag{2}
\]
If $s\ge2p$, use the interval around $t_0$ of length $2m(s-p)/(p s^2)$ from §1. The function $(s-p)/s^2$ is nonincreasing on $[2p,\infty)$, so at $s\le2\sqrt{m/3}$ that length is at least $U$. If $p\le s<2p$, then $s=g$ and $N(w)=1$ (because $g\ge p$). Normalize $w=(0,1)$, write $u=(m/g,t')$ using either basis orientation, and change its second coordinate by $g t$. Since $m/g\le T$, the admissible interval for the second coordinate is $[m/g-T,T]$. The parameter length is $(2T-m/g)/g$. Put $c=g/p\in[1,2]$; this equals $B(2c-1)/c^2\ge3B/4\ge\sqrt{3B}-3/2$. The last inequality is $(\sqrt{3B}-2)^2/4+1/2\ge0$. This covers the middle range $p<s<2p$ as well as $s=p$.

Let $r$ denote the number of missing primes. An interval of real length at least a positive integer $D$ contains at least $D$ consecutive integers (even if endpoints are not used one can use a strictly larger length; our numeric bounds below are strict). We show $U$ large enough that some consecutive integer avoids all the forbidden classes from §1.

- For $r=0$ take $D=1$, since $B\ge p\ge3$. For $r=1$, at least two distinct primes divide $m$, so $m\ge p^2(p+2)$ and $U\ge\sqrt{15}-3/2>2$. Two consecutive integers avoid the sole bad residue. For $r=2$ there are at least three distinct primes in $m$ (some prime divides $g$), so $B\ge7$ and $U\ge\sqrt{21}-3/2>3$. Three consecutive integers are enough, as each odd missing prime excludes at most one.
- For $3\le r<p$, take $D=r+1$. There are $r+1$ distinct primes in $m$, so $B\ge p^{r-1}$ and $U\ge\sqrt3\,p-3/2>r+1$. Each missing prime is at least $p\ge D$, hence excludes at most one.
- If $r=3$ or $4$ and $r\ge p$, then $p=3$. The smallest products of $r+1$ distinct factors show $U\ge\sqrt{385}-3/2>6$ for $r=3$, and $U\ge\sqrt{5005}-3/2>9$ for $r=4$. Among six consecutive integers three missing primes cover at most $\lceil6/3\rceil+\lceil6/5\rceil+\lceil6/7\rceil=5$, and among nine consecutive integers four cover at most $\lceil9/3\rceil+\lceil9/5\rceil+\lceil9/7\rceil+\lceil9/11\rceil=8$.
- For $r\ge5$, take $D=3^r$. In any block of $D$ integers an inclusion-exclusion count of the allowed integers has main term $D\prod_{\ell\text{ missing}}(1-1/\ell)\ge2^r$ and error of absolute value less than $2^r-1$. Indeed for any nonempty subset of missing primes the simultaneous forbidden pattern is one residue class modulo their product and its size differs from $D$ divided by that product by less than one. To see that $U>3^r$, write $p_1=p,p_2,\ldots,p_{r+1}$ for successive primes starting at $p$. Then $3B\ge3 p_2 p_3\cdots p_{r+1}/p$. At $r=5$ the right side is at least $85085$ when $p=3$, and at least $138567$ when $p\ge5$ (use $p_2/p\ge1$ and $p_3,p_4,p_5,p_6\ge11,13,17,19$). Both square roots minus $3/2$ exceed $3^5$. Each subsequent factor in these uniform bounds is at least 19, with square root greater than 3, so the assertion continues for all $r\ge5$.

Thus a visible $u+jv$ with norm at most $m/p$ always exists in the invisible case. Together with §§1–2 and the verified even result this proves (1) for all $m\ge3$.

For a composite $m$ with $q=m/p$, the example $S=\{0,1,q\}$ is generating and has span $q$: unit step 1 attains the bound, and a pair of difference $q$ has cyclic distance at least $q$ after any unit scaling. In particular whenever $q\ge\lfloor 2\sqrt{m/3}\rfloor$, $M(m)=q$. In **any** case where $M(m)=q$, a generating triple is extremal if and only if it has a pair whose difference is a nonzero multiple of $q$. The forward implication uses the two occupied ends of a minimal unit window (trim if an end is unoccupied), while the converse uses that the distance of such a pair is at least $q$ after unit scaling. This does not assert that these triples belong to one affine orbit for arbitrary $p$; the single antipodal orbit when $p=2$ is the stronger specific theorem of Kadlec.

## 4. Exact arithmetic criterion and extremal affine orbits in the semiprime window

Let $m=pq$ with $p\le q<4p/3$, including prime squares, and put $R_0=\lfloor2\sqrt{m/3}\rfloor$. For each integer $q<r\le R_0$, run the following exact test:
\[
\exists\, a\in[1,r-1]\cap\mathbb Z,\quad \gcd(a,r)=1,\quad
y\in[0,r-1]\cap\mathbb Z,\quad ay\equiv m\pmod r,\quad
a(r-y)\ge r^2-m,\quad (r-a)y\ge r^2-m.
\tag{3}
\]
Each $a$ supplies a unique possible $y$. If none of these integers $r$ passes the test then $M(m)=q$ and the preceding pair-difference characterization applies. Otherwise $M(m)$ is the largest passing $r$, and the extremal affine orbits are exactly those represented by $\{0,a,r\}$ for this $r$ and its passing $a$'s. To deduplicate these representatives, normalize any of their ordered pairs with unit difference to $(0,1)$, and identify two triples if their lists of possible third elements intersect. This is a bounded integer formula and orbit description, rather than a closed form or complete list of deficit regimes.

**Proof.** An extremal with span $r>q$ cannot have an invisible shortest vector, by §2, hence $r$ is its shortest lattice norm. Its shortest vector $v$ is ambient primitive: its coordinate gcd divides $m$ by §1 and visibility forces the gcd to be 1. Normalize by the hexagonal symmetries to $v=(a,r)$, with $1\le a\le r-1$ and $\gcd(a,r)=1$; the excluded endpoints are ambient primitive only for $r=1$. As $v$ is visible, its associated set is affine-equivalent to $\{0,a,r\}$. Conversely this triple is generating and, since $v$ is ambient primitive, its lattice is precisely the index-$m$ congruence lattice $\det(v,z)\equiv0\bmod m$.

It remains to test whether this lattice has a point of norm less than $r$. Such a point $z$ cannot be parallel to $v$ (ambient primitivity), and $|\det(v,z)|\le r N(z)<r^2\le4m/3<2m$ by the hexagonal dual estimate from §1. Negate $z$ if needed to assume $\det(v,z)=m$. Write $z=(x,Y)$; then $x=(aY-m)/r$ and $Y$ is congruent to the unique $y$ in (3) modulo $r$. Since $q<r<2p$, the integer $r$ is coprime to $m$, so the residue $y$ is nonzero. With $\Delta=r^2-m>0$, the inequalities $N(z)<r$ become
\[
-\min(r,\Delta/a)<Y<\min(r,\Delta/(r-a)).
\]
Indeed $|Y|<r$ is immediate, the only additional possibly binding part of $|x|<r$ is $aY>-\Delta$, and the only additional possibly binding part of $|x-Y|<r$ is $(r-a)Y<\Delta$. The only representatives to try are $Y=y$ or $Y=y-r$. Excluding both is equivalent to the last two inequalities of (3), including equality because the shorter norm condition is strict. Conversely, a passing $a$ yields a visible vector of the least possible norm $r$ and hence the required span. Distinct integer representatives of affine orbits can be deduplicated as stated because $r$ is a unit modulo $m$ when $q<r\le R_0<2p\le 2q$.

An equivalent small-quadratic form of (3) is often useful. Set $d=|a-y|$ and $u=a+y-r$. The necessary and sufficient inequalities in (3), once the integer bounds and coprimality of the resulting $a,y$ are required, reduce to
\[
d(2r-d)+u^2\le4m-3r^2,\qquad
(r+u)^2\equiv4m+d^2\pmod{4r},\qquad r+u\equiv d\pmod2 ,
\]
with $\{a,y\}=\{(r+u-d)/2,(r+u+d)/2\}$. This follows from $4ay=(r+u)^2-d^2$ and
$\min(a(r-y),(r-a)y)=((r-d)^2-u^2)/4$. Near the hexagonal bound this enforces small $d$ and a narrowly bounded $u$, giving an explicit sharp-attainment test.

## Literature boundary

Kadlec's question reports the exact census up to 1000 and the verified even and centered-hexagonal realization theorems. Neither that census nor the centered-hexagonal result is used as evidence for (1). Lev's prime-modulus bounds and the prime hexagonal constant precede this work; the new claims are the composite upper proof and the explicit remaining semiprime arithmetic/orbit test. Searches on the exact title and Open Problem 4.1 found the question and its underlying known results but no prior answering publication as of 2026-12-14. The results above are mathematical proofs; any accompanying exact replay serves only as regression.
