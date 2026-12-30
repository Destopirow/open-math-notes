#!/usr/bin/env bash
set -euo pipefail; export LC_ALL=C
BASE=$(cd "$(dirname "$0")" && pwd); cd "$BASE"; sha256sum -c MANIFEST.sha256 >/dev/null
R=$(mktemp -d "${TMPDIR:-/tmp}/r69-cold-XXXXXXXX");echo "cold work: $R";cd "$R";mkdir -p work cert;cp -r "$BASE/inputs" "$BASE/src" .
if [[ ${SIGNED_ONLY:-0} == 1 ]];then
 cp "$BASE/cert/"{trace-04005.txt,matrix.trace} cert/
else
 for u in bank joint50 oracle50 trace50 matrix50 aliases50 spent arity prior noerror; do g++ -std=c++20 -O3 -mpopcnt "src/$u.cpp" -o "work/$u"; done
 work/bank >work/count6 2>work/banklog
 test "$(cat work/count6)" = '66 362778'
 # The bank checksum is for x86_64 little endian + GCC/libstdc++.
 echo '077429849207f57457004d1ec1e6813c206f99beee48a1ad44b6b8a9ce314aef  work/bank6.bin' | sha256sum -c -
 work/spent 13 234 >cert/spent.tsv;work/arity 15 >cert/arity.tsv
 work/joint50 2 1 >cert/joint.tsv 2>cert/joint.log;cp work/joint-profiles.tsv cert/profiles.tsv
 awk '$5>=235 {print $2,$3}' cert/joint.tsv >work/heads; test "$(wc -l <work/heads)" -eq 251
 work/oracle50 <work/heads >work/deep 2>work/deep.progress;sort work/deep >cert/oracle.tsv
 work/aliases50 >cert/aliases.tsv
 printf '130 04005\n' | work/trace50 >cert/trace-04005.txt 2>work/trace.log
 printf '130 04005 39\n130 04005 23\n130 840651 39\n130 840651 23\n' | work/matrix50 >cert/matrix.trace 2>work/matrix.log
 python3 src/fan.py >work/fan.log 2>work/fan.progress;cp work/fan.json cert/fan.json
 printf '1 0\n4 1\n0 1\n1 61\n1 220\n1 8\n1 7\n2 3\n' | work/noerror 15 >cert/noerror.tsv 2>work/noerror.log
 for f in spent.tsv arity.tsv joint.tsv joint.log profiles.tsv oracle.tsv aliases.tsv trace-04005.txt matrix.trace fan.json noerror.tsv; do cmp "cert/$f" "$BASE/cert/$f";done
 python3 src/recap50.py
fi
python3 src/sign50.py > cert/sign.log; python3 src/matrixsign50.py >cert/matrixsign.log
for f in A.new.json tree-04005.json signed.tsv matrix.policies.json sign.log matrixsign.log; do cmp cert/"$f" "$BASE/cert/$f"; done
cat cert/sign.log cert/matrixsign.log;echo "PASS R69"
