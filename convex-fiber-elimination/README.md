# Convex-fiber elimination for volume and Gibbs inference

**Input.** A bounded rational polytope described by explicit conjunctions of affine inequalities. Group constraints into factors of bounded arity. The variable–factor incidence graph must be a forest; its depth and the conditioning of the polytope need not be bounded.

**Output.** A deterministic algorithm returns rational bounds on volume with relative width at most 1+ε, in polynomial time in the binary input size and 1/ε for fixed arity. Empty or lower-dimensional inputs are detected exactly. The companion algorithm handles exponentiated affine energies and gives a scaled rational certificate of the form exp(E)[L,U], even for enormous binary-encoded coefficients. Forest-preserving evidence can be handled by ratios.

固定因子元数、变量—因子图为森林时，凸多面体体积有确定性相对近似算法；仿射 Gibbs 权重可复用同一算法。允许任意树深和二进制大系数。结论不涵盖有环因子、析取约束或格点计数。

- [Volume theorem, proof, and applications](CONVEX-FIBER-ELIMINATION.md)
- [Gibbs extension and rare-event examples](REWEIGHTED-GIBBS-FACTOR-FORESTS.md)
- [Independent audit, replay scope, and attribution](AUDIT-CONVEX-FIBER-ELIMINATION.md)

```sh
node check-convex-fiber-elimination.js
node audit-convex-fiber-independent.js
```

The two exact replays cover specified examples, not a general solver. Earlier work covers exact tree message passing, special-case volume approximation, and the scalar approximation of exponential integrals by rational volumes. The contribution here is deterministic relative certification for the stated forest class, including the structure-preserving Gibbs transfer. AI-assisted research with an independent AI audit.
