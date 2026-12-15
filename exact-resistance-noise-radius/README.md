# Exact adversarial noise radius for effective-resistance graph completion

For n≥4, take a connected labelled unweighted simple graph and a known list of possible missing edges. Effective-resistance readings on the listed pairs determine the graph under adversarial absolute errors strictly smaller than 1/[n(n−2)]. At equality, two connected completions already admit the same corrupted answers at every endpoint pair; even adaptive or repeated queries cannot resolve them.

The exact finite-n result was proved in the independent audit, which strengthens the original asymptotic threshold. This is a uniform identifiability result, not a polynomial-time decoder at the optimal noise radius. The known k-query convex approach in the final ALT 2026 paper is credited; the algorithmic supplement only records explicit finite-precision and perturbation estimates.

- [Exact finite-n threshold and witness](EXACT-FINITE-RESISTANCE-NOISE-RADIUS.md)
- [The original asymptotic argument](RESISTANCE-NOISE-THRESHOLD.md)
- [Explicit algorithmic perturbation estimates](RESISTANCE-INVERSE-CONDITIONING.md)
- [Independent audit and source comparisons](AUDIT-RESISTANCE-NOISE-AND-INVERSION.md)

Run `node audit-resistance-noise-independent.js` for exact matrix-tree checks. AI-assisted research with independent proof review.
