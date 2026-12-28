# Reproduction
Use Node.js 24 (standard library only) in the root of this directory. No network, player program, external solver, credentials or installation is needed.
```sh
node verify.cjs all
```
Or run the independent lanes `base`, `fixture`, `paid`, `fresh`, `charts` as the sole argument. The paid half-word census is the largest exhaustive loop (77.6 million compatible width-nine red half-vector pairs); allow it to complete. The fresh lane verifies the local paid tariffs before using them and recomputes the thresholded physical first-action census. `base` re-enumerates all original words, validates the source and transported 47 games, and prices all four *complete* old and new policies. `fixture` checks the optimized short bank against literal responses on a small all-word fixture and samples the named 47 kernel. `charts` recreates the finite candidate closure, replays alternate charts and checks the real mixing table. The fixed candidate trees suffice for the lower: there is no need to rerun a heuristic design process to establish their scores.

`records/game47.json` holds the target names and directly playable physical trees. A node is [tag,word,children], with each child keyed by one actual member of that observed answer. A missing child invokes the best legal terminal/zero policy; no hidden label is read. Tags: 137 yellow/inventory, 138 LCS, 139 red/substring, green 128+cut with the one-digit special case 128. `basis/pins.json` pins the R32 inputs (including prior policies); `MANIFEST.json` lists every other packet file's byte length, Git blob and SHA-256. Scores use signed integer numerators; only the global bracket has denominator 10!. 

Independent replay (Python 3; C++17 compiler):
```sh
python3 ROOT-INDEPENDENT.py
python3 -c "import json; print('\n'.join(json.load(open('records/game47.json'))['C']))" > /tmp/targets47.txt
g++ -O3 -std=c++17 ROOT-QUERY-CENSUS.cpp -o /tmp/root-query-census
/tmp/root-query-census < /tmp/targets47.txt
```
The independent literal query census covers all widths 1–5 and computes the independent red vector-pair counts for widths 6–9. The upper-bound recursion, named cut enumeration, and long-word spelling cover were fully rerun with the original standard-library kernels, not independently reimplemented in their entirety. See the audit.
