# Exact reward of changing the six-coin root

**Physical route.** Y 000344568→9; B first GREEN 80655431/c4→(1,2); GREEN 8026523/c5→(1,1); GREEN 825264/c3→(0,1). There are 231 distinct names, four weight-two short ones and 227 weight-one long ones. The six-coin state has spent widths {6,7,8,9}. The old experiment is G6082/c2; the candidate is G6082/c3. Both cost one, leave five coins and spent {4,6,7,8,9}. Anchor sets are the actual three old reply cells (0,0),(0,1),(1,0), sizes 51,55,54. All other names are long; this is an implication of public answers on these branches, not a supplied length bit.

To preserve both post-read stock and balance using one native question, the width must be 4. Exhaust every 10^4 word, all three GREEN cuts, Y, LCS and RED. Reject if any anchor splits, two anchor labels coincide, or some outside target shares its label. Exactly two **spellings with modes/cuts** pass, not just two classes: 6082 at cuts 2 and 3. They have the same three anchor sets with identical actual labels. Input target lists and both decisions are decoded by the physical rules.

| Old c2 nonanchor reply | names | optimum | New c3 nonanchor reply | names | optimum |
|---|---:|---:|---|---:|---:|
| (1,1) | 32 | 76 | (1,1) | 11 | 35 |
| (1,2) | 7 | 25 | (2,0) | 36 | 84 |
| (2,0) | 15 | 43 | (2,1) | 14 | 42 |
| (2,1) | 14 | 40 | (3,0) | 7 | 25 |
| (2,2) | 3 | 12 | (3,1) | 3 | 12 |
| **Sum** | **71** | **196** | | **71** | **198** |

**Lower witnesses.** Old c2 subtrees come directly from the R57 full B program. New c3 subtrees are in inputs/accepted.json. They were trained only on the new physically observed targets and signed at b=5 using genuine width-penalties, continuation and terminal rules. The new 36-name mixed-old-label group, for example, is handled by **one actual policy on all 36**. The game observes its c3 label, not which c2 answer was lost. All five new branches finish with every such name correctly guessed for positive reward. The common three are kept exactly, including their correct/wrong/safe receipts. If an unfavorable terminal is reached, the established membership and pairwise order reads recover the name after exhausting the coins; no free pass.

**Upper.** In these ten rows all names have weight one. H_r=max(0,r+1−m) for m candidates. A singleton has value r; on a non-singleton the value at r≥1 is at most (r−1)m. If a question consumes two coins at b≥3, its continuation is therefore at most (b−3)m plus the number of isolated singleton responses, including at b=3 when post-read balance is one. Enumerate max singleton counts over every paid-width GREEN/RED question by the R57 full crossing half-word algorithm. LCS gives at most one more integer reply than the maximum directed deletion diameter of actual targets; if m exceeds that count a nonsingleton is necessary. Here Y is constant. For the eight nontrivial rows the resulting upper bounds for a **paid** opening (old then new order) are 74,21,41,37 / 33,82,39,21. The three-name cell cannot earn over 4×3 independently of the first read, and earns that.

For each possible initially fresh width (1,2,3,5), actually enumerate all words and modes on each named row. R57's hereditary singleton bound applies to subposteriors: for sorted nonempty cell sizes c1≥...≥ca the maximum number of singleton cells on an m-subset is the largest s≤min(a,m) with m≤s+sum of the largest a−s sizes. Reserve s singleton slots to prove necessity/sufficiency. Maximize over only the widths still fresh to upper-bound future fresh experiments; omit a width once used. This yields H or (b−2)m+s for b≥3, and H or s for b=2 in this homogeneous case. The fresh-elimination routine gives each actual first partition a second fresh read and hereditary child prices, or a best possible repeat with perfect disclosure; remaining contenders are propagated by exact fresh recursion with continuation after the first repeat relaxed. A constant first fresh query is dominated by omitting it (more balance and no worse coupon state). Nothing depends on the order of the response labels.

Four physical fresh words survive above the known lower rows. For each, generate *every* child subset of size ≥7 from its actual mask. On each such true child enumerate the maximum singleton count S across **all** GREEN/RED widths (allowing all is an upper for any later stock), and bound LCS/Y as above. Wherever the same mask recurs during the Bellman recursion at b≥3, replace the first-repeat genie by min((b−2)m,(b−3)m+S). The unchanged ceiling on other masks is safe. The four old→tight ceilings are:

| row | query | old ceiling | tightened |
|---|---|---:|---:|
| old 32 | G508/c1 | 77 | 75 |
| old 32 | G70428/c3 | 78 | 71 |
| new 36 | G60187/c3 | 85 | 80 |
| new 36 | RED18432 | 85 | 73 |

All other fresh words were already at most the displayed attained row. Thus every row in the main table is exact, not an optimum over the sampled training bank. The final tight numbers themselves are upper bounds, not necessarily attained. All masks, provisional elite lists, singleton spectra, tight tables and actual terminal witnesses have deterministic replays.

Let S* be the sum of the three (possibly unknown) true unrestricted anchor values. With this fixed physical stock, the two parent optima are exactly S*+196 and S*+198: add disjoint branches; all conditional policies can be chosen independently after the actual public observation. From R57, 325≤S*≤117+125+126=368. Hence the better parent lies in [523,566] and the two-point comparison is **exact** throughout. In the installed R58 B only these three plus these 71 remain inside this parent: B's outside contribution is 21,976−523=21,453. Under the scope above, 21,453+566=22,019<22,030. Changing the stock, an anchor's posterior, another parent or an earlier receipt invalidates this specific ceiling.
