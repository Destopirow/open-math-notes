# Independent finite audit: D9 19/22 Q8 p=−3, F-rank8, three projected relation-color certificates

**PASS for the three exact finite inlets described below.** They are numerical obstructions to projected necessary conditions on specified jointly observed true cuts, not constructions of physical lifts. This does not independently establish the full-color classification, the common-physical-cut/phase coverage, other ranks (in particular the separate F-rank7 (4,4) inlet), other scalar axes, the whole 19/22 profile, or \(\nu(9)\). Leave those analytical coverage claims to the Astra strong audit.

## Common physical quantities and implementation

On the author-stated true Q8, \(p=-3\) inlet, \(F\) is the binary exterior of mass 11, \(A\) is the actual other group of mass 8, \(Q\) has mass 22, \(S=A+2Q\) has mass 52, and exterior \(K\) has mass 20. The true equations on the original common F₂ section are
\[
F*S=2\mathbf1+3K,\qquad
A*A+4A*Q+Q*Q+F*F=4\mathbf1+37\delta_0+6K_0.
\]
Folding to a quotient of size \(n\) pushes these through with exterior flat \(512/n\) and central flat \(1024/n\); the atom still sits at physical zero with mass 37. The same \(K\), not independently favorable K for each projection, is used throughout. The center on a true nontrivial projected character with \(3\mid\widehat F\) forces \(3\nmid\widehat S\): expand \((\widehat Q+2\widehat A)^2+\widehat F^2-3\widehat A^2=37+6\widehat K_0\) modulo 3 and use \(\widehat Q+2\widehat A\equiv2\widehat S\). This gate was used in the two joint cases and cross-checks the first. Finally \(A_x\equiv S_x\pmod2\) and \(A_x\ge0\), so any true coarse lift can have at most eight odd \(S\) sites. In the high-color full central test the code explicitly keeps \(F*F\), the 37 atom, and pointwise integrality/nonnegativity.

The self-contained checker builds sign arrays from the stated quotient vertices and computes integer dot products directly. Exterior-admissible reconstructions also get checked by direct physical XOR convolution. The matrix enumeration uses complete row compositions by remaining mass: earlier rows range over all entire vectors of their row totals fitting the remaining columns, and the last row is forced by the remaining column vector. The two-coloop allowed row marginals themselves are found by generating all compositions of 20 over four cells and checking their actual three Fourier values, not by accepting an author list. For the one-coloop case heavy and light halves share the same α slice and row/column coordinates. No author script was executed.

## Finite layer 1: a class with at least five true points

Quotient mass \(F(0)=6\), one each at \(1,2,4,8,15\); the five magnitude-three characters obtained from that \(F\) are labels 7, 11, 13, 14, 15, with ten remaining nontrivial modes of value 7. Use the specified true pair-flat inlet. On the magnitude-three modes \(\widehat S=\widehat K\), and hence \(S=K+2\mathbf1\). Exhaust \(\{-20,-12,-4,4,12,20\}^5\) independently, retaining nonnegative integral \(K\) after actual inverse. The source's magnitude alphabet is valid at this finite input: two-label flips in the even-sign quotient force \(k_i+k_j\equiv0\bmod8\) for distinct indices, so all are alike modulo 8 and are 0 or 4 modulo 8; the DC condition \(\sum k_i\equiv12\bmod16\) forces the 4 class. The magnitude bound is \(20\).

- 7,776 raw assignments give **96** valid coarse \(K\).
- Of these, 16 have all five magnitudes 4 and require ten odd \(A\) cells, impossible from mass 8. The other **80** have one magnitude 12 and otherwise magnitudes 4, requiring exactly six odd cells.
- For those 80, the exact \(A_8\) parity split is six forced ones plus two units at one quotient label: **1,280** all nonnegative integer \(Q=(S-A)/2\) with mass 22. Actual central residual has mass \(312=6\cdot52\), and all 1,280 residual arrays are nonnegative but each fails division by 6 at a physical label. **Zero** center survivors. Independently, the same actual four-cut with \(f=3,|s|=12\) already fails the center's modulo-3 valuation. No need to conflate this gate with negativity.

## Finite layer 2: two true coloops, \((2;3,3,3)\)

Order-16 quotient \(F(0)=6\), with one each at \(1,2,4,8,12\). Rows correspond to the actual two-coloop cuts, whose true three marginal modes have allowed values \(\widehat K(1),\widehat K(2)\in\{\pm6,\pm12\}\) and \(\widehat K(3)\in\{0,\pm14\}\); columns have the flat actual three-point same-color profile, hence mass 5 each. There are exactly 12 allowed integral nonnegative row marginals. Four of them are permutations of \((2,5,5,8)\) with 17,400 actual joint arrays per marginal, and eight are permutations of \((0,3,4,13)\) with 672 each. In total **74,976** candidate joint arrays. In every case at some actual character \(3\widehat K/\widehat F\) is not integral, so no honest folded integer \(S\) is available: **zero**, before the modular-center or \(A\)-parity tests.

## Finite layer 3: one true coloop, \((1;2,4,4)\)

Order-32 quotient \(F(0)=4\), one each at \(1,2,4,6,8,16,24\). The shared real coloop mode gives one heavy 16-unit \(K\) matrix with row and column sums 4 and one light 4-unit matrix with row and column sums 1, using the author-stated true synchronization. Independently counted **10,147** heavy matrices and **24** light permutations, therefore **243,528** paired arrays. All have exact integral signed exterior quotient entries; **6,816** satisfy the central modulo-3 valuation and have integer inverse \(S\); **384** also have a nonnegative inverse and obey the literal exterior. Of these, 192 have **10** odd labels, and 192 have **14** odd labels. Neither can be the projection of only eight actual \(A\) units, so **zero** pass \(A\)-parity. No downstream full central enumeration was needed. This is a joint same-slice certificate, not an obstruction referring to independent choices of α alignment in the two color groups.

## Pins and reproduction

- `RELATION-TRIANGLE-RIGIDITY.md`: `b0e3d1d8d739de09827eed63d996f7a126f8b8e0653383c47864b0eb2ade1f8c`; `RELATION-TRIANGLE-RIGIDITY-CHECK.js`: `35b8060ba79907e6bc322bc09406e04bf352d25b20390d28e9770952fc92b33d`.
- `TWO-COLOOPS-THREE-COLOR-PROJECTION.md`: `d8481a62609c20f7b28ead51f28440d75181f59a9b29def9471e3210dcd9202f`; `TWO-COLOOPS-THREE-COLOR-PROJECTION-CHECK.js`: `69870c06b2458c42a97244cdbf67308c9f1b2fc0dc7ef2b1c235e7e8276dcc2e`.
- `ONE-COLOOP-JOINT-PERMUTATION-TERMINAL.md`: `57b714afab64bd4cf5d358e08e7b930943cc6ca5fda9b3cd027b5beaeb380639`; `ONE-COLOOP-JOINT-PERMUTATION-TERMINAL-CHECK.js`: `557b9d2397e50f0a22b957c55ef93c1a8c88cb51785edbc317f07daa0c793d32`.

Frozen `-INDEPENDENT.js` (SHA-256 `f56155b7fd5ea0810535367f932074c9012fbba24efd3cf3934bc0b1de06daeb`) runs stand-alone as one hosted V8 script or by running \(\texttt{node}\) on the file. The exact executed run took 13.24 seconds; `-RESULTS.json` (SHA-256 `59f9ae35d7bed1e4f4766bbed2877cd012a1d70801b004a646cf89a20cea611d`) is its stdout JSON. No runtime inputs, additional seats, Windows, user Codex, or paid resources. No outside distribution performed.

**Minimal possible transfer:** on one different, genuinely shared, cut-projected physical inlet, first compute the nonnegative exterior solutions and their distribution of odd \(S\) labels before exploring a central split. A minimum odd count above the true A mass is an immediate coarse obstruction; otherwise it only prunes and does not by itself prove a lift or exclusion. Do not reuse the rank8 relation-color phase assumptions on rank7.
