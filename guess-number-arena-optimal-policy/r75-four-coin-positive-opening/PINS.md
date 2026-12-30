# Fixed predecessor and inputs

[Public R74, fixed commit caa7d15550f9eca2faa63a05b657b60f6f69fa34](https://github.com/Destopirow/open-math-notes/tree/caa7d15550f9eca2faa63a05b657b60f6f69fa34/guess-number-arena-optimal-policy/r74-paid-opening-obstruction) is the paid-opening impossibility theorem and baseline. Its public MANIFEST.sha256 has SHA-256 2a933de01cf5a6e85ed1ae18ed632b037c017c1d36bf58d2f845aaacc247dacb. The local name enumeration, literal replay, and some response/width-quotient primitives are based on that audited public source. Do not use an unpinned latest policy.

| Local input | R74 source | SHA-256 |
|---|---|---|
| inputs/A.native.json | inputs/A.native.json | 4a8af1fd19e1dfc333ef08c5ad196e301a227cf9d4fe5cf4634507d6f09166bf |
| inputs/A.rescue.json | inputs/A.rescue.json | 8501415a6e1542fb57ef9eaa7210f89b45654ff29587275c7162082e05b9cad7 |
| inputs/A.guaranteed.json | cert/A.guaranteed.json | 732e018e8bb28238aa57127d3656fd874806a2b68be4bd6fe6aaa13b613dc631 |
| inputs/names.txt | inputs/names.txt | 7b79ead3e2a07df7b9d24e402cd1dcd3f6bc6e8ca596ff5e3f021229ba5fe27a |

The genuine 129/signed-score file is rebuilt from all names and the true policy: SHA-256 6ec80f5c848d9a7956a2416e96224936ceed15dd7c2ab658e8491a24467250ff. The R74 paid theorem is cited, not rerun or counted as new here. R71 public e130d6bdf191aa960e2440eca280dc24f921201e supplied the previous signed ledger. B6 fixed-four b09bde1529ddd89d4ff32daaada56f0ad7e2443c is independent.

Cold replay regenerates the high-action catalog and mask tables; cert/GENERATED.sha256 pins their **uncompressed raw bytes**. In work/roots.tsv the columns are first width, opcode, word, screen status (0=optimistically viable, 1=conditional paid test, 2=excluded by quota), cell index, size, three hex limbs. Digest-backed regenerated ledgers need not be stored twice. cert/final.tsv lists the 23 canonical decisions that needed the last stage; do not confuse those with the final 23 literal viable questions. cert/aliases.tsv gives the latter, one literal word per row.

Discovery-only finite-menu searches are included for reproducibility of the four native grafts and the separate 22,003 alternative. They make no upper-bound claim. cold.sh replays all selected discovery witnesses directly, not the exploratory search. The upper-bound program itself is regenerated and executed without relying on mutable external data.
