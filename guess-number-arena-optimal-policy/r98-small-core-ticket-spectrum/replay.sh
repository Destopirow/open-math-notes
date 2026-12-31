#!/usr/bin/env bash
set -euo pipefail
export PYTHONDONTWRITEBYTECODE=1 LC_ALL=C
B="$(cd "$(dirname "$0")"&&pwd)";O="${1:?usage: replay.sh NONEXISTENT_DIR}";test ! -e "$O";mkdir -p "$O";O="$(cd "$O"&&pwd)"
(cd "$B";sha256sum -c INPUTS.sha256 >/dev/null)
mkdir "$O/r97";tar xzf "$B/inputs/R97-AUDIT.tar.gz" -C "$O/r97";(cd "$O/r97";sha256sum -c MANIFEST.sha256 >/dev/null)
bash "$O/r97/replay.sh" "$O/parent" >"$O/parent.log";cmp "$O/parent/out.sha256" "$O/r97/OUTPUTS.sha256";diff -qr "$O/parent/out" "$O/r97/cert"
bash "$B/build98.sh" "$O/parent" "$O"
cmp "$O/out.sha256" "$B/OUTPUTS.sha256";diff -qr "$O/out" "$B/cert"
echo 'Frozen R97 lineage and all R98 files byte-identical.'
