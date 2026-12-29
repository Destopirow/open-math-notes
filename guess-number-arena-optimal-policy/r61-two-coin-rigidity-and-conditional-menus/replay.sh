#!/usr/bin/env bash
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
cd "$here"; sha256sum -c MANIFEST.sha256 >/dev/null
run="$(mktemp -d)"; trap 'rm -rf "$run"' EXIT
cp -R "$here"/{src,cert,inputs} "$run"; cd "$run"; mkdir work
export PYTHONDONTWRITEBYTECODE=1
cp cert/receipts/* work/
for s in panel treeinput frontjobs; do python3 src/$s.py >/dev/null; done
if [[ ${1:-} == --full ]]; then
 for p in front second menu atlas endgame paid; do g++ -std=c++17 -O3 -march=native "src/$p.cpp" -o "work/$p" & done; wait
 for p in front second menu atlas endgame paid; do test -x "work/$p"; done
 for t in B4 B6 B7 B375; do
  work/front inputs/$t.panel 1 5 work/$t.surv > work/$t.front &
 done; wait
 for t in B4 B6 B7; do
  for j in {0..9}; do work/front inputs/$t.panel 6 6 work/$t.6.$j.surv "$j" >work/$t.6.$j.front & done; wait
 done
 python3 src/aggregate.py
 for t in B4 B6 B7; do
  work/second inputs/$t.panel cert/$t.cap > cert/$t.second &
  work/menu inputs/$t.panel >cert/$t.menu &
 done; wait
 for t in B4 B6 B7 B375; do work/atlas inputs/$t.tree 4 >cert/$t.atlas4 & done
 work/atlas inputs/B375.tree 5 >cert/B375.atlas5 & wait
fi
python3 src/menushape.py >/dev/null; python3 src/block.py >/dev/null
python3 src/candidates.py; python3 src/sign.py; python3 src/cases.py; python3 src/release.py; python3 src/installed.py
if [[ ${1:-} == --full ]]; then
 for t in B375_129_48615 B375_130_4861 B375_131_4860 B4_131_895264 B6_131_603257 B7_130_60845; do grep "^$t:" inputs/release.jobs >work/$t.rel; work/endgame work/$t.rel work/$t.end & done; wait
 for t in A4 A6 A7 B4 B6 B7; do grep "^$t:" inputs/installed.jobs >work/$t.irel; work/endgame work/$t.irel work/$t.iend & done; wait
fi
python3 src/releaseproof.py; python3 src/installedproof.py; python3 src/gaps.py
if [[ ${1:-} == --full ]]; then
 for t in A4 B4X B375_130 B375_131 B375_129 B4_131; do
  pat="$t"; if [[ "$t" == B4X ]]; then pat=B4:; fi
  grep "^$pat" inputs/gaps.jobs >work/gap-$t.jobs
  for m in G R; do work/paid work/gap-$t.jobs work/gap-$t.$m "$m" & done
 done; wait
fi
python3 src/close.py; python3 src/verify.py
for f in cert/*; do [[ -d "$f" ]] || cmp "$f" "$here/$f"; done
if [[ ${1:-} == --full ]]; then
 for f in work/*.end work/*.iend work/gap-*.G work/gap-*.R; do cmp "$f" "$here/cert/receipts/${f#work/}"; done
fi
echo 'PASS: signed A 22038 / B 21988; all compared certificate bytes agree'
