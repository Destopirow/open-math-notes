#!/usr/bin/env bash
set -euo pipefail
B="$(cd "$(dirname "$0")"&&pwd)"; top="${1:?usage: bash cold.sh NEW_DIRECTORY}"
[ ! -e "$top" ]||{ echo "choose a new directory" >&2;exit 1; };mkdir -p "$top"; top="$(cd "$top"&&pwd)"
(cd "$B";sha256sum -c MANIFEST.sha256 >/dev/null)
bash "$B/replay.sh" "$top/first"
bash "$B/replay.sh" "$top/second"
cmp "$top/first/out.sha256" "$top/second/out.sha256"
cmp "$B/cert/OUTPUTS.sha256" "$top/first/out.sha256"
diff -qr "$top/first/out" "$top/second/out";diff -qr "$B/cert/outputs" "$top/first/out"
echo "R96 two cold replays agree byte-for-byte with frozen files."
