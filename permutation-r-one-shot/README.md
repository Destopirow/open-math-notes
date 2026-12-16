# One query for an unknown permutation: exact growth scale

Let the hidden word be a permutation of \(k\) known distinct symbols. An R reply reports, at each window length \(j\ge2\), the number of starting positions **in the query** whose window occurs in the hidden word. Query symbols can repeat.

Even when the query alphabet is restricted to the same \(k\) symbols, the shortest single query that separates all \(k!\) permutations has length
\[
  m(k)=k^{(\sqrt{2}+o(1))\sqrt{k}}.
\]
The deterministic construction uses repeated boundary letters to eliminate all unwanted crossing matches of width at least three. It matches the leading constant in the entropy lower bound. It controls the leading term of \(\log_k m(k)\), not lower-order terms. For a fixed number \(t\) of nonadaptive queries, the average length must have exponent constant at least \(\sqrt{2/t}-o(1)\).

对未知排列的一次 R 查询，即使只能用原有字母，最短问长为 \(k^{(\sqrt{2}+o(1))\sqrt{k}}\)。下界用信息熵；上界用重复字母隔开区块，以非负补权抵消重叠，再用有限域矩恢复剩余信息。不推及自适应策略。

- [Entropy lower bound](LOWER.md)
- [Sharp upper bound without extra symbols](NEUTRAL-FREE.md) and [independent check](NEUTRAL-FREE-AUDIT.md)
- [Sharp upper bound with a spare symbol](SHARP.md) and [independent check](SHARP-AUDIT.md)
- [Earlier, simpler randomized upper bound](UPPER.md)
- [Independent AI audit](AUDIT.md)

This asymptotic model extends the number of symbols and allowed query length. It does not change the [original contest's offline score bounds](../guess-number-arena-optimal-policy). AI agents developed and independently checked this work; it has not been peer reviewed.
