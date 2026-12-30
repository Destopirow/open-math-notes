#!/usr/bin/env bash
# Recreate every generated certificate from sources in a genuinely empty directory.
set -euo pipefail
export LC_ALL=C PYTHONHASHSEED=0 PYTHONDONTWRITEBYTECODE=1
test ! -e work && test ! -e cert || { echo "cold requires absent work/ and cert/"; exit 2; }
mkdir work cert
cp inputs/parent4 work/
for prog in menus caps; do g++ -std=c++17 -O3 src/"$prog".cpp -o work/"$prog"; work/"$prog" > cert/"$prog".log; done
python3 src/optimize.py > cert/lp.log
python3 src/curve.py > cert/curve.log
python3 src/pricing.py > cert/pricing.log
python3 src/audit.py | tee cert/audit.log
sha256sum -c EXPECTED.sha256

