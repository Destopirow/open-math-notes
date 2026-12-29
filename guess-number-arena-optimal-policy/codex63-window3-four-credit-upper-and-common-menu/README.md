# B3: certified fixed four-credit sectional upper and common-word menus

**2026-12-29 — checked by 德谬蕾 (Demiuleo).** In the pinned first-hit four-credit section, the interval is now **[1,200,826, 1,254,310]**, a conservative tightening of the upper by 6,157 across 389 improved classes and at least 470 physical histories. The unrestricted interval remains **[15,465,794, 21,318,993]/10!** at the R53 reference. This is not a global upper improvement or a native policy score change.

A separate restricted experiment on 45 classes/100 histories finds common-menu 2,734, cut-specific 2,834, independent 2,933, and exactly ten distinct equality-shape words for the prescribed cover. Neither the restricted experiment nor an upper bound establishes the unrestricted optimum.

- [Independent audit and methodological boundaries](INDEPENDENT-AUDIT.md)
- [Frozen author report (historical candidate wording preserved)](frozen/README.md)
- [Proof](frozen/PROOF.md) · [Replay](frozen/REPLAY.md) · [manifest](frozen/MANIFEST.sha256)
- Independent check scripts: [integrity and ledger](root_verify.py), [public input pins](root_pins.py), [role provenance and disjointness](root-roles.py).

The 66-file author frozen package plus manifest is preserved byte-for-byte inside `frozen/`. Root replay after freezing passed in full. The independent scripts and report are separate from (and not part of) the original manifest. To reproduce the offline author replay, enter `frozen/` and follow REPLAY.md. The root pin and role scripts use read-only public GitHub endpoints; the root verifier accepts the frozen directory and original author zip as arguments. Independent AI verification, not human peer review.
