#!/bin/bash
set -euo pipefail
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
mkdir -p prior88 prior87 prior86 work cert generated
echo 'f6f034b9f3fc70e477705c2a70e37e69d137b4cbabfc631fdb399770b2475260  inputs/R88-AUDIT.tar.gz' | sha256sum -c -
tar -xzf inputs/R88-AUDIT.tar.gz -C prior88
(cd prior88 && sha256sum -c MANIFEST.sha256 >/dev/null)
echo 'f95ba331fc11ccd6edcbaf07bd315723a2bf0241cfff220be5af09c0765f4354  prior88/inputs/R87-AUDIT.tar.gz' | sha256sum -c -
tar -xzf prior88/inputs/R87-AUDIT.tar.gz -C prior87
(cd prior87 && sha256sum -c MANIFEST.sha256 >/dev/null)
echo 'b921c09588f0183b8d7c5d03188e0b022cad349192964adaa0f40c00771a3233  prior87/inputs/R86-AUDIT.tar.gz' | sha256sum -c -
tar -xzf prior87/inputs/R86-AUDIT.tar.gz -C prior86
(cd prior86 && sha256sum -c MANIFEST.sha256 >/dev/null)
cp prior86/pins/parent4 work/
cp prior86/cert/site.txt cert/
cp prior86/cert/site.txt generated/site.txt
CXX=(g++ -std=c++17 -O3 -march=native -I src -I prior88/src -I prior88/p75/src -I prior86/src)
"${CXX[@]}" prior86/src/inherited/mkhigh.cpp -o work/mkhigh
work/mkhigh >generated/high.log
"${CXX[@]}" src/soft.cpp -o work/soft
work/soft 04 >generated/soft.log
cp work/soft.jsonl generated/
python3 src/graft.py >generated/graft.log
python3 src/audit.py >generated/audit.log
python3 src/flip.py >generated/flip.log
for p in bound second third paid;do
 "${CXX[@]}" src/$p.cpp -o work/$p
 work/$p >generated/$p.log 2>generated/$p.err
done
cp work/survivors.tsv generated/
cat generated/audit.log
for p in a b c;do work/paid "$p" >"generated/paid-$p.log";done
python3 src/ls-bound.py >generated/ls.log
"${CXX[@]}" src/final3.cpp -o work/final3
work/final3 >generated/final3.log 2>generated/final3.err
"${CXX[@]}" src/projection.cpp -o work/projection
work/projection >generated/projection.log
python3 src/check-summary.py >generated/summary.log
cat generated/summary.log
