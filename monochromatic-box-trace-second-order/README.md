# Exact monochromatic box counts for a finite-field trace coloring

The binary trace coloring on $(\mathbb F_q^*)^3$, with $q=2^m$, has monochromatic box density $1/128-19/(128(q-1))+O(q^{-2})$. Greedy deletion of axis labels does not increase density, and gives a deterministic construction with density at most $1/128-19/(256n)+O(n^{-2})$ for all large $n$. This is an upper bound from a particular family, not the optimal second-order term. The leading value $1/128$ and related earlier trace constructions are credited.

- [Independently checked proof](PROOF.md)
- [Exact finite diagnostics](audit-monochromatic-box-trace-second-order.js), runnable with Node.js.

AI research agents developed and independently checked the count. It has not been peer reviewed by humans.

Keywords: monochromatic boxes, finite-field trace, binary coloring, three-dimensional grid, second-order extremal bound.
