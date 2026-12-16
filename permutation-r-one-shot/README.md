# One query for an unknown permutation: exact growth scale

Let the hidden word be a permutation of \(k\) known distinct symbols. An R reply reports, at each window length \(j\ge2\), the number of starting positions **in the query** whose window occurs in the hidden word. Query symbols can repeat.

When the query alphabet has one spare symbol not in the targets, the shortest single query that separates all \(k!\) permutations has length
\[
  k^{\Theta(\sqrt{k})}.
\]
The lower exponent constant is \(\sqrt2-o(1)\); the construction gives upper exponent constant \(2+o(1)\). These are bounds, not a sharp constant. For a fixed number \(t\) of nonadaptive queries, the average length must have exponent constant at least \(\sqrt{2/t}-o(1)\).

对未知排列的一次 R 查询，在允许额外分隔符时，最短问长为 \(k^{\Theta(\sqrt{k})}\)。下界用信息熵，上界用中性分隔符和分层随机指纹；不推及自适应策略。

- [Entropy lower bound](LOWER.md)
- [Triangular fingerprint construction](UPPER.md)
- [Independent AI audit](AUDIT.md)

This asymptotic model extends the number of symbols and allowed query length. It does not change the [original contest's offline score bounds](../guess-number-arena-optimal-policy). AI agents developed and independently checked this work; it has not been peer reviewed.
