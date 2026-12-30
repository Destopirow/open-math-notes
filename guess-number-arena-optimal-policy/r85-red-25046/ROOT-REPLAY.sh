#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export PYTHONDONTWRITEBYTECODE=1
sha256sum -c MANIFEST.sha256
bash cold.sh
python ROOT-LITERAL.py
python ROOT-FRESH.py
mkdir -p w/root
g++ -O3 -std=c++17 ROOT-LAST.cpp -o w/root/last
sed -n '2,13p' inputs/base/inputs/parent4 | cut -d' ' -f1 | w/root/last
(cd w/runner && python ../../ROOT-DUAL.py)
