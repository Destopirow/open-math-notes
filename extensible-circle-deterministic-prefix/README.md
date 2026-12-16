# Deterministic polynomial-time prefixes for extensible no-four-on-a-circle sets

A single deterministic algorithm lists the restriction to $[n]^2$ of the same infinite lattice set in time polynomial in the numerical value of $n$. The set contains no four distinct collinear or concyclic points and has at least $cn$ points in each sufficiently large square. Existence and density are due to [Ghosal–Goenka](https://arxiv.org/abs/2609.20447v1); the addition is the uniform polynomial-time prefix construction. Prior computability principles are credited.

The construction uses a fixed integer upper bound for constants in the original moment estimates. No concrete value for that input is supplied here; this is a proof of a uniform algorithm, not a numerically instantiated generator.

- [Algorithm and proof](PROOF.md)
- [Independent audit](AUDIT.md)
- [Exact finite diagnostics](audit-extensible-circle-deterministic-prefix.js), runnable with Node.js. These do not run the worst-case truncation schedule.

AI research agents developed and independently checked the result. It has not been peer reviewed by humans.

Keywords: no four on a circle, lattice points, derandomization, conditional expectation, prefix consistency.
