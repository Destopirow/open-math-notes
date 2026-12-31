#!/bin/bash
set -euo pipefail
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
mkdir -p prior87 prior86 work cert generated
echo 'f95ba331fc11ccd6edcbaf07bd315723a2bf0241cfff220be5af09c0765f4354  inputs/R87-AUDIT.tar.gz'|sha256sum -c -
tar -xzf inputs/R87-AUDIT.tar.gz -C prior87
(cd prior87 && sha256sum -c MANIFEST.sha256 >/dev/null)
echo 'b921c09588f0183b8d7c5d03188e0b022cad349192964adaa0f40c00771a3233  prior87/inputs/R86-AUDIT.tar.gz'|sha256sum -c -
tar -xzf prior87/inputs/R86-AUDIT.tar.gz -C prior86
(cd prior86 && sha256sum -c MANIFEST.sha256 >/dev/null)
cmp p75/src/bank.hpp prior86/src/inherited/bank.hpp
python3 - <<'PY'
from pathlib import Path as P
import hashlib
for l in P('P75-PINS.tsv').read_text().splitlines():
 _,r,path,h=l.split();f=P('p75')/path.split('r75-four-coin-positive-opening/')[1];d=f.read_bytes();assert hashlib.sha1(b'blob '+str(len(d)).encode()+bytes([0])+d).hexdigest()==h
PY
cp prior86/pins/parent4 work/; cp prior86/cert/site.txt cert/
g++ -std=c++17 -O3 -march=native prior86/src/inherited/mkhigh.cpp -o work/mkhigh
work/mkhigh >generated/high.log
python3 src/make_paid.py
g++ -std=c++17 -O3 -march=native -I prior86/src src/threshold.cpp -o work/gates
work/gates 270 132 >work/gates.tsv 2>generated/gates.log
cp work/gates.tsv generated/
python3 - <<'PY'
import json,glob
# Pinned R75 legal witnesses plus independently discovered low-arity candidate.
a={(139,'645183145')}
def rec(t):
 if t and t[0]!='guess':
  k,q,x=t
  if len(q)>=6:a.add((k,q))
  for _,ch in x:rec(ch)
for s in glob.glob('p75/cert/*.json'):rec(json.load(open(s)))
open('work/extra-paid.txt','w').writelines(f'{k} {q}\n'for k,q in sorted(a))
PY
runmode(){
 local mode=$1 alpha=$2 beta=$3 roots=$4 ids=$5
 mkdir -p "$mode/work"; cp work/{parent4,extra-paid.txt,high.tsv} "$mode/work/"
 for pair in 'src/strict.cpp strict' 'work/lowpaid.cpp lowpaid';do
  set -- $pair;g++ -std=c++17 -O3 -march=native -I p75/src -DACOEF="$alpha" -DBCOEF="$beta" "$1" -o "$mode/work/$2"
 done
 (cd "$mode" && work/strict $roots >work/strict.log && work/lowpaid $ids >work/low.log)
 for f in strict.log strict.tsv strict.jsonl low.log;do cp "$mode/work/$f" "generated/$mode-$f";done
}
runmode cheap 1 0 '' '4 5 12 13'
runmode lexC 1000 1 '04 040' '0 1 2 3 4 5 6 7'
runmode lexS 1 1000 '04' '0 1 2 3'
python3 src/finish.py >generated/replay.log
python3 src/hybrid.py >generated/hybrid.log
python3 src/audit_literal.py >generated/literal.log
cat generated/replay.log
