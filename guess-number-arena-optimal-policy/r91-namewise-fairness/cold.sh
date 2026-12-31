#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"; ROOT=$PWD
sha256sum -c MANIFEST.sha256 >/dev/null
D=$(mktemp -d);trap 'rm -rf -- "$D"' EXIT
cp -r inputs src replay.sh INPUTS.sha256 PINS.tsv "$D"/
(cd "$D" && bash replay.sh)
diff -qr "$D/cert" cert
echo "all $(find cert -type f|wc -l) certificate files byte identical"
