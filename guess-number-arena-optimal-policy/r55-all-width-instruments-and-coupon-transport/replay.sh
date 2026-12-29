#!/bin/sh
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
cd "$ROOT"
D=$(mktemp -d)
trap 'rm -rf "$D"' EXIT HUP INT TERM
export PYTHONDONTWRITEBYTECODE=1 LC_ALL=C
for p in red green audit_red coupon meet horizon; do c++ -O3 -std=c++17 src/"$p".cpp -o "$D/$p"; done
"$D/red" "$D/red.tsv" > "$D/red.txt"
"$D/audit_red" "$D/red.tsv" > "$D/audit-red.txt"
"$D/green" "$D/green.tsv" > "$D/green.txt"
python3 src/dom.py "$D/green.tsv" "$D/dom.json" > "$D/dom.log"
python3 src/audit.py "$D/dom.json" "$D/audit.txt"
"$D/coupon" "$D/coupon.tsv" > "$D/coupon.txt"
for scope in mixed all; do
 node src/synth.cjs list "$D/$scope.nodes" "$scope"
 "$D/meet" "$D/$scope.nodes" "$D/$scope.tsv" > "$D/$scope-search.txt"
 node src/synth.cjs emit "$D/$scope.tsv" "$D/$scope" "$scope"
done
"$D/meet" "$D/all.nodes" "$D/guard.tsv" guard > "$D/guard-search.txt"
node src/synth.cjs emit "$D/guard.tsv" "$D/guard" all
node src/rotate.cjs "$D/all.plan.json" "$D/route" all
node src/shadow.cjs "$D/all.plan.json" "$D/shadow" inputs/ideal.plan.json
cmp "$D/route.plan.json" "$D/all.plan.json"
cmp "$D/shadow.plan.json" "$D/all.plan.json"
node src/beacon.cjs "$D/all.plan.json" "$D/beacon" inputs/ideal.plan.json
python3 src/beacon_verify.py "$D" "$D/beacon-audit.txt"
"$D/horizon" "$D/all.nodes" "$D/horizon.tsv" > "$D/horizon-search.txt"
node src/synth.cjs emit "$D/horizon.tsv" "$D/horizon" all
python3 src/value.py "$D" inputs/r54-signed.json inputs/alt-glue.plan.json "$D/value.json"
for f in cert/*; do cmp "$f" "$D/${f##*/}"; done
echo "Author cold replay: $(ls cert | wc -l) certificate files match byte-for-byte; two redundant full plan controls exactly equal all.plan.json."
