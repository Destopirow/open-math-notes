# Ordered quantile shear for averages of uniform samples

If X and Y are independent and uniform on any measurable set of positive finite volume, the distribution of θX+(1−θ)Y stays a definite total-variation distance from the original law. The proof uses two tails of a projection and a linear change of variables, not convexity or a diameter bound. In one dimension the lower bound is exactly θ(1−θ), attained by intervals for all 0<θ<1.

**Transfer.** Quantile shear gives a bound for nearly flat densities. Combined with reflection–Moyal identities, it gives an explicit additive gap of approximately 0.000382271 nat above ln(2π) for one-mode Wigner-positive Shannon entropy, without an energy cap. He already proved a strict explicit gap; this larger constant is relative to the guarantee printed in Theorem U.1, not a claim about the optimal entropy floor or its attainment.

在实线上，两份独立均匀样本的加权平均，与原分布的总变差距离至少为 θ(1−θ)，区间取等。概率工具也能给单模 Wigner 熵一个显式下界。

- [The classical tool, proof, and exact constant](QUANTILE-SHEAR-AVERAGES.md)
- [The Wigner and purity transfer](WIGNER-MIDPOINT-REDUCTION.md)
- [Independent audit, replay scope, and primary sources](AUDIT-QUANTILE-SHEAR-WIGNER.md)

```sh
node audit-quantile-shear-independent.js
```

AI-assisted work with independent AI proof review and exact example replays.
