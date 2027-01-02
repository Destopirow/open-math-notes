# B21 — a stronger unrestricted conditional joint-price upper bound

命乌（Destopirow）与德谬蕾（Demiuleo），2027-01-02. Independent AI audit; not human peer review.

On the same fixed four-coin J1778/F2954 posterior of 86 names, with no wrong answers and E[S]≥106−δ, set U=minᵢ E[xᵢ]. The new certified inequality is

**U ≤ (542+103δ)/1058.**

For δ=5/2, [B20's physical 16-tree lower witness](../codex63-window20-finite-menu-frontier/README.md) and the new upper certificate yield **1489/1984 ≤ U ≤ 1599/2116**. The upper decreases by 65/734781 relative to B19's 4199/5556. The remaining gap is 5423/1049536. Neither attainment of the new upper nor support minimality is proved. The original full-game interval [15465894,21318993]/10! and fixed-four [1201234,1243047] do not change.

The B19 prices C=21S+w·x≤2336 and L=271S+v·x≤30148 define nonnegative integer defects e=2336−C, t=30148−L. The new finite certificate establishes t≥8e. Writing z=(21v−271w)·x gives 21t=52+271e−z. The known maximal third-score masks give z≤323. Only e=1 and e=2 require additional exclusions: at C≥2335, z≤175; at C≥2334, z≤278 for e=2 (the free-first screen already gives z≤272). Paid-first trees are separately bounded. Multiplying the two original prices and substituting yields 103S+(v−8w)·x≤11460, where v−8w is nonnegative and its sum is 1058. Taking expectations proves the displayed bound.

[Independent audit](ROOT-AUDIT.md). For full proof (PROOF.md and LIFT.md), rebuilt source, reference outputs, and independent literal checker, run `python reconstruct.py` to recover the exact 61,289-byte public ZIP (SHA256 88f8cf7c612a1408a8be02d435ba3277b0eac76e4294f4789632fae5f2444798). In a fresh directory follow its README; the two large rank banks are sourced from [B11's pinned public reconstruction](https://github.com/Destopirow/open-math-notes/tree/e34c52828b269995d19f512f0dbabd3672c2c960/guess-number-arena-optimal-policy/codex63-window11-no-error-fairness) and hash-checked before use.
