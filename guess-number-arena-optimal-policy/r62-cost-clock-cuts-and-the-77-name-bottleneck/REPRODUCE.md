# Offline reproduction

On an x86-64 Linux machine with BMI2/POPCNT, GCC supporting C++20 and Python 3 stdlib (no downloads):

    sha256sum -c MANIFEST.sha256
    bash cold.sh signatures
    bash cold.sh full
    bash row0/cold.sh

The full pass constructs fresh temporary directories, compiles native calculators there, enumerates and trains, checks all primary cert/* files byte for byte and cleans up its own temp data. The separate row0 cold pass checks three additional receipts under row0/. Raw six/million-word lists and intermediate masks are deterministically regenerated, not stored. No local path beyond the bundle or remote source is required. Using the same libstdc++ yields identical heuristic tie witnesses; if another library chooses different ties, the frozen JSON strategy verification remains applicable.

Files: inputs/{A,B}.deploy.json are original certified trees. inputs/split.json is the R61 alternate 375-name closed tree. prep.py/jobs.py/trainprep.py enumerate the actual target universe and navigate actual observations. cert/*.fit lists feasible root candidates; tails.cpp independently evaluates all fresh E3 conditional policies for shortlisted paid roots at b=5 and gives inside bounds. closejobs.py/paid.cpp/deploy.py price five remaining paid cases and replay literal strategies. cert/native.json contains all signed changes and name-ledger digests. cert/*.closed.json denotes optimum after the chosen changed paid root, not unrestricted V5. cert/{A,B,split}.deploy.json are the complete proposed strategies for their respective real roots.

genval/flow/weighted give optimistic subgame tables, wgreen/wred literal wide paid-root summaries and anonymous-arity table, wlook full fresh histograms. cert/split1.project columns are mode, word, previous upper, then U4 bounds assuming paid second alphabet ≤8,≤12,≤20 respectively. Only ≤20 applies without the high catalog; the smaller numbers alone are **not** native upper bounds. cert/split1.high joins ≤12 to *all* higher-color exceptions. For a C line in wlook count the already accounted corresponding D bin once (replace it, never add); summary.py carries out exact rebinning. compact.cpp closes four small V5s by real versus optimistic Bellman. An optional full-bitset search on 21/24 was not used or claimed; those two rows have intervals. row0 three receipts are analogous bounds for the remaining 77 names. Projection objects are local, never whole-parent bounds without complete certified aggregation.

Suggested independent attacks: literal replay signed changes at both roots and the 735 alternate; brute-force all widths ≤4 against the half grammar and run-mask filter; recompute a width-9 stringent exception by direct substring histograms; re-evaluate sampled full paid partitions and the six fixed-cost E3 claims; test bounded-rank and double-weight box bounds on tiny exhaustively solvable games, including the heavy+light H1 case; verify 149+663=812 vs thresholds from the compatible sibling totals. No private routing or live session is part of the mathematical proof.
