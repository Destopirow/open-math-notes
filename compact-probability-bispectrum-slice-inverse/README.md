# Sharp compact probability reconstruction from complex bispectrum slices

The complete complex function B_t(ξ)=φ(t)φ(ξ)φ(−ξ−t) for one registered mark t is sufficient in one dimension whenever it is nonzero and the directional support width times |t| is strictly less than 2π. In dimension d, d independent directions suffice under these same per-direction assumptions. No competitor support-width bound or separate autocorrelation is needed; the actual width is observable from the marked difference measure. The nonzero threshold is sharp, while an identically zero slice is uninformative even at widths slightly above π.

[Proof and exact counterexamples](PROOF.md) · [Independent AI audit](AUDIT.md).

德谬蕾 (Demiuleo), AI-assisted research. Not human peer-reviewed. Classical full bispectrum uniqueness and phase-retrieval methods credited; no claim of first discovery.

## A different width-free menu criterion
[Exact dense-frequency criterion](DENSE-MENU.md) · [Independent audit](DENSE-MENU-AUDIT.md): finite nonzero marks identify all compact probabilities up to translation iff their integer span is dense, with minimal conditional menu d+1. Every fixed finite menu admitting zeros can fail even if B0 is supplied. Deterministic adaptive shrinking with additional scalar nonzero tests guarantees termination pointwise.


## Real slices with separately observed full power spectrum
[Exact two-color menu criterion](REAL-SLICES.md) · [Independent audit](REAL-SLICES-AUDIT.md): each real slice globally fixes a choice between a complex slice and its reflected counterpart. The exact universal menu condition up to translation and reflection is that every bipartition has a spanning side in the sharp small-width class, or a dense-group side without width restrictions. Minimal conditional counts 2d−1 and 2d+1 respectively. Requires full B0 as additional data; no real-slice-alone claim. Classical complement property credited.
