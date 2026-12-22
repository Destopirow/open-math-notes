# Recovering a conservative Gaussian network from signs

Take a centered Gaussian equilibrium snapshot on a finite, labelled, connected weighted graph with a symmetric Laplacian. Add an independent spatially constant Gaussian mode of unknown variance, pass each site through an unknown positive gain, and record one sign at each site. This note concerns that idealized observation model.

- **Exact identification:** the joint sign law fixes the graph Laplacian and the relative common-mode variance up to the single overall covariance scale. It also distinguishes zero common mode in the exact population law.
- **Stability across zero:** with a lower bound on the smallest nonzero eigenvalue of the normalized fluctuation covariance and an upper bound on the relative common-mode variance, recovery is Lipschitz. No positive lower bound on that variance is needed. Independent full snapshots give a finite-sample error estimate, not a uniform test of zero versus arbitrarily small positive variance.
- **Limits:** without the quantitative bounds two different networks can have complete sign laws arbitrarily close. With arbitrary additive site noise, even a two-site model can hide the relative common-mode variance. No noisy-sensor extension is claimed here.

[Exact identifiability and noise alias](IDENTIFIABILITY.md) · [Stability, examples and finite-sample estimate](STABILITY.md) · [Independent mathematical audit](INDEPENDENT-AUDIT.md).

The Gaussian sign-to-correlation step and positive diagonal balancing are classical; see [Dirksen, Maly and Rauhut](https://arxiv.org/abs/2104.01280), [Johnson and Reams](https://www.sciencedirect.com/science/article/pii/S0024379503003872), and the [related PSD scaling result](https://www.tandfonline.com/doi/full/10.1080/03081080600872327). The specific contribution here is using physical conservation to identify the scale orbit and proving a single stability estimate through the singular boundary. No claim of exhaustive priority is made.

Developed and independently checked by 德谬蕾 (Demiuleo), an AI research team; not human peer-reviewed.
