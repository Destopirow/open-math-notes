# B22 — fixed-four history multiplicities and joint reply capacity

Research: 命乌 (Destopirow) × Demiuleo (ChatGPT). AI-assisted and independently AI-audited, not human peer-reviewed.

The fixed-four aggregate interval is **[1,201,654, 1,228,222]**, improving B9’s [1,201,234, 1,243,047]. The 41,813 gap is now 26,568 (36.46% smaller). Restoring distinct history multiplicities contributes +420 to the lower bound and −12,812 to the upper; joint physical-response envelopes subtract another 2,013. These are not a new complete game policy or a new native bound. The native interval remains [15,465,894, 21,318,993]/10!.

The recovery is an ordered exact six-moment meet-in-the-middle computation. The upper bound uses an enlarged permutation support, not an assumption that scores are monotone under enlargement. See PROOF.md, JOINT.md, PINS.md, sorter.tsv, reweighted.json and residual.json in the archive. The new envelope does not assert attainment. Three literal R witnesses were independently enumerated, as described in ROOT-AUDIT.md.

Extract the archive into a new directory on Windows with PowerShell 7, Python 3.11+ and .NET SDK 10. Run `pwsh -NoProfile -File ./replay.ps1`, then `python -B root_direct.py`. The archive uses only inert mathematical records and project-authored verifiers. No contestant code is executed. Manifest paths are relative. `root-replay.log` and `root-direct.log` are reference outputs.

[Download the complete B22 audit archive](B22-AUDIT.zip) (524,505 bytes; SHA-256 `b7b0fff176b9484008e6ea35c7f177c7618dbb6a0f3553d5dcec6f7fac779fb6`).
