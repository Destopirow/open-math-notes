#!/bin/bash
set -u
D=$(cd "$(dirname "$0")" && pwd);export D
python - "$D" <<'PY' | xargs -P 2 -n1 bash -c 'j=$1;node --max-old-space-size=1050 "$D/run.cjs" "$j" quick > "$D/logs/quick-$j.out" 2>"$D/logs/quick-$j.err"' _
import json,sys
d=sys.argv[1];g=json.load(open(d+'/hosts.json'))+json.load(open(d+'/hosts37.json'))
for x in sorted(g,key=lambda x:(x['m'],-x['ct'],x['j'])):print(x['j'])
PY
