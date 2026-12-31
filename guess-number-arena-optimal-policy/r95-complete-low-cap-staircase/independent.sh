#!/bin/bash
set -euo pipefail;export LC_ALL=C
B="$(cd "$(dirname "$0")" &&pwd)";O="$(cd "${1:?cold replay directory}" &&pwd)";cd "$O/parent"
g++ -O3 -std=c++17 "$B/src/audit-independent.cpp" -o work/independent95
args=(138:176 138:671 138:781 138:271 138:357 138:753 138:172 138:140 138:750 138:057)
for b in 592 595 596 597 600 602 606 608 610;do echo "$b" "$(cat "$B/inputs/dual-$b.txt")";done |work/independent95 "${args[@]}" >work/independent95.tsv
python3 - "$O" <<'PY'
from pathlib import Path as P
import sys
o=P(sys.argv[1]);lines=[];d=None
for a in map(str.split,(o/'out/r95-weighted.tsv').read_text().splitlines()):
 if a[0]=='direction':d=a[1]
 if a[0]=='root':assert d;lines.append(' '.join([d,*a[1:]]))
got=(o/'parent/work/independent95.tsv').read_text().splitlines()
assert sorted(lines)==sorted(got)and len(got)==90
(o/'out/r95-independent.tsv').write_text('\n'.join(got)+'\n')
print('independent primitive feedback / cumulative slack DP: all',len(got),'root-direction rows x 26 budgets match')
PY
(cd "$O/out";sha256sum * >../out.sha256)
