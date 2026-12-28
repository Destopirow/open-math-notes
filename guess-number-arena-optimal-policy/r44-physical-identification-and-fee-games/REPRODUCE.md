# Offline reproduction

Use Linux x86-64 (little-endian, 32-bit int), a C++17 g++, Python 3.10+ standard library and Node.js. From this packet, with no generated work or output:
```sh
python3 reproduce.py verify
JOBS=3 RUNJOBS=2 python3 -u reproduce.py all
python3 reproduce.py checkfull
```
No network, external model, LP library, GPU or account required; allow disk space for generated native banks. For less load set RUNJOBS=1; PORTABLE=1 omits -march=native. Compile/command stderr and intermediate banks are retained under work/ and output/. The all run signs the full universe, rebuilds every large physical bank (including the billion-word padded LCS census), one-step complexes and greedy restrictions, reruns exact rational minimax checking and all 72 adaptive guaranteed-payoff thresholds, checks the three fixed heads and the two lowered whole gates. The quick mode replays the full native route and signs and verifies rational primal/dual policies from stored bitmaps; it does not by itself regenerate the bitmaps or establish upper-bound exhaustiveness.

Counts/hashes refer to canonical class rows after quotienting, not interchangeable counts of physical spellings. Fresh inventory uses bit w at width w, opposite of native used-mask M. In human prose cuts mean number of positions to the left. In local code m=0/1/2 means yellow/LCS/red; m=cut+2 means green. Native green k=128+cut (so k=133 is cut five), red k=139. Widths retain leading zeroes.

The optional src/discover-lp.py explores for small certificate supports with scipy/numpy; this is NOT part of the proof or an installation dependency. Its decimal optimization is replaced by src/facts.py checking all competitors and explicit exact fractions. UPSTREAM.json lists copied donor files; MANIFEST.json hashes each frozen file except itself.

The supplemental red-tail cutoff proofs default to two CPU workers (set REDJOBS=1 for a serial machine). Large weighted child banks stay local and are not uploaded. The author also ran independent heavy stages of the clean reconstruction concurrently; a speculative shortlist is accepted only if the complete regenerated preceding gate names it exactly, including every row and its preceding ceiling.
