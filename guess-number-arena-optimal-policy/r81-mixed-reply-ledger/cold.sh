#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"; base="$PWD"; export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
mkdir -p work/prior work/runner/work
tar -xzf inputs/R80-AUDIT.tar.gz -C work/prior
(cd work/prior; sha256sum -c MANIFEST.sha256 >/dev/null)
cp -r work/prior/inputs work/prior/cert work/runner/
cp cert/{branch-dual-1.json,branch-dual-2.json,local-04.json} work/runner/cert/
cd work/runner
export PYTHONPATH="$base/src:$base/work/prior/src"
cp inputs/parent4 "$base/inputs/more.tsv" work/
python3 "$base/src/audit81.py" seed
for n in price81 low81 last81; do g++ -O3 -std=c++17 -I"$base/work/prior/src" "$base/src/$n.cpp" -o "work/$n"; done
g++ -O3 -std=c++17 -I"$base/work/prior/src" "$base/work/prior/src/mkhigh.cpp" -o work/mkhigh
work/mkhigh > work/high.log
for a in 140:0 140:1 140:10 140:11 14020:1; do op=${a%:*}; j=${a#*:}; f="low-$op-$j"; work/low81 "$op" "$j" > "work/$f.log"; cmp "work/$f.tsv" "$base/cert/$f.tsv"; done
for a in 140:0 14020:1; do op=${a%:*}; j=${a#*:}; f="refined-$op-$j.tsv"; cut -d' ' -f1 "$base/cert/$f" | work/last81 "$op" "$j" >"work/$f"; cmp "work/$f" "$base/cert/$f"; done
work/price81 140 < work/req > work/ref-140.tsv 2>work/price.log
cmp work/ref-140.tsv "$base/cert/ref-140.tsv"
sed -n '2p' work/req | work/price81 14020 1 >work/blocked35.tsv 2>work/block.log
python3 "$base/src/audit81.py" verify | tee work/R81-audit.log
if [[ -f "$base/EXPECTED.sha256" ]]; then sha256sum -c "$base/EXPECTED.sha256"; fi
