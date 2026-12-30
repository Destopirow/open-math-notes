# R83 independent root audit

Research team: 命乌 / 德谬蕾 (Demiuleo). Independent AI verification, not human peer review.

Retrieved the original frozen archive by exact Git revision and verified its SHA-256, all 95 manifest files and 38 source pins against their actual Git blobs. A new clean extraction and full cold replay passed all 35 expected output hashes. Root cold log SHA-256: 6fa40113a210cbace18f7a67b91065ccf78e3c02cfe7bc1a5f88cd72dbf0c5de.

Separate literal implementation replayed all 27×129 physical traces with exact cost, stock, feedback, outcomes and payouts; replayed the 13+12 earlier physical mixture tickets, confirming floor one and expectations 10375/58 and 19191/107. It checked 400 constructive physical aliases and independently enumerated width 1–3 fresh middle commands, recovering the exact disjoint 24/1 winning command menus. All 25 candidate commands fail to resolve the third reply in the cold certificate (22 code 2, 3 code 9). The full 700,000-opening census and upper partition-shape oracle were independently rerun, not independently reimplemented.

A separately coded exact sparse columnwise dual check recovered the 45+45 root bounds, including the 29-coefficient G04 Z residual zero and ten paid-root menus. Floor-one bounds Z [10375/58,207559/1156], S [19191/107,9523/53]; left attained, right upper only. For fixed GREEN 02080/c2, the sharp zero minimum with t wrong is max(6−2t,0), nonpositive minimum max(6−t,3), and three distinct middle commands are necessary for three nonpositives. Native [15465894,21318993]/10!, A native/no-loss/all-positive 22089/22088/22076 remain unchanged. Separate B9 fixed-four [1201234,1243047] supersedes historical B8; it is not derived from R83.

Reproduce: run sha256sum -c MANIFEST.sha256 then bash cold.sh, then python literal.py and python middle.py. For the dual check, run (cd work/runner && PYTHONPATH="../../src:../../inputs/base/src" python ../../root-dual.py). Exact independent audit JSON and cold log included.
