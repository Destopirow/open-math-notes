# Offline reproduction on original names

Use Node v24.24.0, stock library, default en-US collation under LANG=C.UTF-8. No packages, Internet, contestant entry point or time-limited contest machinery are required at runtime. Preserve leading zeros; physical cut indices are data. The official [rule text at c017a0d](https://github.com/Yuritnos/guess-number-arena/blob/c017a0d7f6a4fbc340f41c781b0493842b762b58/contest/guess-player/SUBMIT.md), blob 84ffbee61bad0d8c9970220b3186cbc3a9366dae, is documentation only. No competitor program or replayed competitor advisory is an input.

Set R22 to the directory `guess-number-arena-optimal-policy/r22-signed-erasure-decks-first-wide-shell` at public `1b4f94fd579f31447761626273ee1347a130c3e0` in Destopirow/open-math-notes; its MANIFEST Git blob must be a21922a1a5a7e4ec15f9eb2b654759170ed44e01. See that checked predecessor's REPRODUCE.md for ROOT, TREE, R17, R18, R19, R20. For entrance and NEXT reconstruction use the authentic inert 7,221,932-byte tree.bin, SHA-256 5850f2e8b8ea7a1de35059b0c21470766b6529629e475a880d580487347fdec4, not any executable from the game. Public R19 68088293b5eb25a17337aef5a8b57fc4a75dd9a0 authenticates the old F/J extraction; public R20 fb45037b813600383a88b7a4478f52f857f5eb6d authenticates an older array-of-original-strings legal replay. The registry/legacy tests need the indicated older paths. With a verified hosts.json, the full finite physical optimization otherwise only needs the pinned R22 research source.

~~~sh
node review.cjs --stage=manifest
node review.cjs --stage=origin
node review.cjs --stage=summary
node review.cjs --stage=restricted-native
node review.cjs --stage=zero-control             # deliberately invoke genuine exhausted recovery under both fee bookings
node legacy-native.cjs
node review.cjs --stage=grammar                  # direct raw fresh words vs compressed inventories
node review.cjs --stage=raw                      # ten designated unclipped directional controls
node review.cjs --stage=paid-six                 # standalone width-six paid first direction
node review.cjs --stage=agenda                   # original production, all 28 cases, all real purchased gates; add --output-receipt for raw hash
node review.cjs --stage=front                    # unpruned literal original first bank
node review.cjs --stage=bills                    # opposite seams; withdraw all external donor caps
node review.cjs --stage=bill-shards              # reconstruct the complete J561 uncapped tariff audit using all three lanes
node review.cjs --stage=paid-alternate           # four priority controls; 11 billion raw paid nines each
node review.cjs --stage=strip
node review.cjs --stage=strip --alternate
node review.cjs --stage=hereditary
node review.cjs --stage=market
node review.cjs --stage=history
node review.cjs --stage=history-control          # includes 109 uncapped alternate posteriors
node review.cjs --stage=cross
node review.cjs --stage=census                   # row-level histogram intervals, signed tariff transport
node review.cjs --stage=literal-signs            # unpruned literal bank, native witnesses, all exact sign classes
node review.cjs --stage=probes                   # includes the documented unsuccessful one-merge tests
node review.cjs --stage=resolve-census
node review.cjs --stage=census-extra-bills
node review.cjs --stage=shared
node review.cjs --stage=shared --alternate
node review.cjs --stage=shared-control
node review.cjs --stage=controller
node next-35.cjs                                 # independent extraction, exact NEXT-35.json comparison; optional --emit
~~~

For case-aware stages use e.g. `--case=9480`, or `--lane=0/4` through `--lane=3/4` **all four** (residues of the index in ascending J order). Never use a smoke case or single lane as the full receipt. Source choices in recipes.json specify the actual raw directional seed or paid hint used in a particular original run. Arena-wide accounting, manifest and entrance checks operate on the whole register. All checked records, including original full agenda and reassembled raw records, are exact deterministic UTF-8: a value comparison alone is not an identical full receipt. Some alternate half routines compare complete physical signatures rather than witness-spelling equality. The source of each check and its coverage appear in AUTHOR-RECEIPTS.json and SCHEMA.md. The optional integrated `--stage=all --alternate` is expensive; run the two strip orientations individually if auditing both. Some runs can take several minutes per class; leave memory/cores for the host's other work. The data are reproducible offline mathematical certificates, not live tournament software.

## Separate root literal checks

Place the immutable public predecessors R10, R17–R22 in corresponding sibling folders r10, r17, r18, r19, r20, r21, r22, using the pinned chain in R22. Run the following in this directory:

~~~sh
node root-native23.cjs
python3 root-front23-input.py > root-front23.in
g++ -O3 -std=c++20 root-front23.cpp -o root-front23
for i in 0 1 2 3; do ./root-front23 "$i" 4 < root-front23.in; done
python3 root-structure23.py
~~~

The C++ upper uses literal named first partitions and exact cheap recurrence, with proven paid donor bounds as input. The separate alternate raw tariff controls certify those bounds; they are not inferred from the existence of a witness. The Python structural check validates both seams' labelled representative and counts, the short padding, the ambient cover and each high-strip representative. Completeness of the raw nine catalogue comes from the separately repeated exhaustive joins, not the representative check alone.

For the exact independent bill-slice receipts, invoke `node root-bills23.cjs --case=J --start=A --end=B` for each triple in ROOT-RECEIPTS.json; all slices are half-open and cover each original host inventory after its already complete whole-host cases. Each completed slice compares the full output against the pinned source, not just its maximum. The three earlier interrupted transports show only explicitly completed cases and are labeled separately; their unfinished cases were repeated to completion.
