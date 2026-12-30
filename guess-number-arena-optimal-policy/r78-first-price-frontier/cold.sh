#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
test ! -e work/exactP.tsv && test ! -e work/exact4.tsv
mkdir -p work cert
sha256sum -c PINS.sha256
cp inputs/parent4 work/parent4
for s in high screen paid rough low4 target witness aliases; do g++ -std=c++20 -O3 -march=native src/"$s".cpp -o work/"$s"; done
work/high > cert/high.log
work/screen > cert/screen.log
work/paid > cert/paid.log
work/rough > cert/rough.log
python3 src/need4.py > cert/need4.log
work/low4 > cert/low4a.log
cp work/low4.tsv work/low4a.tsv
awk '$1==99{print $1,$2,40,$5,$6,$7}' work/rough.tsv >work/target-delete.tsv
work/target > cert/target-b.log
cp work/target-delete-out.tsv work/deletion-b.tsv
awk '$1==77||$1==78||$1==79{print $1,$2,$3,$4,$11,$12,$13,$5,$6,$7} $1==99{print $1,$2,$3,$4,40,40,40,$5,$6,$7}' work/rough.tsv >work/need4.tsv
work/low4 >cert/low4b.log
cp work/low4.tsv work/low4b.tsv
python3 src/genc.py >cert/genc.log
cp work/target-c.tsv work/target-delete.tsv
cp work/need4c.tsv work/need4.tsv
work/target >cert/target-c.log
work/low4 >cert/low4c.log
cp work/target-delete-out.tsv work/deletion-c.tsv
cp work/low4.tsv work/low4c.tsv
python3 src/gend.py >cert/gend.log
cp work/target-d.tsv work/target-delete.tsv
cp work/need4d.tsv work/need4.tsv
work/target >cert/target-d.log
work/low4 >cert/low4d.log
cp work/target-delete-out.tsv work/deletion-d.tsv
cp work/low4.tsv work/low4d.tsv
python3 src/final.py >cert/final.log
work/aliases >cert/aliases.log
work/witness >cert/witness.log
python3 src/literal.py >cert/literal.log
bash collect.sh
sha256sum -c OUTPUTS.sha256
echo 'R78 exhaustive replay complete'

