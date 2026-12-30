#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")";D=$PWD;B=$D/inputs/base;export PYTHONPATH="$D/src:$B/src" PYTHONDONTWRITEBYTECODE=1 LC_ALL=C
python3 - <<'PY'
from pathlib import Path as P
import hashlib
rows=P('PINS.tsv').read_text().splitlines()
for row in rows:
 p,ref,sha,src=row.split('\t');b=P(p).read_bytes();assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==sha
print('verified source pins',len(rows))
PY
bash src/build_run.sh
cd work/runner
g++ -std=c++17 -O3 -I"$B/src" "$D/src/force.cpp" -o work/force
work/last2 02080 1 <"$D/inputs/masks1" >work/refined-02080-1.tsv
python3 "$D/src/menu.py" >work/menu.log
for j in 0 10 1 11 20 21; do for opt in 0 1; do work/force "$j" "$opt" <work/forced.txt >"work/force-$j-$opt.log"; done; done
cp "$D"/cert/global-upper-{1,2}.json cert/
python3 "$D/src/verify83.py" tickets |tee work/tickets.log
python3 "$D/src/verify83.py" roots |tee work/bounds.log
if test -f "$D/EXPECTED.sha256";then sha256sum -c "$D/EXPECTED.sha256";fi
