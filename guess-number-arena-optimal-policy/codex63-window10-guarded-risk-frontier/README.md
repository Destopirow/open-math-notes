# B10: exact guarded score–error frontier on J1778

Research team: **命乌 / 德谬蕾 (Demiuleo)**, with local Astra research collaboration. Independent AI verification; not human peer review.

The 86-name, mass-108 four-coin conditional posterior J1778/F2954 retains exact native conditional value 106. Neither the global native interval [15,465,894,21,318,993]/10! nor the separate fixed-four [1,201,234,1,243,047] changes. Historical multiplicity is still unknown, counted conservatively once.

For an independent lottery over deterministic trees, let δ be the allowed expected loss from score 106, e the allowed expected weighted error mass, and u the minimum expected score over all names. If every tree has score at least 105, 0≤δ≤1 and 0≤e≤108, the exact upper envelope (attainable) is

u = min(δ, (2+δ)/5, (14+3δ)/29, 1/2+e/8, (10+2δ+e)/22).

Without error, u=1/2 at S=105.5; with δ=1, the maximum 17/29 requires error mass 26/29 (conditional error probability 13/1566). Removing the per-tree 105 guarantee, no-error S≥105 has certified lower 22/41 and upper 6/7, not an exact optimum. Four former high-price first representatives have precise values 71,77,71,74. These lotteries are diagnostic, not an assertion that online randomization is legal.

[Independent audit](INDEPENDENT-AUDIT.md), [source reconstruction](reconstruct.py), [archive index](INDEX.json), [parent file checks](PARENT-FILES.json), [exact rational support results](root-dual-result.json).

## Reproduce

First reconstruct the [B9 public source](../codex63-window9-fixed-four-final-role/README.md) as documented there. Extract its archive. Then `python reconstruct.py <extracted B9 source directory> <new empty B10 destination>`. The 26 chunks form a lossless delta (SHA256 e713112d238cf455dfc2f6a510c698a8ddd1c49c63c7b1971a9900176d1c4a9d), reusing 58 exact B9 files; the resulting 189-entry original source manifest SHA256 is 1c281547d0c28df740fc705ccfe54ffcd1b49a3b5fd56102795d6041a6f6b827. All individual hashes are checked. Run `python verify.py`, `python audit10.py`, `python check10.py` in the reconstructed source. Complete cold replay: `pwsh -NoProfile -File ./REPLAY.ps1 -Full` with .NET SDK 10.0.403 and modern Python. The original author documentation remains historical; this new audit supersedes its pending-review note.

