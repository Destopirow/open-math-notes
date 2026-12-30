#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
cd "$(dirname "$0")"
sha256sum -c MANIFEST.sha256
bash cold.sh
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
python3 -B root/root-literal.py >"$T/literal.log"
cmp "$T/literal.log" root/r86-literal.log
g++ -std=c++17 -O3 root/root-gate.cpp -o "$T/gate"
"$T/gate" >"$T/gate.log" 2>&1
cmp "$T/gate.log" root/r86-gate.log
g++ -std=c++17 -O3 root/root-refine.cpp -o "$T/refine"
"$T/refine" >"$T/refine.log"
cmp "$T/refine.log" root/r86-refine.log
echo "R86 independent root replay PASS"
