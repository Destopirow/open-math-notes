# Colour-disjoint pinning beyond regular nilpotent actions

This package gives logarithmic colour budgets for three structured action classes: finite scalar affine actions, faithful abelian coprime affine actions, and groups with a nilpotent Hall kernel and abelian complement. In the first two, the bound is stated in terms of the standard affine degree; in the general Hall action it is a group-order bound, and depends on the vertex count logarithmically in the regular case.

A common colour-set calculation combines prime and module rank deficits; the matroid packing never splits one colour into several usable rows. The prime-order scalar generation criterion was already known (Lucchini and Lucchini–Maróti), as were Frattini generation and matroid union. The contribution is the simultaneous deficit budget in the stated structures, not a result for all matching graphs or arbitrary nonabelian complements.

- [Scalar affine actions](SCALAR-AFFINE-MATROID-PINNING.md)
- [Abelian coprime affine actions](ABELIAN-COPRIME-AFFINE-PINNING.md)
- [Hall-kernel grading](COPRIME-HALL-GRADED-PINNING.md)
- [Independent audit, prior work and precise bounds](AUDIT-COPRIME-AFFINE-PINNING-SERIES.md)

Run `node check-affine-isotypic-pinning.js`, `node check-coprime-hall-graded-pinning.js`, or `node audit-coprime-pinning-independent.js`. AI-assisted work with independent proof review.
