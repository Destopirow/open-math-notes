#!/bin/bash
set -eu
D=$(cd "$(dirname "$0")"&&pwd)
for j in $(python -c 'import json,sys;print(*json.load(open(sys.argv[1])))' "$D/records/closed-class-ids.json");do
 s=weighted-paid;[ "$j" != 9196 ]||s=rescue-paid
 for stage in "$s" agenda front width;do node --max-old-space-size=1450 "$D/run.cjs" "$j" "$stage" --check;done
done
