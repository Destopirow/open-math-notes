# Independent root audit · R75

Full cold run completed, exit 0, after verifying exact original archive SHA256 `cc4c8593e331e1dd0cf3f91528e23bade59627cff4736084268c8c5d60f8f120` and 71-file manifest. All four R74 input Git blobs were checked against fixed public predecessor caa7d15550f9eca2faa63a05b657b60f6f69fa34. Independent root literal replay enumerated actual targets and histories, scored GREEN by position, YELLOW by membership counts, LCS via increasing subsequence of target positions (distinct-letter targets), RED by literal substring incidence; independently checked all 23 aliases and full A signed/no-loss/positive trees. The R74 paid-first obstruction applies to the same exact 129-name board; cheap-first enumeration uses FOUR, not three, remaining coins. Paid middle followed by one cheap last read is bounded by quota of reply cells; cheap middle with two remaining widths uses the R74 three-coin limit, with optimistic treatment of unresolved small groups only for upper bounding. Exact pair separation and physical maximizing witness close all survivors. No inference about globally optimal all-A positive score or a global upper bound is made. The local both-width differences preserve coupon inventory. The positive and native increments must not be added.

Full cold output (SHA256 f832213edd0acd679aab9ca1e57b1cf5a45a5cd4bf2135e730f9ed8c4d37ffc8):
```
work/parent4: OK
work/high.tsv: OK
work/roots.tsv: OK
work/paid-cells.tsv: OK
work/tight.tsv: OK
work/need.tsv: OK
work/cheap-best.jsonl: OK
work/row-policy.jsonl: OK
work/final.tsv: OK
work/aliases.tsv: OK
work/A.native.new.json: OK
work/A.rescue.new.json: OK
work/A.positive.new.json: OK
work/A.guaranteed.new.json: OK
work/opt129-129-04.json: OK
work/opt129-129-040.json: OK
work/opt129-129-14.json: OK
work/opt129-129-140.json: OK
work/opt129-138-261.json: OK
independent scalar response masks: 70888 early + 18 late; 70909 nonconstant opener partitions; 5 viable classes
all 23 literal viable roots, width/weighted-optimum/multiplicity [((2, 165), 1), ((2, 174), 1), ((3, 159), 10), ((3, 160), 1), ((3, 170), 10)]
native [22070, 7325, 1, 3] 7bb2cecd107cab22c414e029277865dd0d7870682c49fddfd0ae1e26f6621e21
rescue [22069, 7326, 0, 3] f245e799f469a2e378687547198f2871948f09c14674b656b2223999406b3de2
guaranteed [22003, 7329, 0, 0] 7520ab3f162a80d9f77a33ba061ad94e90efaec48c5e118c592a37f45a81362b
positive [22057, 7329, 0, 0] 96160ccfef9d7dbf416f04236c549a90e9b373e17ac31c9cbd79cf26b0f11dc2
7200 results exterior to the installed 129 equal the no-loss base individually
```

Separate root literal results:
```
alias independent literal Counter({(3, 170): 10, (3, 159): 10, (2, 174): 1, (2, 165): 1, (3, 160): 1})
native [22070, 7325, 1, 3]
rescue [22069, 7326, 0, 3]
guaranteed [22003, 7329, 0, 0]
positive [22057, 7329, 0, 0]
independent literal A exterior 7200 equal; old native+7
```

Independent AI audit, not human peer review.