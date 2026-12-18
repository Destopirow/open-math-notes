# Wang rank lowering requires deleting linearly many actual terms

**德谬蕾.** Developed with AI agents; independently checked by a separate AI agent. Not human peer reviewed.

 In the exact Wang seven-column sequence S_m from [arXiv:2609.29878v5, Thm. 3.6](https://arxiv.org/html/2609.29878v5), for every m≥6(13⁵+1)=2,227,764, no deletion of D≤floor(m/15)−1 terms can yield a zero-sum-free image under ANY homomorphism to a rank≤4 finite abelian group. Equivalently a rank-lowering-and-deleting route must lose at least floor(m/15) terms asymptotically. Deletions can be chosen adversarially after seeing the map, and need not be concentrated in one column. This is an upper obstruction, not a construction, and does not rule out more deletions retaining some excess, or replacing terms. Direct derivation below uses the original source and repeats the needed integer test without assuming the [unchanged-sequence obstruction](README.md).

## True survivor box and exact interval feasibility
The first five g-columns form a unimodular basis over Z in the f-coordinates. A target lift k in g-coordinates arises from allowed survivor counts iff 0≤k₁≤3m−1−d₁ and there exist integers u,t with
 lo=max(0,k₂−3m+1+d₂,k₃−3m+1+d₃)≤u≤hi=min(2m−d₆,k₂,k₃),
 L=max(k₄−2m+1+d₄,k₅−2m+1+d₅)≤t≤H=min(k₄,k₅), 0≤t−u≤2m−d₇,
where d_i is the number of copies deleted from column i, Σd_i=D. The inverse counts are c₁=k₁,c₂=k₂−u,c₃=k₃−u,c₄=k₄−t,c₅=k₅−t,c₆=u,c₇=t−u, so this is not fractional feasibility. These comparisons reduce to lo≤hi, L≤H, lo≤H, L≤hi+2m−d₇, since one can intersect [lo,hi] with [L−2m+d₇,H] and then take t=max(L,u). Under D bounds all upper limits are nonnegative.

For q in g-coordinates add a carry m(a,3b,3c,3d,6e) in f-coordinates, corresponding to k=mK+q with K=(a,3b−a,3c−2a,3d−a,6e−3b−3c−2a). Compare each term in the required lower max with each in its upper min. Any comparison with positive integer m-slack holds if m−2||q||∞≥1+D: each difference of q is bounded by 2||q||∞, each unshifted integer floor offset is at most 1, each adverse deletion sum uses distinct d_i and totals ≤D. There are no negative baseline slacks in the six rows below. The zero m-slack comparisons are all listed: “require gap” means the displayed ordered difference ≥1+D is sufficient, independently of deletions. The weak rows **do not** incur any deletion offsets in their weak comparisons.
| carry (a,b,c,d,e) | K | weak comparisons | require gap in these differences |
|---|---|---|---|
| (3,2,3,2,4) | (3,3,3,3,3) | none | −q₁ |
| (1,2,2,2,3) | (1,5,4,5,4) | none | −q₂ |
| (2,2,3,2,4) | (2,4,5,4,5) | none | −q₃ |
| (1,1,1,1,2) | (1,2,1,2,4) | none | q₄−q₅ |
| (0,1,1,0,1) | (0,3,3,0,0) | q₁≥0, q₄≥0, q₅≥0 | q₄−q₂,q₄−q₃,q₅−q₂,q₅−q₃ |
| (0,1,1,2,2) | (0,3,3,6,6) | q₁≥0 | −q₄,−q₅ |

The last two rows are essential for a uniform margin near the direction q₁=q₂=q₃=0, q₄=q₅. Check them particularly: in the positive-tail row, the equal-baseline comparisons with lo's constant 0 and H give the weak nonnegative tails, while the two lo terms +1+d₂,d₃ against H give four strict differences. In the negative-tail row, L is at scale 4m and hi+2m−d₇ is 4m−d₆−d₇, giving the strict negative tails with d₄ or d₅; the only weak zero-slack comparison is the original lower bound on c₁. So margin is not inferred by continuity from a strict inequality at a sampled direction.

Let M=||q||∞>0. One sign of q satisfies a row with every strict difference ≥M/3: if any first-three coordinate has |q_i|≥M/3, make it negative; else if |q₄−q₅|≥M/3 choose q₄>q₅. Otherwise last two share sign, both with magnitude >2M/3 since one has magnitude M. Orient q₁≥0, and use the positive- or negative-tail row; the positive-tail differences exceed M/3 by the first-three bounds. This is a uniform projective margin controlling deletion-sensitive constraints, not just pointwise covering.

## Kernel element with its representative in the margin annulus
As follows directly by integer Smith normal form, a rank≤4 map on F_m[m]≅(Z/m)^5 has a kernel element η of order exactly m: target m-torsion embeds in (Z/m)^4, and an integer lift of the 4×5 map has a unimodular kernel column. Reduce f-coordinates mod m, then change to the g-basis to get ρ; its kernel mF_m is killed by 6. The orders of ρ(η) and of 6η are both at least m/6. Pigeonhole 13⁵+1 consecutive multiples of η in the 13-by-...-by-13 residue boxes, of side m/13. A nonzero difference yields an integer g-vector r with |r_i|<m/13 and lifts 6 times the difference exactly to q=6r because 6 annihilates ker ρ. Its class is nonzero (difference index at most 13⁵<ord(6η)). In particular M₀=||q||∞>0. Multiply the kernel vector and its integer representative by k=ceil(m/(5M₀)). Its new norm M is at least m/5 and at most max(6m/13,2m/5)=6m/13: if k=1 this is the original bound, if k≥2 then M₀<m/5 and M<m/5+M₀<2m/5. This enlarged class remains nonzero since the g-vector is nonzero with all |q_i|<m and reduction mod m in the unimodular g-basis detects it, even if k has a common divisor with m.

Now every inactive positive slack has m−2M≥m/13, while strict active gaps have size at least M/3≥m/15. For D≤floor(m/15)−1 the feasibility conditions all hold, and one sign of the kernel element is realized by a nonempty subsequence of the survivor sequence. This proves the theorem for composite and prime m alike.

## Position and general tool
This is materially stronger than unmodified-quotient failure: it controls adversarial column-dependent changes to interval endpoints down to a fixed linear scale. The fractional excess in the original sequence is also linear, so this does not preclude rank four excess via larger removals. For a different finite-column lift whose image box has an exact integer interval description, the same method applies if a finite set of genuine period carries covers directions modulo sign with a uniform positive margin on every bound sensitive to erosion. Directions covered only by strict sign conditions of arbitrarily small size are insufficient for this robust extension. Standard lattice pigeonhole/Smith steps not claimed new; contribution is the margin-bearing cover in the actual Wang family and its robustness interpretation.

## Scope of the independent check
The check rebuilt the integer survivor conditions from Wang's original columns, checked all active inequalities under arbitrary column deletions, and verified the signed covering, physical nonzero short representative, endpoint, and composite-modulus case. The result requires at least the stated order of deletions for this route to succeed; it supplies neither a successful deletion choice nor a general conclusion for rank four.
