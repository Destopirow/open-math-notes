# Independent R71 audit

This second AI audit uses a freshly downloaded copy of the frozen archive, Git blob 8ed5b581483bcb6771ad94a197d2c6d51845ea60 (SHA-256 78ef373126b2d29fcc480493015ce4f4d69cb4e3e2089f416b43eb9a0ef2e31a); fixed and main bytes matched. All archive members were ordinary files/directories, and the original manifest matched. R70's public pinned A.new bytes exactly matched inputs/A.r70.json (SHA-256 26e0fba6bc25e011d6d7140c7df66c500e7dd300e63add27e903e79ace9d10c4).

## Separate literal replay

ROOT-LITERAL.py constructs the complete 986,410-name, mass 10! prior independently using permutations, then obtains the 7,329-name A board and all six disjoint observable histories from the old tree. It compares the generated board files byte-independent by named score and stock; no hidden-name choice of a branch is permitted. A direct string interpreter, independently written, checks every node, sample reply label, inventory use and individual payoff on all four trees. Results:

| Tree | Signed score | positive | negative | zero |
|---|---:|---:|---:|---:|
| R70 | 22060 | 7319 | 3 | 7 |
| R71 native | 22063 | 7325 | 1 | 3 |
| deterministic no-loss | 22062 | 7326 | 0 | 3 |
| second lottery ticket | 22061 | 7326 | 0 | 3 |

All 7,250 names outside the six modified candidate histories retain identical payoffs, and the 16-name native GREEN 430002408/c6 replacement changes 22 to 25 with every name positive. The 19-name late board has mass 21; the two lottery tickets differ only there; their zero sets are disjoint and each name's sum of realized payoffs is at least one. Both actual twin histories relabel exactly, including old payoffs; all eight physical frontier witnesses replay literally.

## Independent upper check and scope

ROOT-UPPER.cpp enumerates every literal decimal word at the relevant cheap widths incl. leading zero, using a direct string LCS and substring-count RED rather than the author's bit tricks. It deduplicates partitions and independently solves the no-loss and unrestricted signed cheap-first Bellman recurrences. On the late board, the complete width 1,2,3,5 banks have respectively 6,78,466,16023 distinct nontrivial partitions. Cheap-first maximum 16 positive / signed 19, signed unrestricted 19, bottleneck-positive maximum 18, bottleneck pay-two maximum 16. A paid first read leaves one coin; the complete GREEN positional masks, Y/L answer-count bound, and RED edge-run low/exception certificate in the original cold source bound its arity to at most 17. Thus at least two names are in nonsingleton cells and either the safe count is at most 16 (mass at most 18) or a guess/abstention costs at least two weighted units relative to perfect paid revelation. This proves local signed ceiling 19 and no-loss coverage ceiling 16 for the fixed history only. For the bottleneck payoff u in {0,1,2}, S+u≤19 (the charged first case has safe S≤18 and u≤1). The two physical tickets achieve the convex bound 19−p for 0≤p≤1/2 with actual no-loss outcomes, not sure positive outcomes in a single realization.

For both twins, an independently computed complete ideal-paid upper Pareto DP (which supplies perfect paid revelation for cost two) returns exactly (5,20),(4,21),(3,22),(1,23); the eight literal physical witnesses match. Widths 3 and 4 are real only in their respective stock configurations. The paid RED exceptional-word proof counts runs because distinct digits ensure adjacent matches compose uniquely; choosing K matched edges and filling all unconstrained digits exhausts the high case; the low case counts run multisets, and all within-width GREEN patterns are represented by the observed positions plus one all-miss symbol. The RED twin prefix-state recurrence retains only edge mask vectors and last digit, which suffices for appending a symbol. These are finite-board conclusions, not general impossibility for an earlier opener.

Reproduction: run the author cold.sh; separately run python src/prep.py from the packet root after creating work/, then python ROOT-LITERAL.py, and compile ROOT-UPPER.cpp with g++ -std=c++20 -O3 and run it from the same root. Both root scripts' logs are included. Native ledger 15,465,865+3=15,465,868, upper unchanged 21,318,993; B6 fixed-four [1,201,104,1,244,489] is separate and unchanged. Do not add the rescue or randomized alternatives. AI research and AI independent verification, not human peer review.

Independent cold run: exit 0; all 18 generated certificate files compared byte for byte (see ROOT-COLD.log).
