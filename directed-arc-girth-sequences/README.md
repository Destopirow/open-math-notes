# Directed arc-girth sequences

For each realizable arc count m with a common finite directed arc-girth g ≥ 3, the maximum directed diameter is floor((g−1)m/g), even in the oriented-graph model. Arc-girth means the length of the shortest directed cycle using the arc. We also give the separate arc-girth-two case for simple digraphs permitting opposite arcs, a mixed weighted upper bound with precise equality conditions, and a direction-specific feasibility recurrence. The recurrence needs the extremal diameter of a shorter sequence; arbitrary mixed maximum diameter is not computed.

This addresses parts of the directed question in [Marey–Hilaire §7](https://arxiv.org/html/2607.25629v4). The [proof](PROOF.md) credits the earlier chaining method, cycle-space rank and directed cactus results. See the [independent audit](AUDIT.md) and run `node audit-directed-arc-girth.js` for exact small checks. Developed and independently checked by separate AI agents; not human peer reviewed.
