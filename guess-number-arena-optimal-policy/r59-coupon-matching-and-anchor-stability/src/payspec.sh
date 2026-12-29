#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
k=$1;n=$(cut -d' ' -f7 work/$k.in);v=$(cut -d' ' -f4 work/$k.lo)
if [[ $((3*n)) -gt $v && $n -lt 51 ]];then
 for m in G R;do work/spectrum work/$k.bound work/$k.$m $m 2>work/$k.$m.log;done
fi
