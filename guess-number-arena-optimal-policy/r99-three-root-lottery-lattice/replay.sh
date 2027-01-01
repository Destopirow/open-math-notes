#!/usr/bin/env bash
set -euo pipefail
export PYTHONDONTWRITEBYTECODE=1 LC_ALL=C
B="$(cd "$(dirname "$0")"&&pwd)";O="${1:?usage: replay.sh NEW_DIR}";test ! -e "$O";mkdir -p "$O";O="$(cd "$O"&&pwd)"
(cd "$B";sha256sum -c INPUTS.sha256 >/dev/null);mkdir "$O/r98";tar xzf "$B/inputs/R98-AUDIT.tar.gz" -C "$O/r98";(cd "$O/r98";sha256sum -c MANIFEST.sha256 >/dev/null)
bash "$O/r98/replay.sh" "$O/p98" >"$O/parent.log";cmp "$O/p98/out.sha256" "$O/r98/OUTPUTS.sha256";diff -qr "$O/p98/out" "$O/r98/cert"
bash "$B/build99.sh" "$O/r98" "$O/p98" "$O"
cmp "$O/out.sha256" "$B/OUTPUTS.sha256";diff -qr "$O/out" "$B/cert"
echo 'R98 lineage and all R99 outputs byte-identical.'
