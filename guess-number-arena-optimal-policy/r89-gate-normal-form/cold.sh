#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
sha256sum -c MANIFEST.sha256 >/dev/null
src=$PWD
d=$(mktemp -d); trap 'rm -rf "$d"' EXIT
cp -R src inputs replay.sh "$d"/
(cd "$d" && bash replay.sh)
for f in "$src"/cert/*;do cmp "$f" "$d/generated/${f##*/}";done
echo "R89 full cold verified $(find cert -type f|wc -l) artifacts."
