#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p work
for s in traces certify price aliases; do g++ -O3 -march=native -std=c++17 src/$s.cpp -o work/$s; done
pids=()
for g in 0 1; do for r in 0 1; do work/traces "$g" "$r" "$((11+g))" "work/high$g$r" >"work/trace$g$r" & pids+=($!); done; done
for p in "${pids[@]}"; do wait "$p"; done
sha256sum -c cert/generated.sha256
pids=()
for g in 0 1;do
 work/aliases "$g" >"work/aliases$g" & pids+=($!)
 work/certify "$g" "$((171+41*g))" "cert/guards$g" >"work/proof$g" & pids+=($!)
done
for p in "${pids[@]}"; do wait "$p"; done
for g in 0 1;do cmp "cert/aliases$g" "work/aliases$g"; cmp "cert/proof$g" "work/proof$g";done
pids=()
for row in '0 139 58340 z0' '1 130 4047 z1' '0 139 5834 q34' '1 130 40470 r70'; do read -r g k q n <<< "$row"; work/price "$g" "$k" "$q" >"work/$n" & pids+=($!);done
for p in "${pids[@]}"; do wait "$p"; done
python src/ledger.py
