# Box-cell compression with persistent homology

**Tool.** Start with b finite product boxes and mark their union of vertices feasible. Keep a product cell when all its vertices are feasible, even if different boxes cover different vertices. For any coordinate type with the same box membership signatures, keeping min(b,q) copies, where q is the effective alphabet size, preserves the simple homotopy type. The cap cannot generally be reduced when min(b,q) is at least 2.

**Filtration.** Use the same original coordinate signatures and deletions at every stage. The projections commute with inclusions, giving an isomorphism of persistence modules, not just equal ranks. This does not preserve shortest paths or the number of states.

**Transfer.** With one fixed host star, a fixed center palette, and expanding leaf lists of size at most two, one can encode any finite simplicial filtration. Classical Dowker and Hom-complex theory explain the unfiltered reduction; the application here specifies the constrained realization.

有限盒并确定的可行顶点复形中，同签名坐标可截断而保留单纯同伦类型和整个持久同调。另给固定星图、叶列表至多两色的滤过编码。

- [Compression, sharpness, and enumeration](BOX-CELL-COMPRESSION.md)
- [Fixed-star list-colouring application](LIST-STAR-HOM-TOPOLOGY.md)
- [Independent audit and prior-work comparison](AUDIT-BOX-CELL-COMPRESSION.md)

```sh
node verify-box-cell-compression.js
node audit-box-cell-independent.js
```

AI-assisted work with independent AI proof review and exact replays. Classical matching, Quillen, Dowker, Hom, and flag-torsion results are credited.
