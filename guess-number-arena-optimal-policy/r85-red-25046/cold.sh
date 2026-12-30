#!/usr/bin/env bash
set -euo pipefail
D=$(cd "$(dirname "$0")"&&pwd); export LC_ALL=C PYTHONDONTWRITEBYTECODE=1 PYTHONPATH="$D/src:$D/inputs/base/src";cd "$D"
python - <<'PY'
import hashlib,pathlib
for l in pathlib.Path('PINS.tsv').read_text().splitlines():
 p,ref,sha,path=l.split('\t');b=pathlib.Path(p).read_bytes();assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==sha
print('Pinned public numerical inputs and unchanged sources OK')
PY
mkdir -p w/runner/work;cd w/runner;cp -r "$D"/inputs/base/{cert,inputs} .;cp "$D"/cert/{global85-1.json,global85-2.json,joint-1-score.json,joint-2-score.json} "$D"/inputs/{local-14.json,global84-2.json} cert/
cp inputs/{parent4,more.tsv} "$D"/inputs/need-25046-* work/;python "$D/src/prepare.py"
for t in mkhigh low last price viable;do g++ -O3 -std=c++17 -I"$D/src" "$D/src/$t.cpp" -o work/$t;done
work/mkhigh >work/high.log
for r in 0 1 2 3;do work/low 25046 $r >work/low-$r.log;done
for r in 0 2 3;do work/last 25046 $r <"$D/inputs/mask-$r" >work/refined-25046-$r.tsv;done
for r in 0 1 2 3 5;do work/price 25046 $r <work/request >work/out-$r.log;done
for r in 0 1;do work/viable $r 2 >work/viable-$r.log;done
work/price 25046 2 <work/probes >work/probe-out.log
python "$D/src/verify.py" >work/verify.log;cat work/verify.log
cd "$D";if [ -f EXPECTED.sha256 ];then sha256sum -c EXPECTED.sha256;fi
