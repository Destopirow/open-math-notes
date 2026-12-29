#!/bin/sh
set -eu
cd "$(dirname "$0")"
D=$(mktemp -d)
trap 'rm -rf "$D"' EXIT HUP INT TERM
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
c++ -O3 -std=c++17 src/coupon.cpp -o "$D/coupon"
"$D/coupon" "$D/alt-coupon.tsv" 80655431 > "$D/alt-coupon.txt"
"$D/coupon" "$D/base.tsv" 80655437 > "$D/base.txt"
cmp "$D/base.tsv" cert/coupon.tsv
cmp "$D/base.txt" cert/coupon.txt
python3 src/composite.py "$D/base.tsv" "$D/alt-coupon.tsv" cert/horizon.plan.json "$D/composite.json"
python3 src/deficit.py cert/horizon.plan.json "$D/deficit.json"
for f in extra/*; do cmp "$f" "$D/${f##*/}"; done
echo "Author extra cold replay: $(ls extra | wc -l) certificates match."
