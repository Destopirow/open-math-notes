#!/bin/bash
set -u
D=$(cd "$(dirname "$0")" && pwd);export D
python - "$D" <<'PY' | xargs -P 2 -n2 bash -c 'sed "1s/ 864 / 992 /" "$D/six-$1.txt" | "$D/held-ceiling" "$2" "$2" 3 > "$D/records/tax-$1.txt"; [ $? -le 2 ]' _
import json,sys,math
for z in json.load(open(sys.argv[1]+'/records/reserve-input.json')):
 print(z['j'],4*sum(math.factorial(9-len(t))for t in z['C']))
PY
