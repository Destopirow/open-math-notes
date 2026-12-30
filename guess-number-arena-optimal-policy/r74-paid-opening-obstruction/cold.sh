#!/usr/bin/env bash
set -euo pipefail
base=$(cd "$(dirname "$0")" && pwd)
(cd "$base" && sha256sum --check MANIFEST.sha256)
d=$(mktemp -d)
trap 'rm -rf -- "$d"' EXIT
cd "$d"
cp -a "$base/src" "$base/inputs" "$base/cert" .
mkdir work
export PYTHONDONTWRITEBYTECODE=1 LC_ALL=C
python3 src/verify.py >work/literal.log
cmp work/literal.log cert/literal.log
cmp work/A.guaranteed.json cert/A.guaranteed.json
g++ -O3 -std=c++20 -march=native src/proof.cpp -o work/proof
work/proof >work/proof.log
cmp work/proof.log cert/proof.log
gzip -dc cert/hard-cells.tsv.gz | cmp - work/hard-cells.tsv
g++ -O3 -std=c++20 -march=native src/lcs.cpp -o work/lcs
work/lcs >work/lcs.log
cmp work/lcs.log cert/lcs.log
python3 src/check-cells.py >work/cells.log
cmp work/cells.log cert/cells.log
echo 'Cold OK: physical entry, 3 incumbents, 375/whole-A graft, stock capacity, high paid bank, all four paid channels, all 13,203 literal bad-cell rows, fixed 24/20 witnesses.'
