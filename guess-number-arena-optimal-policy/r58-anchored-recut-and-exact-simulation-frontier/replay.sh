#!/usr/bin/env bash
set -euo pipefail
export PYTHONDONTWRITEBYTECODE=1
cd "$(dirname "$0")"
t="${R58_WORK:-$(mktemp -d)}"; mkdir -p "$t"; t=$(cd "$t" && pwd)
echo "R58 clean work = $t"
sha256sum -c MANIFEST.sha256 >/dev/null
python3 src/prepare.py "$t"
for s in A B;do awk '$1=="r.4.0" || $1=="r.4.1"' "$t/$s.nodes" >"$t/$s.parents";done
python3 src/splice.py "$t" "$t"
python3 src/sign.py "$t"; node src/verify.cjs "$t" inputs
for f in A.hull.json B.hull.json updates.json signed.json;do cmp "$t/$f" "cert/$f";done
[[ "${1:-}" == --full || "${1:-}" == --train ]] || exit 0
for src in census green green2 anchor pricer tight;do g++ -O3 -std=c++17 "src/$src.cpp" -o "$t/$src";done
for src in spectrum heredity fresh_elite bell;do g++ -O3 -std=c++17 "r57src/$src.cpp" -o "$t/$src";done
"$t/census" "$t/B.parents" "$t/B.census" "$t/B.candidates"
"$t/green" "$t/B.parents" "$t/B.green" "$t/B.greenoffers"
"$t/green2" "$t/B.parents" "$t/B.indgreen"
python3 src/cross.py "$t/B.parents" "$t/B.cross.json"; python3 src/edgeaudit.py "$t" B >"$t/edge-audit.json"; cmp cert/edge-audit.json "$t/edge-audit.json"
"$t/anchor" "$t/B.parents" "$t/B.anchors"
python3 src/fibers.py "$t" B; "$t/pricer" "$t/B.fibers" "$t/B.prices"
python3 src/tailjobs.py "$t"
for tag in o n;do for i in 0 1 2 3;do j=$tag$i
 "$t/heredity" "$t/$j.in" "$t/$j.hh"; "$t/fresh_elite" "$t/$j.in" "$t/$j.hh" "$t/$j.fr"
 "$t/bell" "$t/$j.in" "$t/$j.hh" "$t/$j.fr" "$t/$j.upper" 1
 for m in G R;do "$t/spectrum" "$t/$j.in" "$t/$j.$m" "$m";done
done;done
python3 src/residuals.py "$t" init
for m in G R;do "$t/spectrum" "$t/residuals.in" "$t/residuals.$m" "$m";done
python3 src/residuals.py "$t" harvest
for j in o0 n1;do "$t/tight" "$t/$j.in" "$t/$j.hh" "$t/$j.fr" "$t/$j.tight" 1 "$t/$j.actcap";done
python3 src/evidence.py "$t" >"$t/summary.json"; cmp cert/summary.json "$t/summary.json"
python3 src/digests.py "$t" >"$t/computations.sha256"; cmp cert/computations.sha256 "$t/computations.sha256"
echo ALL R58 BOUND AND SIGNED CERTIFICATES MATCH
[[ "${1:-}" == --train ]] || exit 0
for a in r.4.1 r.4.0;do node --max-old-space-size=700 src/train.cjs "$t" B "$a" "$t/B.$a.train" 4;done
python3 src/anchors.py "$t" B
g++ -O3 -std=c++17 src/bankmain.cpp -o "$t/bank"
"$t/bank" "$t/B.tails" "$t/B.tailplans"; python3 src/accept.py "$t" "$t/accepted.json"; cmp inputs/accepted.json "$t/accepted.json"
echo ACTUAL TRAINING INPUTS ALSO REPRODUCED
