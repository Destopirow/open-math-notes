#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
if test -e work; then echo "Fresh unpack required; work already exists" >&2; exit 2; fi
export PYTHONDONTWRITEBYTECODE=1 LC_ALL=C
sha256sum -c MANIFEST.sha256 >/dev/null
mkdir -p work
python3 src/parentboard.py
python3 src/boards.py >work/boards.log
python3 src/graft.py >work/graft.log
for name in high deletion signedpaid contract defect; do
 g++ -std=c++17 -O3 -march=native "src/$name.cpp" -o "work/$name"
 "work/$name" >"work/$name.log"
done
cmp cert/d-5.json work/d-5.json; cmp cert/d-13.json work/d-13.json
python3 src/defect_replay.py >work/defect_replay.log
python3 src/lottery.py >work/lottery.log
python3 src/toy.py >work/toy.log
python3 src/check.py >work/check.log
for f in cert/*.log cert/A.*.json cert/129.*.json cert/lottery*.tsv cert/lottery.json cert/deletion*.tsv; do cmp "$f" "work/${f##*/}"; done
sha256sum -c cert/GENERATED.sha256
cat work/toy.log work/check.log
