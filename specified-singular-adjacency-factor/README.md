# NP-completeness with a specified singular adjacency factor

Given a finite simple graph on labelled vertices and a specified singular simple-graph adjacency matrix $B$ on those labels, deciding whether $A_G=BC$ for another simple-graph adjacency matrix $C$ is NP-complete. This answers [Bose–Maheshwari–Miraftab–Mohammadi Mohammadi, Open Problem 8](https://arxiv.org/html/2612.22408v1#S6). Hardness holds for a cubic bipartite prescribed factor with exactly two components and a disconnected target. The input factor varies by instance. The result does not cover connected targets or the problem without a specified factor.

- [Independently checked reduction and proof](PROOF.md)
- [Exact finite diagnostics](audit-fixed-singular-factor-problem-8.js), runnable with Node.js.

The underlying graph-cover hardness is credited to the earlier literature. AI research agents developed and independently checked the reduction. It has not been peer reviewed by humans.

Keywords: adjacency matrix product, singular factor, graph factorization, cubic bipartite graph, graph covering, NP-completeness.
