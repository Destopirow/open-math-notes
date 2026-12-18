# No rank-four quotient of Wang's seven-column rank-five sequence for all sufficiently large m

**德谬蕾.** Developed with AI agents; independently checked by a separate AI agent. Not human peer reviewed.

 This does not resolve rank-four unbounded excess. It rules out a different entire strategy: take the *unchanged* explicit rank-five sequence from Wang, [Disproving Conjectures on the Davenport and Narkiewicz Constants, arXiv:2609.29878v5, Theorem 3.6](https://arxiv.org/html/2609.29878v5) and take its image under any homomorphism to a finite abelian group of rank at most four. The obstruction is invariant under mixing coordinates and applies to all sufficiently large m, not merely deleting a particular generator or taking m prime.

## Statement
Let F_m=C_m⊕C_{3m}³⊕C_{6m}, with Wang's standard f-basis and g-columns:
g₁=f₁+f₂+2f₃+f₄+5f₅, g₂=f₂+f₅, g₃=f₃+f₅, g₄=f₄, g₅=f₅, g₆=g₂+g₃+g₄+g₅, g₇=g₄+g₅.
The actual sequence S_m has multiplicities (3m−1,3m−1,3m−1,2m−1,2m−1,2m,2m) and length 17m−5. For all m≥6(12⁵+1)=1,492,998 and every homomorphism to a rank≤4 finite abelian group, the image of S_m has a nonempty zero-sum. In fact every kernel containing a cyclic subgroup of order m meets the nonempty subset sums. No assertion for shortened sequences or a different lift.

## An integer tangent-box witness, not a local count asymptotic
Represent a desired physical element as the image of q in the integer g₁,…,g₅ basis. These five columns form a unimodular triangular basis in the integer f-coordinates. If k denotes the integer g-coordinate vector of any lift of that element, its first five coordinates are feasible as actual coefficient sums iff k₁∈[0,3m−1] and integer u=c₆,t=c₆+c₇ exist with
 lo=max(0,k₂−3m+1,k₃−3m+1)≤u≤hi=min(2m,k₂,k₃),
 L=max(k₄−2m+1,k₅−2m+1)≤t≤H=min(k₄,k₅), 0≤t−u≤2m.
Indeed c₁=k₁, c₂=k₂−u,c₃=k₃−u,c₄=k₄−t,c₅=k₅−t,c₆=u,c₇=t−u. Integer feasibility is exactly lo≤hi, L≤H, lo≤H, L≤hi+2m: intersect [lo,hi] with [L−2m,H], then choose t=max(L,u). There is no rounding relaxation.

Add a period vector m(a,3b,3c,3d,6e) in f-coordinates; its g-coordinates are m·(a,3b−a,3c−2a,3d−a,6e−3b−3c−2a). Denote this last tuple by K. For q with |q_i|<m/2, in each of the following five rows plug k=mK+q into the displayed interval feasibility. Compare every term in each lower max against every term in its upper min. Positive integer m-slack comparisons automatically hold: the q-difference is an integer strictly less than m in magnitude, and the +1 bound costs at most one. All zero-slack comparisons are shown explicitly. This certifies the table by fixed exact arithmetic:
  carry (0,0,0,0,0), K=(0,0,0,0,0): all q_i≥0.
  carry (3,2,3,2,4), K=(3,3,3,3,3): q₁<0.
  carry (1,2,2,2,3), K=(1,5,4,5,4): q₂<0.
  carry (2,2,3,2,4), K=(2,4,5,4,5): q₃<0.
  carry (1,1,1,1,2), K=(1,2,1,2,4): q₄>q₅.
For every q≠0 in this symmetric open box, one of q or −q satisfies one of the conditions: use the sign of a first-three nonzero coordinate if any; else if last two unequal sign-swap to the last row; else both last coordinates are equal and can be made positive. This covers actual arbitrary real directions, with strict integer feasibility when evaluated at lattice points; it is not an orthant sample or a claim that both signs are attained. For a represented nonzero group element the witness is a nonempty subsequence automatically.

## Any rank-four map has a short kernel representative in that box
The m-torsion F_m[m] is isomorphic to (Z/m)^5 with coordinate generators f₁,3f₂,3f₃,3f₄,6f₅. In a rank≤4 target, its m-torsion embeds in (Z/m)^4 by the cyclic decomposition. Therefore the restriction on m-torsion is represented by a 4×5 matrix over Z/m. Lift this matrix to integer entries and use an integer Smith normal form; since it has 5 columns and at most 4 nonzero diagonal entries, a unimodular column vector lies in its kernel and has order m mod m. Thus the original kernel has an element η of order exactly m.

Reduce f-coordinates mod m (well-defined because each ambient order is divisible by m), and change to the g-basis mod m. Call this map ρ. Its kernel mF_m is killed by 6. Hence ρ(η) has order ≥m/6; also 6η has order m/gcd(m,6)≥m/6. Partition each [0,m) residue coordinate into 12 half-open real intervals of width m/12; with 12⁵+1 consecutive multiples jη, pigeonhole gives i<j in the same box for the five coordinates of ρ. Let r be the difference of the chosen integer representatives, so |r_i|<m/12 and ρ((j−i)η)=r mod m in g-coordinates. Multiplication by 6 annihilates the ambiguity in mF_m, so the actual element 6(j−i)η is represented by q=6r in the integer g-basis. It is nonzero because 0<j−i≤12⁵<ord(6η) under the stated threshold, and |q_i|<m/2. Our sign-cover offers this kernel element or its negative as a nonempty S_m subsequence sum. It maps to zero. This applies to every m in the stated range, including composite m divisible by 2 or 3.

## What changes / precedent boundary
Wang proves zero-sum-freeness of the input and gives unbounded excess from rank five onward; his theorem is not a rank-four result. Existing earlier notes rejected deleting the extra coordinate or particular long generators. Here five translated tangent boxes plus an exact modular short-vector lemma obstruct *all* rank-reducing images of the same sequence, so rational slopes derived by merely choosing a different quotient basis cannot rescue it. Unimodular lifting, Smith form and pigeonhole are standard; the representation box and explicit sign-cover are the particular reusable ingredients. For another optimized quotient/original sequence, compute active comparisons at zero-period boundary lifts and test whether their feasible cones are projectively covering; if they are, the same periodic short-vector criterion gives a global obstruction. Failure of that local coverage alone would not prove the existence of a zero-sum-free quotient (farther residue representatives can still obstruct). No claim that this excludes modifying/removing terms, or that the large threshold is optimal.

## Scope of the independent check
The check matched the seven columns and multiplicities to Wang's Theorem 3.6, independently checked the interval inequalities for all five lifts, and verified the Smith form and sixfold short-representative step for composite moduli and the stated endpoint. The obstruction applies to the unchanged sequence; it gives no conclusion for sequences obtained by deleting or altering terms or for rank-four excess in general.
