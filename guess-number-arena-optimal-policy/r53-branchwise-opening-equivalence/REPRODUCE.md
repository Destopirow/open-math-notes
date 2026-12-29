# Reproduce

Run from this packet's root, with Python 3.10+ and NumPy, C++17, Node.js and a POSIX shell. The supplied inputs are the predecessor authors' inert name list, native tree data, and predecessor authors' scoring code. No contestant program is present or run.

    sha256sum -c MANIFEST.sha256
    sh replay.sh

The single command creates a new temporary directory, recompiles both C++ programs, enumerates all legal names including the empty name, materializes the 15 nonempty six-support types, and regenerates every file in cert/. It requires no network or source modification. Allow a few minutes and roughly one GB of RAM. It fails unless the byte-for-byte certificates match. For a shorter audit:

    python src/check-witness.py cert
    c++ -O2 -std=c++17 src/menu-check.cpp -o /tmp/r53-menu-check
    /tmp/r53-menu-check | diff - cert/menu-independent.txt
    node src/opening-signed.cjs cert/opening-policy.json
    node src/native-transport.cjs

The first checks all per-reply bijections as independent frozensets; the second recomputes the all-width negative counts using full name multiplicities; the last two are independent native examples. src/fullgroup.py 2 OUT separately verifies the 7,329-name width-2 group using exact multiset tuples and containment by bitsets. C++ upper bounds use collision-harmless compressed color invariants; SHA-256 is for artifact identity only, not for the mathematical separation. No graph-isomorphism external solver is required.

Instrument audit order: src/worlds.py → src/flag.cpp → src/atlas.py (24 green cells plus parent), src/yatlas.py (all ten yellow replies and root), src/toptypes.py → src/yatlas.py ... types (15 nonempty top types). For a single upper run: generate worlds in a temporary directory and run the compiled flag as `flag /path/to/parent.txt YLRG`, then with trailing `0` to individually mark the first lexicographic target. The flag program writes its labels to its current directory; use a scratch directory. The sum of the ten first-reply masses is 10!. Generated world text files/labels, compiler binaries, and temporary process logs are not frozen in this packet.
