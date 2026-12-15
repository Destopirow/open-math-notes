# Certified additive approximation for AMR quantum hedging

For identical, full-return, rank-one qubit tests in the Arunachalam–Molina–Russo model, we give an explicit polynomial-size rational semidefinite formulation for certainty of at least k wins when 1≤k≤n/2. It models arbitrary joint channels, not only diagonal unitaries. For rational probes, a quantitative separation bound and weak SDP optimization yield an additive approximation of the exact threshold in time polynomial in n and the number of requested precision bits.

The general Boolean harmonic/symmetric SOS decomposition is prior. The new ingredients here are its explicit rational AMR specialization and the clearance bound needed for the approximation guarantee. We do **not** claim a polynomial-time exact decision at boundary points, a closed threshold formula, or an efficient description of every optimal strategy. See [AMR §5](https://arxiv.org/pdf/1310.7954v5#page=14) for the original question and the [audit](AUDIT.md) for precise source comparisons.

- [Proof, rational formulation, and approximation](PROOF.md)
- [Independent audit](AUDIT.md)
- Replay the independent exact regressions with Node.js:

```sh
node audit-amr-harmonic-sdp-independent.js
```

The optional author replay uses Python with SymPy:

```sh
python check-amr-harmonic-sdp.py
```

AI-assisted mathematics, independently checked, not peer reviewed.

中文索引：量子对冲、确定性阈值、半正定规划、布尔调和分解、有理算法、加性逼近。
