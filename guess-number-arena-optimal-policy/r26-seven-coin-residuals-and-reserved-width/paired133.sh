#!/bin/bash
set -u
D=$(cd "$(dirname "$0")" && pwd); export D
python - "$D" <<'PY' | xargs -P 2 -n3 bash -c '"$D/held-ceiling" "$2" "$3" 3 < "$D/six-$1.txt" > "$D/records/cap-$1.txt"; [ $? -le 2 ]' _
import json,sys
for a in json.load(open(sys.argv[1]+'/records/branches.json')):
 v={z[0]:z[2] for z in json.load(open(sys.argv[1]+'/records/repair-ledger.json'))}[a['j']]
 if a['n']==133 and a['j']!=1034 and len(a['C'])>1 and v<5*a['W']:print(a['j'],v,4*a['W'])
PY
