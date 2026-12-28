# Offline reproduction

Python 3.9+, Node 18+, GNU C++17. Copy the whole frozen directory. No external libraries, network fetch, contestant code or service credentials required.

    python3 reproduce.py verify
    JOBS=3 python3 -u reproduce.py all

**verify** checks the file manifest and 17 predecessor Git blobs; unpacks and checks all 35 raw receipts; regenerates the three named posteriors; checks gate counts, physical multiplicities and ranks; independently recounts all wide paid red exceptional completions via transfer DP; installs the focused witness onto the feasible candidate; rebuilds the whole-universe path ledger; signs all four old and all four resulting eight-credit policies; and verifies the nine exact fixed-head sibling values. It does not rerun exhaustive enumeration.

**all** also compiles eight programs and regenerates 15 complete fresh root censuses, their recursive conditioned prices, three paid-wide scans, strict symmetry singleton witnesses, fixed-head branch upper bounds, all 30 convolution caps per parent with separate light/heavy arithmetic, the exhaustive 16-name paid certificate, and 2904 independent literal action tests per posterior (891528 target-action comparisons across all three). The test cases include every action through width two and seeded cases of every width through nine. Every raw enumerator output is compared to its original bytes. Set PORTABLE=1 to omit -march=native and JOBS=1 to limit concurrency; small differences across implementation-specific unordered-container order or compilers can be diagnosed from individual receipts. Allow several GiB RAM and several minutes to tens of minutes on another machine. The focused transducer is run alone. No hidden cut file is used. Delete only the generated work/ between runs if desired.

**Raw evidence:** decode each records/evidence-*.b64 separately, concatenate fragments in records/evidence.json order, gunzip and parse the map {scratch filename: UTF-8 stdout/stderr}. gY-W.out has exhaustive per-mode rank, number of shape types, maximum relaxation and physical counts, followed by a cap histogram and all qualifying named representatives. muY.out prices all gate rows recursively. pY.out includes rank→price rows, widthwise R/G/Y/L bounds, and per-rank counted vs skipped red multiplicities. shY.out independently reproduces rate rows. hdY.out gives the upper for each reply of the installed starting question; focus.out and focus.log replace exactly one of those upper rows. The earlier 1507 candidate and its final installed replacement are saved under plans/; only the latter is booked. Leading-zero query words are always left-padded to their specified width.

For a direct subcase after `all`:

    work/focus < work/focus.in
    work/paid work/rank21.txt 219 < work/s21.in
    work/shape work/rank21.txt < work/s21.in

Files in up/ are static mathematical inputs, never edited by the reproduction.
