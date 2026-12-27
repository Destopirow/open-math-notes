# Independent AI audit of R20

This is a subsequent independent AI check, not human peer review. The audited input is the signed static official game data and the pinned public R19 corpus. No contestant software was executed or imported. The unrestricted whole-game upper is unchanged.

## A. Native accounting and executable scores

A separately written literal evaluator reconstructed 35,443 parent entries, 20,464 role representatives and 120,957 original native histories from the previously authenticated tree and prior records. It identified 1,789 old unresolved native histories and the 387 small registered histories (271 canonical parents, 281 roles), checking the actual used-width mask and native spelling/role before replay. Across all 153 strict new policies it computed signed weighted score 6,905 with 3,480 correct, 11 wrong and 502 zero outcomes; only the improvement over R19 contributes +330. The zero-score recovery was independently validated on 19,164 queries. The native sums independently give 217 newly closed histories, +330 lower and −6,684 fixed upper; unrestricted [15,464,215, 21,318,993]/10!, fixed four-coin [1,200,685, 1,265,318]. Remaining gap 64,633 = 869 over 170 small fresh-only histories + 63,764 over 1,402 larger both-sided histories; no small paid-only or both-side obstacle.

## B. Signed reverse fees and physical checks

The positive-head inequality follows by replaying a legal reverse strategy on the enlarged bin, with worst-case signed additional loss no more than the removed inside ballast; therefore the coefficient of that ballast is negative. In the equal-weight case e distinguishes the head from any singleton outside sibling; every positive defect must consume a disjoint same-sibling pair. Replacing attainable rescue scores by lower bounds and relaxing the disjoint allocation increases, never decreases, a valid defect upper. This is not permission to use the allocation as a game strategy.

A separate C++ physical-feedback evaluator independently recomputed named rescue prices and all cardinal/disjoint-mask cuts: 271 parents, 23,739 slots, 23,011 physical short words, 6,233,009 named carrier queries. Its check counts [23739,19883,9965,8981,697,632,7980] match the certificate. Native matched fixed-roof drop 6,460 → 6,566 → 6,664 → 6,684 (224 additional units), with 16,19,12 additional closures respectively (47 total); the entire gain cannot be attributed to the new reserve.

The distinct author-side raw checks were separately executed over the full declared domains: 961 physical cheap partitions at the three exceptional parents, 71,643,697 different physical R half-vector pairs and all 30,040 G raw side pairs. They recover the high R sets (9,414,549 for J4347,J4451,J4455), no high G, and the exact within-high-band Pareto claims with actual witnesses. Earlier audited Y/L upper bounds exclude their high bands. This is a complete high-band result on these parents, not the unrestricted below-cutoff Pareto curve. Full conditional values use the guarded low complement and terminal tariffs. Exact paid/fresh root scores 52/44, 52/48, 50/44 respectively.

All 3 original full face lanes (one elite, initial and final per lane), 3 full pocket lanes (91+90+90), and all 3 full joint lanes (91+90+90) regenerated completely with exit zero, empty stderr and PASS. All six full fees lanes (151+151+148+146+146+146 = 888) also passed. All six paid residues (45+45+45+45+45+44 = 269) passed. Each of the 21 original full-stage receipts has exit zero, empty stderr, the exact prescribed residue and PASS; each separately regenerated the default combined checks.



The independent terminal upper audit covers all 888 registered tariff slots (39 + 501 + 320 + 28); complete R9 edge-state joins on every shared-center digit for 775 nontrivial slots (13,159,511,057 representative pairs); L9 directed-span / forced-loser relaxation for all 886 nontrivial slots (47,868,905 search nodes); full Y multiset and G positional feedback-state DP on all 888 slots (trivial mass ceiling when applicable, 41,618,720 Y words and 63,516,091 G representatives). All expected IDs were unique and matched the generated inputs exactly. All three programs exited zero, no stderr, no ceiling violation. L is an independent upper relaxation, not a claim of raw exact L optimum; constructive lower prices and full author regeneration supply the separate lower/exact checks. The R/Y/G enumeration may terminate only at the trivial total-mass ceiling where applicable.

## Independent replay

Use the prior development layout described in REPRODUCE.md with sibling directories r10, r17, r18 and r19 (each the exact public predecessor contents) and R20 at r20. From the R20 directory:

```sh
node root-native.cjs
python3 root-reserve-input.py
g++ -O3 -std=c++17 -o /tmp/r20-reserve root-reserve.cpp
/tmp/r20-reserve <root-reserve.in
python3 root-term-input.py
for mode in r l yg; do
  g++ -O3 -std=c++17 -fopenmp -o /tmp/r20-term-$mode root-term-$mode.cpp
  OMP_NUM_THREADS=2 /tmp/r20-term-$mode <root-term-$mode.in
done
```

Input converters decode the frozen records; validators play literal physical patterns or prove independent upper relaxations. The raw terminal logs need sorting by first-column ID before comparison because of parallel output.

The exact full-stage log SHA256 ledger is in ROOT-FULL-RECEIPTS.json.
