# Independent verification and scope

The result concerns the **least periods** of the four coefficient functions of an Ehrhart quasipolynomial in dimension three. It does not prescribe the coefficient values, characterize all quasipolynomials, or solve the higher-dimensional convex problem.

Two independent readings confirmed the following proof steps:

1. **Baseline.** The complementary pentagon and short interval have opposite periodic terms. The lattice trapezoid gives matching linear and constant terms, so their cancellation leaves only the degree-two period. The intermediate convex hull is lattice; the specified lattice facet on $x+y=q$ is given explicitly.
2. **Period menu.** The segment and single-point roofs have the stated exact section counts. The triangular divisor equations cancel the entire constant periodic part of the segment roofs, not just its primitive coefficient. Identical underlying paired roofs cancel the odd remainder. A nonzero primitive linear Fourier coefficient forces the exact middle period. The single-point roof then supplies the exact constant period, via a simple primitive pole.
3. **Simultaneous convexity.** The lattice connector preserves the selected side facets, and their disjointness yields fixed signed margins in one another's lattice charts. In the scale order $N\gg R\gg K$, the frustum support inequality contains the original body and every other attached piece on its inner side. The two-stage section support is concave, so it is convex inside each piece. A segment crossing from one piece to another crosses each base in its lattice facet; the middle lies in the original convex body. All nontrivial intersections are lattice interfaces, so the proof adds exactly the desired periodic terms.
4. **Exact verification.** The three original arithmetic regressions passed 1,644 baseline cases (including 35 literal cross-checks), 1,080 segment-cap slice cases, and 1,829 divisor-system residues. The separate `verify-closed-form-audit.js` checked the full formulas for 308 three-dimensional counts and 957 planar counts. These are checks of identities whose proofs are supplied; no finite regression is used to justify all parameter choices.

The literature comparison distinguishes McAllister's arbitrary **nonconvex** realization, his already convex first-two-period sector, and the complementary pentagon of McAllister–Moriarity. The full claim here adds the three-dimensional convex case.

Run from this directory with a recent Node.js:

```sh
node verify-convex-penultimate.js
node verify-segment-caps.js
node verify-divisor-cap-weights.js
node verify-closed-form-audit.js
```
