# Equality before compression

This supplements [the prefix proof](PREFIX4.md) and
[its small-rank appendix](SMALL4.md). The cardinality argument there
does not need this supplement.

**Lifting lemma.** Let $m\ge2$. Suppose a family $F\subset A_{m-1}$
of diameter at most $2r$, $r\in\mathbb Z_{\ge0}$, has a line
compression in one root direction $e_i-e_j$ whose image is a
translate of the radius-$r$ ball. Then $F$ is itself a translate of
that ball.

Proof. Write $c$ for the center of the image. Fix the coordinates
outside $i,j$ at their values in $c$. In the image this fiber has
exactly $2r+1$ points, so it had the same size in $F$. The distance
within a fiber is just the absolute difference of coordinate $i$.
Since the diameter is at most $2r$, the original fiber must be an
interval of $2r+1$ consecutive lattice points. Its midpoint $b$
is a lattice point and agrees with $c$ outside the pair.

Now subtract $b$ from the original family, **not** from the
compression procedure. For any resulting point $v$ put
$L=\sum_{k\ne i,j}|v_k|$. The two endpoints
$\pm r(e_i-e_j)$ are in the translated original family. The larger
of the two unhalved distances from $v$ to these endpoints is at least
$L+|v_i-v_j|+2r$, by the triangle inequality applied to the difference
of the two entries. It is at most $4r$. Thus
$$L+|v_i-v_j|\le2r.$$
Also $v$ has the same outside coordinates as some point of the
compressed image after the latter is centered at $c$: compression
preserves the set of occupied fibers and $b,c$ agree off the pair.
The sums of the two remaining entries in these centered points must
agree, because both vectors have sum zero. Hence
$$L+|v_i+v_j|\le2r.$$
Since $|v_i|+|v_j|=\max(|v_i-v_j|,|v_i+v_j|)$, we get
$\sum_k|v_k|\le2r$. Containment in the ball about $b$ and equality
of cardinalities imply equality of sets. $\square$

**Corollary.** For $D=4$ in every rank, all maximum anticodes are
translates of the radius-two ball.

For $m\ge4$, the two preceding proofs show that any terminal maximum
family is precisely the radius-two ball: every outer point forced a
strict deficit. Apply the lifting lemma in reverse order through the
finite compression sequence.

For $m=3$, distance on the zero-sum plane equals the maximum absolute
coordinate difference: the positive or the negative part of any
nonzero difference occupies just one coordinate. Each coordinate
therefore lies in an interval of five consecutive integers. Subtract
the three lower endpoints. An upper bound for the number of points
is the coefficient at the corresponding sum in
$(1+z+z^2+z^3+z^4)^3$. Its coefficients through the center are
$1,3,6,10,15,18,19$ and the rest follow by symmetry. Equality at
19 requires sum six and the entire slice. The three interval
midpoints then have sum zero and give the desired center. When
$m=2$ the statement is the interval bound in $\mathbb Z$, and
$m=1$ is immediate. $\square$
