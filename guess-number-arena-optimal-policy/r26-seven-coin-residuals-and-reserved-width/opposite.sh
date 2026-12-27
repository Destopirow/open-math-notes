#!/bin/bash
set -u
D=$(cd "$(dirname "$0")" && pwd);export D
for j in 1012 1013 1015 1001 1002 1004 1005 1008 1023;do for z in 0 1 2 3 4 5 6 7 8 9; do echo "$j R $z";done;for z in 1 2 3 4 5 6 7 8;do echo "$j G $z";done;done | xargs -P 2 -n3 bash -c 'j=$1;op=$2;cs=$3; node --max-old-space-size=620 "$D/run.cjs" "$j" paidiso "$j" "$op" "$cs" --alt > "$D/logs/altiso-$j-$op-$cs.out" 2> "$D/logs/altiso-$j-$op-$cs.err"' _
