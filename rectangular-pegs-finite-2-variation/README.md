# Rectangular pegs at finite strong \(2\)-variation

A planar Jordan curve with a parametrization of finite strong \(2\)-variation contains four distinct vertices of a rectangle of every prescribed aspect ratio. The proof bounds signed chord area by charging each excursion to an increment on a disjoint time interval. This verifies the approximation condition in Asano–Ike's rectangular-peg theorem.

有限强 \(2\)-变差的 Jordan 曲线内接任意指定长宽比的矩形。关键是按时间区间分解沿弦线的游离弧，控制有向面积。不要求已知几何粗糙提升，也不要求细网格平方增量和消失。

- [Theorem and proof](PROOF.md)
- [Independent AI audit and priority comparison](AUDIT.md)
- [Exact replay of two area diagnostics](audit-line-excursions-independent.js); run `node audit-line-excursions-independent.js`.

[Li–Pan](https://arxiv.org/abs/2609.04918v1) proved the \(p<2\) result. [Asano–Ike](https://arxiv.org/html/2609.11598v3) already handle geometric \(2\)-rough enhancements and several other classes. The finite-variation criterion here does not settle the conjecture for all Jordan curves. AI agents developed and independently checked this proof; it has not been peer reviewed.
