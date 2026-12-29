#!/bin/sh
set -eu
r=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
export PYTHONDONTWRITEBYTECODE=1 OPENBLAS_NUM_THREADS=1 OMP_NUM_THREADS=1
w=$(mktemp -d); trap 'rm -rf "$w"' EXIT HUP INT TERM
z="$w/results"; mkdir -p "$z"
python "$r/src/worlds.py" "$w"
c++ -O3 -std=c++17 "$r/src/flag.cpp" -o "$w/flag"
c++ -O2 -std=c++17 "$r/src/menu-check.cpp" -o "$w/menu-check"
"$w/menu-check" > "$z/menu-independent.txt"
python "$r/src/yellow-menu.py" 1 2 3 4 5 6 7 8 9 > "$z/yellow-menus.json"
python "$r/src/piecewise.py" "$z/yellow-menus.json" > "$z/yellow-piecewise.json"
python "$r/src/opening-policy.py" "$z/yellow-piecewise.json" > "$z/opening-policy.json"
node "$r/src/opening-signed.cjs" "$z/opening-policy.json" > "$z/opening-signed.json"
python "$r/src/transport.py" "$w" > "$z/transport.json"
node "$r/src/native-transport.cjs" > "$z/native-transfer.json"
python "$r/src/fullgroup.py" 2 "$z/group-2.json"
python "$r/src/fullgroup.py" 12 "$z/group-12.json"
python "$r/src/atlas.py" "$w" "$z/atlas.json"
python "$r/src/yatlas.py" "$w" "$z/opening-atlas.json"
python "$r/src/toptypes.py" "$w"
python "$r/src/yatlas.py" "$w" "$z/top-atlas.json" types
python "$r/src/check-witness.py" "$z"
diff -r "$r/cert" "$z"
echo 'PASS: every frozen certificate byte-for-byte reproduced from new tempdir'
