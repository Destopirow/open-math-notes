# From individual bounds to common-action regret

## Actual histories and stakes

Read the original decimal game rules linked in SOURCES. An injective target of length n excludes digit n and has mass (9−n)!, including the empty target. Exhaustive literal enumeration gives 986,410 names, total mass 10!. From YELLOW 000344568 = 9, GREEN 80655437/c4 = (1,2) gives the 7,329-name A state with eight credits. GREEN 8016513/c5 = (3,1) gives 276 names of mass 296, at seven credits. GREEN 841457/c3 leaves six and fresh lengths 1–5. Subsequent fresh / repeated questions cost one / two, until zero. A correct submission keeps the remaining balance; wrong = −1. On set S with mass W at b, the best direct/wait payoff is max(0,(b+1) max weight−W). Zero is realizable by exhausting credit then using membership and pairwise LCS order questions to recover all digits; it is not a free pass. All these actual subboards have weights one or two.

### Per-reply certificate

The index is used in all masks and vectors. “Classes” are promising exact-score partitions, merged only at equal width; “words” counts all optimal physical next questions on that reply. Counts for rows 11/12 are imported from the pinned R66 certificate without rescanning them.

| Index | left,right | names/mass | exact | optimal fresh classes | literal optimal questions |
|---:|---|---|---:|---:|---:|
|0|2,1|33/37|131|1|1|
|1|1,2|31/32|119|2|2|
|2|0,2|14/14|56|8|239|
|3|1,0|23/24|90|2|2|
|4|2,0|19/20|79|1|1|
|5|2,2|21/22|83|7|75|
|6|3,1|11/12|52|3|4|
|7|1,3|4/4|20|injective|54|
|8|2,3|4/4|20|injective|66|
|9|3,0|4/4|20|injective|40|
|10|3,2|4/4|20|injective|68|
|11|0,1|46/53|171|1 (R66)|1|
|12|1,1|62/66|212|1 (R66)|1|

Each of the four four-name states attains 5×4 exactly iff a fresh question distinguishes all four; a nonsingleton still costs another credit or sacrifices names. On rows 0–6 enumerate every nonconstant partition at every fresh width, all operators and cuts. Sorted slot sizes and residual tail sums on both unit layers give an hereditary upper envelope: for budget b and fresh-stock F, start with a possible direct submission and the universal repeated-query ceiling (b−2)m on a unit layer of m names. For each fresh width pack child envelopes at b−1,F minus that width into ranked slots backwards, enforcing both coordinate and tail maxima. A fixed policy restricts to each weight layer, hence summing the two independent layer ceilings is safe but not a policy. At a named child, sharp takes the maximum over direct, all actual fresh partitions with these real child envelopes, and the paid oracle. solve optionally recurses into the named child and can prune only with a sum of admissible uppers still accounting for every unprocessed cell. A special library of repeat witnesses may accelerate lower bounds, but **never** certifies absence; the paid oracle covers every repeated read below this layer. Exact integer-mask comparisons preserve collisions, costs, and the genuine named posterior.

7,365 guards in cert/guards0…6 sharpen these caps at b=5; 740 use the deeper recursion. Each row is (remaining fresh mask F, named subset bitmask on the lexically sorted board, depth tier, upper). The guards are verified, not trusted. A cap is emitted for every surviving named partition down to V_i−4. Absence proves at least five points of regret. These are *optimistic* scores unless a literal policy is supplied; their usefulness is joint, not an assumption of equality everywhere. An immediately constant fresh question does not appear in the catalogue. It cannot be optimal at positive value: skip it and simulate the same physical continuation, saving at least one on every positive path without worsening any other. More quantitatively a constant-first policy of positive utility x has positive target mass at least x/5 because its best individual outcome is five. Its score without that query is at least x+x/5, so x≤floor(5V_i/6). This justifies omitting constant top grades even in a restricted menu where simply skipping the first question is not allowed. On tiny boards constants are instead explicitly charged.

## A cheaper exclusion for repeats: singleton mass, not number of answers

At b=6 a repeated question leaves four. Give every singleton its full four times its weight. On a nonsingleton of total weight W with max weight h≤2, an unqueried submission gets at most 5h−W≤3W (if h=2 then W≥3). Any further read also earns at most 3W. The repeat therefore scores at most **3 times total mass + mass in singleton answer cells**. Counting answer colors alone misses this useful separation. For YELLOW or LCS, at most ten colors on a board of more than ten names means at most nine singleton names, plus at most its number of extra weight units.

| Index | GREEN max singleton mass | RED max singleton mass | Y/LCS upper | all-repeat score upper |
|---:|---:|---:|---:|---:|
|0|8|11|13|124|
|1|8|9|10|106|
|2|5|8|9|51|
|3|6|9|10|82|
|4|7|10|10|70|
|5|9|11|10|77|

The GREEN and RED columns are exact maxima of singleton mass, **not exact score maxima**. cert/traces contains 180 per-cut/width rows, each with raw integer histogram and a literal argmax. Positional half-traces collapse equal match columns (with multiplicity), and may subtract a *common* minimum from the whole labeled vector. RED requires overlapping halves with the same physical pivot digit, storing complete per-target matching-edge masks and joining before extracting sorted run lengths. Consecutive target edges characterize all matching substrings for injective targets, even with repeated query letters; the multiset of run lengths and the substring-count vector determine each other. The two singleton inventories cannot be joined independently: combined labels and repeat/unique detection are per whole target. On each join maintain seen and seen-twice response masks and the labels carried by heavy targets. Singletons are exactly seen minus seen-twice. Multiply the two exact trace multiplicities. On each of the six boards this covers 8,765,000,000 GREEN and 1,111,000,000 RED raw choices; with the two ten-color modes, 12,098,000,000 paid reads. Rows 6–10 need only the immediate 4W paid ceiling (respectively 48 and 16); no R66 paid atlas was rerun.

## A menu is a coupling, not a separate list of question representatives

For physical query q let d_i(q)=V_i−V_i(q). At cap five produce lower bounds e_i(q)≤d_i(q) in {0,…,5}. On each of the first seven boards recover the guard-certified grade from the actual named partition at this width. A matching singleton/color histogram is not sufficient. On a four-name board count the names in nonsingleton answer cells: after paying one, these cost at least one more unit of score; if direct submission on the cell is better, it still cannot exceed four points per such (unit) name. This gives grades 0,2,3,4. Reiterate all 765,440 **same raw physical words** across the eleven boards. For a constant on a larger board use the proved cap above. The 660 distinct complete grade vectors and all multiplicities are saved; reserved words are recorded separately even when matching another vector. In all thirteen coordinates, the support census has exactly 554 singleton-support words and 764,886 zero-support words. The optimal-score representatives that survive in the seven larger rows all have explicit signed lower witnesses (cert/trees). Equal named partitions at equal stock transport entire realizable subtrees by actual reply. No individual word serves two distinct exact optima.

For paid questions one synthetic vector (5,5,5,5,5,5,4,4,4,4,4) lower-bounds loss on all eleven rows jointly; it is **not** an implementable question. Direct stopping may be allowed without consuming any entry; it has loss at least five on every row. For the two R66 boards initially reserve their unique optimal physical heads. Every remaining real same-word action is an element of the relaxed list; a high grade **bounds** its score rather than providing a tested continuation.

For a nonempty set T of sibling indices let H(T)=min_q sum_{i in T} e_i(q). All indices in one block must use a *single* physical question q, but after its real reply they may use different continuations. Initialize D_0(S) by summing the best loss among the reserved questions separately for i in S (free stopping at grade five is no better). For j extra menu slots take the minimum of D_{j−1}(S) and H(T)+D_{j−1}(S minus T) over nonempty T⊆S. This is an exact subset-partition optimization of the optimistic grades, hence a **lower bound on loss** for actual menus. Reusing a word across disjoint blocks costs no additional allowance and can be merged. cover.py has no external solver. Ties in this optimistic problem need not give a real best policy: at six entries the relaxed argmin tries RED 3605 on (2,0), but its actual 70 does not attain the needed 74. Reassign that state to the already purchased RED 24350; it genuinely gets 74. This changes no menu size. At all budgets 6–13, matched signed named trees and the lower loss bound prove equality. The eight-entry and seven-entry deficits are ten and fourteen, not hypothetical double counting.

To release the two R66 heads, consider which subset J of them is in the common menu. For the two corresponding arms allow the favorable optimum whenever its forced word is present; otherwise charge just one (literal uniqueness). Initialize on the eleven other arms with the best grade of any members of J or five for no question, then permit b−|J| extra slots. Allowing the optimistic solver to use even an omitted word cannot weaken validity of this **upper** on score in that case. Minimize loss over all four cases. See cert/freecaps.json; the resulting unconditioned bounds need not be exact below 13. This step uses the published uniqueness only, not new searches of R66's closed boards.
