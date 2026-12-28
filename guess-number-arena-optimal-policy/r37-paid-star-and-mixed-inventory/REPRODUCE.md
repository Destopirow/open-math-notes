# Offline reproduction

Node ≥18, Python ≥3.9 (standard library), and a C++17 compiler. Work from this directory. The upstream subset is pinned and vendored; neither network nor contestant program is required. Commands use a new temporary build directory and do not append to the frozen outputs.

```sh
python3 reproduce.py verify       # MANIFEST; literal routes and trees; Python replay; projected controls
python3 star-check.py             # independent 656-spelling, 244-class, 1,360-child witness audit
python3 reproduce.py stock        # p329: ten-digit census, G/R joins, Y proof, goal-101 upper
python3 reproduce.py shells       # all 12 b4 real children behind both fixed fresh first words
python3 reproduce.py advice screen # paid-bit values and fresh transfer controls
python3 reproduce.py star         # transfer, six anchor prices, all 244 exact classes, unique cache
python3 reproduce.py all          # all numerical lanes plus manifest/physical verification
```

The two arguments on the fourth numerical lane must be separate, i.e. `python3 reproduce.py advice screen`. Add `PORTABLE=1` to use non-native compiler flags and the scalar lane emulation; the 484-million-word / 161-million-join censuses will be substantially slower. Original numerical runs used a Linux Dot Cloud CPU with AVX-512 support; native code is CPU-only and deterministic. Larger branch-bound runs can take minutes. Some GCC versions issue an ABI note for the aligned portable lane struct. Raw .out records may contain a legal unoptimized lower different from a comparison floor; the proof specifies which are exact, upper-only, or merely lower.

**Data dictionary.** records/raw.json maps original run filenames to text, preserving all physical policies and branch/census counters. `t-/g-/r-/ly-` correspond to fresh / charged green / charged red / charged L and Y on G04080 real answer y; `rs-` marks the R50468 experiment. ly rows give type, comparison floor, maximum certified upper after screening, number repriced, and optional strict winning policy (null in this experiment). A floor does not assert the L/Y class achieves that floor. `bitY-C` gives exact ordinary b3 returns on the two old-label fibers after reply Y. `p329-G/G88/R` cover the charged families; `yinv*` are the four inventory-class b3 returns. `final329-101` tightens the root; the unfinished goal 96 is intentionally absent. records/inventory.tsv stores reduced length, counts, histograms, caps and witnesses of the caps. records/lcs-audit.log covers a literal short recurrence cross-check, not a full independent large-scale optimum proof.

records/paid-neighbours.json stores the finite edit star’s attainable transfer lower scores and top projected trees. records/star.json lists mode, word, transfer lower, exact signed score, and correct/wrong/safe name counts. records/star-cache.jsonl records [dot-separated list of 0-based H129 indices, exact value, physical subtree] per unique b3 child. records/star-top.json materializes the best charged head. records/transfer.tsv is a distinct width-5 fresh screen, **not** a table of exact first values. records/result.json is the single competing-parent ledger. Output policies refer to representative names only to identify a genuine response cell; evaluators reject missing representatives, duplicate responses and overdrafts.

MANIFEST.json provides (path, byte length, Git blob SHA-1, SHA-256) for each file except itself. UPSTREAM.json separately pins all 28 vendored R36 files to their R36 manifest and public commit. The manifest's own blob/digest belong in the private freeze receipt. A researcher-side second implementation does not replace parent independent audit.
