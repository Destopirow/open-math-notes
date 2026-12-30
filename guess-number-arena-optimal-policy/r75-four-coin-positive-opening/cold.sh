#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
if test -e work; then echo "Use a fresh unpack directory; work already exists" >&2; exit 2; fi
export PYTHONDONTWRITEBYTECODE=1 LC_ALL=C
mkdir -p work/extra
python3 src/prep.py > work/prep.log
cp patches/patch-*.json work/
cp patches/extra/patch-*.json work/extra/
python3 src/graft.py > work/graft.log
for t in high screen paid tight oracle finalpaid emit aliases auditcells; do
 g++ -std=c++17 -O3 -march=native "src/$t.cpp" -o "work/$t"
done
for t in high screen paid tight oracle; do "work/$t" > "work/$t.log"; done
work/finalpaid > work/opt-paid.log
work/emit > work/emit.log
python3 src/assemble.py > work/assembly.log
work/aliases > work/aliases.log
work/auditcells > work/auditcells.log
python3 src/check.py > work/check.log
sha256sum -c cert/GENERATED.sha256
for file in cert/*.log; do cmp "$file" "work/${file##*/}"; done
cat work/auditcells.log work/check.log
