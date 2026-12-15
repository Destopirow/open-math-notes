# The non-Fano arrangement as a binary inertia test

The classical source is Alexander I. Suciu, [Fundamental groups of line arrangements: Enumerative aspects, math/0010105v2, Example 10.5, Fig. 6, printed p. 28](https://arxiv.org/pdf/math/0010105v2#page=28). Number the lines by the factor order of its defining polynomial: \(x,y,z,x-y,x-z,y-z,x+y-z\). (This numbering need not match the drawing.) The triple points in this order are \(124:[0:0:1]\), \(135:[0:1:0]\), \(167:[0:1:1]\), \(236:[1:0:0]\), \(257:[1:0:1]\), \(456:[1:1:1]\). There are three double points and no higher multiplicities. The arrangement and Suciu's invariants are not new.

With nonzero \(\mathbb F_2^2\) labels \(1,2,3\) written as bit masks, fix multiplicities \((3,3,1)\). All displayed cases give connected degree-four covers with the same branch curves and branch orders, total XOR zero, and the same numbers of each label. The companion threshold theorem gives these representatives:

- \((2,1,1,2,1,2,3)\): no zero-XOR triple, \(\kappa=2\).
- \((1,2,1,1,2,2,3)\): only \(167\) has zero XOR, \(\kappa=1\).
- \((1,1,1,2,2,2,3)\): \(167,257\) have zero XOR, \(\kappa=0\).

## The rank, not the number of triples

A zero-XOR triple must contain the unique 3-labeled line and must pair one 1-line with one 2-line. For a fixed 3-line the pairs of other lines at its triple points are disjoint. Four possible singleton lines each meet three triples. Of the 20 assignments to the other six lines, 12 have one mixed pair and 8 have three. Three possible singleton lines each meet two triples. Of their 20 assignments, 4, 8 and 8 have respectively zero, one and two mixed pairs. Thus among the 140 labelings the raw counts are:

| Number of zero-XOR triples | Labelings |
| ---: | ---: |
| 0 | 12 |
| 1 | 72 |
| 2 | 24 |
| 3 | 32 |

**Three zero-XOR points do occur.** For instance \((3,1,1,2,2,1,2)\) has all of \(124,135,167\), on \(x=0\). When two or three zero points occur they all lie on the singleton line, and any two span its vector cone. This line, not the raw number of points, governs the invariant even canonical system: the degree-\(k\) forms are just the multiples of the \(k\)-th power of that line's linear equation. Thus the \(\kappa=2,1,0\) counts are \(12,72,56\), with the last count \(24+32\). In the one-point case the normalizations of the forms generate the pencil through the selected point, and with no points they generate the whole degree-\(k\) space.

For a distinct test of the full-span obstruction, take instead the seven nonzero labels in \(\mathbb F_2^3\) given by reducing the seven coefficient rows modulo 2. All six triple XORs vanish and include the three coordinate points, whose cones span the ambient vector space. Here \(\kappa=-\infty\) despite every positive weight being exactly 1. This last case has a different cover rank and is not a comparison with fixed \((3,3,1)\) multiplicities.

The companion exact independent replay, audit-parity-flats-non-fano.js, constructs the pairwise intersection points, counts the labels, and checks **584** vanishing-space ranks directly by polynomial jet constraints up through degree four on these arrangements. The all-degree conclusion comes from the span proof, not the finite test.
