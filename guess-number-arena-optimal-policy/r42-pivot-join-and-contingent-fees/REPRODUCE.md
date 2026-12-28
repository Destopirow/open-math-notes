# Reproduce without external services

Python 3.9+, Node 18+, GNU C++17. No package installation. Start in a clean copy of this folder:

    python3 -u reproduce.py verify
    JOBS=2 python3 -u reproduce.py all

The quick mode checks the SHA-256 file manifest, the twelve predecessor git and byte pins, decompresses 46 byte-hashed raw receipts, reconstructs the actual 1507-name route and its 68-name descendant and signs all branch policies with two separate feedback evaluators. It checks the full gate counts, price sums, individual physical winners, 21,600 literal split-position tests and the unchanged global ledger. It does not itself perform all width enumerations.

The full mode compiles nine executables in work/, rebuilds the entire fresh gate (T=220 also contains T=221/222), generates red and green high-rank banks on all 68 names, projects and prices all gate representatives, reprices the five survivors, re-enumerates every spelling of the leading class and runner-up classes, and searches/signs the actual next-fee branch witnesses. A separate literal C++ program checks every saved high-rank representative on all 68 targets and checks red high multiplicities against raw rank counts (4,676,088 target-action checks). A separate Python literal check tests the delayed symmetry criterion on all 12 names. Every printed evidence file is compared with the frozen receipt. Set JOBS=1 for a serial build or PORTABLE=1 to omit host-specific optimization. Allow several minutes or more on other systems. Generated binary bank format assumes four-byte native int. Default build uses no network or browser.

Raw receipts: decode each records/evidence-*.b64 in evidence.json order, concatenate the compressed fragments, gunzip the resulting stream and parse a JSON map. g21-W.out contains rank/price histograms and each threshold-matching named representative; ref220.out checks them all against physical high-rank banks. halfW.out and greenW.out give full physical rank multiplicities. detail.out and sched.out separately restrict next queries. spell-Q.out is the actual physical spelling census; per-head .row entries give explicit observable policies. Native labels and words include leading zeros. records/price-ledger.json is the short signed summary. Do not redistribute work/ caches, compiler binaries or expect a result to depend on those caches.
