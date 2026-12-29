# Offline reproduction

Extract AUDIT.tar.gz into an empty directory. From its root, SHA-check and replay (Python 3.10+, C++20 GCC; standard libraries, x86-64 POPCNT/BMI2; no network or third-party code):

    sha256sum -c MANIFEST.sha256
    bash cold.sh signatures
    bash cold.sh full

The signatures pass regenerates both complete C12 trees and signed ledgers using the frozen local constructions, then uses a separately written literal interpreter (Python LIS, direct substring membership) to replay the four 7,329-name signed ledgers, both 375 alternate trees, native tariff anchors, LCS diameter and pad-9/edge-run checks. It is **author-side cross-checking**, not an independent reviewer. The full pass starts in a new temporary directory, regenerates the actual posterior, both 705,440-raw fresh catalogs and R62's pinned WLOOK file, all root and secondary paid scans, the 258-action cut, all five exact fixed roots and the signed deployed strategies. It compares the 12 selected certificates byte for byte. The physical packages are static JSON policies; fast build artifacts, random logs and generated huge catalogs are not required.

Mapping: src/prep.py + setup.py + rules.py produce the exact target set and seed words; choose.py verifies equality of inherited D-bin and identified C-tail counts; redscan/greenpass/paidfirst cover all paid roots; stage.cpp evaluates true V2 and witnesses/bounds for fresh-first V3, supplies real static candidate witnesses and permissive paid upper for V4; cell.cpp refines native second reads using numeric cuts and literal named pricing; frontier.cpp closes all 258 candidate firsts at the stated target; transport.py installs and signs; direct.py is a separate literal cross-check; conclude.py replaces bins (never adds bins) and assembles bounds. genval/flow/wlook etc. are the pinned upstream upper calculators. A timed-out heuristic search is not required and contributes no bound.

Certificate formats:
- GREEN.txt G = cut, left/right half counts, maximum coarse price, stragglers at 146. RED.txt H = middle digit, unique left/right, joins; T = joined, fully colored, survivors, floor, coarse maximum. PAID.txt D = mode/upper/count on survivors; T = all stragglers, distinct named fibers, remaining cases at the cutoff and diagnostics. Its trailing 0 is not a paid-value lower bound.
- focus.txt C = root mode/word, representative, child size, initial feasible, fresh-case upper (or larger verified bank lower), diameter, LCS paid cap, feasible after GREEN/RED searches, final upper, RED joins and fully priced candidates. Cached equal (subset,stock) cells are not output twice. T gives lower, upper and complete static tree (null means optimal direct submission or safe zero).
- frontier.txt T = mode, word, inherited upper, initial projected upper at the time the root was visited, number of new fully priced cells, actual lower, final capped upper; C records required cell/stock masks, exact mode bounds and scan counts. E = 258, 163, 56, 1021. A cached projection must match its inventory. General V5 is bracketed, not exact.
- native.json signed old/new denominator-weighted ledgers plus changed names and repriced whole-continuation trials. cert/conclusion.json contains the only advertised global and parent inequalities. B alternate reward 742 and unrestricted cap 826 must not be confused.
