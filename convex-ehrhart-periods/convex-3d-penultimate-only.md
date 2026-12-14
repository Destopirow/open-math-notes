# Convex rational three-polytopes with period sequence $(1,1,p,1)$

**Theorem.** For every positive integer p there exists a convex rational three-dimensional polytope whose constant and linear Ehrhart coefficients are constant, whose quadratic coefficient has minimum period p, and whose leading coefficient is constant. That is, its period sequence is $(1,1,p,1)$.

This gives a convex realization of a specific sector of [Tyrrell B. McAllister, *Rational polytopes with Ehrhart coefficients of arbitrary period*, Remark 5.1, J. Comput. Appl. Math. 390 (2021), DOI 10.1016/j.cam.2020.113155](https://doi.org/10.1016/j.cam.2020.113155). His arbitrary-sequence theorem is for not-necessarily-convex polytopes, and asks whether the same is possible for convex ones. [McAllister and Rochais, *Periods of Ehrhart coefficients of rational polytopes*, EJC 25 (2018), DOI 10.37236/6059, Theorems 1.3–1.4](https://doi.org/10.37236/6059) explicitly obtain $(1,\ldots,1,p,1)$ with a nonconvex construction, while their convex construction places p at the linear coefficient. We use their complement pair, credited also to [McAllister and Moriarity, JCTA 150 (2017), §4, DOI 10.1016/j.jcta.2017.03.002](https://doi.org/10.1016/j.jcta.2017.03.002); the new ingredient is the lattice trapezoid and convex lattice bridge, not the pentagon. Targeted searches for this exact convex period sequence and follow-ups to Remark 5.1 found no prior statement of the convex three-dimensional family. This does not claim all period sequences in dimension 3 or the higher-dimensional convex theorem.

For p=1 use any full-dimensional lattice polytope. For $p\ge2$, put
$$
 q=p^2-p+1,\qquad L=2q+2,\qquad V=L(2q+1).
$$
In coordinates $(x,y,z)$ let $H$ be the following intersection of closed halfspaces:
$$
\begin{gathered}
 0\le z\le L,\qquad -1-1/p\le y\le q/p,\\
 |x|\le q+z/L,\qquad |x|\le q-y,\qquad
 |x|\le (q-1)(q-py)/(q-p).
\end{gathered}
\tag{1}
$$
This displays convexity and rationality directly; for example a small open neighborhood around $(0,-1/2,L/2)$ witnesses full dimension.

## Decomposition into two rational caps and a lattice bridge

Use $(x,z)$ for the horizontal coordinates, and define the lattice trapezoid $A=\{0\le z\le L,\ |x|\le q+z/L\}$ and lattice rectangle $B=[-q,q]\times[0,L]$. For $-1-1/p\le y\le-1$, the first upper bound on $|x|$ in (1) is the smallest, so this piece is $W=A\times(\ell-1)$, where $\ell=[-1/p,0]$ is in the y coordinate. In fact $q-y\ge q+1$, and the cap line already has value $(q-1)q/(q-p)>q+1$ at y=0 and increases as y decreases. For $0\le y\le q/p$, the first bound in (1) is redundant, and this is $Q=P\times[0,L]$, now with x,y in the pentagon P of vertices $(\pm q,0),(\pm(q-1),1),(0,q/p)$.

For $-1\le y\le0$, the last cap line is redundant; the section has halfwidth $q+\min(-y,z/L)$. This entire bridge M equals the convex hull of A at height $-1$ and B at height 0, so is lattice. To see the hull identity, set $\lambda=-y$ and use the section $\lambda A+(1-\lambda)B$. At fixed z, the largest feasible contribution $\lambda z_A/L$ from the A summand is $\min(\lambda,z/L)$: use $z_A=z/\lambda,z_B=0$ for $z\le\lambda L$, and $z_A=L,z_B=(z-\lambda L)/(1-\lambda)$ otherwise. The endpoints $\lambda=0,1$ are immediate, and both fibers in x are symmetric intervals. The intersections $W\cap M$ and $M\cap Q$ are respectively the integral copies of A and B; $W\cap Q=\varnothing$.

## A lattice facet for further convex attachments

The valid inequality $x+y\le q$ is sharp on the facet with lattice coordinates $(y,z)$ described by $0\le z\le L$ and $-z/L\le y\le1$. This follows by comparing the three halfwidth inequalities: at $x=q-y$, the first requires $y\ge-z/L$, and the last is equivalent to $y\le1$. The four vertices are $(q,0,0)$, $(q-1,1,0)$, $(q-1,1,L)$, and $(q+1,-1,L)$. All are integral, and $x+y=q$ has a primitive integral normal. Thus the facet can be used as the lattice attachment interface in the main theorem.

## Ehrhart calculation

Write $E_J(n)=\#(nJ\cap\mathbb Z^{\dim J})$, and $E_{J_1}\equiv E_{J_2}$ when their difference is a polynomial. Integral translates do not affect Ehrhart functions. Pick's theorem or direct horizontal slicing gives
$$
 E_A(n)=V n^2+L n+1:
$$
the area is $V=L(2q+1)$, and the sum of the normalized edge lengths is $2q+(2q+2)+1+1=2L$. The complementary pentagon identity is $E_P\equiv-E_\ell$. Thus inclusion-exclusion on the two lattice interfaces and bridge gives
$$
 E_H\equiv E_W+E_Q
      \equiv\big(E_A-(Ln+1)\big)E_\ell
      = Vn^2 E_\ell .
$$
Since $E_\ell(n)=\lfloor n/p\rfloor+1$, the only periodic coefficient is the quadratic one, with nonconstant part $-V\{n/p\}$, and its minimum period is exactly p. The width change of one unit in A is essential to cancel the linear coefficient: its normalized boundary half-length is exactly the same L appearing in the product cap.

For a direct formula, the complementary identity here has the exact form
$$
 E_P(n)=qp\,n^2+(q+2)n+1-\lfloor n/p\rfloor .
\tag{2}
$$
One may recover (2) from the cited planar rearrangement as follows. Triangulate the pentagon by drawing the two segments from $w=(0,q/p)$ to the bottom endpoints $u_\pm=(\pm q,0)$. In the right outer triangle, apply the unimodular skew $x\mapsto x-\det(r,x-u_+)r$ fixing the line $u_+w$, where $r=(-p,1)$; its vertex $(q-1,1)$ goes to $(0,p)$. Reflect this construction for the left outer triangle. The three images cover the lattice triangle with vertices $u_+,u_-,(0,p)$, additionally counting the half-open overlap $(w,(0,p)]$. The lattice triangle has area $qp$ and half-boundary $q+1$ (since $\gcd(q,p)=1$); the half-open segment translates integrally to $(1/p,1]$. This gives (2). Also, slicing M at integer heights $y=-s$, $0\le s\le n$, and grouping $z=L j,\ldots,L j+L-1$ gives
$$
 E_M(n)=(n+1)(Ln+1)(2qn+1)+\frac{2L}{3}(n^3-n)+n(n+1).
$$
Here the sum of the extra $\min(s,\lfloor z/L\rfloor)$ terms is $L(n^3-n)/3+n(n+1)/2$. Therefore an exact count for (1) is
$$
 E_H(n)=E_M(n)+(Ln+1)\big(qp\,n^2+(2-q)n\big)+V n^2\lfloor n/p\rfloor.
\tag{3}
$$

## Replay

Run `node verify-convex-penultimate.js`. It counts directly from the inequalities (1), using BigInt and grouping the z rows only for speed, at p=2,...,25 and $n=0,\ldots,5p$ (1,644 values). After removing $Vn^2(\lfloor n/p\rfloor+1)$ the exact fourth differences vanish. In 35 small cases it separately computes every individual z row without grouping. For p=2 the first counts are $1,173,1299,3819,9293,17041,30191$. These finite checks are independent regressions; the identities above prove every p.
