# Unital isospectral qubit channels with adjacent direct EB indices

Developed with AI assistance, with a separate independent AI proof check; not human peer reviewed.

**Theorem.** For every integer \(N\ge1\) there are two unital qubit CPTP maps, with rational Bloch matrices, strict complete-positivity margins and the same three distinct positive rational Bloch eigenvalues, whose direct (unfiltered) entanglement-breaking indices are \(N\) and \(N+1\). One Bloch matrix is diagonal and the other nonnormal and diagonalizable. Their full channel spectra agree at every positive power, even when those spectra are individually labelled by the power.

### Proof

For unital qubit maps the Pauli transfer matrix is \(1\oplus M\). Independent input and output unitary conjugations act by two rotations in \(SO(3)\) on \(M\), preserving CPTP and EB. A positive-determinant \(M\) can thereby be put in diagonal form with all three (positive) singular values on the diagonal. Consequently the EB test is \(\|M\|_*\le1\), with \(\|\cdot\|_*\) the sum of singular values, and the direct index is \(\min\{k\ge1:\|M^k\|_*\le1\}\). These are [Ruskai, Eq. (5) and Theorems 4 and 8](https://arxiv.org/pdf/quant-ph/0302032v3) and [Lami–Giovannetti, Eq. (21)](https://arxiv.org/pdf/1411.2517v3). The rotations certify each map or power; they are not inserted between repeated gates.

Fix \(t=3^{-1/N}\in(0,1)\) and \(h=(1-t)/(2(N+1))>0\), and start with \(D=tI_3\) and \(T=tI_3+hE_{12}\). The sum and difference of the first \(2\times2\) block's singular values are \(\sqrt{4t^2+h^2}\) and \(h\) respectively, by their sum of squares and product; the third singular value is \(t\). Both tetrahedron inequalities are strict:
\[
 \sqrt{4t^2+h^2}<1+t,\qquad h<1-t.
\]
For the first, even replacing \(h\) by \((1-t)/2\) leaves the squared margin \((1-t)(13t+3)/4>0\). The diagonal \(D\) is strictly CPTP as well. As \(E_{12}^2=0\), the shear in \(T^N\) is \(Nt^{N-1}h\ne0\); the same singular-value formula gives \(\|T^N\|_*>3t^N=1\). At the very next step,
\[
 \|T^{N+1}\|_*
 \le 3t^{N+1}+(N+1)t^N h
 =t+\frac{(N+1)h}{3}
 =t+\frac{1-t}{6}<1.
\]
For \(D\), depth \(N-1\) has norm \(3t^{N-1}>1\), and depth \(N\) has norm exactly \(1\). If \(N=1\), the depth-zero matrix here is the identity and is not EB.

Now multiply both matrices by a common scalar slightly below \(1\). The diagonal matrix's depth-\(N\) inequality is then strict, and by continuity all the other strict finite-depth and CPTP inequalities are retained. Perturb the three shared diagonal entries to nearby distinct rationals in \((0,1)\), and the shear entry to a nearby positive rational, retaining these strict inequalities by continuity. Both channels have exactly the same eigenvalues, including the forced \(1\); the simple Bloch spectra ensure diagonalizability. The triangular one is nonnormal: the first diagonal entry of \(TT^\top-T^\top T\) after perturbation is the squared nonzero shear. Once a power is EB, later powers are EB because the EB channels form a composition ideal. Thus the strict inequalities at \(N-1,N\) and \(N,N+1\) prove the claimed adjacent indices, not just different behavior at one depth.

For an exact small illustration, take \(\operatorname{diag}(29,30,31)/100\) and add \(40E_{12}/100\) to the second matrix. At depth one the diagonal nuclear norm is \(90/100\), while the sheared one has \(\sqrt{5081}/100+31/100>1\) since \(5081>69^2\). Its CPTP tests follow from \(5081<131^2\) and \(1601<69^2\). At depth two its diagonal entries have numerators \(29^2,30^2,31^2\) and shear numerator \(40(29+30)\) over \(10^4\). Its nuclear norm is at most \((29^2+30^2+31^2+40(29+30))/10^4<1\). This illustration is not needed for arbitrary \(N\).

### Priority boundary

General spectral nonidentifiability of the direct index is already implicit in [Lami–Giovannetti, arXiv:1411.2517v3, Example 1, Eqs. (23), (26)–(28)](https://arxiv.org/pdf/1411.2517v3#page=5). For fixed \(0<p<1\), their generalized amplitude-damping channels have power spectra \(\{1,p^{k/2},p^{k/2},p^k\}\) independent of \(\gamma\); the direct index depends on \(\gamma\) and can change from finite to infinite. Adjacent finite indices are also implicit there: choose \(p\) so \(p^N<f(1/2)\), and choose two temperatures whose EB thresholds \(f(\gamma)\) lie respectively in \((p^N,\min(p^{N-1},f(1/2)))\) and \((p^{N+1},p^N)\), using that \(f\) runs continuously from zero to \(f(1/2)\). Their displays already settle that broad nonidentifiability, with nonunital maps permitted and with a repeated Bloch eigenvalue. [Wolf–Pérez-García, arXiv:1005.4545v1, §III, Proposition 2 and Theorem 1](https://arxiv.org/pdf/1005.4545v1) concern spectra attainable by qubit maps (including unital realizations), not simultaneous index control in the two realizations. The explicit narrower increment here is adjacent arbitrary finite indices *with both maps unital*, strictly CPTP, and the same simple positive rational Bloch spectrum.

[Helsen–Battistel–Terhal, Eqs. (12)–(13) and Appendix IV A](https://arxiv.org/pdf/1904.00177) identify the ideal no-SPAM trace sequence with power traces and distinguish its SPAM-weighted counterpart. The former is identical for these channels; the proof does not claim identical raw amplitudes under general preparation and measurement. [Hanson–Rouzé–França](https://doi.org/10.1007/s00023-020-00906-4) analyze eventual EB and its times; our finite indices are consistent with that theory. The statement does not concern intermediate filters, their optimization, numbers of experimental samples, or any conjecture about them.