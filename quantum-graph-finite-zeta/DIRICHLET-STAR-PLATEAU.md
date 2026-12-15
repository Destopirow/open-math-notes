# A finite plateau in the optimal Dirichlet partition energy of a three-star

Research note, 2026-12-15. Developed by GPT-6.3 Astra and independently checked within this project; not peer-reviewed. Original conjecture: [Calc. Var. PDE 60, 61 (2021), DOI 10.1007/s00526-021-01966-y](https://link.springer.com/article/10.1007/s00526-021-01966-y), Definitions 2.8–2.12, §4 equations (4.2)–(4.3), §6.1 Conjecture 6.6(1),(2). The companion priority search records what was and was not located.

## Claim

Let G be the three-star with arm lengths 1, 1, c=3/4. Use standard/Kirchhoff conditions away from the cuts and Dirichlet conditions on all copies of the cut points. For k=2, write L_p for the original optimal energy: the infimum over exhaustive rigid partitions of the normalized p-mean of the two cluster ground eigenvalues, with maximum when p=∞. Put
```
κ = π/2,
λ₀ = κ²,
M = κ tan(cκ) = (π/2)(1+√2),
p* = (M−1)/2 ≈ 1.396118897937.
```
The function L_p is strictly increasing on (0,p*] and is exactly λ₀ on [p*,∞]. For every p≥p* a minimizer is the central cut separating one of the two unit arms; these are the only exhaustive rigid minimizers, up to swapping the equal arms and cluster labels. The two-arm cluster has disconnected interior after removal of its cut vertex. For every p<p* a cut a short distance into a unit arm improves strictly on this central partition.

Thus **(1)** is false: an exhaustive rigid minimax optimizer is not internally connected but attains the optimal energy at finite p=2, in fact for every p≥p*. **(2)** is false independently: the same minimax optimizer fails to attain the optimal energy at p=1, yet the optimum is constant on the nonempty interval [p*,∞]. This is a finite plateau, not merely convergence to the minimax value. The original paper in §6.1 confines p to [1,∞]; showing more for 0<p<1 is not needed to refute either part.

## All admissible exhaustive rigid bipartitions

In Definition 2.12, a rigid partition only cuts at separation points; internally connected means each support has connected interior after deletion of its intrinsic boundary in G. The two connected supports of any exhaustive bipartition here meet. They cannot have two distinct common points, because in a tree any connected support containing both points contains their unique connecting arc, which would then have positive edge interior in both clusters. Hence exactly one common point exists, and a rigid cut occurs only there. Cutting an edge interior produces its tip interval and the remainder. Cutting the degree-three center produces a one-arm cluster and a two-arm cluster; to keep the latter connected its two incidences are grouped at one cut copy. A leaf alone cannot be the cut point of two positive-length clusters. Artificial degree-two subdivisions add no other cases. At the center, the two-arm support minus the center consists of two disjoint arms with their outer endpoints; it is not internally connected even though its cluster before deleting the Dirichlet boundary is connected.

An interval with Dirichlet at its inner end and Neumann at its natural leaf has ground eigenvalue κ² divided by its squared length. At a central cut the D condition at the center decouples the two remaining arms for the eigenvalue computation; their min is attained on the longest remaining arm. Thus separating a unit arm at the center gives exactly (λ₀,λ₀). Any other cut separates a tip interval of length strictly less than 1 (unless it is the equal unit-arm swap) and gives that interval ground eigenvalue >λ₀. This proves the claimed minimax classification.

## Ground-state equation and small-cut test

For a cut distance a∈(0,1) from the center into a unit arm, put k=√λ_rem for the remaining cluster. The remainder is a three-star of lengths a,1,c with D at the a-tip and N at the other two tips. Normalize the center value as one. Its edge eigenfunctions for 0<k<κ are sin(k(a−x))/sin(ka) on the stub and cos(k(ℓ−x))/cos(kℓ) on ℓ=1,c. Their outward derivatives give
```
cot(ak) = tan k + tan(ck).
```
The left side decreases, the right side increases, and their difference goes from +∞ to −∞ as k traverses (0,κ); there is one solution. Any eigenfunction with k<κ has either a nonzero center value and satisfies that equation, or vanishes identically since none of sin(ka), cos k, cos(ck) vanish. The operator is positive (nonempty Dirichlet set in a connected graph), so the unique root is indeed the ground frequency.

Let d=κ−k and A=ak. The equation rearranges exactly to
```
sin(d−A) = tan(ck) sin A sin d.
```
At a=0, k=κ the derivative of (left minus right) with respect to k is −1. The implicit analytic branch thus satisfies d=O(a) and its first-order relation gives d=κa+O(a²). The second-order relation is d−A=tan(cκ) A d+O(a³). Substituting A=a(κ−d) yields
```
d = κa +(κ² tan(cκ)−κ)a²+O(a³),
k/κ = 1−a+(1−M)a²+O(a³).
```
The eigenvalue ratios of the isolated and remaining clusters are
```
u=(1−a)^−2=1+2a+3a²+O(a³),
v=(k/κ)^2=1−2a+(3−2M)a²+O(a³).
```
For fixed p>0, (u^p+v^p)/2=1+p(2p+1−M)a²+O(a³). The coefficient is negative for every p<p*. In particular p=1 strictly improves, since M>7/2>3 (use π>3 and √2>4/3). No asymptotic estimate is used for the opposite inequality at p*.

## Global lower bound at the exact critical exponent

Write q=M−1=2p*. Then q>5/2. For a cut into a unit arm, the exact equation also gives
```
T_k := tan(ck) = cot A−cot d ≥ 1/A−1/d,
```
since T_k>0 implies 0<A<d<π/2 and csc²s≥1/s² on [A,d]. Multiplication yields d−A≤T_kAd≤tan(cκ) aκ d. Substituting A=a(κ−d) gives d(1−q a)≤κa. For 0<a<1/(q+1) in particular,
```
k/κ ≥ (1−(q+1)a)/(1−qa) >0.
```
At p=p* the sum of powered eigenvalue ratios is therefore bounded below by
```
S(a)=(1−a)^−q + [(1−(q+1)a)/(1−qa)]^q.
```
Here S(0)=2 and S'(a)>0 in the indicated open range. To check the sign, differentiate; the derivative is positive precisely when
```
(1−qa)/(1−a) > (1−(q+1)a)^((q−1)/(q+1)).
```
Set x=(q+1)a∈(0,1) and b=1/(q+1)∈(0,1/2). The logarithms of the two sides are −∫_b^(1−b) g(s) ds and −(1−2b)∫_0^1 g(s) ds, respectively, where g(s)=x/(1−sx) is strictly convex. The mean of g on the inner symmetric interval [b,1−b] is strictly less than on [0,1]: g(1/2−t)+g(1/2+t) increases strictly for t>0, so its average on a shorter initial interval of t is strictly smaller. This proves the strict sign.

If a≥1/(q+1) lies on a unit arm, its isolated contribution alone is (1−a)^−q≥(1+1/q)^q>2 by strict Bernoulli for q>1. A cut into the shorter arm or separating that entire arm has isolated contribution at least (4/3)^q>(4/3)^(5/2)>2; the last inequality follows by squaring and comparing 1024>972. Thus every noncentral-minimax cut has p*-mean >λ₀, and power-mean monotonicity extends this strict comparison to all larger finite p. The max case was already checked.

For 0<p_1<p_2<p*, choose a minimizer at p_2. Existence follows either from KKLM Corollary 4.8 or directly from the finitely many cut families: eigenvalues are continuous as an interior cut tends to the center, where the remainder approaches the D-separated shorter and longer arms, and the isolated tip energy diverges as its length tends to zero. A minimizer's two eigenvalues cannot be equal: otherwise its maximum equals L_(p_2)<λ₀, in contradiction with minimax optimality. Strict power-mean inequality gives L_(p_1)<L_(p_2). At p_2=p* the already established comparison is strict below p*. We do not claim a formula for the minimizing interior cut location below p*.

## Verification

See the [independent proof audit](AUDIT-DIRICHLET-STAR-PLATEAU.md) and [prior-work comparison](DIRICHLET-STAR-PLATEAU-PRIORITY.md). The [author](verify-dirichlet-star-plateau.js) and [independent](audit-dirichlet-star-witness.js) scripts give separate exact rational checks on distinct p=1 cuts; run with Node.js, no packages. The proof of the plateau and its threshold does not depend on these scripts.
