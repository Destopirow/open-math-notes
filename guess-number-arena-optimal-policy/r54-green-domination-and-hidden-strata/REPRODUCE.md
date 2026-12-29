# Reproduction

From this directory on Linux with C++17, Node.js, Python 3 and NumPy:

    sha256sum -c MANIFEST.sha256
    sh replay.sh

The script uses a fresh temporary directory, local inputs only, and compares every file in cert/ byte for byte. No network, GPU, concurrent seat, external optimizer, random seed or contestant program is needed. Test environment: g++ 14.2, Python 3.12.16, NumPy 2.3.5, Node 24.24. Temporary work includes C++ binaries, ancillary intermediate plans and logs; none is a frozen input.

* Enumeration/arithmetical cross-check: compile src/census.cpp (includes independent 8-position inversion in mobius.hpp). Outputs are census.txt and candidates.tsv. The three constructed cuts account for 300 million literal spellings; the other 400 million are disposed of analytically.
* src/bank.py + dom.py perform width-specific partition counts after arbitrary reply merges; src/piece.py checks the two physical strata on all target names. Standalone non-NumPy src/audit.py reinterprets each obstruction directly and verifies the possible reply matchings. Short audit: python3 src/audit.py cert/dom.json cert/piece.json /tmp/r54-audit.txt ; cmp /tmp/r54-audit.txt cert/audit.txt
* src/last.cpp enumerates all 378,000 true targets, all 24 equal-receipt orbit representatives, and all feasible last width-one/two questions (raw duplicate/constant width-one readings are redundant). cert/last.tsv has 576 individual receipt policies, not just totals.
* palette → refine → splice generate the native plan. compile is an exact-partition-only control on the palette plan and is not used as input to refine. glue tests a real paid length read/restart vs a free label. The only saved full output plans are the two final native ones. Inputs and transient partial plans use [mode,word,[[representativeName,subtree],…]]; representatives are **reply keys**, not hidden-state tests. Gmode=128+cut, Y=137,L=138,R=139. Missing edges hold.
* Fast independent end-to-end numerical audit: python3 src/signed.py cert/last.tsv cert/base-glue.plan.json cert/alt-glue.plan.json /tmp/r54-signed.json ; cmp /tmp/r54-signed.json cert/signed.json . It derives root counts, all Y9 names, actual observable bins, full costs, disjoint child routes and signed terminals without importing the author's numeric action-label kernels. The Node native checker additionally enacts zero-cost-recovery scoring target by target on each hard receipt; safe drain still makes actual queries after reaching zero balance.
