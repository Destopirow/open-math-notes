#!/usr/bin/env bash
set -euo pipefail
B="$(cd "$(dirname "$0")"&&pwd)";O="${1:?usage: cold.sh NONEXISTENT_DIR}";test ! -e "$O";mkdir -p "$O";O="$(cd "$O"&&pwd)"
(cd "$B";sha256sum -c MANIFEST.sha256 >/dev/null)
bash "$B/replay.sh" "$O/first";bash "$B/replay.sh" "$O/second";cmp "$O/first/out.sha256" "$O/second/out.sha256"
diff -qr "$O/first/out" "$O/second/out";echo 'R97 two fresh runs agree with the freeze.'
