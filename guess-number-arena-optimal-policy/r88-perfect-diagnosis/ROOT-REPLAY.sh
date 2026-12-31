#!/usr/bin/env bash
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
(cd "$here" && sha256sum -c MANIFEST.sha256 >/dev/null)
work=$(mktemp -d); trap 'rm -rf "$work"' EXIT
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
python3 "$here/root/verify88.py" "$here" > "$work/literal.log"
cmp "$work/literal.log" "$here/root/independent.log"
g++ -std=c++17 -O3 "$here/root/gates_independent.cpp" -o "$work/gates"
"$work/gates" > "$work/gates.log"
cmp "$work/gates.log" "$here/root/gates-independent.log"
echo 'Independent root literal and exhaustive opening filters PASS.'
bash "$here/cold.sh"
