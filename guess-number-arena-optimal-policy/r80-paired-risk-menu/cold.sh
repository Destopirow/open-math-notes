#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
mkdir -p work
cp inputs/parent4 inputs/more.tsv work/
for n in mkhigh low45 localpaid paid45 pairs oracle; do g++ -std=c++17 -O3 "src/$n.cpp" -o "work/$n"; done
work/mkhigh > work/high.log
work/low45 > work/low45.log
work/localpaid < inputs/refine-masks.txt > work/refined.tsv
cmp work/refined.tsv cert/refined.tsv
work/paid45 > work/paid45.log
cmp work/paid45-menu.tsv cert/paid45-menu.tsv
work/pairs > work/pairs.log 2> work/pairs-progress.log
cmp work/graph.tsv cert/graph.tsv
python3 src/requests.py > work/queries.tsv
work/oracle restrict < work/queries.tsv > work/support.tsv 2>work/oracle.log
python3 src/audit80.py | tee work/audit.log

sha256sum -c EXPECTED.sha256
