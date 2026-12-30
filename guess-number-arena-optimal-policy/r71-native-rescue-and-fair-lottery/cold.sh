#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
P=$(cd "$(dirname "$0")" && pwd); (cd "$P"; sha256sum -c MANIFEST.sha256 >/dev/null)
R=$(mktemp -d "${TMPDIR:-/tmp}/r71-cold-XXXXXXXX"); echo "cold work: $R";cd "$R";cp -r "$P/src" "$P/inputs" .;mkdir work cert
python3 src/prep.py >cert/paths.log
for p in rescue obstruct coverage twinred front lottery deadline;do g++ -std=c++20 -O3 -mpopcnt src/$p.cpp -o work/$p;done
work/obstruct >cert/obstruction.log
for i in 0 1 2 3 4 5;do work/rescue $i >cert/r$i;done
work/twinred >cert/twinred.log
for i in 0 1;do work/front $i >cert/f$i;done
work/coverage >cert/coverage.log;work/lottery >cert/lottery.log;work/deadline >cert/deadline2.log
python3 src/sign.py >cert/sign.log
for f in "$P"/cert/*;do cmp "$f" "cert/$(basename "$f")";done
cat cert/sign.log;echo 'PASS R71'
