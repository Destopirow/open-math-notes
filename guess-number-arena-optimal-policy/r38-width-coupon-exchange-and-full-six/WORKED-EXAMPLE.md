# A width-three question chosen before or after a cue

At the 817-name posterior we want to recover the reply that would be given to the two-digit green 02, cut after the first digit. This is a diagnostic comparison, not a second game payoff. Let the cue be the real reply to the incumbent G81605/c2. With only one globally fixed width-three word, even a decoder given the cue cannot exceed 840 of the 844 units of prior mass. But one bit of **word choice**, conditioned on that cue, is enough:

- If the cue is (0,1) or (1,2), use G020/c1.
- On all other cues, use G029/c1.

In each resulting (cue, new reply) cell, all targets have the very same answer to the old G02/c1; no target name is needed to route the policy. For example the cue (0,1) has 230 names and mass 239. G029/c1 gives the same new reply on the two distinct names 126804375 and 6098543 although their G02/c1 answers differ. No decoder can recover all the label mass there. G020/c1 does separate it. Conversely at cue (0,0), G020/c1 loses six units, while G029/c1 loses none. The whole two-word palette and every true cell conflict for the pair are in [recourse-example.json](records/recourse-example.json). The independent necessity of at least two words comes from the *complete* 5,000-word census, not from comparing only these two words.

This is why an observation being simulable after every branch does not mean it was simulable by a single physical question before the branch.
