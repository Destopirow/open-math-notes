#!/bin/bash
set -u
D=$(cd "$(dirname "$0")" && pwd);B=$(realpath "${R25:-guess-audit-relay5/r25}");export D B
python - "$D" <<'PY' | xargs -P 2 -n2 bash -c '"$B/fast6" "$2" 0 "$D/logs/live-$1" < "$D/six-$1.txt" > "$D/records/repair-$1.txt" 2>"$D/logs/repair-$1.err"' _
import json,sys
for a in json.load(open(sys.argv[1]+'/records/branches.json')):
 if a['j'] not in [1011,1034] and a['lo']<5*a['W'] and len(a['C'])>1: print(a['j'],a['lo'])
PY
