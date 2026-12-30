#!/usr/bin/env bash
set -euo pipefail
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
P=$(cd "$(dirname "$0")" && pwd)
(cd "$P"; sha256sum -c MANIFEST.sha256 >/dev/null)
R=$(mktemp -d "${TMPDIR:-/tmp}/r70-cold-XXXXXXXX")
echo "cold work: $R";cd "$R";cp -r "$P/inputs" "$P/src" .;mkdir work cert
for p in bank close spent aliasbound delay translate coarse; do g++ -std=c++20 -O3 -mpopcnt src/$p.cpp -o work/$p;done
for h in '12 189' '13 234' '15 149' '16 160' '14 75' '17 75';do set -- $h
 f=cert/repeat$1; if [[ $1 == 14 || $1 == 17 ]];then f=cert/paidpair$1;fi
 work/spent $1 $2 > "$f";if [[ $1 == 13 ]];then cmp "$f" inputs/R69-spent.tsv;else cmp "$f" "$P/$f";fi
done
for h in '12 189 192' '13 237 237' '14 85 85' '15 149 149' '16 160 161' '17 85 85' '18 69 69' '19 108 108' '20 0 0';do set -- $h
 work/bank $1 >work/count 2>work/banklog; echo "board $1 bank $(cat work/count)"
 if [[ $1 != 20 ]];then
  work/aliasbound $1 >cert/stock$1 2>work/ablog;cmp cert/stock$1 "$P/cert/stock$1"
  if [[ $1 != 13 ]];then f=cert/search$1;[[ $1 != 12 ]] || f="$f.tight";work/close $1 $2 >"$f" 2>work/searchlog;cmp "$f" "$P/$f";fi
 else work/delay >cert/delay.txt 2>work/delaylog;cmp cert/delay.txt "$P/cert/delay.txt";fi
done
work/translate >cert/translate.tsv;work/coarse >cert/coarse.tsv
python3 src/sign.py >cert/sign.log;python3 src/delaysign.py >cert/delaysign.log;python3 src/seeds.py >cert/seeds.log;python3 src/recap.py >cert/recap.log
for f in "$P"/cert/*;do cmp "$f" "cert/$(basename "$f")";done
cat cert/sign.log cert/recap.log cert/delaysign.log;echo 'PASS R70'
