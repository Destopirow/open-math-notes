#!/usr/bin/env bash
set -euo pipefail
src="$(cd "$(dirname "$0")" && pwd)";cd "$src";sha256sum -c MANIFEST.sha256 >/dev/null
tmp="${R59_WORK:-$(mktemp -d)}";mkdir -p "$tmp";test -z "$(ls -A "$tmp")";echo "R59_WORK=$tmp";cp -r inputs cert src "$tmp"/;cd "$tmp";mkdir work
python3 src/setup.py
# Default replay derives true posterior/labels and signs the embedded strategy witnesses; it does not trust a cached name list.
if [[ ${1:-} == --full ]];then
 for t in anchors pad cover repair alias width5;do g++ -O3 -std=gnu++17 src/$t.cpp -o work/$t;done
 for t in heredity fresh_elite bell spectrum elite refine tight;do g++ -O3 -std=gnu++17 src/caps/$t.cpp -o work/$t;done
 work/anchors work/B1.parent >work/anchors.tsv; cmp work/anchors.tsv cert/anchors.tsv
else cp cert/anchors.tsv work/anchors.tsv;fi
python3 src/bootstrap.py;python3 src/jobs.py >/dev/null;python3 src/bootstrap.py --after
python3 src/close36.py;python3 src/check.py;cmp work/proof.json cert/proof.json
if [[ ${1:-} != --full ]];then exit 0;fi
work/pad work/B1.parent work/B0.parent >work/padding.tsv;work/cover work/B1.parent >work/cover.tsv
work/repair work/B1.parent >work/repair.tsv; for t in padding cover repair;do cmp work/$t.tsv cert/$t.tsv;done
python3 src/templates.py; for x in A B;do work/alias work/$x.templates work/$x.aliases;done;python3 src/retime.py;cmp work/retiming.json cert/retiming.json
python3 src/mkjobs.py work
while read -r j;do bash src/one.sh "$j";bash src/payspec.sh "$j";done <work/batch.list
while read -r j v;do bash src/paidtail.sh "$j" "$v";done <cert/paid-thresholds.tsv
for j in jdea1c6aa03ba jfec8a8df44c1 jc422987d1daf;do p=work/$j
 work/width5 "$p.bound" "$p.hh" > "$p.width5";awk '{$2=4;$3=960;$4=0;print}' "$p.in" > "$p.paidparent";work/heredity "$p.paidparent" "$p.pp"; cmp "$p.pp" cert/$j.pp
done
p=work/jc422987d1daf;awk '{$4=115;print}' "$p.bound" > "$p.threshold"
for m in G R;do work/elite "$p.threshold" "$p.pe$m" "$m" "$p.hh" 2>"$p.pe$m.log";work/refine "$p.threshold" "$p.hh" "$p.pe$m" "$p.pr$m" 2>"$p.pr$m.log";done
python3 src/tighten.py work init
for j in jc422987d1daf jeebf00dab641 j2cea4b962ccb j5640fa6323b6;do p=work/$j
 for m in G R;do work/spectrum "$p.sub" "$p.sub$m" "$m" 2>"$p.sub$m.log";done
done
python3 src/tighten.py work harvest
for j in jc422987d1daf jeebf00dab641 j2cea4b962ccb j5640fa6323b6;do p=work/$j;work/tight "$p.bound" "$p.hh" "$p.sel" "$p.tight" 1 "$p.cap" 2>"$p.tlog";done
python3 src/evaluate.py;for a in best seeds ranges envelopes;do cmp work/$a.json cert/$a.json;done
(cd work;sha256sum -c ../cert/computations.sha256 >/dev/null)
echo 'R59 physical, repair, raw spectra, certificate and bounds replayed.'
