# Independent AI verification of R61 (30 December 2026)

The author and independent reviewer used separate implementations and a clean copy of the exact frozen input. This is independent AI checking, not human peer review or endorsement. No competing program, external game service, or contest submission was involved.

**Disposition:** Accept the A increment of 8 once, giving **[15,465,843, 21,318,993]/10!**. The alternative B increases by 12 to 21,988 and is still 50 below A; it is not additive. Fixed-four unchanged at [1,200,826, 1,250,922]. No new global upper or overall optimum is claimed.

## Checks
- Frozen 170-file artifact checked against fixed and branch Git blob objects; independently extracted text payload and verified all 168 inner manifest entries, all nine direct upstream Git-object pins and four imported source hashes. The public version excludes private routing references and the original duplicate archive; numerical evidence and author source are unchanged. The public manifest includes the independent verification scripts and outputs.
- Clean full replay exit 0, byte-identical principal certificate, endgame and paid receipts: all 160 named last-three projections, 17 residual paid roles, three sets of 8,765,440 raw fresh firsts and B375's 765,440, all receiver atlases and conditional menus. See root-audit/cold.log.
- Independent Python reconstruction by combinations/permutations, positional matching, patience-sorting LCS and literal contiguous substrings (not the optimized search): all eight signed actual ledgers, named terminal changes and weight sums, all six alternative skeletons held fixed including early stops strictly above three. All 33 literal obstruction rows and representatives, the three exact-capacity RED substring candidate families, all positive decoder witnesses, active rows, full-row weighted menu witnesses and the two-row shared menu match. The full exhaustive menu-mask census provides the negative witnesses for minimality. Restoring the old transcript is not identifying the target or optimizing the score.
- Independent C++ width-four B375 atlas: literal LCS dynamic programming, substring counts, first-reply/donor leaf intersections, fresh width-four pricing, without the author's optimized partition cache. Every one of the 60,000 physical first questions is counted. All price histogram rows and maxima match byte for byte: 761 overall, 684 old-label mixed, 578 split-129, 210 common donor for the split-129 maximizer. Not an unrestricted native upper.
- Independent 17 named paid-role capacity checks: reconstructed actual candidate fibers and stock, membership distinct sets, LCS diameter, and arity upper. Enumerated all used widths through 4 with literal observations; independently recomputed all three newly profitable RED9 witnesses, plus independent edge-run split reconstruction over sampled words on each role. For the A4:1.1.0.1 nine-name role every used width was separately enumerated with literal edge-mask half profiles and run histograms (17,678,056 width-nine joined representatives); exact paid RED9 = 9.
- Independent exact fresh last-three cases: reconstructed all fresh named partitions and directly recomputed E2/E3 on A4:1.1.0.1 (5), B4_131_895264:1.1.0.1 (5), B375_129_48615:2.6 (16). No late optimum is extrapolated above a fixed skeleton; the three paid improvements deploy only at actual b=3 with previously consumed width-nine inventory.
- Proof checks: a cost-two first at b=2 cannot lead to positive reward; fresh leaves one coin and exact terminal sum. At b=3 a paid first leaves one; the terminal cell's gains are singleton weight or heavy/light pair gain one, giving the stated arity cap and singleton bound. Fresh first leaves two, exhaustively reduced to distinct named partitions and remaining-width stock. For RED the run histogram is determined by contiguous true-edge runs; full-width hit must occur if all signatures are needed. For GREEN, translation of all match counts and final unordered partition quotient preserve actual intersections. None of these quotient arguments conditions decisions on a hidden label. The prior art in SOURCES.md documents classical comparison, dynamic programming and decision trees, without claiming those as new.

## Independent commands

Run from the package directory (Python 3 and C++17, without network). Generated files are temporary local artifacts:
```sh
cd root-audit
python root_check.py
python root_more.py
g++ -O3 -std=c++17 root_atlas.cpp -o root_atlas
./root_atlas < root_atlas.in > atlas.check
diff -u ../cert/B375.atlas4 atlas.check
python root_end.py
g++ -O3 -std=c++17 root_paid.cpp -o root_paid
./root_paid < root_paid.in > paid.check
diff -u root_paid.out paid.check
```

Next useful falsifiable experiment: change an actual b≥4 continuation on the split-129 mixed 140-name reply or redesign an earlier B(2,1) decision. B needs ≥51 net improvement to beat A, e.g. B375 reaches ≥814 holding other branches fixed. The exact projected E2/E3 operator is useful there but not the whole-game bound.
