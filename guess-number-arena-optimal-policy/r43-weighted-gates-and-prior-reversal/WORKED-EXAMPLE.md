# A tiny two-dimensional prior diagram inside a real game

On /11/20 ask green **8063475**, cut 6. Reply (4,0) gives 18 actual unit-mass names at b=5, with widths 1–4 fresh, including swap partners A=806142753 and B=806241753. Give A,B additional masses x,y∈[0,1]. These weights are analysis interventions, **not** a reweighting of the installed game. The unit prior scores 44 if fresh, 45 if paid.

| Added (x,y) | Fresh | Paid | Optimal first fee |
|---|---:|---:|---|
| (0,0) | 44 | 45 | paid |
| (1,0) or (0,1) | 48 | 47 | fresh |
| (1,1) | 50 | 50 | tie |
| (½,½) | 47 | 47 | tie |
| (0.8,0) or (0,0.8) | 47.2 | 46.6 | fresh |
| (0.4,0.4), their equally weighted mixture | 46.4 | 46.6 | paid |

**Proof on the continuum, not a grid fit.** Fix every action AND the terminal guess/zero completion of a physical policy. Its unnormalized value is an affine function of the prior, with each target coefficient its signed payoff; replay with all guesses frozen when comparing weights. The optimal constrained value maximizes such affine forms and is convex. Each corner has matching exhaustive upper and physical lower. For fresh triangulate the square along x=y; for paid, along x+y=1. A weighted sum of corner optima is an upper throughout each triangle. The following literal policy planes hit all vertices of their respective triangles, so give equality throughout:
* fresh: 44+4x+2y, 44+2x+4y;
* paid: 45+2x+2y, 44+3x+3y.

The coefficients come from explicit signed policies, not from differentiating rerouted terminal guesses. See records/prior.json for witness IDs and the matching physical policy reference in the evidence receipts. For x+y≤1 the fresh-minus-paid gap is 2max(x,y)−1. For x+y≥1 it is |x−y|. In particular, a membership count or total extra mass is not a sufficient statistic for the fee decision.

**An exact free-information price.** A fair latent orientation chooses which partner receives extra t, 0≤t≤1. With a symmetric binary hint of accuracy p∈[½,1], independent of the name conditional on orientation, the posterior unnormalized (x,y) is (pt,(1−p)t) or its transpose. Both have total mass 18+t; either hint gives the same optimal value. Relative to no hint, the expected gain in score per play is max(0,2pt−1)/(18+t). It is strictly positive only when 2pt>1 (at threshold the fees tie). Example: t=0.8 and p=0.75 gives gain 0.2/18.8=1/94. This is the value of *this specific free hint and chosen two-point family*, not general Shannon information or a new public oracle.

**All 18 single-bonus rays.** For each possible target i, add λ∈[0,1] to that one name. Native constrained solves at λ=0,½,1 and signed affine policies on each half prove the continuous values by the same chord rule. In original target ordering (1-based):
* i=1,6: F=44+3λ; P=45+2λ.
* i=2,7: F=44+4λ; P=45+2λ, switch at ½.
* i=3,4,5,8,9,10,11,13: F=44+3λ; P=45+3λ.
* i=12,14,16,18: F=44+2λ; P=45+3λ.
* i=15,17: F=max(44+2λ,43+4λ); P=45+3λ. The **fresh** kink at ½ is genuine even though paid remains the overall better choice on these two rays.

As always in this package, values before dividing by total mass are reported.


**Simultaneous perturbations in eight dimensions.** The signed vectors do more than solve isolated rays. On support I={2,3,4,6,11,12,16,18}, give any nonnegative bonuses zᵢ with ∑zᵢ≤1. The same single fresh policy ('2') and the same single paid policy ('1') each attain the optimum at the base AND at all eight singly doubled vertices. By convexity and the common affine lower, those two policies are jointly optimal within their own fee classes over this entire eight-dimensional simplex. The exact fee gap is
```
fresh − paid = −1 + 2z₂ + z₆ − z₁₂ − z₁₆ − z₁₈.
```
Changing z₃, z₄ or z₁₁ on this face changes the score but not which fee wins. A second eight-dimensional and two seven-dimensional faces, with labelled slope vectors for both classes, are in records/prior.json (bonusSimplexes). These are certified subsets, not a maximal description of all optimality regions or the full 18-dimensional prior space.

**A fee price on the two actual heads.** As a separate sensitivity experiment, charge an external score penalty c≥0 each time the second question is paid, without changing credit balances. Fix the first head and reoptimize all following questions. Scale by original integer prior mass. The exact net objectives follow directly from the 18 native reply rows:
```
134-name head: 353 + max(0,3−40c) + max(0,2−44c)
105-name head: 302 + max(0,2−32c) + max(0,1−18c)
```
For example, on the 134-name head the 44-mass reply drops its paid choice once c>1/22, while the 40-mass reply retains it until c>3/40. No scalar fee is assumed in the native game; at c=0 these are the actual 358/305. The formula makes no claim about the globally reoptimized first move.
