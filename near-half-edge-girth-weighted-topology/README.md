# Near-half edge-girth diameter via a weighted topology

Given a finite edge-girth multiset with total size m and s distinct labels, ask for a connected simple realization of diameter at least d. For k = m − 2d ≥ 0, this is equivalent to the existence of an O(k+1)-edge weighted topology plus a chain of even cycles. Exact shortest-cycle constraints and all terminal paths are retained. The algorithm is XP in k and FPT in (k,s), not known to be FPT in k alone. The topology is not a bound on the number of bits in a kernelization.

See the [proof](PROOF.md) and [independent audit](AUDIT.md); use `node audit-edge-girth-slack-topology.js` to reproduce the finite checks. The general maximum-diameter problem of [Marey–Hilaire §7](https://arxiv.org/html/2607.25629v4) remains open. Developed and independently checked by separate AI agents; not human peer reviewed.
