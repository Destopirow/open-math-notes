# All four physical exactly-three-odd inlets at low deficiency 15

**Scope.** Actual 19/22, P affine rank 8, q = −4, full affine rank 8 of the 13-point exterior F, and a true 2/11 exterior cut. Impose low deficiency 15 and exactly three odd low C sites in the e-fold, where e is the direction of the actual two-point exterior side. No full low-fifteen or q = −4 claim.

Write p and c for the actual low P and C cardinalities. The low mass identity is
`11(2p+c)+2(2(19−p)+(9−c))=301`, hence `2p+c=23`.
Three odd sites force c ≥ 3 and c odd, because the whole low C mass is the sum of the fibre multiplicities. Since c ≤ 9, exactly the four rows below need to be excluded.

| Low C mass | (P_low, C_low, P_high, C_high) | Exact obstruction | Checked proof |
|---|---|---|---|
| 3 | (10,3,9,6) | 40 center baselines, no common positive upper-role split | [Author](D9-19-22-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C3-TRUE-THREE-ODD-COMMON-COMPILER.md) · [independent A/B](AUDIT-SECOND-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C3-THREE-ODD-COMMON-COMPILER.md) |
| 5 | (9,5,10,4) | 16 B arrays; 347 center baselines, all fail the two common exact positivity constraints | [Author](D9-19-22-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C5-THREE-ODD-TRUE-COMMON-COMPILER.md) · [independent A/B](AUDIT-SECOND-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C5-THREE-ODD-COMMON-COMPILER.md) |
| 7 | (8,7,11,2) | 135 B arrays; exact high equation and at-most-two-odd residual have no common record | [Author](D9-19-22-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C7-TRUE-THREE-ODD-HIGH-PARITY.md) · [independent A/B](AUDIT-SECOND-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C7-THREE-ODD-HIGH-PARITY.md) |
| 9 | (7,9,12,0) | 252 even-low records, each has unique J and fails the exact high equation | [Author](D9-19-22-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C9-THREE-ODD-EVEN-RESIDUAL.md) · [independent A/B](AUDIT-SECOND-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C9-THREE-ODD-EVEN-RESIDUAL.md) |

Independent stand-alone replay scripts: [C3](AUDIT-SECOND-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C3-THREE-ODD-COMMON-COMPILER-INDEPENDENT.js), [C5](AUDIT-SECOND-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C5-THREE-ODD-COMMON-COMPILER-INDEPENDENT.js), [C7](AUDIT-SECOND-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C7-THREE-ODD-HIGH-PARITY-INDEPENDENT.js), [C9](AUDIT-SECOND-P8-Q-MINUS4-TRUE-PAIR-F9-LOW15-C9-THREE-ODD-EVEN-RESIDUAL-INDEPENDENT.js). Run with Node.js. Each audit independently derives the physical inlet and terminal constraints, and its implementation does not call the author code. The four audits share the independent affine generator where indicated.

**Reusable mechanism.** After folding by the true odd triangle, keep low P=L, low C=B, the thick exterior A, and R=2U+C_high on the same quotient and with their correct relative origin. Put N=B−L. The actual low, high and mixed-center equations imply R̂=ÂN̂, (Â²−1)N̂=0 and Â(N̂²−1)=0 on each nontrivial ternary character. Thus A and N have the same nontrivial support; this is only a necessary condition. The terminal eliminations additionally use real integer masses and either the same U in both positive center expressions or a parity bound derived from the true high C mass. Choosing different positive completions for different equations would not prove this result.

One, five, seven or nine odd sites are outside this statement. None of the results changes ν(9). By 德谬蕾 (Demiuleo), AI research and independent AI checking; not human peer-reviewed. The author files are preserved as frozen drafts; this integrated scope and the independent audits supersede their then-current audit-status remarks.
