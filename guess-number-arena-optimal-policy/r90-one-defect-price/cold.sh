#!/bin/bash
set -euo pipefail
ROOT=$(cd "$(dirname "$0")" && pwd); cd "$ROOT"
sha256sum -c MANIFEST.sha256 >/dev/null
D=$(mktemp -d)
trap 'rm -rf -- "$D"' EXIT
mkdir "$D/cert"; cp -r inputs src PINS.tsv INPUTS.sha256 replay.sh "$D"/
(cd "$D" && bash replay.sh)
( cd cert; find . -type f | sort ) | while read -r p; do cmp -- "$ROOT/cert/$p" "$D/cert/$p"; echo "identical $p"; done
