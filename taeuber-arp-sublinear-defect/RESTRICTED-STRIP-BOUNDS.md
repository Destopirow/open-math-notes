# Strip-capacity lower bounds for Mondrian-style partitions

Separate, independently checked [appendix](RESTRICTED-STRIP-AUDIT.md) to the [upper bound](PROOF.md). Thomas Garrison, Chris Seiler and Aliaksei Semchankau, arXiv:2609.01998v1, §2, provide O(n^(5/6)) for a square by distinct-width strips. A coauthor's public [MSE discussion](https://math.stackexchange.com/questions/2041189/mondrian-art-problem-upper-bound-for-defect/5149030) expects the exponent optimal up to logarithms for that strip construction; the same thread reports computational chevron-like layouts outside this model. No general Mondrian or hexagon lower bound is claimed. Targeted priority searches found this expectation, not a matching proof in the same scope; provisional.

## Model
Take one n×n square, or three separate n×n parallelogram coordinate canvases as in the main hexagon note. Each is decomposed into parallel full-height strips of integer widths, so each strip has dimensions w×n, and is divided along height into pieces of ordered dimensions (w,h) with positive integer h summing to n. Across all strips/canvases no two final pieces have the same unordered dimensions (and hence in particular never the same ordered dimensions). On one canvas require at least two final pieces. Write A=min wh and D=max wh−A; in triangular canvases the area defect counted in unit triangles is 2D. Bounds apply only to this specific full-height strip class, which contains the constructions in the upper papers but excludes nonstrip partitions/mixed chevrons. Full-height strips with different orientation within one canvas, crossing layouts, strips of different heights, and arbitrary convex polyiamonds cannot be put into this estimate by fiat.

Set t=A/n, d=D/n. A strip with k pieces satisfies
 kt≤w≤k(t+d), and D≥w(k−1)
since its k distinct integer heights span at least k−1. Long-run capacity calculations count widths as integers; they do not assume a uniform distribution of widths, or the upper construction's T choice. If D=0, k≥2 impossible, and all k=1 pieces have identical width and height, contrary to at least two distinct pieces. Assume henceforth D≥1.

For d<1/4, all k=1 widths lie in one interval [t,t+d], so there can be at most one such strip globally (identical widths and heights would repeat the piece). For three canvases the total width in k≥2 strips is ≥2n. For one canvas it is ≥n/2: if a k=1 strip of width w0≥n/2 existed, there must be another strip since there are at least two pieces; that other strip has k≥2 and its width ≥2t≥2(w0−d)>n−1/2, hence width≥n, impossible alongside w0. Denote the nontrivial strip total by V, always V≥n/2 in the stated regimes. Let K be largest number of pieces in a k≥2 strip; K≤n and from D≥w(k−1) and w≥kt we obtain D≥t K²/2. All nontrivial widths also satisfy w≤D.

## A. Globally distinct strip widths: Ω(n^(5/6)) without logarithm
If D≥n/16 the claim D≥n^(5/6)/16 is automatic. Otherwise d<1/16. Let W be the maximum width in a nontrivial strip. Since widths are globally distinct positive integers, n/2≤V≤W(W+1)/2≤W². If t<d, a strip of width W has k≥W/(t+d)>W/(2d), and k−1≥k/2; thus D≥W²/(4d)≥n/(8d), implying D²≥n²/8, a contradiction. Hence t≥d. Now W≤K(t+d)≤2 Kt, so n/2≤W²≤4K²t²≤8Dt, giving t≥n/(16D).

For each k there are at most kd+1 integer widths in [kt,k(t+d)], and their size is bounded above by 2kt. Counting the total permitted width over k (overlaps only overcount) yields
 V≤2t Σ_(k=2)^K (kd+1)k ≤2t(dK³+K²) ≤2^(5/2) d D^(3/2)/√t +4D.
As 4D<n/4, we get n/4≤2^(5/2)(D/n)D^(3/2)·4√(D/n)=2^(9/2)D³/n^(3/2), hence D≥2^(−13/6)n^(5/6), which in particular implies the stated 1/16 universal bound. This is Θ(n^(5/6)) on this restricted family when combined with its known square or new hex upper. No arbitrary Mondrian conclusion.

## B. Even with repeated strip widths: Ω(n^(5/6)/(log n)^(1/6))
A separate stronger-in-scope, weaker-number lower bound. Assume D<n^(5/6), otherwise trivial, and n is sufficiently large so d<1/4, D²(2+log D)≤n²/4 and 2D log n≤n/4. These follow uniformly from D<n^(5/6), and avoid any hidden sparse-subsequence assumption. Across all nontrivial strips of a fixed integer width w≤D, at most 1+D/w heights are available because heights must be distinct even across repeated strips of width w and wh lies in [A,A+D]. Summing gives at most D(2+log D) pieces in nontrivial strips. Their coordinate area nV≥n²/2 is bounded by (A+D)D(2+log D). Hence (t=A/n\ge n/(4D(2+\log D))).

For each (w,k) with k≥2, global distinctness shows the total width from that pair is at most (D+w)/k≤2D/k. For each k there are at most kd+1 possible integer widths, so
 V≤2D Σ_(k=2)^K (d+1/k) ≤2D(dK+log K).
Using K≤n and 2D log n≤n/4 yields (n/4\le2D d K\le2\sqrt2 D^{5/2}/(n\sqrt t)\le4\sqrt2 D³\sqrt{2+\log D}/n^{3/2}).
Thus (D\ge (16\sqrt2)^{-1/3} n^{5/6}/(2+\log n)^{1/6}) in the subcritical assumption, and the same asymptotic bound without it. Repetition therefore cannot improve the strip exponent, even though removing the logarithmic gap in unrestricted repeated-width strips is not established here. No computations used for either lower bound; inequalities give all n in A and all sufficiently large n in B.
