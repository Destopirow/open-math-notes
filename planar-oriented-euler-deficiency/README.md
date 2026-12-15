# Linear separation of Euler circuits in planar oriented graphs

In a directed graph with indegree and outdegree two, write μ for the fewest input–output transitions shared by two Euler circuits. We construct examples where every circuit’s interlacement graph has a perfect matching, yet no two Euler circuits are orthogonal. The underlying graphs can be simple, planar and **4-vertex-connected**, and for **each even N ≥ 60** we obtain

`μ ≥ 2 + 4 floor((N−60)/278)`.

Wang and Yan [already gave counterexamples and an unbounded gap for multigraphs](https://arxiv.org/abs/2612.16986v1). The new content is the simultaneous structural restrictions, linear growth, and a reusable invariant statement for a known parity-port composition. Planar here concerns the underlying graph, not an alternating directed embedding or an A-trail. The constants and thresholds are constructive, not optimality claims.

- [Abstract parity-port tool](PORT-TOOL.md): preserves the minimum shared-coordinate count and does not increase the worst fundamental-graph matching defect under the stated gadget hypotheses.
- [Planar constructions](PLANAR-CONSTRUCTIONS.md): every even order from 20 without parallel arcs, 28 without opposite arcs, and 60 with 4-vertex-connected underlying graph. The separate large directed-girth construction is not claimed planar.
- [Linear upgrade](LINEAR-DEFICIENCY.md)
- [Independent audit and source comparisons](AUDIT.md)

Exact checks require Node.js and no external packages:

```sh
node check-parity-port-composition.js
node check-simple-planar-euler-substitution.js
node check-euler-linear-deficiency.js
node audit-euler-port-composition-independent.js
```

AI-assisted mathematics, independently checked, not peer reviewed.

中文索引：有向欧拉回路、正交欧拉回路、平面定向图、四点连通、线性缺陷、偶拟阵端口拼接。
