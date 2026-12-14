# Exact Davenport constants in rank four and exponent six

For a finite abelian group $G$, the Davenport constant $D(G)$ is the least length forcing a nonempty zero-sum subsequence, allowing repetitions. We prove
\[
   D(C_2^{4-h}\oplus C_6^h)=4h+5,\qquad h=1,2,3,4.
\]
Thus the exact four values are $9,13,17,21$, respectively. In particular every 21 elements of $(\mathbb Z/6\mathbb Z)^4$ have a nonempty zero-sum subsequence, and 20 can avoid one. This is an unconditional computer-assisted proof, not a claim for higher rank or other exponents. The $h=1$ value is classical. The general homogeneous formula fails at high ranks, as proved by Gao–Geroldinger–Wang–Zeng.

- [Main proof: $D(C_6^4)=21$](THEOREM.md)
- [Mixed factors and the remaining rank-four groups of exponent six](MIXED.md)
- [Exact enumeration](tensors.cpp) and [cross-checks](check.py)
- [Independently written integer replay](verify-independent.cpp)

**Reproduce.** With GNU C++ and Python 3.10+ (do not disable assertions):

```sh
set -o pipefail
g++ -O3 -std=c++17 tensors.cpp -o tensors
./tensors | python3 check.py
g++ -O3 -std=c++20 verify-independent.cpp -o verify-independent
./verify-independent
```

The two implementations reproduce 120 and 420 binary exceptional supports, survivals 0/0/25/0 for the four tensor cases, 11 compatible block-sum combinations, and no possible final splits. Each uses exact finite arithmetic only, with no solver, packages or undistributed input. See the proof for why these checks are sufficient.

**Literature.** [Girard (2018), §1](https://arxiv.org/pdf/1709.08033) and [Gao–Geroldinger–Wang–Zeng, December 2026 v5, §1](https://arxiv.org/pdf/2611.24775v5) record the historically unresolved $C_6^4$ case. The binary covering-radius necessary condition is credited to [Liu, Theorem 3.1](https://arxiv.org/pdf/2610.38447v1#page=6). The proof and mixed cases here do not follow from the general asymptotic theorem or from the separate high-rank counterexample construction.

中文摘要：对指数为 6 的四秩有限阿贝尔群，Davenport 常数分别为 9、13、17、21。特别地，在 $(\mathbb Z/6\mathbb Z)^4$ 中，任意 21 项必有非空零和子列，而 20 项可以没有。证明结合二元支撑分类、有限域上的三线性型和两套独立的精确整数复核。只涉及四秩与指数 6。

Keywords: Davenport constant; exact value 21; C6^4; rank four exponent six; zero-sum sequences; binary codes; ternary trilinear forms; computer-assisted proof.
