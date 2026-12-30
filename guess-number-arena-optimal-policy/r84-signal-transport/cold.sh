#!/usr/bin/env bash
set -euo pipefail
D=$(cd "$(dirname "$0")"&&pwd);export LC_ALL=C PYTHONDONTWRITEBYTECODE=1 PYTHONPATH="$D/src:$D/inputs/base/src"
cd "$D";python3 - <<'PY'
import hashlib,pathlib as P
lines=P.Path('PINS.tsv').read_text().splitlines()
for l in lines:
 p,ref,s,path=l.split('\t');b=P.Path(p).read_bytes();assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==s
print('input pins',len(lines))
PY
mkdir -p w/runner/work;cd w/runner
cp -r "$D"/inputs/base/{inputs,cert} .;cp "$D"/inputs/{local-14,global-upper-2}.json "$D"/cert/global84-2.json cert/;cp inputs/{parent4,more.tsv} work/
python "$D/src/setup.py" >/dev/null;python "$D/src/projprep.py"
for p in mkhigh price low last defects trans transport-faces;do g++ -std=c++17 -O3 -I"$D/src" "$D/src/$p.cpp" -o work/$p;done
work/mkhigh >work/high.log
work/trans >work/trans.log;work/transport-faces >work/faces.log
sub(){
 q=$1
 for r in 1 2 3;do
  cp "$D/inputs/need-$q-$r.tsv" work/;work/low "$q" "$r" >"work/low-$q-$r.log";cp "work/low-$q-$r.tsv" "work/filter-$q-$r.tsv"
  if [ "$r" = 1 ]||[ "$r" = 2 ];then
   if [ "$r" = 2 ];then n=54;ar=8;[ "$q" = 162 ]||{ n=50;ar=7;};md=2;lb=0;
   else n=47;ar=8;md=0;lb=47;[ "$q" = 162 ]||{ n=31;ar=7;lb=32;};fi
   python -c "print(0,$md,$lb,$ar,*([1]*$n))" >"work/need-$q-$r.tsv"
   work/low "$q" "$r" >"work/extra-low-$q-$r.log"
   cp "work/low-$q-$r.tsv" "work/extra-low-$q-$r.tsv";cat "work/extra-low-$q-$r.tsv" "work/filter-$q-$r.tsv"|sort -u > "work/low-$q-$r.tsv"
  fi
  work/last "$q" "$r" <"$D/inputs/mask-$q-$r" >"work/refined-$q-$r.tsv"
  work/price "$q" "$r" <work/req >"work/result-$q-$r.log"
 done
 if [ "$q" = 162 ];then pat='^2 ';else pat='^[012] ';fi
 grep -E "$pat" work/proj-$q.txt|work/price "$q" 1 >work/proj-$q.log
 work/defects "$q" >work/defects-$q.log
}
sub 162 & worker=$!;sub 758;wait "$worker"
python "$D/src/transport_check.py"|tee work/transport-check.log
python "$D/src/verify.py"|tee work/verify.log
cd "$D";if [ -e EXPECTED.sha256 ];then sha256sum -c EXPECTED.sha256;fi
