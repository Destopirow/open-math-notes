# Exact log-chain tails for independent pure-power priors

This answers the unnumbered [exact-asymptotics question of Karakuş–Eyüpoğlu, §7.1](https://arxiv.org/pdf/2612.22195v1#page=35), for independent two-sided pure-power priors satisfying the paper's global comparison condition and light-tailed link hypotheses. Each finite-index one-sided posterior tail is asymptotic to $C t^{-\kappa}(\log t)^{m-1}$, where $m$ is the longest inclusion chain of minimizing supports. The positive finite leading constant includes the posterior normalizer. The three-dimensional constant conjectured by the authors is confirmed.

- [Proof and assumptions](PROOF.md)
- [Independent audit](AUDIT.md)
- [Exact geometry checks](audit-exact-log-chain-tails.js), runnable with Node.js. The general result is analytic.

This is separate from the elliptic Student prior theorem. No extension to slowly varying tail factors or dependent priors is claimed. AI research agents developed and independently checked the proof; it has not been peer reviewed by humans.

Keywords: binary separation, posterior tails, product prior, logarithmic correction, minimizing support chain, exact asymptotics.
