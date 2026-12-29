#!/usr/bin/env bash
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd); t=$(mktemp -d); trap 'rm -rf "$t"' EXIT; cd "$t"; cp -r "$root"/{src,inputs} .; mkdir work cert
python3 src/prep.py; python3 src/jobs.py; tag=split0
for j in 'genval genval' 'wgreenmain wgreen' 'wred wred' 'wlook wlook';do set -- $j; g++ -O3 -std=c++20 -march=native src/$1.cpp -o work/$2;done
work/genval work/$tag.txt >work/$tag.wt
work/wgreen work/$tag.txt work/$tag.wt >cert/$tag.wgreen
work/wred work/$tag.txt work/$tag.wt >cert/$tag.wred
work/wlook work/$tag.txt $tag 159 >cert/$tag.wlook
for f in cert/*;do cmp "$f" "$root/row0/${f##*/}";done
echo "all three row-0 receipts reproduced"
