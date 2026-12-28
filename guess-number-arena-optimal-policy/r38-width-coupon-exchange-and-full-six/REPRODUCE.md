# Offline reproduction

Requirements: Linux or comparable environment, Python 3.10+, Node 18+, C++17 compiler. Use a temporary directory on a computer with sufficient CPU/RAM. No dependencies to download, network, live arena, login, contestant submissions, or GPU. Run commands from the release directory.

    python3 reproduce.py verify
    python3 reproduce.py sites
    python3 reproduce.py family
    python3 reproduce.py aliases
    python3 reproduce.py topology
    python3 reproduce.py all

The first command checks the author manifest, validates all pinned local bytes, unpacks and checks the 494 raw text records, reconstructs the 986,410 possible targets, runs literal signed checks for the cached policies, and evaluates the three complete old/intermediate/final fixed-shape Bellman tables against their cached partition domains. The numerical commands regenerate their own lanes before replay. The complete command covers all lanes from scratch. Set PORTABLE=1 to omit the native CPU build flag. The original numerical runs used GCC on Linux; sorted witnesses and raw diagnostic counters are compared exactly, so a different standard library's treatment of ties may require independent semantic comparison.

- **sites**: the R37 C++ exact kernel, a separately regenerated coupon-pruned variant and an independent literal small-width-six scanner. For each of 151 genuinely computed ordinary sites it compares both witnessed bounds and raw output. Direct caps cover 277 others; the eight-name wide-stock case covers one. The inherited masks are not confused with fresh widths above five.
- **family**: all physical six-digit words of four types (five cuts for green); both weighted allocation screens, exact target-mask lists, the fresh-first/ideal-paid upper, real subtree lower, then 12 full numerical child returns still needed for competitive classes. The 48 red-only pilot used threshold 169 and the later all-mode run used its exhibited 173, so their survivor counts differ. These are not cumulative gains. All-mode outputs include code = 10 × six-digit word-as-integer + class index; the class order is Y,L,R,G/c1,..,G/c5. Pad word integers to six digits. The 64-bit masks for 48/49 targets must be parsed as integers, not rounded doubles.
- **aliases**: the exact thirteen-name width 4/5 comparison and complete two-digit versus three-digit three-way comparison (no extra observation; fixed word with parent reply; adaptive word chosen by that reply).
- **topology**: complete <=5-width physical matching plus actual wide witnesses and an optimistic unknown-width relaxation over all old, intermediate and final trees.
- **Evidence format:** concatenate the individually base64-decoded evidence pieces in evidence-index.json order, then gzip-decompress the single stream and parse the UTF-8 JSON object. Its values are plain text records. Each has its own SHA-256; the concatenation and uncompressed payload have separate hashes. Key prefixes sites/, pruned/, and ref49/ are numerical lane outputs, not missing source files. Readable reports/physical winners are separate in records/ and plans/. MANIFEST.json lists all author files except itself.
