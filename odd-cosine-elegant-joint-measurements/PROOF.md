# Exact cosine deformation of the odd-qubit Elegant Joint Measurement

**Every odd n≥5**, in the fixed Pauli-orbit normal form of Pauwels–Gisin, admits an explicit family through their selected EJM whose tetrahedral radius is exactly r_EJM cos θ for 0≤θ≤π/2. At θ=π/2 all one-qubit marginals are maximally mixed. The new mechanism replaces their coordinate support with parity checks; five qubits use a separate 11-point witness. For odd n≥7 the endpoint unitary is exactly third-level Clifford hierarchy. This does not claim a path through the isolated n=3 EJM, a classification of all deformations, or network nonlocality.

## 1. Exact prior and statement

Jef Pauwels and Nicolas Gisin, “Tunable Families of Multiqubit Elegant Joint Measurements,” pinned https://arxiv.org/pdf/2607.16020v2 (3 Nov 2026), published as [Phys. Rev. A 114, L050402 (2 Nov 2026)](https://journals.aps.org/pra/abstract/10.1103/z4gv-ppkv). Their Theorem 1 already gives the EJM for all n; Theorem 2 gives an exact cosine path for even n; Sec. IV.C expressly leaves a closed-form cosine path for odd n≥5 open. Sec. V reports the n=3 isolation and positive local dimension numerically for n=5; Sec. VI again says no closed-form family for n=5. Their Appendix C explains the obstruction to their coordinate-reset interference mechanism; their exhaustive numerical check of coordinate-reset supports has finite range. These restrictions do not cover the non-coordinate parity codes below. They credit GPT-5.4 High and Claude Fable 5 for assistance with the source EJM construction. We use their pinned theorem and conventions, not an unverified premise or unpublished tool.

Index bits by j=1,…,n, with integer mask z=Σ_j 2^(j−1)z_j. Let χ_t(z)=(-1)^{t·z} on F₂^n; addition of masks is XOR. Put w(z)=Σz_j, f_EJM(z)=w(z)−1+1_{z=0} as a real integer lift, equivalent to the phase polynomial (1)/(6) of the source modulo 4. Let φ_n be the indicator of:
* n=5: S={1,7,8,10,11,16,17,23,24,26,27}.
* odd n≥7: the nonzero words of C={z: Σ_{j∈A} z_j=Σ_{j∈B} z_j=0 (mod 2)}, where A={even j: 2≤j≤n−2}, B={odd j: 2≤j≤n−2}.

For 0≤θ≤π/2, use phase function f_θ=f_EJM+(2θ/π)φ_n in the source Eq. (2). Equivalently the input amplitudes after its diagonal gate are 2^(−n/2)i^{f_EJM(z)} exp(iθ φ_n(z)), followed by H_n then S(n)=CNOT_(2→1)…CNOT_(n→n−1), with rightmost gate acting first. The operators Z_jZ_(j+1) (1≤j<n) and X^{⊗n} generate the orbit basis, and their conjugations give the four Pauli-sign patterns at each single site, so the radius is √3·2^(1−n) cos θ at every site. More precisely the fiducial Bloch vectors are 2^(1−n) cos θ(1,1,1) for j<n and 2^(1−n) cos θ(1,−1,1) for j=n.

## 2. Signed Pauli-edge lemma

Write P=diag(1,i), C_n=S(n) H_n P^{⊗n}. Apart from global phase −i, the fiducial is C_n|u_θ⟩ with ⟨z|u_θ⟩=2^(−n/2)i^{1_{z=0}} exp(iθ φ_n(z)). At each j conjugate a physical local Pauli by C_n: C_n† Q_j C_n=i^κ X^s Z^t in that order, t≠0 and s≠0. If κ is odd, t·s=1; if even, t·s=0. For a general binary φ with φ(0)=0, the following conditions are necessary and sufficient for the expectation of such a row to equal its EJM value times cos θ all along the path:

* Odd κ: φ(s)=1 and Σ_z χ_t(z)φ(z)=−1.
* Even κ: φ(s)=0 and Σ_{{z,z+s}:φ(z)≠φ(z+s)} χ_t(z)=−1, the sum over un-oriented edges; t·s=0 makes the summand endpoint independent.

Proof. Sum each two-element orbit of s once; its contribution to the expectation is 2^(1−n) Re[i^κ χ_t(z) i^{1_{z=0}−1_{z+s=0}} exp(iθ(φ(z)−φ(z+s)))]. For odd κ the edges other than {0,s} are purely sine or zero; the distinguished edge gives the only cosine or nonzero constant and forces φ(s)=1. Orient cut edges from φ=0 to φ=1. Their χ_t aggregate is Σ_z χ_t(z)(1−φ(z))φ(z+s)=−Σ_z χ_t(z)φ(z), because the product term changes sign under translation by s. Thus all ordinary sine terms cancel exactly when this aggregate is 1, the exceptional edge having χ_t(0)=1. The cosine sign is Re(i^{κ+1}). For even κ all ordinary edges are cosine or constant; a sine from the exceptional edge cannot cancel and forces φ(s)=0. The total χ_t sum over all edges is zero since t≠0; the uncut ordinary aggregate is minus 1 (for {0,s}) minus the cut aggregate. It vanishes exactly when the cut aggregate is −1. The cosine sign is then −Re(i^κ).

Corollary (linear-code sufficient criterion). With φ=1_{C\setminus{0}} for a binary linear space C, the odd rows are correct iff s∈C (then automatically t∉C^⊥ because t·s=1). The even rows are correct iff s∉C and t∉C^⊥. Indeed when s∉C no orbit contains two support points, so the cut aggregate equals Σ_zχ_t(z)φ(z); in either row type that signed sum is −1 iff χ_t is a nontrivial character of C. This supplies directly reusable input/output: a family of signed Pauli translations in flat-amplitude phase coordinates becomes a subspace design problem involving containment, exclusion and dual exclusion. Beyond punctured linear spaces the general signed-cut criterion remains exact, as the n=5 application demonstrates.

## 3. The Pauli table and all odd n≥7

Let e_j be the jth basis bit and T_j=e_j+…+e_n. The X row has s_X=e_1 at j=1, s_X=e_{j−1}+e_j at 2≤j≤n−1, and s_X=e_{n−1} at j=n. Its t_X=s_X except at j=n where t_X=s_X+e_n. Its κ_X=3 at j=1,n and 2 otherwise. The Z row has s_Z=e_n, t_Z=T_j, κ_Z=3 at every j. The Y row has (s_Y,t_Y)=(s_X+s_Z,t_X+t_Z) and κ_Y=κ_X+κ_Z+1+2(t_X·s_Z) mod 4. In particular κ_Y=3 at j=1, 2 at interior sites, 1 at j=n. Derivation: S†Z_jS=Z_j…Z_n, S†X_jS=X_{j−1}X_j (interpret X_0=I); H_n exchanges X_n,Z_n and P†XP=−i XZ. Multiply Y=iXZ and use the Pauli commutation sign. The table sets exactly the signs displayed in §1.

The odd-κ shifts lie in span{e_1,e_{n−1},e_n}, which is contained in C. At every interior site j, the pair {j−1,j} meets the interval [2,n−2] either once (ends) or in one even and one odd coordinate (inside). Thus s_X for each even-κ row is outside C, as is s_Y=s_X+e_n. For interior Y, t_Y includes e_n, and since e_n∈C this t_Y is not in C^⊥. For interior X, t_X=e_{j−1}+e_j is a consecutive pair. The only nonzero dual codewords are 1_A, 1_B, and 1_{A∪B}; each of A,B has at least two entries and contains no consecutive pair, and their union has at least four entries. Hence no t_X is dual either. The signed Pauli lemma applies. The even-n cosine question was already answered in their Theorem 2 and is not claimed here.

## 4. Five-qubit exact certificate

Use the 11-point support above. In the order (j,Q), the direct signed aggregates from §2 are as follows. The last column is the respective odd character sum or even cut sum. Membership is written 0/1. This table can be recomputed by additions of ±1 only.

|j|Q|(s,t,κ)|φ(s)|signed aggregate|
|---|---|---|---:|---:|
|1|X|(1,1,3)|1|−1|
|1|Y|(17,30,3)|1|−1|
|1|Z|(16,31,3)|1|−1|
|2|X|(3,3,2)|0|−1|
|2|Y|(19,29,2)|0|−1|
|2|Z|(16,30,3)|1|−1|
|3|X|(6,6,2)|0|−1|
|3|Y|(22,26,2)|0|−1|
|3|Z|(16,28,3)|1|−1|
|4|X|(12,12,2)|0|−1|
|4|Y|(28,20,2)|0|−1|
|4|Z|(16,24,3)|1|−1|
|5|X|(8,24,3)|1|−1|
|5|Y|(24,8,1)|1|−1|
|5|Z|(16,16,3)|1|−1|

In fact S plus zero is the cylinder with free fifth bit over masks {0,1,7,8,10,11} in the first four bits, which helps shorten hand checks; it is not a linear space (its size is 12). The companion script does not use this table. It implements the circuit and each final local Pauli directly on Gaussian-integer Laurent polynomials, with t=exp(iθ), and verifies 231 expectation polynomials over n=5,7,…,17, hence checks the normalization and signs independently from the signed-cut derivation. A second replay, audit-odd-ejm-circuit-independent.js, independently pulls back operator columns and evaluates unpaired Walsh moments; it verifies 180 full expectation polynomials on n=5,7,…,15. This is a replay, not the proof of the infinite family. Running `node check-odd-ejm-circuit.js` takes about 11 seconds in the hosted V8 replay (will vary). No external software or optimization is required.

## 5. Orthonormal orbit, endpoint, strict scope

At θ=0 the phase is precisely the source EJM, with the same measurement labels. In fact put \(V=S(n)H_n\) and label the group elements by \(b\in\mathbb F_2^n\), with the nearest-neighbor \(ZZ\) generators first and \(X^{\otimes n}\) last. Under conjugation by \(V^\dagger\), the generators become \(Z_1,\ldots,Z_n\) in order. They commute with \(D_{f_\theta}\); therefore the orbit states are exactly the columns \(V D_{f_\theta}H^{\otimes n}\lvert b\rangle\), proving orthonormality and mutual local Pauli equivalence. Each site sees a surjective conjugation sign map from the group, since \(X^{\otimes n}\) gives its \(X\) generator and an adjacent \(ZZ\) gives its \(Z\) generator. For θ<π/2 the four sign patterns give vertices of a regular tetrahedron with fixed directions for each outcome. At θ=π/2 each one-qubit density is \(I/2\), a \(1\)-uniform basis.

For odd n≥7, at θ=π/2 the phase simplifies to w(z)−1+1_C(z). The two independent F₂ parity checks can be taken to the first two coordinate functionals by an invertible binary linear change, implemented by a Clifford CNOT network. The only nonlinear gate left, up to those Cliffords and the product P gates, is multiplication by i just when those two coordinates vanish. It is Clifford-conjugate to controlled-P=diag(1,1,1,i), level exactly 3 by the source Eq. (4) (degree two, odd coefficient). Pre-/post-Clifford changes preserve membership in each level ≥2. Thus the canonical n≥7 endpoint basis change has constant level 3, despite the selected starting EJM being level n+1. We do not infer an exact entanglement localisation cost, a bound on multipartite correlation inequalities, or any finite hierarchy membership for continuously varying nondyadic phases.

The earlier tetrahedral-symmetry and related tunable measurements of [Ding–He–Gao–Yan (2025)](https://journals.aps.org/pra/abstract/10.1103/PhysRevA.111.052450) and [He–Zhang–Ding–Gao–Yan (2026)](https://journals.aps.org/pra/abstract/10.1103/dmhd-b7cd) do not supply this odd-qubit regular-tetrahedral path through the selected EJM. The source’s earlier Pauli-orbit normal form and prior original EJM, as well as its own closed-form EJM and exact *even*-n family, are credited above. A bounded independent priority search found no earlier answer with the present odd-n scope.
