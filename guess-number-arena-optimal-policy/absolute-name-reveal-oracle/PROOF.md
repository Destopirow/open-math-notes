# Root-independent adaptive absolute-name revelation oracle: global named-coverage bound with conditional first batch (independently AI checked)

This is a new global restriction on the entire native game's positive histories, valid for **all four physical query modes simultaneously** and any first root. It is not an unrestricted upper improvement, because real high-scoring strategies may mention more than seven distinct digit names. We distinguish this from previous exchangeability/name-count observations by an exact adaptive position-reveal relaxation and an explicit first-batch commitment with true fee cut.

## 1. Oracle dominates every physical query under a name-union budget

For any real positive-balance policy path, let Q be union of distinct literal digit names in all actual observation words so far (exclude terminal S; include repetitions only once). If an oracle reveals, for each newly mentioned name x, its exact absolute target position 0..8 or absence, then every physical response using only already revealed names is determined:
- Y occurrence membership,
- G literal exact-position lane counts,
- R directed adjacency (positions consecutive and ordered), all physical repeated arc slots and sorted run list,
- L relative order of present queried names, ordinary LCS including repeats.
So an oracle that grants absolute name-position revelations is strictly more informative than any same-name physical queries, and can emulate all real decisions including actual S. Allow additional adaptivity and zero charge per revealed name (save first actual fee), but enforce at most M distinct revealed names. Then its exact signed optimum is an upper bound for every policy whose positive-score paths mention at most M literal distinct names. If real policy ever asks a question crossing M, all positive descendants of that query are disallowed by this restricted architecture; abort there with legal zero recovery, which cannot lower those restricted positive paths' score and removes any downstream negatives. Thus bound covers unrestricted depth and arbitrary negative/zero paths, not a fixed-depth template. Names in true known-constant padding can sometimes be omitted by a separate proof, but here definition counts all literal queried names, so no hidden free exceptions.

Because native prior is uniform within each length and own digit k excluded, oracle sufficient state is (Q,P,J): names revealed Q, present among them P⊆Q, occupied positions J⊆{0,...,8} with |P|=|J|. The revealed bijection P→J is known but irrelevant to continuation counts: for each possible k, require k∉P and J⊆{0,...,k−1}; with u=10−|Q|, p=|P|, a_k=u−1_{k∉Q}, count of compatible targets per specified bijection is
  C_k = falling factorial (a_k)_{k−p}
with 0 if invalid or remaining count out of range. Choose and order remaining allowed names into free positions of length k. Each weight (9−k)!. Total raw mass M(Q,P,J)=∑ C_k(9−k)!, top W=max over feasible k of (9−k)!; count ∑ C_k. In particular initial N986410, mass3628800, top362880. Every different bijection gives same count and continuation value; no abstract symmetry changing true position labels needed.

Revealing a new name x∉Q: absent updates Q alone, present at any unoccupied absolute slot j updates Q,P,J. These outcomes partition actual posterior (empty outcomes count0). Oracle Bellman max of signed stop max(0,(b+1)W−M) and, for any x, sum of child values. Uniform raw mass naturally summed, not normalized. b=9 at all nonempty revealed sets (grant every subsequent revelation and ignore all further fees); Qempty b10. If actual policy has any observation, at least first coin spent. After M names no more reveal. This is exactly computable DP for the relaxed oracle; keys integer (Q*1024+P)*512+J, no approximation. M=7 alone loose but useful first step.

Exact global raw caps:
| maximum distinct names on positive path M | adaptive free reveal with first fee charged |
|1|1854720|
|2|2887920|
|3|3779280|
|4|4762800|
|5|6235920|
|6|9200016|
|7|16934400|
|8|29030400|
|9|32659200|
M6 already far below incumbent15442046. M7 relaxation alone does not exclude, and M8/9 grossly loose. M9 is essentially full position recovery for free, expected failure boundary of this relaxation.

## 2. Stronger **first actual batch committed** and continuation fee

A physical first query's entire literal alphabet A is chosen **before any replies**, not adaptively name-by-name. Oracle reveal all absolute positions/absences of A simultaneously after first coin. At each resulting exact oracle projection, allow:
(a) immediate S at b9 (or zero);
(b) if actual policy asks another question, it must pay at least one more coin, so give free fully adaptive additional-name revelations to total at most M, but at balance b8 forever.
An actual strategy is emulatable by choosing branch (a) or (b) according to its actual first reply; oracle may choose more favorably using extra information. This avoids the unreal assumption that one can adaptively choose all first-query names within the same physical word. Root direct S without any query has value max(0,11·362880−3628800)=362880, smaller than computed cap. No additional fee/entropy debit stacked onto prior signed hats.

Let V8 be same free adaptive name DP at constant balance8. For each committed alphabet Q=A, |Q|≤M, exact relaxed branch bound is
  sum_{P⊆Q} sum_{J⊆[0,8],|J|=|P|} |P|! * max(0,10W−M_raw,V8(Q,P,J)).
The factorial counts every actual named position bijection, disjoint and each same conditional optimum by §1. Max over actual A. Empty posterior contributes0. This is an exact finite integer calculation, not sampled. For M=7 every one of the 967 nonempty alphabet masks of size≤7 (10+45+120+210+252+210+120=967) is covered by code. Result maximum **14,878,080** (first alphabet {0}) < known actual lower **15,442,046**, gap **563,966**. All first observation modes and widths covered by same oracle. Table of maxima grouped by actual distinct-name count in first word:
n1 14878080 (mask1);
n2 14560560 (mask3);
n3 14055120 (mask7);
n4 13465440 (mask263);
n5 12832560 (mask271);
n6 12205908 (mask335);
n7 13124400 (mask351).
Thus **no policy with ≤7 literal distinct queried names on every positive history can reach the public lower**, regardless of depth, physical mode, actual fresh/repeat use, conditional branching, true wrong penalties. This is a root-independent global architecture exclusion, not an unrestricted new upper. Queries mentioning ≥8 names at once bypass it; must not overstate difficulty of that escape. This first-batch cap is independent of existing higher whole-game signed hats.

## 3. Quantitative global required positive-path mass (no double-count)

For an arbitrary real policy of score V≥15442046, truncate immediately before first query that would raise distinct-name union above M. Truncated policy scores at most the corresponding oracle cap U_M, with all earlier targets' signed scores unchanged; downstream removed scores can be positive or negative. Original minus truncated ≤9 times raw prior mass of original **positive** targets whose history used >M names (at least one query paid). Therefore that positive mass must be ≥ceil((15442046−U_M)/9) if positive. For M6 U=9200016 gives **693559 raw** necessarily using ≥7 distinct names. M7 first-batch U=14878080 gives **62663 raw** necessarily using ≥8. More strongly conditional on first actual query distinct count n≤7, substitute table above, raw minimum respectively62663,97943,154103,219623,289943,359571,257517. These are nested required masses, not additive deductions. If n≥8 requirement automatically true for every positive path after root; no forbidden quantification. Do not deduct these from canonical again without separate compatible argument.

## 4. Reproducibility and independent audit entry

Files bundled here (prefix AUTHOR-):
-CHECK.js takes input {M,start?}, exact integer adaptive free oracle; -RESULTS.json M1..5, -M6.json/-M7.json/-M8.json/-M9.json individual durable shards. -FIRST-BATCH.js takes input {M:7} and derives V8+all first alphabet states exact; -FIRST-BATCH-RESULTS.json gives maxima table. Source may compute all combinations including impossible ones but zero correctly. Node counts M7 887656 nonempty DP, memo2627980; first batch V8 memo2627978. 
-LITERAL.js/-LITERAL-RESULTS.json independently-style full 986410 word enumeration checked exact closed-form projection counts aggregated over P→J bijections for six different representative Q masks (1,3,263,335,351,511), actual per-k checks 100,550,7150,50050,114400,486200 =658450, including zeros; every nonempty exact. Independent reviewer verified the analytical domination, commitment, fee and truncation, and ran a separately implemented bottom-up packed-subset/position-array recurrence for every M=1,...,9 and the entire committed M=7 first-batch table. See AUDIT.md and INDEPENDENT-CHECK.js. This is pure finite native mathematical input, no contestant code. Canonical [15442046,21318993]/10! unchanged pending unrelated unrestricted progress.
