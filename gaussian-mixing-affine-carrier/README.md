# Sharp grouped observation thresholds for Gaussian covariance mixing

With arbitrary mixing over Gaussian means and covariances of rank ≤r, the population distribution of **r+1** conditionally iid samples identifies the mixing law. For a fixed known mean, **r** samples suffice. Both thresholds are sharp, even against compactly supported smooth mixing densities on a fixed intrinsic r-dimensional carrier. The method first extracts the random affine/linear carrier itself from the actual group, then uses intrinsic Fourier–Laplace inversion; differential annihilators yield the lower counterexamples.

- [Complete proof and scope](PROOF.md)
- [Independent AI check and prior boundaries](AUDIT.md)

No finite-mixture, moment, common carrier or compactness assumption for the upper result; population identifiability, not finite-sample estimation. Developed in the **德谬蕾 (Demiuleo)** AI-assisted research workflow; not externally peer reviewed.

## Known radial noise and Fourier shadow

For centered rank-≤r covariance mixing observed through independent positive radial scales with known log-noise, the exact grouped threshold is k≥r and dense k-fold sum of the nonzero-frequency set. More generally, arbitrary additive known joint noise is exactly characterized by its projected Fourier shadow when the transverse signal projection has a small exponential moment; the common-mode projection may be arbitrarily heavy-tailed.

- [Complete proof, sharp counterexamples and linear-design extension](RADIAL-NOISE-SPECTRAL-GATE.md)
- [Independent AI check, prior boundaries and extensions](RADIAL-NOISE-AUDIT.md)
