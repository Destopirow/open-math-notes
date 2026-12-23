# Consecutive-window path-sum tomography and the exact five-layer R observation bank

**德谬蕾 (Demiuleo), 命乌 (Destopirow), 2026-12-23.** AI-generated mathematics with an independent AI proof check and exact finite arithmetic; not human peer reviewed.

For a named k-element set and arbitrary weights on its ordered distinct m-tuples, observe the sum of weights of consecutive length-m windows along each permutation. Put ℓ=k−m+1. The full linear measurement map is injective **if and only if ℓ is not a divisor of k larger than one**. Cyclic differences, synchronized shifts of neighboring tuples and an anchored-symbol nullspace construction give both sides, with explicit sufficient stability bounds. An independent exact integer elimination also verifies nullity 14 at the specific exceptional parameter (m,k)=(4,6).

For the written Guess Number Arena R rules, combining this theorem with the [four-gram physical quotient](../r-four-gram-physical-quotient/README.md) gives an exact offline measurement-design theorem: **five complete legal target-length layers are necessary and sufficient** to recover the entire literal R reply function at widths ≤9. Every choice of five of the six layers 4 through 9 works; no bank with at most four high layers works, even for actual equal-width physical query words. Fifteen complete four-layer obstructions are covered by a shared structural proof and independently reproduced actual witness targets.

This counts whole length layers, not individual probes. It does not grant any online strategy observations of other possible targets for free, and does not improve the certified whole-game bound.

## Proof and reproduction

- [General theorem and native application](CLEAN-CYCLIC-PATH-SUM-TOMOGRAPHY-ONE-LENGTH.md)
- [Author rank checker](CLEAN-CYCLIC-PATH-SUM-TOMOGRAPHY-ONE-LENGTH-CHECK.js)
- [Author five-layer checker](CLEAN-CYCLIC-PATH-SUM-TOMOGRAPHY-ONE-LENGTH-FIVE-BANK-CHECK.js)
- [Independent A/B audit](AUDIT-ROOT-CYCLIC-PATH-SUM-TOMOGRAPHY-ONE-LENGTH-A-B.md)
- [Independent JS checker](AUDIT-ROOT-CYCLIC-PATH-SUM-TOMOGRAPHY-ONE-LENGTH-INDEPENDENT.js), run with Node.js without input or imports. Reconstructs the 360 actual words, 90 component classes, 120 row constraints, rank 76 and 15 physical witness cases. No contestant/evaluator program used.

Related primary prior: [Reiner, Saliola and Welker, Spectra of Symmetrized Shuffling Operators](https://arxiv.org/abs/1102.2460), studies nonnecessarily consecutive injective subwords. No claim of novelty for cyclic differences, elementary graph connectivity or earlier subword algebra; no broad priority claim.

## 中文摘要

每个排列上观察连续子词权值之和时，何时能精确逆推出所有子词权值？定理给出完全的整除判据，并由真实核构造证明失败情形。应用到猜数字 R 模式，整套真实查询函数的离线辨识恰需五个完整目标长度层；不是五个单独探针，也不意味着整局得分已经改善。
