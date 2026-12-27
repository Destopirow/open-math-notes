#!/bin/bash
set -u
D=$(cd "$(dirname "$0")" && pwd);export D
for j in 5284 5762 6145 7971 2675 1896 930 1600 378 10395 377 7907 46;do echo "$j";done | xargs -P 1 -n1 bash -c '
 j=$1; for s in weighted-paid agenda front width;do out=$s;[ "$s" != weighted-paid ] || out=paid
 [ ! -e "$D/records/$out-$j.json" ] || continue
 node --max-old-space-size=1150 "$D/run.cjs" "$j" "$s" >"$D/logs/$s-$j.out" 2>"$D/logs/$s-$j.err" || { echo BAD "$j $s";exit 1; }
 touch "$D/logs/$s-$j.ok"; done' _
