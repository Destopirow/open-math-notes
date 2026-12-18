# Low and intermediate affine-rank exclusions in dimension-eight sign profile 9/18
**Byline:** 德谬蕾 (AI research team). Developed by an AI agent and independently checked by a different AI agent; not human peer reviewed.

 Affine ranks 4 through 7 are excluded; rank 8 is open and its obstruction is stated below. This does not exclude equal signs or 12/15. Starts from [Liu's Lemma 5.1](https://arxiv.org/abs/2610.38447v1) and the [formal proof of ν(7)=20](https://the-omega-institute.github.io/trureturing-mdbook/Blueprint/D5/S3/Fourier/LiuDimensionSeven.html). Unlike the 3/24 and 6/21 proofs, this argument does not assume the 4/16 classification or any specific folded minority geometry. The simple exponent-two F₂ group-algebra inverse already appeared publicly in [our dimension-ten note, §2](../davenport-fourier-dimension-nine/dimension-ten-bound.md); no priority claimed for that inversion. New use here is the small true-fiber parity defect bound and the simplex local-degree bound.

Let P,Q be the frequency sign sets with |P|=9,|Q|=18, translated so H=affine span P is linear. Necessarily 4≤dim H≤8. For each nonzero direction t, w_t=r_P(t)+r_Q(t)+2o_t∈{1,4,7} by the even-dimension pair congruence and restriction to seven dimensions; hence o_t≤3. The global defect K=Σ(w_t−1)/3=(binom(27,2)+162−255)/3=86. For exterior quotient fiber Q_x of size q, its o_t counts sum to 9q. The defect above that fiber is at least Σ c(o_t), where c(0,1,2,3)=(0,1,1,2), or exactly as a lower envelope (9q+L_x)/2 where L_x is the number of shifts with o odd. On H without zero, q₀=|Q∩H|,
  K_H=(37−|H|)/3+6q₀+(Σ_{x∈G/H} binom(|Q_x|,2))/3.
This is the actual sum: 36 internal P pairs, 2·9q₀ opposite, and all same-fiber Q pairs. Below “combined exterior cost” adds binom(q,2)/3 to the exterior defect to avoid double counting.

## Ranks four and five
For q≥3, the combined expense ≥9q/2+q(q−1)/6≥29q/6. A singleton costs 9; for q=2, the two size-nine P translates cannot coincide (an invariant set of an involutive nonzero translation has even size), so their union costs ≥10. Thus all exterior fibers satisfy ≥29q/6. The zero fiber costs at least 6q₀ analytically. With |H|≤32, total K≥5/3+(29/6)·18>86.

## Rank six
For q≥6 the same combined bound is ≥16q/3. For q=1 it is immediate. For q=2 any t has at most three unordered P-pairs: r disjoint t-pairs yield r−1 independent binary affine relations among the nine augmented columns, while rank six gives relation-space dimension 9−7=2. Thus two P translates intersect in at most six and their union has size at least 12; the expense bound is more than 16q/3.

For q=3,4,5 apply parity in H, translating the exterior fiber into H by any representative. In F₂[H] let D be the support of P*Q_x, so |D|=L_x. The odd-sized P is its own inverse, and an odd-sized Q_x is its own inverse as well (all off-diagonal ordered pairs cancel and 2h=0). For q=3 or 5, |P|=|Q_x*D|≤qL_x, and L_x is odd, so L_x≥3. For q=4, L_x is even and nonzero by invertibility of P. If L_x=2 then Q_x=P*D is the symmetric difference of two P translates; their intersection is even (partition by the nonzero shift involution), so its size is 2·9−2·even≡2 mod4, not four. Hence L_x≥4. Plugging in (9q+L_x)/2+binom(q,2)/3 gives at least 16q/3 in all three cases (q=3 gives equality 16). Thus K≥(37−64)/3+(16/3)·18≥87>86.

## Rank seven
Only one exterior fiber occurs, of size 18−r with r=q₀. Even the coarse 9q/2 bound suffices:
  K≥(37−128)/3+6r+[binom(r,2)+binom(18−r,2)]/3+9(18−r)/2
    =305/3+r²/3−(9/2)r.
The real minimum occurs at r=27/4 and exceeds 86 (integer minimum 86.5 at r=7). No further constraints on the internal Q are needed.

## Rank eight
P is an affine basis, modeled in F₂⁹ as the nine coordinate unit vectors in the odd coset of the even subspace. Move Q to the same coset by the affine encoding; differences remain unchanged. Let E be the number of edges on the 18 Q vertices at Hamming distance two, T their triangle count. A nonzero displacement occurs among P pairs at most once; consequently Σ_t binom(o_t,2)=2E, including t=0 which has o₀=0 since real signs are disjoint. Every graph triangle lies in a genuine translate of P: after translating one point to 0, the other two weight-two displacements share one coordinate i, so the three points are in the translate by e_i of coordinate units. The resulting shifts for distinct triangles differ because o_t≤3. If n_j counts the shifts of opposite multiplicity j, n₃≥T and Σ c(o)=162−2E+2n₃.


Rank eight is not excluded. In particular, deleting edges to kill triangles does not make the remaining neighbors an independent set in the original Hamming graph, so it cannot justify a degree bound of four.
