# Independent AI audit of R41

The root review used a clean copy of the frozen 52-file packet, not its generated work directory. SHA-256 matched 52/52 manifest entries; all 53 packet blobs matched both the fixed private freeze and its branch at audit time. All 17 pinned public predecessor blobs matched. This is independent AI verification, not human peer review.

## A. Clean reproduction
`JOBS=2 python3 -u reproduce.py all` exited zero (see root-all.log). It rebuilt eight programs, checked 17 predecessor pins and 35 lossless receipts, 15 exhaustive fresh-price censuses, deep and paid bounds, the exact 16-name continuation, and 891,528 literal comparisons. All expected outputs matched. The signed parent ledger gives +11 from two disjoint legal grafts, with the fixed-four-credit interval unchanged.

## B. Independent computation
Run `python3 ROOT-INDEPENDENT.py` from this directory (root-independent.log). This implementation independently routes all 986,410 distinct names with total mass 3,628,800 using literal game rules, checks the eight leaf masses, verifies disjoint grafts and unaffected branches, recalculates the nine signed replies for the specified head, and checks fixed-orbit and paired-separation counts. It also independently counts paid red cylinders using an edge-class matrix, rather than the author's last/may/must transition DP. All four widths for each of the three states match.

After that script generates root-focus.in, compile and run:
```sh
g++ -O3 -std=c++17 ROOT-TRANSDUCER.cpp -o root-transducer
./root-transducer < root-focus.in
```
The independent implementation retains entire relative observation vectors and the longest factor suffix without the author's vector interning. At width nine it finds 3,020,929 vectors, 1,857,193 partitions, covering all 1,000,000,000 physical red words; see root-transducer.log.

## Scope and literature
The new local intervals are [356,435], [305,363], [221,231]. No unrestricted local optimum is claimed. The head R8075643 has exact value 221, not necessarily the full state value. Its actual 16-name continuation has paid optimum 43 and fresh upper 41. The paid-first upper 218 for the 68-name state forces fresh first play. The strict deterministic digit-swap-equivariance gaps concern specific finite states; randomized averaging retains value and does not improve the published deterministic feasible score. Classical LCS, group averaging, factor automata and Bellman recursion are not claimed as new. The named primary sources in SOURCES.md were reviewed for that distinction, not as proofs of the new finite claims.

The global certificate is [15465704,21318993]/10!, fixed-four-credit [1200826,1260467]. The global upper is unchanged. No live game, contestant account, or user Codex was used.
