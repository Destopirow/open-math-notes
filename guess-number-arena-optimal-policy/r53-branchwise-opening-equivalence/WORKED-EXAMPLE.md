# Two different ways to reuse work

## A whole-root example: 01222999 vs 01112999

Ask yellow in either case. The first word uses one 0, one 1, three 2s and three 9s; the other uses one 0, three 1s, one 2 and three 9s. They give different first partitions of the actual name universe. No full-root symmetry other than the identity exists. Nevertheless the complete two games after making these first moves are equivalent by a table chosen *after* observing the first response.

| Y01222999 reply | Y01112999 reply | image of digits 0123456789 |
|--:|--:|:--|
|0|0|0123456789|
|1|3|9103456782|
|2|6|1903456782|
|3|1|1923456780|
|4|4|1923456780|
|5|5|0213456789|
|6|2|1903456782|
|7|7|0213456789|
|8|8|0123456789|

For example, the optimizer on the first word asks one-letter G0 after answer 1. In the other game this becomes G9 **after answer 3**. After source answer 2 the same G0 becomes G1 after destination answer 6. This dependence on the observation is essential.

Take a deliberately small but genuinely native policy: after the first answer either stop, or choose the best one-letter membership/first-position read then stop. On each final receipt, guess one maximum-weight name if the signed payoff is positive; otherwise use legal exhaustion for zero. At the full ten-credit root the original scores 3,497,760/10!, and its transferred policy scores exactly 3,497,760/10!. Reusing the numeric reply as-is and omitting the digit translation gives only 3,235,680/10! even when the terminal choice is reoptimized on the destination. The 262,080 numerator loss is an example of bad transfer, **not** an increase over the established 15,465,794 lower. Independent evaluation over all names reports 5 correct, 5,544 wrong, 980,861 safe in both translated and source cases; signed scoring weights these counts. See cert/opening-policy.json and cert/opening-signed.json.

## A proper-subtree example

In the original Y000344568→9, all of 034568 occur. Conditioned on that event, swap 1↔4 and 2↔5, leaving 0,3,6,7,8,9 fixed. The translated membership event is that all of 012368 occur, exactly the maximum reply of Y000012368, even though the new first question has *different multiplicities*: four zeros rather than three. There is no claim that this one translation matches all its replies. G80655437/c4 becomes G80622137/c4. Once it returns (1,2), the original 8-credit head G8016513/c5 becomes G8046243/c5, and every later question and terminal candidate maps likewise. Both routes were independently regenerated from all 986,410 names and both native subtree scores verified as 21,989. Reusing this top-branch result is legal; adding its score from one first instrument to that from a mutually exclusive alternative first instrument is not.

## A shortcut that does not work

After the source's first two replies, trying to transport G8016513/c5 directly to G8016523/c5 by a fancy rearrangement of the 7,329 equally weighted-or-paired possibilities cannot work as a one-read equality. All physically admissible posterior maps have been exhausted: identity, 1↔2. Even the best deterministic answer decoder disagrees on weighted mass at least 808 in either direction. This excludes instrument conjugacy, not equal optimal payoff or a multiread replacement.
