#!/bin/bash
set -euo pipefail;export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
mkdir -p work/code cert
sha256sum -c INPUTS.sha256 >/dev/null
python3 - <<'PY'
from pathlib import Path as P
from hashlib import sha1
_,_,_,pin,f=P('PINS.tsv').read_text().split();b=P(f).read_bytes();assert sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==pin
PY
for n in 93 92 91 90 89 88 87 86;do mkdir -p p$n;if [ "$n" = 93 ];then f=inputs/R93-AUDIT.tar.gz;else f=p$((n+1))/inputs/R$n-AUDIT.tar.gz;fi;tar xzf "$f" -C p$n;(cd p$n && sha256sum -c MANIFEST.sha256 >/dev/null);done
cp p86/pins/parent4 work/parent4;cp p87/cert/clean.tsv work/clean.tsv
sed 's|cert/site.txt|p86/cert/site.txt|' p86/src/screen.cpp >work/code/screen.cpp
sed 's/^int main()/int covermain()/' p86/src/cover.cpp >work/code/coverfake.hpp
cx=(g++ -O3 -w -std=c++17 -Iwork/code -Ip86/src -Ip86/src/inherited)
"${cx[@]}" p86/src/inherited/mkhigh.cpp -o work/mkhigh;work/mkhigh >cert/high.log
echo '6cb1fab96f59f2734fbf07bb4688476b1830388460a435961da5ed07efc13e78  work/high.tsv' |sha256sum -c - >/dev/null
"${cx[@]}" p91/src/catalog.cpp -o work/catalog
for args in '26800604185008 8 0 c585a' '5592009670688 10 0 cap071' '8375186288643 10 0 cap357';do read -r m n c lab <<< "$args";work/catalog "$m" "$n" "$c" >"work/$lab.tsv" 2>"cert/$lab.log";cmp "work/$lab.tsv" "p91/cert/$lab.tsv";cmp "cert/$lab.log" "p91/cert/$lab.log";done
awk '{print "26800604185008",8,$2,$3}' work/c585a.tsv|sort -u >work/packed-extra.tsv
"${cx[@]}" p91/src/capsupport.cpp -o work/capsupport;work/capsupport >work/capsupport.tsv;cmp work/capsupport.tsv p91/cert/capsupport.tsv
python3 p92/src/adjcells.py;"${cx[@]}" work/joint.cpp -o work/joint;work/joint >work/joint.tsv;cmp work/joint.tsv p92/cert/joint.tsv
python3 p91/src/capmake.py;"${cx[@]}" work/capcells.cpp -o work/capcells;work/capcells >work/cap610.tsv;cmp work/cap610.tsv p91/cert/cap610.tsv
"${cx[@]}" p91/src/oracle.cpp -o work/confirm;"${cx[@]}" src/cell.cpp -o work/cell
for args in 'old p91/inputs/cap610-weights.txt' 'new inputs/dual-new.txt' 'plateau inputs/dual-608.txt' 'before inputs/dual-606.txt';do read -r lab path <<< "$args";work/confirm <"$path" >cert/$lab-clean.tsv;work/cell <"$path" >cert/$lab-big.tsv;python3 src/global.py "$lab" "$path" >cert/$lab-profiles.tsv;done
python3 src/build.py >cert/build.log;cp work/dag.json cert/dag.json
python3 src/literal.py >cert/literal.log;python3 src/paircheck.py >cert/pairs.log
python3 src/card.py >cert/card.log
tail -1 cert/pairs.log;cat cert/build.log;grep '^primal' cert/literal.log
