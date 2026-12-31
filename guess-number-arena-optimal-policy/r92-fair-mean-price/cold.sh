#!/bin/bash
set -euo pipefail; export LC_ALL=C PYTHONDONTWRITEBYTECODE=1
base=$(pwd);tmp=$(mktemp -d);trap 'rm -rf "$tmp"' EXIT
cp -R src inputs PINS.tsv INPUTS.sha256 replay.sh "$tmp/"
(cd "$tmp" && bash replay.sh)
diff -qr "$base/cert" "$tmp/cert";echo "complete cold replay: $(find cert -type f | wc -l) certificates byte-identical"
