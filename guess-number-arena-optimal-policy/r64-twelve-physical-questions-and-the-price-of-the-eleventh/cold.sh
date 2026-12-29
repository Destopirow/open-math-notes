#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"; here=$PWD; tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
cp -R inputs src "$tmp"/; cd "$tmp"; mkdir -p work cert
python3 src/prep.py >cert/branches.txt
for x in catalog front equality paid menu joint discount; do g++ -std=c++17 -O3 src/$x.cpp -o work/$x; done
for x in A11 A12 A13 B11 B12 B13; do work/catalog work/$x work/$x.cat >cert/$x.catalog; done
for kv in 'A11 152' 'A12 228' 'A13 131'; do set -- $kv; work/front work/$1 $(($2-1)) >cert/$1.front;work/equality work/$1 cert/$1.front $2 >cert/$1.eq; work/menu work/$1 cert/$1.eq work/cov$1 >cert/$1.menu; done
work/paid work/A11 >cert/A11.paid
for x in A11 A12 A13; do
 case $x in A11) ids=(6756 9110 9122 19724);; A12) ids=(85214);; A13) ids=(51447);; esac
 cov=(); for i in "${ids[@]}"; do cov+=("work/cov$x.$i");done
 work/catalog work/$x work/$x.r.cat cert/$x.eq "${cov[@]}" >cert/$x.matches
 cmp work/$x.cat work/$x.r.cat
done
for kv in '6756 4' '9110 3' '9122 3' '19724 4';do set -- $kv;work/joint work/covA11.$1.bin work/covA12.85214.bin work/covA13.51447.bin $2 9 6 >cert/J$1;done
work/discount 6756 >cert/discount.txt
python3 src/graft.py >cert/signed.log
python3 src/direct.py >cert/direct.txt
for f in "$here"/cert/*; do cmp "cert/$(basename "$f")" "$f";done
test "$(find cert -type f|wc -l)" -eq "$(find "$here/cert" -type f|wc -l)"
echo 'R64 full cold reconstruction: every certificate reproduced byte for byte.'
