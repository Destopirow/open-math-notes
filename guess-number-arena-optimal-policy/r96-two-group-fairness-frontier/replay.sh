#!/usr/bin/env bash
set -euo pipefail;export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
export R96_BUNDLE="$(cd "$(dirname "$0")"&&pwd)"
O="${1:?usage: bash replay.sh EMPTY_DIR}";mkdir -p "$O";O="$(cd "$O"&&pwd)";test -z "$(ls -A "$O")"
(cd "$R96_BUNDLE";sha256sum -c INPUTS.sha256 >/dev/null)
cd "$O";mkdir r95 p94;tar xzf "$R96_BUNDLE/inputs/R95-AUDIT.tar.gz" -C r95;(cd r95;sha256sum -c MANIFEST.sha256 >/dev/null)
tar xzf r95/inputs/R94-AUDIT.tar.gz -C p94;cd p94;sha256sum -c MANIFEST.sha256 >/dev/null
for n in 93 92 91 90 89 88 87 86;do mkdir p$n;f=p$((n+1))/inputs/R$n-AUDIT.tar.gz;[ "$n" -ne 93 ]||f=inputs/R93-AUDIT.tar.gz;tar xzf "$f" -C p$n;(cd p$n;sha256sum -c MANIFEST.sha256 >/dev/null);done
mkdir -p work/code cert;cp p86/pins/parent4 work/
sed 's|cert/site.txt|p86/cert/site.txt|' p86/src/screen.cpp >work/code/screen.cpp
sed 's/^int main()/int covermain()/' p86/src/cover.cpp >work/code/coverfake.hpp
cx=(g++ -O3 -w -std=c++17 -Iwork/code -Ip86/src -Ip86/src/inherited)
"${cx[@]}" p86/src/inherited/mkhigh.cpp -o work/mkhigh;work/mkhigh >work/high.log
echo '6cb1fab96f59f2734fbf07bb4688476b1830388460a435961da5ed07efc13e78  work/high.tsv'|sha256sum -c - >/dev/null
"${cx[@]}" p87/src/clean.cpp -o work/clean;printf '4095\n4132248\n'|work/clean >work/clean.tsv;cmp work/clean.tsv p87/cert/clean.tsv
python3 p92/src/adjcells.py;"${cx[@]}" work/joint.cpp -o work/joint;work/joint >work/joint.tsv;cmp work/joint.tsv p92/cert/joint.tsv
python3 "$R96_BUNDLE/src/prepare-bank.py";"${cx[@]}" work/projbank.cpp -o work/projbank
cp "$R96_BUNDLE/inputs/banks.tsv" work/banks.tsv
while read -r m n;do work/projbank "$m" "$n" 0 >work/bank-$m.tsv 2>work/bank-$m.log;done <work/banks.tsv
"${cx[@]}" "$R96_BUNDLE/src/weighted.cpp" -o work/weighted96
g++ -O3 -std=c++17 "$R96_BUNDLE/src/independent.cpp" -o work/iw96
python3 "$R96_BUNDLE/src/proof.py" >cert/r96-upper.log
python3 "$R96_BUNDLE/src/build.py" >cert/r96-build.log
python3 "$R96_BUNDLE/src/literal.py" >cert/r96-literal.log
mkdir "$O/out";cp cert/r96-* cert/trajectories.jsonl.gz cert/ticket-map.json work/dag.json work/allprofiles96.tsv work/allind96.tsv work/bank-*.log "$O/out/"
(cd work;sha256sum bank-*.tsv high.tsv joint.tsv clean.tsv > "$O/out/catalog.sha256")
(cd "$O/out";sha256sum * >../out.sha256)
tail -1 cert/r96-literal.log;cat cert/r96-upper.log
