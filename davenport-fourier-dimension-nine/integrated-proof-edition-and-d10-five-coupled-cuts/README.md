# D9 reproducibility edition and a new D10 obstruction

Author package frozen 25 December 2026; independent internal AI review passed 26 December, 德谬蕾 (Demiuleo). The **D9 theorem is already public and independently internally verified**; the new D10 finding and archival integration also passed [independent audit](AUDIT.md). No human peer-review or publication-priority claim.

- [Integrated proof](D9-INTEGRATED.md): 38 bracket, explicit 44 witness, immutably sourced sign-population assemblies, distinction between the two directions of the cut bounds, actual 14/27 signed/unsigned obstruction, direct lower and upper Davenport transfers for 31–33.
- [New short, self-contained proof](D10-FIVE-COUPLED-CUTS.md): a genuine 51-term single-zero spectrum in ten dimensions cannot have sign counts **12/39**, in either order. It uses a different weighting of actual pair deficits, a 12-coordinate kernel with two checks, and five simultaneous ordinary cuts of the *same* twelve minority points. No inherited D9 phase enumeration, no classification of extremizers and no D9/D10 checker is needed for this proof. Four ten-dimensional sign counts remain, and the 77-site D11 fold consequence is conditional on an actual loss-26 direction. The extremal value in either higher dimension is not settled.
- **Rendered, not just a recipe:** the nine ordered files `reader-01.md` through `reader-09.md` already contain the master manuscript and **64** fixed source chapters/audit reports. Concatenate them for a single source reader. Original locations and blob IDs are printed in each chapter. Their included mathematical precursor assemblies in turn reference their own archived subsidiary branches.
- [Object and stage ledger](d9-proof-lock.json) and [offline reader/driver](reproduce.cjs). [New arithmetic/physical-matching checker](check-width.cjs), [its expected results](width-results.json), [integration validation log](edition-validation.json).

## Reproduce without a network after obtaining the fixed checkout

Use an ordinary existing Git clone of `Destopirow/open-math-notes` containing commit `418ef5bc4857fc8402bb9335a36745d8b5543b71` (root tree `1bcb9dade4d0df611f4688a7a81a362d70e4fc80`), Git and Node 18+. No package installation. These commands are instructions for a reviewer, not a report that every historical checker was rerun in this round.

```sh
node check-width.cjs
node reproduce.cjs /path/to/open-math-notes --check
node reproduce.cjs /path/to/open-math-notes --book > D9-with-source-chapters.md
node reproduce.cjs /path/to/open-math-notes --dossier > D9-with-extended-appendix.md
node reproduce.cjs /path/to/open-math-notes --run 1:24
```

The default check resolves the pinned commit rather than HEAD, the 25 stage directories and every one of their 289 files (5,228,202 bytes), as well as 14 individually addressed introductory/qualifying chapters. A stock Node SHA-1 here is used solely to check the standard Git blob identifier; the full directory lists and sizes are checked as well. Stages 1–24 have the same verifier blob at their own first publication and at the integrated release. Stage 0 is an older multi-entry cut11 proof, not a twenty-fifth standardized verifier. The lock distinguishes each stage's release from the single integrated revision. Rolling README headlines may retain historical scoped statements; always read the named local lemma and its qualifier.

`--book` assembles this manuscript with the exact preliminary chapters and all 25 stage manuscripts plus their available main audit notes; `--dossier` additionally includes the over-inclusive historical textual appendices of the specified D9/related directories from that same checkout. For the exact mathematical inputs use the ledger, the chapter's internal case graph, and the original named subsidiary proofs. The complete frozen public repository supplies the bytes for referenced source checkers, fixtures and nonstandard audit workflows. The appendix is **not** an assertion that every historical exploration is used. Code, tables and original Markdown live at their normal paths, with no private repository input required by the public D9 stages.

Explicit `--run` rebuilds the 24 uniform author-stage outputs from the pinned source bytes in isolated temporary directories, comparing parsed JSON to the corresponding public records. A single stage or inclusive subrange can be selected, e.g. `--run 24`. It neither changes the clone nor needs its current worktree files. It is not a formal proof assistant: it does not independently prove the mathematical reductions and does not execute every earlier branch-specific JS/C++/Python audit. Stage 0 and sign-population precursor chapters list their own exact legacy replay instructions. The main stage readmes and independently audited source programs were already executed in their original rounds; this edition checks their archival joins rather than repeating all their searches.

**中文摘要。** 九维已证终局不变；本稿把带符号人口与几何切分、局部补谱与全局宽度、哪些有限引理须独立重播分开。十维 51 项新排除 12/39（含对调）：真反权缺陷只有 12 个单位；其二行校验迫出五个不交二点词，在同一少数色集上，两两与五重的实际切宽不相容。未排 0/51、3/48、6/45、9/42；十一维只得到真实 26 损失方向的约束，不声称数值提高。
