#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
D=$(cd "$(dirname "$0")" && pwd)
T=$(mktemp -d)
trap 'rm -rf "$T"' EXIT
cd "$T"; mkdir cert work
cp -r "$D/src" "$D/pins" .; cp "$D/PINS.tsv" .; cp "$D/cert/refine-input.txt" cert/; cp pins/parent4 work/
python3 src/site.py >cert/site-summary.log
for p in screen global transport capacity cover refine;do g++ -O3 -std=c++17 src/$p.cpp -o work/$p;done
g++ -O3 -std=c++17 src/inherited/mkhigh.cpp -o work/mkhigh
work/screen >cert/screen.log 2>cert/screen-summary.log
work/global >cert/global.tsv 2>cert/global.log
work/transport >cert/transport.tsv 2>cert/transport-summary.log
work/mkhigh >cert/high.log
work/capacity >cert/capacity.tsv
work/cover >cert/cover.tsv 2>cert/cover.log
work/refine <cert/refine-input.txt >cert/refine.tsv
python3 src/witness.py >cert/witness.log
python3 src/check.py >cert/check.log
for f in "$D"/cert/*;do cmp "$f" "cert/${f##*/}";done
echo "Cold replay: $(ls cert|wc -l) certificate files byte-identical."
