# The analytic power potential for two through four children

This is only the local contraction estimate used by [the reconstruction proof](THEOREM.md). No other degree-threshold or dynamics result is needed.

For a vertex with occupation message $p$ with parent vacant, put $x=-\log(1-p)$. If the child log messages are $x_u$, put $t=\sum_u x_u=\log[\lambda_v(1-p)/p]$. The potential $f$ gives the contraction ratio $Q_v=p^2\sum_uf(x_u)/f(x)$.

Take $d\in\{2,3,4\}$, $p_*=1/\sqrt d$, $x_*=-\log(1-p_*)$, $\lambda_*=\Lambda_D$, and
\[
 \alpha=\frac{2(1-p_*)x_*}{p_*(1+p_*)},\qquad f(x)=x^\alpha.
\]
Here $0<\alpha<1$. In fact write the right side as $2x_* /[(e^{x_*}-1)(2-e^{-x_*})]$. This is decreasing in $x_*>0$, and $p_*\ge1/2$, so $\alpha\le(4/3)\log2<1$. The last inequality follows by the strict chord upper integral bound for the convex function $1/t$ on $[1,2]$.

For $p=p_v,\ x=-\log(1-p),\ t=t_v$, put $T(p)=\log[\lambda_*(1-p)/p]\ge t$. Concavity of $f$ and Jensen with zero padding to $d$ children give
\[
 Q_v=\frac{p^2\sum f(x_u)}{f(x)}\le p^2d^{1-\alpha}(t/x)^\alpha
 \le R(p):=p^2d^{1-\alpha}(T/x)^\alpha.
\]
At both endpoints of $p\in(0,\lambda_*/(1+\lambda_*))$, $R$ tends to zero (as $p\downarrow0$, it is $O(p^{2-\alpha}|\log p|^\alpha)$). The logarithmic derivative in the interior has the sign of
\[
 2(1-p)-\alpha(1/T+p/x).
\]
Writing $M(p)=2(1-p)/(1/T+p/x)$, we see $1/M$ strictly increases: its first term $1/[2(1-p)T]$ increases since both factors decrease, and its second term $p/[2(1-p)x]=(e^x-1)/(2x)$ increases as well. At $p_*$, $T=d x_*$ and $1/d=p_*^2$, so $M(p_*)=\alpha$ and $R(p_*)=dp_*^2=1$. Thus this is the unique global maximum.

Moreover when $\lambda_v\le\Lambda\le\lambda_*$, $T-t=\log(\lambda_*/\lambda_v)\ge(\lambda_*-\Lambda)/\lambda_*$. In a compact neighborhood of $p_*$, $T$ stays bounded, and $Q_v\le R(p)(t/T)^\alpha\le 1-\alpha(T-t)/T$ by the concave tangent inequality. Off the neighborhood, $R$ is bounded uniformly below one. Combining gives $\|L\|_w^2\le1-c_D(\lambda_*-\Lambda)$ (with the fixed coefficient decreased if necessary).

The explicit derivative of $1/M$ on the open domain is strictly positive, so the logarithmic derivative of $R$ changes sign with nonzero negative slope at $p_*$. It follows that $R''(p_*)<0$. Taylor's theorem near the maximum and uniform slack off it give $1-Q_v\ge c_d(p-p_*)^2$ throughout the field-cap range. A deleted child is represented by $x_u=0$. Finally $w_v=p_v^2/f(x_v)\le C p_v$, because $x_v\ge p_v$ and $0<\alpha<1$. For five children, the corresponding audited estimate is the [cubic proof, §3](../tree-hardcore-threshold/THEOREM.md#3-integer-sensitive-contraction); as detailed in the [audit](AUDIT.md), the positive curvature at the unique tangency gives the same quadratic deficiency.
