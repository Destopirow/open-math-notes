# Exact cosine families of odd-qubit Elegant Joint Measurements

For **every odd number of qubits n ≥ 5**, an explicit family starts at the particular EJM of [Pauwels and Gisin, Phys. Rev. A 114, L050402](https://doi.org/10.1103/z4gv-ppkv). It gives an entire orthonormal measurement basis at every parameter. Each local tetrahedron keeps its directions and its radius is exactly the original radius times cos θ. At θ=π/2 all single-qubit reduced states are maximally mixed.

This fills the closed-form gap for odd n ≥ 5 identified in [the preprint, Sections IV.C and VI](https://arxiv.org/pdf/2607.16020v2). The construction uses two parity checks for n ≥ 7 and an explicit 11-point support for n=5. The original EJM in all dimensions and the even-qubit cosine family are due to Pauwels and Gisin. There is no claim for their isolated n=3 case, no classification of all paths, and no claim about optimal local implementation costs.

- [Proof and explicit family](PROOF.md)
- [Independent audit](AUDIT.md)
- Exact regressions with Node.js:

```sh
node check-odd-ejm-circuit.js
node audit-odd-ejm-circuit-independent.js
```

AI-assisted mathematics, independently checked, not peer reviewed.

中文索引：奇数比特、优雅联合测量、余弦形变、四面体、单比特边缘、奇偶校验码。
