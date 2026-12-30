#!/usr/bin/env bash
set -euo pipefail
here=$(cd -- "$(dirname -- "$0")" && pwd); root=$(cd "$here/.." && pwd)
out=$(mktemp -d "${TMPDIR:-/tmp}/r73-search-XXXXXXXX"); echo "$out"
cp -r "$root/src" "$root/inputs" "$out"/; cd "$out"; mkdir -p work cert; cp "$here"/menu/* src/
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
for k in alias expand mono; do g++ -O3 -std=c++20 "src/$k.cpp" -o "work/$k"; done
python3 src/plan.py >cert/sites.log; work/alias >cert/alias.log
python3 src/more.py >cert/more.log; cp cert/A.1.json inputs/candidate-all-positive.json
python3 src/monoprep.py >cert/mono-sites.log; work/mono >work/mono.log; python3 src/mono.py >cert/mono.log
cmp work/mono-1.json inputs/positive375.json
cat cert/more.log cert/mono.log
echo 'PASS optional discovery'

