#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p work
for f in check profiles traces; do g++ -std=c++17 -O3 -march=native src/$f.cpp -o work/$f; done
pids=()
for i in {0..6}; do work/check "$i" >"work/proof$i" & pids+=($!); done
for p in "${pids[@]}"; do wait "$p"; done
for i in {0..6}; do cmp "work/proof$i" "cert/proof$i"; done
pids=()
for i in {0..5};do for d in 0 1; do work/traces "$i" "$d" >"work/traces$i$d" & pids+=($!);done;done
for p in "${pids[@]}";do wait "$p";done
for i in {0..5};do for d in 0 1;do cmp "work/traces$i$d" "cert/traces$i$d";done;done
work/profiles >work/profiles.out;cmp work/profiles.out cert/profiles
python3 src/cover.py;cmp work/cover.json cert/relaxation.json;cmp work/freecaps.json cert/freecaps.json
python3 src/sign.py;cmp work/signed.tsv cert/signed.tsv;cmp work/signed.json cert/signed.json
echo 'PASS R67'
