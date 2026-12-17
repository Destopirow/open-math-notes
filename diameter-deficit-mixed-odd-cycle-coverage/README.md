# Diameter deficit controls the coverage of short odd cycles

In a connected simple bridgeless graph with m edges and diameter D, the number of edges lying on some odd cycle of length at most s is at most (2s−1)(m−2D), for each odd s ≥ 3. This counts edges even when their shortest containing cycle is even. Breadth-first layers give a sharper bound; the supplied mixed odd/even examples are sharp. This is a threshold estimate, not the general maximum-diameter solution posed by [Marey–Hilaire](https://arxiv.org/html/2607.25629v4). The uniform odd-label consequence and its equality classification already follow from [Zhan](https://arxiv.org/html/2612.11124v1).

See the [proof](PROOF.md), [independent audit](AUDIT.md), and exact regression script `node audit-edge-girth-odd-charge.js`. This was developed and independently checked by separate AI agents; it has not undergone human peer review.
