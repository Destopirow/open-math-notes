# Rectangular pegs for Jordan curves of finite strong 2-variation

**Theorem.** If a planar Jordan curve has a continuous parametrization of finite strong \(2\)-variation, it inscribes a nondegenerate rectangle of every prescribed similarity class. More precisely, the parametrization admits a continuous Legendrian lift in the approximation sense of Asano–Ike, arXiv:2412.21057v4, Definition 1.1.

The critical hypothesis is finite variation, not vanishing variation on all fine partitions. We use Asano–Ike's rectangular-peg theorem and prove its lift hypothesis; we do not reprove their theorem. Li–Pan previously established the finite \(p\)-variation case \(1\le p<2\). Asano–Ike's later *Liouville regular Jordan curves* already treats curves whose arcs admit geometric \(2\)-rough enhancements (Remark 3.6, Proposition 2.7 and Corollary 2.8), among other classes. The argument here assumes no enhancement or prescribed rate of continuity.

## 1. Time-disjoint excursions bound the signed chord area

Write \(V_2(x;[s,t])^2=\sup_\pi\sum_i|x(t_i)-x(t_{i-1})|^2\), with partitions of \([s,t]\) including both endpoints. For an injective polygonal arc \(P|_{[s,t]}\), or a full traversal of a Jordan polygon, let
\[
a_P(s,t)=\tfrac12\int_s^t(P-P(s))\wedge dP,
\qquad (x,y)\wedge(u,v)=xv-yu.
\]
The closing segment contributes zero, so this is signed chord-closed area. Then
\[
|a_P(s,t)|\le V_2(P;[s,t])^2. \tag{1}
\]

Translate and rotate, preserving orientation, so the endpoint chord lies on the horizontal line through \(P(s)\); when the endpoints coincide take any line through that point. The pieces on the line contribute zero to the area. The complement of their time preimage has finitely many interval components. Each such excursion stays in one open half-plane until it returns to the line; after appending the line segment joining its endpoints it is a Jordan polygon. The only possible equal-endpoint excursion is a full traversal, already a Jordan polygon. The Jordan interior is contained in the excursion's bounding rectangle, and neither appending the line segment nor filling the interior enlarges that rectangle. Shoelace or Green's theorem bounds the absolute contribution of each lobe by the area of its box, at most its squared diameter.

In the closed time interval of each lobe select two times realizing the diameter. The selected pairs occur consecutively in the sorted list of selected times, since no other excursion's time interior intersects the lobe's interior. Repeated shared time endpoints can be merged; adding the overall endpoints only adds nonnegative terms. Consequently the sum of squared lobe diameters is bounded by the squared variation on the right of (1). We have not assumed spatially disjoint lobe interiors or cancellation of signs.

## 2. Small intervals and ordered inscribed polygons

For any continuous path of finite strong \(2\)-variation on a compact interval,
\[
\sup_{t-s\le h}V_2(x;[s,t])\longrightarrow0\quad(h\downarrow0). \tag{2}
\]
Indeed, \(V_2\) is subadditive under splitting an interval by the triangle inequality for the two split lists of increments in \(\ell^2\); the square of \(V_2\) is superadditive over nonoverlapping time intervals by concatenating partitions. If intervals \([u,u+h]\) with \(h\) arbitrarily small had square variation bounded below by \(c>0\), choose on one a finite partition with square sum \(>c/2\), then move its first vertex slightly to the right of \(u\). By continuity, the new interval still has square variation \(>c/4\). Repeat with a subsequent interval terminating before that new first vertex. This constructs arbitrarily many nonoverlapping intervals of square variation \(>c/4\), which is impossible. Repeat on the left. Compactness, monotonicity on subintervals and subadditivity at an accumulation point give (2). This is a one-interval bound, not a bound for sums over all intervals in a fine partition.

Parametrize the Jordan curve \(c\) with period one, and apply Boedihardjo–Geng, arXiv:1309.1576v2, Theorem 2.2, to get Jordan polygons \(P_n\) obtained by affine interpolation of ordered vertices of \(c\), of time mesh \(h_n\to0\). Their uniform convergence to \(c\) follows from the modulus of continuity of \(c\). On any interval with endpoints at polygon knots, \(V_2(P_n)\le V_2(c)\) on that interval. To see it, fix a polygon partition. Inside each polygon edge, its partition points are increasing affine fractions of that edge. Round these fractions to either 0 or 1 using a common uniform threshold for those points; leave knots fixed. This preserves order on each edge and each point has its original expectation. The squared increment sum is a convex function of the ordered list, so its original value is no more than the expected rounded sum. Every rounded sum, after removing duplicate times, uses only knots of the original path. This proves the claimed variation bound. An interval with arbitrary endpoints can be enlarged to its neighboring knots, increasing its length by at most \(2h_n\).

Equations (1)–(2) therefore bound the chord areas on single short intervals uniformly in the tail of \(P_n\). Finitely many earlier polygons satisfy (2) individually. Also the total variations in the \(V_2\) sense are bounded by \(V_2(c;[0,1])\).

## 3. Verification of the lift and the peg conclusion

Writing \(P_n=(x_n,y_n)\), set \(I_n(t)=\int_0^t y_n\,dx_n\), \(0\le t\le1\). Direct integration by parts gives
\[
I_n(t)-I_n(s)=y_n(s)(x_n(t)-x_n(s))
+\tfrac12(x_n(t)-x_n(s))(y_n(t)-y_n(s))-a_{P_n}(s,t).
\]
The variation estimates and boundedness of \(P_n\) imply uniform equicontinuity and uniform boundedness of \(I_n\); hence along a subsequence \(I_n\) converge uniformly on the period.

By Li–Pan, arXiv:2609.04918v1, Lemma 3.1, smooth each \(P_n\) to a smooth Jordan embedding \(S_n\), fixing the base point and choosing strong \(1\)-variation error \(\eta_n\le 1/(n(1+V_1(P_n)))\). Base-point agreement controls the uniform error by \(\eta_n\). For \(P_n=(x,y)\) and \(S_n=(X,Y)\), the primitive difference is \(\int(Y-y)\,dx+\int Y\,d(X-x)\), uniformly bounded by \(\eta_n V_1(P_n)+\|Y\|_\infty\eta_n\). Thus the smooth curves have the same limits on the subsequence, both as parametrized curves and for normalized primitives. No uniform bound on polygon lengths is used.

For these periodic curves, extend the primitive from \([0,1]\) by \(I(k+s)=kI(1)+I(s)\), \(k\in\mathbb Z\), \(s\in[0,1)\). Uniform convergence on one period gives local uniform convergence on \(\mathbb R\). After rescaling the parameter from period \(1\) to \(2\pi\), this is exactly Asano–Ike's Definition 1.1 for \(\lambda=y\,dx\). Their Theorem 1.3 gives a \(\theta\)-rectangle for every diagonal angle \(0<\theta<\pi\). There is no assumption of fixed approximant area or zero Liouville period in that definition.

## Sources and scope

- Tomohiro Asano and Yuichi Ike, [The Rectifiable Rectangular Peg Problem, arXiv:2412.21057v4](https://arxiv.org/html/2412.21057v4), Definition 1.1 and Theorem 1.3. Remark 5.5 independently covers curves of positive planar measure. Remark 5.6 gives uniqueness up to a constant for lift primitives on zero-area Jordan curves. The compactness argument here itself needs only existence.
- Asano and Ike, [Liouville regular Jordan curves, arXiv:2609.11598v3](https://arxiv.org/html/2609.11598v3), especially Remark 3.6 and Proposition 2.7/Corollary 2.8; see also their separate local-variation and geometric hypotheses.
- Horatio Boedihardjo and Xi Geng, [Simple piecewise geodesic interpolation of simple and Jordan curves with applications, arXiv:1309.1576v2](https://arxiv.org/abs/1309.1576v2), Theorems 2.1 and 2.2; our use for the peg is Theorem 2.2 in the Euclidean plane.
- Li and Pan, [Rectangular Pegs on Jordan Curves of Finite \(p\)-Variation, arXiv:2609.04918v1](https://arxiv.org/html/2609.04918v1), Theorem 1.1 and Lemma 3.1.
- Danyu Yang, [Notes on area operator, geometric 2-rough path and Young integral when \(p^{-1}+q^{-1}=1\), arXiv:1204.0112](https://arxiv.org/abs/1204.0112), especially Theorem 23 and general critical-area obstructions. The peg proof here does not require convergence in the critical rough metric.

No result is claimed for arbitrary Jordan curves, nor is a comparison asserted between the full union of earlier sufficient conditions and the class considered here. The proof was independently reconstructed and checked by an AI agent; it has not been peer reviewed.
