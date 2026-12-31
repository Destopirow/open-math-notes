#!/bin/bash
set -euo pipefail
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
mkdir -p work/code cert
sha256sum -c INPUTS.sha256 >/dev/null
python3 - <<'PY'
import hashlib
from pathlib import Path as P
for l in P('PINS.tsv').read_text().splitlines():
 _,_,_,sha,f=l.split();b=P(f).read_bytes();assert hashlib.sha1(b'blob '+str(len(b)).encode()+bytes([0])+b).hexdigest()==sha
PY
for v in 90 89 88 87 86;do mkdir -p p$v; if [ $v = 90 ];then f=inputs/R90-AUDIT.tar.gz;else f=p$((v+1))/inputs/R$v-AUDIT.tar.gz;fi;tar -xzf "$f" -C p$v; (cd p$v && sha256sum -c MANIFEST.sha256 >/dev/null);done
cp p86/pins/parent4 work/parent4
sed 's|cert/site.txt|p86/cert/site.txt|' p86/src/screen.cpp >work/code/screen.cpp
sed 's/^int main()/int covermain()/' p86/src/cover.cpp >work/code/coverfake.hpp
cp p87/cert/clean.tsv work/clean.tsv
CXX=(g++ -std=c++17 -O3 -w -Iwork/code -Ip86/src -Ip86/src/inherited)
"${CXX[@]}" p86/src/inherited/mkhigh.cpp -o work/mkhigh; work/mkhigh >work/high.log
echo '6cb1fab96f59f2734fbf07bb4688476b1830388460a435961da5ed07efc13e78  work/high.tsv'|sha256sum -c - >/dev/null
"${CXX[@]}" src/catalog.cpp -o work/catalog
work/catalog 4095 10 1 >work/c611.tsv 2>work/c611.log
work/catalog 26800604185008 8 0 >work/c585a.tsv 2>work/c585a.log
work/catalog 5592009670688 10 0 >work/cap071.tsv 2>work/cap071.log
work/catalog 8375186288643 10 0 >work/cap357.tsv 2>work/cap357.log
awk '{print "26800604185008",8,$2,$3}' work/c585a.tsv|sort -u >work/packed-extra.tsv
"${CXX[@]}" src/oracle.cpp -o work/oracle
{ cat inputs/dual585.txt; printf '1 %.0s' {1..12}; printf '0 %.0s' {1..33}; echo; } |work/oracle >work/weighted.log
python3 - <<'PY'
from pathlib import Path as P
import json
s=P('work/weighted.log').read_text().splitlines();assert s[0].split()[1:]==json.loads(P('p86/cert/frontier.json').read_text())['hard']
z=[r.split() for r in s[1:5]];assert [int(a[3])for a in z]==[12682,12532,11501,12682] and all(int(a[2])<=int(a[3])for a in z)
assert len(s)==9 and len(P('work/c611.tsv').read_text().splitlines())==54
PY
python3 src/capmake.py; "${CXX[@]}" work/capcells.cpp -o work/capcells; work/capcells >work/cap610.tsv
"${CXX[@]}" src/capsupport.cpp -o work/capsupport; work/capsupport >work/capsupport.tsv
python3 src/capcheck.py >work/capcheck.log
python3 src/make.py >work/make.log
python3 src/literal.py >work/literal.log
python3 src/benchcheck.py >work/bench.log
cp work/{high.log,c611.log,c611.tsv,c585a.log,c585a.tsv,cap071.log,cap071.tsv,cap357.log,cap357.tsv,weighted.log,cap610.tsv,capsupport.tsv,capcheck.log,make.log,literal.log,bench.log} cert/
tail -1 cert/literal.log; head -4 cert/bench.log; tail -2 cert/capcheck.log
bash src/subset.sh
