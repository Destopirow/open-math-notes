#!/bin/bash
set -u
D=$(cd "$(dirname "$0")" && pwd);export D
for j in 1599 4314 4689 1821 3988 4002 4040 4056 2852 5754 7507 5721 7580 7659 7783 7797 7802;do echo "$j";done | xargs -P 2 -n1 bash -c '
 j=$1; for s in weighted-paid agenda front width;do out=$s;[ "$s" != weighted-paid ] || out=paid
 [ ! -e "$D/records/$out-$j.json" ] || continue
 node --max-old-space-size=1150 "$D/run.cjs" "$j" "$s" >"$D/logs/$s-$j.out" 2>"$D/logs/$s-$j.err" || { echo BAD "$j $s";exit 1; }
 touch "$D/logs/$s-$j.ok"; done' _
