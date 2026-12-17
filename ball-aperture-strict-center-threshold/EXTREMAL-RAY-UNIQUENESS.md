# An extremal-ray uniqueness bound for truncated ball integration

Developed with AI assistance, and independently checked by a separate AI reviewer; not human peer reviewed.

Let a,M>0 and let f be a compactly supported distribution in R^n (n≥2). Define T_a f=1_{B_a}*f, where balls are centered at the origin and the aperture is a volume indicator. Only its restriction to the open ball B_M of centers is observed.

**Theorem.** If T_a f vanishes on B_M and f is not zero, its actual support radius r=max{|y|:y∈supp f} satisfies
M ≤ (2 floor(r/a)+1)a − r.                                       (1)
In particular, for support in closed B_R, the operator is injective if M>(floor(R/a)+1)a. No quantitative norm bound is asserted.

*Proof.* Take y=rθ in the support, with θ unit, choosing any θ when r=0. The hyperplane x·θ=r supports the support of f at y: it contains y, the support lies in x·θ≤r and every neighborhood of y meets the opposite open half-space. The classical exterior-conormal analytic support theorem puts both (y,θ) and (y,−θ) in WF_A(f). This uses Hörmander, *Analysis of Linear Partial Differential Operators I*, Thm. 8.5.6′, also stated in his [1993 paper, §1, Definition 1.1 and (1.2)](https://www.numdam.org/item/AIF_1993__43_5_1223_0/). It does not require any smoothness of the boundary of the actual support.

Write r=ja+s, j=floor(r/a), 0≤s<a. For i=0,…,j+1 set
y_i=(r−2ia)θ,   c_i=(r−(2i+1)a)θ   (c_i only for i≤j).
The exterior input y_{j+1} is strictly outside the support ball: its axial coordinate is −r−2(a−s). For each c_i the two possible input phases over the output covector ±θ are precisely y_i and y_{i+1}, with the same covector sign. For i=0,…,j, the largest |c_i| is attained at c_j and equals (j+1)a−s=(2j+1)a−r. Indeed a linear sequence has maximal absolute value at an end, and |r−a|≤(j+1)a−s (for j≥1 the gap is 2(a−s); for j=0 the same center appears at both ends).

Suppose M>(2j+1)a−r. All centers c_i are strictly inside the measured ball. Analytic regularity propagates from y_{j+1} to y_0 at each sign: when one possible input phase is analytically regular and the measured sum is zero near c_i, elliptic analytic microlocal inversion of the other branch gives regularity there. To see that this applies to the volume indicator, its kernel is H(a²−|x−y|²), with analytic phase τ(a²−|x−y|²), nonzero order −1 amplitude 1/(iτ) at high phase frequency and two graph branches. Both twisted covectors equal −2τ(x−y). In each step take a spatial cutoff equal to 1 near the input to be recovered, supported near it and disjoint from its mate. The residual is analytic at the output covector by the analytic wavefront kernel theorem: it vanishes near that selected input, is unchanged near the regular mate, and all cutoff transitions project elsewhere. The selected branch then meets the analytic FIO hypotheses of [Busch, Theorem 3.1 and Corollary 3.2](https://arxiv.org/html/2505.08472v2#S3) (unique preimage there, graph projections and analytic elliptic symbol). This argument uses a spatial cutoff, not a smooth conic multiplier claimed to preserve analytic wavefront sets. Applying it finitely many times gives analytic regularity at both exterior conormals of y_0=y, a contradiction. Thus (1) holds. Finally (2j+1)a−r=(j+1)a−s≤(floor(R/a)+1)a for r≤R. ∎

## Separation from quantitative stability

In the same zero-extension model, the strict unpinned-chain construction gives smooth unit L² inputs with arbitrarily rapid decay in every finite data Sobolev norm when M is below
M_*=√[R²+(2 floor(R/a)+1)a²]      (for noninteger R/a).
For noninteger R/a, the difference M_*²−((floor(R/a)+1)a)² is R²−a² floor(R/a)²>0. Thus in the nonempty interval
(floor(R/a)+1)a < M < M_*
there is injectivity but no finite Sobolev loss can make inversion stable. At M=M_* the present theorem gives injectivity only, not any stability estimate. The universal sufficient condition in the theorem gives no new boundary classification for integer R/a. We do not assert that the lower end of the displayed interval is a general injectivity threshold.

## Prior work

* The exterior-conormal theorem is classical, as cited above. [Zhou–Quinto, Lemmas 3.2 and 3.6](https://doi.org/10.1090/conm/251/03890) already use analytic propagation between antipodes and along chains for **sphere-surface** transforms, in a two-radii support argument. Neither analytic propagation nor chain iteration is claimed new here. The specific new ingredient identified by this audit is selecting a maximal-support normal and counting its finite single-radius, interior-center chain for the **volume** aperture.
* [Agranovsky–Kuchment, arXiv:0905.1310v2, Theorems 1 and 3, eq. (1)](https://arxiv.org/pdf/0905.1310) concerns zero integrals over **spheres wholly outside** a prescribed set, with p≤2n/(n−1), and credits earlier Volchkov results. [Volchkov (1997), eq. (1) and Theorem 1](https://www.mathnet.ru/eng/sm255) assumes zero **volume** means at exterior centers. These do not give (1) for interior center data. No absolute priority claim is made.

Run `node audit-ball-aperture-extremal-ray.js` (no packages) for exact integer diagnostic checks of the center distances, including integer jumps.
