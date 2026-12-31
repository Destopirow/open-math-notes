#!/bin/bash
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
(cd "$here" && sha256sum -c MANIFEST.sha256 >/dev/null)
tmp=$(mktemp -d);trap 'rm -rf "$tmp"' EXIT
cp -r "$here"/{src,p75,inputs,P75-PINS.tsv,replay.sh} "$tmp/"
(cd "$tmp" && bash replay.sh)
diff -rq "$here/cert" "$tmp/generated"
echo 'R88 cold pass: all outputs identical.'
