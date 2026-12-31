#!/bin/bash
set -euo pipefail
export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
mkdir -p work prior89 prior88 prior87 prior86
sha256sum -c INPUTS.sha256 >/dev/null
for pair in 'inputs/R89-AUDIT.tar.gz prior89' 'prior89/inputs/R88-AUDIT.tar.gz prior88' 'prior88/inputs/R87-AUDIT.tar.gz prior87' 'prior87/inputs/R86-AUDIT.tar.gz prior86'; do set -- $pair; tar -xzf "$1" -C "$2"; (cd "$2" && sha256sum -c MANIFEST.sha256 >/dev/null); done
python3 - <<'PY'
from pathlib import Path as P
import hashlib
for l in P('PINS.tsv').read_text().splitlines():
 repo,ref,path,sha,loc=l.split();a=P(loc).read_bytes();assert hashlib.sha1(b'blob '+str(len(a)).encode()+bytes([0])+a).hexdigest()==sha,loc
PY
cp prior86/pins/parent4 work/
# Inject the pinned R89 one-hole constructor, omitting only its unused driver.
sed '/^int main(int ac,char\*\*av)/,$d' prior89/src/soft.cpp >work/soft-renamed.hpp
# make_lazy.py uses this tag as end delimiter, keeping all original solver functions.
echo 'int softmain() {return 0;}' >>work/soft-renamed.hpp
# These are private working build outputs; never replace archived source.
mkdir -p work/generated-src
cp src/{make_lazy.py,make_low.py,selected.cpp,paidroots.cpp,last.hpp} work/generated-src/
cp work/soft-renamed.hpp work/generated-src/
sed "s|src/soft-renamed.hpp|work/generated-src/soft-renamed.hpp|;s|src/lazy.hpp|work/generated-src/lazy.hpp|" src/make_lazy.py | python3
python3 src/make_low.py
python3 - <<'PY'
from pathlib import Path as P
s=P('work/generated-src/soft-renamed.hpp').read_text();p=s.index('template<class F>');s=s[:p]+'#include "last.hpp"\n'+s[p:];s=s.replace('auto s=paidLast(g,e);','auto s=exactLast(g,e);');P('work/generated-src/exact3.hpp').write_text(s)
PY
CXX=(g++ -O3 -march=native -std=c++17 -Wno-return-type -I work/generated-src -I prior88/src -I prior88/p75/src)
"${CXX[@]}" prior86/src/inherited/mkhigh.cpp -o work/mkhigh; work/mkhigh >work/high.log
echo '6cb1fab96f59f2734fbf07bb4688476b1830388460a435961da5ed07efc13e78  work/high.tsv'|sha256sum -c - >/dev/null
"${CXX[@]}" work/generated-src/paidroots.cpp -o work/paidroots; work/paidroots >work/paid.log
"${CXX[@]}" work/generated-src/selected.cpp -o work/selected
mapfile -t words < <(awk 'NR>1&&$5>=0&&$2!="25046"&&$2!="50462"{print $2}' inputs/r78.tsv|sort -u); work/selected "${words[@]}" >work/selected.log
"${CXX[@]}" work/low.cpp -o work/low; work/low <inputs/cutoffs.tsv >work/low.log
python3 src/dirty.py >work/cell-dirty.tsv
python3 src/combine.py >work/summary.log
python3 src/tickets.py >work/tickets.log
sed "s|generated/soft-tickets.json|work/tickets.json|" prior89/src/audit.py | python3 >work/literal.log
cp work/{paid.log,paid.jsonl,selected.log,selected.jsonl,selected-refinements.tsv,last-refinements.tsv,low.log,cell-dirty.tsv,summary.log,assemblies.json,tickets.json,tickets.log,literal.log,high.log} cert/
python3 src/portfolio.py >cert/portfolio.log
tail -2 cert/summary.log
