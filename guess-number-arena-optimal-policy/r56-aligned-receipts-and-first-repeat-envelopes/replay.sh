#!/bin/sh
set -eu
ROOT=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
D=$(mktemp -d); trap 'rm -rf "$D"' EXIT HUP INT TERM
cd "$ROOT"; mkdir -p "$D"/base "$D"/ref "$D"/near "$D"/final "$D"/cert
for p in fringe separate red_sep late upper_audit;do c++ -O3 -std=c++17 src/$p.cpp -o "$D"/b-$p;done
for s in A B;do
 python3 src/front.py "$D"/base 12 "$s" all
 "$D"/b-fringe "$D"/base/${s}all.front "$D"/base/${s}all.out
 "$D"/b-upper_audit "$D"/base/${s}all.front "$D"/base/${s}all.out
done
python3 src/sepmend.py "$D"/base "$D" "$D"/ref extract
for s in A B;do
 "$D"/b-separate "$D"/ref/${s}.sep-in "$D"/ref/${s}.sep
 "$D"/b-red_sep "$D"/ref/${s}.sep-in "$D"/ref/${s}.red
 ln -s "$D"/base/${s}all.front "$D"/ref/${s}all.front
done
python3 src/sepmend.py "$D"/base "$D" "$D"/ref cuts
for s in A B;do
 "$D"/b-upper_audit "$D"/base/${s}all.front "$D"/base/${s}all.out "$D"/ref/${s}.cuts >"$D"/ref/${s}.up
done
python3 src/sepmend.py "$D"/base "$D" "$D"/ref write
for s in A B;do
 ln -s "$D"/base/${s}all.front "$D"/near/${s}all.front
 python3 src/near.py "$D"/ref "$D"/near "$s" emit
 "$D"/b-separate "$D"/near/${s}.near-in "$D"/near/${s}.near.g
 "$D"/b-red_sep "$D"/near/${s}.near-in "$D"/near/${s}.near.r
 python3 src/near.py "$D"/ref "$D"/near "$s" read
 cp "$D"/ref/${s}.cuts "$D"/final/
 ln -s "$D"/base/${s}all.front "$D"/final/${s}all.front
 python3 src/late.py "$D"/near "$D"/final "$s" emit
 "$D"/b-late "$D"/final/${s}.late-in "$D"/final/${s}.late
 python3 src/late.py "$D"/near "$D"/final "$s" cuts
 "$D"/b-upper_audit "$D"/base/${s}all.front "$D"/base/${s}all.out "$D"/final/${s}.latecuts >"$D"/final/${s}.lateup
 python3 src/late.py "$D"/near "$D"/final "$s" write
done
python3 src/splice.py "$D"/cert 12 "$D"/final
node src/retrain.cjs "$D"/cert "$D"/cert 2
python3 src/coupling.py "$D"/cert/coupling.json
python3 src/sign.py "$D"/cert
node src/sign2.cjs "$D"/cert inputs
for s in A B;do
 cp "$D"/base/${s}all.front "$D"/cert/
 cp "$D"/final/${s}all.out "$D"/cert/
 cp "$D"/final/${s}.late "$D"/cert/
 cp "$D"/ref/${s}.red "$D"/ref/${s}.sep "$D"/cert/
done
for f in cert/*;do cmp "$f" "$D"/cert/"${f#cert/}";done
test "$(ls cert | wc -l)" = "$(ls "$D/cert" | wc -l)"
echo "COLD ALL CERTIFICATES MATCH"
