#!/usr/bin/env bash
set -euo pipefail
# Run in a scratch copy of audit/; packet/ must be a fresh copy of the sibling frozen packet.
cd "$(dirname "$0")"
(cd packet && python3 reproduce.py verify && python3 reproduce.py all) | tee cold-r43.log
python3 ROOT-LITERAL.py | tee root-literal.log
for x in WEIGHTED-CENSUS FRESH-GATE PROJECTION LOW-RANK PRIOR-BANK PRIOR-PRICE; do
  g++ -O3 -std=c++17 -march=native -o "run-$x" "ROOT-$x.cpp"
done
for id in 11 20; do
  if [[ "$id" == 11 ]]; then paid=356; fresh=380; else paid=305; fresh=330; fi
  cp "packet/work/s$id.in" "root-$id.in"
  mkdir -p "banks$id"
  for w in 5 6 7 8 9; do
    for fam in b z p gp; do
      test ! -f "packet/work/$fam$id-$w.bin" || cp "packet/work/$fam$id-$w.bin" "banks$id/$fam$w.bin"
    done
    for mode in red green; do
      ./run-WEIGHTED-CENSUS "$w" "$((w/2))" "$paid" "$mode" "banks$id/" < "root-$id.in" > "root-$id-$mode-$w.log"
    done
  done
  ./run-LOW-RANK < "root-$id.in"
  ./run-FRESH-GATE "$id" "$fresh" < "root-$id.in" | tee "root-fresh-$id.log"
  ./run-PROJECTION "$id" "$fresh" < "root-$id.in" | tee "root-projection-$id.log"
done
mkdir -p prior-bank
cp packet/work/h20-806142735.in prior.in
for w in 5 6 7 8 9; do
  for mode in red green; do
    ./run-PRIOR-BANK "$w" "$((w/2))" 0 "$mode" prior-bank/ < prior.in > "prior-bank-$mode-$w.log"
  done
done
python3 - <<'PY'
from pathlib import Path
rows=set()
for p in Path('prior-bank').glob('*.bin'):
 b=p.read_bytes(); assert len(b)%18==0
 rows.update(b[i:i+18] for i in range(0,len(b),18))
assert len(rows)==18552
Path('prior-bank-combined.bin').write_bytes(b''.join(sorted(rows)))
PY
./run-PRIOR-PRICE < prior.in | tee root-prior-price.log
