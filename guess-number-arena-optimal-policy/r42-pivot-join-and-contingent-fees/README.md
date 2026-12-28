# R42 · One symmetric opening, then a decision that cannot be fixed in advance

In a real six-credit endgame of Guess Number Arena, there are 68 equally likely names. Of every legal physical first question, **only red 8075643 is optimal**. It scores 221 (sum over names). Red **0156743** and **0256743**, including their leading zero, are the *only* runners-up, each scoring 220. Everything else scores at most 219. The old installed policy already achieved 221; this stage proves its optimality, not an extra 221 points.

Suppose that before seeing the first answer one must choose whether the **second** question, if made, uses a fresh width (cost one) or reuses a width (cost two). The first question is still free to change, immediate termination is allowed, and all later decisions remain adaptive. The best attainable score falls from **221 to 219**. If the unique optimal first word is kept, the separate fresh/paid commitments score exactly **219 / 199**. This is the price of fixing only the *fee class*, not of fixing the entire second question.

There is a second incompatibility. Exchanging digits 1 and 2 fixes the unique optimal first word. At step two every optimal deterministic policy has, out of 68 names, one of three pairs
**(16,56), (16,68), (28,68)** = (mass paying the surcharge, mass asking a word not fixed by that swap). The natural-looking fourth combination **(28,56)** is impossible. All three permitted pairs have physical witnesses. Optimal randomized routing can make the fee class carry as little as (14/17)h₂(2/7) ≈ 0.710805 bits about the reply, versus 0.787127 bits for deterministic optimal routing.

The main computational tool joins factor observations at a shared pivot digit, preserving the open run on each side. For width nine, 43,784,188 compressed pairs cover all one billion red words on all 68 targets; maximum answer rank is 18, attained by precisely 16 words. Project high-rank partitions onto any descendant, rather than repeating a billion-word census for it.

[Rationale and proof](PROOF.md) · [Worked decisions](WORKED-EXAMPLE.md) · [Reproduce offline](REPRODUCE.md) · [Handoff](HANDOFF.md) · [Provenance](SOURCES.md).

Scope: 52 of R40's 54 real M864 six-credit states now closed. The 134- and 105-name ones remain open at [356,435] and [305,363]. Global feasible numerator and global upper are **unchanged**: [15465704,21318993]/10!, fixed-four-credit [1200826,1260467]. This is a finite author-side certificate, not human peer review.
