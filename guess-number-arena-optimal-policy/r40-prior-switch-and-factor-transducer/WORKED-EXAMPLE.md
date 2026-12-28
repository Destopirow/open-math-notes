# One prior, two indistinguishable scalar scores, different expansion value

Take the actual 49-name decision point of the 817 chart with short green 1082, cut 3, fixed as first probe. In the order the replies first occur in the literal candidate list, their cells contain 1, 6, 15, 3, 6 and 18 names. Multiply all true target weights in the last observed cell by the same number λ. This changes its frequency relative to the other replies but does not change the conditional optimal policy *within* any cell. We use unnormalized payoff units. Division by the common new total weight would not change the optimizing menus.

The three possible best one-word menus across λ from 1/4 to 4 are the following width-six red probes; each is one physical spelling. Each entry of a vector is a true conditional game score, allowing the player to stop instead of querying.

|probe|six payoffs|line|
|---|---|---|
|R543170|(5,19,54,12,20,49)|110+49λ|
|R654317|(5,22,51,12,20,49)|110+49λ|
|R154327|(5,23,50,10,19,54)|107+54λ|

The first two trade three points between observed branches. They have the same scalar value for **every** λ here. The third overtakes both at λ>3/5. The true two-word optimum is 118+54λ and the three-word optimum is 123+54λ. One physical nested construction witnesses these optima (no uniqueness claim on later words):

- R543170 → add R543873 → add R265427.
- The coordinatewise attained payoff profiles become (5,23,54,12,24,54) and (5,28,54,12,24,54).
- Thus one genuinely slot-by-slot optimal chain exists up through λ=3/5. With the *other* tied first probe R654317 forced to remain, the best pair is 115+54λ, the best triple 120+54λ. A tie break on single-word value alone can cost three.
- Above 3/5 the unique best singleton R154327 has no such extension: its respective best constrained scores are 114+54λ and 119+54λ. In this range no fully optimal three-stage expansion chain exists, although the pair and triple above remain optimal throughout. At the threshold all three singleton probes tie and only R543170 can start an optimal chain.

For the 48-name control, R025438 → add R543872 gives 129+35λ → 136+35λ throughout the same range. The 49-name phase change is not inevitable. No tilted score is added to the published game ledger.
