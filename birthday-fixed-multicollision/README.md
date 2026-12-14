# An exact birthday bound at fixed k-fold coincidence probability

**Theorem.** Fix integers $k\ge3$ and $n\ge1$. Draw $n$ times independently from a common law on a standard Borel space. If its atoms have masses $p_i$, fix
$$
q=\sum_i p_i^k,
$$
the probability that $k$ designated draws all coincide. Among all such laws, the smallest probability that **some value appears at least $k$ times** is
$$
\Pr\!\left(\operatorname{Bin}(n,q^{1/k})\ge k\right).
$$
For $0<q<1$ and $n>k$, equality holds precisely for one atom of mass $q^{1/k}$ and a nonatomic remainder. Among countably discrete laws there is the same infimum but no attainment in this range. The same extremizing law or approximating sequence works at every fixed $n$.

**中文摘要。** 固定任意指定的 $k$ 次独立抽取全部相等的概率 $q$，问抽 $n$ 次后出现某个值至少 $k$ 次的最小概率。答案是二项分布尾概率：用成功率 $q^{1/k}$ 重复 $n$ 次，至少成功 $k$ 次。最优分布只有一个可能反复抽中的原子，其余概率分布在连续部分；纯离散分布可逼近但通常达不到。本文重点是 $k\ge3$，不讨论固定字母表的最优分布。

## Proof: merge a pair of atoms

Take two positive atomic masses $x,y$. Replace them by one atom of mass $s=(x^k+y^k)^{1/k}$ and nonatomic mass $x+y-s$, preserving the block mass and $q$. The labels of the draws falling in the block have the same joint law before and after the replacement. Condition on this set of labels and on the draws outside the block. The outside collision event is unchanged, and the fresh nonatomic values do not repeat or match outside values almost surely. It suffices to compare the block collision probabilities for each number $j$ of draws in it.

Normalize $u=x/(x+y)$, $v=y/(x+y)$ and $w=s/(x+y)$. Then $u+v=1$, $w^k=u^k+v^k$, and $\max(u,v)<w<1$. If $j<k$, both block probabilities are zero. If $j\ge2k-1$, a hit of multiplicity $k$ is certain for the two original atoms, but is not certain after the replacement. For $k\le j\le2k-2$, the two original events are disjoint. Writing $f_j(t)=\Pr(\operatorname{Bin}(j,t)\ge k)$, their total probability is $f_j(u)+f_j(v)$; the new one is $f_j(w)$. The beta integral for the binomial tail gives
$$
\frac{f_j(t)}{t^k}=k\binom jk\int_0^1 z^{k-1}(1-tz)^{j-k}\,dz .
$$
This is nonincreasing in $t$, strictly decreasing for $j>k$ on $(0,1)$. Applying it at $u,v,w$ and using $w^k=u^k+v^k$ proves $f_j(w)\le f_j(u)+f_j(v)$, strictly if $j>k$. The unconditional improvement is strict for $n>k$: the event that all $n$ draws fall in the changed block has positive probability and has no competing outside collision.

Iterate the merge on the first $r$ atoms, replacing them by an atom of mass $(\sum_{i\le r}p_i^k)^{1/k}$. The still-unmerged tail has mass tending to zero. For any fixed $n$, at most $n$ times that mass bounds the chance of any tail draw, so the resulting event probabilities converge to those of one atom of mass $q^{1/k}$ and nonatomic remainder. This proves the bound, and the strict improvement in the presence of two atoms proves the stated equality case.

For discrete sharpness, choose a heavy atom $b_m$ and $m$ light atoms of mass $(1-b_m)/m$. For large $m$ there is a $b_m\in[1/(m+1),1)$ with $b_m^k+(1-b_m)^k/m^{k-1}=q$, since the left side increases from $(m+1)^{1-k}$ to $1$ on that interval. Then $b_m\to q^{1/k}$, while the probability of a $k$-fold hit among the light atoms is at most $\binom nk/m^{k-1}$. When $n=k$, the probability is $q$ for every law; when $n<k$, it is zero. At $q=0$ there is only nonatomic mass (no feasible countably discrete law); at $q=1$ the law is a point mass.

## Scope and prior work

This extends the sharp-bound question behind [MathOverflow 257027](https://mathoverflow.net/questions/257027/birthday-inequality-for-non-uniform-distributions-for-fixed-collision-probabilit) from pair collisions to fixed $k$-draw coincidence. The qualitative pair question was already answered there; for $k=2$ the sharp numerical bound can also be obtained from [Rodin's fixed-mean-and-variance maximum-product theorem](https://arxiv.org/abs/1409.0162): apply it to the roots of the normalized derivative of $\prod_i(z-p_i)$ of degree $n$, whose normalized first two elementary symmetric sums are preserved, then let the alphabet grow. We do not claim new pair-case priority or a fixed-alphabet optimizer for $k\ge3$.

Earlier multiple-repeat literature includes [Camarri](https://statistics.berkeley.edu/tech-reports/524) and [Holst](https://doi.org/10.1002/rsa.3240060207), and unequal occupancy formulas and limits are considered by [Schulte-Geers](https://arxiv.org/abs/1402.5547). The event here is a **single value** receiving $k$ hits in iid draws, not a threshold on the cumulative number of pair collisions. No absolute priority is claimed.

Research note developed with publicly accessible GPT-6.3 Astra and independently proof-checked. Not peer reviewed.

Keywords: birthday problem, fixed collision probability, k-fold collision, occupancy, fixed power sum, one atom and dust, binomial tail, 生日碰撞, 固定幂和.
