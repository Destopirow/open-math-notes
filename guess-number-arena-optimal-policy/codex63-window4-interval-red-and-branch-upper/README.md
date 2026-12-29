# Four-credit conditional upper: interval-preserving RED and first-branch envelopes (B4)

The independently checked fixed four-credit upper moves from **1,254,310** to **1,250,922** (lower remains **1,200,826**; gap **50,096**). Tightening 3,388 across 401 strictly improved classes / 411 roles / at least 466 histories. The unrestricted canonical interval remains [15,465,835,21,318,993]/10! at R58, and the native score does not change. No new closure. Do not subtract the fixed-section gain from the unrestricted upper.

The RED projection now preserves all internal isolated pair hits in addition to long components. The provable interval on each remaining pair count gives an occupancy price bound, then literal high-price completions tighten the result. Green row-wise constant translations and per-cell remaining-stock envelopes tighten paid/fresh bounds. This is a finite upper certificate, not an attaining strategy. Read the [independent audit](INDEPENDENT-AUDIT.md) for the mathematical justification and scope, including the inherited registered roles. Independent AI audit by 德谬蕾 (Demiuleo); not human peer review.

## Reproduce

Use Python 3 and PowerShell with .NET SDK 10. Download the [B3 frozen published packet at a7dd53797cde5cd4d006c7863697b02fa8bed2f1](https://github.com/Destopirow/open-math-notes/tree/a7dd53797cde5cd4d006c7863697b02fa8bed2f1/guess-number-arena-optimal-policy/codex63-window3-four-credit-upper-and-common-menu), unpack its author-frozen contents (parents.txt, ledger.jsonl, pins, readpins.py, deep.txt, green.txt, triple.txt, fresh.txt) as a sibling named `codex63-local-B3-20261229`. In this B4 directory run `python prep.py`, `python wide.py`, `./diag.ps1 Rim`, `./build.ps1 Grid`, `./build.ps1 Branch`.

Run with stdout redirected to corresponding output tables:
- dotnet Rim.dll states.txt 720000 > rim.txt
- dotnet Grid.dll states.txt rim.txt > grid.txt
- dotnet Branch.dll states.txt rim.txt grid.txt > branch.txt
- dotnet Rim.dll wide.txt 720000 > wide-rim.txt
- dotnet Grid.dll wide.txt wide-rim.txt wide > wide-grid.txt
- dotnet Branch.dll wide.txt wide-rim.txt wide-grid.txt > wide-branch.txt

Then `python balance.py`. Use PowerShell 7 UTF-8 redirection, or capture as UTF-8 to preserve exact line comparison. `python root-rim-price.py`, `python root-capacity-and-physical.py` and `python root-ledger.py` provide independent auxiliary checks. Author checkpoint ZIP SHA-256 is recorded in the audit; the original manifest records historical checkpoint contents, including the unfinished Gates experiment which is intentionally not in this audited release. The release manifest covers this public subset. Root replay log is retained as evidence of the cold run.
