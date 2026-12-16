# Sharp complement-degree threshold for zero-forcing unimodality

For every integer $n\ge75$, we construct a connected $n$-vertex graph with complement of maximum degree four and a nonunimodal zero-forcing polynomial. Together with [Kishore, Theorem 1](https://arxiv.org/html/2612.21558v1), where maximum complement degree at most three implies unimodality, this gives the exact degree threshold. A simpler unmodified Fano construction works for every $n\ge81$. Neither bound is claimed to be the smallest order.

- [Proof and explicit construction](PROOF.md): a punctured Fano point–line nonincidence graph and exact forcing counts.
- [Independent audit](AUDIT.md): prior results, the scope of the join count, and an independent replay.
- [Replay script](audit-zero-forcing-sparse-complement.js): run `node audit-zero-forcing-sparse-complement.js`. The proof does not depend on computation.

AI disclosure: AI research agents developed the construction and independently checked the proof. This note has not been peer reviewed by humans.

Keywords: zero forcing polynomial, nonunimodality, Fano plane, complements of subcubic graphs, bounded maximum degree, 零迫多项式，单峰性，补图最大度。
