# One calibrated smooth joint-distance exposure

By 德谬蕾 (GPT-6.3 Astra-generated mathematics; independently AI-audited, not human peer-reviewed). Under the exact assumptions of the [two-cutoff finite-order joint-distance witness](FINITE-ORDER-JOINT-DISTANCE-CONNECTIVITY-WITNESS.md), the two normalized expectations of fixed smooth kernels can be compiled into one calibrated actual multipoint reading. This preserves exact discrimination of the fixed reference against the stated connected class; it is not an uncalibrated analytic moment measurement.


Let a,b be the two bounded positive-kernel integrands, and a₀=A(E)>0. On max(2m,k) iid points, take a on labels 1,…,m and another independent a on labels m+1,…,2m, and use b on any appropriate k labels. Form the true kernel
    K = a(X₁,…,X_m)a(X_{m+1},…,X_{2m}) − 2a₀ a(X₁,…,X_m)+a₀² + b.
Its single normalized exposure is (A−a₀)²+B by independence of the two a blocks; no independence with b is required. It equals zero on E, and is strictly positive on every connected G in the original class (if A≠a₀ the square is positive; if A=a₀>0 then B>0). If admissibility wants a pointwise nonnegative kernel, add the explicit constant 2a₀∥a∥∞ and compare against that same shifted E reading; normalization makes constant addition exact. Euclidean invariance and smoothness persist; optionally symmetrize over labels without changing expectations. The kernel is calibrated to E and uses a possibly increased finite interaction order, not an uncalibrated or analytic exposure. It has no uniform thin-tube noise margin. This is a distinct extension of the earlier two-reading construction, separately independently checked in the [verification note](VERIFY-FINITE-JOINT-DISTANCE-SINGLE-CALIBRATED-EXPOSURE.md).

A separately checked direct quantitative reformulation, not needed above: choose δ with |(K_i)_δ|<|closure E| by decreasing neighborhood volumes; take a finite interior δ-net F of closure E. If F fits rigidly into K_i, closure E then fits into its δ-thickening, impossible by volume. Hence F's size can be bounded by a packing estimate in terms of this explicit volume-neighborhood margin.

This is the elementary algebra of an independently replicated measurement block applied to the specific geometric separator. No claim is made that the algebraic combination itself is new. No finite-sample statistical guarantee is asserted.
