#!/bin/bash
set -eu
cd "$(dirname "$0")/.."
p=work/$1
if [[ $(cut -f7 -d' ' $p.bound) -eq 1 ]];then touch $p.empty;exit 0;fi
work/heredity $p.bound $p.hh
work/fresh_elite $p.bound $p.hh $p.fresh 2>$p.flog
work/bell $p.bound $p.hh $p.fresh $p.upper 1 2>$p.ulog
