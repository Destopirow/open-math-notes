# R69 · Keeping width six is worth more than the first answer
Independently AI-audited native offline result. In the native offline guess-number arena, the real six-credit board behind GREEN 4046/c2 reply (0,1) has **exact value 237**. Of the first actions up to same-width equality of named partitions, exactly one class attains this: GREEN 04005/c2, with a leading zero. The second-best *other class* scores exactly 234. Exactly 100 physical spellings realize the winning partition: all and only GREEN/c2 x40y5 for independent decimal x,y. No other width, mode or cut attains 237 on this board.

Actual reply payoffs at 04005 (lexicographic replies) are **60,49,35,16,47,30** on 19,15,10,4,12,6 names, respectively: 66 of 66 positive, no wrong/zero. The older width-six 840651/c2 is still exactly 234. In the controlling policy the 276-name parent rises 1079→1082, and A rises 22053→22056 with all 7,329 individually signed. Growth 3, not 237, applies to the previously grounded game lower: certified **[15465861,21318993]/10!**. Fixed-four **[1200950,1248682]** is unchanged. This does not close the 276-name parent, other firsts at its level, or either global interval. Independent root audit is documented in ROOT-AUDIT.md; this is not human peer review.

## Causal cross-check
Hold first-answer information fixed and change only the cheap stock after it (five credits in all cells). The two diagonal physical cases and both off-diagonal *counterfactual continuation boards* are exact; every leaf signs positively:
 
| First partition supplied | fresh {1,2,3,5} | fresh {1,2,3,6} |
| --- | ---: | ---: |
| GREEN 840651/c2 (eight named replies) | **234** | 245 |
| GREEN 04005/c2 (six replies) | 224 | **237** |

At fixed stock the old observation is *better* by 10 or 8. The new observation wins natively only because it preserves width six, whose price is 13 on the new partition or 11 on the old. The 19-name, weight-20 cell is exactly the same set under the two first actions and costs 56/60 on the two stocks. For the actual replacement 13 names gain one, 7 lose one, 1 loses two, 45 stay the same; one losing name has double prior mass, so the weighted change is +3. Wrongness did not finance the improvement. There is a 2-unit difference in how much each partition benefits from width six. The 245 is not a native first and cannot be grafted.

Supporting appendix reports the older fixed first's exact prior envelope and price of guaranteeing every name a positive payoff. See METHOD.md; prior results are not certified for arbitrary first actions at those tilted priors.

## Replay
On GCC/libstdc++ x86_64 Linux with Python 3: `bash cold.sh` builds all partition banks, guards, bounds, named policies, upper and lower certificates and byte-compares frozen results; no network, no third-party dependencies. `SIGNED_ONLY=1 bash cold.sh` only gives independent literal replay of the native graft and counterfactual policies; it is not an upper-bound audit. cold.sh prints and preserves its isolated temporary work directory. A replay may take several CPU-minutes. The six-width binary is generated, not shipped. This package is independently usable; the fixed R68 input SHA256 is 4f2990d8f60cc10e9b2e7187409943d09e2a31bb400898add09b65b54a1a8811, baseline public commit e79d80268f1f64a3f9f3422d9a3a7f885621dea8; names Git blob c832536c129128613edf5a80a246878acaf99bf6.
