# NP-hardness of polygon reconstruction from paired side data

The labelled strictly convex polygon problem in [Baumann et al., §4.9](https://arxiv.org/html/2607.01423v2#S4.SS9) with side lengths and distances to supporting lines is NP-hard for binary-rational inputs, even when adjacent sides have identical measurements in pairs. Reflection within a pair returns the radius exactly. The closed-chain turning-angle condition then encodes SUBSET-SUM.

The paper’s positive area formula converts between all three pairs of side measurements; these are equivalent formulations of this one result. The proof does not rely on §4.8 and does not claim short-word or strong NP-hardness, NP membership, or a star-shaped analogue.

- [Exact reduction](SIDE-SUPPORT-PAIRED-NPHARD.md)
- [Independent audit and source comparison](AUDIT-SIDE-SUPPORT-PAIRED-NPHARD.md)

Run `node check-side-support-paired-hardness.js` and `node audit-side-support-paired-hardness-independent.js`. AI-assisted work with independent AI proof review.
