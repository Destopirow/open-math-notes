#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"; cd "$here"; sha256sum -c MANIFEST.sha256 >/dev/null
run="$(mktemp -d)"; trap 'rm -rf "$run"' EXIT; cp -R "$here"/{src,inputs,cert} "$run"; cd "$run"; mkdir work; export PYTHONDONTWRITEBYTECODE=1
g++ -std=c++17 -O3 -march=native src/paneltrain.cpp -o work/paneltrain
python3 src/frontjobs.py; python3 src/treeinput.py; python3 src/candidates.py
for t in A-4 A-6 A-7 B-4 B-6 B-7; do grep "^$t-" inputs/jobs.txt >work/$t.jobs; work/paneltrain work/$t.jobs work/$t.fit & done; wait
for f in work/*.fit; do cmp "$f" "cert/receipts/${f#work/}"; done
for t in B375_129_48615 B375_130_4861 B375_131_4860 B4_131_895264 B6_131_603257 B7_130_60845; do
 awk -v t="$t-" 'index($1,t)==1 && $7<=60' inputs/physical.jobs >work/$t.small; work/paneltrain work/$t.small work/$t.sfit &
done; wait
for f in work/*.sfit; do cmp "$f" "cert/receipts/${f#work/}"; done
echo 'PASS: all small-bank training receipts'
if [[ ${1:-} == --new-wide ]]; then
 g++ -std=c++17 -O3 -march=native src/base.cpp -o work/base
 awk '$7>60' inputs/physical.jobs >work/large
 work/base work/large work/alternative.fit 57037 800
 # Deliberately a fresh, fixed-seed alternative search. Not expected to equal author wide-bank fit; compare native scores instead.
 awk '{print $1,$2,$3,$4}' work/alternative.fit
fi
