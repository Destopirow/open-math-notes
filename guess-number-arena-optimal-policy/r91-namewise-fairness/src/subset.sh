#!/bin/bash
set -eu
python3 - <<'PY' | work/oracle >work/subset-weighted.tsv
from pathlib import Path
ids=list(map(int,Path('inputs/price-subset.txt').read_text().split()));print(*[int(i not in ids)for i in range(45)])
PY
python3 src/meanbound.py >work/meanbound.log
cp work/{subset-weighted.tsv,meanbound.log} cert/
tail -1 cert/meanbound.log
