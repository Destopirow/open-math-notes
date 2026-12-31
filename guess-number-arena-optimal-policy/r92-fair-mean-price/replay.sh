#!/bin/bash
set -euo pipefail
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
mkdir -p work/code cert
sha256sum -c INPUTS.sha256 >/dev/null
python3 - <<'PY'
import hashlib
from pathlib import Path as P
r,c,p,s,f=P('PINS.tsv').read_text().split();v=P(f).read_bytes();assert hashlib.sha1(b'blob '+str(len(v)).encode()+b'\0'+v).hexdigest()==s
PY
for v in 91 90 89 88 87 86;do mkdir -p p$v;if [ "$v" = 91 ];then f=inputs/R91-AUDIT.tar.gz;else f=p$((v+1))/inputs/R$v-AUDIT.tar.gz;fi;tar xzf "$f" -C p$v;(cd p$v && sha256sum -c MANIFEST.sha256 >/dev/null);done
cp p86/pins/parent4 work/parent4; cp p87/cert/clean.tsv work/clean.tsv
sed 's|cert/site.txt|p86/cert/site.txt|' p86/src/screen.cpp >work/code/screen.cpp
sed 's/^int main()/int covermain()/' p86/src/cover.cpp >work/code/coverfake.hpp
cxx=(g++ -O3 -w -std=c++17 -Iwork/code -Ip86/src -Ip86/src/inherited)
"${cxx[@]}" p86/src/inherited/mkhigh.cpp -o work/mkhigh; work/mkhigh >work/high.log
echo '6cb1fab96f59f2734fbf07bb4688476b1830388460a435961da5ed07efc13e78  work/high.tsv' |sha256sum -c - >/dev/null
"${cxx[@]}" p91/src/catalog.cpp -o work/catalog
for args in '26800604185008 8 c585a' '5592009670688 10 cap071';do
 read -r m n lab <<< "$args";work/catalog "$m" "$n" 0 >"work/$lab.tsv" 2>"work/$lab.log";cmp "work/$lab.tsv" "p91/cert/$lab.tsv";cmp "work/$lab.log" "p91/cert/$lab.log";done
awk '{print "26800604185008",8,$2,$3}' work/c585a.tsv|sort -u >work/packed-extra.tsv
python3 src/adjcells.py; "${cxx[@]}" work/joint.cpp -o work/joint;work/joint >work/joint.tsv
"${cxx[@]}" p91/src/oracle.cpp -o work/confirm;work/confirm <inputs/test-weights.txt >work/confirm.tsv
"${cxx[@]}" src/paid.cpp -o work/paid;work/paid <inputs/test-weights.txt >work/extra.tsv
python3 src/prove.py >work/proof.log;python3 src/capcross.py >work/capcross.log
python3 src/build.py >work/build.log;python3 src/replay_actual.py >work/literal.log
for f in high.log c585a.log cap071.log joint.tsv confirm.tsv extra.tsv proof.log capcross.log build.log literal.log full-dag.json;do cp "work/$f" "cert/$f";done
tail -3 cert/proof.log;tail -2 cert/capcross.log;tail -1 cert/literal.log
