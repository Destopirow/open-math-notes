# PMB-001: integer iteration

The iteration in [Domingos Salazar’s PMB-001 v1.0.0](https://github.com/DomingosSalazar/pudim-mathbench/blob/8e00962c1b1ced209425a461f4d5013a8046c51a/problems/PMB-001/statement.md) is unconditionally defined at every positive integer. An independently checked deduction gives a common eventual bound, using three published OpenAI results as inputs: integer abc, GRH for Dirichlet L-functions, and the irrationality exponent of π being 2. The project did not independently verify the upstream proofs. This is not a deduction independent of those inputs.

**Provenance.** PMB-001 is part of [Salazar’s public Pudim MathBench](https://github.com/DomingosSalazar/pudim-mathbench). It is a separate problem from his Question 12.2 on projective quantum measurements, covered in the [binary Shannon note](../singular-projective-information/README.md). The argument here uses the public benchmark statement and does not rely on its private reference proof. This repository entry is not a benchmark submission.

- [Proof with exact versions and dependency statements](PROOF.md)
- [Local independent audit summary](AUDIT.md)
- Run `node audit-pmb001-prime-powers.js` for arithmetic regressions. These finite checks are not a dynamical proof.

AI-assisted mathematics, independently checked by a separate AI agent. Not peer reviewed.

中文索引：整数迭代，统一最终有界，三项已公开 OpenAI 结果，条件推论。
