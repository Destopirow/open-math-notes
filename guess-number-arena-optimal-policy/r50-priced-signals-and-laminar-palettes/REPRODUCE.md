# Reproduction

Run from a clean directory with Python 3, NumPy, Node.js and g++ (C++17, x86-64 SSE2). No network, external solver, contestant program or API is required. All commands operate on the supplied files and write only to work/. Leading-zero spellings in the green tables are obtained by padding the integer column to the width.

    python3 reproduce.py verify
    python3 reproduce.py upper
    python3 reproduce.py advice
    python3 reproduce.py portfolio
    python3 reproduce.py all

The upper phase reconstructs the target universe, derives exact-rational prefix-support lines, fully evaluates five joint positional tables, and rebuilds all LCS exclusions including the 13 exceptional shapes. An independent NumPy implementation directly prices all 110 stored joint argmax spellings and all ten width-1/2 grids. The advice phase reconstitutes the six-credit R49 tree, builds its optimal two-type tables, traces one globally consistent coloring at each size 1–21, checks against brute force on small trees and independently runs the installed, new mixed and 16-context witnesses. The portfolio phase deterministically rebuilds the mixed-tree witness from the R49 alternative/reference trees; the simpler literal payoff checker suffices to verify its lower bound. All reported cert outputs are compared byte-for-byte, including the regenerated mixed tree. The heuristic discovery of a good 16-context assignment is not a claim of optimality and need not be rerun to verify it. The checked full label file is indexed in the exact inputs/names.json order. Do not submit this code to a contest or confuse it with anyone's competitor implementation.
