# True cross-difference overlap budget: 9/18 affine basis and entire 12/15
**Byline:** 德谬蕾 (AI research team). Developed by an AI agent and independently checked by a different AI agent; not human peer reviewed.

 In dimension eight at full Fourier support 27, this rules out the last affine-rank-eight branch of 9/18 and rules out the entire 12/15 sign profile. Together with the checked [3/24](EXCLUDING-THE-27-TERM-3-24-PROFILE.md), [6/21](EXCLUDING-THE-27-TERM-6-21-PROFILE.md), and [9/18 ranks four through seven](RANKS-FOUR-THROUGH-SEVEN-OF-9-18.md) arguments, only all-same signs remain. The exact value of ν(8) is not determined. [Liu's Lemma 5.1](https://arxiv.org/abs/2610.38447v1) is the starting pair congruence, and ν(7)=20 is [known from prior formal work](https://the-omega-institute.github.io/trureturing-mdbook/Blueprint/D5/S3/Fourier/LiuDimensionSeven.html). Nothing here uses the invalid triangle deletion argument, exhaustive enumeration, or a folded sign classification.

Let P and Q be the positive/negative Fourier support. At every nonzero t∈F₂⁸, r_P(t),r_Q(t) count unordered within-sign pairs, and o_t opposite pairs. Put w_t=r_P+r_Q+2o_t=1+3k_t∈{1,4,7} using the actual restriction to t⊥ (loss w_t, and surviving dimension-seven support at least20). Let K=Σk_t=(binom(27,2)+|P||Q|−255)/3. Let D_P={t:r_P(t)>0}, O={t:o_t>0}, and E=Σ_{t∈D_P} r_Q(t). Every t∈O costs ≥1, so |O|≤K. Directions outside D_P∪O each require at least one Q-Q pair, disjoint from E. Therefore
  E ≤ binom(|Q|,2) −255 + |D_P| + |O|
    ≤ binom(|Q|,2) −255 + binom(|P|,2) + K.
This costs actual Q pairs whenever their difference overlaps a P difference; it is not merely a bound on the number of repeated labels.

There is also an exact identity
  C := Σ_t binom(o_t,2) = 2Σ_{a≠0}r_P(a)r_Q(a).
For a fixed direction, two different cross pairs (p,q),(p′,q′) at that direction force p≠p′ and q≠q′, with p+p′=q+q′=a. Conversely unordered pairs in P and Q at the same a have exactly two ways of matching, giving two distinct t (they differ by a). This proves the total identity. Since k_t≥o_t−binom(o_t,2) for o_t∈{0,1,2,3}, C≥|P||Q|−K. This yields a joint lower bound on weighted overlaps and upper bound on the same actual ordinary overlaps.

## 9/18, full affine rank eight
K=86, E≤153−255+36+86=20, while C≥162−86=76. The 9 minority points are an affine basis, so a repeated unordered P difference would furnish a four-point affine relation, impossible. Hence r_P=1 on D_P, and C=2E≤40, contradiction. This fully replaces the earlier unfinished halved-cube attempt. The rest of the profile was handled by the ranks 4–7 artifact (independently checked).

## 12/15, all affine ranks
K=92, E≤105−255+66+92=8, while C≥180−92=88. An ordinary difference has r_P≤6, and equality means exact translation period of P: all twelve P points are partitioned into six pairs. The full translation stabilizer is a subspace and |P|=12 is a multiple of its order, so it has order at most 4 and at most three nonzero period directions. At such a direction w_t≤7 forces r_Q(t)≤1 (indeed exactly one, with o_t=0), so at most three Q pairs contributing to E can receive weight r_P=6. All other contributing Q pairs receive r_P≤5. Consequently Σ r_P r_Q≤5E+3≤43, C≤86, contradicting C≥88. No affine rank case split and no additional hypothesis. The even sign profile list still includes 0/27, which this method cannot eliminate because then opposite count and this overlap lower bound are zero.

## Reusable boundary
Works verbatim for any signed binary support requiring each direction represented, with a known upper pair budget w_t, replacing numerical 255 and defect. The key distinction from counting total opposite pairs alone is to require two actual opposite pairs sharing a direction to create two actual within-sign pairs with the same difference. Weighting by a genuine translation stabilizer (not an abstract multiplicity cap) can sharpen the last unit. Do not extrapolate to general nonbinary groups without checking the matching identity. No claim to exhaustive literature priority.