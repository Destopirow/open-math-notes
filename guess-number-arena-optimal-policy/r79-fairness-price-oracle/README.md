# R79 · The price of guaranteeing each name one coin in expectation

**Independently AI-audited research note.** Not human peer review or contest endorsement. 命乌 / 德谬蕾 (Demiuleo) / GPT-6.2 Astra ultra.

On the true 129-name, 138-weight five-coin continuation, let F(r) be the greatest expected weighted total of a lottery, independent of the hidden name, whose expected payout on *every individual name* is at least r. Each ticket is a complete deterministic legal policy and must itself obey its indicated contract. Z means never wrong with at most two zeros; S means at most one nonpositive. The word "paid" refers only to the very first read here.

| Contract | All physical openers: new certified interval for F(1) | Paid-only feasibility / value at r=1 | Initial all-opening frontier, following the 181 plateau |
|---|---:|---:|---|
| Z | [1249/7, 1259/7] | impossible; exact greatest possible floor 35/36 | 182−2r for 1/2 ≤ r ≤ 10/11 |
| S | [3041/17, 721/4] | exactly 703/4; maximum floor 1 | 908/5−r for 3/5 ≤ r ≤ 13/15 |

In each all-opener interval the left number is attained and the right number is an upper bound; neither interval is promoted to an exact optimum. Compared to R78/R77 the intervals [174,542/3] and [536/3,723/4] are strictly tightened at both ends. The 542/3 lottery that allowed a three-zero ticket is not a witness here. R79 also gives the **entire** paid-first piecewise-linear curve: 8 vertices / 7 edges in Z, 7 / 6 in S (cert/curve.log). Every displayed paid vertex is actually attained. At 181 the maximal floors are unchanged, 1/2 and 3/5. This is not a randomized contest submission, nor a deterministic payout guarantee of one coin.

**Reproduce.** From the extracted author packet run `sha256sum -c MANIFEST.sha256` and `python3 src/audit.py` for an exact-rational and literal check. For a source-only cold rebuild copy src/, inputs/, PINS.tsv, EXPECTED.sha256 and cold.sh into a new empty directory; run `bash cold.sh` there. No network or external executable from the contest is used. Solver discovery uses NumPy/SciPy/HiGHS; exact checking uses Python standard library and the C++17 catalog. Larger upstream screening results are explicit prior lemmas with immutable Git pins. See METHOD.md, HANDOFF.md and ROOT-AUDIT.md. Public inputs omit the third-party rule document; the frozen rule source is referenced in ROOT-AUDIT.md, and no numerical certificate depends on copying that document.

Nothing is added to native A=22,089 / no-loss 22,088 / full-positive 22,076; native global interval [15,465,894,21,318,993]/10! and B8's independent fixed-four interval [1,201,232,1,243,062] do not change.
