# A 133-letter nonsemialgebraic nearest-neighbor marginal set

Independently checked note, 15 December 2026. The two directed horizontal and vertical nearest-neighbor marginals of translation-invariant probability measures on the square-lattice $d$-shift form a set $M_d$ that is neither a real polytope nor semialgebraic for every $d\ge133$. Specifically, an exposed face of $M_{133}$ has a two-coordinate linear projection whose lower boundary is a strictly convex exponential arc. We do not claim the smallest possible $d$, restrictions on the ambient boundary beyond those implied by the projection, or undecidability at this alphabet size.

## The oriented tile rule

Use the full 13-tile Kari–Culik shift $X$, not its minimal Sturmian subsystem. Nonemptiness is classical; see [Siefken, arXiv:1410.1572v2, Fig. 1 and its cited construction](https://arxiv.org/pdf/1410.1572v2#page=2) and [Durand–Gamard–Grandjean Fig. 6](https://arxiv.org/pdf/1312.4126v2#page=5). In **top, bottom, left, right** order the dictionary is:

| Multiplier | Top | Bottom | Left | Right |
|---|---|---|---|---|
| 1/3 | 0 | 1 | 0/3 | 1/3 |
| 1/3 | 0 | 1 | 1/3 | 2/3 |
| 1/3 | 1 | 1 | 2/3 | 0/3 |
| 1/3 | 0 | 2 | 0/3 | 2/3 |
| 1/3 | 1 | 2 | 1/3 | 0/3 |
| 1/3 | 1 | 2 | 2/3 | 1/3 |
| 2 | 0′ | 0 | −1 | −1 |
| 2 | 0′ | 0 | 0 | 0 |
| 2 | 1 | 0 | 0 | −1 |
| 2 | 1 | 1 | −1 | 0 |
| 2 | 2 | 1 | −1 | −1 |
| 2 | 2 | 1 | 0 | 0 |
| 2 | 1 | 0′ | 0 | −1 |

Matching uses identical **symbols**: $0/3$ is not the side glue $0$, and the vertical glue $0'$ is not the vertical glue $0$. Only for numeric computations do they each read as zero. The disjoint side alphabets enforce constant multiplier in each row. For a tile the numerical identity is $\lambda\,\text{bottom}-\text{top}=\text{right}-\text{left}$. On any consecutive horizontal segment the identity telescopes to a uniformly bounded boundary term. North is increasing second coordinate.

For every invariant law, horizontal Birkhoff gives row-bottom means at every row simultaneously on an invariant, Borel conull domain. A fixed horizontal shift leaves each mean unchanged; an upward shift reads the next row. The table ensures their bounds $1/3\le b\le2$: a divisor row has bottom labels 1,2; for any multiplier-2 row the bottom cannot mix $0$ and $0'$ because the row below cannot have both on top. Plain-zero top transitions in the divisor row cannot run three times, and the marked-bottom tile cannot be adjacent to itself. This bounds by two the run length of numerical zero bottoms anywhere. Therefore consecutive row means follow $b\mapsto2b$ or $b\mapsto b/3$ by telescoping. The bounds force the former below 1 and the latter above 1, with no need to choose the branch at $b=1$.

Set $a=\log2/\log6$ and $t=\log(3b)/\log6\bmod1$. Both rules transform $t$ into $t+a\bmod1$. Thus the phase is unchanged horizontally and rotates by $a$ vertically. The rotation is irrational by unique factorization and $1/3<a<1/2$ by comparing $2^3$, $6$ and $2^2$. In every invariant law the phase marginal is Haar. Apart from the Haar-null endpoint phases $0,1-a$, the type-1/3 flag is $\chi(t)=1_{[1-a,1)}(t)$ and $b=6^t/3$ in the representative $0\le t<1$.

## Product face and exact offset range

Use ordered pairs of these tiles except the ordered pairs of two type-1/3 tiles. There are $13^2-6^2=133$ letters. An east neighbor matches right to left in both layers; a north neighbor matches top to bottom in both layers. For the directed pair marginals $p_h,p_v$, the sum of all forbidden pair probabilities is a nonnegative linear functional. Its zero set, shown nonempty below, is the exposed face $F$. A probability law defining a point of $F$ obeys both rules almost surely at every site by invariance and the countable union of cylinder violations. Conversely, any invariant joining of two lawful tilings with no simultaneous type-1/3 site induces a point of $F$.

Write $z=t_2-t_1$ modulo one. This difference is invariant under the entire lattice action. Under any invariant joining, given $z$, the first phase is Haar: invariance cancels each conditional nonzero Fourier coefficient by the multiplier $e^{2\pi i k a}\ne1$. To realize any fixed $z$, take one invariant probability $\mu$ on the nonempty compact $X$ (Følner averaging) and disintegrate over its phase into $\mu_t$. These conditional probabilities are equivariant Haar-almost-everywhere under each lattice translation, by uniqueness of disintegration and the phase factor identity. For fixed $z$, the group is countable and translates of null sets are null; hence integrating $\mu_t\otimes\mu_{t+z}$ against Haar yields an invariant joining with that exact difference. No assumption of existence of a continuous section, unique ergodicity, or independence of the two *unconditioned* layer laws is used.

The Haar overlap of two length-$a$ intervals at offset $z\in[0,1]$ is $\max(0,a-z)+\max(0,a-(1-z))$. It vanishes exactly on $J=[a,1-a]$. Thus an admissible joining has its offset law supported on $J$. Conversely each fixed $z\in J$ is realized by the construction just given, since the overlap is zero at the origin and therefore the forbidden simultaneous branch is absent almost surely everywhere. In particular the face is nonempty. Finite mixtures of such joinings realize all convex combinations of their projected values.

## Two directed nearest-neighbor readouts

For a product letter $u$, let $\chi_i(u)$ be the indicator that its layer $i$ is a divisor tile and let $\operatorname{bot}_1(u)$ be its first layer's numerical bottom label. The following are bona fide linear functionals of the given marginals:
$$
 A=\sum_{u,v}\chi_1(u)\chi_2(v)p_v(u,v),\qquad
 B=\sum_{u,v}\operatorname{bot}_1(u)\chi_2(u)p_h(u,v).
$$
The first uses the next row of the second layer; the second reads only the first endpoint's one-site law. Conditional on any admissible fixed offset, the first is the overlap at shift $z+a\in[2a,1]$. The overlap simplifies to $A=z+2a-1$ because $3a>1$. For $B$, replace the first label by its first-layer horizontal row mean in expectation: the second branch flag is constant along the row, and each horizontal translate has the same expectation, also with any bounded function of $z$ as a multiplier. Pass to the mean by bounded convergence. The integration interval $[1-a-z,1-z]$ does not wrap for $z\in J$, and
$$
 B=\frac13\int_{1-a-z}^{1-z}6^t\,dt
   =\frac{6^{-z}}{\log6},
$$
since $6^{1-a}=3$.

It follows in both directions that the linear projection of $F$ is precisely
$$
 S=\operatorname{conv}\left\{
 \left(A,\frac{2}{3\log6}6^{-A}\right):3a-1\le A\le a
 \right\}.
$$
This convex hull of a compact arc is compact. Strict convexity gives a unique supporting-tangent minimizer at each point of the arc and also identifies this arc as the entire lower envelope. Its interval length is $1-2a>0$. In particular $S$ cannot be a polygon. In fact if $S$ were semialgebraic then the lower-envelope graph would be semialgebraic, by eliminating the quantified condition that no point of $S$ has the same abscissa but smaller ordinate. In a finite polynomial sign description of the graph, some nonzero test polynomial must vanish at each point (otherwise the same sign pattern holds in an open neighborhood). Their product is a nonzero polynomial vanishing on the arc. Substitution of the exponential writes it as a finite sum of polynomial multiples of $e^{-j(\log6)A}$, zero on an open interval and hence analytically on all $\mathbb R$. Divide by the term of least exponential weight and let $A\to+\infty$; its nonzero polynomial coefficient would tend to zero, a contradiction.

Faces and linear images preserve both polytopality and semialgebraicity, so $M_{133}$ has neither property. The face of $M_d$ with no mass on unused letters is $M_{133}$ with zero entries appended, proving the same claim for every $d\ge133$. The exposed arc belongs to the **projection of the face**, not a claimed smooth parametrization of the full high-dimensional boundary.

## Prior scope

[Wang–Navascués, Proc. R. Soc. A 474:20170822, Thm 5.2](https://doi.org/10.1098/rspa.2017.0822) ([arXiv:1703.05640v3 Thm 6](https://arxiv.org/pdf/1703.05640v3)) already proves this qualitative obstruction for $d\ge2947$ and explicitly leaves the threshold open. Their face and projection method is prior; their construction simulates a different planar map. Siefken already used the one-layer logarithmic mean in [his 2015 MathOverflow answer](https://mathoverflow.net/questions/217942/bicoloring-of-mathbbn2-avoiding-set-of-patterns-is-the-maximal-limit-den/220429#220429). [Chazottes et al., Prop. 5 and Thm 8](https://arxiv.org/pdf/1011.2442v2) study projected faces of larger block-marginal sets. The present quantitative step uses a phase-offset joining of the existing scalar multiplier factor; it is not a new aperiodic tile set or a minimality claim. Independent port enumeration and overlap checks are in the companion audit and replay.