#!/bin/bash
set -eu;cd "$(dirname "$0")/.."
k=$1;c=$2;p=work/$k
awk -v c=$c '{$4=c;print}' $p.bound >$p.pth
for m in G R;do work/elite $p.pth $p.te$m $m $p.hh 2>$p.te$m.log;work/refine $p.pth $p.hh $p.te$m $p.tr$m 2>$p.tr$m.log;done
