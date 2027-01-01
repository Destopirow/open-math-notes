#!/usr/bin/env bash
set -euo pipefail
export PYTHONDONTWRITEBYTECODE=1 LC_ALL=C
B="$(cd "$(dirname "$0")"&&pwd)";R="$(cd "$1"&&pwd)";P="$(cd "$2"&&pwd)";O="$(cd "$3"&&pwd)"; A="$P/parent/parent/p94"
mkdir "$O/out" "$O/bin"; T="$O/out"
python3 - "$R" > "$O/names" <<'PY'
import json,sys
from pathlib import Path
print(*json.loads((Path(sys.argv[1])/'cert/checks.json').read_text())['hard_names'],sep='\n')
PY
(cd "$A/work"; echo '6cb1fab96f59f2734fbf07bb4688476b1830388460a435961da5ed07efc13e78  high.tsv'|sha256sum -c -)
g++ -O3 -std=c++20 "$B/src/cell.cpp" -o "$O/bin/cell"
g++ -O3 -std=c++17 "$B/src/indcell.cpp" -o "$O/bin/indcell"
for x in '5592009670688 3' '29592358285895 6' '8375186288643 2' '26808992858528 7' '7266908626505 9';do
  "$O/bin/cell" $x "$O/names" "$A/work/high.tsv" >>"$T/cells.tsv" 2>>"$T/cell-counts.txt"
  "$O/bin/indcell" $x "$O/names" >>"$T/indcells.tsv" 2>>"$T/indcell-counts.txt"
done
python3 "$B/src/compile.py" "$B" "$R" "$A" "$T"
(cd "$A";python3 "$R/src/independent.py" "$T")
g++ -std=c++17 -O3 "$B/src/join.cpp" -o "$O/bin/join"
"$O/bin/join" <"$T/maskset.tsv" >"$O/join-output" 2>"$T/join.txt"
test ! -s "$O/join-output"
g++ -std=c++17 -O3 "$B/src/indjoin.cpp" -o "$O/bin/indjoin"
"$O/bin/indjoin" <"$T/maskset.tsv" >"$T/indjoin.txt"
g++ -std=c++17 -O3 "$R/src/spectrum.cpp" -o "$O/bin/spectrum"
"$O/bin/spectrum" 14 79 8 89 9 0 >"$T/gap.txt"
g++ -std=c++17 -O3 "$B/src/gap.cpp" -o "$O/bin/gap"
"$O/bin/gap" >"$T/indgap.txt"
grep -q 'candidate_vectors 348890 full_rank 1 positive_cover 1' "$T/gap.txt"
cat "$T/join.txt" "$T/indjoin.txt" "$T/indgap.txt"
(cd "$T";sha256sum * > "$O/out.sha256")
