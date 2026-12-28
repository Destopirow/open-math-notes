#!/usr/bin/env bash
# Run after the packet's python3 reproduce.py all (work and output must exist).
set -euo pipefail
P=$(cd "$(dirname "$0")/.." && pwd)
A=$(mktemp -d); trap 'rm -rf "$A"' EXIT
cp "$P"/audit/ROOT-LITERAL.py "$P"/audit/ROOT-FRESH-GATE.cpp "$P"/audit/ROOT-COMPLEX.cpp "$P"/audit/ROOT-LCS.cpp "$P"/audit/ROOT-RG.cpp "$P"/audit/ROOT-RG-COMPARE.py "$P"/audit/ROOT-RANK.cpp "$P"/audit/ROOT-FEE.py "$P"/audit/ROOT-ROBUST.py "$P"/audit/ROOT-RESIDUAL.py "$A/"
ln -s "$P" "$A/packet"
cd "$A"
python3 ROOT-LITERAL.py
g++ -O3 -std=c++17 ROOT-FRESH-GATE.cpp -o root-fresh
./root-fresh 11 359 <packet/work/s11.in
./root-fresh 20 306 <packet/work/s20.in
g++ -O3 -std=c++17 ROOT-LCS.cpp -o root-lcs
./root-lcs packet/output/lcs.bin <packet/work/prior18.in
g++ -O3 -std=c++17 ROOT-RG.cpp -o root-rg
mkdir rg-banks
for w in 5 6 7 8 9; do
  ./root-rg "$w" "$(( (w+1)/2 ))" 1 red rg-banks/ <packet/work/prior18.in
  ./root-rg "$w" "$(( (w+1)/2 ))" 1 green rg-banks/ <packet/work/prior18.in
done
python3 ROOT-RG-COMPARE.py
g++ -O3 -std=c++17 ROOT-COMPLEX.cpp -o root-complex
./root-complex packet/output/wide-rg.bin packet/output/lcs.bin <packet/work/prior18.in
g++ -O3 -std=c++17 ROOT-RANK.cpp -o root-rank
./root-rank
python3 - <<'PY'
import zlib,base64,json
from pathlib import Path
D=json.loads(Path('packet/records/complexbits.json').read_text())
for f in range(6):
 b=Path(f'root-family-{f}.bin').read_bytes();z=zlib.decompress(base64.b64decode(D[str(f)]))
 assert len(b)==1<<18 and all(x==(z[i>>3]>>(i&7)&1)for i,x in enumerate(b))
 print(f,sum(b),'bitmap equality')
PY
python3 ROOT-ROBUST.py
python3 ROOT-RESIDUAL.py
