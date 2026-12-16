# The degenerate initial-ideal condition in GVD allowing substitution is redundant

## Statement and relationship to prior work

We answer Cummings–Da Silva, [arXiv:2612.22507v1, Question 2.18](https://arxiv.org/html/2612.22507v1#S2.SS2), affirmatively. Work over any field; no homogeneous, infinite-field, or perfect-field assumption is needed. In Definition 2.13 omit only condition (ii), retaining unmixedness of the input ideal and recursive membership of both contracted branches. The resulting class is unchanged. In every equal-radical step of the modified definition, C=N and I is the extension of N to the original ring. All quotients in this class are generically Gorenstein.

The original paper already obtains the generic-Gorenstein conclusion in its original recursive use of Lemma 3.10, obtains the nondegenerate height identity in Theorem 2.12(v), and proves the conditional equivalence between initial unmixedness and equal branch ideals in Lemma 2.15. Its Lemma 3.10 proof uses C=N in the equal-radical case. The new ingredient below is the rigidity argument that proves C=N without assuming condition (ii), making the simultaneous induction noncircular. For ordinary GVD with radical I, Klein–Rajchgot [Proposition 2.4](https://doi.org/10.1017/fms.2021.53) was already enough. No new result about graph toric ideals or glicci beyond the original scope is claimed.

## Setup

Write S=K[x₁,…,xₙ], R=S[y], and let C,N denote the contractions of the source's C_{y,I},N_{y,I} to S. Thus N⊆C and a step with positive exponent d gives
\[
 \operatorname{in}_y(I)=CR\cap(NR+(y^d))=NR+y^dCR.
\]
Here the initial form keeps the full coefficient of the highest power of y. In particular the degree-zero part gives N=I∩S: an initial form in degree zero is its own lift, and no positive-degree initial form contributes to degree zero. Put B=S/N, Q=C/N and J=I/NR⊂B[y]. Because NR⊂I, when lifting an element of J we can delete each term with coefficient in N. Consequently
\[
 \operatorname{in}_y(J)=y^dQ[y].
\]
The equations also follow by taking associated graded modules for the filtration by y-degree. For example, the k-th initial-form coefficient module of J is the image of the coefficient map J∩B[y]_{\le k}→B. For any coefficient-ring localization, its source localizes to J_loc∩B_loc[y]_{\le k} and its image is the localized coefficient module. This follows from exactness of localization applied to the intersection and image; equivalently, clear the denominator and any finitely many vanished high terms.

## Rigidity at an equal-radical step

Suppose that R/I and B have no embedded primes, B is generically Gorenstein, and \(\sqrt C=\sqrt N\). Let p be any minimal prime of B and A=B_p. It is an Artinian local Gorenstein ring. By the preceding localization observation, for \(Q_A=Q_p\) and \(J_A=J_p\), the initial ideal of \(J_A\) is \(y^dQ_A[y]\).

Each \(q\in Q_A\) has a unique lift of degree at most d,
\[
 g_q=qy^d+\sum_{j<d}h_j(q)y^j\ \in J_A.
\]
Existence follows from the degree-d coefficient image, and uniqueness from the vanishing of every lower-degree initial slice. In particular each \(h_j:Q_A\to A\) is A-linear, even when a scalar kills q. An Artinian local Gorenstein ring is injective as an A-module, so each h_j extends along \(Q_A\subseteq A\) and is multiplication by some \(b_j\in A\). This standard self-injectivity over an arbitrary residue field follows from Artinian local duality: the injective hull of the residue field has length \(\operatorname{length}A\); identifying the one-dimensional socle of A with the residue field and extending its inclusion into that hull gives an injection, since every nonzero ideal meets the socle, and then an isomorphism by length. See [Stacks, §47.6](https://stacks.math.columbia.edu/tag/08YW).

Set \(f=y^d+\sum_{j<d}b_jy^j\). Then \(J_A=fQ_A[y]\): containment of these multiples is given by the lifts, and in the other direction repeated cancellation of the top coefficient writes every \(J_A\) polynomial in this form, because every top coefficient that occurs is in \(Q_A\) and no nonzero remainder can have degree below d.

As \(\sqrt C=\sqrt N\), \(Q_A\) lies in the maximal ideal \(\mathfrak m_A\), which is nilpotent. Thus \(A[y]/J_A\) has unique minimal prime \(\mathfrak m_A[y]/J_A\). If \(0\ne q\in Q_A\), its constant class is nonzero since \(J_A\) has no nonzero element of degree below d. But \(f q=0\) in the quotient, and the monic \(f\) avoids that unique minimal prime. This is a zero divisor off all minimal primes, impossible since localizing \(R/I\) to \(A[y]/J_A\) leaves it without embedded associated primes. Hence \(Q_p=0\) for every minimal p. A Noetherian ring without embedded primes injects into the product of its minimal-prime localizations: a nonzero cyclic submodule has some associated prime, also associated to the ring, at which it survives. Therefore \(Q=0\). Now \(\operatorname{in}_y(J)=0\) forces \(J=0\), so \(I=NR\).

## The scaling degeneration does not lose generic components

Here is an explicit justification of the generic-Gorenstein transfer, to avoid relying on openness alone in an affine nonproper family. Put \(T=R/I\) and let \(F_eT\) be the image of polynomials of y-degree at most e, with \(F_{-1}=0\). The algebra
\[
 \mathcal A=\sum_{e\ge0}(F_eT)t^e\ \subseteq T[t]
\]
is generated over K by t, the images of the x-variables, and \(\bar y t\). Its quotient by t is \(\bigoplus_e F_eT/F_{e-1}T=R/\operatorname{in}_y(I)\), and after inverting t it is \(T[t,t^{-1}]\). Because it is a subring of \(T[t]\), t is regular. In fact it is torsion-free, and hence flat, over the PID K[t]; a nonzero scalar polynomial in t remains a nonzero divisor on \(T[t]\).

Assume T is equidimensional of dimension D and nonzero. Every minimal prime of \(\mathcal A\) avoids t and comes from a unique \(P\in\operatorname{Min}T\). Its quotient is the image of \(\mathcal A\) in the domain \((T/P)[t]\). Evaluation at t=0 there maps 1 to 1, so this component meets the special fiber. Its dimension is D+1, computed by its fraction field after inverting t. Every minimal prime over t in this component has height one by the principal ideal theorem, hence its closed subvariety has dimension D by the finite-type domain dimension formula. The special fiber is the finite union of these intersections. Thus it is equidimensional of dimension D and each generic component of \(\mathcal A\) has at least one generic point of the special fiber in its closure.

If the special fiber is generically Gorenstein, at such a special point the local ring of \(\mathcal A\) is Gorenstein by lifting through the regular element t. Localizing further to the generic point of the chosen component preserves Gorensteinness. The resulting local ring is
\[
 (T_P[t,t^{-1}])_{\mathfrak m_{T_P}[t,t^{-1}]}.
\]
It is a flat local extension of the Artinian \(T_P\) with residue field \(\kappa(P)(t)\). The socle commutes with this flat base change, since it is the kernel of multiplication by a generating list of \(\mathfrak m_{T_P}\). Its dimension over the residue field is unchanged. The dimension-one socle criterion descends Gorensteinness to \(T_P\). As P was arbitrary, T is generically Gorenstein. The commutative algebra facts on regular cuts, localizations and flat local extensions are also recorded in [Stacks, §47.21](https://stacks.math.columbia.edu/tag/0DW6); the affine dimension formula is [§10.113](https://stacks.math.columbia.edu/tag/02II).

## Simultaneous induction

Induct on the number of variables. The unit ideal is vacuous, and the zero ideal and ideals generated by powers of indeterminates have complete-intersection quotients. At a recursive step both contracted branches, by induction, are unmixed, generically Gorenstein and satisfy the original definition.

If C=S and N is proper, the initial ring is \(B[y]/(y^d)\). Its associated primes are exactly \(\mathfrak p+(y)\) for \(\mathfrak p\in\operatorname{Ass}B\), with the natural preimage convention. Indeed a prime annihilator contracts to an associated prime of the free B-module of rank d, and any annihilator p of a coefficient b gives the annihilator \(\mathfrak p+(y)\) of \(by^{d-1}\). Thus the initial quotient is unmixed. Its localization at a minimal prime is \(B_{\mathfrak p}[y]/(y^d)\), which is Artinian local with socle \(\operatorname{Soc}(B_{\mathfrak p})y^{d-1}\), hence is Gorenstein. The scaling argument transfers this to R/I. If N=S the input is the unit case already handled.

If C,N are proper with equal radical, apply rigidity using the induction hypothesis on N. Then \(I=\operatorname{in}_y(I)=NR\), giving (ii) and generic Gorensteinness. A polynomial extension localized at an extended minimal prime preserves the Artin socle dimension by the same flat-kernel argument.

Otherwise the step is nondegenerate. The special fiber is equidimensional by the scaling argument. All minimal primes of CR omit y, so all remain minimal in the intersection. Also some minimal prime p of N does not contain C, because the radicals are unequal; then \(\mathfrak p+(y)\) is minimal in the intersection. Since N is unmixed, all minimal primes of \(NR+(y^d)\) have the same height as this one, and none of them can strictly contain a minimal prime of CR, which also has the same height by equidimensionality. The two lists are incomparable and distinct (only one list contains y). At each minimal prime the other factor becomes the unit ideal. Generic Gorensteinness of the whole initial fiber now follows from the two branch computations just used, and transfers to R/I. No extra condition (ii) applies in this case.

The induction restores the original definition at every step, proving equivalence of the two classes. In Q2.18 the two branches have modified membership and the input is unmixed, so the local rigidity argument now applies directly to that given step and yields \(C_{y,I}=N_{y,I}\), indeed \(I=\operatorname{in}_y(I)=C_{y,I}=N_{y,I}\) as ideals of R.

## Scope of the hypotheses

The generically Gorenstein condition on B in the local lemma cannot simply be dropped, even for a complete-intersection input. For any d≥1 take \(I=(x^2,z+xy^d)\subset K[x,z,y]\). It has quotient \(K[x,y]/(x^2)\) and is in the original class using the z-step. For the particular y-step, \(N=(x,z)^2\), \(C=(x,z^2)\), and the radical of each branch is \((x,z)\). To verify the initial formula directly, \(xz,z^2\in I\); modulo N the radical squares to zero, so \(I/NR=(xy^d+z)\) has every polynomial multiple determined by its scalar residue polynomial in \(K[y]\). Its highest coefficient is a scalar multiple of x and its degree at least d. The ring \(S/N\) has a two-dimensional socle. The minimal monomial generators of N include y-degree analogues 1 and 2 in either possible elimination variable x or z, so Proposition 2.9 excludes both and N does not belong to the modified class. This is therefore **not** a counterexample to Question 2.18. For d=1, substituting \(z\mapsto z^2\) produces the source's Example 2.17(c); the example is included only to illustrate the hypothesis.

The original Example 2.17(b) instead gives two decomposable branch ideals but no unmixed input. Indeed at \((x,y)\) in the smaller ring (z invertible), their ideals become \((x,y^2)\) and \((x,y)\), respectively. This is already a local generically Gorenstein obstruction as in the proof and proves no such input exists. The proof is algebraic; finite examples are not used as proof of the theorem.
