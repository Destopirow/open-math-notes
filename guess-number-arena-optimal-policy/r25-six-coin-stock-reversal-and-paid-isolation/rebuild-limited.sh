#!/bin/bash
set -u
D=$(realpath "$(dirname "$0")"); export D
python3 -c 'import json,sys; from pathlib import Path; p=Path(sys.argv[1]); j={a["j"] for a in json.loads((p/"summary.json").read_text())["classes"]}; print("\n".join(l for l in (p/"tasks.tsv").read_text().splitlines() if int(l.split()[0]) in j))' "$D" | xargs -P 2 -n2 bash -c '
 j=$1; type=$2
 for s in "$type" agenda front width; do
  [ -f "$D/logs/$s-$j.ok" ] && continue
  node --max-old-space-size=1450 "$D/run.cjs" "$j" "$s" >"$D/logs/$s-$j.out" 2>"$D/logs/$s-$j.err" || { echo FAIL "$j $s"; break; }
  touch "$D/logs/$s-$j.ok"
 done' _
