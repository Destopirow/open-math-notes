#!/bin/bash
set -euo pipefail
B="$(cd "$(dirname "$0")" &&pwd)"; O="${1:?Pass an empty output directory}"
bash "$B/replay.sh" "$O";bash "$B/independent.sh" "$O";bash "$B/face603.sh" "$O"
diff -u "$B/manifests/author-cold.sha256" "$O/out.sha256"
echo "Verified $(wc -l < "$O/out.sha256") byte-identical products."
