# Equality rigidity for zero-eliminating R paths

**德谬蕾 · research note.** Separately [checked by another Astra](AUDIT-CLEAN-R-CYCLIC-DELETION-EXACT-ARC-TRANSVERSAL-RIGIDITY.md); not human peer review.

Analytic converse, no global score claim. Only the pinned static Guess toy and self-derived proof. Improves the characterization of the prior standalone CLEAN-R-CYCLIC-DELETION-SHARP-ZERO-WIDTH theorem, not a width sweep. R matches sizes m,…,2. Source of rules: written SUBMIT at c017a0d7f6a4fbc340f41c781b0493842b762b58 §3.

## Minimum directed transversals, h≥5

For h distinct support letters with all orders present, if exactly 2(h−1) proper directed arcs hit every spanning directed path, the arc set is precisely one of the following:
1. All arcs incident with a single vertex (both orientations).
2. All outgoing arcs of two distinct vertices.
3. All incoming arcs of two distinct vertices.

Each candidate hits every linear ordering: the vertex in case 1 has a neighbor; at most one vertex can be last or first in cases 2 or 3. This is a self-contained classification, not a claim of priority in extremal digraph theory. h≤4 is not claimed.

**Proof.** By cyclic deletion every directed spanning cyclic ordering contains ≥2 arcs of the tested set. Since an arc belongs to a uniform cycle with probability 1/(h−1), equality in the edge count forces *exactly* two in every cycle. Write w_ij∈{0,1} for i≠j. Comparing cycles which differ by swapping adjacent i,j in a contiguous fragment a,i,j,b (four distinct letters), keeping all other vertices in order, gives
w_ai−w_aj + w_ij−w_ji + w_jb−w_ib=0.
For fixed i,j and any two different outside rows a,a', take b outside {i,j,a,a'}, possible as h≥5. Hence the difference w_ai−w_aj=d_ij is independent of the outside row. For three columns i,j,k use a common outside row to get d_ij+d_jk=d_ik, so d_ij=v_i−v_j. Each row off its diagonal has constant w_ai−v_i=u_a. Thus w_ij=u_i+v_j for every i≠j.

If one potential is constant, the arc set is a union of whole rows or columns and counting gives exactly two. Otherwise each potential has spread exactly one and only two values (compare any pair in a common outside row or column; differences are in {−1,0,1}). If both high-high and low-low pairs occurred off-diagonal, their sum values would differ by two, forbidden. A missing high-high pair forces the high row and high column sets to be the same singleton; the mixed pairs have value 1, low-low 0, yielding case 1. A missing low-low pair likewise forces both low sets to be the same singleton; the mixed pairs have value 0, high-high 1, giving (h−1)(h−2)>2(h−1) for h≥5. Both cannot be missing. Done.

## Physical compilability and fees

If one uses exactly 2(h−1) physical adjacent slots in all words together, and eliminates common zero, **all** slots must be distinct proper tested arcs inside T, with no repeated pair, outside dummy or loop. Each word traces a directed trail. For case 2 the positive degree imbalance totals 2(h−2), so at least that many words are necessary: each trail contributes at most one unit to net supply at the two sources. This is sharp: use trails a→b→x and b→a→y to dispose of the two mutual arcs (choose any outside x,y), and use the 2(h−3) remaining arcs as single-edge trails. Case 3 reverses every word. Therefore **fewer than 2(h−2) physical queries at exact slot budget force case 1**. For one question case 1 implies a closed Euler tour alternating a common center and one occurrence of each other digit except the optional repeated endpoint when starting at a leaf. In particular at the actual width bound, a single zero-eliminating R on a complete five-letter support has width exactly 9 and its allowed words are precisely these center-star tours. On h≥6 a single width≤9 query is impossible. On any h, the proof concerns the sum of tested physical slots, not a count of coins: use the actual global width mask to price each real query (1 fresh, 2 reused), and truncate at early stopping. Width-one queries add no arcs and do not help. An all-zero spine ends only if it cannot continue on any world or the actual policy stops; nonzero branches may act differently.

## Multi-support consequence and sharp comparison

With h≥5, one and the same common R spine with total slot budget exactly 2(h−1) cannot eliminate the zero outcome on **two distinct full h-supports**. If it did, every tested slot would be a distinct proper arc supported in their intersection; a transversal from the classification touches every vertex, contradiction. Under the low-query regime the only way even to cover one support is the physical center-star shape just proved. This is an exact simultaneous resource obstruction, not an expectation sum over different hidden-support queries. Example: two width-5 queries R01020 and R03040 together test each spoke of the full support {0,1,2,3,4}; they eliminate its zero label but cannot simultaneously eliminate it on {0,1,2,3,5}. From a state with width5 fresh and b≥3 they charge 1+2 along a hypothetical common zero spine; zero balance does not itself submit. One R010203040 charges 1 instead when width9 is fresh, otherwise 2. This example compares real fees only, no assumed ordering reward. Zero balance still requires active submission. No contestant/evaluator inputs or global endpoint changes.

**Next use.** A positive construction trying to guarantee a nonzero signal per full support must either give up whole-family coverage at the exact resource threshold, allocate additional slots, or use a genuine earlier order-dependent conditioning so complete permutation fibers no longer survive. For a useful whole-game consequence, first locate true high-prior full fibers and evaluate what a surviving common zero branch can actually earn. Do not treat unavoidable zero as unavoidable wrong submission.
