#!/bin/sh
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
cd "$ROOT"
D=$(mktemp -d)
trap 'rm -rf "$D"' EXIT HUP INT TERM
export PYTHONDONTWRITEBYTECODE=1 SMALL_ONLY=30 LC_ALL=C
c++ -std=c++17 -O3 src/census.cpp -o "$D/census"
"$D/census" "$D/candidates.tsv" > "$D/census.txt"
python3 src/dom.py "$D/candidates.tsv" "$D/dom.json" > "$D/dom.log"
python3 src/piece.py "$D/piece.json"
python3 src/audit.py "$D/dom.json" "$D/piece.json" "$D/audit.txt"
c++ -std=c++17 -O3 src/last.cpp -o "$D/last"
"$D/last" "$D/candidates.tsv" "$D/last.tsv"
for p in base alt; do
 case "$p" in base) q=80655437;; alt) q=80655431;; esac
 node src/palette.cjs "$q" "$D/$p"
 node src/compile.cjs "$q" "$D/$p.plan.json" "$D/$p-compiled"
 node src/refine.cjs "$q" "$D/$p.plan.json" "$D/$p-refine"
 node src/splice.cjs "$q" "$D/$p-refine.plan.json" "$D/$p-splice"
 node src/glue.cjs "$q" "$D/$p-splice.plan.json" "$D/$p-glue"
done
python3 src/signed.py "$D/last.tsv" "$D/base-glue.plan.json" "$D/alt-glue.plan.json" "$D/signed.json"
for f in cert/*; do cmp "$f" "$D/${f##*/}"; done
printf 'Author cold replay: %s certificate files regenerated and matched.\n' "$(ls cert|wc -l)"
