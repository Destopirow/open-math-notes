# B9: exact conditional value of the final B8 role

**Fixed-four conditional bound: [1,201,234, 1,243,047]**, +2/−15 from B8 [1,201,232,1,243,062]. J1778/F2954 (86 names, mass 108, stock 888) is closed, 106–106; the 106 tree has 74 positive names and no negative. Count one known F role, not an unproved exact multiplicity. Native interval [15,465,894,21,318,993]/10! unchanged; do not combine B9 with R82 fairness contracts.

11 true reply cells, one winning partition with 20 literal aliases. 1,260 optimal score vectors, four error-free. At exact score 106 and nonnegative expected scores, six fixed names must receive zero; the remaining 80 can have common expectation exactly 1/3, with optimal error mass 3t for 0≤t≤1/3. Allowing score reduction δ, all-name floor 3/7 at 738/7 is attained by a 3:1:3 lottery; small-loss bounds 3δ/4 ≤ u ≤ 5δ/3, not an exact frontier.

[Independent audit](INDEPENDENT-AUDIT.md), [ledger](ledger.jsonl), [policy](policies.jsonl), [risk](risk.json), [cover](cover.json), [price](price.json). 

## Reproduce
`python reconstruct.py` (52 SHA-pinned chunks), extract B9-SOURCE.tar.xz into a clean directory and use Python 3.11+, PowerShell 7.4+, .NET 10 SDK. Run `pwsh -NoProfile -File ./REPLAY.ps1 -Full`. Public source archive SHA256 10faf36d098d697dda8b3c1b221532216f5930451afa649011039b7a26912d89, manifest SHA256 eb7c626aa4180d6e5799dd8f62947bb5fb8e17316f4c0afc95728eb58e17f286. Only account-window details in HANDOFF.md were redacted; mathematical program/data files retained, AUTHOR-MANIFEST.sha256 preserves the original hashes. The author summary’s pending-review marker is preserved historically; see root audit for later verification. Independently run `python root-literal.py <extracted-directory>` from this directory; `python root-risk-role.py <extracted-directory> <historical B3 pins directory>` additionally verifies older R17 role and sources. No competition-submission program was executed.

Independent AI audit, not human peer review. Research team: 命乌 / 德谬蕾 (Demiuleo), local Astra research collaboration.
