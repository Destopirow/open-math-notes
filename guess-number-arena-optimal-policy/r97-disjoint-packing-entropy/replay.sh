#!/usr/bin/env bash
set -euo pipefail
export PYTHONDONTWRITEBYTECODE=1 LC_ALL=C
B="$(cd "$(dirname "$0")"&&pwd)"
O="${1:?usage: replay.sh NONEXISTENT_DIR}";test ! -e "$O";mkdir -p "$O";O="$(cd "$O"&&pwd)"
(cd "$B";sha256sum -c INPUTS.sha256 >/dev/null)
mkdir "$O/r96";tar xzf "$B/inputs/R96-AUDIT.tar.gz" -C "$O/r96";(cd "$O/r96";sha256sum -c MANIFEST.sha256 >/dev/null)
bash "$O/r96/replay.sh" "$O/parent" > "$O/parent.log";cmp "$O/parent/out.sha256" "$O/r96/cert/OUTPUTS.sha256";diff -qr "$O/parent/out" "$O/r96/cert/outputs"
mkdir "$O/out";cd "$O/parent/p94"
python3 "$B/src/check.py" "$B" "$O/out";python3 "$B/src/independent.py" "$O/out";python3 "$B/src/entropy.py" "$O/out"
(cd "$O/out";sha256sum * >../out.sha256)
cmp "$O/out.sha256" "$B/OUTPUTS.sha256";diff -qr "$O/out" "$B/cert"
echo "R96 all 19 and R97 all 5 outputs match byte-for-byte."
