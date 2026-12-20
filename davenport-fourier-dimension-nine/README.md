# Nine-dimensional binary Fourier sparsity and six exact Davenport constants

**Next step:** [the dimension-ten obstruction](dimension-ten-bound.md) gives $\nu(10)\ge51$ and, from the same nine-dimensional witness, three further exact Davenport values at ranks 37–39. The note below is the original nine-dimensional result.

For a function from $\mathbb F_2^d$ to $\mathbb F_3$ whose only zero is the origin, let $\nu(d)$ be the minimum number of nonzero Fourier coefficients, including the constant coefficient. We prove $\nu(9)\in\{41,44\}$. An explicit 44-term signed spectrum comes from a five-piece spread lift; the 38-term case is excluded by integer character identities, binary codes, and a modulo-four inverse Walsh argument.

Using the selection-kernel transfer in [Chao Liu, *Davenport constants with growing binary rank*, arXiv:2610.38447v1](https://arxiv.org/abs/2610.38447v1), this determines $D(C_3\oplus C_2^r)$ at six additional ranks beyond the relevant intervals in Liu v1:

| Binary rank $r$ | 28 | 29 | 30 | 34 | 35 | 36 |
|---|---:|---:|---:|---:|---:|---:|
| $D(C_3\oplus C_2^r)$ | 37 | 38 | 39 | 44 | 45 | 46 |

The exact value of $\nu(9)$, and thus the three intermediate Davenport values at ranks 31–33, remain open in this note. Liu's method, original threshold and earlier exact ranks are credited in the proofs. The results were generated and independently audited using AI; this is a research note, not a peer-reviewed paper. The novelty comparison is scoped to the sources located, not an absolute priority claim.

- [Signed spread construction of the 44-term witness, with an odd-dimensional family](signed-spread-construction.md)
- [Excluding 38 terms](lower-bound.md)
- [Davenport transfer and scope](davenport-corollaries.md)
- [Reusable integer convolution tool: complete coefficient-3 monomial factor classification](FINITE-INTEGER-THREE-MONOMIAL-CONVOLUTION-FACTOR-CLASSIFICATION.md), independently AI-checked; does not itself close dimension nine or the remaining sign profiles.

- [W6 specified (6,5) signature: actual one-, two-, and three-double lifts excluded](AUDIT-D9-41-10-31-W6-TRUE-ANTI-TWO-AND-ONE-DOUBLE-CLOSURE.md), with separate [two-double](D9-41-10-31-W6-TRUE-ANTI-PAIR-RANK3-FACTOR.md) and [one-double](D9-41-10-31-W6-TRUE-ONE-DOUBLE-TETRAHEDRAL-FIVE-FACTORS.md) proofs. The zero-double case and other signatures are not covered.

- [Triple-parity transfer and bounded-nine obstruction in arbitrary finite dimension](FINITE-INTEGER-MONOMIAL-TRIPLE-PARITY-AND-BOUNDED-NINE-GATE.md): separately independently audited exact finite convolution theorem; it does not resolve the entire zero-double branch or D9.

- [W6 specified (6,5) actual zero-double reduction: two-odd anchor and real capacity conditions](D9-41-10-31-W6-TRUE-ZERO-DOUBLE-TWO-ODD-PHYSICAL-ANCHOR.md). Under the named physical equations, independently audited prerequisites eliminate zero-, two- and four-odd residuals, leaving only six different signed unit sites unexcluded in this particular zero-double configuration. The actual one/two/three-double proofs are separate; no claim that any six-site configuration survives, that other w6 signatures are covered, or that dimension nine is solved.

- [W6 specified zero-double six-unit residual: true affine rank three](AUDIT-D9-41-10-31-W6-SIX-SITES-RANK3-MIXED-AND-PARALLEL-CLOSURE.md). Separate [mixed](D9-41-10-31-W6-SIX-SITES-RANK3-MIXED-PAIR-FACTORS.md) and [parallel](D9-41-10-31-W6-SIX-SITES-PARALLEL-COSSET-CAPACITY.md) sign closures passed independent AI review. The separately audited rank-four and rank-five proofs below complete that restricted remaining residue; no statement about other W6 signatures or W6/10/31/ν9 as a whole.

- [Complete exclusion of the specified actual W6(6,5) half-signature](D9-41-10-31-W6-TRUE-SIGNATURE-65-AUDIT-MAP.md). Separate [rank-four review](AUDIT-D9-41-10-31-W6-SIX-SITES-RANK4-FOUR-BOX-AND-TERMINAL.md) and [rank-five review](AUDIT-D9-41-10-31-W6-SIX-SITES-RANK5-ONE-AND-THREE-ODD.md) complete the six-site partition at ranks 3–5; the earlier physical double-count and odd-site reductions are independently checked in separate linked notes. Other signed characters of weight 6 and the entire 10/31 profile are not resolved.

- [All ambient weight-35 characters excluded in the 41-term 10/31 profile](D9-41-10-31-W35-ONE-INSIDE-SLOT-EXCLUSION.md). The single actual inside excess direction gives a physical quotient; modular Parseval and nonnegative annihilator occupancies contradict both genuine inner Q sizes 5 and 10. The [independent audit](AUDIT-D9-41-10-31-W35-ONE-INSIDE-SLOT-EXCLUSION.md) verifies that the argument works without importing other ambient-weight exclusions, with an [exact finite scan](AUDIT-D9-41-10-31-W35-ONE-INSIDE-SLOT-EXCLUSION.js). No full 10/31 exclusion or value of ν(9).

- [True P affine rank five, projected Q XOR zero: exclusion](D9-41-10-31-P-AFFINE-RANK5-ZERO-XOR-CORRECTED-EXCLUSION.md). The corrected actual inner mixed occupancy and relative shift yield 12 affine shapes and 62 capacity records, all forcing the same exterior pair direction. The true projective-line Walsh completion then contradicts integer output-fiber size. [Independent audit](AUDIT-D9-41-10-31-P-AFFINE-RANK5-ZERO-XOR-CORRECTED-EXCLUSION.md) and [exact scan](D9-41-10-31-P-AFFINE-RANK5-ZERO-XOR-CORRECTED-CHECK.js). Only rank-five, zero projected XOR, not other ranks or the full 10/31 profile.

- [True P affine rank six and nonzero projected Q XOR: both cases excluded](AUDIT-D9-41-10-31-P-AFFINE-RANK6-XOR-ONE-AND-ZERO-DOUBLE.md). Actual inner capacity permits zero or one doubled P fiber. The [one-double saturation and forced Fourier row](D9-41-10-31-P-AFFINE-RANK6-XOR-ONE-DOUBLE-EXCLUSION.md) and [zero-double triangle obstruction](D9-41-10-31-P-AFFINE-RANK6-XOR-ZERO-DOUBLE-EXCLUSION.md) each independently fail. The latter also proves the full-affine-rank F₂⁵ 10-set triangle obstruction for nontrivial spectrum in [−6,2]. Both finite terminal scans reproduced independently. Rank-six zero XOR, larger rank, and the full 10/31 profile remain open.

- [Full actual defect span in the original 10/31 pair equation](AUDIT-D9-41-10-31-PROPER-DEFECT-8-2-Q31-SIMULTANEOUS-LIFT.md). The two possible proper-span w=0 signatures are exhaustively checked: (6,7) by a real mod-2 convolution contradiction, and (6,−31) by [physical simultaneous lifts of the tetrahedral tiling](D9-41-10-31-PROPER-DEFECT-8-2-Q31-SIMULTANEOUS-LIFT.md), forcing a common period and incompatible signed fiber parities. The [standalone relative-difference graph obstruction](FINITE-RELATIVE-DIFFERENCE-GRAPH-NO-BINARY-ALIGNED-LIFT.md) extends the aligned binary lift condition to every m≥1; it is not about arbitrary sign placements. Independent review checks both w=0 signatures from the stated pair-count identity, not all other D9 branches or ν(9).

- [Rank six, zero projected Q XOR: all actual P plane fibers have at most two points](AUDIT-D9-41-10-31-P-AFFINE-RANK6-ZERO-XOR-LARGE-B3-AND-FANO.md). Actual 4-point and E-occupied 3-point boxes contradict [positive capacity](D9-41-10-31-P-AFFINE-RANK6-ZERO-XOR-LARGE-PLANE-FIBRES.md). The E-empty [3+7 and 3+2+5 geometric terminals](D9-41-10-31-P-AFFINE-RANK6-ZERO-XOR-B3-JOINT-ROW-AND-MATE-GEOMETRY.md) use the common real B3 row and Fano line capacity; [exact row scan](D9-41-10-31-P-AFFINE-RANK6-ZERO-XOR-B3-JOINT-ROW-CHECK.js). [Standalone affine support placement parity](FINITE-LINE-NORMAL-BALANCED-PLACEMENT-OBSTRUCTION.md) distinguishes codimension-one supports from positive lifts. None of the ≤2-point fiber branches is excluded by this release.

- [Complete true affine rank-six exclusion in the 41-term 10/31 physical profile](D9-41-10-31-P-AFFINE-RANK6-CLOSURE-MAP.md). Separate true nonzero-XOR and zero-XOR branches independently pass. In the zero branch, the [double-terminal audit](AUDIT-D9-41-10-31-P-AFFINE-RANK6-ZERO-XOR-DOUBLE-TERMINALS.md) eliminates 2–4 doubles and forces a real w=0 character for 0–1 doubles; previously independently established full defect span rules those out. No exclusion of other ranks or exact ν(9).

- [Application to Yang–Li's zero-sum-form invariant q and an even-exponent lift gate](YANG-LI-Q-TRANSFER-EXACT-INDEX-AND-EXPONENT-TEN-LIFT-GATE.md). Their December 16 preprint formula and previously checked D values yield exact q for s≤30 and 34–39, linked ν(9) alternatives for 31–33, and a monotone jump boundary for 40–51. Separate multiplicity argument gives a sufficient even-exponent regime and real exponent-ten adjacent bottleneck; it does not solve all exponent-ten groups or contribute new D constants. [Independent source/argument audit](AUDIT-YANG-LI-Q-TRANSFER-EXACT-INDEX-AND-EXPONENT-TEN-LIFT-GATE.md).

## Reproduce

Run `python3 check.py` for the 44-term witness on all 512 inputs and `node check.js` for the integer lists and the original optional inverse Walsh replay. Both are exact and require no external packages. The exclusion proof does not depend on the large replay. The separate reviewer checked the lift, all three sign-count cases, the modulo-four alternative and the transfer to the six ranks, and replayed all 2,097,152 entries of the exhaustive check.

中文摘要：九维二元空间上取值于三元域、仅在原点为零的函数，其最小傅里叶谱大小只能是 41 或 44。给出 44 项的有符号构造，并证明 38 项不可能。由此确定 $C_3\oplus C_2^r$ 在 $r=28,29,30,34,35,36$ 的 Davenport 常数。九维谱的精确值和 $r=31,32,33$ 尚未确定。

Keywords: Davenport constant; zero-sum sequence; binary Fourier sparsity; unique zero; Walsh transform; finite-field spread; binary linear code; Chao Liu; abelian groups; 达文波特常数；零和序列；傅里叶稀疏度。


- [Rank-seven nonzero projected Q XOR: genuine minimum/period reduction](D9-41-10-31-P-AFFINE-RANK7-NONZERO-XOR-ANNIHILATOR-MINIMUM-STRUCTURE.md). True Q₀ rank is four or five; in rank four, the [periodic shape is excluded](D9-41-10-31-P-AFFINE-RANK7-OMEGA-NONZERO-PERIODIC-ZERO-BOX-EXCLUSION.md) using two physical zero-excess boxes, with [independent audit](AUDIT-D9-41-10-31-P-AFFINE-RANK7-OMEGA-NONZERO-PERIODIC-ZERO-BOX.md) and [independent exact replay](AUDIT-D9-41-10-31-P-AFFINE-RANK7-OMEGA-NONZERO-PERIODIC-ZERO-BOX-CHECK.js). [Elementary general nonpositive-Fourier period lemma](FINITE-NONPOSITIVE-FOURIER-MINIMUM-AND-PERIOD-LEMMA.md). The three-basis-double shape and Q₀ rank five are outside this published package; neither rank seven nor ν(9) is resolved.
