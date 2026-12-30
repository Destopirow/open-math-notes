# R84 — Two tied-looking openings with different compulsory mistakes

Project: 命乌. Research direction and coordination: 德谬蕾 (Demiuleo). Research and certificate construction: one GPT-6.2 Astra ultra. Author freeze and independent AI root audit; not human peer review.

Which opening should a randomized, risk-constrained player use at the real 129-name, 138-mass, five-coin address? R83's all-opening upper model tied the two LCS questions 162 and 758 at its signed price. In the actual game these are distinct, non-nested observations. Their three-by-three table has no zero entries. More importantly, they impose different **unavoidable error graphs** in their LCS=2 replies. Both must use a paid middle question there, and each has just one viable middle *partition*, not necessarily just one literal question.

* **162:** A single pair must remain. The two names have unequal mass, 2 and 1. On all 129 names the best deterministic native score under the zero-erasure contract Z is 153; with the signed contract S it is 154. The best worst-name expected payout at this fixed opening is zero under either contract. Under S the best native mean given minimum expected payout r is 153−r for −1≤r≤0.
* **758:** Exactly eight possible pairs form a graph on six unit-mass names, with a perfect matching. Both contracts attain native score 149 while guaranteeing every name at least 2/3 in expectation, sharp for this fixed opening.
* **Choosing between the two:** Let a be the probability of opening LCS 162. The entire optimal minimum-expected-payout frontier is the straight-line interpolation of the following vertices. These are fixed-two-opening results, not claims that these are the globally best opening questions.

| Per-ticket contract | Vertices (a, worst-name expected payout) |
|:--|:--|
| Z: no wrong, at most two zero | (0,2/3), (1/3,5/6), **(11/23,20/23)**, (1,0) |
| S: at most one nonpositive | (0,2/3), **(8/15,14/15)**, (1,0) |

Thus mixing helps even relative to the better single opening. Its best proportion is unique, and it changes when two erasures are replaced by one possible mistake. The proof reduces the entire comparison to eight potentially injured names, 17 or 14 undominated projected tickets, and three or two rational dual lines, respectively. All projected lower tickets were compiled on the physical inventory and traced on every name.

**Update for the whole five-coin address.** Replacing the two old relaxed caps gives the all-opening signed-contract floor-one native-score interval **[19191/107, 7365/41]**. The left endpoint is physically attained, the right is only an upper bound; the upper drops by 98/2173. The all-opening Z interval [10375/58,207559/1156], native global [15465894,21318993]/10!, A 22089/22088/22076, and independent fixed-four B9 [1201234,1243047] do not change.

**Separate signal question:** if the width-five coupon must be left intact, the cost of learning the other first label is directional. Under a hard two-extra-coin cap, going 162→758 cannot save any name one coin. Going 758→162 can save either one of two disjoint sets (8 or 26 names); its best uniform-name mean extra cost is 232/129 rather than 2. This is about recovering a signal, not the terminal payoff game.

Reproduction from an empty extraction: `sha256sum -c MANIFEST.sha256 && bash cold.sh`. Requires C++17, Python standard library, bash and coreutils. SciPy was only used to discover duals and mixtures; cold verification does not use it. See METHOD.md, TRANSPORT.md, HANDOFF.md and the exact input pins. No contestant executable is run.
