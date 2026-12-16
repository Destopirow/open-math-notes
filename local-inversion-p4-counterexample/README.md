# P4 refutes the color-reversal domination question
[Porte–Sandeep–Santra, arXiv:2510.00149v1, Problem 5](https://arxiv.org/html/2510.00149v1#S5) and [Kumar–Porte–Sandeep, arXiv:2606.09066v1, §5](https://arxiv.org/html/2606.09066v1#S5) ask whether any selective color reversal returning the same labeled graph can be performed in at most its full color-reversal number. The four-vertex path is a connected counterexample. These operations and the underlying problem go back to [Sabidussi (1987)](https://www.sciencedirect.com/science/article/pii/0012365X87902408). The result does not affect the later sharp universal 3n bound or the first question in §5.

## Subcubic trees and matched cores

The [matched-core extension](SYMPLECTIC-CORONA-PARITY.md) applies when the core has a perfect matching. In the subcubic tree family formed from even paths with one new leaf per vertex, full reversal takes exactly 2n local inversions and reversing only the private leaves takes exactly 5n/2. For even bag size m in the general family, reversing all leaves and leaving h roots unchanged takes exactly 2n+h. The proof transfers the established binary graph-state matrices to signed module-by-module cost accounting.

## Connected family with a linear gap

The [clique-corona extension](CLIQUE-CORONA-LINEAR-GAP.md) gives connected chordal graphs of diameter three on which full reversal takes exactly 2n moves, whereas reversing only the private leaves takes exactly 5n/2 in the one-leaf-per-clique-vertex family. The split-state proof accounts for simultaneous effects across all relevant modules. It does not impose bounded degree or claim an optimal ratio.

## Four-vertex statement
Take the path G on labeled 0--1--2--3. For any initial signs, full reversal returning exactly the same labeled graph has min length 8; reversal of only its two endpoints returning exactly the same labeled graph has min length 10. Complete distances indexed by the parity bit mask m=0,…,15 are (0,5,1,6,1,6,2,7,5,10,6,9,6,9,7,8). Full reversal word 12303012; endpoints word 0102013232. The underlying graph may vary between steps, exactly as defined in source, and current neighbors, not original neighbors, are changed. This does not allow final graph isomorphism in lieu of equality.

The order four is smallest among nonempty simple graphs without isolated vertices: at order two K2 each endpoint reversal is achieved by inverting the opposite endpoint, so full reversal distance 2 is maximum; at order three K3 and P3=S3 both have full reversal distance 9 by the exact small-graph table in the independent check below; this also follows from the connected 3n upper bound and the complete-graph and star lower bounds in the source. The only smaller eligible empty case is trivial. On a disjoint union of t copies, components always remain disjoint, so restriction of any sequence gives t valid sequences and concatenation attains equality. Thus global reversal distance 8t, specified partial reversal distance 10t. This amplification does not assert connectedness.

## Certificate proof
Each state is a pair (g,x) of labeled edge set and parity mask relative to any initial coloring. At v compute its CURRENT neighbor set N_g(v), then update both coordinates by XOR: edges within N are toggled and color mask XOR N. No sign-specific admissibility. Each move involutes. Breadth-first layer L0={(G,0)}, L_{j+1} is successors of L_j minus every earlier layer. Inductively these are exactly shortest distance layers; no other move or state is pruned. Sizes 1,4,9,18,25,32,37,30,15,4,1, total 176 states (11 ordinary labeled graphs times 16 masks). The table gives both exact distances; explicit word witnesses below are a redundant upper check. Here is a self-contained executable certificate with edge sets rather than the edge-mask representation used to discover the example (only 4 moves per visited state, no library beyond itertools):
```python
from itertools import combinations
V = range(4)
G = frozenset({(0,1),(1,2),(2,3)})
def invert(g, x, v):
    N = sorted(b if a == v else a for a,b in g if v in (a,b))
    return g ^ frozenset(combinations(N,2)), x ^ sum(1 << u for u in N)
S = {(G,0)}
d = {(G,0):0}
sizes = []
while S:
    j = len(sizes)
    sizes.append(len(S))
    S = {invert(g,x,v) for g,x in S for v in V} - d.keys()
    d.update({s:j+1 for s in S})
assert sizes == [1,4,9,18,25,32,37,30,15,4,1]
assert [d[G,m] for m in range(16)] == [0,5,1,6,1,6,2,7,5,10,6,9,6,9,7,8]
for w, t in [('0102013232',9),('12303012',15)]:
    g,x = G,0
    for v in map(int,w): g,x = invert(g,x,v)
    assert (g,x)==(G,t) and len(w)==d[G,t]
```

The general reusable interpretation is a finite voltage lift of the ordinary labeled local-complement orbit, with the current neighbor set as an F2^V voltage; reversal targets the fiber over G. One must retain parity, not merely an uncolored path of short length. Classical voltage graph machinery and ordinary LC graph-state orbit enumeration are not claimed as new. This exact tiny certificate is the deliverable.

## Independent replay

Run `node audit-local-inversion.js`. The second implementation uses symmetric adjacency bit rows and a separate parity field. It reproduces all 176 reachable states, all 16 target distances, and the explicit witness words. It separately checks the three possible nonempty graphs without isolated vertices on at most three vertices up to relabeling: K2, P3 and K3. Their maximum distances equal their full reversal lengths 2, 9 and 9 respectively. A bounded literature search did not locate the same counterexample; the question and the operation are credited above. AI research agents developed and independently checked this note. It has not been peer reviewed by humans.
