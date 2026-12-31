#!/usr/bin/env bash
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
t=$(mktemp -d); trap 'rm -rf "$t"' EXIT
cd "$t"; export PYTHONDONTWRITEBYTECODE=1 LC_ALL=C
echo "b921c09588f0183b8d7c5d03188e0b022cad349192964adaa0f40c00771a3233  $here/inputs/R86-AUDIT.tar.gz" |sha256sum -c -
tar -xzf "$here/inputs/R86-AUDIT.tar.gz"
sha256sum -c MANIFEST.sha256 >/dev/null
cp "$here"/src/* src/
mkdir -p work; cp pins/parent4 work/
# Materialize the inherited library without its standalone driver.
sed '/^int main(){/,$d' src/cover.cpp >src/coverlib.hpp
python3 src/site.py >work/site.log
for f in global87 clean price inherited/mkhigh;do g++ -O3 -std=c++17 "src/$f.cpp" -o "work/${f##*/}";done
work/global87 >work/roots.tsv 2>work/roots.log
printf '4095\n4132248\n'|work/clean >work/clean.tsv
work/mkhigh >work/high.log
work/price >work/price.tsv
python3 src/tickets87.py >work/tickets87.log
python3 src/check87.py >work/check87.log
for f in "$here"/cert/*;do cmp "$f" "work/${f##*/}";done
echo "R87 clean replay: $(ls "$here"/cert | wc -l) outputs byte-identical."
