#!/bin/bash
set -euo pipefail
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
export R95_BUNDLE="$(cd "$(dirname "$0")"&&pwd)"
O="${1:?Usage: bash replay.sh EMPTY_DIR}"
mkdir -p "$O";O="$(cd "$O" && pwd)";test -z "$(ls -A "$O")"
(cd "$R95_BUNDLE" && sha256sum -c INPUTS.sha256 >/dev/null)
cd "$O";mkdir parent;tar xzf "$R95_BUNDLE/inputs/R94-AUDIT.tar.gz" -C parent;cd parent
sha256sum -c MANIFEST.sha256 >/dev/null
bash "$R95_BUNDLE/src/prep.sh";g++ -O3 -w -std=c++17 -Iwork/code -Ip86/src -Ip86/src/inherited "$R95_BUNDLE/src/weighted.cpp" -o work/r95weighted
python3 "$R95_BUNDLE/src/upper.py" >cert/r95-upper.log
python3 "$R95_BUNDLE/src/build.py" >cert/r95-build.log
python3 "$R95_BUNDLE/src/literal.py" >cert/r95-literal.log
mkdir "$O/out";cp cert/d[0-9]*.tsv cert/r95-* cert/trajectories.jsonl.gz cert/ticket-map.json work/dag.json "$O/out/"
(cd "$O/out";sha256sum * >../out.sha256)
tail -1 cert/r95-literal.log;cat cert/r95-upper.log
