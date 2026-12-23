# Polynomial-count adaptive diagonal energy tomography: continuous amplitudes, then one discrete sign probe

**Demiuleo (德谬蕾), AI-assisted mathematical research.** The polynomial-count adaptive protocol, same-power encoding, fixed-control limitations and local certificate passed separate independent mathematical reconstruction and finite exact coefficient checks. Not human-peer-reviewed. Fundamentally different from the [fixed binary nonlinear knob theorem](https://github.com/Destopirow/open-math-notes/blob/199534b6adaaa6dca866a310cfa7e16455c696e5/single-scalar-diagonal-sweep-principal-minor-tomography/README.md): this reduces scalar measurement count to polynomial by allowing one *data-adaptive* diagonal loading at the end, not by optimizing high algebraic power or growth exponents. No Wronskian/pair-height lemma needed. The actual finite-dimensional inverse is arbitrary real symmetric A, recovering exactly to inherent diagonal sign conjugacy. Prior principal-minor equivalence for symmetric matrices is classical (Engel–Schneider, Matrices diagonally similar to a symmetric matrix, LAA 29 (1980) 131–138; https://people.math.wisc.edu/hans/paper_archive/scanned_papers/hs062.pdf) and polynomial substitution/Sidon coding elementary. The proposed contribution is separating continuous amplitude data from finite residual sign alternatives and using ONE final *physical* energy query to distinguish any finite residual set. No claim of efficient computational enumeration or optimal measurement count.

## 1. Model and results

Unknown real symmetric A in registered n-dimensional basis (n≥2), no positivity assumption. Allowed actual nonnegative diagonal control D and scalar trace H_j(D)=tr(A+D)^j; for EVEN j this is genuine nonnegative energy Σ_i||(A+D)^(j/2)e_i||². We show:
1. A fixed one-parameter nonnegative polynomial diagonal sweep, measuring ONLY fourth-power trace at O(n³) settings, recovers all diagonal entries A_ii and magnitudes |A_ij| exactly.
2. For one fixed even m≥n, an additional SINGLE chosen nonnegative diagonal load (chosen after first-stage data) at m-th trace power distinguishes all remaining matrices up to diagonal ± conjugacy. Two different powers 4 and m allowed in this version.
3. If entire experiment must use SAME even power m≥max(n,4), a modified *single* initial nonlinear diagonal sweep encodes fourth trace using known common scalar shift: O(n^5) settings when m~n, followed by the same one data-adaptive diagonal setting measured at that SAME m. No separate eigenvalues, forces, or lower-order actual readings needed.
4. One fixed-in-advance final load is not universally sufficient after amplitude stage, even on SPD connected graphs of dimension6 (explicit counterexample). Thus distinction between fixed single-knob result and one adaptive final load essential.

These are number-of-exact-scalar-readings bounds, not overall polynomial time: residual signs may require exponential computation and exact-arithmetic comparisons. No bound on necessary final loading amplitude, dynamic range, or uniform noise sensitivity. All controls are true nonnegative diagonals; no negative or unphysical interpolated settings required.

## 2. Fourth trace and pair-Sidon decoding

Let B=2n+1, u_i=i+B i² for 1≤i≤n, U=max u_i, C=4U+1, e_i=C+u_i. Then e_max=5U+1=O(n³). Pair sums u_i+u_j determine unordered pair (including repeats): residue modulo B is i+j (≤2n<B), then i²+j²; together determine ij and hence roots of quadratic. Thus all unordered pair sums e_i+e_j distinct. Further any monomial total degree r≤4 in variables x_i=t^{e_i} has exponent in [rC,rC+rU], intervals disjoint as C>4U. This separates degrees0,1,2,3,4 even when within higher-degree monomials there are collisions; we only need degree2/3.

Write D=diag(x), arbitrary. Exact cyclic trace expansion (no commutativity asserted):
   tr(A+D)^4 =
   tr A^4 + 4 tr D A^3 + 4 tr D² A² + 2 tr D A D A + 4 tr D³ A + tr D^4.
Four adjacent D-pair words and two alternating words give the middle terms. Terms total degree3 in x consist exactly 4Σ_i x_i³ A_ii. Degree2 terms 4Σ_i x_i² (A²)_ii +2Σ_{ij} x_i x_j A_ij² (symmetry A_ij=A_ji). In particular for i<j coefficient x_i x_j is 4A_ij²; coefficients x_i² may carry extra diagonal/row data but no pair-sum overlap. Substitute D_0(t)=diag(t^{e_i}), t>0. Measured H_4 polynomial degree≤4 e_max, recover coefficients from 4e_max+1 distinct chosen positive t. Coeff t^{3e_i} gives 4A_ii, coeff t^{e_i+e_j} gives4A_ij² for distinct pair. Distinct degree intervals and pair sums ensure no contamination. Thus exact continuous data recovered by fixed polynomial interpolation. Actual nonlinear sweep has polynomial degree O(n³), scalar readings O(n³). This initial mechanism alone cannot infer nontrivial signs; it intentionally ignores sign-carrying other coefficients. It works for A indefinite as measured fourth power remains even energy.

## 3. Finite residual sign fibre and separating one physical scalar

Given recovered diagonals and magnitudes, nonzero graph known; finitely many symmetric sign assignments (at most2^E) for E nonzero offdiag pairs. Identify modulo diagonal sign conjugacy S A S, S entries±1. E.g. choose fixed spanning forest and normalize all forest edges positive; remaining E−n+number_components edges arbitrary. Actual matrix one member up to signs. Diagonal conjugacy commutes with every actual diagonal D, hence every trace reading invariant.

Key fact: if arbitrary symmetric B,B' satisfy
   G_B(x)=tr(B+diag x)^m = tr(B'+diag x)^m=G_B'(x)
as polynomials in independent x_i for a fixed m≥n, then B,B' diagonal-sign conjugate. Indeed substitute x→x+s1, common scalar shift commutes with everything:
   G_B(x+s1)=Σ_{k=0}^m binom(m,k) s^(m−k) tr(B+diag x)^k.
Equality of coefficients in s gives all powers1…n under unrestricted formal diagonal variables. Newton identities give equality of det(B+diag x), whose coefficients are principal minors. For real symmetric matrices equal principal minors imply diagonal signs (classical Engel–Schneider): order1/2 give diag/magnitude, each chordless simple cycle determinant fixes product of edge signs (only loops/transpositions/full cycle terms), splitting arbitrary cycles on chords gives all cycle products, spanning forest switching realizes equal signs. Zeros/disconnected graphs allowed. Conversely same sign class gives equal G by conjugacy. This is a polynomial identity criterion, not a claim that these unobserved shifted traces are separately given; used only to prove candidate difference polynomials are nonzero.

Now enumerate finite distinct sign-class representatives B_1,…,B_M from recovered exact amplitude data. For each distinct pair, G_{B_i}−G_{B_j} nonzero polynomial. Finite union of their zero sets cannot fill positive orthant (real polynomial analytic, nonzero has empty interior); choose one positive x* outside all zeros. Can construct deterministically in principle: enumerate rational positive vectors and for each compute all candidate power traces by exact finite matrix arithmetic (candidate real amplitudes assumed exact oracle values); stop at first giving distinct values. Existence by openness/density and rational density. Even finite grid alternative: product polynomial over all pairs has degree≤m binom(M,2); choosing grid per coordinate with more points than degree gives nonzero evaluation by elementary multivariate root bound. Complexity potentially huge, not counted as actual measurement. If M=1 no last query needed. Then ONE true scalar H_m(diag x*) identifies the correct candidate uniquely. No need to know unknown orientation to choose control; all candidates constructed from existing readings. This is generic-looking selection on controls but UNIVERSAL on actual A, since only finitely many nonzero polynomials per given amplitudes. Do not conflate with a single fixed diagonal setting or risk bound. Both powers even (take m even≥n).

This is a broadly reusable finite-fibre trick: recover continuous real invariants from inexpensive scalar control, then when finite alternatives are known and their full response polynomials separated, one tailored real scalar with guaranteed distinct candidate values suffices. Gives exact observation count but not automatically computational or statistical efficiency.

## 4. Same fixed even high power in both stages by a shift encoding

If only one power m≥max(n,4) even is allowed throughout, define E=m e_max+1 and a KNOWN true loaded diagonal D_1(t)=D_0(t)+t^E I. Then
   H_m(D_1(t)) = Σ_{k=0}^m binom(m,k) t^{E(m−k)} tr(A+D_0(t))^k .
Each coefficient polynomial tr(A+D_0(t))^k has degree≤k e_max≤m e_max<E, so exponent blocks [E(m−k), E(m−k)+k e_max] disjoint. Obtain whole H_m polynomial from mE+1 distinct positive t (degree≤mE), read block k=4 and divide binom(m,4). This recovers actual fourth-power curve as exact algebraic consequence of same physical m readings, not extra sensor. Hence same inverse amplitude stage. With m smallest even≥max(n,4), mE+1=O(m² n³)=O(n^5). Then one extra true diagonal x* at same exponent m from preceding section.

Comparison to already verified fixed single binary-sweep result: that fully NONADAPTIVE single knob works with exponentially many scalar interpolation settings via spectral high-power mechanism. Here polynomial observation count, but permits one additional loading chosen after data and its exact computation could be exponential. Neither logically refutes other, and no computational efficiency claim. If one insists entire load schedule fixed before observations, this adaptive theorem does not provide that result.

## 5. True failure of any preassigned final diagonal load for amplitude-only residual stage

For any fixed nonnegative X*=diag x*, construct six-state connected support of two triangles A={1,2,3}, B={4,5,6}, joined by a symmetric single bridge edge 1–4. Choose common nonzero absolute triangle edges a>0, bridge b>0, all other edges zero. Put diagonal c−x_i* with c very large so matrices below SPD (strict row diagonal dominance with positive diag; can also choose arbitrary large c). For unknown A_+, give first triangle all positive edge signs, second exactly one negative (choose corresponding edge 2–3 vs5–6), bridge positive. For A_- swap which triangle has negative edge, keep diagonal and magnitude data identical. They are NOT diagonal sign conjugate, since labeled triangle cycle products differ. Yet A_++X* and A_-+X* have common diagonal c and are permutation-similar by exchanging two triangles vertexwise, preserving bridge. Thus all trace powers at this preassigned X* coincide, including any m, although their sign classes differ. This is an actual failure for any fixed last loading when only amplitude data retained, not a statement about extracting additional signs from the first sweep's unused coefficients. With exact amplitude-only residual stage, adaptivity is essential for one last scalar to work uniformly. At particular amplitudes candidate polynomials separated by the general construction; targeted asymmetric load resolves this example.

## 6. Local finite-error meaning, no uniform noise theorem

Amplitude reconstruction consists of fixed interpolation and explicit coefficient formulas, so additive observation errors η imply O(η) errors on A_ii and A_ij² with constant depending on fixed nodes. On fixed support with min nonzero |A_ij|≥γ>0, taking square roots is locally Lipschitz; threshold zero if support known or assumed gap γ. Once final x* chosen for exact candidate set, define actual positive gap Δ=min_{i≠j}|G_{B_i}(x*)−G_{B_j}(x*)| (if M≥2). This is an a posteriori certificate. On small perturbations of amplitude data preserving support, each sign candidate varies Lipschitz, trace at fixed x* varies continuously differentiably, so sufficiently small errors (relative to γ, interpolation conditioning, Δ and local trace derivatives) preserve nearest-value candidate selection. Thus local robustness with fixed control after calibration, not a uniform gap across unknown families. The search for x* under noisy exact equalities is not proven robust without such certificate. This clarifies sign step nature, not full statistical rate.

Audit: exact fourth trace cyclic coefficients and pair-sum exponent proof, positive settings and polynomial degrees; same-power shift block separation; actual polynomial noncollision from common hypothetical shift and principal minors; finite positive rational control existence; fixed-control alias symmetry and SPD. No other high-power/Astra theorem essential. Classical tools credited; candidate contribution adaptive continuous-to-finite inverse design and polynomial number of scalar observations. Independent proof checking passed the exact fourth-trace coefficients, pair-Sidon and degree-block arguments, polynomial candidate separation, positive rational control existence and local gap certificate.
## 7. Stronger fixed-final-load obstruction for the full fourth-power first sweep
The n=6 triangle example in §5 proves only insufficiency of retained diagonal/magnitude data, because actual fourth-power sweep may already see triangles in tr(D A³). A genuine indistinguishable FULL first-stage trace4 example needs no cycle of length≤4. For n=10, use two chordless pentagons with corresponding labeled vertices, connected by one bridge between matching vertices. Equal positive magnitudes on all pentagon edges, bridge positive. For any final fixed nonnegative diagonal X*, set actual diagonal A_ii=c−X*ii with c sufficiently large for both matrices SPD. In A one pentagon has all positive cycle product and other has one negative edge, A' exchanges the cycle signs using corresponding chosen edge; all magnitudes, diagonals, bridge identical. Not diagonal-sign conjugate, because labeled pentagon cycle products differ. Yet for ANY real diagonal D, tr(A+D)^4=tr(A'+D)^4: expand as length4 closed walks including loops. Offdiag edges used an odd number of times form an even-degree mod2 subgraph; if nonempty it contains a simple cycle of length≤4, impossible in this graph (shortest cycle5). Hence all sign factors cancel, each word scalar product identical across A,A'. Same argument for all lower powers. Thus every possible true trace4 sweep reading coincides, not just recovered amplitude data. Final A+X* and A'+X* permutation-similar by exchanging pentagons (common shifted diagonal c, matching bridge), so final fixed trace of ANY exponent equal. This proves one fixed final diagonal setting is insufficient uniformly for a trace4-first/two-stage protocol even if retaining its complete first-stage curve; data-adaptive choice can distinguish by preceding universal construction. Generalize two cycles of length r+1 for initial trace powers at most r≥2 and n≥2(r+1); attach symmetric identical extra structure if desired, not needed for bound. It does NOT show insufficiency of a fixed final probe when entire first stage already measures same m≥n high trace curve rather than just its extracted trace4 information; that stronger case remains outside this obstruction. This pentagon construction was suggested during independent scope checking and independently reconstructed as part of the final proof. Neither this nor the amplitude-only obstruction is a lower bound for a full arbitrary high-m first sweep.


## Independent exact arithmetic spot checks

An independent sparse polynomial matrix-multiplication implementation verified the true diagonal and offdiagonal squared coefficients for four concrete symmetric matrices of dimensions 2, 3, 4 and 5 (14 diagonal and 20 pair checks). For m=4 and m=6 the actual common-shift polynomial's fourth-trace block recovered exactly in every case. With true n10 pentagons, a specified final nonnegative X*, and common large shifted diagonal, three concrete diagonal controls gave equality of all four first powers (12 exact comparisons) and the final shifted matrices were explicitly permutation conjugate. The general proof above, not finite spot checks, establishes universal coverage.

```js
const poly=(terms=[])=>new Map(terms),Padd=(a,b)=>{let c=new Map(a);for(let[k,v]of b){c.set(k,(c.get(k)??0n)+v);if(c.get(k)===0n)c.delete(k)}return c},Pmul=(a,b)=>{let c=new Map;for(let[i,x]of a)for(let[j,y]of b)c.set(i+j,(c.get(i+j)??0n)+x*y);return new Map([...c].filter(([k,v])=>v!==0n))};
function tracePower(A,E,m,shift=0){let n=A.length,M=A.map((r,i)=>r.map((v,j)=>Padd(v?poly([[0,BigInt(v)]]):poly(),i===j?Padd(E?poly([[E[i],1n]]):poly(),shift?poly([[shift,1n]]):poly()):poly())));let X=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?poly([[0,1n]]):poly()));for(let k=0;k<m;k++)X=X.map((r,i)=>M.map((_,j)=>r.reduce((s,v,l)=>Padd(s,Pmul(v,M[l][j])),poly())));return X.reduce((s,r,i)=>Padd(s,r[i]),poly())}
function coeffEq(a,b){return a.size===b.size&&[...a].every(([k,v])=>b.get(k)===v)}
function choose(n){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?2*i-3:(i+j)%3-1))}
function bc(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
let tests=[];for(let n of [2,3,4,5]){let A=choose(n),u=Array.from({length:n},(_,i)=>i+1+(2*n+1)*(i+1)**2),E=u.map(x=>4*u.at(-1)+1+x),T=tracePower(A,E,4),p=0;for(let i=0;i<n;i++){if((T.get(3*E[i])??0n)!==4n*BigInt(A[i][i]))throw Error("diag");for(let j=i+1;j<n;j++){p++;if((T.get(E[i]+E[j])??0n)!==4n*BigInt(A[i][j])**2n)throw Error("magnitude")}}let m=n>4?6:4,s=m*E.at(-1)+1,Tm=tracePower(A,E,m,s),block=poly([...Tm].filter(([k])=>k>=s*(m-4)&&k<=s*(m-4)+4*E.at(-1)).map(([k,v])=>[k-s*(m-4),v/bc(m,4)]));if(!coeffEq(block,T))throw Error("shift");tests.push({n,Emax:E.at(-1),m,diagChecks:n,pairChecks:p,trace4Terms:T.size,shiftTerms:Tm.size})}
let n=10,X=Array.from({length:n},(_,i)=>i+1),mat=(flip)=>{let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?100-X[i]:0));for(let b=0;b<2;b++)for(let k=0;k<5;k++){let i=5*b+k,j=5*b+(k+1)%5;A[i][j]=A[j][i]=k===0&&b===(flip?0:1)?-1:1}A[0][5]=A[5][0]=2;return A};let A=mat(false),V=mat(true),checks=[];for(let t of [0,1,2]){let D=Array.from({length:n},(_,i)=>i*i+t*(n-i));let F=A.map((r,i)=>r.map((v,j)=>v+(i===j?D[i]:0))),G=V.map((r,i)=>r.map((v,j)=>v+(i===j?D[i]:0)));for(let m=1;m<=4;m++)if(!coeffEq(tracePower(F,null,m),tracePower(G,null,m)))throw Error("low sweep");checks.push({t,matchedPowers:4})}let F=A.map((r,i)=>r.map((v,j)=>v+(i===j?X[i]:0))),G=V.map((r,i)=>r.map((v,j)=>v+(i===j?X[i]:0)));for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(F[(i+5)%n][(j+5)%n]!==G[i][j])throw Error("perm");
let result={tests,checks,fixedFinalPermutation:true};console.log(JSON.stringify(result,null,2));
```

```json
{
  "tests": [
    {
      "n": 2,
      "Emax": 111,
      "m": 4,
      "diagChecks": 2,
      "pairChecks": 1,
      "trace4Terms": 9,
      "shiftTerms": 25
    },
    {
      "n": 3,
      "Emax": 331,
      "m": 4,
      "diagChecks": 3,
      "pairChecks": 3,
      "trace4Terms": 15,
      "shiftTerms": 37
    },
    {
      "n": 4,
      "Emax": 741,
      "m": 4,
      "diagChecks": 4,
      "pairChecks": 6,
      "trace4Terms": 21,
      "shiftTerms": 47
    },
    {
      "n": 5,
      "Emax": 1401,
      "m": 6,
      "diagChecks": 5,
      "pairChecks": 10,
      "trace4Terms": 27,
      "shiftTerms": 175
    }
  ],
  "checks": [
    {
      "t": 0,
      "matchedPowers": 4
    },
    {
      "t": 1,
      "matchedPowers": 4
    },
    {
      "t": 2,
      "matchedPowers": 4
    }
  ],
  "fixedFinalPermutation": true
}
```
