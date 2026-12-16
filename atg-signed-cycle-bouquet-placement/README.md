# Direct arithmetic tensor geometry: optimal line placement for signed-cycle bouquets

For unbalanced signed cycles meeting at a single vertex, place the edges at equally spaced line slots. The original ATG Gaussian cut functional is minimized by putting each cycle in a consecutive block and the two longest cycles at the ends.

For \(n\ge2\) cycles with \(M\) total edges and two largest lengths \(\ell_1,\ell_2\), let \(q\) be the finite abelian alphabet size and \(t\) its 2-torsion size. The exact optimum in base two is
\[
 (M-n)\log_2 q +(M-\ell_1-\ell_2+1)\log_2(q/t).
\]
For lengths 3, 5, 7 and alphabet \(\mathbb Z/4\), two equally good peak-width layouts have different integrated prices: 28 and 32. The full trellis cut profile does contain the information; this result does not claim otherwise.

直接用算术张量几何原文的高斯切割公式，求出共点非平衡有号环在等距槽上的全局最优排法：环内连续，两个最长环放两端。

- [Proof and primary sources](PROOF.md)
- [Independent general proof audit](AUDIT.md)
- [Independent incidence and flattening replay](audit-atg-odd-bouquet.js): run `node audit-atg-odd-bouquet.js`.
- [Additional exact order enumeration](verify-example.js): run `node verify-example.js`.

AI agents developed and independently checked the result. It has not been peer reviewed. It does not resolve a conjecture or verify the general ATG theory.
