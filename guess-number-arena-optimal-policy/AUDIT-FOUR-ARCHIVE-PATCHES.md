# Independent audit of the four additive archive patches

**PASS (offline mathematics only).** Pinned archive SHA-256 fd722769bd86239414cf1026b20a2ae0a39762a548e9c3f6cbb9db6043506c9c. The archive data were replayed without importing or executing the participant file. Rooted at each candidate replacement, the independent replay recorded the full public history, computed raw forward-substring R responses, and compared the unpatched per-secret score to an explicit lawful replacement. It confirmed the same archive baseline 15,423,055 and a new reachable offline weighted score 15,423,059, or 4.2501816027336865… per game.

| Byte offset | Replacement | Raw feedback → candidate counts | Singleton |
|---:|:---|:---|:---|
| 675091 | R 152 | (0,0)→40; (0,1)→11; (1,2)→1 | 078361524 |
| 5040884 | R 052 | (0,0)→44; (0,1)→11; (1,2)→1 | 69105247 |
| 5042693 | R 041 | (0,0)→58; (0,1)→11; (1,2)→1 | 59260417 |
| 5043706 | R 06 | (0,)→63; (1,)→1 | 59210674 |

All four histories have depth seven and used lengths {4,5,6,7,8,9}, so the prior cost is 2·7−6=8 and the balance is 2. Each replacement uses a previously unused length, costing one. They are distinct public histories of the same depth and hence prefix-free; their inflated subtrees occupy the disjoint half-open ranges [675091,675510), [5040884,5041274), [5042693,5043209), [5043706,5044164). On the singleton, immediately submit its known string for 1 point. On every other response, query Y on each individual digit; the first of these costs at least one, clamping the balance at zero. Then for each pair a,b of present digits query L on ab and read 2 iff a precedes b. Count predecessors and submit the recovered target. This is a finite legal policy working from public feedback only (the audit simulated every reported fallback response against the actual candidate). In particular there is no non-submission or erroneous “zero-score fallback”. The original scored zero on each of the 242 secrets in these four prefixes; 238 continue to score zero and the four singleton secrets of lengths 8 or 9 have weight 1 each and gain one. Histories outside these prefixes are unchanged. The four replacements therefore certify that the archived strategy is *not an offline optimum*, not that its 600-second contest performance was surpassed by a new timed run. No executable entrant, submission or live test was performed.
