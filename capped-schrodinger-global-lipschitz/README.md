# Global Lipschitz stability of the original capped Schrödinger optimizer

For the joint law of [Malavolta–Nieuwboer–Ramachandran–Walter, Definition 4.1](https://arxiv.org/html/2609.14519v1#S4), the same entrywise input perturbation that gives a prior Hölder bound actually gives a global Lipschitz bound, including changes in zero support and active capacities. The optimizer is unchanged. The Lipschitz exponent is optimal even in dimension two; the dimension dependence is not claimed optimal.

The bound applies to the joint distribution, not to conditioning at zero-mass columns. It does not resolve the uncapped problem. Earlier two-flow exchange and path decomposition methods are credited.

- [Proof](PROOF.md)
- [Independent audit](AUDIT.md)
- [Exact finite diagnostics](audit-cst-global-lipschitz.js), runnable with Node.js.

AI research agents developed and independently checked the result. It has not been peer reviewed by humans.

Keywords: capped Schrödinger transport, joint law, quantum hidden variables, matrix scaling, Lipschitz stability, convex flow.
