#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")";mkdir -p work
sha256sum -c MANIFEST.sha256 >/dev/null
for f in joint second check checkclock exception single;do g++ -std=c++17 -O3 -march=native src/$f.cpp -o work/$f;done
pids=()
finish(){ local p;for p in "${pids[@]}";do wait "$p";done;pids=(); }
for i in {1..6};do work/joint "$i" 33 >"work/joint$i" &pids+=($!);done;finish
while read -r k q p a;do work/second "$k" "$q" >"work/jsec$q" &pids+=($!);done <work/jcand6;finish
python3 src/cuts.py
for s in '0 256' '1 220' '2 83' '3 124' '6 99' '9 122';do read -r i v <<<"$s";work/exception "$i" "$v" >"work/exception$i" &pids+=($!);done;finish
for i in 0 1;do for w in {6..9};do work/single 0 "$i" "$w" "$w" >"work/single$i$w" &pids+=($!);done;done;finish
for i in 0 1 2 3 5 6 9 10 11;do prog=check;if [[ $i == 0 ]];then prog=checkclock;fi;work/$prog "$i" >"work/proof$i" &pids+=($!);done;finish
python3 src/sign.py;python3 src/recap.py
for x in cert/{joint*,jcand*,jsec*,proof*,exception*,single*,cuts.json,signed.*,A.new.json};do cmp "$x" "work/${x#cert/}";done
echo 'PASS R68'
