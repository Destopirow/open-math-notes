# Two decisions after the same opening

All values are signed sums (divide by the cell size for expectations).

In the actual six-credit 68-name state, ask **red 8075643**. This uses the unused width seven, so the next state has five credits and only widths one through four are still fresh. The answer is not fully summarized by the number of names left:

|Representative target identifying reply|Names|Best fresh next|Best paid next|Optimal fee|
|---|---:|---:|---:|---|
|801526437|8|27|24|one|
|801526734|12|36|36|either|
|801526743|16|41|43|two|
|801562437|8|25|24|one|
|807512436|6|21|18|one|
|807512463|6|21|18|one|
|807512643|4|16|12|one|
|807561234|4|16|12|one|
|807561243|4|16|12|one|

Each representative stands for its observable vector answer, not privileged access to the target. For example the 16-name reply is (0,0,0,0,0,2); its paid width-nine red 025743657 with conditional fresh continuations wins 43. The 12-name reply is (0,0,0,0,0,1): fresh red 463 followed by 1576 or 0157 according to its own answer scores 36 and keeps the 1/2 exchange symmetry through the second move. Alternatively paid red 574630257 distinguishes all 12 immediately, also scoring 36 but breaking symmetry on the second move. The installed fresh red 0157 also scores 36 and breaks symmetry immediately.

With a single fresh instruction regardless of this answer, the 16-name branch loses two; a single paid instruction loses 22 on the other branches. The actual best takes 221. The only two other globally competitive physical words, red 0156743 and its digit-swapped conjugate, already lose one point even when adaptive. Their second fee matters differently: the first of these needs no further question on five singleton answer cells, can achieve 39/13 with paid red 634680751 (perfect immediate separation), and achieves 54/21 with paid red 802511643 followed by conditional fresh continuations. The whole physical policy, reconstructed from branch rows and signed, gives 220. Its advantage over a crude committee is not new score in the installed policy.

A concrete warning about relaxation: R8015743 initially had a relaxed upper 231. After projection to its true replies the 16-name and 22-name branches have uppers 42 and 54, respectively, and the full fixed head has upper 213. No 213-point lower is claimed there.

If a listener learns only the fee class of the second question, an optimal controller need not encode the maximum amount about the first reply. On the tie branch, choose paid with probability 2/7. Then the overall paid probability is also 2/7, and the fee alone discloses nothing about whether the reply was forced or tied. What remains is exactly (14/17)h₂(2/7) bits about which forced class applied. In contrast, no deterministic optimal controller reaches this minimum; its smallest information is about 0.787127 bits.
