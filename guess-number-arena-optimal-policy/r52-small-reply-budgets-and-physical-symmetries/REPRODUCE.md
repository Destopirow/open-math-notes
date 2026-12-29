# Cold replay

Linux x86-64, Python 3, NumPy, Node.js and g++ with C++17/SSE2. The verifier is offline. Source and frozen input are read-only; a new temporary directory is made under work/. No private paths, contestant programs, external solvers or API keys are needed.

* `python reproduce.py all --jobs 4` verifies the manifest and Git blob pins; regenerates the game world, typed partitions, exact global green profiles, local bounds and sorted-price DP; and re-enumerates every one of the 2,195 cut cases in cert/green-cases.txt (1,195 width five, 820 width six, 180 width seven). It checks both the bound and lexicographically first maximizing word. Regenerates the final ledger and byte-compares it. It also checks the native tree, physical symmetries, classifiers, Pareto policies, and the alternative C++ scalar small-width audit.
* `python reproduce.py quick --jobs 4` does the same except that only three of the 2,195 recorded case maxima are re-enumerated. The ledger then trusts the other stored values; it is not a full physical scan.

The initial R51 classification is a stated dependency at its public fixed SHA, not retrospectively claimed as new. In this packet the independent starting list consists of the 2,073 remaining rows; no per-cell R51 upper estimates are assumed for those rows.

All 2,195 listed maximizing words also pass a separate per-target literal green tally and a separate NumPy evaluation of the local integer-price envelopes. Their attained surrogate ceilings sum to 19,643,482; this checksum is not a game score.
