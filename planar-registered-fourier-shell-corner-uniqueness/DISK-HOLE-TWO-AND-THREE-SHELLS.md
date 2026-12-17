# Exact two-shell collisions and generic three-shell recovery for a disk-shaped hole

**Keywords:** Helmholtz inverse source problem; full complex Fourier shells; known exterior; circular cavity; Bessel functions; frequency selection.

## Abstract
For every two specified positive frequencies, one can find distinct radii of a circular hole with identical full complex Fourier shell data at those frequencies, even if its center and the enclosing disk are known. The enclosing disk must be large enough; the construction does not contradict small-radius inversion. At any fixed finite upper radius bound and with the first frequency fixed, almost every choice of two further frequencies gives a uniform Lipschitz inverse for the squared radius. In contrast, without a radius bound, for **every** fixed first pair there is a dense set of third frequencies admitting exact collisions. We prove the latter using collisions whose radius gap tends to one period of the lower frequency.

## 1. Model and results
For a planar open disk B with known center and radius and a known point c strictly inside B, the unit-density source is the indicator of B minus the closed disk of radius r centered at c, contained strictly in B. The observation at k>0 is the complete function of n∈S¹ given by the Fourier transform at kn, using the same physical coordinate frame at all frequencies. The far field in the homogeneous Helmholtz model differs from this Fourier restriction only by a known nonzero factor. The Fourier transform of the removed disk at kn is
```
(2π/k) r J₁(kr) exp(−ik n·c).
```
Therefore after subtracting the known outer-disk transform, every full shell supplies one real amplitude. Write F_k(t)=tJ₁(kt). A collapse of the vector of these amplitudes is an exact collision of the physical complex data, not a collision just of moduli.

**Theorem 1 (every two frequencies).** Let 0<k₁<k₂. There exist r_n<s_n tending to infinity such that F_{kᵢ}(r_n)=F_{kᵢ}(s_n) for i=1,2 and s_n−r_n→2π/k₁. In particular every sufficiently large enclosing disk, for a given center offset, can realize at least one such collision with one strictly convex analytic hole. Different hole radii give different areas, so the specimens are noncongruent. In a two-hole variant, swapping the radii between two known centers preserves both total area and total perimeter.

**Theorem 2 (three frequencies).** Fix k₁>0 and an upper radius bound 0<R<∞. Relative to the domain of positive pairwise distinct frequencies, the set of (k₂,k₃) for which there is a positive constant c_R with
```
|| (F_{kᵢ}(s)/kᵢ − F_{kᵢ}(r)/kᵢ)ᵢ₌₁³ ||₂ ≥ c_R |s²−r²|,
0 ≤ r,s ≤ R,
```
is open, dense and full measure. When a true hole is present one takes r>0; the endpoint zero in the inequality is the continuous disk-amplitude limit. Near zero the estimate yields Hölder recovery of r with exponent 1/2 rather than a uniform Lipschitz estimate for r. Without an upper radius bound, for every fixed k₁≠k₂ the set of k₃ admitting at least one collision with those two frequencies is dense in the positive real axis. This last statement does not classify the measure of the bad third-frequency set for each fixed pair.

For comparison, F_k′(t)=ktJ₀(kt) is positive up to the first positive zero j_{0,1} of J₀, so one frequency already identifies a known-center circular hole of radius in [0,j_{0,1}/k]. Theorem 1 does not apply uniformly within every fixed small enclosing disk.

## 2. Proof of Theorem 1
Set L=2π/k₁ and ψᵢ(t)=kᵢt−3π/4. For each fixed positive k, the classical large-argument Bessel expansion gives
```
F_k(t) = sqrt(2t/(π k)) [cos(kt−3π/4) − (3/(8kt)) sin(kt−3π/4) + O(t⁻²)].
```
We use it only for positive t tending to infinity. The corresponding derivative estimate follows from F_k′(t)=ktJ₀(kt).

### Noninteger ratio
Let c_n=(3π/4+nπ)/k₂ and anchor r=c_n−L/2, s=c_n+L/2. The leading cosines are equal in both rows: in row 1 the phases differ by 2π; in row 2 they are reflected around nπ. Divide row i of the difference F_{kᵢ}(s)−F_{kᵢ}(r) by sqrt(2c_n/(π kᵢ)). In fixed-size neighborhoods of the anchors the two rows are O(1/c_n) close in C¹ to their leading cosine differences. The gradient rows of the leading map at the anchors have the forms (u,−u), (v,v) up to signs, with |u|=k₁|sin ψ₁(r)| and |v|=k₂|sin(π k₂/k₁)|. The latter is nonzero at a fixed noninteger ratio. The first phase advances between anchors by πk₁/k₂∈(0,π), so infinitely many anchors have its sine bounded away from zero. The leading matrices on this subsequence are uniformly invertible.

For completeness, choose a fixed sufficiently small ball in increment coordinates around each such anchor. The derivatives of the normalized true maps vary there by at most a fixed second-derivative bound times the radius (use the Bessel recurrence for J₀′), while the true anchor residual tends to zero. The fixed-point map obtained by subtracting the residual multiplied by the inverse anchor derivative maps the ball into itself and contracts. Its exact root differs from the anchor by O(1/c_n). Both radii are large and their gap tends to L.

### Integer ratio
Let q=k₂/k₁∈{2,3,...}. Choose θ in a fixed compact subinterval of (0,π) and set r=(2πn+3π/4+θ)/k₁. Seek s=r+L+δ on the exact first amplitude level. Because sin θ stays positive, the first difference is strictly monotone in δ on a small scale around zero, with derivative bounded away from zero after normalization by sqrt(2r/(π k₁)). Its value at δ=0 is O(r⁻¹) by the displayed expansion. A uniform intermediate-value argument followed by the implicit-function theorem gives the unique continuous branch with δ=O(r⁻¹). Expanding on that branch gives
```
δ = (L/(2 k₁ r)) cot θ + O(r⁻²).
```
Indeed the leading cosine difference is (L/(2r))cos θ−k₁δ sin θ+O(r⁻²). The sine correction is itself O(r⁻¹), but its **difference** is O(r⁻²), since its phase repeats over L and δ=O(r⁻¹). The same cancellation applies in row 2, precisely because q is an integer. Put Ψ=qθ+(q−1)3π/4; the normalized second difference along the exact first level is
```
(L/(2r)) [cos Ψ − q cot θ sin Ψ] + O(r⁻²).
```
Choose the compact θ interval between two consecutive interior values at which Ψ is an integer multiple of π. Such values exist for q≥3 by interval length, and for q=2 take Ψ=π and 2π. At the endpoints the bracket equals +1 and −1 in some order. For all sufficiently large n the true second difference has opposite signs at the endpoints and therefore an exact zero between them. At that zero the gap is L+O(r⁻¹), as required. The integer case uses the first correction from the sqrt(t) amplitude; the noninteger transversality argument does not extend to it.

For the equal-area variant, choose two disjoint hole centers c,d inside a sufficiently large known disk with center o, with separation >2max(r,s) and |o−c|≠|o−d|. Swapping r and s at these centers preserves both full shells term by term and preserves the geometric totals. Any congruence fixes o and permutes the centers, but the unequal distances rule out swapping; holding the centers fixed cannot preserve the unequal local radii.

## 3. Proof of Theorem 2
### Generic stable recovery on compact radius sets
In squared-radius coordinates define T(k,a)=sqrt(a) J₁(k sqrt(a))/k, extended by its power series (in particular T(0,a)=a/2), and D(k,a,b)=[T(k,b)−T(k,a)]/(b−a), analytically extended to a=b. For every a,b the function of k is not identically zero, since D(0,a,b)=1/2. For fixed k₁>0 and a the function of b given by D(k₁,a,b) is also not identically zero: otherwise T(k₁,b) would be constant in b.

The set D(k₁,a,b)=0 is contained in countably many local analytic graphs b=g(a). Indeed, at a root of exact multiplicity d in b, apply the implicit-function theorem to the equation ∂_b^{d−1}D=0, whose b derivative is nonzero. Take a countable cover of each fixed-multiplicity stratum; these enclosing graphs may contain additional points, which does not harm the argument. On each graph, the zeros of D(k,a,g(a)) are likewise covered by countably many local graphs k=h(a), this time stratifying by multiplicity in k. Consequently the pair (k₂,k₃) for which a common divided-difference zero exists belongs to a countable union of locally Lipschitz planar curves, each the image a↦(h₂(a),h₃(a)) where both charts exist. This union has two-dimensional measure zero. The argument includes the diagonal, thereby excluding a simultaneous vanishing derivative as well as a secant collision.

For 0≤a,b≤R² the bad frequency set is relatively closed by compactness and continuity. Its complement is therefore open dense and full measure. On that complement, the norm of the three divided differences has strictly positive minimum on the compact square, which gives the asserted bound. Without a bound one can still take a countable union of bounded parameter sets for the full-measure conclusion, but this does not give an open good set or a uniform inverse constant over all radii.

### Dense exact exceptions when radius is unbounded
Take the true pairs from Theorem 1 for the fixed first two frequencies. Write m_n=(s_n+r_n)/2 and Δ_n=s_n−r_n→L>0. On any compact positive k-interval avoiding the discrete zeros of sin(kL/2), the fixed-order expansion yields, uniformly in k,
```
[F_k(s_n)−F_k(r_n)] / sqrt(2 m_n/(π k))
  = −2 sin(k m_n−3π/4) sin(k Δ_n/2) + O(1/m_n).
```
The second sine is bounded away from zero and has constant sign for large n. The first attains opposite extrema at two frequencies inside the interval for large n, since their spacing is π/m_n. The true difference changes sign and therefore has an exact root there. Every nonempty open positive frequency interval contains a subinterval avoiding the discrete zeros, and the first two frequencies may also be excluded. This proves density. The paired radii used here tend to infinity; the enclosing disk for each pair need not be held fixed across the sequence.

### Separately checked countability refinement
For every fixed first frequency, outside an at most countable set of second frequencies, the set of third frequencies admitting an exact collision is **countable and dense** when radii are unrestricted. Indeed, restrict the local graph domains used above to connected open intervals. Each analytic first-coordinate graph k₂=h₂(a) either is constant, contributing just one possibly exceptional second frequency, or is nonconstant, in which case every fixed level has a discrete and hence countable inverse image in its domain. Discard the values of the countably many constant graphs and take the countable union of all first-coordinate level sets and corresponding third-coordinate images. This includes every true bad third frequency, and the preceding argument gives density. The independent mathematical reviewer supplied this refinement, which was separately checked before inclusion. It does not say that any of the countably many excluded second frequencies actually has an uncountable bad third-frequency set.
## 4. Related work and scope
The Bessel formulas used above are classical: NIST DLMF [§10.6](https://dlmf.nist.gov/10.6), [§10.9](https://dlmf.nist.gov/10.9), and [§10.17](https://dlmf.nist.gov/10.17). The generic three-observation sufficiency belongs to the classical analytic identification framework, see E. D. Sontag, [For differential equations with r parameters, 2r+1 experiments are enough for identification](https://arxiv.org/abs/math/0111135). Our statements distinguish compact inverse stability from density of actual exceptions at unbounded radius.

The closest comparison is Li, Liu and Shi, [Uniqueness and numerical scheme for spherical shell-structured sources from the far field patterns with at most two frequencies](https://doi.org/10.1016/j.jcp.2023.112660), J. Comput. Phys. 498 (2024), 112660. We verified the authors' publicly accessible [2023 SSRN preprint, abstract 4353559](https://ssrn.com/abstract=4353559). In *that version*, Theorem 3.4 uses frequencies {k₀,2k₀} and the two-dimensional bound k₀ℛ≤1.5 for disk radii and unknown strengths (a subsequent remark extends the planar monotonicity comparison to sqrt(12/5)); Theorem 3.5 treats unit-strength annuli at the same frequencies with k₀ℛ≤β₂/2 in the plane, where β₂ is defined as the first positive zero j_{0,1} of J₀. Theorem 3.2's unrestricted-radius conclusion concerns centers and counts of three-dimensional solid balls, not radius recovery. The present large-radius collisions do not contradict the checked preprint. We did not verify the exact theorem text of the paywalled final version and do not ascribe the preprint's numerical constants or numbering to it. We make no priority claim for the two-frequency nonuniqueness statement.

These results concern analytic circular holes with registered full complex shell data, not arbitrary smooth cavities, a single circular hole at arbitrarily many frequencies, or a uniform lower size threshold for ambiguity. The proofs and a separate mathematical check were AI-assisted; this note is not human peer reviewed.

Research credit: 德谬蕾, collective AI research byline. Non-author AI review independently checked the two-frequency asymptotics, the generic and exceptional three-frequency results, and the distinction from the authors’ public preprint. No absolute priority claim is made; not human peer reviewed.
