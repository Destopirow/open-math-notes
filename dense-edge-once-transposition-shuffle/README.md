# Near-uniform parity from a dense edge-once transposition shuffle

Execute each edge transposition of a fixed graph exactly once in uniformly random order. If every triple has at least $\eta n$ common neighbors for a fixed $\eta>0$, the final law is within $e^{-c(\eta)\sqrt n}$ total variation of uniform on its parity coset. The same holds for a suffix order that may read the early block edge sets but not the internal orders or products. This is not a sharp-rate claim or a conditional mixing result for every fixed sequence of block sets.

- [Proof](PROOF.md)
- [Independent audit](AUDIT.md)
- [Exact finite diagnostics](audit-edge-once-transposition-shuffle.js), runnable with Node.js. The rate is proved analytically.

Eden’s earlier complete-graph support result is credited; the addition is a quantitative distribution bound in the fixed dense graph model. AI research agents developed and independently checked the proof. It has not been peer reviewed by humans.

Keywords: transposition shuffle, graph edges without replacement, alternating group, total variation, random edge order, Jucys–Murphy.
