#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p work
python3 src/jobs.py >/dev/null
g++ -O3 -march=native -std=c++17 src/trainwide.cpp -o work/trainwide
g++ -O3 -std=c++17 src/trainbank.cpp -o work/trainbank
for n in 129 69 77 59 48; do f=(work/n"$n"-*.job); work/trainwide "$f" 1800 37560 1 > "$f.train"; done
f=(work/n33-*.job);work/trainbank "$f" "$f.train"
python3 src/checktrain.py
