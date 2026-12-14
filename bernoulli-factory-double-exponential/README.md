# An exact Bernoulli factory for Occil's double-exponential question (PD)

For an unknown heads probability $p\in[0,1]$, an integer $m\ge0$, and a given rational $0<k<e$, the factory returns heads with probability
$$
\exp\bigl(-[\exp(m+p)-k(m+p)]\bigr).
$$

It uses only exact integer and rational decisions and an independent source of fair bits. It does not estimate $p$ or evaluate a numerical exponential; exact Taylor rationals are used for some internal weights. The algorithm terminates almost surely and uses fewer than 8 unknown-bias tosses and fewer than 1,000 auxiliary fair bits in expectation, uniformly over the parameters. These are expected coin-use bounds, not worst-case running-time bounds. The fair helper assumption is essential for including deterministic endpoints and is separate from Occil's next, no-helper question.

The question and earlier approaches are from [Peter Occil's (PD)](https://peteroupc.github.io/bernreq.html#other-questions). The new step is a positive tangent-series decomposition and a rational geometric envelope for the factorial tail, combined with Poisson thinning. The construction, two cost bounds and BigInt implementation were independently checked using AI. This is a reproducible research note, not peer-reviewed work.

**中文摘要。** 用未知偏率硬币和辅助公平位，精确模拟 Occil 的双指数函数。不估计偏率，不把浮点数值当成抽样阈值。对题目所给的全部参数，期望用量统一少于 8 次未知硬币与 1,000 个公平位；这不是程序运行时间上界，也不回答无辅助硬币的另一道题。

- [Analytic proof and biased-coin budget](proof.md)
- [Auxiliary fair-bit budget](fair-bits.md)
- [BigInt JavaScript implementation](pd-factory.js)
- `node smoke-test.js` runs a low-cost procedural check. Its seeded bits and floating comparison are for testing only, not the factory or a proof of exactness. For actual use, provide independent streams of unbiased and unknown-bias tosses.

Keywords: Bernoulli factory; Peter Occil (PD); double exponential; exact random generation; Poisson thinning; integer-only sampling; bounded expected fair and unknown coin use.
