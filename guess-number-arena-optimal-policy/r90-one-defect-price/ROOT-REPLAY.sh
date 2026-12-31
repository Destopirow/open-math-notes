#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
sha256sum -c MANIFEST.sha256 >/dev/null
D=$(mktemp -d); trap 'rm -rf "$D"' EXIT
python3 root/verify90.py > "$D/literal.log"; cmp "$D/literal.log" root/literal.log
python3 root/masks90.py > "$D/masks.log"; cmp "$D/masks.log" root/masks.log
g++ -std=c++17 -O3 root/bank90.cpp -o "$D/bank"; "$D/bank" > "$D/bank.log"; cmp "$D/bank.log" root/bank.log
bash cold.sh
