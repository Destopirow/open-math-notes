# Two exact sharp constants for Lee’s inequality in size three

For two complex $3\times3$ matrices, let $c_p(2,3)$ be the least constant in the Schatten-norm inequality
\[
   \|A_1+A_2\|_p\le c_p(2,3)\,\||A_1|+|A_2|\|_p,
   \qquad |A|=(A^*A)^{1/2}.
\]
We give rigorous **global exact algebraic optimum values** at two exponents:
- $p=4/3$: $1.01833420141557 < c_p(2,3) < 1.01833420141558$.
- $p=3/2$: $1.03642509117440 < c_p(2,3) < 1.03642509117441$.

The decimals are isolating bounds; the algebraic definitions are in [theorem §§4–5](THREE.md). For every other $1<p<2$ the note reduces the fixed-size optimization to a necessary and sufficient scalar stationary system, not a closed formula. This does not solve the dimension-free question, for an arbitrary number of summands, or at other matrix sizes.

**Proof and reproducibility**

- [Proof with the exact algebraic specifications](THREE.md) and [formal independent audit](AUDIT.md).
- `node verify-independent.js` is a standalone exact replay, with no dependencies. It reconstructs both resultants via Sylvester determinants and finite-difference interpolation; fixed-point outward rounding checks all six candidate boxes and the final bounds.
- `python3 three.py` checks the main original certificates with SymPy. `python3 verify-lee-three-audit.py` independently checks symbolic reductions and positivity using existing SymPy. No solver or optimizer is called.

Scope and prior work: [Bourin–Zhang, Problem 5.9](https://arxiv.org/pdf/2610.30538v1#page=17) asks for the dimension-sensitive constant. [Evidence Press](https://evidencepress.org/releases/schatten-sum-of-moduli-constants/) reported previous lower-bound witnesses at $m=2,n=3$, including nearly the same displayed digits at $p=3/2$. The contribution here is an exact algebraic characterization with a certified global upper bound, not just extra decimal digits or improved example search.

中文摘要：对两个 3×3 复矩阵的 Lee 不等式，在 Schatten 指数 4/3 和 3/2 时求出全局最优常数，而不是只给一个达到某值的例子。此前已有几乎同样小数的下界；本稿补上全局上界和精确代数根。其余 1<p<2 约化为标量驻点方程，任意维数仍未解决。

Keywords: Lee's problem, Tang–Zhang conjecture, Schatten p-norm, absolute value of a matrix, low dimension, optimal constant, algebraic resultant, 3 by 3 complex matrices.
