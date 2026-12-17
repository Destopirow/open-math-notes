# Strict Schubert row interlacing with a wide prefix and three arbitrary terminal rows

Developed with AI assistance and independently checked by a separate AI agent; not human peer reviewed.

**Theorem.** Fix \(m\ge4\). There is an effectively computable \(B_3(m)\) such that for any weakly decreasing nonnegative integer Ferrers rook widths \(b_1,\ldots,b_m\) with \(b_{m-3}\ge B_3(m)\), Alexandersson's increment \(Q_{m+1}\) strictly interlaces \(Z_m\). The old board has rows \(1,\ldots,m-1\), and row \(m\) is appended. The two final old widths and the appended width are arbitrary subject only to Ferrers order; ratios among the first \(m-3\) widths can be unbounded. Both polynomials have only simple negative zeros. All rook weights are one, \(m\) is fixed, and no claim is made for the general conjecture or for a uniform bound as \(m\) grows.

## 1. Exact increment and a mixed-width limit

We use the [Alexandersson Motzkin/rook formula and “Adding a row and real-rootedness”](https://www.symmetricfunctions.com/schubertMatroidZ.htm#adding-a-row-and-real-rootedness), with rook width \(b_j=\lambda_{j+1}-1\). A length-\(n\) Motzkin path of height \(h_j\) at cut \(j\) is paired with rook placements whose occupied cuts have positive height. Columns along occupied rows strictly decrease. The path weight is \(t^u(1+t)^H\) for \(u\) up-steps and \(H\) horizontal steps. The increment \(Q_{m+1}\) is the length-\((m+1)\) contribution restricted to \(h_m>0\), divided by \(t\). This restriction is exactly the source's last word letter \(\ge2\). Thus \(Z_{m+1}=(1+t)Z_m+tQ_{m+1}\), but it is \(Q_{m+1}\) versus \(Z_m\) that we prove to interlace. Let \(N_j=\frac1j\sum_{i=0}^{j-1}\binom ji\binom j{i+1}t^i\) denote the ordinary Narayana polynomial.

Fix \(1\le h\le m-1\) and fix all tail widths \(b_{h+1},\ldots,b_m\); write \(D=b_h\) for the smallest wide width and \(M\) for the largest tail width (or zero). Define \(R_*\) to count placements occupying all of the first \(h\) rows, ignoring the tail. We claim \(Z_m/R_*\longrightarrow tA\) and \(Q_{m+1}/R_*\longrightarrow C\), where the limit is evaluated on the **tail rook board alone**, with cuts \(1,\ldots,h\) required positive, and with both totals divided by \(t\) to define \(A,C\). In \(C\) keep \(h_m>0\). The convergence is coefficientwise \(O_{m,\mathrm{tail}}(1/D)\), uniformly in the wide ratios.

Indeed, to fill one missing wide row, insert any unused column from \([1,D]\) and re-sort the columns in decreasing order into the enlarged row set. An old column that moves to an earlier row still fits, and one that moves later must be smaller than the inserted column, hence is at most \(D\) and also fits. At most \(h\) choices of deleted column recover a predecessor. Thus for the occupancy count on each particular subset, insertion loses at most a factor \(h/(D-h+1)\) in bounding the smaller count by the larger. Among full wide placements those with minimum column at most \(M\) number at most \(M\) times the placement count after deleting the last wide row, so are negligible. Every other full-wide placement has all columns larger than all tail columns, and tail choices then separate exactly. All path and tail multiplicities are bounded in terms of the fixed tail and rank. This proves the limit without requiring bounded width ratios.

The degrees of \(A,C\) are \(m-2,m-1\) with positive leading and constant coefficients (one primitive up-down excursion with horizontal steps suffices). If \(A\) strictly interlaces \(C\) with all roots negative, choose disjoint rational sign-changing intervals about these roots in order. The same brackets work for the full polynomials once \(D\) is sufficiently large. In addition \(Z_m(0)=1\), and \(tA\) is negative just left of zero, giving a near-zero negative root of \(Z_m\). Since \(Z_m\) is degree-\(m\) palindromic, its reciprocal gives a far-left root, placed left of all the brackets by taking the near-zero window small enough. This accounts for all \(m\) roots of \(Z_m\) and all \(m-1\) of \(Q_{m+1}\) in the required alternating order. Rational root isolation and the explicit count error make the threshold effective for each fixed tail. Shared or multiple core roots are not decided by this argument.

## 2. Bootstrap: zero or one narrow old row

First assume \(b=b_{m-1}\) is large but allow the new width \(b_m\) to vary from 0 to \(b\). The insertion bound just proved applies to old rooks. To control \(Q\), give each old placement the multiplier \(w(c_{\min})=1+\min(b_m,c_{\min}-1)\), taking \(1+b_m\) for the empty placement. This counts the new-row options, because cut \(m\) is positive. Restrict insertion to unused columns in \(\{\lfloor b/2\rfloor+1,\ldots,b\}\). It destroys at most half the multiplier, as the new minimum, if lowered, is at least \(\lfloor b/2\rfloor+1\). For each subset the lost-factor bound is now \(2(m-1)/(\lceil b/2\rceil-(m-2))\), both with and without the multiplier. Accordingly the normalized limits are \(tN_{m-1}\) and \(N_m\), independently of the new width: a primitive path is an initial up-step, an unrestricted interior and a final down-step. Adjacent Narayana polynomials strictly interlace by their Jacobi representation below. The bracketing argument gives an effective all-wide \(B_1(m)\).

Next take a fixed two-row tail \(b\ge c\), \(h=m-2\), \(m\ge3\). Write \(W_{de}=1+d+e+de-e(e+1)/2\) for the total rook count on two rows of widths \(d\ge e\). A first-return split gives
\[
 A=(1+t)N_{m-2}+(1+b)N_{m-1},\qquad
 C=(1+c)tN_{m-2}+W_{bc}N_m.
\]
The return at cut \(m-1\) leaves one horizontal step for \(A\) and an up-down excursion for \(C\); all other eligible paths are primitive. The identity
\[
 N_j(t)=\frac{(1-t)^{j-1}}{j}P_{j-1}^{(1,1)}\!\left(\frac{1+t}{1-t}\right)
\]
gives adjacent strict interlacing and the recurrence
\[
 N_m=\alpha(1+t)N_{m-1}-\beta(1-t)^2N_{m-2},
 \qquad\alpha=\frac{2m-1}{m+1},\quad\beta=\frac{m-2}{m+1}.
\]
At the roots of \(N_{m-2}\), the signs of \(A\) are those of the positive multiple of \(N_{m-1}\); adding the signs at infinity shows \(N_{m-2}\) strictly interlaces \(A\). This also holds in the degree-one \(A\) case. At any root \(r<0\) of \(A\),
\[
 \frac{C(r)}{N_{m-2}(r)}
 =-\frac{W_{bc}\alpha(1+r)^2}{1+b}-W_{bc}\beta(1-r)^2+(1+c)r<0.
\]
Alternation and the exterior signs give strict \(A,C\) interlacing. For a uniform threshold \(B_2(m)\) on \(b_{m-2}\), use the all-wide result if \(b\ge B_1(m)\); otherwise there are finitely many candidate pairs \((b,c)\), all covered by the effective mixed-width limit.

## 3. Three terminal rows: explicit determinant

Let \(h=m-3\ge1\) and let the terminal widths be \(a\ge b\ge c\). In each core multiply the weight by \(s\) for every unpinned interior zero-height cut, \(0\le s\le1\). The extension still requires positive cut \(m\). Let \(u=W_{ab}\), let \(v\) be the total three-row rook count, and set \(X=W_{ac}\), \(Y=W_{bc}\), \(A_1=1+a\), \(B_1=1+b\), \(C_1=1+c\) in the following algebra. A first return at the end, one earlier eligible cut, or the earliest eligible cut yields
\[
\begin{split}
 A_s&=uN_{m-1}+s A_1(1+t)N_{m-2}
    +s[B_1t+s(1+t)^2]N_{m-3},\\
 C_s&=vN_m+sXtN_{m-2}
    +s[Y+sC_1]t(1+t)N_{m-3}.
\end{split}
\]
For the last term in \(A_s\) the suffixes are \(UD,HH\). For the last term in \(C_s\) they are \(UHD,HUD\); \(UDH\) violates positive cut \(m\). The middle suffix in \(C_s\) is \(UD\) after returning at cut \(m-1\), so cuts \(m-2,m\), not \(m-1\), are available to rooks. The first-return block of length \(j\) contributes \(tN_{j-1}\) before the core division.

At \(s=0\) these are positive multiples of two consecutive Narayana polynomials. For all \(s\) the leading and constant coefficients stay strictly positive from primitive paths, and their fixed degrees stay \(m-2,m-1\). The only possible first loss of strict negative interlacing is a common negative root: endpoint roots cannot escape to zero or infinity on the compact parameter interval, and a collision within one polynomial would trap a root of the other in the intervening gap. We rule out common roots by the following nonsingular coefficient matrix.

Put \(x=(1+t)/(1-t)\), \(z=x^2\), \(y=(z-1)/4\), \(p=(2m-3)/m\), \(q=(m-3)/m\). Normalize the two polynomials by \((1-t)^{m-2},(1-t)^{m-1}\) and express them in the common pair \(N_{m-2}/(1-t)^{m-3},N_{m-3}/(1-t)^{m-4}\). The coefficient rows are
\[
 ((up+sA_1)x,\ -uq+sB_1y+s^2z),
 \quad
 (v(\alpha p z-\beta)+sXy,\ (-v\alpha q+s(Y+sC_1)y)x).
\]
The common pair is never simultaneously zero. The determinant is a quadratic in \(z\). In the basis \(((1-z)^2,z(1-z),z^2)\), its first and last coefficients are
\[
 -(uq+sB_1/4)(v\beta+sX/4),\qquad
 -uvq\beta-sA_1v\alpha q-s^2v(\alpha p-\beta).
\]
Write its middle coefficient \(D_0+sD_1+s^2D_2+s^3D_3\), with
\[
\begin{split}
 D_0&=-2uvq\beta,\\
 D_1&=-vA_1\alpha q-upY/4-uqX/4+vB_1(\alpha p-\beta)/4,\\
 D_2&=v\beta-(A_1Y+upC_1)/4,\qquad
 D_3=(X-A_1C_1)/4.
\end{split}
\]
Here \(\alpha p-\beta>0\), and \(4\alpha q-(\alpha p-\beta)=(5m^2-22m+9)/(m(m+1))>0\) for integers \(m\ge4\). As \(A_1\ge B_1\), this gives \(D_1<0\). Also \(D_3\le0\) by dropping the decreasing-column constraint in counting \(X\). If \(2uq\ge1\), \(D_0+s^2D_2\le v\beta(-2uq+s^2)\le0\). If not, \(m=4,5\), \(u=1\), \(a=b=c=0\), and \(D_2=\beta-(1+p)/4<0\). At \(s=0\) the middle coefficient is strictly negative as well. All three coefficients are thus negative on the full \(s\)-interval. For \(t<0\) we have \(0\le z<1\), so the determinant is strictly negative. This proves the desired three-tail core result.

Finally, if \(a=b_{m-2}\ge B_2(m)\) the two-tail theorem already applies. Otherwise \(a,b,c\) range over a finite explicitly bounded set; take the maximum of their effective core thresholds. This proves the theorem, including arbitrarily uneven wide prefixes. For instance, at fixed \(m=6\) it covers rook widths \((D^3,D^2,D,3,1,1)\) for all sufficiently large integers \(D\). The appended row is nonempty, and the old board has columns of more than two positive heights.

## Earlier work and boundary

[Fang, Hexagon 2612.01381v1, Theorem 1](https://hexagonmath.org/pdf/2612.01381v1) already covers a rectangular initial board with any subset of columns extended once, doing that a second time for a nested subset at unit weight, and empty additions at column heights at most nine. Its common empty-board interlacer for the top three heights is distinct from consecutive-row interlacing. **Its §5 already uses the homotopy/no-common-root determinant/Bernstein strategy.** Those mechanisms and all overlapping cases are credited, not claimed anew. [Fang 2612.00869v1](https://hexagonmath.org/2612.00869v1) already uses Motzkin first returns to study roots while rank grows; [Fang 2612.00305v1](https://hexagonmath.org/2612.00305v1) treats weighted one-/two-column shapes; [Mogensen et al.](https://github.com/ianmogensen/math-notes/blob/326e2f8b6eb936049e56b2a71036e62c09f0b972/results/nested-matroid-z/README.md) cover different all-real-zero families and give a proof of the unit-weight model. Alexandersson also reports real-rootedness up to rank 27, not the strict full row-increment statement of this paper. The distinct claims here are the rank-fixed arbitrary-width-ratio limit, the explicit three-tail determinant over all descending widths, and the resulting nonrectangular scope. Boards without a sufficiently wide stated prefix, or limiting cores with multiple or shared roots, are not settled by this proof. The finite checker is diagnostic only.

## Exact finite diagnostic

Run `node audit-schubert-three-tail-interlacing.js` (Node.js 18+, no packages) for independent exact checks of first-return polynomials, literal words and the Bernstein identities. The general proof is symbolic above.

[Four- and five-tail certificates](FOUR-AND-FIVE-TAIL-CERTIFICATE.md) extend the preceding fixed-rank wide-prefix result to five arbitrary terminal rows, using fully checked exact coefficients. They do not prove the unrestricted conjecture.
