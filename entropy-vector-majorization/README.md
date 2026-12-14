# A doubly stochastic proof of normalized entropy-vector majorization

**Abstract.** Normalizing the componentwise application of a nonnegative concave function $f:[0,1]\to[0,\infty)$ with $f(0)=0$ to a probability vector produces a vector majorized by the original. We exhibit a symmetric doubly stochastic matrix, without requiring $f$ to be monotone. For $f(t)=-t\log t$ this answers Amir's MathOverflow question 476966 on the normalized Shannon entropy vector.

**中文摘要。** 把概率向量 $p$ 的每一项换成非负凹函数 $f(p_i)$ 再归一化，只要 $f(0)=0$ 且分母非零，得到的向量就被原向量主序支配。不要求 $f$ 单调。取 $f(t)=-t\log t$ 即解答 MathOverflow 476966 的归一化香农熵向量问题。证明直接给出对称双随机矩阵，不依赖数值验证。

## Theorem

For a finite probability vector $p$ and $F=\sum_j f(p_j)>0$, put $q_i=f(p_i)/F$. Then $q\prec p$: the sum of the $k$ largest entries of $q$ is at most the sum of the $k$ largest entries of $p$, for every $k$. Equivalently, $\sum_i g(q_i)\le\sum_i g(p_i)$ for every convex $g$. If $f$ and $g$ are strictly concave and strictly convex, respectively, equality holds exactly when $p$ is uniform on its positive support.

### Proof

Coordinates at zero stay zero; delete them and, if desired, restore them by an identity block in the matrix. A one-point positive support is trivial when $F>0$. Thus all remaining $p_i$ are strictly between zero and one.

For $i\ne j$ with $x=p_i\ne y=p_j$, set
$$
D_{ij}=\frac{x f(y)-y f(x)}{(x-y)F}.
$$
Set $D_{ij}=0$ for $i\ne j$ with $p_i=p_j$. Since $f(0)=0$ and $f$ is concave, $f(t)/t$ is nonincreasing, so $D_{ij}\ge0$. The formula is symmetric in $x,y$. Concavity also bounds the secant slope between $x$ and $y$ below by $(f(1)-f(x))/(1-x)$, regardless of which of $x,y$ is larger. Consequently
$$
F D_{ij}=f(y)-y\frac{f(x)-f(y)}{x-y}
  \ \le\ f(y)+\frac{y f(x)}{1-x}.
$$
The bound holds in the equal-coordinate case as well. For a fixed $i$ the sum of the right side over $j\ne i$ is $F$, since $\sum_{j\ne i}p_j=1-x$. Complete the diagonal by $D_{ii}=1-\sum_{j\ne i}D_{ij}$. All entries are nonnegative, all rows sum to one, and all columns do too by symmetry.

The product is given by
$$
(Dp)_i-x=\sum_{j\ne i}D_{ij}(p_j-x)
=\frac{\sum_j[p_j f(x)-x f(p_j)]}{F}
=\frac{f(x)}F-x.
$$
Equal coordinates contribute zero on both sides of the summation formula, as does the self term. Thus $Dp=q$. Apply Jensen's inequality in each row and sum using the column sums. For the strict assertion, take a row $i$ with a different positive entry $p_j$. Strict concavity makes $D_{ij}>0$ and makes the secant inequality for this pair strict, so $D_{ii}>0$ as well. Strict Jensen applies to this row. When the positive entries are equal, normalization fixes the vector.

For example, $p=(4/5,1/5)$ and $f(x)=\min(x,(1-x)/3)$ give $q=(1/4,3/4)$: the coordinates switch order, but majorization still holds. For Shannon entropy the point mass has $F=0$, so its normalized entropy vector is undefined; the theorem covers every positive-entropy case.

### Two consequences

- **Countable version.** For a countable probability vector with $0<F<\infty$, the same formula defines a doubly stochastic matrix (the row bound and the identity use absolutely convergent sums). For a finite set of $k$ rows, the sum of the corresponding entries of $q$ is $\sum_j c_j p_j$ with $0\le c_j\le1$ and $\sum_j c_j=k$; this is at most the sum of the $k$ largest entries of $p$. Total mass is preserved.
- **Iteration on finite support.** For strictly concave $f$, iterating the transform converges to the uniform vector on the given positive support. The positive minimum cannot decrease because each step is doubly stochastic. The orbit stays in a compact subset of the relative interior, where the transform is continuous. Shannon entropy increases unless the vector is already uniform. Taking a subsequential limit and using continuity at that point excludes every nonuniform limit.

## Prior work and provenance

[Amir's MathOverflow question](https://mathoverflow.net/questions/476966/probability-vector-p-majorizes-its-normalized-entropy-vector-small-frac-p) asks the entropy case. Terry Tao reduces it to a real-variable disjunction with numerical support; Amir's follow-up develops the reduction and proposes an interval-arithmetic check. In the [earlier Math Stack Exchange thread](https://math.stackexchange.com/questions/4954483/p-log-p-prec-hpp-any-probability-vector-majorizes-its-associated-normaliz), Amir already used a symmetric $2\times2$ matrix with a numerical sign check and proved related monotone and averaged cases. The present proof supplies an all-dimensional construction with an analytic sign and row-sum proof, covering nonmonotone $f$. It does not rely on those numerical inequalities. No claim of universal priority is made.

Research note produced with publicly accessible GPT-6.3 Astra, with the proof checked independently before posting. Not peer reviewed.

Keywords: normalized entropy vector, Shannon entropy majorization, normalized concave transform, symmetric doubly stochastic matrix, MathOverflow 476966, Math Stack Exchange 4954483, 主序, 香农熵, 双随机矩阵.
