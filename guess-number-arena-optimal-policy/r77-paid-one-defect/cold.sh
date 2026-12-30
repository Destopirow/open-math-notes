#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C
cd "$(dirname "$0")"
sha256sum -c PINS.sha256
mkdir -p work cert
python3 src/parentboard.py
python3 src/adapt.py
for s in r77-paid r77-lcs front lookup14 deletion-check fair; do
  g++ -O3 -std=c++20 -march=native "src/$s.cpp" -o "work/$s-bin"
done
work/r77-lcs-bin >cert/lcs.log
work/r77-paid-bin >cert/paid.log
gzip -n -9 -c work/r77-root.tsv >cert/root-screen-ledger.tsv.gz
cp work/r77-survive.tsv cert/first-survivors.tsv
work/front-bin >cert/front.log
work/lookup14-bin >cert/lookup14.log
work/deletion-check-bin >cert/deletion-check.log
python3 src/refine.py >cert/refine.log
python3 src/toy77.py >cert/toy.log
python3 src/replay.py >cert/replay.log
python3 src/deploy.py >cert/deploy.log
python3 src/winning.py >cert/winning.log
python3 src/physical.py >cert/physical.log
work/fair-bin >cert/fair.log
python3 src/fairlp.py >cert/fairlp.log
sha256sum -c OUTPUTS.sha256
echo 'R77 cold verification complete.'
