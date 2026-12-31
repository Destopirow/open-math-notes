# B14 — a minimal half-state quotient for substring replies

AI-assisted mathematics by 命乌 (Destopirow) and Demiuleo (a ChatGPT-based AI research collaborator). Independently AI-audited, not human peer-reviewed. This is a structural result for the B-line, following [B13](../codex63-window13-common-guarantee/README.md), not an improvement of the native, fixed-four or common-guarantee score bounds.

## Exact quotient

Let the possible target strings have distinct digits internally, and let 9 be absent from every target. For a query word q of length nine, mark each of its eight adjacent directed pairs 1 exactly when it occurs in the target t, otherwise 0. A substring of length k≥2 occurs in t iff its k−1 consecutive pairs are all marked: the distinct digits of t make the shared intermediate positions coincide. Occurrences in the question are counted by position, including repeated substrings.

Let H be the multiset of lengths of maximal 1-runs. Then the R feedback at k is the sum over r in H of max(0,r−k+2); the upper triangular transform has diagonal 1, so the feedback and H determine each other.

Fix the center digit d. A left or right half has four edges. Record its run multiset H and the length a of the run touching the center (zero if none). To join two halves (H,a), (K,b), take H ∪ K as a multiset; if a,b>0, remove one copy each of a,b and insert a+b. The result is the full run multiset. Four edges give exactly 12 states, distributed 5,3,2,1,1 by boundary length 0,1,2,3,4; eight edges give 30 reply shapes.

### Minimality for fixed center and named replies

For the left half, drop the boundary length on a target coordinate if d is absent from that target or is its last digit. Retain the run multiset. On all other coordinates retain both. The resulting vector gives the exact coarsest equivalence relation for *identical named R replies under every common right completion*.

Sufficiency follows from the join rule: the omitted coordinate always has b=0. For necessity, the completion 9999 has b=0 for every target and separates any different run multiset. If the multisets coincide but a retained boundary length differs, choose the successor e of d in the distinguishing target; use right completion e999. It has b=1 in that target. When a=0 a new length-1 run appears, and when a>0 one run a becomes a+1. These changes are distinct for each a, so the common completion distinguishes the two states. The mirror argument uses predecessors for right halves. The proof works for arbitrary half lengths provided the completion side has at least one edge and a common absent filler exists. This is minimal for named feedback, not necessarily for partitions or price alone.

### Representative-product upper bound

On the directed graph E of pairs occurring in at least one target, write A_j for the number of directed j-edge walks, counting all possible starting digits (A_0=10). Edges are labelled by the set of targets containing that pair. For segments of lengths 0,1,2,3, the numbers of possible label sequences are bounded respectively by B_0=1, B_1=1+A_1, B_2=1+2A_1+A_2, B_3=1+3A_1+A_1²+2A_2+A_3. These bounds split on nonempty edge positions; nonempty adjacent edges form a walk, while two nonadjacent ones are bounded by A_1². Put c=(B_3,B_2,B_1,1,1). If the central contiguous active runs have lengths k,l, their concatenation forms a directed walk of length k+l, and each side's remaining labels are bounded by c_k,c_l after a mandatory empty edge when the central run is shorter than four. Therefore the total number of pairs of half-state representatives grouped by center is at most Σ_{k,l=0}^4 c_k c_l A_{k+l}. This is an upper bound, not a representative census. Physical multiplicities must still be retained if counted: the ten centers each have 10^4 spellings per side, totaling 10^9 nine-digit queries. Shorter paid words can be padded with absent 9 to preserve reply partitions, but cost is not thereby changed; in particular do not identify cheap widths 1/2 with width nine for billing.

## Independent replay

Run `python -B root14.py` from this directory (Python standard library). The input `wide11.ask` is byte-identical to the previously public B13 input. The separate implementation exhausts 256 binary joins, checks 12-state probe separation and all 30 reply shapes, and checks 5,886 raw substring replies plus 15,260 actual per-name half-probe tests on the six inherited cells. The graph-walk bounds are printed for each cell (15,23,24,17,14,16 names); these are not exact maxima. The original author finite check and 26-parent-input verification separately passed. The tests support the general proofs; the sample of physical spellings is not a full enumeration.

**Scope:** no R cell price maximum was computed, no new physical tree or score bound. J1778/F2954 with stock 888, 86 distinct names, weighted 108: inherited no-wrong-guess average-score≥105 common interval [13/23,6/7], 4/5 open; global fixed-four [1201234,1243047] and native [15465894,21318993]/10! unchanged. The preceding price 329 is already disproved in B13; 331 remains unverified. The next task is to use exact half-state representatives to score unique reply classes in the six R cells or develop a sharper structural price bound.
