# Explicit isometries for the characteristic-two Kantor family

**Result.** All five-parameter graphs in Eq. (16) of Bartoli–Durante–Grimaldi–Timpanella are equivalent to the zero-parameter graph by an explicit linear isometry after homogenization, over **every field of characteristic two**. Over \(\mathbb F_q\) these graphs are ovoids precisely when \(q\equiv2\pmod3\), as the independent polar calculation below proves. For those q the zero-parameter graph is the characteristic-two Kantor ovoid given in their §3.3. In particular this answers **Open Problem 5.6 affirmatively**, in [arXiv:2502.02219v1, §5.2.2](https://arxiv.org/html/2502.02219v1#S5.SS2.SSS2) and in the [version of record, J. Algebraic Combin. 64, 16 (2026), Eq. (16) and Open Problem 5.6](https://doi.org/10.1007/s10801-026-01570-3). The same coefficient list occurs in both. No claim is made about ovoids outside the displayed family or the derivation of that family in Theorem 5.5.

## 1. The affine coefficient elimination

Write \(u=(x,y,z)\), and order the output coordinates \(F=(f_3,f_2,f_1)\), so that \(u\cdot F=xf_3+yf_2+zf_1\). Let \(C=C_4\), \(D=D_4\), \(d=c_{0,1,0}\), \(c=c_{0,0,1}\), \(e=b_{0,0,1}\). The displayed family in this order is
\[
\begin{aligned}
f_3&=x+y^2+yz+z^2+dy+cz,\\
f_2&=y^3+z^3+xz+Cy^2+(C+D)z^2+dx+C^2y+ez,\\
f_1&=z^3+y^2z+yz^2+xy+(C+D)y^2+Dz^2+cx+ey+D^2z .
\end{aligned}
\]
Write \(F_0\) for the zero-parameter member. Let \(\alpha=C,\ \beta=C+D,\ s=(0,\alpha,\beta)\). Direct polynomial expansion of \(F_0(u+s)+F_0(s)+F_0(u)\) in characteristic two gives its three components:
\[
 \begin{pmatrix}
 \beta y+\alpha z\\
 \alpha y^2+\beta z^2+\beta x+\alpha^2y+\beta^2z\\
 \beta y^2+(\alpha+\beta)z^2+\alpha x+\beta^2y+(\alpha^2+\beta^2)z
 \end{pmatrix}.
\]
Indeed \((y+\alpha)^3+y^3+\alpha^3=\alpha y^2+\alpha^2y\), and the translated mixed terms \(y^2z,yz^2\) contribute respectively \(\beta y^2+\alpha^2z,\ \alpha z^2+\beta^2y\) after constant terms cancel. Since \(\alpha+\beta=D\), subtracting (equivalently adding) that expansion leaves exactly \(S u\), where
\[
 S=\begin{pmatrix}
 0&d+\beta&c+\alpha\\
 d+\beta&0&e+\beta^2\\
 c+\alpha&e+\beta^2&0
 \end{pmatrix}.
\]
Thus
\[
 F(u)=F_0(u+s)+F_0(s)+Su .
\]
The matrix S is symmetric with zero diagonal, so \(u\cdot Su=0\) identically. It is this alternating-form condition, not symmetry alone, that is used in characteristic two.

## 2. A projective isometry on the full eight-dimensional space

Use homogeneous coordinates \((a,u,p,b)\), writing \(w=(u,p)\) and \(Q_6(w)=u\cdot p\). The original quadric form is \(Q_8=ab+Q_6(w)\). The completed graph of F consists of the points \([1,u,F(u),-u\cdot F(u)]\) plus \(P_\infty=[0,0,0,1]\); the last coordinate on \(a=1\) is uniquely determined by \(Q_8=0\).

For any six-vector \(t\), let \(B_6(w,t)=Q_6(w+t)-Q_6(w)-Q_6(t)\). The affine translation \(w\mapsto w+t\) on the \(a=1\) chart is induced by the invertible linear map
\[
 \tau_t(a,w,b)=(a,w+a t,b-B_6(w,t)-aQ_6(t)).
\]
Indeed \(Q_6(w+a t)=Q_6(w)+aB_6(w,t)+a^2Q_6(t)\), proving exact preservation of \(Q_8\); \(\tau_{-t}\) is the inverse. The shear
\(\sigma_S(a,u,p,b)=(a,u,p+Su,b)\) also preserves \(Q_8\), since \(u\cdot Su=0\), and is invertible. Both maps fix \(P_\infty\) and preserve \(a=0\) as a hyperplane. One does not need them to fix every point on that hyperplane or the affine origin.

Now put \(t=(s,F_0(s))\). From the base graph a point with input u is sent by \(\sigma_S\tau_t\) to a point with input \(u'=u+s\) and output \(F_0(u)+F_0(s)+Su'=F(u')\). The last coordinate is the required one by preservation of \(Q_8\), and \(P_\infty\) stays fixed. This is an actual projective isometry of the entire quadric, not just a preservation claim for pairs of graph points. Its coefficient identities require no lower bound on q.

## 3. The ovoid boundary over finite fields of characteristic two

For two finite base graph points with inputs \(u=(x,y,z)\) and \(u+(U,V,W)\), the \(Q_8\)-polar value is
\((U,V,W)\cdot(F_0(u+(U,V,W))+F_0(u))\). Set
\[
 H=V^2+VW+W^2,\qquad L=U+y(V+W)+zW .
\]
Expanding the three components of \(F_0\) gives this polar value exactly as \(L^2+LH+H^2\). Equivalently, for \(q\equiv2\pmod3\), take a nontrivial cube root \(\xi\in\mathbb F_{q^2}\setminus\mathbb F_q\) with \(\xi+\xi^q=\xi\xi^q=1\). The polar value is \((L+\xi H)(L+\xi^q H)\), and \(H=(V+\xi W)(V+\xi^q W)\). This is the same norm computation as in the source's §3.3: its second linear expression, with \(y+V,z+W\) in place of \(y,z\), differs from L by H and so absorbs the change from \(\xi\) to \(\xi^q\).

Thus the polar value vanishes only when \(L=H=0\), then \(V=W=0\), then \(U=0\). Polar pairing with \(P_\infty\) equals 1 on the finite graph. All \(q^3+1\) points are singular by construction and their finite inputs are distinct, so this is an ovoid by the \(q^3+1\) pairwise noncollinearity criterion. Conversely, if \(q\equiv1\pmod3\), choose a nontrivial cube root \(\xi\in\mathbb F_q\) and take \(u=0,\ (U,V,W)=(0,\xi,1)\). This gives distinct finite points with \(L=H=0\), hence a singular line between them and failure of the ovoid property. Both assertions transfer to the whole family by the isometry. This converse lies outside the \(q\equiv2\) hypotheses of Theorem 5.5 and does not contradict that theorem.

The zero-parameter model is exactly the cubic characteristic-two formula of the original paper's §3.3, not its §3.1 construction for \(q=2^h\). The older Kantor ovoid is due to [Kantor, Ovoids and Translation Planes, §4](https://doi.org/10.4153/CJM-1982-082-0). The affine translations and alternating shears are elementary orthogonal transformations; the contribution is the explicit coefficient calculation eliminating every parameter in Eq. (16).
