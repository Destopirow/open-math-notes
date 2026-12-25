# Davenport consequences of the nine-dimensional bracket

**Historical note:** The [subsequent exact dimension-nine result](../four-role-parity-adjoint/fourteen-width-terminal/README.md) now gives ν(9)=44 and ranks 31,32,33 values 40,41,42. The earlier proof below retains its original scope.

Use the already frozen 44-term construction and the exclusion of 38, together giving $41\le\nu(9)\le44$, with $\nu(9)\equiv2\bmod3$. We obtain

$$
 D(C_3\oplus C_2^r)=
 \begin{cases}
 r+9,&21\le r\le30,\\
 r+10,&34\le r\le36.
 \end{cases}
$$

The incremental numerical results relative to Liu v1 are at $r=28,29,30$ (values 37, 38, 39) and $r=34,35,36$ (values 44, 45, 46). These six ranks were not otherwise located by targeted searches for the group notation, the explicit ranks and the literature following Liu's Fourier formulation. This is not an absolute priority claim. In particular, $21\le r\le27$ already follows from [Liu v1, Proposition 5.3](https://arxiv.org/pdf/2610.38447v1#page=12).

For the first interval the two dimension-four simplex factors give the familiar eight-dimensional unique-zero function with full support 30, so character modulation lets us choose the origin in that support and keep just 29 nonconstant terms. Liu's quotient construction yields a zero-sumfree sequence of length $r+8$ once $r\ge29-8=21$. Conversely a zero-sumfree sequence of length $r+9$ would give a nine-dimensional selection-kernel restriction with full support at most $r+10\le40$, impossible for $r\le30$. Liu's old bound $\nu(9)\ge38$ worked only through $r=27$.

For the second interval the analogous nine-dimensional construction gives the lower bound when $r\ge43-9=34$. An $r+10$-term zero-sumfree sequence would give a ten-dimensional restriction of support at most $r+11\le47$, impossible since $\nu(10)\ge48$ by $\binom{45}{2}<2^{10}-1$ and the required support-size congruence modulo three. For ranks $31,32,33$, the transfer in Liu Theorem 4.2 leaves exactly two possibilities: all three have value $r+9$ if $\nu(9)=44$, and all have $r+10$ if $\nu(9)=41$. Indeed the eight-dimensional witness is always feasible, the nine-dimensional threshold is $\nu(9)-10$, and ten-dimensional restrictions are ruled out by the same bound. Thus those ranks are not determined by this work.

## Result and scope summary

- Nine-dimensional upper bound 44 and general odd-dimensional signed spread construction: [signed spread construction](signed-spread-construction.md).
- Exclusion of 38 and exact $41/44$ bracket: [38-term exclusion](lower-bound.md). The elementary modulo-four argument replaces the original 2,097,152-case replay, which remains available as an independent regression for the balanced sign profile.
- The unrelated eight-dimensional obstruction $24$ can already be deduced from [Struik 1994, $\ell(8,2)\ge25$](https://doi.org/10.1109/18.333857) and Liu's support congruence: translate the support to contain zero and remove zero to get a radius-two covering column set. Keep the earlier hands-only obstruction as an independent proof, not a priority claim.
