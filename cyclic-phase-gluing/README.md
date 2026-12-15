# Cyclic phase gluing from pair sums and cross-correlations

On a fixed finite cyclic group, individual channel orbits, the orbit of each selected pair sum, and its cross-correlation determine the joint orbit when the selected pairs connect the active channels at each prime-power level. The local two-channel claim holds for arbitrary complex signals, including sparse Fourier support and cancellations. It fails on every noncyclic finite abelian group for some complex signals.

For each fixed group order and `k ≥ 2`, universal binary `k`-deck reconstruction is equivalent to universal labelled reconstruction using only patterns with at most two labels. This transfer does not prove any unresolved binary threshold. Domokos–Szabó already handled gluing from complete pair orbits; the result here is the bridge from the more limited data to those orbits.

在固定循环群上，二值 `k` 阶图案能够重建所有子集，当且仅当只看每个图案至多含两种标签的同阶数据，也能重建任意染色（`k ≥ 2`）。复数信号有准确的非循环失效边界。

- [Tool, proof, and exact inputs](CYCLIC-PRIME-PHASE-GLUING.md)
- [Examples and fixed-template Gaussian test](CYCLIC-TWO-LABEL-TESTS.md)
- [Independent proof audit and prior-work comparison](AUDIT-CYCLIC-PRIME-PHASE-GLUING.md)

Run both exact replays from this directory:

```sh
node verify-cyclic-phase-gluing.js
node audit-cyclic-phase-gluing-independent.js
```

AI-assisted work with independent AI review and exact author and reviewer replays. The examples distinguish established alignment, finite-group Helly, and moment-based statistics from the finite-degree bridge.
