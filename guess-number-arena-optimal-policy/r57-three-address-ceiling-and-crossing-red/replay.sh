#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
P="$PWD"; t="${R57_WORK:-$(mktemp -d)}"; mkdir -p "$t"; t=$(cd "$t" && pwd)
echo "R57 work = $t"
(cd "$P"; sha256sum -c MANIFEST.sha256 >/dev/null)
for s in A B; do node src/hull.cjs "$t" "$s"; cmp "$t/$s.hull.json" "cert/$s.hull.json"; cmp "$t/$s.stats.json" "cert/$s.stats.json"; done
python3 src/sign.py "$t"; cmp "$t/signed.json" cert/signed.json
node src/verify.cjs "$t" inputs
python3 src/patchbound.py "$t" > "$t/three-address-cap.json"; cmp "$t/three-address-cap.json" cert/three-address-cap.json
[[ "${1:-}" == "--full" ]] || exit 0
python3 src/prepare.py "$t"; python3 src/stages.py "$t" init
for x in heredity spectrum twospec elite refine endcap real3 fresh fresh_elite bell; do g++ -std=c++17 -O3 "src/$x.cpp" -o "$t/$x"; done
for j in 0 1 2; do
 g="$t/G$j.in"; h="$t/K$j.out"; "$t/heredity" "$g" "$h"
 for m in G R; do
  "$t/spectrum" "$g" "$t/$m$j.out" "$m"
  "$t/twospec" "$g" "$t/2$m$j.out" "$m" "$h"
  if [[ "$j" == 0 ]]; then "$t/elite" "$t/C0.in" "$t/cut${m}0.out" "$m" "$h"; "$t/refine" "$g" "$h" "$t/cut${m}0.out" "$t/cutref${m}0.out"; fi
  if [[ "$j" == 1 ]]; then "$t/elite" "$g" "$t/elite${m}1.out" "$m" "$h"; "$t/refine" "$g" "$h" "$t/elite${m}1.out" "$t/ref${m}1.out"; fi
 done
 "$t/fresh" "$g" "$h" "$t/fresh$j.out"
 g2=$g; [[ $j != 1 ]] || g2="$t/F1.in"
 "$t/fresh_elite" "$g2" "$h" "$t/freshelite$j.out"
 "$t/bell" "$g" "$h" "$t/freshelite$j.out" "$t/bell$j.out" 1
done
python3 src/stages.py "$t" end
"$t/endcap" "$t/G1.in" "$t/K1.out" "$t/end.in" "$t/end.out"
"$t/real3" "$t/G1.in" "$t/end.in" "$t/real3.out"
for m in G R; do "$t/spectrum" "$t/residual.in" "$t/residual$m.out" "$m"; done
python3 src/check.py "$t" > "$t/verification.json"; cmp "$t/verification.json" cert/verification.json
python3 src/stages.py "$t" hash > "$t/computations.sha256"; diff -u cert/computations.sha256 "$t/computations.sha256"; echo "All immutable computed receipts match"
