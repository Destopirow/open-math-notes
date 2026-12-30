#!/bin/bash
set -euo pipefail
R=$(cd "$(dirname "$0")/.."&&pwd); B=$R/inputs/base; D=$R/work/runner
mkdir -p "$D/work";cd "$D";cp -r "$B"/{inputs,cert} .;cp "$R/inputs/local-14.json" cert;cp inputs/{parent4,more.tsv} work/
for a in mkhigh low2 last2 shape aliases;do src="$R/src/$a.cpp";[ "$a" != mkhigh ]||src="$B/src/$a.cpp"; g++ -std=c++17 -O3 -I"$B/src" "$src" -o "work/$a"; done
work/mkhigh >work/high.log
for k in 0 10;do n=38;[ $k = 0 ]||n=37;python -c "print('0 2 0 9 '+'1 '*$n)" >work/need-02080-$k.tsv; work/low2 02080 "$k" >work/low-$k.log;work/last2 02080 "$k" <"$R/inputs/masks$k" >work/refined-02080-$k.tsv;done
for j in 0 10 1 11 20 21;do work/shape $j 0 >work/shape-$j-0.log; if [[ $j == 0 || $j == 10 ]];then work/shape $j 1 >work/shape-$j-1.log;fi;done
work/aliases >work/aliases.log
