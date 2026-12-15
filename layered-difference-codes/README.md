# Layered difference codes: exact cuts and a four-state hardness boundary

**Cyclic case.** Each vertex has phase modulo its own integer. A report observes a difference modulo a known divisor of both endpoint moduli. The exact Hamming separation, after quotienting only by a shared phase, is the smallest cut across the active precision layers. It can be computed without integer factorization; edge-disjoint path voting achieves the full uniform error-and-erasure radius. Above that radius some, not all, reports can be ambiguous.

**Four-state boundary.** If the vertex phase is instead a pair of bits and each edge observes either bit or their XOR, the distance decision problem is NP-complete even on identifiable, connected, simple unweighted graphs. The proof encodes arbitrary binary linear codes in the low-weight part of the output. Noiseless recovery remains linear algebra; with only two independent projections, the two cut problems decouple.

异模循环相位的纠错能力由各精度层的最小割精确给出，不需要整数分解。若每条边在两个比特及其异或中选一种探针，同样的距离判定已是 NP 完全。

- [Cyclic distance, decoder, and concrete tests](HETEROGENEOUS-DIFFERENCE-CODES.md)
- [Three-projection code compiler](THREE-TYPE-VECTOR-DIFFERENCE-CODES.md)
- [Independent audit, including prior work and replay scope](AUDIT-LAYERED-DIFFERENCE-CODES.md)

```sh
node verify-layered-difference-codes.js
node audit-layered-difference-independent.js
```

This is a transfer of [cyclic phase gluing](../cyclic-phase-gluing/README.md) to imperfect pair reports. Prior binary cut-space codes, majority logic, gcd-free arithmetic, and graphical code realization are credited in the audit. AI-assisted research with independent AI proof review and exact example replays.
