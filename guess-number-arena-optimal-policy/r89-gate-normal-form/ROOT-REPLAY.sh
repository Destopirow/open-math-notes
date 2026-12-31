#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
sha256sum -c MANIFEST.sha256 >/dev/null
x=$(mktemp -d); trap 'rm -rf "$x"' EXIT
python3 root/verify89.py > "$x/literal.log"
cmp "$x/literal.log" root/literal.log
g++ -O3 -std=c++17 root/bank89.cpp -o "$x/bank"
"$x/bank" > "$x/bank.log"
cmp "$x/bank.log" root/bank.log
bash cold.sh
echo 'Independent literal, rational portfolio, fresh-bank census plus full cold replay PASS.'
