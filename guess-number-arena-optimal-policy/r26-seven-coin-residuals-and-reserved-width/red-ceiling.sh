#!/bin/bash
set -u
D=$(cd "$(dirname "$0")" && pwd); export D
python - "$D" <<'PY' | xargs -P 2 -n3 bash -c '"$D/held-ceiling" "$2" "$3" 3 < "$D/six-$1.txt" > "$D/records/cap-$1.txt"; [ $? -le 2 ]' _
import json,sys
for a in json.load(open(sys.argv[1]+'/records/branches.json')):
 if a['j'] in (1001,1002,1004,1005,1008):print(a['j'], {1001:112,1002:92,1004:116,1005:83,1008:79}[a['j']],4*a['W'])
PY
