# Reproduction

From this packet root in a fresh Linux shell (C++17, Python 3 / NumPy, Node.js):

    sha256sum -c MANIFEST.sha256
    sh replay.sh
    sh replay-extra.sh

Each replay uses a fresh temporary directory, no network, no contestant code and no random seed. All cert/ files (and, separately, all extra/ files) are regenerated and compared byte-for-byte. The exact horizon step is the slowest. The two unsuccessful portfolio controls emit the same full plan as all.plan.json; the script checks byte equality without storing redundant trees. Tested: Debian g++ 14.2.0, Python 3.12.16 / NumPy 2.3.5, Node 24.24.0. A cold run takes several minutes on the designated Dot Linux computer.

* red.cpp: contraction, inversion, all 115975 long-layer orbit distributions; audit_red.cpp: constituent-substring literal counts for all 13 surviving arity checks. green.cpp and mask9.hpp: 9-slot moment keys, independent raw-position counts, cancellation/surplus, orbit enumeration. bank.py/dom.py: each subsequent-probe closure; audit.py: independent non-NumPy literal certificate checker. The earlier exhaustive *width-eight* theorem is the pinned R54 input, not silently treated as a new cold computation.
* coupon.cpp / pool.hpp: constructive optimality-gap proofs on actual cells, and supplementary A/B first-arm candidates. synth.cjs builds actual reached nodes of its physical plan directly from valid names and writes/reads text manifests; meet.cpp and guard.hpp optimize two real queries with a conditioned second choice. horizon.cpp runs the full local restricted-library signed Bellman optimization, retaining width stock. rotate.cjs/shadow.cjs are negative controls tested separately, not assumed impossibility proofs. beacon.cjs/beacon_verify.py price the additive LCS sensors and matched controls. rules.py defines the independent Python literal observations, prior, full fee/stock and signed terminal logic.
* Independent signed audit only, with the frozen certificates as input:

      D=$(mktemp -d)
      python3 src/audit.py cert/dom.json "$D/audit.txt"
      python3 src/value.py cert inputs/r54-signed.json inputs/alt-glue.plan.json "$D/value.json"
      python3 src/beacon_verify.py cert "$D/beacon-audit.txt"
      python3 src/composite.py cert/coupon.tsv extra/alt-coupon.tsv cert/horizon.plan.json "$D/composite.json"
      python3 src/deficit.py cert/horizon.plan.json "$D/deficit.json"

  Compare each output to cert/ or extra/. All positive/wrong/safe supersets, not only objective totals, are logged in value/composite. Input and output plans are [mode,word,[[representative,subtree],…]] with G=128+cut,Y=137,L=138,R=139. A representative is only used to calculate an observable label; an absent child holds/recovers. In coupon TSV, modes 0…8 represent cuts, 10=Y,11=L,12=R. A numeric two-digit reply such as 4 in the human logs means (0,4), not a one-component response. Node ID is the old tree pre-order traversal, with actual code verifying each proposed policy in its actual cell.
