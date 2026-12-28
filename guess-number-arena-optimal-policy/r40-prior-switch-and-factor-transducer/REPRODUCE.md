# Offline checks

Use a clean extracted copy of this directory, Python 3.9+ (tested 3.12.16), Node 18+ (needs Array.at), and GNU C++17 (tested GCC 14.2, Node 24.24). No package install, game client, network, API key, or third-party contestant program is required.

    python3 reproduce.py verify
    JOBS=3 python3 -u reproduce.py all

The quick command verifies the SHA-256 file manifest, all 15 predecessor byte pins, compressed and raw evidence digests, then the actual native root routing, signed trees, candidate certificates and exact rational envelope. It does not recompute the exhaustive banks. The second command compiles *and regenerates* all five numerical lanes, checks their raw output and diagnostics byte-for-byte, and repeats the quick arithmetic/policy checks. Optional single lanes: seven, mixed, paid, tight, drift. A single lane replays its companions from saved evidence so that the combined verifier always runs. Set JOBS=1 for less concurrency; width-nine paid posteriors are always processed one at a time. Use PORTABLE=1 to omit -march=native. Allow several GiB RAM and minutes to tens of minutes depending on hardware. The driver removes R39_CUTS; no external cut file participates.

Evidence is losslessly split: each records/evidence-*.b64 decodes independently; concatenate in records/evidence.json order, gunzip, and read the JSON mapping scratch basenames to original UTF-8 stdout/stderr. Numeric bank keys store 10×integer_word + mode: 0=yellow, 1=LCS, 2=red, 2+cut=green (width one uses 3). Left pad the word to its reported width. Installed public-format plans use [native_mode, decimal_string, [[representative_target, continuation],…]]; edges are keyed by the *observable* response to the actual query, not by secret labels. Default edge is hold. src/states.cjs regenerates the posterior tables from the literal original policies.

- s3, s21, a10: exhaustive seven-credit other-fresh family; full-width-seven child banks.
- m1507-*, m817-*: 22 M864 full fresh/allocation cap tests (remaining 29 closed from absolute range; three outside mask capacity).
- p11_*: exact fee-family bounds/attainers over supplied true subsets/stock. test11_*: independent direct red-vector and partition checks. z11_*: rerun fresh tree pricing using the independent paid bounds.
- d11, d21: full physical candidate/threshold upper certificates and literal lower witnesses. src/envelope.py yields rational interval support and all possible singleton extensions. src/literal.cjs signs the two complete new parent policies; it separately checks the actual nested construction at endpoints and critical prior. src/assignment.py independently enumerates all labelled branch-to-slot allocations for k=1,2,3 and five rational priors (including both closed endpoints and the critical tie), checking forced and unrestricted hull values.
- records/ledger.json, records/tilt.json and plans/installed-*.json are regenerated and compared, not used as substitutes for rerunning the searches. UPSTREAM.json documents the exact predecessor Git blobs; these inputs are shipped in up/ so the whole replay runs offline.
