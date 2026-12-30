#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"; base=$PWD; B=$base/inputs/base;export PYTHONPATH="$base/src:$B/src" LC_ALL=C PYTHONDONTWRITEBYTECODE=1
python3 - <<'PY'
from pathlib import Path as P
import hashlib
rows=P('PINS.tsv').read_text().splitlines()
for row in rows:
 p,ref,sha,src=row.split('\t');b=P(p).read_bytes();assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==sha
print('verified source pins',len(rows))
PY
mkdir -p work/runner/work; cd work/runner; cp -r "$B"/{inputs,cert} .; cp inputs/{parent4,more.tsv} work/
for n in mkhigh low81 last81 price81; do g++ -std=c++17 -O3 -I"$B/src" "$B/src/$n.cpp" -o "work/$n"; done
for n in near42 premium; do g++ -std=c++17 -O3 -I"$B/src" "$base/src/$n.cpp" -o "work/$n"; done
work/mkhigh >work/high.log
python3 "$base/src/verify.py" plan
for v in anchor near; do mkdir -p "work/$v/work"; cp work/{parent4,more.tsv,high.tsv} "work/$v/work/"; done
python3 "$base/src/verify.py" anchorplan
# Separate processes here are finite offline enumerations over disjoint real replies, not research agents.
pids=()
for j in 0 1 10 11; do (
work/low81 14 "$j" > "work/low-14-$j.log"
if test "$j" = 0; then work/last81 14 0 < "$base/inputs/47-masks.txt" >work/refined-14-0.tsv; fi
work/price81 14 "$j" <"work/req-$j" >"work/res-$j.tsv" 2>"work/search-$j.log"
) & pids+=($!); done
(cd work/anchor; ../low81 14 1 >work/low.log; ../last81 14 1 < "$base/inputs/42-masks.txt" >work/refined-14-1.tsv; ../price81 14 1 <work/req >work/out.tsv 2>work/search.log) & pids+=($!)
(cd work/near; ../low81 14 1 >work/low.log; ../near42 >work/near.log) & pids+=($!)
for p in "${pids[@]}"; do wait "$p"; done
python3 "$base/src/verify.py" atlas |tee work/atlas.log
python3 "$base/src/verify.py" face |tee work/face.log
 cp "$base"/cert/global-upper-*.json cert/
 python3 "$base/src/verify.py" roots |tee work/bounds.log
if [[ -f "$base/EXPECTED.sha256" ]]; then sha256sum -c "$base/EXPECTED.sha256"; fi

