#!/bin/bash
set -u
D=$(cd "$(dirname "$0")" && pwd); export D
python - "$D" <<'PY' | xargs -P 2 -n3 bash -c '"$D/held-ceiling" "$2" "$3" 2 < "$D/six-$1.txt" > "$D/records/cap-$1.txt"; [ $? -le 2 ]' _
import json,sys
for a in json.load(open(sys.argv[1]+'/records/branches.json')):
 if 1012<=a['j']<=1017:print(a['j'],a['lo'],4*a['W'])
PY
