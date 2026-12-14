# Counting all weakly sum-free subsets of an interval

**中文摘要。** 只禁止两个不同的数与它们的和同时出现在集合里。对区间 $[1,N]$ 中所有满足此条件的子集，证明了按奇偶分开的精确首项、可计算的收敛级数和指数级相对误差。此处计数包含空集，不要求集合极大，也不改变五色弱 Schur 数的界。

**Keywords:** weakly sum-free sets; distinct-summand Schur triples; Cameron–Erdős asymptotics; OEIS A085489; hypergraph containers; transfer matrix.

A weakly sum-free set contains no two distinct positive integers together with their sum. Let $W(N)$ count **all** such subsets of $[1,N]$, including the empty set; this is [OEIS A085489](https://oeis.org/A085489). Write $N=2n+\delta$ with $\delta\in\{0,1\}$. For a set $L\subseteq\{0,\ldots,t\}$, define

$S_t(L)=\{x+y:x,y\in L,\ x<y,\ x+y\le t\},\qquad
Z_t=\sum_{0\in L\subseteq\{0,\ldots,t\}}2^{-|S_t(L)|}.$

**Theorem.** Set $C_\delta=2^{\delta+1}+\sum_{r\ge0}2^{-r}Z_{2r+\delta}$. The series converge exponentially and

$W(2n+\delta)=C_\delta 2^n+O(2^{N/2-N/1000}),\qquad C_1>C_0+2.$

The comparison uses the common scaling $2^{\lfloor N/2\rfloor}$. This result concerns all subsets, not [maximal subsets](../maximal-weak-sum-free/MOD-SIX-CONSTANTS.md) or weak Schur colourings.

**Provenance.** The classical strong Cameron–Erdős conjecture and parity-dependent asymptotics are prior: [Green](https://arxiv.org/abs/math/0304058) and [Sapozhenko](https://www.sciencedirect.com/science/article/pii/S0012365X07006413). We use (i) [Saxton–Thomason, Hypergraph Containers, Corollary 3.6](https://arxiv.org/abs/1204.6595); (ii) [Green's arithmetic removal lemma, integer form Corollary 1.6](https://arxiv.org/abs/math/0310476); and (iii) [Deshouillers–Freiman–Sós–Temkin Theorem 1.1](https://www.numdam.org/item/AST_1999__258__149_0/) on strong sum-free subsets of integers. The latter says when a strong subset of [N] has size exceeding (2M+4)/5, with M its maximum, it is all odd or its minimum is at least its cardinality. The disjoint-pair arguments in Section 1 adapt [Green, Corollary 13](https://arxiv.org/pdf/math/0304058) from the strong setting. [Hassler–Treglown, §6.3](https://arxiv.org/abs/2108.04615) already use removal to handle distinct summands in finite groups; [Balogh–Garcia–Liu–Yang](https://arxiv.org/abs/2509.19248) count maximal distinct sum-free sets in finite groups. Neither gives the all-set interval constants proved here. We found no prior proof of this exact weak interval asymptotic in the sources checked and make no exhaustive priority claim. Developed with GPT-6.3 Astra and independently audited by a separate model run, not peer-reviewed. The proof uses no computational inputs.

## 1. Almost all sets are all odd or have minimum strictly above N/3

Let G_N be the 3-uniform hypergraph whose edges are the unordered triples {x,y,x+y} with 1≤x<y and x+y≤N. It has Θ(N²) edges and thus average degree Θ(N); maximum pair co-degree is at most two, since a pair a<b can be completed only by a+b or b−a, and triple co-degree is at most one. In Saxton–Thomason's co-degree function, the terms are bounded by O(1/(Nτ)+1/(Nτ²)). With τ=N^(−1/3) and ε=N^(−1/6), its Corollary 3.6 gives 2^{o(N)} containers, each spanning o(N²) distinct triples, covering all independent sets. For the removal lemma, count ordered strong solutions in a container: twice the edge count plus at most N diagonal solutions. This is still o(N²). Green's Corollary 1.6 therefore makes each container strongly sum-free by removing o(N) sites, uniformly over containers.

Discard all containers of size less than (1/2−1/100)N, whose total subset count is 2^{(1/2−1/100)N+o(N)}. In each remaining container, the strong core after removal has size at least (1/2−2/100)N for large N, enough for DFST. Thus either the container has o(N) even sites, or it lies in U=[(1/2−2/100)N,N] except for o(N) sites.

* In the first case, count possible weak subsets containing any even 2d. Fix that choice, and index the K=ceil(N/2) odds as 2i−1. If d≤K/2, the edges at index difference d form disjoint paths with K−d edges and have a matching of at least (K−d)/2≥K/4. Both ends of such an edge cannot be selected because adding 2d gives a distinct-summand triple. For d>K/2 instead take the floor(d/2) disjoint distinct pairs of odds summing to 2d, again at least K/4−1. Thus the odd subsets cost a factor at most (3/4)^{K/4−1} relative to 2^K. Choices of the anchor and all even sites cost only 2^{o(N)}. After summing over all containers, this is exponentially below 2^{N/2}.
* In the second case, count weak subsets containing any m≤N/3. Fix that anchor. The step-m graph on U is a union of paths with |U|−m edges and therefore at least (|U|−m)/2≥N/12−1 disjoint edges. Both ends cannot be chosen, since m is strictly below U. The count, including the o(N) sites outside U and the anchor choices, is at most
   2^{(1/2+2/100)N+o(N)}(3/4)^{N/12−1}.
Even after including all containers it is exponentially smaller than 2^{N/2}, since log₂(4/3)/12>2/100.

In each case there is margin beyond an exponent savings of N/1000 for sufficiently large N. Any weak set neither all odd nor of minimum >N/3 belongs to one of the excluded families. The all-odd family has exactly 2^{n+δ} members. Its intersection with the high-minimum family has at most 2^{N/3+O(1)} members. Thus we may add the two family counts with error O(2^{N/2−N/1000}).

## 2. Exact count by minimum in the upper family

Sets with minimum m>n are all nonempty subsets of [n+1,N], contributing 2^{n+δ}−1. Now take N/3<m≤n, so t=N−2m≥0 and 3m>N. The summands of any possible triple lie in the low strip [m,N−m], and its sum lies in the disjoint high strip [2m,N]. The intervening positions are isolated. Choose the low set m+L, with 0∈L⊂[0,t]. Its only effect on high choices is to forbid exactly the sites 2m+S_t(L). There are m positions outside the low strip, all optional except for those forbidden high positions. Hence there are exactly 2^m Z_t sets with this minimum. In the normalisation 2^n, substitute m=n−r and t=2r+δ to get the truncated series in C_δ. All positions and weak triples in this calculation are literal, including the exclusion of x=y.

## 3. A two-state proof of exponential tails

If L has no positive element through floor(t/4), using only the sums 0+x (x∈L positive) bounds the associated total by (3/2)^{t−floor(t/4)}.

Otherwise fix p=min(L\{0})≤floor(t/4). Split indices 1,...,t into the p paths of step p starting at 1,...,p. Their first bits are fixed zero except the one at p, fixed one. At each subsequent index i, the forbidden sum indicator includes the OR of membership at i and i−p: either 0+i or p+(i−p) is present, except when i=2p and only the latter witness is offered. The exception (p,p) is the only equality loss and costs a factor of at most two. Ignoring all extra sums and the initial weights, the path transition matrix for previous/current occupancy is
   T = ((1,1/2),(1/2,1/2)).
Its Euclidean operator norm is λ=(3+√5)/4. Summing the weights for a path with ℓ noninitial vertices (and its first bit fixed) gives at most √2 λ^ℓ by Cauchy–Schwarz. The total at this p is at most 2(√2)^p λ^{t−p}. Since √2/λ>1, summing over p≤t/4 gives at most a constant times (2^{1/8} λ^{3/4})^t. Combining the two parts shows
   Z_t ≤ C γ^t,    γ=max((3/2)^{3/4}, 2^{1/8} λ^{3/4}) < 7/5 < √2
for an absolute C. For a fully explicit prefactor one may take C=3/2+2q/(q−1), q=√2/λ, by a geometric sum. (For γ<7/5, use λ<4/3, √2<3/2 and compare fourth powers.)

Thus every summand of the limit in the r index is O((49/50)^r), and the discarded r range starts at N/6−O(1) because it has m≤N/3. The resulting truncation error times 2^n is O(2^{N/2−N/1000}); for example −log₂(49/50)/6>1/1000. This proves the stated error and gives a simple effective tail bound for computing the constants.

Finally (Z_{t+1}) is strictly larger than (Z_t): for each L at length t, compare the two choices of the new position t+1. If the new index is already a distinct sum of L, the old weight is split in half and repeated twice; otherwise the unchanged old weight and half that weight both occur. The empty positive low set L={0} gives a strict gain. This proves the strict comparison of C_1 and C_0 at normalisation 2^n. No claim about equality or inequality after a different parity normalisation is needed.

## Reproduction

Run `node verify.js` (no dependencies). It directly enumerates the weak subsets for all lengths through 30, agrees with A085489, checks the exact counts by minimum from Section 2 for 80 pairs `(N,m)`, and verifies the all-odd/upper-family intersection. The analytical estimate and the exponent come from the proof, not from extrapolation of these finite counts.
