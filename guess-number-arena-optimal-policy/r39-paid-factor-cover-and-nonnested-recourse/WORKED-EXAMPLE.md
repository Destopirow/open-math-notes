# When “keep the best one and add another” costs four points

Here is a calculation inside the real 49-name state, not a hypothetical choice matrix. Fix green 1082, cut 3. Its six replies (order of first occurrence in the canonical posterior) have 1, 6, 15, 3, 6 and 18 names. The single retained red probe 154327 buys branch scores **5+23+50+10+19+54 = 161**. All eight million physical six-digit actions were compared and no other probe ties it.

If you have two slots and can revise both, put **R543873 and R543170** in them. Select the first for reply indices 0,1,4,5, and the second for 2,3. These assignments give 172; every two-slot menu is bounded by 172. Insisting that R154327 stays in slot one, even if it need not be chosen on any particular reply, lowers the best possible score to 168. Three freely chosen probes recover 177. With R154327 retained, three slots give just 173; four are needed to recover 177.

To see why one can check those last sentences without enumerating triples of eight million words, price the best one-word option separately for each subset of the six replies. Hand a subset to slot one and the complement to slot two. Taking the best assignment over 64 subsets gives the exact pair bound. For a forced slot use its actual six-component price vector instead of granting it the best word for its assigned subset. [Proof](PROOF.md), [raw certificate](records/evidence-index.json).

The 48-name case is an important control: its best common word R025438 scores 164 and can stay in the optimal two-word menu worth 171. Non-nesting is a real possibility, not a rule that every incumbent should be discarded.
