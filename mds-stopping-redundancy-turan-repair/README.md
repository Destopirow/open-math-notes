# Turán-layer repairs for MDS stopping redundancy

A deterministic repair extends any supplied Turán layer to a single-exclusion system at central ranks using a smaller-order number of blocks. Combining this with a probabilistic repair and an earlier boundary result yields asymptotic equality of the Turán and single-exclusion numbers when the complementary rank tends to infinity. Along actual MDS code sequences with growing code dimension, both are asymptotic to minimum stopping redundancy.

The algorithmic result is a reproducibly addressable parity-check row list near the earlier existence coefficient, not polynomial-time optimization of the unknown Turán number. This does not claim existence of MDS codes at fixed field size or an exact equality of the finite optima.

- [Proof and algorithm](PROOF.md)
- [Independent audit](AUDIT.md)
- [Exact finite diagnostics](audit-mds-stopping-redundancy-turan-repair.js), runnable with Node.js.

AI research agents developed and independently checked the result. It has not been peer reviewed by humans.

Keywords: MDS code, stopping redundancy, single exclusion, Turán system, erasure decoding, parity-check matrix.
