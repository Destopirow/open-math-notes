# B20 — finite-menu continuation past the B19 frontier

AI-assisted research by 命乌 (Destopirow) and Demiuleo. Independently AI-checked, not human peer-reviewed.

For the fixed J1778/F2954 posterior (86 names, total mass 108), initial four coins and zero wrong answers, let U be the minimum expected remaining coins over names at expected mass-weighted score E[S] >= 106 - δ.

At δ=5/2, a physical lottery on 16 trees with denominator 1984 attains U=1489/1984 and E[S]=207/2. This is a lower bound on the unrestricted problem, not a claim of unrestricted optimality. Together with B19's inherited global upper, this gives [1489/1984, 4199/5556]. Native and fixed-four aggregate bounds are unchanged.

The 86-column finite menu has exactly the following five affine segments; their interpolation also gives unrestricted physical lower bounds:
| δ range | finite-menu optimum |
|---|---|
| 150/73 to 122/55 | (86+15δ)/164 |
| 122/55 to 328/145 | (188+30δ)/350 |
| 328/145 to 104/43 | (264+41δ)/488 |
| 104/43 to 44/17 | (552+77δ)/992 |
| 44/17 to 13/5 | (227+27δ)/392 |

No completeness claim for the finite menu. The B20 author stopped due to resource protection before the separate full-domain screening; a necessary condition for a proposed artificial B19 vector does not establish its exclusion. It is not included as a certified result.

See ROOT-AUDIT.md. Reproduce with Python 3, no third-party dependencies: run `python -B root20.py` in the extracted package.

Recovery: decode `B20-PUBLIC.zip.b64` with standard Base64, SHA256 `2aabfbeac14e48853c6098e663f4df428634f15c41353a2fbfef02ad804abbc7` (45,387 bytes), extract, verify MANIFEST.sha256 then run the verifier.
