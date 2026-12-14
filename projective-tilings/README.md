# An aperiodic full-rank projective tiling in dimension six

**Theorem.** For every finite field $F$ of size $q>2$, $F^6$ has a unique-sum tiling by two sets of size $q^3$. Each set is a union of one-dimensional subspaces, spans $F^6$, and has no nonzero additive period.

**中文摘要。** 对任意元素数大于 2 的有限域，六维向量空间可以写成两个各含 $q^3$ 个点的集合的唯一和。两集合都由过原点的整条直线组成，都张成整个空间，而且都没有非零平移周期。Krotov 原来在六维只要求其中一个因子由整条直线组成；本稿给出与其循环因子配对的新构造。不讨论最小可能维数。

**Source and scope.** D. Krotov, [*Projective tilings and full-rank perfect codes*](https://arxiv.org/pdf/2207.00105v2), §3 immediately before Theorem 2, explicitly asks about full-rank projective tilings below dimension ten; the journal DOI is [10.1007/s10623-023-01256-y](https://doi.org/10.1007/s10623-023-01256-y). His Theorem 1 already constructs full-rank aperiodic **semiprojective** tilings from dimension six in even dimensions, meaning just one factor is required to be projective. The graph $V$ below is his cyclic graph from the proof of Theorem 2, specialized to three coordinates. That paper's modifications of its other factor require at least five coordinates per half; our other factor $U$ is different. For prime fields, “projective” here is equivalent to being a Z-subset in S. Szabó, [*Full-rank factorings of elementary p-groups by Z-subsets*](https://doi.org/10.1016/j.indag.2012.11.002), where the general odd-prime construction is in dimension twelve. We do not claim nonexistence for dimensions below six over general fields.


## The two graphs

Use coordinates $(a,b,c,u,v,w)$ in $F^3\times F^3$, and write $[P]$ for the indicator of condition $P$, with values in $F$. Fix $\alpha,\gamma,\delta\in F\setminus\{0,1\}$; one may take all three equal. Define
$$
\begin{aligned}
G(a,b,c)&=(b+\alpha a[b=0],\,c+\gamma b[c\ne0],\,\delta c[a\ne0]),\\
J(u,v,w)&=(u[v=0],\,v[w=0],\,w[u=0]),\\
U&=\{(x,G(x)):x\in F^3\},\qquad V=\{(J(y),y):y\in F^3\}.
\end{aligned}
$$
These scalar-homogeneous graphs are projective and each has $q^3$ points.

## Unique recovery of the summands

Write a target as $(A,B,C,P,Q,R)$. For a proposed input $(a,b,c)$ of $G$, the other graph's input is forced:
$$
u=P-b-\alpha a[b=0],\qquad
v=Q-c-\gamma b[c\ne0],\qquad
w=R-\delta c[a\ne0].
\tag{1}
$$
The outstanding equations are
$$
A=a+u[v=0],\qquad B=b+v[w=0],\qquad C=c+w[u=0].
\tag{2}
$$
Every solution belongs to one of the following two disjoint branches.

**Candidate Z (the $w=0$ branch).** Take $c=C$ and solve $B=b+v$. By (1) this uniquely gives
$$
b_Z=\frac{B-Q+C}{1-\gamma[C\ne0]},\qquad
v_Z=Q-C-\gamma b_Z[C\ne0].
$$
Then solve $A=a+u[v_Z=0]$ using (1): the coefficient of $a$ is $1-\alpha[b_Z=0][v_Z=0]\ne0$. This gives exactly one candidate, admissible precisely when its computed $w_Z=R-\delta C[a_Z\ne0]$ is zero.

**Candidate N (the $w\ne0$ branch).** Take $b=B$ and solve the first and third equations of (2), initially without checking $w\ne0$. If $b\ne0$, the value $u=P-b$ is fixed. If $b=0$, using the first equation and (1) yields
$$
(1-\alpha[v=0])u=P-\alpha A.
$$
Thus for fixed $b$, the first equation forces the zero status of $u$, regardless of the unknown $v$. If this status is zero, take $a=A$ and solve $C=c+w$, giving $c=(C-R)/(1-\delta[A\ne0])$. In this case these choices indeed give $u=0$ by (1) and the status decision. If the status is nonzero, take $c=C$, determine $v$ from (1), and solve the first equation for $a$ with the nonzero coefficient above, now at $b=B$. Its resulting $u$ is nonzero by the same status decision. This proves existence and uniqueness of N as a candidate. It is admissible precisely when its $w_N=R-\delta c_N[a_N\ne0]$ is nonzero.

To compare admissibility, tentatively take $b=B,\ c=C$ and solve the first equation for $a_*$. Its second vertical input is $v_*=Q-C-\gamma B[C\ne0]$, and
$$
v_Z=\frac{v_*}{1-\gamma[C\ne0]}.
$$
If both vanish, $B=b_Z+v_Z=b_Z$, so the first equation at Z and at the tentative point coincides. If neither vanishes, then both first equations just say $a=A$. In both cases $a_Z=a_*$, so $w_Z=w_*=R-\delta C[a_*\ne0]$. If $w_Z=0$, the tentative point also satisfies the third equation of (2), so it equals N by uniqueness, and $w_N=0$. Conversely, if $w_N=0$, the third equation at N forces $c_N=C$, so N equals the tentative point and $w_Z=0$. Hence $w_Z$ and $w_N$ vanish together. Exactly one candidate is admissible, proving unique addition.

## Full rank and aperiodicity

For each graph, subtract linear functions of its input coordinates from its three output coordinates. In $G$, this leaves the three functions $-\alpha a[b\ne0],\ \gamma b[c\ne0],\ \delta c[a\ne0]$. In $J$, it leaves $-u[v\ne0],\, -v[w\ne0],\, -w[u\ne0]$. For either graph any linear relation of all six coordinate functions, after this change, has zero input-coordinate coefficients by evaluation on each of the three input axes. Next take only the two input coordinates of one of the three indicated pairs nonzero. This kills the other two nonlinear functions and shows its corresponding coefficient is zero, for each pair. Both graphs therefore span $F^6$.

The same linear subtractions are realized by invertible linear maps on each graph's ambient space, so they preserve aperiodicity. For a nonlinear coordinate $s[t\ne0]$ with nonzero scalar coefficient, constant difference along input shift $(h,k)$ forces both zero. Indeed, if $k\ne0$, set $t=0$ and vary $s$; if $k=0$, compare $t=0$ to $t\ne0$ to obtain $h=0$. Apply this to all three coordinate functions in the changed graph. Every input shift is zero, and then the output shift of a period of that graph is also zero.

## Replay

`node check-projective-tiling-6.js` checks the construction in $F_3,F_4,F_5,F_7$, including all sums, ranks, scalar closures, and possible additive periods. The proof above applies to every $q>2$.

Developed with publicly accessible GPT-6.3 Astra. The proof and a separate difference-set test over $\mathbb F_4,\mathbb F_8,\mathbb F_9$ were independently checked; the short attached replay is supplementary, not a premise. Research note; not peer reviewed.

Keywords: Krotov, full-rank projective tiling, projective factorization, aperiodic tile, dimension six, finite fields, arXiv:2207.00105, 射影铺砌, 唯一分解, 六维.
