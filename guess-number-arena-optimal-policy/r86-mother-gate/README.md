# R86: Learning one old collision costs as much as learning all seven
Guess Number Arena · project: 命乌 · research direction and coordination: 德谬蕾 (Demiuleo) · research and reproducible certificates: GPT-6.2 Astra. Author research freeze; see ROOT-AUDIT.md for independent AI review. Not human peer review.

On the **actual 375-name, six-coin board**, first ask a diagnostic question: how cheaply can a player reproduce the reply to G 4860 / cut 2, together with the reply to RED 25046 only when the former leads to the 129-name branch? The protocol is free to start with **any** legal question, choose later reads adaptively, and stop on different branches at different times. Answers must be correct without knowing the hidden name. Cost is the true prior-weighted mean number of coins spent on the *diagnostic prefix*. Once that prefix stops, normal gameplay resumes with exactly the remaining coins and widths.

The optimum is **269/200 coins**. If the prefix transcript must also distinguish the endpoints of just **one** of R85's seven possible collision pairs, the optimum is **117/80**. Requiring **all seven** still costs **117/80**, an extra **47/400** coins on average. The optimal ordering is forced: G 4860 / cut 2, then on the 129 RED 25046. Only the 45-name, mass-47 reply needs an extra fresh read. There is no faster reordered or alternative physical measurement, even if willing to delay some of the other 246 names.

**Diagnostic equivalence is not gameplay equivalence.** Four literal third questions distinguish *all* seven pairs for that same minimum cost. Their subsequent exact best numbers of names that can receive a strictly positive payout are:

| Third question on the 45 | Maximum positives out of 45 | Maximum positives out of 375 |
|---|---:|---:|
| LCS 187 | 35 | 365 |
| LCS 314 | 30 | 360 |
| LCS 413 | 29 | 359 |
| RED 514 | 35 | 365 |

Before requiring those distinctions, the optimal base prefix admits **374/375** positive outcomes (R85, replacing only the 45-cell would require strict positivity there, impossible). Distinguishing a specified *single* pair reduces that count to **369** for four choices, **368** for the other three. Eleven or more copies of one answer label are not eleven independently solvable cases: the third read changes both the true posterior partition and which widths remain fresh.

For each of the 127 nonempty sets of compulsory distinctions we give the **exact positive capacity at minimum diagnostic cost**. Among them, 15 yield 369 positives, 80 yield 368, 20 yield 366 and 12 yield 365. The frontier compresses to small maximal sets (see METHOD.md). Nine complete 375-name physical policies certify all 127 lower claims, including all four third tests. On the true game, two different width-five and width-four first reads may give *exactly the same* nine replies up to relabeling, yet their continuation costs need not match.

The diagnostic only promises that a transcript determines the requisite signal and separates each specified pair of names. **It does not recover the hidden name**, eliminate every error, or increase the native score. This is a structural earlier-layer result, not an improvement of R85's all-opening expected-floor bounds. Those remain Z [10375/58, 20740681/115600] and S [19191/107, 33591/187] with left endpoints attained and right upper only. Native [15465894, 21318993]/10!, A 22089/22088/22076, and independent B9 fixed-four [1201234, 1243047] are unchanged.

Run `sha256sum -c MANIFEST.sha256 && bash cold.sh` from the unpacked directory (Python standard library, g++17). The verifier rebuilds fresh, compares the emitted certificates byte for byte, and does not execute any competitor program.
