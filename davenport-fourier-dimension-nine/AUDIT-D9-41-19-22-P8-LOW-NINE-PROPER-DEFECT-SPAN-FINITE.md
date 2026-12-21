# Independent finite audit: actual D9 19/22 P8, q=0, nine-unit proper defect span

**PASS for the three proper-span finite cases \(n=4,8,16\)** under the actual P8/q=0 nine-unit inlet. No actual profile can map to a coarse survivor in these cases. No assertion that any exterior-only coarse row lifts physically. This audit does not redo \(n=2\) packing or the full-affine branch; those belong to the separate second-seat theory audit. Nothing here covers other scalar rows, P9, the whole 19/22 profile, or \(\nu(9)\).

## Actual variables and equations

Use one true order-256 affine section with binary minority \(P\) of mass 19, Q-center \(C\) of mass 11, and Q-exterior \(F\) of mass 11. The author checker's local variable \(\texttt{P}\) is actually \(C\), not actual minority \(P\); the complementary array has mass 19. This naming is made explicit in the independent script, with the parity chosen on true \(C_{11}\). On the physical section the inlet being audited has
\[
F*(2P+C)=2\mathbf1+3K_1,\qquad
P*P+4P*C+C*C+F*F=4\mathbf1+37\delta_0+6K_0,
\]
with masses \(K_1=9,\ K_0=63\). Folding by the direction of the actual affine defect support of \(K_1\) lets its coset map to \(0\) by an exterior-only translation. It changes neither \(F*F\) (the doubled shift is zero in this characteristic-two additive group) nor the central \(37\delta_0\) atom. The quotient map pushes forward convolution exactly and multiplies flat terms by \(W=256/n\), leaving the atom as a single mass 37. Bars are omitted below for folded quantities only.

With \(S=2P+C\) of mass 49, the actual folded exterior is \(F*S=2W\mathbf1+27\delta_0\). At every nonidentity character the factors have product 27. The magnitude of \(\widehat F\) is at most 11, so it is 1, 3 or 9, and \(\widehat S\) is always divisible by 3. Integer Fourier inversion is valid modulo 3 since \(n\) is a power of two. It gives \(S=\rho\mathbf1+3Z\) with nonnegative integral \(Z\), where \(\rho\in\{1,2\}\) is the unique residue with \(n\rho\equiv49\pmod3\). Then \(F*Z=((2W-11\rho)/3)\mathbf1+9\delta_0\). This handles the necessary quotient, not a sufficient physical construction. For \(n\ge32\), already \(n\rho>49\) (at 32, \(\rho=2\)), a separate immediate mass obstruction.

## Independent finite evidence

Enumerated every labeled weak composition of \(Z\) by remaining mass, with a binomial exact count check. For each, the script computes direct dot products with actual characters \((-1)^{\langle b,x\rangle}\), tests the nonidentity integer factors, and inverts with true DC 11 by direct sums, not the author's FFT or scoring routine. It separately verifies both \(F*Z\) and \(F*S\) by physical XOR convolution. For each successful exterior row the script exhausts all \(C_{11}\) with \(0\le C_x\le S_x,\ C_x\equiv S_x\pmod2\), sets \(P=(S-C)/2\), and confirms actual 19 and 11 masses. The center is recomputed by four direct convolutions, including \(F*F\), and checks exact pointwise nonnegativity and division by 6 after subtracting \(4W\mathbf1+37\delta_0\). Its residual mass is always \(378=6\cdot63\). The extra folded cap \(W\) does not remove a candidate of mass at most 19 on any surviving exterior row; only \(n=4,8\) have rows and both have \(W\ge32\).

| \(n\) | \(\rho\) | \(Z\) mass | Compositions | Allowed nonidentity factors | Nonnegative integer exterior rows | Central splits tried | Central survivors |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 4 | 1 | 15 | 816 | 92 | 52 | 1,664 | 0 |
| 8 | 2 | 11 | 31,824 | 1,296 | 8 | 288 | 0 |
| 16 | 1 | 11 | 7,726,160 | 29,248 | 0 | 0 | 0 |

All rejected inversions at the factor-passing stage have a negative \(F\) entry; none have a fractional entry. For \(n=4\), 576 central splits have a negative residual and the other 1,088 do not; **all 1,664** fail pointwise division by 6. For \(n=8\) the residuals are nonnegative in all 288 splits, but **all 288** still fail pointwise division by 6. All tested residuals remain even pointwise after subtracting the correct atom. Thus tests of positivity or odd/even parity alone do not exhaust the real central gate.

## Short analytic cross-check of the same three cases

Reduction modulo 3 makes the center independent of the \(P/C\) split. Pointwise \(P\equiv C-\rho\mathbf1 \pmod3\) because \(2P+C=S\equiv\rho\mathbf1\). With \(4\equiv1\pmod3\), expanding the three central terms gives
\[
P*P+4P*C+C*C\equiv n\rho^2\mathbf1\equiv W\mathbf1\pmod3,
\]
since all \(C*C\) and mixed \(\rho|C|\) contributions have coefficient 3, \(n\rho\equiv49\), and \(nW=256\equiv1\). Therefore the actual center requires \(F*F\equiv\delta_0\pmod3\); the atom has \(37\equiv1\). Any nonidentity character then has \(\widehat F^2\equiv1\pmod3\), so the exterior factor restriction forces \(\widehat F=\pm1\), hence \(\widehat Z=\pm9\). The integer inversion identity gives \(n Z_x\equiv |Z|\pmod9\) at every \(x\). For \(n=4,8,16\) the residues of \(Z_x\) are respectively \(6,7,8\bmod9\), forcing total masses at least \(24,56,128\) against \(15,11,11\). This is an independent proof of the exclusions, not just an empirical divisibility observation. At \(n=2\) the same congruence only requires \(Z_x\equiv3\pmod9\) and gives no contradiction, as expected. The full-affine branch does not admit this supported-defect folding and is not inferred here.

**Minimal possible transfer:** apply the modular cancellation to one other genuine signed profile only after verifying that its folded central flat equals \(n\rho^2\) mod 3 and the central atom is the appropriate unit. Then test whether its exact exterior products restrict the surviving Fourier magnitudes sufficiently for a residue-class mass contradiction. An arbitrary observed or fitted Walsh row is not an inlet for this argument.

## Reproduction and pins

Standalone `-INDEPENDENT.js` (SHA-256 `b610f28e2dd6fef6c7bb842b61f31725d7cf19cd570a32b36eac015e41ee6386`); run as a single script in hosted V8 or use \(\texttt{node}\) on the frozen file. Executed full run, 21.2 seconds. Recorded output `-RESULTS.json` (SHA-256 `a556f626aeac078762528ee6d2b5acaf01e4456f13003a351af05f0cd95e74d4`). No external runtime input or author code was executed; no user Codex, Windows, or added resources were used. The following three are exact author/theory input snapshots; only read:
- Author main \(\texttt{D9-41-19-22-P8-LOW-NINE-PROPER-DEFECT-SPAN-EXCLUSION.md}\): `ebaee90eeca0af8b0acfab1060ef8c873e1b1664293a6216c22fdeef2aa8250a`.
- Author finite logic \(\texttt{D9-41-19-22-P8-LOW-NINE-PROPER-DEFECT-SPAN-EXCLUSION-CHECK.js}\): `9d4d017607daffbf6b0872216fea7706b815dd32e8e970f5b6ea7aa2bbc7312b`.
- Independent second-seat theory \(\texttt{AUDIT-SECOND-SEAT-D9-19-22-P8-LOW-NINE-PROPER-AND-FULL.md}\): `da1edef7f25b1aba0dc6a2f315d909281975e10beb8d4a5873c7efc9f3bb3b80`.
