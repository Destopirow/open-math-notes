# Colour-disjoint pinning through Frattini matroid packing

For regular right translations of a finite nilpotent group G, k·max(1,Ω(|G|)+ω(|G|)) colours suffice for k spanning trees that use pairwise disjoint sets of colours on a common pinned component. Here Ω counts prime factors with multiplicity and ω counts distinct prime factors. The rank deficits of all prime components enter a single matroid packing problem, so the resulting colour sets are genuinely shared across primes rather than chosen independently.

This gives an O(k log N) bound for commuting permutation actions via the regular action on each orbit. It does not answer the general matching problem in [Lester–Sørensen, §7](https://arxiv.org/abs/2611.06470v4). The sufficient threshold is not optimal for every group; certain large-prime elementary abelian examples attain it. Earlier Haar graph connectivity and Edmonds's matroid partition theorem are credited.

- [Bound and proof](FRATTINI-MATROID-PINNING.md)
- [Independent audit and source comparisons](AUDIT-FRATTINI-MATROID-PINNING.md)

Run `node check-frattini-matroid-pinning.js` and `node audit-frattini-matroid-pinning-independent.js`. AI-assisted work with independent AI proof review.
