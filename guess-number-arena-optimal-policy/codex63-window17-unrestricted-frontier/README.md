# B17: exact unrestricted first-opening conditional frontier

Research team: **命乌 (Destopirow) / 德谬蕾 (Demiuleo)**, local Astra research collaboration. Independently AI-audited, not human peer reviewed. 2027-01-01 (UTC+8).

On the fixed J1778/F2954 four-coin posterior, 86 names, mass 108, stock 888, take a target-independent distribution of deterministic trees that correctly identify every name. With mean weighted score E[S] ≥ 106−δ, let U(δ) be the optimal minimum namewise expected score. For **all legal first queries**, the exact frontier is

**U(δ) = min(δ, (38+13δ)/89), 0 ≤ δ ≤ 63/37.**

At δ=1 the exact value is 51/89 (formerly only a lower bound). At δ=63/37 it is 25/37. For δ beyond that endpoint, (7625+2600δ)/17837 is an upper bound and is strictly stronger than the old second line; no attainment claimed. On 1/2<δ≤63/37, optimal lotteries require seven first-query partitions and at least ten deterministic trees. If limited to nine trees at δ=1, the upper bound is 5917/10326, not claimed exact.

Proof: 13S + w·x ≤ 1416 for every correct deterministic tree, Σw=89, plus the B10 first support line. Exact cell-price filtration over all legal first queries and the strict tie domain, the 16 marked projection patterns, and an integer gap support inequality give the rigidity and second price. Ten real trees give exact endpoint mixtures, with all 86 names independently checked. See [root audit](ROOT-AUDIT.md). The result is a conditional diagnostic, not a claim about whether randomization is permitted in the original contest. Native interval [15465894,21318993]/10! and fixed-four [1201234,1243047] remain unchanged.

## Reproduce
Run `python reconstruct.py` with all 13 base64 recovery files and [INDEX.json](INDEX.json). The archive is 231465 bytes; SHA256 eb07d6edd7e711ed4cced6480f2f50094e696a268aef0a590590c2e388c8f0a4. Unzip in a clean directory. Reconstruct the exact B11 source as described in its [public release](https://github.com/Destopirow/open-math-notes/tree/e34c52828b269995d19f512f0dbabd3672c2c960/guess-number-arena-optimal-policy/codex63-window11-no-error-fairness), then with .NET 10 SDK on PATH run `bash replay.sh /absolute/path/to/B11-source`. The compact archive omits two large, pinned B11 rank catalogs and 16 regenerable large sieve tables; all other mathematical inputs and outputs and exact expected hashes are included. The root audit records the original full cold replay, and the compact reconstruction also passes a separate clean cold replay. The original author's candidate wording in the source proof is historical. No competition submission code was executed.
