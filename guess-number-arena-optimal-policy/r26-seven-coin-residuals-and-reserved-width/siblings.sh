#!/bin/bash
set -u
D=$(cd "$(dirname "$0")" && pwd); B=$(realpath "${R25:-guess-audit-relay5/r25}"); export D B
python - "$D" <<'PY' | xargs -P 2 -n2 bash -c 'j=$1;v=$2; timeout 180 "$B/fast6" "$v" 0 "$D/records/live-$j" < "$D/six-$j.txt" > "$D/records/sibling-$j.txt" 2> "$D/logs/sibling-$j.err";echo FIN "$j" "$?"' _
import sys,json,pathlib
p=pathlib.Path(sys.argv[1])/'records';xs=json.loads((p/'actual-branches.json').read_bytes());L=json.loads((p/'sibling-base.json').read_bytes())['inc'];D={x['j']:(x,l) for x,l in zip(xs,L)}
for j in [2020,2023,2028,2022,2021,2025,2026,2027,2029,2034,2037,2038,2036,2032,2035,2030,2031]:
 x,l=D[j];print(j,l['afterR24ifAllClosed']);assert not l['needs']
PY
