# NP-hardness of convex polygon reconstruction from ray and support data

For the reconstruction problem in [Baumann et al., §4.8](https://arxiv.org/abs/2607.01423v2), decide whether the supplied cyclically labelled corner rays and side support distances can be realized by a strictly convex polygon containing the origin in its interior. In the binary encoding of rational inputs, this problem is NP-hard by a many-one reduction from SUBSET-SUM. Polar duality gives the same result for side-normal directions and corner radii.

The reduction proves exact geometric existence in both directions. The finite interval-arithmetic tests are examples, not substitutes for the proof. This does not establish short-word WordRAM hardness, strong NP-hardness, NP membership, or §4.9.

- [Reduction and proof](CONVEX-POLYGON-RECONSTRUCTION-NPHARD.md)
- [Independent audit, source interpretation and replays](AUDIT-CONVEX-POLYGON-RECONSTRUCTION-NPHARD.md)

Run `node check-convex-polygon-hardness.js` and `node audit-convex-polygon-hardness-independent.js`. AI-assisted research with independent AI proof review.
