# Offline reproduction

From this directory, use Python 3.10+, Node 18+, and a C++17 compiler (GCC recommended). No package install, download, live arena or contestant program. Run the following commands:

    python3 reproduce.py verify
    python3 reproduce.py factor
    python3 reproduce.py short
    python3 reproduce.py siblings
    python3 reproduce.py seven
    python3 reproduce.py menus
    python3 reproduce.py all

The quick verify command checks the manifest, immutable predecessor bytes, compressed and individual raw evidence hashes, regenerates the physical state lists and replays the awarded policies, menu-subset witnesses, tests of forced incumbent retention, and the final signed global ledger. The full command additionally rebuilds each numerical lane. Set JOBS=1 for sequential processing and PORTABLE=1 to omit -march=native. Floating-point approximations and external solvers are not used. Outputs are recorded in work/; the 45 raw records in the evidence bundle, not stale work files, are the canonical comparison. Numerical subcommands which use exceptional paid cuts should be accompanied by the factor lane; all runs them in dependency order. The proof also uses the pre-existing, audited R38 width-six maximum (including all its paid and fresh continuation scores); see that pinned release to rerun its original stage.

- factor: enumerates nine-place red exception covers and rank distributions, proves non-separation in three price-sensitive states, and regenerates the general root paid allocation bound.
- short: all short first widths, the saved fresh six, conditioned allocation and exact winning scores; every priced row has a literal policy.
- siblings: unrestricted mixed-stock Bellman/collision bounds for 16 real additional sites; the other 21 immediate caps and 2 large sites are checked separately.
- seven: three exhaustive seven-digit first families. All numerical candidate classes, physical multiplicities and actual bin masks are included. Class representatives have code 10 times the zero-padded word as an integer plus the output mode (0 yellow, 1 LCS, 2 red, 3.. green cuts 1..). Restore the digit width when reading leading zeros.
- menus: all six-digit first-family classes on the original parent are projected on each observed branch of the fixed short head. All nonempty subset envelopes, attaining real policies and the retain-an-optimal-singleton comparison are reproduced. The branch-bit order is first appearance in the literal target list. Target masks in raw outputs are 64-bit integers, not JavaScript floats.

Evidence encoding: concatenate the individually base64-decoded pieces in records/evidence-index.json order, decompress gzip, read the resulting UTF-8 JSON map from filename to text. SHA-256 for each raw file appears in the index. The author manifest covers all package files except itself.
