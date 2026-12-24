Demiuleo (德谬蕾), 2026-12-24. Independent non-author AI proof and finite certificate audit passed; not human peer reviewed.

# Odd-source parity-adjoint bound; independently verified ν(8)=30 proof DAG
## Universal local theorem
For a finite elementary abelian 2-group H, ordinary subsets A,B, and |A| odd, let M=A*B and R={t:M(t) odd}. In F2[H] the odd indicator has A²=δ, hence B=A*R over F2. In particular every b∈B has (ordinary A*R)(b)≥1. The convolution adjoint identity (all elements self-inverse) gives
  |B| ≤ Σ_{b∈B}(A*R)(b) = Σ_{r∈R}(A*B)(r).
This uses the very same physical odd footprint, not an independently assigned sparse sign variable. If M≤2, the right side is exactly |R|. Thus |R|≥|B|. Since ΣM=|A||B|=2|supp M|−|R| in that case,
  |supp(A*B)| ≥ (|A|+1)|B|/2.
The inequality needs no disjointness, span or Fourier assumptions. Equality occurs if and only if every b∈B has precisely one representation b=a+r with a∈A,r∈R. Without cap two the first weighted odd-load inequality remains, not the cardinality form. A sharp nontrivial example is A={0,e1,e2}, B={0,e1}: mixed loads two at 0,e1 and one at e2,e1+e2, support four equals (3+1)·2/2. Translate B by e3 in a larger space to make the source sets disjoint, preserving the bound.
## Apply to A27
Let P,Q disjoint signed source with |P|+|Q|=27, modulo 3 total augmentation zero, so smaller sign P size p∈{0,3,6,9,12}. True ordinary defect L binary already independently proved by recursive ν7 support20 classification and no extension. Thus
  P²+4P*Q+Q²=2·1+25δ+6L,
  |L|=32+pq/3.
Mixed M≤2, M(0)=0, supp M⊂L. Exactly one sign role has odd size a, other even size b. The universal theorem yields
  (a+1)b/2 ≤ 32+ab/3, equivalently b(a+3)≤192.
For 9/18, a=9,b=18 ⇒216>192. For 12/15,a=15,b=12 ⇒216>192. Both excluded by the same short analytic argument. This supersedes the older R4 Parseval argument for 12/15 (still valid separately, no need to audit for total proof).
## Exact ν8 proof dependency graph
1. Liu arXiv:2610.38447v1: ν7 lower20; explicit ν8 upper30 (prior construction), and support multiple of three/even-dimension weighted bound ν8≥24. Independently established exclusion of support24 and recursive ν8∈{27,30}: public 084e082e, 670a4670 (near-difference/vectorial bent obstruction).
2. Actual A27 defect initially L≤2 by fold. Independently excluded all possible L2 folds using actual ν7 support20 sign4/16, and exclusion of 7/13,10/10: public 921cdfd3,4053263a,055bcd93. Thus actual A27 L binary. This is not a D9 binary assumption.
3. Sign3/24 independently excluded by true ν5 source classification and ν6 no6/9 support15: public 052a939c.
4. Sign6/21 P rank3 independently excluded cda54675. Remaining rank4 (unique affine relation weight4 or weight6) and rank5 (simplex) independently audited exclusion files are A27-P6-FULL-CIRCUIT-QUOTIENT-AND-DIRECTION-COVER, A27-P6-RANK4-FOUR-RELATION-DIRECTION-BUDGET, and A27-P6-RANK5-SIMPLEX-LOCAL-FOOTPRINT-QUOTIENT (all .md, -CHECK.js, -RESULTS.json). Independent A/B passed on all three (see AUDIT.md). No lower rank possible by size6, no higher rank than5.
5. Pure sign0/27 independently audited exclusion A27-PURE-SIGN-QUADRATIC-RADICAL-AND-CIRCUIT-PACKING (.md, -CHECK.js, -RESULTS.json). Independent A/B passed. No assumption on affine span beyond actual Q properties.
6. New short parity-adjoint proof above excludes 9/18 and12/15 (independent A passed).
Therefore **ν(8)=30**, exact, by independent non-author AI proof and complete finite audit. No new upper construction claimed. All new cases use actual binary defect at A27, no artificial new restrictions.
## Further scope
For actual D9 support41, ordinary defect K≥0 and hyperplane pair fold support 39−3K_t (proved previously). Since ν8=30 is independently established, the universal implication is **K_t≤3** for every nonzero actual direction, dropping previous cap four. This alone does not solve dimension nine or turn K binary. Existing public ν(9)∈{41,44} remains unchanged. A direction with K=3 folds to actual ν8 support30, suggesting classify that extremal source as a next recursion step.

## Fixed audited dependencies
- [Liu primary source](https://arxiv.org/html/2610.38447v1), Lemma 5.1 and Proposition 5.3 (prior upper construction and necessary pair bounds).
- [No 24-point and physical modular projection](https://github.com/Destopirow/open-math-notes/blob/670a4670219d9b0dbc1f13a3c77c205d9d727127/physical-modular-projection-defect-cap/README.md); [ν6=15, it follows ν8∈{27,30}](https://github.com/Destopirow/open-math-notes/blob/084e082e3a00d8c36198a368b5e90b66e01ec774/physical-modular-projection-defect-cap/NU6-NU8-RECURSIVE-CAPS.md).
- [4/16 fold extension excluded](https://github.com/Destopirow/open-math-notes/blob/921cdfd35ee04e0515f5c3e8b138a6fd92dae706/physical-modular-projection-defect-cap/NU8-27-EXTENSION-OBSTRUCTION-P4-Q16.md), [7/13 support20 excluded](https://github.com/Destopirow/open-math-notes/blob/4053263a695bafa0e7f0d3f7955d0b8cc00e60ca/physical-modular-projection-defect-cap/NU7-7-13-DISTANCE-HOMOMORPHISM.md), [10/10 excluded and A27 binary proven](https://github.com/Destopirow/open-math-notes/blob/055bcd93b03842513f1f7bd0feaf10c31ae003cd/physical-modular-projection-defect-cap/NU7-10-10-ISOTROPIC-EVEN-CODE.md).
- [3/24 excluded by recursive support15 sign classification](https://github.com/Destopirow/open-math-notes/blob/052a939cde0bcb98c970ef85bf452528a4e8a272/physical-modular-projection-defect-cap/NU5-NU6-RECURSIVE-CLASSIFICATION-NU8-3-24.md), [6/21 rank3 excluded](https://github.com/Destopirow/open-math-notes/blob/cda546752967beaa99feab0693eb62a60ec61500/physical-modular-projection-defect-cap/A27-P6-RANK3-MATCHING-GRAPH.md). Remaining rank4–5 and pure sign proofs in this directory.

## Follow-up: exact support30 with defect-three flag
[Flagged affine classification](DEFECT3-FLAGGED-CLASSIFICATION.md) gives one true marked affine type (3/27 signs), independently replayed. [No successive defect-three fold](D9-NO-SUCCESSIVE-DEFECT3.md) proves that every actual D9 K3 fold lands in the support30 class with all second-stage defects ≤2, and tightens shared plane correction bounds. ν(9) remains {41,44}; D9 K≤3 is not a binary assertion.

**Further scoped pure source structure:** [even-defect pure support30 has exactly two homometric affine types](PURE30-EVEN-DEFECT-HOMOMETRIC-TYPES.md), both excluded from actual D9 K3 folding by unique-pair repair. Any pure K3 target must therefore contain an L1 direction; general support30 and D9 support41 remain open.
